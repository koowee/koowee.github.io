---
title: "Kirjanpainajan ohje"
description: "Näin käytät Kirjanpainajaa: käyttöönotto, kirjaukset ja kuitit, ALV, laskutus, sopimukset ja puukaupat, metsäpäiväkirja, metsätilat ja metsäsuunnitelma, veroilmoitukset, vuoden päättäminen, varmuuskopiot sekä iPhone- ja iPad-sovellus."
---
Tämä on tiivistelmä Mac-sovelluksen omasta ohjeesta, joka on kohdassa **Ohje → Kirjanpainajan ohje**. Sovelluksen ohje on tarkempi, ja sen aiheet ovat samassa järjestyksessä kuin sovelluksen sivupalkki. iPhonen ja iPadin sovelluksessa ei ole omaa ohjetta, joten sen ohje on tämän sivun lopussa kokonaan. Painikkeet on nimetty kuten sovelluksessa.

## Mikä Kirjanpainaja on

Kirjanpainaja on toiminimen kirjanpito- ja veroapuri Macille. Siinä on kaksi osiota: **Metsätalous**, josta tulevat metsätalouden veroilmoituksen (2C) luvut, ja **Toiminimi**, josta tulevat elinkeinotoiminnan veroilmoituksen (5) luvut. Lisäksi se laskee vuoden ALV-ilmoituksen.

Metsätilan omistajalle Kirjanpainajassa on metsätilat kuvioineen, Metsään.fi:n metsäsuunnitelma kartalla, metsäpäiväkirja ja puukaupat. iPhonen ja iPadin Kirjanpainaja Mobiili lähettää Macille kuitteja ja päiväkirjamerkintöjä ja näyttää metsätilat maastossa.

Kirjanpainaja pitää kirjaa tuloista ja menoista, laskee ALV:n, liittää kirjauksiin kuitit, laskee matkat, konetunnit ja poistot ja näyttää veroilmoitusten luvut samassa järjestyksessä kuin OmaVerossa.

Kirjanpainaja **ei**:
- lähetä mitään OmaVeroon. Kopioit luvut itse.
- hoida henkilöverotusta, kuten kotitalousvähennystä.
- ota yhteyttä pankkiin. Tiliotteet tuodaan tiedostoina.

Kirjanpainaja ei ole vero- tai kirjanpitoneuvontaa. Tarkista luvut ennen ilmoittamista. Luvut lasketaan näiden oletusten mukaan. Jos jokin ei sovi tilanteeseesi, kysy kirjanpitäjältä tai Verohallinnolta ennen kuin käytät lukuja.
- Toimintamuodot ovat toiminimen elinkeinotoiminta (lomake 5) ja metsätalous (lomake 2C). Muita yritysmuotoja ei tueta.
- ALV-ilmoitus lasketaan vuodelle valitun ALV-kauden mukaan (kuukausi, neljännesvuosi tai kalenterivuosi), ja kanta valitaan kirjauksen päivän mukaan, paitsi hyvityslaskussa, joka käyttää alkuperäisen laskun kantaa.
- Kirjaus kuuluu kirjauksen päivän vuoteen.
- Myyntilaskun myynti kirjataan toimituspäivälle (suoriteperuste).

## Käyttöönotto

Tyhjä kirjanpito avaa tervetuloikkunan, josta pääsee näihin vaiheisiin. Sen saa takaisin valikosta **Ohje → Aloitusohje…**.

1. Avaa **Asetukset** ja valitse Yleiset-välilehdellä **Tallennuskansio**. Kansio voi olla iCloud Drivessa, Dropboxissa, Google Drivessa, OneDrivessa tai missä tahansa Macin kansiossa. Sen alle tulee kansio *Kirjanpainaja*, jossa ovat kuitit, Saapuneet ja varmuuskopiot.
2. Valitse Asetuksissa toimiala. Se määrää aloituskategoriat. Laskenta on kaikilla toimialoilla sama.
3. Jos et ole ALV-rekisterissä, valitse **Asetukset → Verotus → ALV-velvollinen alkaen → Ei ALV-velvollinen**. Uusi vuosi on oletuksena ALV-velvollinen.
4. Valitse työkalupalkin **Vuosi**-valikosta vuosi, jota kirjaat.
5. Tarkista vuoden asetukset: kilometrikorvaus, pienhankintarajat, määräpäivät ja koneiden tuntihinnat. Ensimmäisellä vuodella ne ovat tyhjiä, ja seuraavat vuodet kopioivat ne edelliseltä vuodelta.
6. Jos teet poistoja, aseta toiminimen poistopohjan aloitusvuosi ja menojäännös. Lisää metsätalouden koneet, rakennukset ja metsätiet ja -ojat hyödykkeinä omine menojäännöksineen.
7. Tee ensimmäinen kirjaus: **Kirjaukset → Uusi kirjaus**.

Vanhan Excel-pohjan vuoden voi tuoda **Tuonti**-sivulla painikkeella **Tuo Excel-työkirja…**. Ennen tallennusta näet esikatselun, ja tuonnin voi perua.

Muulla ohjelmalla tai omalla taulukolla pidetyt vanhat vuodet voi tuoda **historiaksi** painikkeella **Tuo vanha vuosi taulukosta…** (CSV tai Excel). Valitse, mikä sarake on päivä, selite, summa, ALV ja kategoria tai tili, ja anna jokaiselle tiedoston kategorialle sovelluksen kategoria. Valinnat muistetaan seuraavaa tiedostoa varten. Esikatselussa näet rivit sekä vuoden tulot, menot ja tuloksen osioittain. Historiavuosi näkyy Analyysissä ja vuosivertailussa merkinnällä ”(historia)”, mutta siitä ei tehdä veroilmoituksia, sitä ei lukita eikä siihen voi kirjata. Alkuperäinen tiedosto tallentuu vuoden Vanhat aineistot -kansioon. Historian voi perua Tuonti-sivulla.

## Vuoden kulku

1. **Kuitit talteen.** Tallenna kuitit Saapuneet-kansioon tai suoraan Kirjaukset-sivulle.
2. **Kirjaukset.** Kategoria ratkaisee, mihin veroilmoituksen kohtaan kirjaus menee.
3. **Matkat ja konetunnit.**
4. **Maksujen täsmäytys** (valinnainen). Tuo tiliotteet ja yhdistä maksut kirjauksiin.
5. **Poistot.**
6. **Veroilmoitukset.** Kopioi luvut OmaVeroon.
7. **Vuoden päättäminen.** Korjaa tai kuittaa huomautukset, liitä jätetyt ilmoitukset, lukitse vuosi ja tallenna vuosiarkisto.

## Yleiskatsaus ja Analyysi

**Yleiskatsaus** näyttää valitun vuoden yhdellä silmäyksellä. Ylimpänä on **Tehtävää**: Saapuneissa odottavat kuitit, vuoden tarkistuksen kuittaamattomat huomautukset ja lähestyvä määräpäivä. Rivit vievät kyseiselle sivulle. Sen alla ovat tulos osioittain, ALV, ennakonpidätykset, avoimet laskut, sopimukset ja päättyvät takuut. Alimpana **Tila** kertoo viimeisimmän varmuuskopion ja puhelimen lukujen päivityksen.

**Analyysi** näyttää tulot, menot ja ALV:n kuukausittain sekä menot kategorioittain, ja vertaa vuosia keskenään. Luvut täsmäävät aina veroilmoitukseen.

## Kirjanpito

### Kirjaukset ja kuitit

Kirjaukset-sivulla ovat valitun vuoden tulot ja menot. Niitä voi rajata osion ja kategorian mukaan ja hakea. Kirjaukset numeroidaan vuosittain, esimerkiksi 2026-001.

Kuitin saa kirjattua kolmella tavalla:
- Tallenna kuitti (PDF tai kuva) kansioon *Kirjanpainaja/Saapuneet*, esimerkiksi puhelimesta. Se näkyy **Saapuneet**-sivulla, jolta valitset **Kirjaa…**.
- Pudota tiedosto Kirjaukset- tai Saapuneet-sivulle.
- Valitse kuitti kirjauksen muokkausikkunassa painikkeella **Valitse kuitti…**.

Kirjanpainaja lukee kuitista päivän, myyjän, summan, ALV:n ja tuoterivit ja ehdottaa niitä. Lukeminen tehdään Macilla. Tarkista ehdotukset aina ennen tallennusta. Jos kuitissa on rivejä eri ALV-kannoilla, kukin kanta tallentuu omaksi kirjauksekseen samalla kuitilla.

Tallennettaessa kuitti nimetään muotoon *vvvv-kk-pp_osio_selite* ja siirretään kansioon *Kirjanpainaja/Kuitit/vuosi*. Muut saman kirjauksen tiedostot, kuten takuutodistus tai lasku, lisätään **liitteiksi**.

