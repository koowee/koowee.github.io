---
title: "Repovahti privacy policy"
description: "How Repovahti handles your data: no accounts, no servers of our own, and your places are stored only on your device."
lastUpdated: 2026-12-29
---
## Summary

Repovahti has no accounts and no servers of our own. Your places and settings are stored only on your device. To fetch the cloud forecast, a place's approximate coordinates (to about one kilometre) go straight to the Finnish Meteorological Institute. Nothing is sent to the developer.

## Data the app handles

- The places you search for or save as favourites, and your settings.
- Your location, only if you choose “My location” in the place search or turn on “Also alert for current location”. iOS asks for permission first. While “My location” is chosen, the app reads your location once each time you open it, and the main page moves with you. Without the latter the app uses your location only while you use the app. With it and the permission “Always”, iOS tells the app in the background when you have moved a fair distance, so the alerts come for where you are. Only the latest location is stored on the device. The one saved for the alerts is deleted when you turn them off, and the main page's when you pick another place in the search. No location history is kept.
- The optional sighting log, if you turn it on: the time and place of each entry (name and coordinates), whether you saw the aurora and how strong it was, and the estimate, Kp, cloud cover and moonlight at that moment.

## Where it is stored

This data is stored on your device, shared only with the app's own widgets. The app syncs nothing to iCloud and sends nothing to us. The data is included in your device's own backups, like other apps' data. A CSV export of the sighting log goes only where you choose to share it.

## Third-party services

To make the forecast, the app requests open data directly from these services:

- **Finnish Meteorological Institute open data**, for the cloud forecast. The request contains the place's coordinates rounded to about one kilometre, as any weather request does. A request is made when you view a place's forecast. In addition, the widgets (about every half hour) and iOS background refresh fetch the cloud forecast for your favourites and the place chosen for a widget even when the app is not open. With alerts for your current location on, the cloud forecast is also fetched for your current location, at the same accuracy, after you move, in background refresh and when a widget updates. When clouds lower a place's estimate a lot, the app also fetches the cloud forecast for 16 points 30 and 60 km away to find a clearer spot. The requests contain no account or device identifier, but the service sees the IP address, as with any web request. See FMI's [privacy notice](https://en.ilmatieteenlaitos.fi/data-protection).
- **NOAA Space Weather Prediction Center** and the **Finnish Meteorological Institute**, for space weather, the Kp forecast and sky camera images. These requests contain no information about you and no coordinates of your place. The request for a camera image shows only which of the Finnish Meteorological Institute's cameras is nearest to the chosen place.
- **NASA CCMC** (the DONKI service), for the arrival estimates of solar eruptions while a forecast or Space weather is open. The request contains no information about you and no coordinates of your place.
- **Apple Maps**, when you search for a place or use your current location (to find the place's name, also for each new place while the main page follows you or alerts for your current location are on), when the aurora map loads the map tiles of the area shown, and when you open a clearer spot in Maps. Apple's privacy policy applies.

The app contains no advertising, analytics or crash-reporting services.

## Children

Repovahti is not directed at children and does not knowingly collect data from them.

## Your rights and contact

Because your data is on your device, you can view, change and delete it in the app at any time. Deleting the app removes its data.

You can change or withdraw the location permission at any time in iOS Settings: **Settings → Privacy & Security → Location Services → Repovahti**. You can withdraw the notification permission in **Settings → Notifications → Repovahti**. You can also turn off alerts for your current location in the app, in **Settings → Also alert for current location**, which deletes the location saved for them.

For any questions about privacy, email [valkama.app@gmail.com](mailto:valkama.app@gmail.com).

If this policy changes, the new version will be published on this page with a new date.
