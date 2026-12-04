---
title: "Repovahti support"
description: "Getting started with Repovahti, answers to common questions and how to get help."
---
## Getting started

1. Search for a place, use your current location or pick one of the suggested aurora spots.
2. Star the places you want to follow. Favourites are checked for notifications.
3. Allow notifications to hear when tonight looks good. You can change the limit in Settings.
4. Add a Repovahti widget to your Home or Lock Screen. It keeps the forecast and the notifications up to date even when you do not open the app.

## Frequently asked questions

<details>
<summary>How is the estimate calculated?</summary>

The estimate combines NOAA's Kp forecast and live readings from NOAA and the Finnish Meteorological Institute with the cloud forecast, darkness and moonlight at your place. It is an estimate, not a promise: auroras can surprise in both directions. The [guide](/repovahti/guide/#how-the-estimate-is-computed) explains it in more detail.
</details>

<details>
<summary>Why did I not get a notification?</summary>

Notifications are sent for your favourites and, if you have turned it on, for your current location, when the best hour of tonight reaches your alert threshold (65 % by default). If one did not arrive, the reason is usually one of these:

- **Notifications are blocked.** Check that notifications are allowed for Repovahti in iOS Settings. The Favourites tab says so at the top if they are off.
- **The forecast had not been updated.** Repovahti has no server. Notifications are worked out on your phone whenever the app, iOS background refresh or a Repovahti widget updates the forecast. iOS decides when background refresh runs, and it gives few runs to an app that is seldom opened. In Low Power Mode, or with Background App Refresh turned off, there are none. Notifications work most reliably when you add a Repovahti widget to your Home or Lock Screen, or open the app in the afternoon.
- **The forecast changed late.** A sudden storm can go unnoticed if the forecast does not get updated on your phone in time.
- **The place is outside the cloud forecast area.** Notifications are sent only for places that the Finnish Meteorological Institute's cloud forecast covers (roughly Finland, Scandinavia, the Baltic countries and nearby areas). Farther away, for example in Iceland, Scotland or North America, the app shows the estimate but sends no notifications.

Settings shows when the favourites were last checked. **Check favourites now** fetches the forecast right away and sends a test notification if a favourite's night reaches the threshold.
</details>

<details>
<summary>Why does the app ask for Always location?</summary>

Only if you turn on **Settings → Also alert for current location**. iOS then tells the app in the background when you have moved a fair distance, so you get notifications for where you are without opening the app. Your location is not followed all the time, and only the latest location is stored on the device. For the cloud forecast, the location goes to the Finnish Meteorological Institute rounded to about one kilometre. Without this setting the app does not ask for Always, and **My location** in the place search reads your location only once.

Turn the feature off with the same switch, and the saved location is deleted. You can change the permission in iOS Settings: **Settings → Privacy & Security → Location Services → Repovahti**. If you choose While Using the App there, the place updates only when you open the app.
</details>

<details>
<summary>Why is the sky camera image missing?</summary>

The app shows a sky camera image only when the nearest Finnish Meteorological Institute camera, within 300 km, has a fresh image. Otherwise nothing is shown for the camera. The cameras are in Kilpisjärvi, Kevo, Muonio and Helsinki, and they take images only when it is dark. In December 2026 only the Helsinki camera delivers fresh images: the three cameras in Lapland have not taken images since April 2026. If they come back, their images will show in the app again.
</details>

<details>
<summary>How do I join the beta?</summary>

Repovahti is in open beta before its App Store release. Install the free [TestFlight](https://apps.apple.com/app/testflight/id899247664) app from the App Store on your iPhone or iPad, then open the [beta link](https://testflight.apple.com/join/pbnaGjNr) on that device. Updates to the test version arrive through TestFlight. To send feedback, take a screenshot in the app and choose Share Beta Feedback, or send an email to the address below.
</details>

<details>
<summary>Do I need an account?</summary>

No. Repovahti has no accounts and no sign-in.
</details>

<details>
<summary>How do I contact you?</summary>

Send an email to the address below. Please mention your device and system version if something is not working.
</details>