Valitun rivin sisällön näkee välilyönnillä kuten Finderissa, esimerkiksi kuitin tai päiväkirjamerkinnän kuvat.

Tulokirjaukselle voi merkitä **ennakonpidätyksen**, jos maksaja on tilittänyt sen suoraan verottajalle, esimerkiksi puukaupassa. Kalustohankinnalle valitaan **Käsittely**: pienhankinta, lyhyt käyttöikä tai poistopohjaan. Metsätielle ja -ojalle on oma kategoria **Metsätiet ja -ojat**.

### ALV

Jokaisella kirjauksella on summa, ALV-käsittely ja ALV-kanta. Valitse kohdasta **Summa on**, onko kirjoittamasi summa verollinen vai veroton. Kirjanpainaja laskee loput.

- Kategoria ehdottaa ALV-käsittelyn. Sitä voi muuttaa kirjauskohtaisesti.
- Kanta haetaan päivän mukaan, joten esimerkiksi 1.9.2024 voimaan tullut 25,5 % ja 1.1.2026 voimaan tullut 13,5 % menevät oikein.
- Kun toimiala on sähkötyöt tai rakennustyöt, mukana on rakentamispalvelun käännetty ALV.

Vuoden ALV-kausi ja se, mistä kuukaudesta alkaen olet ALV-velvollinen, valitaan kohdassa **Asetukset → Verotus → Arvonlisävero**. Kautta ei voi vaihtaa kesken vuoden. Metsänomistaja on alkutuottaja: pelkän maa- tai metsätalouden ALV-kausi on kalenterivuosi. Jos sinulla on myös toiminimi, molempien ALV ilmoitetaan samalla ilmoituksella, joten tarkista oma kautesi OmaVerosta.

### Maksut ja tiliotteet

Maksujen täsmäytys otetaan käyttöön kohdassa **Asetukset → Yleiset → Näytettävät ominaisuudet**. Pankin CSV tai Excel, luottokortin Excel ja PayPalin CSV tuodaan **Tuonti**-sivulla. Nordean, OP:n, Bank Norwegianin ja PayPalin tiedostot tunnistetaan suoraan. Jo tuodut rivit ohitetaan, joten päällekkäisiä tiliotteita voi tuoda huoletta.

Muiden pankkien ja korttien CSV- tai Excel-otteet tuodaan samalla tavalla. Jos muotoa ei tunnisteta, valitse sarakkeet (päivä, summa tai erikseen pois ja sisään, saaja, selite, viesti, viite, saldo) ja tili, jonka ote on, tai luo uusi tili. Valinnat muistetaan, joten saman pankin seuraava ote avautuu valmiina ja vahvistat vain tilin. Valitse samalle tilille aina sama tili, niin jo tuodut rivit tunnistetaan.

**Täsmäytys**-sivu ehdottaa, mikä tiliotteen rivi maksaa minkäkin kirjauksen. Rivistä, jolle ei ole kirjausta, voi tehdä kirjauksen painikkeella **Tee kirjaus…**. Omat siirrot, kuten kortin maksu pankkitililtä, tunnistetaan, jotta mitään ei lasketa kahdesti. Tiliotteen rivi ei itse muuta veroilmoituksen lukuja.

## Myynti

### Laskutus

Laskutus-sivulla tehdään myyntilaskut, paikan päällä maksettujen myyntien kuitit ja hyvityslaskut. Täytä ensin **Asetukset → Yritys → Toiminimen tiedot**: nimi, Y-tunnus, osoite ja IBAN.

- **Uusi lasku** avaa luonnoksen. ALV-kanta määräytyy toimituspäivän mukaan. Mukana ovat kotitalousvähennyksen työn osuus, rakentamispalvelun käännetty verovelvollisuus ja EU-palvelumyynti.
- **Lähetä** antaa laskulle numeron ja viitteen, kirjaa myynnin ja tekee PDF:n, jossa on pankkiviivakoodi ja QR-koodi. PDF:n voi tulostaa, tallentaa tai lähettää Mailin kautta.
- Lähetettyä laskua ei muuteta. Virhe korjataan **hyvityslaskulla**, joka voi olla myös osittainen.
- Kun viite ja summa täsmäävät, tiliotteen tuonti merkitsee laskun maksetuksi. Jos summa poikkeaa, maksu näkyy ehdotuksena Täsmäytys-sivulla.

### Sopimukset ja puukaupat

**Sopimukset** seuraa myynti- ja ostosopimuksia, joiden työt ja rahat tulevat myöhemmin, kuten puukauppaa, joka allekirjoitetaan yhtenä vuonna, hakataan seuraavana ja maksetaan erissä. Sopimus ei tee kirjauksia. Se kokoaa liitetyt kirjaukset ja vertaa niitä arvioon ja maksueriin. Myöhässä olevat erät näkyvät kortilla ja Yleiskatsauksessa.

Metsätalouden pysty- tai hankintakauppa on **puukauppa**. Sille annetaan metsätila, kuviot, puutavaralajit arvioituine ja mitattuine määrineen sekä hakkuuaika. **Hakkuu tehty** kirjaa hakkuun päiväkirjaan ja kuittaa valitut suunnitelman työt. Puukauppa näkyy kuvion tiedoissa ja Vuosikellossa.

## Metsä

### Päiväkirja ja matkat

**Päiväkirja ja matkat** -sivulle kirjataan, mitä metsässä tai toiminimen työssä tehtiin. Merkinnässä on päivä, teksti, osio ja halutessa metsätila, kuviot, kilometrit, peräkärry, työlaji, koneiden tunnit, pinta-ala ja enintään 20 kuvaa.

- Kun merkinnässä on kilometrejä, se on myös **matka**. Korvaus lasketaan vuoden kilometrikorvauksesta, ja peräkärrystä tulee lisä. Metsätilan valinta täyttää tilan matkan. Ilman kilometrejä merkintä on pelkkä päiväkirjamerkintä.
- Merkinnällä voi kuitata metsäsuunnitelman töitä tehdyiksi. Saman päivän työ usealla kuviolla on yksi merkintä, ja kilometrit lasketaan kerran.
- **Koneet**-kohdan tunnit tulevat Konetunnit-sivulle merkinnän päivälle.
- **Laske ala jäljestä…** laskee pinta-alan Garminin tai Suunnon jäljestä (GPX, FIT tai TCX), ja **Arkisto → Tuo jäljet kansiosta…** tuo vanhat työt historiaksi esimerkiksi Stravan arkistosta.
- Välilyönti valitulla rivillä avaa merkinnän esikatselun: kuvat, tiedot ja kartta. **Suodata** ja **Hae** rajaavat listaa, ja **Aseta metsätila** antaa tilan usealle merkinnälle kerralla.
- Puhelimella tehdyt merkinnät kuvineen tulevat Macille automaattisesti. Metsätalouden merkintää voi muokata ja sen voi poistaa myös puhelimella.

### Metsätilat

**Metsätilat**-sivulla on jokainen metsätila. Välilehdet ovat Tila (tiedot, asiakirjat ja kuvat), Kuviot (kartta ja lista), Vuosikooste, Vuosikello, Puusto ja Tilojen rahat. Sivu ei muuta veroilmoitusten lukuja, joten tietoja voi muuttaa myös lukitulle vuodelle.

- **Uusi metsätila** lisää tilan nimen ja meno-paluumatkan kanssa. Tila toimii myös ilman Metsään.fi-tietoja.
- **Tila**-välilehden ylimpänä ovat kiinteistötunnus, kunta, pinta-ala ja omistusosuus.
- Sen **Asiakirjat** kokoaa tilan tiedostot, kuten kauppakirjan ja lainhuudon. Tiedostot kopioidaan tallennuskansion kansioon *Kirjanpainaja/Metsätilat*.
- Sen **Kuvat** näyttää kaikki tilan kuvat vuosittain, ja sinne voi tuoda tilan omia kuvia. Kuvan voi siirtää kuvioon vetämällä tai valikon valinnalla **Siirrä kuvioon**.
- **Vuosikooste** näyttää vuoden käynnit, kilometrit, rahat ja tehdyt työt kuvioittain.
- **Vuosikello** näyttää tulevat, vuodettomat ja tehdyt työt vuosittain ja työlajeittain, myös kaikilta tiloilta yhdessä. Myöhästyneet työt, avoimet havainnot ja puukaupat näkyvät omina riveinään.
- **Puusto** näyttää tilan puuston kuutiot, vuotuisen kasvun ja suuntaa-antavan hakkuuarvon kuvioittain. Kantohinnat haetaan hinta-alueittain Luken tilastotietokannasta (lähde Metsäteollisuus ry, CC BY 4.0), ja omat hinnat menevät niiden edelle. Arvo ei ole kauppahinta. Yleiskatsauksen kortti **Metsävarallisuus (arvio)** laskee tilat yhteen.
- Metsätalouden kirjaukselle voi valita metsätilan ja kuvion. **Tilojen rahat** vertaa tilojen tuloja ja kuluja. Summat ovat tuloverosummia, eikä tila muuta veroilmoitusten lukuja.

