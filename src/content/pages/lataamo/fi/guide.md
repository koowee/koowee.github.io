---
title: "Lataamon ohje: auton yhteys (Volvo ja Polestar)"
description: "Näin yhdistät Lataamon Volvoosi tai Polestariisi: omat tunnukset valmistajan portaalista ja niiden syöttäminen sovellukseen."
---
Auton yhteys on vapaaehtoinen. Lataamo tukee Volvoa ja Polestaria. Vaiheet 1–4 koskevat Volvoa, ja Polestarin ohje on [sivun lopussa](#polestar). Valitse auto kohdassa **Asetukset → Auton tiedot**. Kun yhteys on päällä, Lataamo lukee auton akun varauksen ja toimintamatkan suoraan autosta ja arvioi niiden avulla, paljonko akkua on jäljellä laturilla ja perillä. Kaikki muu toimii ilman sitä.

Volvo ei vielä tarjoa valmista kirjautumista kolmannen osapuolen sovelluksille, joten jokainen käyttäjä tekee itselleen oman maksuttoman kehittäjäsovelluksen Volvon portaalissa. Se vie noin kymmenen minuuttia, ja sen jälkeen tunnukset toimivat vain omalla Volvo ID:lläsi ja omalla autollasi.

## 1. Kirjaudu Volvon kehittäjäportaaliin

Avaa [developer.volvocars.com](https://developer.volvocars.com) ja kirjaudu samalla Volvo ID:llä, jota käytät Volvo Cars -sovelluksessa. Nimesi näkyy kirjautumisen jälkeen sivun oikeassa reunassa.

## 2. Luo oma sovellus

Napsauta oikeassa yläreunassa omaa nimeäsi. Avautuu sivu **Your API applications**, jossa näkyvät jo tekemäsi sovellukset. Kirjoita sivun alaosan kohtaan **Create new application** sovellukselle nimi, esimerkiksi Lataamo, ja paina **Create**. Portaali antaa sovellukselle **VCC API keyn**.

Painikkeiden nimet voivat muuttua portaalissa. Jos jokin kohta näyttää erilaiselta, etsi sovelluksen asetuksista samat tiedot kuin alla.

## 3. Julkaise sovellus: oikeudet ja paluuosoite

Client ID ja Client Secret syntyvät vasta, kun sovellus julkaistaan. Avaa sovelluksesi nuolesta ja paina **Publish**. Lomakkeessa on kolme osaa. Kirjoita tekstikentät englanniksi.

**Creator information** (näkyy vain Volvolle):
- **Contact name, Contact email, Contact phone number:** omat tietosi
- **Legal responsibility:** oma nimesi
- **Business purpose:** esimerkiksi `Personal use: show my own car's battery level and range in the Lataamo app when planning charging stops.`

**Technical configuration:**
- **Scopes:** `openid` on valittu valmiiksi. Avaa **Energy API** ja valitse `energy:state:read` (akun varaus ja toimintamatka). Avaa **Connected Vehicle API** ja valitse `conve:vehicle_relation` (tilisi autot). Lataamo pyytää lisäksi pidempää kirjautumista (`offline_access`), mutta sitä ei valita portaalissa.
- **Redirect URI:** `https://koowee.github.io/lataamo/volvo/` (tarkalleen näin, lopussa kauttaviiva)

**Public information:**
- **Application name:** esimerkiksi Lataamo
- **Purpose:** esimerkiksi `Shows the car's battery level and range in Lataamo to estimate the charge left at chargers and at the destination.`
- **Terms and conditions URL:** `https://koowee.github.io/lataamo/privacy/`

Paina **View summary** ja lähetä pyyntö. Julkaisu tulee voimaan heti. Sen jälkeen sovelluksen tiedoissa näkyvät **Client ID** ja **Client Secret**. Pidä ne tallessa, äläkä jaa niitä kenellekään. Jos ne eivät ole tallessa, kun tarvitset niitä myöhemmin, katso kohta [Jos tarvitset tunnukset myöhemmin uudelleen](#jos-tarvitset-tunnukset-myöhemmin-uudelleen).

Vanhat ennen vuotta 2026 tehdyt sovellukset, joiden Client ID alkaa `dc-`, toimivat 31.1.2027 asti. Sen jälkeen tarvitaan uusi sovellus ja uudet tunnukset.

## 4. Syötä avaimet Lataamoon

1. Avaa Lataamossa **Asetukset → Auton tiedot**, valitse **Volvo** ja avaa **Volvon tunnukset**.
2. Liitä **VCC API key**, **Client ID** ja **Client Secret** ja paina **Tallenna**.
3. Paina **Kirjaudu Volvoon**. Volvon kirjautumissivu aukeaa. Kirjaudu ja hyväksy oikeudet.
4. Sovellus palaa Lataamoon, ja Lähellä-näkymän ylimpänä näkyy auton varaus ja toimintamatka.

Avaimet ja kirjautuminen tallennetaan vain puhelimen avainnippuun. Ne eivät lähde muualle kuin Volvolle.

## Jos tarvitset tunnukset myöhemmin uudelleen

Tunnuksia tarvitaan uudelleen esimerkiksi, kun vaihdat puhelinta, asennat Lataamon uudelleen tai olet poistanut tunnukset sovelluksesta. Jos et ole tallentanut niitä, saat ne Volvon portaalista:

1. Kirjaudu osoitteessa [developer.volvocars.com](https://developer.volvocars.com), napsauta omaa nimeäsi ja avaa sovelluksesi nuolesta sivulla **Your API applications**.
2. **VCC API key** on aina nähtävissä: paina silmäkuvaketta kohdassa **VCC API key - Primary** tai kopioi avain sen viereisestä kuvakkeesta.
3. **Client ID ja Client Secret:** avaa kohta **Application Client Details** (sen edessä on sovelluksesi nimi) ja paina **Generate new client secret**. Avautuu ikkuna **Your client credentials**, jossa ovat Client ID ja uusi Client Secret. Kopioi molemmat talteen ennen kuin suljet ikkunan.
4. Liitä arvot Lataamoon kohdassa **Volvon tunnukset**, paina **Tallenna** ja kirjaudu tarvittaessa uudelleen painamalla **Kirjaudu Volvoon**.

Uusi Client Secret korvaa vanhan. Volvo suosittelee ottamaan uuden käyttöön heti, joten vanha voi lakata toimimasta. Jos käytät samaa Volvon sovellusta muuallakin, päivitä uusi Client Secret myös sinne.

## Jos jokin ei toimi

- **Kirjautumisen jälkeen jäät sivulle koowee.github.io:** paina sivulla **Palaa Lataamoon**.
- **Volvo sanoo ”invalid redirect_uri”:** tarkista, että paluuosoite on portaalissa täsmälleen `https://koowee.github.io/lataamo/volvo/`.
- **Volvo sanoo ”invalid scope”:** tarkista, että molemmat oikeudet on valittu. Jos Volvo ei salli pidempää kirjautumista (`offline_access`), Lataamo kirjautuu ilman sitä, mutta kirjautuminen vanhenee nopeammin. Volvon tunnukset -näkymä kertoo, kuinka kauan kirjautuminen on voimassa.
- **Lataamo pyytää kirjautumaan Volvoon uudelleen:** Volvo vaatii uuden kirjautumisen ajoittain. Paina oranssia riviä ja kirjaudu uudelleen.
- **”Auto ilmoitti 2 h sitten”:** aika kertoo, milloin auto viimeksi lähetti tietonsa Volvolle. Pysäköity auto lähettää niitä harvoin, joten aika voi pysyä samana, vaikka haet tiedot uudelleen. Volvon tunnukset -näkymässä näet, milloin Lataamo haki ne.
- **Auto ei näy:** varmista, että auto on liitetty samaan Volvo ID:hen Volvo Cars -sovelluksessa.

Volvo-yhteyden voi poistaa milloin tahansa: **Asetukset → Auton tiedot → Volvon tunnukset → Kirjaudu ulos**.

## Polestar

Polestarilla on oma virallinen palvelunsa, Data Portal, josta omistaja voi luoda maksuttoman avaimen oman autonsa tietoihin. Volvon tunnukset eivät käy Polestariin. Palvelu koskee EU- ja ETA-alueen autoja: Polestar 2, 3 ja 4.

1. Kirjaudu osoitteessa [data-portal.polestar.com](https://data-portal.polestar.com) sillä Polestar-tilillä, johon auto on liitetty.
2. Avaa **Data Portal API → Credential** ja luo uusi avain. Anna sille oikeus akun tietoihin (battery). Muita oikeuksia Lataamo ei tarvitse.
3. Ota talteen samalta sivulta kolme tunnusta: **App client ID**, **Expected x-client-id header** ja **Client secret**. Client secret näytetään vain kerran. Jos se katoaa, luo uusi avain.
4. Avaa Lataamossa **Asetukset → Auton tiedot → Polestarin tunnukset**, liitä kolme tunnusta ja paina **Tallenna ja tarkista**. Auton varaus tulee näkyviin heti, eikä erillistä kirjautumista ole.

Tunnukset tallennetaan vain puhelimen avainnippuun, eivätkä ne lähde muualle kuin Polestarille.

Avain vanhenee. Portaalissa päivä lukee kohdassa **Expires on**, esimerkiksi 90 päivän päästä. Luo silloin uusi avain ja vaihda Lataamoon uusi App client ID ja Client secret. Yhden tunnuksen voi vaihtaa napista **Vaihda**, ja muut säilyvät.

Jos jokin ei toimi:

- **Polestar ei hyväksynyt tunnuksia:** tarkista App client ID ja Client secret. Avain on voinut myös vanhentua, ja silloin tarvitset uuden.
- **Polestar ei antanut lupaa auton tietoihin:** tarkista, että avaimella on oikeus akun tietoihin ja että x-client-id on kopioitu portaalin kohdasta Expected x-client-id header. Se ei ole sähköpostiosoitteesi.
- **Polestar-tililtä ei löytynyt autoa:** varmista, että auto on liitetty samaan Polestar-tiliin.
- **Polestar ei ole vielä saanut auton tietoja:** yritä uudelleen, kun autolla on ajettu.

Yhteyden voi poistaa milloin tahansa: **Asetukset → Auton tiedot → Polestarin tunnukset → Poista tunnukset**. Itse avaimen voi poistaa Polestarin Data Portalissa.
