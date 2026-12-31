---
title: "Lataamo support"
description: "Answers to common questions about Lataamo and how to get help."
---
## Frequently asked questions

<details>
<summary>Where does the charger data come from?</summary>

From Fintraffic's open charging data at digitraffic.fi, which charging operators in Finland are required to publish. Lataamo shows it as it is: if an operator reports a charger late or wrongly, the app shows the same.
</details>

<details>
<summary>Why is a charger missing?</summary>

Lataamo shows every charger that its operator has reported to the open data. Not every operator has reported all of its stations yet. If a charger you know is missing, ask the operator to report it to Fintraffic.
</details>

<details>
<summary>How up to date is “available”?</summary>

Lataamo fetches the charger statuses when you open the app or pull the list down, and about once a minute on the Map tab. Many operators only report a change, so an old timestamp often just means nothing has changed. If an available charger's status is older than half an hour, the app says so.
</details>

<details>
<summary>Why is a price missing or different from the operator's app?</summary>

Not every operator publishes its prices in the open data. The price shown is the one for paying without a membership; member prices in the operator's own app can be lower. If the price changes with the time of day, Lataamo shows the price that applies right now and says in the station details that the price varies. A fee that starts later is shown as “€0.36/min after 60 min”.
</details>

<details>
<summary>How are breaks and charging stops worked out on a long trip?</summary>

Type a destination in the map's search, or press and hold the map at the destination and choose “Route here”. With Breaks, Lataamo suggests coffee and meal breaks at the times you choose in the settings, at fast chargers with a café or restaurant nearby, and adds a charging stop when the battery wouldn't last otherwise. With Fastest, it looks for the charging stops that get you there earliest and favours chargers with a café nearby. Charging times are estimates based on the battery size and the top charging power in the settings.
</details>

<details>
<summary>How is the charging cost estimate worked out?</summary>

The route details show the energy and price of each charge and the total for the trip. Lataamo works out the energy from the battery size (Settings → Car) and the charge you arrive and leave with. The price is the one the operator reports for the time you arrive, without a membership, and it includes per-minute and start fees. As a registered customer you may pay less. If a charger's price isn't in the open data, the total says “at least”. Electricity charged at home or at a waypoint isn't included. A station's details show the same kind of estimate for one charge there.
</details>

<details>
<summary>Can I open the route in Google Maps?</summary>

Yes. Once the route is worked out, tap “Open in Google Maps” in the route details. Google Maps gets the destination and the suggested charging stops as waypoints in the same order (up to nine), and navigation also works in CarPlay. If you start from your current location, Google Maps starts from where the phone is at that moment. To have the chargers' Directions button and Siri open Google Maps too, choose Google Maps as the navigation app in the settings.
</details>

<details>
<summary>Where does the battery level come from?</summary>

If you connect a Volvo or Polestar, Lataamo reads the level and range from the car. Otherwise you enter the starting charge in the route details, and Lataamo estimates the use from the car model you pick (Settings → Car). For the ready-made car models, the battery size and charging power are the figures the makers publish, and the range is an estimate: 75 % of the WLTP figure. When Winter estimate is set to “By the weather”, Lataamo reduces the range by 1 % for every degree the route's forecast is below +15 °C, at most 40 %. The temperature is the mean of the forecast at the start, the midpoint and the destination, each for the time you are there, and the forecast comes from the Finnish Meteorological Institute. If the forecast cannot be read, Lataamo reduces the range by 20 % from October to April, unless you have changed the percent. The setting is in Settings → Winter estimate. You can change the figures and the winter estimate yourself. The connection needs your own credentials from the maker and is an optional extra. The [guide](/lataamo/guide/) explains how to get them. Remove them with “Remove credentials” in the car's settings.
</details>

<details>
<summary>How do I ask Siri?</summary>

Say “Nearest available charger in Lataamo” and Siri tells you the nearest available charger by road. For a group of favourites, say “Check my group in Lataamo”; Siri asks “Which group?” and you answer with the group's name. To look up a station, say “Find a station in Lataamo”. If Siri's language is Finnish, say “Lähin vapaa laturi Lataamo”, “Lataamo onko vapaata” or “Etsi asema Lataamo”.
</details>

<details>
<summary>Why doesn't the widget update right away?</summary>

iOS decides when widgets refresh, usually about every 15 minutes. Tap the round button in the widget's top corner to get the chargers' status right away. The widget shows how old its data is, and an orange count means the charger's own “available” report is old. When it can't get a location of its own, it uses the one the app last used, for up to a week.
</details>

<details>
<summary>Do I need an account?</summary>

No. Lataamo has no accounts. For the car's battery data you can, if you like, sign in with Volvo ID or add your own Polestar credentials.
</details>

<details>
<summary>How do I change the language?</summary>

Lataamo is in Finnish and English and follows the phone's language; with any other language it is in English. To choose the language for Lataamo only, open the phone's Settings → Apps → Lataamo → Language. The choice shows when the phone has both languages in its language list.
</details>

<details>
<summary>How do I contact you?</summary>

Send an email to the address below. Please mention your device and system version if something is not working.
</details>