### Metsäsuunnitelma ja kartta

Kuviot tuodaan Metsään.fi:stä tai lisätään itse. Jokaisella kuviolla on omat tiedot, metsäsuunnitelma, historia, havainnot ja kuvat.

- Lataa Metsään.fi-palvelusta tilan metsävaratiedot XML-tiedostona ja paina **Tuo Metsään.fi-tiedosto…**. **Tuo myös toimenpide-ehdotukset** tuo suunnitelman ehdotukset. Ennen tuontia näet, montako kuviota tulee, päivittyy tai poistuu. Omistajan tietoja ei lueta.
- Tiedoston voi tuoda uudelleen, kun tiedot päivittyvät. Omat työt, siirretyt vuodet ja päiväkirjan kytkennät säilyvät.
- **Uusi kuvio…** lisää oman kuvion ilman Metsään.fi-tietoja. Myöhemmässä tuonnissa se yhdistyy saman numeron kuvioon.
- Kartta värittää kuviot kehitysluokan tai **hoitotarpeen** mukaan: punainen myöhässä tai avoin vakava havainto, oranssi tänä vuonna, keltainen 1–2 vuoden päästä ja vihreä tehty kolmen viime vuoden aikana. **Tehdyt työt** piirtää päiväkirjaan tallentuneet työalat kartalle.
- Maanmittauslaitoksen maastokartta, taustakartta, ortokuva ja **Kiinteistörajat** (tilojen rajat minkä tahansa pohjakartan päällä) tarvitsevat oman, maksuttoman **API-avaimen** (omatili.maanmittauslaitos.fi), joka liitetään kohtaan **Asetukset → Metsä → Kartta**. Avain tallentuu Macin Avainnippuun.
- Kuvion **Suunnitelma**-osassa työn vuoden voi muuttaa, ja **Lisää oma…** lisää oman työn. Työ on tehty, kun päiväkirjamerkintä kuittaa sen tai Metsään.fi on merkinnyt sen tehdyksi.
- **Havainnot** pitää kirjaa tuhoista ja muista maastossa nähdyistä asioista vakavuuksineen. Avoimen havainnon kuviossa on kartalla varoitusmerkki. Myrsky- ja hyönteishavainnossa on linkki Metsäkeskuksen sivulle Tuhot metsissä.
- Kartan yläreunan **Kuvat** näyttää päiväkirjan kuvat siinä kohdassa, jossa ne on otettu, jos kuvassa on sijainti.
- Kuvion osio **Kuvat** kokoaa kuvion kuvat vuosittain. **Vertaa…** näyttää kaksi kuvaa vierekkäin, ja **Tuo kuvia…** tuo vanhoja kuvia ilman päiväkirjamerkintää.
- **Lisätaso** näyttää kartalla Suomen metsäkeskuksen avoimen tason: puuston pituuden, maaston kosteuden tai korjuukelpoisuuden. Selitteessä ovat värit, peittävyys ja klikatun kohdan arvo (puhelimessa pidä sormea kartalla). Tasot eivät tarvitse avainta.
- **Metsätuhot**: Lisätasoissa ovat myös Hyönteistuhohakkuut ja Myrskytuhohakkuut (Metsäkeskukselle ilmoitetut tuhohakkuut tältä ja kahdelta edelliseltä vuodelta) sekä Kirjanpainajariski (Metsäkeskuksen riskiruudut). Tilan tiedoissa on kohta Metsätuhot lähistöllä: tuhohakkuut 5 km säteellä ja kuvioille osuva riski. Mac hakee ne automaattisesti kerran päivässä, kun tila avataan, ja lähettää silloin kuvioiden ympäristön koordinaatit Metsäkeskukselle ja kirjanpainajariskin osalta Esrin ArcGIS-pilvipalveluun (katso tietosuojaseloste). Varttuneelle kuusikuviolle, jonka lähellä on tuore hyönteistuhohakkuu tai merkittävä riski, tulee kuvion tietoihin ja Vuosikelloon rivi Tarkista kirjanpainaja. Sama näkyy puhelimessa ja iPadissa.

### Konetunnit

**Konetunnit**-sivulle kirjataan omien koneiden, esimerkiksi mönkijän, käyttö. Arvo on tunnit kertaa koneen vuoden tuntihinta. Tunnit voi kirjata myös päiväkirjamerkinnän Koneet-kohdassa Macilla tai puhelimella. Koneet ja tuntihinnat lisätään kohdassa **Asetukset → Metsä → Koneet**.

## Omaisuus

### Poistot

**Poistot**-sivulla ovat toiminimen poistopohja (enimmäispoisto 25 %) ja metsätalouden hyödykeluettelo, jossa poistot lasketaan hyödykkeittäin ryhmissä koneet ja laitteet (25 %), rakennukset (10 %) sekä metsätiet ja -ojat (15 %). Lomakkeelle 2C siirtyvät ryhmien summat. Tyhjä poisto tarkoittaa enimmäispoistoa, ja **Poistoaika-arvio** kertoo, minä vuonna hyödyke on silloin poistettu kokonaan. Samalla sivulla lasketaan metsävähennys.

### Takuut

**Takuut** näyttää ostokset, joilla on takuuta jäljellä. Takuu lisätään kirjaukselle tai puhelimella kuittia lähetettäessä. 60 päivän sisällä päättyvät takuut näkyvät oranssina.

## Verotus

### Veroilmoitukset

Veroilmoitukset-sivu näyttää kortteina lomakkeen tilan, luvut, liitteet ja vuoden päättämisen. Kohta **Näin ilmoitat** opastaa OmaVeron täyttämisessä. Sivulla ovat ALV-ilmoitus sekä lomakkeet 2C ja 5 samassa järjestyksessä kuin OmaVerossa. Luvun vieressä on kopiointipainike, joka kopioi luvun OmaVeron muodossa (esimerkiksi 1092,96). Luvun avaaminen näyttää kirjaukset, joista se koostuu.

Kuukauden tai neljännesvuoden ALV-kaudella ALV-lomake luettelee vuoden kaudet: tila, määräpäivä ja maksettava vero. Kauden avaaminen näyttää sen rivit. Tyhjäkin kausi ilmoitetaan.

Kun olet antanut kauden ALV-ilmoituksen, paina **Merkitse ilmoitetuksi**. Kauden ALV-luvut jäädytetään, eikä kauden kirjauksia voi muuttaa niin, että ALV muuttuisi. **Avaa lukitus…** avaa kauden, ja syy tallentuu muutoslokiin. Jos luvut ovat muuttuneet, kun kausi merkitään uudelleen, Kirjanpainaja näyttää erotuksen ja kehottaa tekemään korjausilmoituksen OmaVerossa.

Kun olet jättänyt ilmoituksen, liitä sen PDF lomakkeelle painikkeella **Liitä jätetty ilmoitus…**. Kuukauden tai neljännesvuoden kaudella ALV-ilmoitus liitetään avatulle kaudelle (`2026 ALV Q1.pdf`). Vuosilta ennen Kirjanpainajaa voi säilyttää vanhat aineistot sellaisinaan.

Lomakkeen 5 ja ALV-ilmoituksen kohdalla on lista **Täytä itse OmaVerossa**: kohdat, joita Kirjanpainaja ei laske, kuten edustuskulut, YEL-maksut ja työhuonevähennys. EU-tavarakauppaa ja maahantuontia ei tueta.

### Vuoden päättäminen ja lukitus

**Vuoden päättäminen** -sivu kokoaa vuoden viimeiset vaiheet:

1. **Tarkistukset.** **Tarkista nämä** -huomautukset, kuten puuttuva kuitti tai kategoria, pitää korjata tai kuitata. Kuittaukseen kirjoitetaan aina syy. **Tiedoksi**-kohdat eivät estä lukitusta.
2. **Ilmoitukset.** Tarkista, että jokaiselle lomakkeelle, jolla on lukuja, on liitetty jätetty ilmoitus. Jos ilmoitusta ei tarvinnut antaa, kuittaa sen huomautus vaiheessa 1. Jokainen ALV-kausi pitää myös merkitä ilmoitetuksi ennen lukitusta.
3. **Lukitus.** **Lukitse vuosi…** jäädyttää veroilmoitusten luvut ja tallentaa niille tarkistussumman. Lukitun vuoden kirjauksia ei voi muuttaa.
4. **Varmuuskopio.** Lukitus ottaa heti varmuuskopion.
5. **Vuosiarkisto.** **Tallenna vuosiarkisto…** tallentaa vuoden Excelin, kuitit, liitteet, jätetyt ilmoitukset ja kuittaukset yhdeksi zip-tiedostoksi.

