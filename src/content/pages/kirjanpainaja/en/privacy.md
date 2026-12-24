---
title: "Kirjanpainaja privacy policy"
description: "How Kirjanpainaja handles your data: your books stay on your Mac and in the folder you choose."
lastUpdated: 2026-12-24
---
## Summary

Kirjanpainaja keeps your bookkeeping on your own Mac and in a folder you choose. We do not run servers, we do not collect analytics and we never see your data.

## Data the app handles

- Your bookkeeping: entries, categories, trips and diary entries, machine hours, depreciation and year settings.
- Your forest estates' forest plan, if you import it from a Metsään.fi file: stands with their outlines and planned work. Owner details are neither read nor stored.
- Your forest estates' own details that you type or attach: property ID, municipality, area, ownership share, documents, observations, timber sales and photos.
- Receipts you attach, scan or photograph.
- On the iPhone and iPad: receipts you scan or pick, diary entries with their photos, and a read-only snapshot of the figures that your Mac writes.

Receipt text is read on the device, and receipts are never sent anywhere to be read. The iPhone and iPad ask for camera access only to scan receipts and to photograph a diary entry.

In a diary entry, **Ehdota sijainnista** (suggest from location) asks for location access the first time you use it (only while the app is in use). The location is read once on the device to pick a forest stand. This location is never stored or sent anywhere; only the chosen stand's id goes to the Mac.

A diary photo can hold the place where it was taken, so the Mac can show it on the map. A photo taken with **Ota kuva** (take photo) gets the phone's location if you have given the app location access. The camera does not ask for it, and without access the photo has no location. A photo picked with **Kuvista** (from photos) keeps its own location. The location travels inside the photo file to the Mac through your own iCloud or the storage folder and stays in the file, so it goes along if you share the file. Receipt photos get no location.

A watch or workout track (GPX, FIT or TCX) that you use to work out an area is read on the device. The track itself, with its points and times, is not sent anywhere and is not saved in the entry. The entry keeps the area and the shape of the work area as 1-metre squares (see below).

In the diary, **Mittaa ala** (measure area) uses your location to measure an area while you walk its boundary or the work area. Measuring can go on with the screen off (iOS then shows the blue location indicator), but the permission is still only while the app is in use. The walked track is kept only on the phone until the measurement is done or discarded, and is then deleted. The area figure and the shape of the work area as 1-metre squares go to the Mac, so the work done shows on the Mac's map. The shape is clipped to the entry's stands. If no stand is chosen or the area is worked out without clipping, the shape covers the whole work area walked. The shape holds no track and no times, but it has the entry's date. Like the rest of the entry it travels through your own iCloud or the storage folder, is stored in the Mac's database and backups, and shows on the phone in the snapshot. The track is never sent anywhere.

## Where it is stored

The bookkeeping database is stored in the app's own container on your Mac. Receipts, backups and the mobile snapshot are stored in the storage folder you choose. If that folder is synced by a service such as iCloud Drive, Dropbox, Google Drive or OneDrive, that service stores and syncs the files under its own terms. The Mac app connects to the internet only for the maps on the Metsätilat page and in the diary, the forest damage check and Luke's stumpage prices, and, if you turn on the mobile app, for its iCloud connection (see below).

## Third-party services

The app contains no advertising, analytics or crash-reporting services. Only these are involved:

- The folder sync you choose yourself.
- iCloud (Apple's CloudKit, your own private database), if you use the mobile app with the iCloud connection: the Mac's snapshot of the figures, receipts and diary entries with photos sent from the phone, and small previews of the photos travel through your Apple ID's iCloud. Only your devices signed in with the same Apple ID can see them, not us. Sent receipts and entries are removed from iCloud once the Mac has imported them.
- The maps on the Metsätilat page and in the diary. Apple's map is loaded from Apple's map service. If you save your own National Land Survey of Finland (Maanmittauslaitos) API key in Settings, the topographic map, background map, orthophoto and property boundaries are loaded from its open map service. These services see which map tiles are fetched, roughly the area you look at, but not your books. The key stays in your Mac's Keychain, and if you use the mobile app with the iCloud connection it travels encrypted in iCloud for the phone's map and is kept on the phone.
- Stumpage prices in the Puusto view. When you press **Päivitä hinnat Lukesta**, the app fetches the stumpage prices of the price region you chose from the open statistics database of Natural Resources Institute Finland (statdb.luke.fi). The request carries only the price region, nothing about your estates, timber or books.
- Extra layers on the Metsätilat map. If you choose an extra layer (tree height, terrain wetness or harvesting suitability), the map tiles and the clicked point's value are fetched from the open map service of the Finnish Forest Centre (avoin.metsakeskus.fi). The service sees which tiles and points are fetched, roughly the area you look at, but not your books or stands.
- Forest damage. When an estate is opened on the Mac (once a day per estate), the app automatically fetches nearby damage fellings and the bark beetle risk. The bounding box (coordinates) around the estate's stands is then sent to the open service of the Finnish Forest Centre (avoin.metsakeskus.fi) and, for the bark beetle risk, to Esri's ArcGIS Online cloud service (services1.arcgis.com), which hosts the Forest Centre's risk data. The bounding box reveals where your estate is, and the services see it together with your device's IP address. Your books, stand details and name are not sent. The same goes for the tiles of the damage felling and risk layers if you choose one. The fetched data stays on the Mac and reaches the phone with the rest of the snapshot.

## Bug reports

**Ilmoita viasta…** in the Help menu, and **Tietoja → Ilmoita viasta** on the phone, prepare a message to support: the app, system and database versions, the device model, the state of the settings, and the time, place and kind of the latest errors. Entries, amounts, receipt text, file names and folder paths are never included. You see the message before sending and can edit it. Nothing is sent unless you send the message yourself from your own email.

## Children

Kirjanpainaja is not directed at children and does not knowingly collect data from them.

## Your rights and contact

Because your data stays on your device, you can view, change and delete it in the app at any time. Deleting the app removes its data. Receipts, backups and the mobile snapshot in your own storage folder stay there until you delete them. For any questions about privacy, email [valkama.app@gmail.com](mailto:valkama.app@gmail.com).

If this policy changes, the new version will be published on this page with a new date.
