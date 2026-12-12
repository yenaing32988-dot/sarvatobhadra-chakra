V2.0: Upload both index.html and ephemeris.js to GitHub Pages. Daily Swiss Ephemeris Moshier Lahiri data, cubic interpolation, mean node. UTC 2020–2040. Vedha geometry and chart lettering inherited from V1 and not traditionally validated. Abhijit interval 276°40′–280°53′20″ takes precedence. DST repeated hours not disambiguated. No browser end-to-end testing.

V3: local chart records and combined geometric Vedha display. Traditional rules and browser testing pending.

V4.0: DMS display, birth-star geometric Vedha comparison, estimated next nakshatra transition (hourly scan, up to 180 days). Traditional rules and browser UI not verified. Existing localStorage key retained.

V7: approximate NOAA sunrise/sunset, sunrise-based weekday, editable coordinates and city presets. Polar no-sunrise days have no assigned weekday. Traditional Vedha and ephemeris precision remain unverified.

V8: Daily Moshier/Lahiri data extended to 1900–2100 UTC, inclusive, with 2101-01-01 interpolation endpoint. Mean node. Chart and Vedha unchanged and unverified.

V9.0: planet filter, selected planet speed/direction, deletion confirmation, transit data boundary guard. Traditional Vedha rules remain unverified.

V10: manual geometric ray filter and cell inspector; traditional layout and speed rules remain unverified. Birth comparisons retain all three rays.

V11: reject ambiguous DST times (common offsets), preserve birth selections, JSON backup. Vedha remains experimental.

V12: JSON backup import, validation, merge and duplicate detection. Vedha remains experimental.

V13.0: comparison follows selected geometric ray; audit panel; longitude normalization. Browser localhost blocked; traditional rules unverified.

V14.0: print layout and corrected ray-mode explanation. Chromium navigation blocked by administrator; browser tests not completed.

V15.0: interpolation audit against direct Swiss Ephemeris Moshier/Lahiri calculation, 1200 seeded random UTC instants, 9600 comparisons. Not independent astronomical validation. Arcseconds of longitude:
Sun: max 0.003, mean 0.001
Moon: max 0.554, mean 0.086
Mars: max 0.002, mean 0.001
Mercury: max 0.322, mean 0.005
Jupiter: max 0.290, mean 0.001
Venus: max 0.004, mean 0.001
Saturn: max 0.002, mean 0.001
Rahu: max 0.002, mean 0.001
Ketu derived from Rahu. Traditional chart and Vedha not validated.

V16.0: all-nine next nakshatra transit table, 180-day search, selected timezone. Approximate, hourly sampling may miss brief boundary crossings. Vedha rules unchanged.

V17: Transit search splits daily cubic interpolation at derivative roots, then bisects to 1 ms model resolution. This is not physical timing accuracy. Vedha rules unchanged.

V18: selected planet chronological transit list, 1–180 days; model estimates. Vedha unchanged.

V19: experimental motion mode, Hora Ratna variant; approximate speed thresholds, not classical validation. Source: https://ftpmirror.your.org/pub/wikimedia/images/wikipedia/commons/e/e6/SARVATOBHADRA_CHAKRA.pdf#page=13

V20: corrected NW/SW second-ring vowel positions (long/short r); added structural audit. Reference: https://www.livepanditji.com/blog/sarvatobhadra-chakra-how-to-make-vedha/ . North-up orientation retained. Vedha rules remain experimental.

V21.0: motion audit table; refresh birth comparison when ray mode changes. Experimental thresholds unchanged.

V22: PNG install icons, Apple touch icon, manifest scope and ID, scoped offline cache with navigation fallback. Traditional rules unchanged.

V23.0: corrected visible version, added connectivity/controller status and reload, cleared stale solar display on errors, cache-first navigation to keep shell and ephemeris version consistent. Traditional rules unchanged.

V24.0: clear stale calculated tables on recalculation; validate sunrise weekday before changing birth fields; clear failed comparison; allow localhost PWA testing. No change to Vedha rules or ephemeris.
