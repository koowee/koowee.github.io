---
title: "Lataamon tietosuojaseloste"
description: "Miten Lataamo käsittelee tietojasi: ei tilejä, ei Lataamon omia palvelimia, ei mainoksia eikä seurantaa."
lastUpdated: 2026-12-12
---
## Lyhyesti

Lataamossa ei ole tilejä eikä omia palvelimia. Se käyttää sijaintiasi iPhonessa latureiden järjestämiseen etäisyyden mukaan. Sijainti ja reitin pisteet lähtevät puhelimesta vain Applen karttapalveluun, kun sovellus laskee ajomatkoja tai reittiä tai hakee paikkoja, ja Ilmatieteen laitokselle, kun sovellus hakee reitin sääennusteen (Talviarvio on Sään mukaan eikä auton omaa toimintamatkaa ole käytössä). Ilmatieteen laitokselle lähtevät reitin kolme pistettä noin kilometrin tarkkuudella ja tunnit, joina olet niissä. Google Mapsiin tietoja menee vain, jos itse navigoit sillä. Emme näe tietojasi.

## Käsiteltävät tiedot

- Sijaintisi sovellusta käyttäessäsi, jos annat luvan. Sitä käytetään lähimpien latureiden etsimiseen, ajomatkojen ja reittien laskemiseen ja reitin sääennusteen hakuun.
- Asetuksesi, kuten käyttämäsi liitintyypit, akun koko, taukotoiveet ja tallentamasi kohteet.
- Jos kirjaudut Volvoon: omat Volvo-API-avaimesi, kirjautumisen tunnisteet ja auton valmistenumero (VIN) iPhonen avainnippuun sekä auton akun varaus ja toimintamatka.
- Jos yhdistät Polestarin: Data Portalin avaimesi, tilisi tunnus ja auton valmistenumero (VIN) iPhonen avainnippuun sekä auton akun varaus, toimintamatka ja lataustila.
- Kopio julkisesta latausdatasta, joka säilytetään iPhonessasi, jotta sovellus toimii myös heikolla yhteydellä.

## Missä tiedot säilyvät

Kaikki pysyy iPhonessasi. Widget ja Siri lukevat samoja tietoja puhelimen sisällä. Lataamo ei lähetä tietojasi omille palvelimille, koska niitä ei ole.

## Ulkopuoliset palvelut

- **Digitraffic** (Fintraffic) tarjoaa avoimen latausdatan. Sovellus lataa samat julkiset listat jokaiselle käyttäjälle, eikä pyynnöissä ole sijaintia tai muita tietoja sinusta. Kuten missä tahansa internetpyynnössä, Fintrafficin palvelimet näkevät IP-osoitteesi. Siihen sovelletaan Fintrafficin tietosuojakäytäntöä.
- **Lataamon verkkosivu** (koowee.github.io, GitHub Pages) jakaa hintalisän: tiedoston [hintalisa.json](https://koowee.github.io/lataamo/hintalisa.json), jossa on niiden operaattoreiden omat hinnat, jotka eivät ilmoita hintaa avoimeen dataan. Sovellus lataa saman tiedoston kerran päivässä jokaiselle käyttäjälle, eikä pyynnössä ole sijaintia tai muita tietoja sinusta. Kuten missä tahansa internetpyynnössä, GitHubin palvelimet näkevät IP-osoitteesi. Siihen sovelletaan GitHubin tietosuojakäytäntöä.
- **Ilmatieteen laitos** (avoin data, lisenssi CC BY 4.0) antaa sääennusteen. Sään mukaan on Talviarvion oletusvalinta, ja sen voi vaihtaa kohdassa Asetukset → Auto → Talviarvio. Kun Talviarvio on Sään mukaan eikä auton omaa toimintamatkaa ole käytössä, sovellus hakee ennusteen reitin kolmelle pisteelle: lähtöpaikalle, reitin keskikohdalle ja määränpäälle. Pisteet pyöristetään noin kilometrin tarkkuuteen (kaksi desimaalia). Pyynnössä on myös tunti, jona olet kussakin pisteessä. Pyynnössä ei ole tiliä, avainta eikä tunnistetta. Kuten missä tahansa internetpyynnössä, Ilmatieteen laitoksen palvelimet näkevät IP-osoitteesi. Siihen sovelletaan Ilmatieteen laitoksen tietosuojakäytäntöä.
- **Applen karttapalvelut** (MapKit) laskevat ajomatkat latureille, matkan reitin ja taukopaikkojen kahvilat ja ravintolat sekä hakevat kirjoittamasi paikan tai kartalta valitsemasi paikan osoitteen. Näissä pyynnöissä Applelle lähtevät reitin alku- ja loppupiste, hakusana ja sijainnin lähialue tai kartalta valitun kohdan sijainti. Apple Kartat avautuu myös, kun pyydät reittiohjeet. Niihin sovelletaan Applen tietosuojakäytäntöä.
- **Google Maps** (vapaaehtoinen): jos valitset asetuksista navigointisovellukseksi Google Mapsin, Navigoi-napit ja Siri avaavat reittiohjeet asemalle Google Mapsissa. Kun napautat reitillä ”Avaa Google Mapsissa”, reitin kohde ja latauspaikat (ja kirjoittamasi lähtöpaikka) avautuvat Google Mapsissa. Lataamo ei lähetä Googlelle mitään muuten. Google Mapsiin sovelletaan Googlen tietosuojakäytäntöä.
- **Volvo Cars** (vapaaehtoinen): jos kirjaudut Volvo ID:llä, sovellus hakee auton akun tiedot suoraan Volvon rajapinnasta. Kirjautuminen palaa sovellukseen tämän sivuston kautta (koowee.github.io/lataamo/volvo), joka vain ohjaa sen eteenpäin eikä tallenna mitään. Volvon tietosuojakäytäntö koskee Volvo ID:tä ja auton tietoja. Voit kirjautua ulos Lataamon Volvo-asetuksista.
- **Polestar** (vapaaehtoinen): jos lisäät omat Data Portal -tunnuksesi, sovellus hakee auton akun tiedot suoraan Polestarin rajapinnasta. Lataamo pyytää oikeuden vain akun tietoihin, ei esimerkiksi auton sijaintiin. Polestarin tietosuojakäytäntö koskee Polestar-tiliä ja auton tietoja. Voit poistaa tunnukset Lataamon Polestar-asetuksista.

Sovelluksessa ei ole mainonta-, analytiikka- tai virheraportointipalveluja.

## Lapset

Lataamoa ei ole suunnattu lapsille, eikä se tietoisesti kerää lasten tietoja.

## Oikeutesi ja yhteystiedot

Koska tietosi pysyvät iPhonessasi, voit muuttaa ja poistaa niitä milloin tahansa. Sovelluksen poistaminen poistaa asetukset ja latausdatan. iOS säilyttää avainnipun tiedot sovelluksen poiston jälkeen, joten auton tunnukset poistetaan napilla ”Poista tunnukset” Lataamon Volvo- tai Polestar-asetuksista. Jos asennat Lataamon myöhemmin uudelleen, se poistaa aiemman asennuksen tunnukset ensimmäisellä käynnistyksellä. Sijainnin käyttöoikeuden voit poistaa iPhonen asetuksista. Tietosuojaa koskevat kysymykset: [valkama.app@gmail.com](mailto:valkama.app@gmail.com).

Jos tämä seloste muuttuu, uusi versio julkaistaan tällä sivulla uudella päivämäärällä.