Lukitun vuoden saa auki painikkeella **Avaa lukitus…**. Syy tallentuu muutoslokiin. Säilytä vuosiarkisto vähintään kuusi vuotta verovuoden päättymisestä. Toiminimen kirjanpitokirjat säilytetään kymmenen vuotta.

## Asetukset

Asetuksissa on kuusi välilehteä:
- **Yleiset**: ulkoasu, tallennuskansio, Saapuneet-kansio ja näytettävät ominaisuudet.
- **Yritys**: toimiala ja toiminimen tiedot (nimi, Y-tunnus, osoite ja IBAN).
- **Verotus**: vuoden asetukset kuten kilometrikorvaus ja määräpäivät, ALV-kausi, poistot ja kategoriat.
- **Metsä**: koneet ja tuntihinnat, metsätilat sekä kartan API-avain.
- **Mobiili ja iCloud**: puhelimen yhteys Maciin.
- **Varmuuskopiot**: varmuuskopiot ja palautus.

## iPhone ja iPad

### Käyttöönotto ja yhteys Maciin

iPhonen ja iPadin Kirjanpainajalla lähetetään kuitteja ja päiväkirjamerkintöjä Macille ja katsotaan lukuja. Välilehdet ovat **Kuitit**, **Päiväkirja**, **Metsätilat** (kun Macilla on metsätila, ks. **Metsä puhelimessa ja iPadilla**; tilalla ilman metsäsuunnitelmaa näkyvät tilan tiedot, asiakirjat ja tilan omat kuvat), **Yleiskatsaus** ja **Kirjaukset**. Veroilmoitukset avautuvat Yleiskatsauksen painikkeesta **Veroilmoitukset**. Se ei muuta kirjanpitoa: kuitti menee Macin **Saapuneet**-kansioon, ja Mac kirjaa sen kuten muutkin.

Kuittien ja päiväkirjan käyttö on kohdassa **Kuitit ja päiväkirja puhelimessa**, ja metsätilat, kuviot ja kartta kohdassa **Metsä puhelimessa ja iPadilla**.

#### Käyttöönotto

1. Ota Macilla käyttöön **Asetukset** → Mobiili ja iCloud → **Mobiilisovellus**. Silloin Mac julkaisee luvut iCloudiin (iCloud-tilisi yksityiseen tietokantaan) ja kirjoittaa ne myös tiedostoon *Kirjanpainaja/Mobiili/tilannekuva.json*.
2. Tarkista, että puhelin on kirjautunut iCloudiin samalla Apple ID:llä kuin Mac.
3. Avaa puhelimen Kirjanpainaja ja paina **Etsi Mac iCloudista**. Kansiota ei tarvitse valita. Tallennuskansion voi valita myöhemmin Kuitit-välilehden asetuksista, jos haluat avata kuitteja puhelimessa.

Jos et käytä iCloudia, yhteys kulkee tallennuskansion kautta:

1. Varmista, että Macin tallennuskansio näkyy puhelimen **Tiedostot**-sovelluksessa (ohjeet palveluittain alla).
2. Paina puhelimessa **Valitse tallennuskansio** ja valitse sama kansio kuin Macilla: kansio, jonka sisällä on *Kirjanpainaja*-kansio. Kansion voi vaihtaa myöhemmin Kuitit-välilehden asetuksista. Jos otat puhelimen käyttöön ennen Macia, valitse tyhjä kansio ja paina **Luo Kirjanpainaja-kansio tähän**. Valitse sama kansio myöhemmin Macin tallennuskansioksi.

Ennen käyttöönottoa voit katsoa, miltä luvut näyttävät: aloitusnäytön **Kokeile esimerkkiluvuilla** näyttää keksityn vuoden Yleiskatsauksessa, Kirjauksissa ja Veroilmoituksissa sekä keksityn metsätilan Metsätilat-välilehdellä. Ylhäällä lukee silloin "Esimerkkiluvut, keksittyä aineistoa". **Lopeta** palaa aloitusnäyttöön. Esimerkki ei tallenna mitään eikä koske tallennuskansioon.

#### Luvut iCloudin kautta

Kun Macin Mobiilisovellus on päällä, Mac julkaisee luvut myös iCloudiin (iCloud-tilisi yksityiseen tietokantaan). Puhelin hakee ne sieltä ensin, yleensä muutamassa sekunnissa, kun sovelluksen avaa tai kun Mac julkaisee uudet luvut. Jos iCloudissa ei ole lukuja, puhelin lukee ne kansion tiedostosta kuten ennenkin.

Puhelimen asetuksissa (Kuitit → asetukset) valitaan **Yhteys Maciin**: **iCloud** tai **Kansio**. iCloud-yhteydellä kuitit, liitteet ja päiväkirjamerkinnät kulkevat Macille iCloudin kautta, eikä tallennuskansiota tarvita; sen voi valita kuittien avaamista varten. Uusi puhelin siirtyy iCloud-yhteyteen itse, kun Mac julkaisee luvut iCloudiin. Puhelin, joka on otettu käyttöön kansion kanssa, kysyy kerran, vaihdetaanko iCloud-yhteyteen. Kansion kautta jo lähetettyjä ei lähetetä uudelleen. Mac ja puhelin käyttävät samaa Apple ID:tä.

iCloud-yhteydellä Kuitit- ja Päiväkirja-välilehden **Lähetetyt**-listalla näkyy jokaisen lähetyksen tila: **Odottaa lähetystä** (ei vielä iCloudissa, esimerkiksi ilman verkkoa), **Lähetetty, odottaa Macia**, **Macilla** (Mac toi sen), **Käsitelty Macilla** (kuitti on kirjattu tai ohitettu) ja **Mac ei voi tuoda** syineen. Kesken olevat näkyvät aina, mutta Macin jo tuomat kootaan yhden rivin alle (esimerkiksi **Macilla 12 merkintää**), joka avautuu napauttamalla ja muistaa valinnan. Lähetys säilyy puhelimessa, kunnes Mac on tuonut sen. Pyyhkäisemällä lähetyksen voi perua, jos Mac ei ole vielä tuonut sitä. Jos puhelin ei ole kirjautunut iCloudiin, uudet kuitit ja merkinnät näkyvät otsikon **Odottaa iCloudia** alla ja lähtevät, kun puhelin taas löytää Macin tiedot. Jos Macin tiedot eivät näy, välilehdet kertovat iCloudin syyn (esimerkiksi kirjaudu iCloudiin tai päivitä sovellus). Yli 40 Mt:n tiedostoa ei voi lähettää. Jos puhelimessa on toisella iCloud-tilillä tehtyjä lähetyksiä, puhelin kysyy ennen kuin lähettää ne tämän tilin Macille.

Yleiskatsauksen yläosassa näkyy kaksi aikaa: **Macin luvut tehty** kertoo, milloin Mac viimeksi julkaisi luvut, ja **Tarkistettu iCloudista** kertoo, milloin puhelin viimeksi sai iCloudista vastauksen. Jos iCloudiin ei saada yhteyttä, puhelin näyttää viimeksi haetut luvut ja syyn oranssilla. Kuitit-välilehden asetusten kohdassa **iCloud-yhteys** näkyy iCloud-tilin nelimerkkinen tunniste, jonka pitää olla sama kuin Macin asetuksissa. Siellä on myös **Kopioi yhteysloki** vianselvitystä varten.

Mac hakee iCloudista myös puhelimen iCloud-yhteydellä lähettämät kuitit, liitteet ja päiväkirjamerkinnät: kun Mac avataan tai tulee etualalle, kun puhelin lähettää jotain (iCloud ilmoittaa siitä Macille hetkessä), minuutin välein ja Asetusten painikkeesta **Hae puhelimen lähetykset**. Kuitti menee **Saapuneet**-kansioon ja päiväkirjamerkintä kuvineen **Päiväkirja ja matkat** -sivulle, kumpikin vain kerran. Suljettu Mac ei hae mitään, vaan lähetykset odottavat iCloudissa, kunnes Mac avataan. Jos Mac ei voi tuoda lähetystä, esimerkiksi koska merkinnän vuosi on lukittu, lähetys jää odottamaan, syy näkyy Asetuksissa ja puhelimessa, ja Mac yrittää uudelleen jokaisella haulla. Kun Mobiilisovellus on pois päältä tai toinen Mac julkaisee puhelimen luvut, tämä Mac ei tuo lähetyksiä.

#### Tallennuspalvelu Tiedostot-sovellukseen

