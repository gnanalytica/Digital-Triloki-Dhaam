# Eindhoven daily panchang

The Annual Programme contains an on-site panel, separate from the temple-approved event dates.

- Source: [KaalSetu public API](https://kaalsetu.com/developers), with a visible attribution link.
- Method: [Drik Ganita, Lahiri ayanamsa, sunrise-based day](https://kaalsetu.com/methodology). Ritual timing interpretation remains with the pandit; this is not an independently certified temple panchang.
- Location: Eindhoven city centre, 51.4416 N / 5.4697 E, Europe/Amsterdam. These are city reference coordinates, not a claim about the temple building. [Coordinate reference](https://www.coordinatenbepalen.nl/coordinates/826-eindhoven).
- No account, API key, or new paid subscription. The upstream public endpoint explicitly documents API/widget use with attribution and reasonable request volume.
- `/api/panchang?date=YYYY-MM-DD` fixes the city and timezone server-side. Dates are limited to 366 days before/after today's Amsterdam date. No visitor location or personal information is sent upstream.
- Upstream responses are cached for 30 minutes. Successful normalized responses have a five-minute browser cache and 30-minute shared cache. Errors are not cached. Source requests time out after eight seconds.
- The adapter rejects wrong dates/locations, missing fields, unzoned timestamps, and inconsistent solar/Rahu timings. The UI clears the previous result on a date change and offers retry on failure; it never substitutes fixture or estimated values.
- Midnight transitions show the ending date when a tithi/nakshatra continues into another calendar day. Date navigation uses UTC calendar arithmetic, while all displayed times use Amsterdam DST rules.
- `web/scripts/fixtures/panchang-eindhoven.json` is a reduced real source response for 19 December 2026, used only in automated tests.

Verification: real provider responses, date navigation, Today reset, Dutch/Hindi phone layouts, parser rejection paths, leap/year boundaries and Amsterdam DST transitions. Pandit review of the calculation method and ritual interpretation is still recommended before public reliance. Future provider terms or availability changes may require replacing the adapter.
