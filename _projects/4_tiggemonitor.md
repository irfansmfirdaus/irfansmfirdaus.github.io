---
layout: page
title: TIGGE Monitor
description: Daily precipitation forecast from a KMA, JMA, UKMO and NCEP multi-model ensemble.
img: assets/img/thorpex.png
importance: 2
kind: monitor
source: TIGGE
latency: ~3-day latency
cadence: daily
data_file: update_seasonalmonitor
summary: Ensemble-mean daily precipitation forecast over Indonesia from four global NWP systems (KMA, JMA, UKMO, NCEP) in the TIGGE archive.
series:
  - label: Ensemble-mean precipitation
    prefix: /assets/img/seasonal_monitor/tp_ensmean_
---

This page presents daily precipitation forecasts over Indonesia from the TIGGE THORPEX multi-model ensemble. The forecasts are generated using four global numerical weather prediction systems: KMA (Korea Meteorological Administration), JMA (Japan Meteorological Agency), UKMO (UK Met Office), and NCEP (National Centers for Environmental Prediction).

Please note that the data are available with an approximate 3-day latency.

**Data date:** {{ site.data.update_seasonalmonitor.date }}


<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid path=site.data.update_seasonalmonitor.change_image title="TIGGE Forecast" class="img-fluid rounded z-depth-1" %}
  </div>
</div>