- **iCloud Drive** on valmiina, kun iCloud Drive on päällä (Asetukset → oma nimi → iCloud).
- **Dropbox**, **Google Drive** ja **OneDrive**: asenna palvelun oma sovellus puhelimeen ja kirjaudu sillä sisään. Avaa sitten Tiedostot-sovelluksessa **Selaa**, paina oikean yläkulman kolmea pistettä, valitse **Muokkaa** ja laita palvelu päälle.

Kun valitset kansiota Kirjanpainajassa, palvelu löytyy kohdasta **Selaa** → Sijainnit.

#### Luvut iCloud Driven kautta

Dropbox, Google Drive ja OneDrive voivat näyttää puhelimelle tuntikausia vanhaa versiota Macin luvuista, kunnes kansion avaa puhelimen Tiedostot-sovelluksessa. Silloin myös Macilla kirjatut tai ohitetut kuitit näkyvät puhelimen Saapuneissa. iCloud Drive päivittyy puhelimeen yleensä nopeammin, mutta sekään ei aina ole heti: iCloud voi viivyttää siirtoa, varsinkin puhelimelta pilveen. Jos tallennuskansio on muualla kuin iCloud Drivessa, luvut kannattaa kirjoittaa erilliseen mobiilikansioon:

1. Valitse Macilla **Asetukset** → Mobiili ja iCloud → **Valitse mobiilikansio…** ja valitse iCloud Drivesta kansio, esimerkiksi *Kirjanpainaja Mobiili*. Mac kirjoittaa luvut sen tiedostoon *tilannekuva.json* ja poistaa vanhan tiedoston tallennuskansiosta.
2. Valitse puhelimessa Kuitit-välilehden asetuksista **Lukujen kansio** → **Valitse kansio** ja sama iCloud Driven kansio.

Kuitit kulkevat edelleen tallennuskansion Saapuneet-kansion kautta. **Käytä tallennuskansiota** palauttaa kummallakin laitteella oletuksen.

#### Luvut puhelimessa

- **Yleiskatsaus**: vuoden tulos osioittain, ALV, ennakonpidätykset ja seuraava määräpäivä kuten Macilla.
- **Kirjaukset**: haku, suodattimet ja kirjauksen kuitit.
- **Veroilmoitukset**: lomakkeiden rivit. Rivin kopiopainike kopioi summan OmaVeroon sopivassa muodossa (1234,50). Kuukauden tai neljännesvuoden ALV-kaudella ALV näyttää kaudet tiloineen (avoin määräpäivineen tai ilmoitettu päivämäärineen) ja maksettavine veroineen, ja kauden avaaminen näyttää sen rivit. Kausi merkitään ilmoitetuksi Macilla.

Luvut ovat Macin viimeksi kirjoittamat. Yleiskatsaus kertoo, milloin ne päivitettiin, ja vedä alas hakeaksesi uusimmat. Jos iCloud Drivessa on uudempi versio kuin puhelimessa oleva, Yleiskatsaus kertoo sen haettavan ja näyttää siihen asti vanhat luvut. Jos tallennuspalvelu antaa vanhemman version kuin puhelin on jo näyttänyt, tai toinen Mac kirjoittaa samaan tiedostoon, siitäkin tulee oranssi huomautus.

#### Hyvä tietää

- Kuitti voi näkyä Macin Saapuneissa vasta, kun tallennuspalvelu on ehtinyt lähettää sen. iCloud Drivekin voi viivyttää lähetystä, ja Dropbox, Google Drive ja OneDrive synkronoivat puhelimessa taustalla vielä hitaammin. Rivi **Ei vielä Macilla** kertoo, ettei kuitti ole vielä perillä.
- Jos puhelin ilmoittaa, ettei Macin tietoja löydy, tarkista että Mobiilisovellus on Macilla päällä ja että laitteilla on sama Apple ID. Jos yhteys kulkee kansion kautta, molemmissa pitää olla valittuna sama kansio (ja sama mobiilikansio, jos sellainen on käytössä).
- Kuitit-välilehden asetusten **Tietoja**-kohdassa ovat linkit verkkosivun ohjeeseen, tukeen ja tietosuojaselosteeseen, tuen sähköpostiosoite, sovelluksen versio ja **Ilmoita viasta**, joka kokoaa tukeen lähetettävän viestin valmiiksi (versiot, laitemalli, yhteys Maciin ja viimeisimpien virheiden tyypit, ei kirjauksia, kuvia eikä tiedostonimiä).

### Kuitit ja päiväkirja puhelimessa

Puhelimen **Kuitit**- ja **Päiväkirja**-välilehdet lähettävät kuitteja ja päiväkirjamerkintöjä Macille. Yhteyden valinta (iCloud tai kansio) on kohdassa **Käyttöönotto ja yhteys Maciin**.

#### Kuitit

- **Kuitit**: skannaa kuitti tai valitse kuva tai tiedosto (**Skannaa**, **Kuvista** tai **Tiedostoista**). Jos valitset useita kuvia tai tiedostoja kerralla, puhelin kysyy ennen lähetystä. Lista näyttää Saapuneet-kansion kuitit, joita Mac ei ole vielä kirjannut tai ohittanut. Tieto tulee Macin luvuista, joten kirjattu kuitti katoaa listalta, kun Mac on päivittänyt ne. Kuitti, jota Mac ei ole vielä käsitellyt, näkyy aina. Skannattu kuitti tallennetaan ensin puhelimeen. Jos lähetys tallennuskansioon epäonnistuu, kuitti lähetetään, kun avaat sovelluksen uudelleen. Lähetetty skannaus säilyy puhelimessa, kunnes Macin luvuista näkyy, että Mac on saanut kuitin. Puhelin ei poista sitä itsestään, vaikka vahvistus viipyisi. Jos olet siirtynyt iCloud-tilaan ja kansion kautta lähetetty kuitti ei vuorokaudessa näy Macin luvuissa, Kuitit-välilehdellä on **Lähetä iCloudin kautta**. Jos kuitti näyttää kadonneen matkalla, eli se puuttuu Saapuneista eikä Macin myöhemmin kirjoittamissa luvuissa ole sitä, Kuitit-välilehti kertoo sen ja tarjoaa painikkeen **Lähetä uudelleen**. Puhelin ei lähetä sitä itsestään, koska kuitti voi puuttua myös siksi, että poistit sen itse. Keskeytynyt lähetys ei tuota samaa kuittia Saapuneisiin kahdesti: jos sama tiedosto on jo siellä, sitä ei lähetetä uudelleen. Saapuneet-rivillä lukee **Macilla**, kun Mac on saanut kuitin, ja **Ei vielä Macilla**, kun Macin viimeisimmät luvut eivät vielä tunne sitä. **Odottaa lähetystä pilveen** tarkoittaa, että tallennuspalvelu ei ole vielä lähettänyt tiedostoa puhelimesta (näkyy vain, jos palvelu kertoo sen). Kytkin **Liitä olemassa olevaan kirjaukseen** (iCloud-yhteydellä kohdan **Lisätiedot Macille** viimeisenä rivinä) lähettää seuraavalla kerralla skannatut, valitut kuvat tai tiedostot liitteiksi olemassa olevaan kirjaukseen, esimerkiksi takuutodistukseksi: Mac ei tee niistä uutta kirjausta vaan tarjoaa ne liitettäviksi Saapuneissa. Kytkin palautuu pois päältä, kun lähetys on tehty. Jos mitään ei saatu lähetettyä, se jää päälle uutta yritystä varten, ja puhelimeen jäänyt skannaus lähetetään myöhemmin yhä liitteenä. Kun kytkin on päällä, sen alla olevasta **Kirjaus**-rivistä voi valita, mihin kirjaukseen liite kuuluu. Lista näyttää kaikkien vuosien kirjaukset uusimmat ensin, ja sitä voi hakea. Valinta on vapaaehtoinen: kirjauksen numero kulkee tiedoston nimessä, ja Mac ehdottaa kirjausta valmiiksi. Puhelin ei itse muuta kirjanpitoa. Kun kytkin on päällä, suljetun Lisätiedot Macille -kohdan yhteenvedossa lukee **Liite:** ja valittu kirjaus. Liitteenä lähetetyllä rivillä on Liite-merkki, ja valitun kirjauksen numero näkyy muodossa Liite → 2026-014.

Lähetysten tilat (**Lähetetyt**-lista) on selitetty kohdassa **Käyttöönotto ja yhteys Maciin**.

