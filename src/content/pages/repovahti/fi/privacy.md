---
title: "Repovahdin tietosuojaseloste"
description: "Miten Repovahti käsittelee tietojasi: ei tilejä, ei omia palvelimia, ja paikkasi tallennetaan vain laitteellesi."
lastUpdated: 2026-12-30
---
## Lyhyesti

Repovahdissa ei ole tilejä eikä omia palvelimia. Paikkasi ja asetuksesi tallennetaan vain laitteellesi. Pilviennusteen hakuun lähtee paikan likimääräinen sijainti (noin kilometrin tarkkuudella) suoraan Ilmatieteen laitokselle. Sovelluksen tekijälle ei lähde mitään.

## Käsiteltävät tiedot

- Paikat, joita haet tai tallennat suosikeiksi, sekä asetuksesi.
- Sijaintisi, vain jos valitset paikkahaussa ”Oma sijainti” tai kytket päälle ”Ilmoita myös nykyisestä sijainnista”. iOS kysyy luvan ensin. Kun ”Oma sijainti” on valittu, sovellus lukee sijainnin kerran aina, kun avaat sen, ja pääsivu siirtyy mukanasi. Ilman jälkimmäistä sovellus käyttää sijaintia vain sovellusta käyttäessäsi. Sen kanssa ja luvalla ”Aina” iOS kertoo sovellukselle taustalla, kun olet siirtynyt selvästi, jotta ilmoitukset tulevat siitä paikasta, jossa olet. Laitteelle tallennetaan vain viimeisin sijainti. Ilmoituksia varten tallennettu sijainti poistetaan, kun kytket ne pois, ja pääsivun sijainti, kun valitset haussa toisen paikan. Sijaintihistoriaa ei tallenneta.
- Valinnainen havaintoloki, jos otat sen käyttöön: kirjauksen aika ja paikka (nimi ja koordinaatit), näitkö revontulet ja kuinka voimakkaina, sekä sen hetken arvio, Kp, pilvisyys ja kuunvalo.

## Missä tiedot säilyvät

Nämä tiedot tallennetaan laitteellesi, ja ne jaetaan vain sovelluksen omien widgettien kanssa. Sovellus ei synkronoi mitään iCloudiin eikä lähetä mitään meille. Tiedot sisältyvät laitteen omiin varmuuskopioihin, kuten muidenkin sovellusten tiedot. Havaintolokin CSV-vienti menee vain sinne, minne itse sen jaat.

## Ulkopuoliset palvelut

Ennustetta varten sovellus hakee avointa dataa suoraan näistä palveluista:

- **Ilmatieteen laitoksen avoin data** pilviennustetta varten. Pyynnössä on paikan koordinaatit noin kilometrin tarkkuudella, kuten missä tahansa sääpyynnössä. Pyyntö lähtee, kun katsot paikan ennustetta. Lisäksi widgetit (noin puolen tunnin välein) ja iOS:n taustapäivitys hakevat suosikkiesi ja widgettiin valitun paikan pilviennusteen, vaikka sovellus ei olisi auki. Jos ilmoitukset nykyisestä sijainnista ovat päällä, pilviennuste haetaan myös nykyiselle sijainnillesi samalla tarkkuudella, kun olet siirtynyt, taustapäivityksessä ja widgetin päivittyessä. Kun pilvet heikentävät paikan arviota paljon, sovellus hakee pilviennusteen myös 16 pisteestä 30 ja 60 km:n päästä löytääkseen selkeämmän paikan. Pyynnöissä ei ole tiliä eikä laitetunnistetta, mutta palvelu näkee IP-osoitteen kuten missä tahansa verkkopyynnössä. Katso Ilmatieteen laitoksen [tietosuojaperiaatteet](https://en.ilmatieteenlaitos.fi/data-protection) (englanniksi).
- **NOAA:n Space Weather Prediction Center** ja **Ilmatieteen laitos** avaruussäätä, Kp-ennustetta ja taivaskameroiden kuvia varten. Näissä pyynnöissä ei ole tietoja sinusta eikä paikkasi koordinaatteja. Kamerakuvan pyynnöstä näkyy vain, mikä Ilmatieteen laitoksen kameroista on valittua paikkaa lähinnä.
- **NASA CCMC** (DONKI-palvelu) Auringon purkausten saapumisarvioita varten, kun ennuste tai Avaruussää on auki. Pyynnössä ei ole tietoja sinusta eikä paikkasi koordinaatteja.
- **Apple Maps**, kun haet paikkaa tai käytät nykyistä sijaintiasi (paikan nimen selvittämiseen, myös uudelle paikalle, kun pääsivu seuraa sinua tai ilmoitukset nykyisestä sijainnista ovat päällä), kun revontulikartta lataa näkyvän alueen karttakuvat ja kun avaat selkeämmän paikan Kartoissa. Siihen sovelletaan Applen tietosuojakäytäntöä.

Sovelluksessa ei ole mainonta-, analytiikka- tai virheraportointipalveluja.

## Lapset

Repovahtia ei ole suunnattu lapsille, eikä se tietoisesti kerää lasten tietoja.

## Oikeutesi ja yhteystiedot

Koska tietosi ovat laitteellasi, voit katsoa, muuttaa ja poistaa niitä sovelluksessa milloin tahansa. Sovelluksen poistaminen poistaa sen tiedot.

Sijaintiluvan voit muuttaa tai perua milloin tahansa iOS:n asetuksista: **Asetukset → Tietosuoja ja suojaus → Sijaintipalvelut → Repovahti**. Ilmoitusluvan saat pois kohdasta **Asetukset → Ilmoitukset → Repovahti**. Nykyisen sijainnin ilmoitukset saat pois myös sovelluksesta kohdasta **Asetukset → Ilmoita myös nykyisestä sijainnista**, jolloin niitä varten tallennettu sijainti poistetaan.

Tietosuojaa koskevat kysymykset: [valkama.app@gmail.com](mailto:valkama.app@gmail.com).

Jos tämä seloste muuttuu, uusi versio julkaistaan tällä sivulla uudella päivämäärällä.
