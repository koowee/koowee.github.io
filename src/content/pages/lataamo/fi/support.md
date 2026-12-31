---
title: "Lataamon tuki"
description: "Vastauksia usein kysyttyihin kysymyksiin Lataamosta ja yhteystiedot."
---
## Usein kysyttyä

<details>
<summary>Mistä latureiden tiedot tulevat?</summary>

Fintrafficin avoimesta latausdatasta digitraffic.fi-palvelussa, johon Suomen latausoperaattorien on julkaistava tietonsa. Lataamo näyttää tiedot sellaisinaan: jos operaattori ilmoittaa laturin tilan myöhässä tai väärin, sovellus näyttää saman.
</details>

<details>
<summary>Miksi jokin laturi puuttuu?</summary>

Lataamo näyttää kaikki laturit, jotka operaattori on ilmoittanut avoimeen dataan. Kaikki operaattorit eivät ole vielä ilmoittaneet kaikkia asemiaan. Jos tuntemasi laturi puuttuu, kannattaa pyytää operaattoria ilmoittamaan se Fintrafficille.
</details>

<details>
<summary>Kuinka tuore tieto vapaasta laturista on?</summary>

Lataamo hakee latureiden tilat, kun avaat sovelluksen tai vedät listaa alas, ja Kartta-välilehdellä noin minuutin välein. Moni operaattori ilmoittaa vain muutokset, joten vanha aikaleima tarkoittaa usein vain, ettei mikään ole muuttunut. Jos vapaan laturin tieto on yli puoli tuntia vanha, sovellus kertoo sen.
</details>

<details>
<summary>Miksi hinta puuttuu tai on eri kuin operaattorin sovelluksessa?</summary>

Kaikki operaattorit eivät julkaise hintojaan avoimessa datassa. Näytetty hinta on hinta ilman jäsenyyttä; operaattorin oman sovelluksen jäsenhinnat voivat olla edullisempia. Jos hinta vaihtelee kellonajan mukaan, Lataamo näyttää tämän hetken hinnan ja kertoo aseman tiedoissa, että hinta vaihtelee. Myöhemmin alkava maksu näkyy muodossa ”0,36 €/min 60 min jälkeen”.
</details>

<details>
<summary>Miten pitkän matkan tauot ja lataukset lasketaan?</summary>

Anna kohde kartan hakuun tai paina karttaa pitkään kohteen kohdalla ja valitse ”Reitti tänne”. Tauot-tavassa Lataamo ehdottaa kahvi- ja ruokatauot asetuksissa valitsemiesi kellonaikojen mukaan pikalatureille, joiden lähellä on kahvila tai ravintola, ja lisää latauspysähdyksen, jos akku ei muuten riittäisi. Nopein-tavassa se etsii latauspysähdykset, joilla olet perillä mahdollisimman aikaisin, ja suosii latureita, joiden lähellä on kahvila. Latausajat ovat arvioita, jotka perustuvat akun kokoon ja suurimpaan latausnopeuteen asetuksissa.
</details>

<details>
<summary>Miten latausten hinta-arvio lasketaan?</summary>

Reitin tiedoissa näkyy jokaisen latauksen energia ja hinta sekä matkan latausten yhteishinta. Lataamo laskee ladattavan energian akun koosta (Asetukset → Auto) ja siitä, millä varauksella saavut laturille ja lähdet siitä. Hinta on operaattorin ilmoittama saapumishetken hinta ilman rekisteröitymistä, ja minuutti- ja aloitusmaksut ovat mukana. Rekisteröityneenä voit maksaa vähemmän. Jos jonkin laturin hintaa ei ole avoimessa datassa, summan kohdalla lukee ”vähintään”. Kotona tai välipisteellä ladattu sähkö ei ole mukana. Aseman tiedoissa näet samalla tavalla arvion, paljonko lataus siinä maksaisi.
</details>

<details>
<summary>Voiko reitin avata Google Mapsissa?</summary>

