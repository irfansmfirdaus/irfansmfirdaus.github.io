---
layout: page
title: Climate Change Monitor
description: Surface air temperature over Indonesia relative to the 1991–2020 baseline.
img: assets/img/change.png
importance: 1
kind: monitor
source: # data source shown on the card, e.g. ERA5
latency: ~7-day latency
cadence: weekly
data_file: update_climamonitor
summary: Temperature change across Indonesia and for each provincial capital, relative to the 1991–2020 climatology.
series:
  - label: Temperature change
    prefix: /assets/img/clima_monitor/change_temperature_
  - label: Provincial capitals
    prefix: /assets/img/clima_monitor/temperature_capitals_
---

This page monitors surface air temperature across Indonesia and provides changes in temperature for provincial capitals relative to the 1991–2020 climatological baseline.

Please note that the data are available with an approximate 7-day latency.

**Data date:** {{ site.data.update_climamonitor.date }}


<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid path=site.data.update_climamonitor.change_image title="Temperature Change" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-4 mt-3 mt-md-0">
    {% include figure.liquid path=site.data.update_climamonitor.capital_image title="Change Capital Temperature" class="img-fluid rounded z-depth-1" %}
  </div>
</div>