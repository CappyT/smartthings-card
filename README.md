# SmartThings laundry card

Lovelace card for the Samsung washer, dryer and oven exposed by the Home Assistant SmartThings or [LocalThings](https://github.com/mbillow/localthings) integration. The dashboard shows a tile. A tap opens a more-info style dialog with the essential controls:

- remaining time, end time and cycle phases
- start, pause, resume and stop
- cycle selection
- the options of the selected cycle: temperature, spin, rinses, dry level, drying time, delay end, Bubble Soak, wrinkle prevent, Auto Cycle Link, dispense amounts
- detergent and softener levels

For an oven (LocalThings only):

- preheat and cooking phases, current and target temperature, remaining time
- cooking mode, temperature, cook time, fast preheat, natural steam, lamp and sound
- start and stop. Stop works without remote control, start needs it.
- both cavities of a dual cavity oven in one card, with a tab each. The card follows the divider: without it, the oven shows as a single cavity.

The card finds the entities of the device by `translation_key`, so it does not depend on entity IDs.

| Appliance | SmartThings | LocalThings |
| --- | --- | --- |
| Washer | yes | yes |
| Dryer | yes | yes |
| Oven | no | yes, one card for both cavities |

With SmartThings, the washer and dryer entities (cycle selects, delay end, dispense amounts) are required.

The accent color is the theme `--primary-color`.

![Washer and dryer tiles](https://raw.githubusercontent.com/CappyT/smartthings-card/main/images/tiles.png)

![Washer dialog](https://raw.githubusercontent.com/CappyT/smartthings-card/main/images/dialog.png)

## Install

### HACS

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=CappyT&repository=smartthings-card&category=plugin)

1. Open the link above, or search "SmartThings laundry card" in HACS. If HACS does not find it, add `https://github.com/CappyT/smartthings-card` as a custom repository of type Dashboard.
2. Download the card. HACS adds the dashboard resource.

### Manual

1. Copy `smartthings-laundry-card.js` to `/config/www/smartthings-laundry-card/`.
2. Add a dashboard resource: URL `/local/smartthings-laundry-card/smartthings-laundry-card.js?v=<n>`, type JavaScript module. Increase `v` after each update to bypass the frontend cache.

## Configuration

```yaml
type: custom:smartthings-laundry-card
device_id: <device id of the washer, dryer or oven>
name: Lavatrice # optional
ignore_remote_control: false # optional
```

`entity: <any entity of the appliance>` can replace `device_id`.

Set `ignore_remote_control: true` if you turned on the LocalThings option that bypasses the remote control lock. The card then keeps its buttons active while remote control is off.

## Development

`dev/harness.html` renders the card with a mocked `hass` object:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
# open http://127.0.0.1:8765/dev/harness.html
```

## License

GNU Lesser General Public License v3.0 or later. See `COPYING.LESSER` and `COPYING`.
