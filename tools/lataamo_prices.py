#!/usr/bin/env python3
"""Checks the Lataamo price supplement (public/lataamo/hintalisa.json) against the operators' own pages.

Lataamo (koowee/Apps#1012) shows these prices where the open AFIR data has none. The weekly workflow
`lataamo-prices.yml` runs this with --write; when a number changed it opens a PR, when a page can't be
read it opens an issue. Entries without a pattern here (K-Lataus) are kept by hand.
"""
import argparse, copy, dataclasses, datetime, html, json, pathlib, re, sys, urllib.request

FILE = pathlib.Path(__file__).resolve().parent.parent / "public" / "lataamo" / "hintalisa.json"
NUM = r"(\d+[,.]\d+)\s*€/kWh"

# Per entry (its first name): the numbers on its `source` page, read from the page's text.
PATTERNS = {
    "Faast": {
        "dc": r"normaalihinta kaikilla Faastin latausasemilla on " + NUM,
        "member_dc": r"etuhintaan " + NUM,
        "ac": r"AC-lataus, sen normaalihinta on " + NUM,
        "member_ac": r"rekisteröityneille asiakkaille on " + NUM,
    },
}

MEMBER = {
    "Faast": "Rekisteröityneenä Virta-sovelluksessa ja Motonetin kanta-asiakkaana {member_dc} €/kWh (AC {member_ac} €/kWh).",
}
# The same for the app in English (koowee/Apps#1550), with a decimal point.
MEMBER_EN = {
    "Faast": "€{member_dc}/kWh (AC €{member_ac}/kWh) for registered customers in the Virta app and for Motonet's loyalty customers.",
}


class Unreadable(Exception):
    pass


@dataclasses.dataclass
class Result:
    changed: list
    problems: list


def page_text(raw: str) -> str:
    raw = re.sub(r"(?is)<(script|style)\b.*?</\1>", " ", raw)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", raw))).strip()


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Lataamo price check)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def fi(x: float) -> str:
    return f"{x:.2f}".replace(".", ",")


def extract(name: str, text: str) -> dict:
    found = {}
    for key, pattern in PATTERNS[name].items():
        m = re.search(pattern, text)
        if not m:
            raise Unreadable(f"{name}: '{key}' not found on the page")
        found[key] = float(m.group(1).replace(",", "."))
    return found


def updated(entry: dict, found: dict, today: str):
    """The entry with the page's numbers, or None when nothing changed."""
    name = entry["names"][0]
    new = copy.deepcopy(entry)
    for key in ("dc", "ac"):
        if key in found:
            new[key] = found[key]
    if name in MEMBER:
        new["member"] = MEMBER[name].format(**{k: fi(v) for k, v in found.items()})
        new["memberEn"] = MEMBER_EN[name].format(**{k: f"{v:.2f}" for k, v in found.items()})
    if new == entry:
        return None
    new["checked"] = today
    return new


def check_all(data: dict, fetch=fetch, today: str = None) -> Result:
    today = today or datetime.date.today().isoformat()
    result = Result([], [])
    for i, entry in enumerate(data["operators"]):
        name = entry["names"][0]
        if name not in PATTERNS:
            continue
        try:
            found = extract(name, page_text(fetch(entry["source"])))
        except Unreadable as e:
            result.problems.append(f"{e} ({entry['source']})")
            continue
        except Exception as e:  # network, HTTP error
            result.problems.append(f"{name}: {entry['source']} could not be read: {e}")
            continue
        new = updated(entry, found, today)
        if new:
            for key, label in (("dc", "DC"), ("ac", "AC")):
                if entry.get(key) != new.get(key):
                    result.changed.append(f"{name}: {label} {fi(entry.get(key) or 0)} → {fi(new[key])} €/kWh")
            if entry.get("member") != new.get("member"):
                result.changed.append(f"{name}: jäsenhinta: {new['member']}")
            data["operators"][i] = new
    return result


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--write", action="store_true", help="save changed numbers to the file")
    ap.add_argument("--report", help="write a Markdown report here")
    ap.add_argument("--dump", metavar="URL", help="print a page's text")
    a = ap.parse_args()
    if a.dump:
        print(page_text(fetch(a.dump)))
        return 0
    data = json.loads(FILE.read_text(encoding="utf-8"))
    result = check_all(data)
    if a.write and result.changed:
        FILE.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    lines = [f"- {c}" for c in result.changed] or ["- Ei muutoksia."]
    lines += [f"- ⚠️ {p}" for p in result.problems]
    report = "\n".join(lines) + "\n"
    print(report)
    if a.report:
        pathlib.Path(a.report).write_text(report, encoding="utf-8")
    # for the workflow: changed=true/false, problems=true/false
    print(f"::notice::changed={'true' if result.changed else 'false'} problems={'true' if result.problems else 'false'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
