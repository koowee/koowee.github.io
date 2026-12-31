---
title: "Lataamo guide: car connection (Volvo and Polestar)"
description: "How to connect Lataamo to your Volvo or Polestar: your own credentials from the maker's portal and entering them in the app."
---
The car connection is optional. Lataamo supports Volvo and Polestar. Steps 1–4 are for Volvo, and the Polestar guide is [at the end of the page](#polestar). Choose the car in **Asetukset → Auton tiedot** (Settings → Car data). When it is on, Lataamo reads your car's battery level and range straight from the car and uses them to estimate how much charge you'll have at a charger and at your destination. Everything else works without it.

Volvo doesn't yet offer a ready-made sign-in for third-party apps, so each user creates their own free developer app in Volvo's portal. It takes about ten minutes, and the keys then work only with your own Volvo ID and your own car.

## 1. Sign in to Volvo's developer portal

Open [developer.volvocars.com](https://developer.volvocars.com) and sign in with the same Volvo ID you use in the Volvo Cars app. Your name shows on the right of the page once you're signed in.

## 2. Create your own app

Click your name at the top right. The **Your API applications** page opens and lists any apps you've made. Under **Create new application** at the bottom of the page, type a name for the app, for example Lataamo, and tap **Create**. The portal gives the app a **VCC API key**.

The portal's button names may change. If something looks different, look for the same details as below in the app's settings.

## 3. Publish the app: permissions and redirect address

The Client ID and Client Secret are created only when the app is published. Open your app with its arrow and tap **Publish**. The form has three parts.

**Creator information** (seen only by Volvo):
- **Contact name, Contact email, Contact phone number:** your own details
- **Legal responsibility:** your own name
- **Business purpose:** for example `Personal use: show my own car's battery level and range in the Lataamo app when planning charging stops.`

**Technical configuration:**
- **Scopes:** `openid` is already selected. Open **Energy API** and select `energy:state:read` (battery level and range). Open **Connected Vehicle API** and select `conve:vehicle_relation` (the cars on your account). Lataamo also asks for a longer sign-in (`offline_access`), but you don't select it in the portal.
- **Redirect URI:** `https://koowee.github.io/lataamo/volvo/` (exactly like this, with the slash at the end)

**Public information:**
- **Application name:** for example Lataamo
- **Purpose:** for example `Shows the car's battery level and range in Lataamo to estimate the charge left at chargers and at the destination.`
- **Terms and conditions URL:** `https://koowee.github.io/lataamo/privacy/`

Tap **View summary** and send the request. Publishing takes effect right away. After that the app's details show the **Client ID** and **Client Secret**. Keep them safe and don't share them with anyone. If you haven't kept them and need them later, see [If you need the keys again later](#if-you-need-the-keys-again-later).

Apps made before 2026, whose Client ID starts with `dc-`, work until 31 January 2027. After that you need a new app and new keys.

## 4. Enter the keys in Lataamo

1. In Lataamo, open **Asetukset → Auton tiedot** (Settings → Car data), choose **Volvo** and open **Volvon tunnukset** (Volvo credentials).
2. Paste the **VCC API key**, **Client ID** and **Client Secret** and tap **Tallenna** (Save).
3. Tap **Kirjaudu Volvoon** (Sign in to Volvo). Volvo's sign-in page opens. Sign in and accept the permissions.
4. The app returns to Lataamo, and the top of the Lähellä (Nearby) screen shows the car's charge and range.

The keys and the sign-in are stored only in the phone's keychain. They go nowhere but to Volvo.

## If you need the keys again later

You need the keys again when you change phones, reinstall Lataamo or have removed the keys from the app, for example. If you didn't keep them, you can get them from Volvo's portal:

1. Sign in at [developer.volvocars.com](https://developer.volvocars.com), click your name and open your app with its arrow on the **Your API applications** page.
2. The **VCC API key** can always be seen: tap the eye icon under **VCC API key - Primary**, or copy the key with the icon next to it.
3. **Client ID and Client Secret:** open **Application Client Details** (your app's name comes before it) and tap **Generate new client secret**. A window called **Your client credentials** opens with the Client ID and a new Client Secret. Copy both before you close the window.
4. Paste the values in Lataamo under **Volvon tunnukset** (Volvo credentials), tap **Tallenna** (Save) and, if asked, sign in again with **Kirjaudu Volvoon** (Sign in to Volvo).

The new Client Secret replaces the old one. Volvo recommends switching to the new one right away, so the old one may stop working. If you use the same Volvo app somewhere else, update the new Client Secret there too.

## If something doesn't work

- **You're left on a koowee.github.io page after signing in:** tap **Palaa Lataamoon** (Back to Lataamo) on that page.
- **Volvo says “invalid redirect_uri”:** check that the redirect address in the portal is exactly `https://koowee.github.io/lataamo/volvo/`.
- **Volvo says “invalid scope”:** check that both scopes are selected. If Volvo doesn't allow `offline_access`, Lataamo signs in without it, but the sign-in expires sooner. The Volvo credentials screen shows how long it lasts.
- **Lataamo asks you to sign in to Volvo again:** Volvo asks for a new sign-in from time to time. Tap the orange row and sign in again.
- **“Auto ilmoitti 2 h sitten” (car reported 2 h ago):** this is when the car last sent its data to Volvo. A parked car sends rarely, so the time may stay the same even after you fetch the data again. The Volvo credentials screen shows when Lataamo last fetched it.
- **The car doesn't show:** make sure the car is linked to the same Volvo ID in the Volvo Cars app.

You can remove the Volvo connection at any time: **Auton tiedot → Volvon tunnukset → Kirjaudu ulos** (Sign out).

## Polestar

Polestar has its own official service, the Data Portal, where an owner can create a free key to their own car's data. Volvo credentials don't work for a Polestar. The service covers cars in the EU and EEA: Polestar 2, 3 and 4.

1. Sign in at [data-portal.polestar.com](https://data-portal.polestar.com) with the Polestar account your car is linked to.
2. Open **Data Portal API → Credential** and create a new key. Give it the right to battery data. Lataamo needs no other rights.
3. Copy three values from the same page: **App client ID**, **Expected x-client-id header** and **Client secret**. The client secret is shown only once. If you lose it, create a new key.
4. In Lataamo, open **Asetukset → Auton tiedot → Polestarin tunnukset** (Settings → Car data → Polestar credentials), paste the three values and tap **Tallenna ja tarkista** (Save and check). The car's charge appears at once, and there is no separate sign-in.

The credentials are stored only in the phone's keychain and go nowhere but to Polestar.

The key expires. The portal shows the date under **Expires on**, for example 90 days from now. Then create a new key and change the App client ID and Client secret in Lataamo. **Vaihda** (Change) replaces one value, and the others stay.

If something doesn't work:

- **“Polestar ei hyväksynyt tunnuksia” (credentials not accepted):** check the App client ID and the client secret. The key may also have expired, and then you need a new one.
- **“Polestar ei antanut lupaa auton tietoihin” (no permission):** check that the key has the right to battery data and that x-client-id was copied from Expected x-client-id header in the portal. It is not your e-mail address.
- **“Polestar-tililtä ei löytynyt autoa” (no car found):** make sure the car is linked to the same Polestar account.
- **“Polestar ei ole vielä saanut auton tietoja” (no data yet):** try again after the car has been driven.

You can remove the connection at any time: **Auton tiedot → Polestarin tunnukset → Poista tunnukset** (Remove credentials). The key itself can be deleted in Polestar's Data Portal.