iCloud-yhteydellä Kuitit-välilehdellä on kohta **Lisätiedot Macille**. Siinä voi kertoa seuraavasta lähetyksestä osion, kategorian, metsätilan ja kuvion (myös **Ehdota sijainnista**), takuuajan, valinnan **Maksettu käteisellä** ja lyhyen muistiinpanon. Valinnat koskevat vain seuraavaa lähetystä. Liitteelle voi antaa vain takuuajan. Macin Saapuneet-rivillä lukee silloin *Puhelimesta: …*, ja kun kuitin avaa kirjattavaksi, Mac täyttää valinnat ehdotukseksi. Muistiinpano tulee Selitteeksi, tai Lisätietoon, jos Selite luettiin kuitista. Takuu tulee Takuut-sivulle kirjattaessa, ellei kytkintä **Luo takuu** oteta pois. Käteisellä maksettu kuitti kirjataan valmiiksi merkinnällä *Maksettu käteisellä tai muuten*, joten se ei jää Täsmäytys-sivun Ilman maksua -listaan. Jos Macilla ei enää ole valittua kategoriaa, tilaa tai kuviota, kenttä jää tyhjäksi ja editori kertoo syyn.

#### Päiväkirja

- **Päiväkirja**: **Uusi merkintä** kirjoittaa, mitä metsässä tehtiin: päivä, teksti, metsätila, kilometrit ja enintään 20 kuvaa (vanhemmalle Macille 10) (**Ota kuva** tai **Kuvista**). Kuvista valitun kuvan oma ottopaikka säilyy, kun puhelin pienentää kuvan, joten Mac voi näyttää kuvan kartalla. **Ota kuva** -kuvaan tallentuu puhelimen sijainti, kun sijaintilupa on annettu. Kamera ei kysy lupaa, ja epätarkka sijainti jätetään pois. Muita kuvan tietoja ei lähetetä, eikä kuittikuviin tallennu sijaintia. Metsätilat tulevat Macin luvuista, ja tilan valinta täyttää sen kilometrit. Kilometrien kanssa merkintä on myös matka veroilmoitukselle, ilman niitä pelkkä päiväkirjamerkintä. Kun Macilla on koneita, merkintään voi lisätä **Koneet**-rivejä (kone ja tunnit); Mac kirjaa ne Konetunteihin merkinnän päivälle. Koneiden hinnat eivät näy puhelimessa. Merkintä tallennetaan ensin puhelimeen, joten sen voi kirjoittaa ilman verkkoa. Sitten se lähetetään tallennuskansion *Saapuneet/Päiväkirja*-kansioon, ja auki oleva Mac lisää sen **Päiväkirja ja matkat** -sivulle noin minuutin kuluessa siitä, kun tallennuspalvelu on siirtänyt sen Macille. Lähetetyt-listalla lukee **Macilla**, kun Mac on tuonut merkinnän, ja **Ei vielä Macilla** siihen asti. Merkintä kuvineen säilyy puhelimessa, kunnes Mac on saanut sen. Puhelin ei poista sitä itsestään, vaikka vahvistus viipyisi. Jos se ei vuorokaudessa näy Macilla, rivin alla on **Lähetä uudelleen**. iCloud-tilassa kansion kautta aiemmin lähetetyn merkinnän alla on vastaavasti **Lähetä iCloudin kautta**. Merkinnän kuvat näkyvät rivin **Näytä kuvat** -painikkeesta koko näytöllä niin kauan kuin ne ovat puhelimessa, myös iCloud-tilan Lähetetyt-listalla. Pyyhkäisy vaihtaa kuvaa. Kuvaa voi suurentaa nipistämällä, ja kaksoisnapautus suurentaa napautetusta kohdasta ja palauttaa koko kuvan. Kun kuvat ovat auki, iPhonen voi kääntää vaakatasoon, ja kuva kääntyy mukana (muu sovellus pysyy pystyssä). Sama koskee kuvion ja tilan kuvia. Kun Mac on tuonut merkinnän, kuvat ovat Macin päiväkirjassa. Mac tuo saman merkinnän vain kerran. Jos kansion kautta lähetetyn merkinnän kuva ei ole vielä tullut perille, Mac odottaa sitä vuorokauden ja tuo merkinnän sitten ilman sitä. Myöhemmin perille tuleva kuva liitetään merkintään, kun se saapuu, 60 päivän ajan. Jos merkinnän vuosi on Macilla lukittu, Mac ei tuo sitä vaan kertoo siitä Päiväkirja ja matkat -sivulla.
- **Keskeneräinen merkintä**: kesken jäänyt uusi merkintä tallentuu puhelimeen, kun sovellus siirtyy taustalle tai merkintään lisätään kuva. Seuraavan uuden merkinnän ylimpänä on silloin rivi **Jatka keskeneräistä merkintää**, joka palauttaa lomakkeen. Tallennus tai vahvistettu peruutus poistaa keskeneräisen merkinnän.
- **Mittaa ala**: Lomakkeen **Mittaa ala** mittaa pinta-alan GPS:llä kahdella tavalla. **Kierrä raja**: kävele alueen reuna ympäri ja paina **Valmis**, niin puhelin sulkee rajan ja laskee alan. **Työn jälki**: valitse työleveys (oletus 3 m, esim. raivaussaha), paina **Aloita** ja kulje työalue. **Tauko** jättää kävelyn alueelle ja tauot pois, **Jatka** jatkaa. Ristiin kulkeminen ei kasvata alaa, koska sama kohta lasketaan kerran. Jos merkinnälle on valittu kuvioita, alasta lasketaan vain kuvioiden sisällä oleva osa. Yli 7 km/h liikkuminen ja epätarkat sijainnit jätetään pois. Mittaus jatkuu, vaikka näyttö sammuu, ja iOS näyttää silloin sinisen sijaintimerkin. Kesken jäänyt mittaus säilyy puhelimessa, ja lomake tarjoaa sitä jatkettavaksi. Valmis ala tulee merkinnälle lukuna (esim. 1,25 ha), ja Mac näyttää sen päiväkirjassa. Reitti ja kellonajat eivät lähde puhelimesta. Kun Macin Kirjanpainaja on uusin, Macille menee luvun lisäksi työalueen muoto 1 metrin ruutuina, jotta se näkyy kartan Tehdyt työt -tasolla. Muoto rajataan valittuihin kuvioihin. Ilman kuvioita tai kuviorajausta se kattaa koko kuljetun työalueen. Reittiä ja kellonaikoja ei lähetetä. Metsän alla GPS heittää 5–10 m, joten ala on arvio omaan seurantaan. iPadilla mittaus vaatii GPS:n (mobiilidatamalli).
- **Laske ala jäljestä**: Lomakkeen Ala-kohdan **Laske ala jäljestä…** laskee alan kellon tai liikuntasovelluksen jäljestä. Valitse GPX-, FIT- tai TCX-tiedosto (myös .gz) Tiedostot-apista. Suunnon sovelluksesta jäljen saa jakamalla sen ensin Tiedostoihin. Garmin Connect -sovellus ei vie GPX:ää puhelimella, joten Garminin jälki tuodaan esimerkiksi Macilta iCloud Driven kautta. Jos merkinnälle ei ole vielä valittu kuvioita, jälki valitsee tilan ja kuviot, joilla se kulki. Näkymässä ovat kartta, jäljen osat (työ sinisellä, siirtymä oranssilla), tapa ja työleveys kuten Macin Laske ala jäljestä -ikkunassa. Jos jäljen päivä on eri kuin merkinnän, **Vaihda merkinnän päiväksi** korjaa päivän. **Käytä** tuo merkinnälle alan ja tehdyn alan muodon kuvioiden sisältä, ja muoto näkyy Tehdyt työt -tasolla, kun Mac on tuonut merkinnän. Jälkeä ei tallenneta eikä lähetetä. iPadilla kartta ja valinnat ovat vierekkäin.
- **Työlaji ja Tehdyt työt**: Lomakkeen **Työlaji** kertoo, mitä työtä tehtiin (esim. taimikon varhaishoito tai oma työlaji kohdasta **Muu…**). Kun rastit suunnitelman työn tehdyksi, tyhjä työlaji täyttyy sen mukaan. Työlaji tai mitattu osa-ala ei koskaan merkitse suunnitelman työtä tehdyksi: jos 2 ha kuviosta raivattiin 0,2 ha, rasti jätetään pois, kunnes koko työ on tehty. Tilan sivulla **Tehdyt työt** näyttää mitatut työalueet kartalla työlajin värillä, tältä vuodelta tai kolmelta vuodelta. Kuvion sivun kartta näyttää työstä vain kuvion sisäpuolisen osan. Kuvion sivulla näkyy myös, paljonko kuviosta on tehty kutakin työtä (esim. tehty 0,90 / 2,00 ha, 45 %); samaan kohtaan tehty työ lasketaan kerran.

#### Macin päiväkirja puhelimessa

