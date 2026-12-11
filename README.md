# Data for Eloy Jump Weather

Weather data collected for [Eloy Jump Weather](https://amelia-m.github.io/eloy-jump-weather/), an unofficial weather page for jumpers at Skydive Arizona, Eloy, AZ.
It is not run by, affiliated with, or approved by Skydive Arizona, the United States Parachute Association, or any drop zone, club, or instructor.

## What is here

- The `forecast-archive` branch: one gzipped JSON file an hour, the National Weather Service gridpoint forecast and Open-Meteo's 10-day outlook for the drop zone, each as served.
- `data/parity/surfacewind-<month>.jsonl.gz` on `main`: a sample every seventeen minutes of the reported surface wind at the nearest station beside the forecasts of it, for measuring how near each forecast comes.

The workflows under `.github/workflows` collect them.
The code under `collect/` and `scripts/` is generated from a private repository and is not edited here.

## Sources

- Weather data by [Open-Meteo.com](https://open-meteo.com/), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Forecasts from the National Weather Service (api.weather.gov), and station reports by way of the Iowa Environmental Mesonet and the National Weather Service.

## Licence

No licence is given for the code in this repository: all rights reserved.
