# Min/Max/Avg Bar Card

[![](https://img.shields.io/github/release/VitisEK/minmax-avg-bar-card/all.svg?style=for-the-badge)](https://github.com/VitisEK/minmax-avg-bar-card/releases)
[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg?style=for-the-badge)](https://github.com/hacs/integration)
[![](https://img.shields.io/github/license/VitisEK/minmax-avg-bar-card?style=for-the-badge)](LICENSE)
[![](https://img.shields.io/badge/MAINTAINER-%40VitisEK-red?style=for-the-badge)](https://github.com/VitisEK)
[![](https://img.shields.io/badge/GitHub%20Sponsors-SUPPORT-EA4AAA?style=for-the-badge&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/VitisEK)
[![](https://img.shields.io/badge/COMMUNITY-FORUM-success?style=for-the-badge)](https://community.home-assistant.io)



# MIN/MAX/AVG bar card (Lovelace)

A custom Lovelace card for Home Assistant that renders **min / max / average** statistics as an Energy-style bar chart.
It uses **Long-Term Statistics** (Recorder) to show hourly, daily, weekly, or monthly bins and supports CZ/EN labels.
![Example](./img/screenshot.png)

## How data is displayed

*   **One bar per bin**: Each bar represents the **min to max** range for a selected bin (hour/day/week/month).
*   **Average line**: A thin line inside the bar marks the **average** value for the same bin.
*   **Color by min/avg/max**: Bar color is chosen by comparing the selected **min**, **average**, or **max** value to your threshold ranges.
*   **Gaps for missing stats**: If Recorder has no data for a bin, that bin is left empty.
*   **Dynamic labels**: X labels adapt to the selected period and locale.
*   **Energy date sync**: When enabled, the card follows the Energy dashboard time selection.

## Features

*   **Energy Dashboard Look**: SVG chart styled to match Home Assistant's Energy UI.
*   **Min/Max/Avg Bars**: Min/Max as a colored bar, Avg as a line.
*   **Period Support**: Hour / Day / Week / Month bins (configurable).
*   **Month Toggle**: When period is long, switch between Month and Week bins.
*   **Threshold Colors**: Color ranges based on the selected min/average/max value (custom or preset).
*   **Preset Color Scales**: Temperature and Wind (Beaufort) templates, plus custom thresholds.
*   **Energy Date Sync**: Optionally follows Energy dashboard date selection.
*   **Energy Compare Overlay**: When Energy dashboard compare is enabled, overlays the comparison period bars.
*   **Shared Month/Week Toggle**: Optional shared toggle across cards.
*   **Visual Editor**: Configurable via the Lovelace UI editor.

## Installation

### HACS (Recommended)

1.  Open **HACS** in Home Assistant.
2.  Go to **Frontend**.
3.  Click the menu (three dots) in the top right corner -> **Custom repositories**.
4.  Add the URL of this repository: `https://github.com/VitisEK/minmax-avg-bar-card`.
5.  Select category: **Lovelace**.
6.  Click **Add** and then install the card.
7.  Reload resources and hard-refresh the browser.

### Manual Installation

1.  Download `minmax-avg-bar-card.js` from the Releases page.
2.  Upload the file to your Home Assistant `config/www/` directory.
3.  Add the resource in **Settings** -> **Dashboards** -> **Three dots** -> **Resources**:
    *   URL: `/local/minmax-avg-bar-card.js`
    *   Type: `JavaScript Module`

## Local HA deploy checklist

When testing from this Home Assistant instance:

1. Copy the built card to the active HA resource path:
   - `_dev/minmax-avg-bar-card/minmax-avg-bar-card.js`
   - `/config/www/minmax-avg-bar-card.js` if the top-level local resource is used
2. Always update the Dashboard resource URL cache version in **Settings → Dashboards → Resources** after copying.
   - Example: `/local/_dev/minmax-avg-bar-card/minmax-avg-bar-card.js?v=1.3.6`
3. If the resource is edited through `.storage/lovelace_resources`, create a timestamped backup first.
4. Hard-refresh the browser or clear the Companion App frontend cache.
5. Verify the browser console shows the expected `MMAB` version.

Do not restart Home Assistant Core as part of this deploy flow; restart manually only when needed.

For Energy date picker sync, set the same `collection_key` on the picker and this card when using a custom key:

```yaml
type: energy-date-selection
collection_key: energy_dashboard_energy
```

```yaml
type: custom:minmax-avg-bar-card
collection_key: energy_dashboard_energy
```

## Usage

### Basic

```yaml
type: custom:minmax-avg-bar-card
name: Room Temperature
entity: sensor.living_room_temperature
```

### With a preset (Temperature)

```yaml
type: custom:minmax-avg-bar-card
name: Outdoor Temperature
entity: sensor.outdoor_temperature
preset: temperature
```

### Wind (Beaufort) preset

```yaml
type: custom:minmax-avg-bar-card
name: Wind Speed
entity: sensor.wind_speed
preset: beaufort
```

### Custom thresholds and colors

```yaml
type: custom:minmax-avg-bar-card
name: Custom Range
entity: sensor.custom_value
thresholds:
  - lt: 10
    color: "#039be5"
  - lt: 20
    color: "#43a047"
  - lt: 30
    color: "#fdd835"
  - lt: 999
    color: "#e53935"
```

### Period selection and labels

```yaml
type: custom:minmax-avg-bar-card
name: Daily Stats
entity: sensor.temperature
default_ws_period: day
show_x_labels: true
show_y_labels: true
show_y_unit: true
```

### Trailing (rolling) history

```yaml
type: custom:minmax-avg-bar-card
name: Rolling Temperature
entity: sensor.temperature
default_ws_period: day
use_trailing: true
trailing_periods:
  hour: 24
  day: 7
  week: 4
  month: 12
```

### Follow Energy Dashboard date selection

```yaml
type: custom:minmax-avg-bar-card
name: Energy Temperature
entity: sensor.temperature
listen_energy_date_selection: true
```

## Configuration

The card supports the visual editor. Add **Min/Max/Avg Bar Card** to your dashboard and configure it via the UI.

### YAML Configuration

```yaml
type: custom:minmax-avg-bar-card
name: Min/Max/Avg
entity: sensor.temperature
height: 320
decimals: 1
y_padding_ratio: 0.08
preset: temperature # temperature | beaufort
thresholds:
  - lt: -15
    color: "#b968f4"
  - lt: 0
    color: "#039be5"
  - lt: 20
    color: "#43a047"
  - lt: 25
    color: "#fdd835"
  - lt: 30
    color: "#fb8c00"
  - lt: 999
    color: "#e53935"
show_x_labels: true
show_y_labels: true
show_y_unit: true
color_by: max # min | average | max
bar_color_mode: solid # solid | gradient
bar_radius: 4
default_ws_period: day # hour | day | week | month
use_trailing: false
trailing_periods:
  hour: 24
  day: 7
  week: 4
  month: 12
listen_energy_date_selection: true
shared_period_mode: false
language: cs # optional override; defaults to the Home Assistant language
debug: false
```

## Notes

*   The entity must have **Long-Term Statistics** available.
*   Threshold colors are selected by comparing the active `color_by` value to `lt` ranges. The active value can be switched from the card header.
*   Trailing history (`use_trailing`) shows rolling periods instead of calendar bins (e.g., last 7 days).
*   `trailing_periods` accepts a single count or a mapping of counts for `hour`, `day`, `week`, and `month`.

## License

The card is licensed under the [GNU General Public License, version 3 only](LICENSE) (GPL-3.0-only). The corresponding source for each distributed build is in the Git tag for that release, including `minmax-avg-bar-card_src.js`, the build script, and the dependency lockfile.

The distributed JavaScript includes Lit under the BSD 3-Clause License. Its license notices are included in the bundle.

## Development

The build bundles Lit into the HACS artifact, `minmax-avg-bar-card.js`, so the installed card is self-contained.

```bash
npm ci --ignore-scripts
npm run build
npm run verify
```

`npm run verify` checks both modules and confirms that the committed artifact matches the source.

## Changelog

### v1.4.0

- Localize the card and editor into 15 languages, automatically following Home Assistant language changes.
- Preserve the optional `language` override and fall back to English.
- Check translation completeness in CI.

### v1.3.7

*   Preserve missing statistics and honor rolling-period maps, default intervals, and YAML color presets.
*   Reuse unchanged statistics requests and keep the chart's bars in place while showing period details.
*   Add keyboard and touch access to period details, clarify loading and empty states, and improve narrow layouts and editor labels.
*   Bundle Lit with the card, validate configurable colors, and pin CI dependencies with read-only permissions.

### v1.3.0 ([PR #3](https://github.com/VitisEK/minmax-avg-bar-card/pull/3))

*   Add `use_trailing` option to show rolling history instead of calendar periods.
*   Add `trailing_periods` option to customize the number of periods shown.
*   Set default trailing periods: hour=24, day=7, week=4, month=12.
*   Fix tooltip to show single date for daily bins instead of confusing ranges.
*   Fix tooltip to show month name for monthly bins.
*   Fix editor crash when `_config` is undefined.

### v1.2.0

*   Add Energy **compare** support (uses Energy datepicker compare range).
*   Render compare bars **side-by-side** with main bars, using the same color scale.
*   Show **average line** inside compare bars (reduced opacity).
*   Tooltip shows **current vs compare** values side-by-side with period headers.
*   Optional shared Month/Week toggle across cards (`shared_period_mode`).

### v1.1.0 ([PR #1](https://github.com/VitisEK/minmax-avg-bar-card/pull/1))

*   Add `color_by` option to control bar coloring method.
*   Reorder tooltip to show max on top, min on bottom.
*   Add Fahrenheit temperature preset and international date format.

Thanks to contributor **[@sxdjt](https://github.com/sxdjt)** for these improvements.

## Support

If you run into issues or have a feature request, please open an issue here:
https://github.com/VitisEK/minmax-avg-bar-card/issues

## Languages

The card and its configuration editor follow the Home Assistant language and update when it changes. Supported languages: English (`en`), German (`de`), Dutch (`nl`), French (`fr`), Spanish (`es`), Italian (`it`), Polish (`pl`), Czech (`cs`), Swedish (`sv`), Portuguese (`pt`), Brazilian Portuguese (`pt-BR`), Norwegian Bokmål (`nb`), Danish (`da`), Finnish (`fi`), and Slovak (`sk`). Unsupported languages and missing translations fall back to English. Existing `language` settings continue to override the Home Assistant language. Regional variants use their base language when available.

Translations are maintained in `translations/*.json`. Run `npm run translations` to check completeness.
