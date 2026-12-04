---
title: "Brainingin tietosuojaseloste"
description: "Miten Braining käsittelee tietojasi: ei tilejä eikä Brainingin omia palvelimia, ja muistiinpanot ja äänitteet synkronoituvat oman iCloud-tilisi yksityisessä tietokannassa."
lastUpdated: 2026-12-04
---
## Lyhyesti

Brainingissa ei ole tilejä eikä omia palvelimia. Muistiinpanosi ja äänitteesi tallentuvat laitteillesi ja synkronoituvat oman iCloud-tilisi yksityisen tietokannan kautta. Litterointi tapahtuu omalla laitteellasi: Macillasi tai, jos otat sen käyttöön, iPhonellasi tai iPadillasi. Emme näe tietojasi.

## Käsiteltävät tiedot

- Äänitteet, jotka teet iPhonella, iPadilla tai Macilla. Laite pyytää mikrofonin käyttöoikeutta vain niiden äänittämiseen.
- Muistiinpanosi: otsikko, teksti, litterointi, kategoria, tagit, määräpäivä ja muistutus.
- Kuvat ja piirrokset, jotka lisäät muistiinpanoihin. Braining pienentää ne ja poistaa niistä sijainti- ja muut metatiedot ennen tallennusta. iPhone pyytää kameran käyttöoikeutta vain, kun otat kuvan muistiinpanoon, ja kuvakirjastostasi Braining saa vain ne kuvat, jotka valitset. Jos tallennat muistiinpanon kuvan jakovalikosta Kuviin, iPhone pyytää luvan lisätä kuvan kuvakirjastoosi. Braining ei lue kuvakirjastoasi.
- Kategorialuettelosi.

Muistutukset käyttävät laitteesi ilmoituksia. Sovellus pyytää niihin luvan, kun tallennat ensimmäisen muistutuksen tai kun ensimmäinen muistutus tulee toiselta laitteeltasi.

Jos otat käyttöön asetuksen **Muistutukset Muistutukset-appiin**, Braining lukee ja kirjoittaa muistutuksia vain oman iCloud-tilisi Muistutukset-appin **Braining**-listalla, kun olet sallinut sen. Muita listojasi ei muuteta. Mikään ei lähde meidän palvelimillemme, koska meillä ei ole niitä. Asetus on oletuksena pois päältä.

## Missä tiedot säilyvät

- **Laitteillasi:** jokaisella laitteella on täysi paikallinen kopio, joten Braining toimii myös ilman verkkoa. iPhonessa tiedostoja suojaa laitteen oma tietosuoja, ja Macissa sovelluksen eristys (sandbox) ja käyttäjätilisi.
- **iCloudissa:** muistiinpanot, kategoriat, kuvat ja äänitteet synkronoituvat iCloud-tilisi yksityiseen CloudKit-tietokantaan. Muistiinpanon otsikko, teksti, litterointi ja tagit sekä kategorian nimi tallentuvat iCloudiin salattuina kenttinä. Apple säilyttää tiedot omien ehtojensa mukaan, eikä Braining lisää omaa salaustaan.

## Kuinka kauan tiedot säilyvät

- Äänite poistetaan iCloudista ja Macilta 30 päivää litteroinnin jälkeen. iPhone poistaa oman kopionsa heti, kun äänite on siirtynyt iCloudiin. Jos olet ottanut litteroinnin käyttöön iPhonella, se säilyttää oman kopionsa äänitteestä, kunnes se on litteroitu, enintään 30 päivää.
- Äänitteet, joissa ei ollut puhetta, ja epäonnistuneet säilyvät, kunnes yrität uudelleen tai poistat ne.
- Poistettu muistiinpano poistuu iCloudista ja kaikilta laitteiltasi, eikä sitä voi palauttaa sovelluksessa. Jokaiselle laitteelle jää sen tekstistä sisäinen kopio 30 päiväksi, jonka jälkeen se poistuu pysyvästi. Muistiinpanon kuvat poistuvat kaikilta laitteilta ja iCloudista heti, kun poistat muistiinpanon tai kuvan. Arkistoitu muistiinpano säilyy ja palautuu Arkistosta.
- Muut muistiinpanot säilyvät, kunnes poistat ne.

## Ulkopuoliset palvelut

- **Litterointi** tehdään omalla laitteellasi WhisperKitillä. Oletuksena Mac litteroi äänitteet. Jos otat litteroinnin käyttöön iPhonella tai iPadilla, laite litteroi omat äänitteensä laitteella ja Mac litteroi loput. Äänitteitäsi ei lähetetä minnekään litteroitavaksi, eikä mikään kolmannen osapuolen palvelu näe niitä.
- Ensimmäisellä litterointikerralla laite lataa puhemallin **Hugging Face** -palvelusta (huggingface.co, WhisperKitin mallit). iPhonella ja iPadilla malli on noin 627 Mt, ja se ladataan vain Wi-Fi-yhteydellä. Macilla malli on tätä suurempi. Latauksen mukana ei lähetetä äänitteitä eikä muistiinpanoja. Hugging Face näkee latauksessa laitteesi IP-osoitteen, kuten mikä tahansa verkkopalvelu, ja siihen sovelletaan Hugging Facen tietosuojakäytäntöä.
- Jokaiseen äänitteeseen tallentuu, mikä laite ja mikä puhemalli sen litteroi.
- **iCloud (CloudKit)** synkronoi tiedot laitteidesi välillä. Siihen sovelletaan Applen tietosuojakäytäntöä.

Sovelluksessa ei ole mainonta-, analytiikka- tai virheraportointipalveluja.

## Lapset

Brainingia ei ole suunnattu lapsille, eikä se tietoisesti kerää lasten tietoja.

## Oikeutesi ja yhteystiedot

Voit katsoa, muuttaa, viedä Markdown-tiedostoiksi ja poistaa muistiinpanojasi ja niiden kuvia milloin tahansa sovelluksessa. Äänitteet poistuvat itsestään yllä kuvatulla tavalla: litterointia odottava äänite säilyy iCloudissa, kunnes jokin laitteistasi on litteroinut sen, eikä sitä voi poistaa sovelluksessa yksitellen. Äänitteet, joissa ei ollut puhetta, ja epäonnistuneet voit poistaa Macin Äänijonosta. Kaikki Brainingin iCloud-tiedot, myös äänitteet, voit poistaa iCloudin asetuksista. Sovelluksen poistaminen laitteelta poistaa sen paikallisen kopion. Tietosuojaa koskevat kysymykset: [valkama.app@gmail.com](mailto:valkama.app@gmail.com).

Jos tämä seloste muuttuu, uusi versio julkaistaan tällä sivulla uudella päivämäärällä.
