import copy, json, pathlib, unittest
import lataamo_prices as lp

HERE = pathlib.Path(__file__).parent
FAAST = (HERE / "fixtures" / "faast-latauksen-hinta.txt").read_text(encoding="utf-8")
FILE = json.loads((HERE.parent / "public" / "lataamo" / "hintalisa.json").read_text(encoding="utf-8"))


class ExtractTests(unittest.TestCase):
    def test_extract_faast(self):
        self.assertEqual(lp.extract("Faast", FAAST), {"dc": 0.39, "ac": 0.20, "member_dc": 0.33, "member_ac": 0.15})

    def test_missing_number_is_a_problem(self):
        with self.assertRaises(lp.Unreadable):
            lp.extract("Faast", FAAST.replace("AC-lataus, sen normaalihinta on 0,20", "AC-lataus, hinta muuttuu"))

    def test_page_text_strips_tags_and_scripts(self):
        self.assertEqual(lp.page_text("<p>on <b>0,39&nbsp;€/kWh</b></p><script>x=1</script>"), "on 0,39 €/kWh")


class UpdateTests(unittest.TestCase):
    def test_same_numbers_change_nothing(self):
        entry = FILE["operators"][0]
        self.assertIsNone(lp.updated(entry, lp.extract("Faast", FAAST), "2027-01-04"))

    def test_changed_numbers_update_json(self):
        entry = FILE["operators"][0]
        found = {"dc": 0.41, "ac": 0.20, "member_dc": 0.35, "member_ac": 0.15}
        new = lp.updated(entry, found, "2027-01-04")
        self.assertEqual(new["dc"], 0.41)
        self.assertEqual(new["checked"], "2027-01-04")
        self.assertEqual(new["member"],
                         "Rekisteröityneenä Virta-sovelluksessa ja Motonetin kanta-asiakkaana 0,35 €/kWh (AC 0,15 €/kWh).")
        self.assertEqual(new["memberEn"],
                         "€0.35/kWh (AC €0.15/kWh) for registered customers in the Virta app and for Motonet's loyalty customers.")
        self.assertEqual(entry["dc"], 0.39, "the input stays as it was")

    def test_check_all_reports_unreadable_and_keeps_entry(self):
        data = copy.deepcopy(FILE)
        result = lp.check_all(data, fetch=lambda url: "<html>huolto</html>", today="2027-01-04")
        self.assertEqual(result.changed, [])
        self.assertEqual(len(result.problems), 1)
        self.assertIn("Faast", result.problems[0])
        self.assertEqual(data, FILE)

    def test_check_all_updates_changed_entry_only(self):
        data = copy.deepcopy(FILE)
        page = FAAST.replace("latausasemilla on 0,39", "latausasemilla on 0,42")
        result = lp.check_all(data, fetch=lambda url: page, today="2027-01-04")
        self.assertEqual(result.changed, ["Faast: DC 0,39 → 0,42 €/kWh"])
        self.assertEqual(data["operators"][0]["dc"], 0.42)
        self.assertEqual(data["operators"][1], FILE["operators"][1], "K-Lataus is kept by hand")

    def test_fetch_error_is_a_problem(self):
        def boom(url):
            raise OSError("timed out")
        result = lp.check_all(copy.deepcopy(FILE), fetch=boom, today="2027-01-04")
        self.assertIn("timed out", result.problems[0])

    def test_every_member_sentence_is_also_in_english(self):
        for e in FILE["operators"]:
            self.assertEqual("member" in e, "memberEn" in e, e["names"][0])

    def test_file_shape(self):
        self.assertEqual(FILE["version"], 1)
        for e in FILE["operators"]:
            self.assertTrue(e["names"] and e["source"].startswith("https://") and len(e["checked"]) == 10)


if __name__ == "__main__":
    unittest.main()
