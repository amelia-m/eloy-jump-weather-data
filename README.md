# Data for Eloy Jump Weather

Weather data collected for [Eloy Jump Weather](https://amelia-m.github.io/eloy-jump-weather/), an unofficial weather page for jumpers at Skydive Arizona, Eloy, AZ.
It is not run by, affiliated with, or approved by Skydive Arizona, the United States Parachute Association, or any drop zone, club, or instructor.

## What is here

- The `forecast-archive` branch: one gzipped JSON file an hour, the National Weather Service gridpoint forecast and Open-Meteo's 10-day outlook for the drop zone, each as served.
- `data/parity/surfacewind-<month>.jsonl.gz` on `main`: a sample every seventeen minutes of the reported surface wind at the nearest station beside the forecasts of it, for measuring how near each forecast comes.
- `data/parity/parity-<month>.jsonl.gz` on `main`: comparisons of the page's winds-aloft table with Mark Schulze's Winds Aloft at the same hour, with the same hour from Open-Meteo's RRFS model beside it, and of the page's reading of the latest station report with usairnet's, a few dozen a day; and `data/parity/summary.json`, the page's summary of them, rebuilt daily from those files.
- `data/parity/metar-<first>-to-<last>.jsonl.gz` and `data/wind-errors/summary.json` on `main`: the station's reports, fetched weekly, and the page's forecast-error file rebuilt from them, the kept forecasts, and the samples.
- `data/parity/soundings-<station>-<month>.jsonl.gz` on `main`, where the page compares with a weather balloon: the balloon's soundings from NOAA's Integrated Global Radiosonde Archive, and Open-Meteo's archived forecast for the balloon's own point at each, fetched weekly.

The workflows under `.github/workflows` collect them.
The code under `collect/` and `scripts/` is generated from a private repository and is not edited here.

## Sources

- Weather data by [Open-Meteo.com](https://open-meteo.com/), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Forecasts from the National Weather Service (api.weather.gov), and station reports by way of the Iowa Environmental Mesonet and the National Weather Service.
- Weather-balloon soundings from NOAA's National Centers for Environmental Information, the Integrated Global Radiosonde Archive (IGRA 2).
- For comparison only: Mark Schulze's [Winds Aloft](https://www.markschulze.net/winds/) and [usairnet](https://www.usairnet.com/)'s station pages.

## Licence

No licence is given for the code in this repository: all rights reserved.