- **Macin päiväkirja**: Päiväkirja-välilehden alaosassa on Macin **Päiväkirja ja matkat** -merkinnät viimeisen vuoden ajalta kuukausittain, uusin ensin, kaikista osioista ja myös ilman metsätilaa. Merkinnän napautus näyttää sen tiedot: tekstin, kilometrit, peräkärryn, tilan ja kuviot, kuitatut työt, koneet ja kuvat. Jos merkinnälle on laskettu ala jäljestä, Ala-kohdan alla on pieni kartta, jossa tehdyn alan muoto näkyy merkinnän kuvioiden päällä (kolmen viime vuoden työt). Puhelimesta lähetetty merkintä on Lähetetyt-listalla, kunnes Mac on tuonut sen, ja sen jälkeen Macin päiväkirjassa. iPadilla vaakasuunnassa ja leveässä ikkunassa lista ja valittu merkintä ovat vierekkäin.
- **Merkinnän muokkaus ja poisto**: Macin päiväkirjan metsätalouden merkinnän sivulla on **Muokkaa**, kun merkinnän vuosi ei ole Macilla lukittu. Lomake on sama kuin uudessa merkinnässä: päivää, tekstiä, tilaa ja kuvioita, kilometrejä, koneita, työlajia, alaa ja kuvia voi muuttaa. Macilla olevan kuvan saa pois sen ruksista, ja uusia kuvia voi lisätä niin, että kuvia on yhteensä enintään 20. Suunnitelman töitä ei kuitata eikä työtarpeita tai havaintoja lisätä muokkauksessa. **Poista merkintä…** pyytää Macia siirtämään merkinnän poistettuihin, joista sen saa Macilla palautettua. Muutos kulkee Macille kuten uusi merkintä, ja merkinnän sivulla lukee **Muutos odottaa Macia**, kunnes Mac on tuonut sen. Jos merkintää on sillä välin muutettu Macilla, Macin versio jää voimaan ja Mac kertoo hylätystä muutoksesta Päiväkirja ja matkat -sivulla.

### Metsä puhelimessa ja iPadilla

Puhelimen ja iPadin **Metsätilat**-välilehti näyttää Macin metsätilat, kuviot ja metsäsuunnitelman, ja päiväkirjamerkinnän voi liittää kuvioihin. Tiedot tulevat Macin luvuista (ks. **Käyttöönotto ja yhteys Maciin** yllä).

#### Metsätilat-välilehti

- Kun Mobiilisovellus on päällä, puhelimen **Metsätilat**-välilehdellä näkyvät tilat, kuvioiden rajat ilmakuvan päällä ja oma sijainti. Kuviot on väritetty hoitotarpeen mukaan kuten Macilla: punainen myöhässä, oranssi tänä vuonna, keltainen 1–2 vuoden päästä ja vihreä tehty kolmen viime vuoden aikana. Muut kuviot näkyvät pelkkinä rajoina. Kuvion napautus kartalla avaa kuvion. Kartan vasemman yläkulman nappi avaa kartan koko näytölle, ja oikean yläkulman nappi näyttää oman sijainnin.
- Kuvion sivulla ovat tiedot, **Nyt tehtävänä**, **Seuraavaksi** (lähimmän tulevan vuoden työt), **Ei vuotta** ja **Tehty**: päiväkirjamerkinnät, Metsään.fi:n tehdyt työt ja kuvioon kohdistetut kirjaukset summineen. **Kirjaa työ tai kuva tälle kuviolle** avaa päiväkirjamerkinnän tila ja kuvio valmiiksi valittuina, ja kuvion avoimet työt voi rastia tehdyiksi. Merkinnälle voi lisätä muitakin saman tilan kuvioita. Rastittu työ näkyy tekstillä **Lähetetty, odottaa Macia**, kunnes Mac on tuonut merkinnän.
- Kuvion sivun rivi **Kuvat (N)** avaa kuvion kuvat vuosittain. Napautus avaa isomman kuvan iCloudista. Valitse **Vertaa** ja kaksi kuvaa, niin ne näkyvät allekkain, iPadilla vierekkäin, vanhempi ensin. Myös uusimmasta suunnitelmasta poistuneen kuvion kuvat näkyvät. Kuvat näkyvät, kun yhteys Maciin on iCloud. Tilan sivun rivi **Kuvat (N)** avaa kaikki tilan kuvat vuosittain: kuvioiden kuvat, myös poistuneiden kuvioiden, ja tilan omat kuvat. Kuvan alla lukee kuvio. Näin vanhaa kuvaa voi verrata paikan päällä siihen, miltä kuvio nyt näyttää.
- **Lisää työtarve tälle kuviolle** avaa merkinnän osion **Uusi työtarve** valmiiksi: maastossa huomattu työ (työlaji tai oma teksti ja vuosi) lähtee Macille, ja Mac lisää sen kuvion suunnitelmaan omaksi työksi tuodessaan merkinnän. Macilla sitä voi muokata ja poistaa kuten muitakin omia töitä.
- Kuvion sivun osio **Havainnot** näyttää kuvion avoimet havainnot vakavuuksineen, ja kartalla avoimen havainnon kuviossa on varoitusmerkki (punainen vakava, keltainen muut). Avoin vakava havainto värjää kuvion punaiseksi. **Merkitse hoidetuksi** avaa merkinnän, jossa havainto on valmiiksi rastittu hoidetuksi, ja **Lisää havainto tälle kuviolle** avaa merkinnän osion **Uusi havainto**. Lähetetty havainto tai kuittaus näkyy tekstillä **odottaa Macia**, kunnes Mac on tuonut merkinnän.
- Kuvion sivun osio **Puukaupat** näyttää Macin Sopimukset-sivun puukaupat, joihin kuvio kuuluu: tyypin ja ostajan, puutavaralajit ja hakkuuajan tai hakkuun päivän. Summia puhelimeen ei lähetetä. Puhelimen Vuosikellossa kauppa näkyy rivinä **Puukauppa: ostaja** kuten Macilla.
- Tilan sivun osio **Asiakirjat** näyttää Macilla tilaan lisättyjen tiedostojen nimet. Tiedostot itse avataan Macilla.
- Tiedot ovat puhelimessa, joten ne ja oma sijainti toimivat myös ilman verkkoa. Ilmakuva tarvitsee verkon. Sijainti näkyy vain puhelimessa, eikä sitä tallenneta tai lähetetä.
- **Pohjakartta puhelimessa**: kun Macille on annettu Maanmittauslaitoksen API-avain ja Mobiilisovellus käyttää iCloudia, Mac lähettää avaimen salattuna puhelimelle, eikä sitä tarvitse syöttää uudelleen. Kartan oikean alakulman tasopainikkeesta voi valita **Maastokartta**, **Ortokuva** tai **Apple-satelliitti** ja kytkeä **Kiinteistörajat** päälle tai pois. Kerran katsotut karttaruudut jäävät puhelimeen ja näkyvät myös ilman verkkoa (enintään noin 300 Mt). Jos Maanmittauslaitos hylkää avaimen, kartta palaa Applen kuvaan ja näyttää huomautuksen. Avaimen poisto Macilta poistaa sen myös puhelimesta. Ilman avainta puhelin näyttää Applen ilmakuvan.
- Kuviot, joita uusimmassa metsäsuunnitelmassa ei enää ole, näkyvät puhelimessa ryhmässä **Poistuneet kuviot** vain historiana.
- **Vuosikello** on puhelimessa ja iPadissa tilan sivulla kuviolistan yläpuolella. Se näyttää samat Tulossa-, Ei vuotta- ja Tehty-osat kuin Macilla ja valinnan Tämä tila / Kaikki tilat. Rivin napautus näyttää kuviot, ja kuvion napautus avaa kuvion. Takaisin-painike palaa Vuosikelloon myös iPadissa. Pinta-alat ja käynnit ilman työtä tulevat Macin tilannekuvasta.

#### Kuviot ja kuittaus päiväkirjassa

