<p align="center">
  <img src="https://raw.githubusercontent.com/CappyT/smartthings-card/main/images/banner.webp" alt="SmartThings laundry card: the tiles on the dashboard, and the open washer dialog" width="100%">
</p>

<p align="center">
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-custom-41BDF5.svg" alt="HACS custom repository"></a>
  <a href="COPYING.LESSER"><img src="https://img.shields.io/badge/license-LGPL--3.0--or--later-blue.svg" alt="License: LGPL 3.0 or later"></a>
</p>

A Home Assistant card for household appliances. The dashboard shows a compact tile, and a tap opens a dialog with the time left, the phases of the cycle and the controls.

## Screenshots

<p align="center">
  <img src="https://raw.githubusercontent.com/CappyT/smartthings-card/main/images/tiles.png" alt="Six tiles on a dashboard" width="710">
</p>

<table>
  <tr>
    <th width="25%">Washer</th>
    <th width="25%">Dual cavity oven</th>
    <th width="25%">Dishwasher</th>
    <th width="25%">Coffee machine</th>
  </tr>
  <tr>
    <td><img src="https://raw.githubusercontent.com/CappyT/smartthings-card/main/images/washer.png" alt="Washer dialog"></td>
    <td><img src="https://raw.githubusercontent.com/CappyT/smartthings-card/main/images/oven.png" alt="Oven dialog with a tab for each cavity"></td>
    <td><img src="https://raw.githubusercontent.com/CappyT/smartthings-card/main/images/dishwasher.png" alt="Dishwasher dialog"></td>
    <td><img src="https://raw.githubusercontent.com/CappyT/smartthings-card/main/images/coffee.png" alt="Coffee machine dialog"></td>
  </tr>
</table>

## Supported appliances

| Appliance | [SmartThings](https://www.home-assistant.io/integrations/smartthings/) | [LocalThings](https://github.com/mbillow/localthings) | [Home Connect Local](https://github.com/chris-mc1/homeconnect_local_hass) |
| --- | :---: | :---: | :---: |
| Washer | ✅ | ✅ | |
| Dryer | ✅ | ✅ | |
| Oven, one or two cavities | | ✅ | |
| Dishwasher | | | ✅ |
| Coffee machine | | | ✅ |

## Features

- **Every appliance:** current phase, start and stop, program choice and its options. Pause and resume appear when the appliance offers them.
- **Washer and dryer:** end time, temperature, spin, rinses, dry level, delayed end, detergent and softener levels.
- **Oven:** current and target temperature, cook time, lamp and sound. Both cavities share one card, with a tab each. Without the divider, the oven shows as a single cavity.
- **Dishwasher:** end time, extra options such as Intensive zone or Extra dry, rinse aid and salt levels.
- **Coffee machine:** drink, strength, quantity and temperature, progress in percent, beans and drip tray warnings.

The card is available in English, French and Italian. It uses the primary color of your theme.

## Installation

### HACS

[![Open this repository in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=CappyT&repository=smartthings-card&category=plugin)

1. Open the link above, or add `https://github.com/CappyT/smartthings-card` to HACS as a custom repository of type **Dashboard**.
2. Download the card, then reload the page.

### Manual

1. Copy `smartthings-laundry-card.js` to `/config/www/smartthings-laundry-card/`.
2. Add a dashboard resource of type **JavaScript module** with the URL `/local/smartthings-laundry-card/smartthings-laundry-card.js?v=1`. Increase `v` after each update.

## Configuration

Add the card from the dashboard editor and pick your appliance, or use YAML:

```yaml
type: custom:smartthings-laundry-card
device_id: <device id of the appliance>
name: Dishwasher
```

| Option | Required | Description |
| --- | :---: | --- |
| `device_id` | yes, or `entity` | Device of the appliance. For a dual cavity oven, either cavity works. |
| `entity` | yes, or `device_id` | Any entity of the appliance. |
| `name` | no | Name on the card. Defaults to the device name. |
| `ignore_remote_control` | no | Set to `true` if you turned on the LocalThings option that bypasses the remote control lock. Default: `false`. |

## Good to know

- **The start button is disabled:** the appliance refuses a remote start. Close the door and allow remote start or remote control on the appliance.
- **Samsung appliances with remote control off:** with LocalThings, stop still works.
- **Coffee machine cleaning programs** are left out of the drink list, because selecting one can start it at once. Run them from the machine.
- **An option is missing:** the card only shows entities that exist and are enabled in Home Assistant. It finds them by type, so you can rename them freely.

## Development

`dev/harness.html` renders the card with simulated appliances, without Home Assistant:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
# then open http://127.0.0.1:8765/dev/harness.html?lang=en
```

## License

Released under the GNU Lesser General Public License v3.0 or later. See [COPYING.LESSER](COPYING.LESSER) and [COPYING](COPYING).
