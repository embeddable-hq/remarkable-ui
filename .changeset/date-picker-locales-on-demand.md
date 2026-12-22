---
'@embeddable.com/remarkable-ui': patch
---

Load the date picker's calendar locales on demand. `DateRangePicker` imported every `react-day-picker` locale up front, which added about 170 KB gzipped to any app using the package, with or without a date picker. An English calendar now loads none of them; a date field in another language fetches them when it mounts and its calendar shows a spinner until they arrive, then keeps them for the rest of the session. If the download fails the calendar falls back to English.
