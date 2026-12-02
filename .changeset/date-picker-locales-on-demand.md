---
'@embeddable.com/remarkable-ui': patch
---

Load the date picker's calendar locales on demand. `DateRangePicker` imported every `react-day-picker` locale up front, which added about 170 KB gzipped to any app using the package, with or without a date picker. An English calendar now loads none of them; a calendar in another language fetches them when it mounts, and shows English until they arrive.