Voi. Kun reitti on laskettu, napauta reitin tiedoissa ”Avaa Google Mapsissa”. Google Maps saa kohteen ja ehdotetut latauspaikat välietappeina samassa järjestyksessä (enintään yhdeksän), ja navigointi toimii myös CarPlayssä. Jos lähdet nykyisestä sijainnista, Google Maps aloittaa puhelimen sen hetken sijainnista. Jos haluat myös asemien Navigoi-napin ja Sirin avaavan Google Mapsin, valitse Asetuksista Navigointisovellus: Google Maps.
</details>

<details>
<summary>Mistä akun varaus tulee?</summary>

Jos yhdistät Volvon tai Polestarin, Lataamo lukee varauksen ja toimintamatkan autosta. Muuten annat lähtövarauksen itse reitin tiedoissa, ja Lataamo arvioi kulutuksen valitsemasi automallin (Asetukset → Auto) mukaan. Valmiiden automallien akun koko ja latausteho ovat valmistajien ilmoittamia lukuja, ja toimintamatka on arvio: 75 % WLTP-lukemasta. Kun Talviarvio on Sään mukaan, Lataamo vähentää toimintamatkasta 1 % jokaista astetta kohti, jonka reitin sääennuste on alle +15 °C, enintään 40 %. Lämpötila on lähtöpaikan, reitin puolivälin ja määränpään ennusteiden keskiarvo niiltä hetkiltä, kun olet kussakin kohdassa, ja ennuste tulee Ilmatieteen laitokselta. Jos ennustetta ei saada, Lataamo vähentää loka–huhtikuussa toimintamatkasta 20 %, ellet ole muuttanut prosenttia. Asetus on kohdassa Asetukset → Auto → Talviarvio. Voit muuttaa lukuja ja talviarviota itse. Yhteys vaatii omat tunnukset auton valmistajalta, ja se on vapaaehtoinen lisäominaisuus. Tunnusten hankkiminen on neuvottu [ohjeessa](/fi/lataamo/guide/). Tunnukset poistetaan auton asetusten napilla ”Poista tunnukset”.
</details>

<details>
<summary>Miten kysyn Siriltä?</summary>

Sano ”Lähin vapaa laturi Lataamo”, niin Siri kertoo lähimmän vapaan laturin ajomatkan mukaan. Suosikkiryhmää varten sano ”Lataamo onko vapaata”, niin Siri kysyy ”Mikä ryhmä?”, ja vastaat ryhmän nimellä. Asemaa voi hakea sanomalla ”Etsi asema Lataamo”.
</details>

<details>
<summary>Miksi widget ei päivity heti?</summary>

iOS päättää, milloin widget päivittyy, yleensä noin vartin välein. Widgetin yläkulman pyöreällä napilla saat latureiden tilan heti. Widget kertoo, kuinka vanha tieto on, ja oranssi luku tarkoittaa, että laturin oma ilmoitus vapaasta on vanha. Jos se ei saa omaa sijaintia, se käyttää viimeksi sovelluksessa käytettyä sijaintia enintään viikon ajan.
</details>

<details>
<summary>Tarvitsenko tilin?</summary>

Et. Lataamossa ei ole tilejä. Auton akkutietoja varten voit halutessasi kirjautua Volvo ID:llä tai lisätä omat Polestar-tunnuksesi.
</details>

<details>
<summary>Miten vaihdan kielen?</summary>

Lataamo on suomeksi ja englanniksi, ja se seuraa puhelimen kieltä. Muilla kielillä sovellus on englanniksi. Pelkän Lataamon kielen voi valita puhelimen kohdasta Asetukset → Apit → Lataamo → Kieli. Valinta näkyy, kun molemmat kielet ovat puhelimen kielilistalla.
</details>

<details>
<summary>Miten saan yhteyden?</summary>

Lähetä sähköpostia alla olevaan osoitteeseen. Kerro mielellään laitteesi ja järjestelmäversiosi, jos jokin ei toimi.
</details>