- **Kuvio**: Jos tilalle on tuotu Macilla metsäsuunnitelma (Metsätilat-sivu), merkinnälle voi valita kuvion. **Ehdota sijainnista** katsoo puhelimen sijainnin kerran ja valitsee kuvion, jolla olet, ja tarvittaessa myös tilan. Puhelin kysyy luvan sijaintiin ensimmäisellä kerralla. Jos lupa on jo annettu, kuvio ehdotetaan heti, kun lomake avautuu. Ehdotuksen sijaintia ei tallenneta eikä lähetetä Macille, vaan Macille menee vain valitun kuvion tunnus.
- **Monta kuviota ja kuittaus maastossa**: Lomakkeella on osio **Kuviot**. Siinä voi valita useita saman tilan kuvioita (**Valitse kuvio**, **Lisää kuvio**, punainen miinus poistaa), ja sijaintiehdotus lisää kuvion listaan. Jokaisen valitun kuvion alla ovat sen suunnitelman avoimet työt. Rasti merkitsee työn tehdyksi. Kuvion sivulla työn alla lukee **Lähetetty, odottaa Macia**, kunnes Mac on tuonut merkinnän ja merkinnyt työn tehdyksi merkinnän päivälle. Sen jälkeen työ näkyy kuvion **Tehty**-osiossa merkinnän alla muodossa **Kuittasi: työ (vuosi)**, ja merkinnän rivillä näkyvät myös kilometrit. Jos Mac ei vahvista kuittausta 60 päivässä, odotusteksti poistuu. Vanhempi Mac lukee vain yhden kuvion, joten silloin lomakkeessa on yksi Kuvio-valinta eikä rasteja.
- **Uusi työtarve**: Kun maastossa huomaat työn, jota suunnitelmassa ei ole, lomakkeen osio **Uusi työtarve** → **Lisää työtarve** kirjaa sen: työlaji tai **Oma teksti**, tarkenne ja vuosi (tai **Ei vuotta**). Mac lisää työn suunnitelmaan omaksi työksi jokaiselle valitulle kuviolle, kun se tuo merkinnän. Jos Mitä tehtiin -kentän jättää tyhjäksi, merkinnän tekstiksi tulee esimerkiksi ”Työtarve: Taimikonhoito (2027)”. Kuvion sivun **Lähetetyt työtarpeet** -kohdassa tarve näkyy tekstillä **Lähetetty, odottaa Macia**, kunnes Mac on lisännyt sen; sen jälkeen se on kuvion töissä vuotensa kohdalla.
- **Uusi havainto**: Tuho tai muu maastossa nähty asia kirjataan lomakkeen osiossa **Uusi havainto** → **Lisää havainto**: tyyppi (esimerkiksi Myrsky, Kirjanpainaja tai Sieni (juurikääpä)), vakavuus (Lievä, Kohtalainen, Vakava), kuvaus ja halutessa vuosi, johon mennessä asia pitää hoitaa. Ota samalla kuvat, niin ne jäävät havainnon yhteyteen. Mac lisää havainnon jokaiselle valitulle kuviolle, kun se tuo merkinnän. Myrsky-, kirjanpainaja- ja hyönteishavainnossa on linkki Metsäkeskuksen tuhosivulle. Jos Mitä tehtiin -kentän jättää tyhjäksi, tekstiksi tulee esimerkiksi ”Havainto: Myrsky”.
- **Havainnon kuittaus**: valitun kuvion avoimet havainnot näkyvät kuvion alla rivinä **Hoidettu: …**. Rasti merkitsee havainnon hoidetuksi merkinnän päivälle, kun Mac tuo merkinnän.
- **Tehty-rivit**: Kuvion sivun Tehty-kohdassa päiväkirjamerkinnän rivin napautus avaa Macin päiväkirjan merkinnän, jos se on puhelimen päiväkirjassa (viimeinen vuosi).

#### Kuvat, kartta ja tilan tiedot

- **Kuvat puhelimessa**: kun luvut tulevat iCloudin kautta, Mac lähettää päiväkirjamerkintöjen kuvista pienet esikatselukuvat iCloudiin, ja puhelin näyttää ne kuvion Tehty-riveillä ja Macin päiväkirjan merkinnässä. Kuvan napautus hakee isomman kuvan iCloudista, joten se vaatii verkon. Isossa kuvassa pyyhkäisy oikealle tai vasemmalle vaihtaa saman näkymän seuraavaan kuvaan. Pienet kuvat säilyvät puhelimessa ja näkyvät myös ilman verkkoa. Kuvista ei lähde sijaintia tai muita tietoja, ja ne vievät iCloudista noin 0,3 Mt kuvaa kohden. Kansiotilassa puhelin näyttää kuvien määrän kuten ennenkin. Kun Mobiilisovellus kytketään Macilla pois, Mac poistaa esikatselukuvat iCloudista.
- **Vanhat kuvat kuviolle**: kuvion sivun **Tuo vanhoja kuvia tälle kuviolle** tuo kuvia puhelimen kuvakirjastosta kuviolle ilman päiväkirjamerkintää, esimerkiksi ennen sovelluksen käyttöönottoa otettuja. Valitse enintään 60 kuvaa kerralla. Kuvan päivä luetaan kuvan tiedoista (ottopäivä). Jos sitä ei ole, valitse päivä lomakkeessa. **Lähetä Macille** lähettää kuvat samaan tapaan kuin merkinnät, 20 kuvaa kerrallaan, ja ne näkyvät Lähetetyt-listalla tekstillä ”Kuvia kuviolle …”. Mac lisää ne kuvion kuviin ottopäivänsä kohdalle, myös lukitulle vuodelle, ja jättää pois kuvat, jotka kuviolla jo on.
- **Tilan tiedot puhelimessa**: jos tilalle on annettu Macilla kiinteistötunnus, kunta, pinta-ala tai omistusosuus, ne näkyvät tilan sivulla kartan alla. Kuvioista laskettu pinta-ala on merkitty ”(kuvioista)”.
- **Puusto ja arvo puhelimessa**: kun Macilla on tuotu suunnitelma puustotietoineen, tilan sivulla on osio **Puusto ja arvo** (puusto, kasvu, suuntaa-antava hakkuuarvo ja hinta-alue), ja kuvion tiedoissa ovat **Puusto yhteensä**, **Kasvu** ja **Hakkuuarvo**. Mac laskee luvut omilla kantohinnoillaan; hinnat haetaan ja muutetaan Macin Puusto-näkymässä. Arvo ei ole kauppahinta.

#### iPad

- **Metsätilat iPadilla**: iPadilla koko näytöllä (vaaka- ja pystysuunnassa) ja leveässä ikkunassa Metsätilat näkyy kolmena palstana. Vasemmalla ovat tilat, keskellä valitun tilan kartta, tämän vuoden työt ja kuviot, ja oikealla napautettu kuvio. Jos tiloja on vain yksi, tilapalsta on aluksi piilossa, ja sen saa esiin vasemman yläkulman painikkeesta. Kapeassa jaetussa näytössä sivut avautuvat päällekkäin kuten iPhonessa, ja avoinna oleva kuvio säilyy, kun ikkunan leveys vaihtuu.

## Tiedot, varmuuskopiot ja palautus

- **Tietokanta** on Macin omassa sovelluskansiossa, ei pilvessä, joten synkronointi ei voi rikkoa sitä.
- **Kuitit, liitteet, laskujen PDF:t, jätetyt ilmoitukset ja varmuuskopiot** ovat tallennuskansion *Kirjanpainaja*-kansiossa.
- **Päiväkirjan kuvat** ovat kansiossa *Kirjanpainaja/Päiväkirja* ja **tilojen asiakirjat** kansiossa *Kirjanpainaja/Metsätilat*.
- Kun puhelimen yhteys Maciin on iCloud, luvut ja lähetykset kulkevat iCloud-tilisi yksityisessä tietokannassa. Maanmittauslaitoksen API-avain kulkee sinne salattuna.
- Kirjanpainaja ei lähetä kirjanpidon tietoja kehittäjälle eikä muille. Kartat ja metsätuhojen haku käyttävät avoimia palveluita tilan kuvioiden koordinaateilla. **Ilmoita viasta** kokoaa viestin valmiiksi, ja sinä päätät, lähetätkö sen sähköpostilla. **Vie Exceliin…** tekee valitusta vuodesta tiedoston, jonka voit antaa vaikka kirjanpitäjälle.

Kirjanpainaja varmuuskopioi tietokannan automaattisesti: kerran päivässä, viisi minuuttia muutosten jälkeen, suljettaessa, jos tietoja on muutettu, ja aina vuotta lukittaessa. Jokainen varmuuskopio tarkistetaan. Kuittitiedostot eivät ole varmuuskopiossa, koska ne ovat jo tallennuskansiossa. Palautus tehdään kohdassa **Asetukset → Varmuuskopiot → Palauta varmuuskopiosta…**, ja ennen palautusta nykyisistä tiedoista otetaan vielä varmuuskopio.

Kirjanpidon rivejä ei poisteta lopullisesti, ellet itse valitse **Tyhjennä kaikki tiedot…**, joka ottaa ensin varmuuskopion. **Näytä poistetut** tuo poistetut näkyviin, ja hiiren oikean painikkeen valikon **Palauta** palauttaa kirjauksen. Muutokset kirjautuvat muutoslokiin.

Kirjanpainaja ei salaa tietoja itse. Pidä Macissa **FileVault** päällä ja ota tallennuspalvelussa käyttöön kaksivaiheinen tunnistus.

**Uudelle Macille siirtyminen**: asenna Kirjanpainaja, valitse sama tallennuskansio ja palauta uusin varmuuskopio.
