// SPDX-License-Identifier: LGPL-3.0-or-later
/*
 * SmartThings laundry card: Samsung washer, dryer and oven (SmartThings or
 * LocalThings), Bosch / Siemens dishwasher and coffee machine (Home Connect
 * Local). Tile on the dashboard, more-info style dialog with the essential
 * controls.
 *
 *   type: custom:smartthings-laundry-card
 *   device_id: <device id>        # or: entity: <any entity of the appliance>
 *   name: Lavatrice               # optional
 *   ignore_remote_control: true   # optional, see README
 */

const VERSION = "1.2.0";

// Entities are found by translation_key, entity_ids differ per device.
const SMARTTHINGS_ROLES = {
  "sensor.washer_machine_state": "machineState",
  "sensor.dryer_machine_state": "machineState",
  "sensor.washer_job_state": "jobState",
  "sensor.dryer_job_state": "jobState",
  "sensor.completion_time": "completion",
  "sensor.detergent_level": "detergent",
  "sensor.softener_level": "softener",
  "select.operating_state": "operating",
  "select.washer_cycle": "cycle",
  "select.dryer_cycle": "cycle",
  "select.water_temperature": "temperature",
  "select.spin_level": "spin",
  "select.dry_level": "dryLevel",
  "select.drying_time": "dryingTime",
  "select.detergent_amount": "detergentAmount",
  "select.softener_amount": "softenerAmount",
  "number.washer_rinse_cycles": "rinse",
  "number.delay_end": "delayEnd",
  "switch.bubble_soak": "bubbleSoak",
  "switch.wrinkle_prevent": "wrinklePrevent",
  "switch.auto_cycle_link": "autoCycleLink",
  "binary_sensor.remote_control": "remote",
  "binary_sensor.child_lock": "childLock",
};

const LOCALTHINGS_ROLES = {
  "sensor.machine_state": "machineState",
  "sensor.progress": "jobState",
  "sensor.finish_time": "completion",
  "sensor.completion_minutes": "remaining",
  "binary_sensor.detergent_low": "detergent",
  "binary_sensor.softener_low": "softener",
  "button.start": "startButton",
  "button.pause": "pauseButton",
  "button.stop": "stopButton",
  "select.cycle": "cycle",
  "select.wash_temperature": "temperature",
  "select.spin_speed": "spin",
  "select.rinse_cycles": "rinse",
  "select.soil_level": "soilLevel",
  "select.washer_dry_level": "dryLevel",
  "select.dryer_dry_level": "dryLevel",
  "select.dry_time": "dryingTime",
  "select.detergent_quantity": "detergentAmount",
  "select.softener_quantity": "softenerAmount",
  "number.delay_end_hours": "delayEnd",
  "number.delay_start_hours": "delayStart",
  "switch.bubble_soak": "bubbleSoak",
  "switch.pre_wash": "preWash",
  "switch.intensive": "intensive",
  "switch.wrinkle_prevent": "wrinklePrevent",
  "binary_sensor.remote_control": "remote",
  "binary_sensor.child_lock": "childLock",
  // Oven
  "sensor.oven_state": "ovenState",
  "sensor.current_temp_c": "currentTemp",
  "select.oven_mode": "cycle",
  "number.oven_setpoint": "setpoint",
  "number.cook_time": "cookTime",
  "button.start_cooking": "startButton",
  "switch.fast_preheat": "fastPreheat",
  "switch.natural_steam": "naturalSteam",
  "switch.lamp": "lamp",
  "switch.sound": "sound",
  "binary_sensor.door_open": "door",
  "binary_sensor.divider": "divider",
};

// Home Connect Local (chris-mc1/homeconnect_local_hass)
const HOMECONNECT_ROLES = {
  "sensor.sensor_operation_state": "machineState",
  "sensor.sensor_program_phase": "jobState",
  "sensor.sensor_coffeemaker_process_phase": "jobState",
  "sensor.sensor_active_program": "activeProgram",
  "sensor.sensor_remaining_program_time": "remaining",
  "sensor.sensor_program_progress": "progress",
  "sensor.sensor_start_in": "startIn",
  "sensor.sensor_power_state": "powerState",
  "switch.switch_power_state": "power",
  "select.select_program": "cycle",
  "button.button_start_program": "startButton",
  "button.button_pause_program": "pauseButton",
  "button.button_resume_program": "resumeButton",
  "button.button_abort_program": "stopButton",
  "switch.switch_child_lock": "childLock",
  "number.number_start_in": "delayStart",
  "number.number_finish_in": "delayEnd",
  // Dishwasher
  "binary_sensor.binary_sensor_door_state": "door",
  "switch.switch_vario_speed_plus": "varioSpeed",
  "switch.switch_intensiv_zone": "intensiveZone",
  "switch.switch_hygiene_plus": "hygienePlus",
  "switch.switch_extra_dry_option": "extraDry",
  "switch.switch_brilliance_dry": "brillianceDry",
  "switch.switch_eco_dry": "ecoDry",
  "switch.switch_half_load": "halfLoad",
  "switch.switch_extra_rinse": "extraRinse",
  "switch.switch_silence_on_demand": "silence",
  "sensor.sensor_rinse_aid": "rinseAid",
  "sensor.sensor_salt": "salt",
  // Coffee machine
  "binary_sensor.binary_sensor_coffeemaker_door": "door",
  "select.select_bean_amount": "beanAmount",
  "select.select_coffee_strength": "coffeeStrength",
  "select.select_coffee_temperature": "coffeeTemperature",
  "select.select_hot_water_temperature": "waterTemperature",
  "number.number_fill_quantity": "fillQuantity",
  "select.select_beverage_size": "beverageSize",
  "select.select_coffee_milk_ratio": "milkRatio",
  "select.select_flow_rate": "flowRate",
  "select.select_coarsness": "coarseness",
  "select.select_aroma_select": "aroma",
  "select.select_bean_container": "beanContainer",
  "select.select_shot_count": "shotCount",
  "select.select_cups": "cups",
  "switch.switch_multiple_beverages": "multipleBeverages",
  "switch.switch_cup_warmer": "cupWarmer",
  "binary_sensor.binary_sensor_bean_container_empty": "beans",
  "sensor.sensor_water_tank": "waterTank",
  "sensor.sensor_drip_tray": "dripTray",
};

const ROLES = { smartthings: SMARTTHINGS_ROLES, localthings: LOCALTHINGS_ROLES, homeconnect_ws: HOMECONNECT_ROLES };

// Home Connect device models this card draws.
const HOMECONNECT_KINDS = { Dishwasher: "dishwasher", CoffeeMaker: "coffee" };

function roleOf(entry) {
  const roles = ROLES[entry.platform];
  if (!roles || !entry.translation_key) return undefined;
  const domain = entry.entity_id.split(".")[0];
  // LocalThings names the cycle select after the course table of the model,
  // e.g. washer_cycle_table_02 or dryer_cycle_table_03_dv8000ck.
  if (entry.platform === "localthings" && domain === "select" && /^(washer|dryer)_cycle/.test(entry.translation_key)) return "cycle";
  return roles[`${domain}.${entry.translation_key}`];
}

// LocalThings machine states, mapped to the SmartThings ones.
const MACHINE_STATES = { active: "run", idle: "stop" };

const PHASES = {
  washer: [
    { key: "wash", icon: "mdi:water", states: ["weight_sensing", "pre_wash", "wash", "ai_wash", "air_wash", "freeze_protection",
      "weightsensing", "laundrysensing", "predrain", "prewash", "airwashing", "steaming"] },
    { key: "rinse", icon: "mdi:water-sync", states: ["rinse", "ai_rinse"] },
    { key: "spin", icon: "mdi:rotate-right", states: ["spin", "ai_spin", "drying", "cooling", "wrinkle_prevent",
      "aidrying", "dryingwithdooropen", "sanitizing"] },
  ],
  dryer: [
    { key: "dry", icon: "mdi:heat-wave", states: ["weight_sensing", "drying", "ai_drying", "dehumidifying", "continuous_dehumidifying", "refreshing", "sanitizing", "internal_care",
      "weightsensing", "laundrysensing", "aidrying", "dryingwithdooropen", "airwashing", "steaming"] },
    { key: "cool", icon: "mdi:snowflake", states: ["cooling"] },
    { key: "wrinkle", icon: "mdi:tshirt-crew-outline", states: ["wrinkle_prevent"] },
  ],
  oven: [
    { key: "preheat", icon: "mdi:thermometer-chevron-up", states: ["preheat"] },
    { key: "cook", icon: "mdi:pot-steam", states: ["cooking"] },
  ],
  dishwasher: [
    { key: "preRinse", icon: "mdi:water-outline", states: ["prerinse"] },
    { key: "wash", icon: "mdi:water", states: ["mainwash"] },
    { key: "rinse", icon: "mdi:water-sync", states: ["finalrinse"] },
    { key: "dry", icon: "mdi:heat-wave", states: ["drying"] },
  ],
};

const COFFEE_PHASES = {
  grind: { key: "grind", icon: "mdi:grain", states: ["grinding", "startphase", "preliminary"] },
  milk: { key: "milk", icon: "mdi:cup", states: ["milkfroth", "warmmilk", "lattemacpause"] },
  brew: { key: "brew", icon: "mdi:coffee", states: ["brewingunitmovesup", "coffeebrewing", "brewingunitmovesdown", "coldbrew", "dripbrew"] },
  water: { key: "hotWater", icon: "mdi:kettle-steam", states: ["none", "hotwaterdispensing"] },
  clean: { key: "clean", icon: "mdi:spray-bottle", states: ["none", "startphase", "descalephase", "rinsephase", "cleanphase", "specialrinsing", "waterfilteractivation", "autodescalephase",
    "autocleanphase", "drainingdescalephase", "milkdescalephase", "cleaningmilksystem", "cleaningmode", "roundrobinflush", "frostprotection"] },
};
const MILK_DRINKS = /cappuccino|macchiato|latte|aulait|conleche|cortado|flatwhite|galao|garoto|brauner|verkeerd|verlaengerterbraun|melange|kaapi/;

// The steps depend on the drink: no milk in an espresso, no beans in hot water.
function phasesOf(kind, program = "") {
  if (kind !== "coffee") return PHASES[kind];
  const { grind, milk, brew, water, clean } = COFFEE_PHASES;
  if (program.includes("_cleaningmodes_")) return [clean];
  if (/_(milkfroth|warmmilk)$/.test(program)) return [milk];
  if (program.endsWith("_hotwater")) return [water];
  return MILK_DRINKS.test(program) ? [grind, milk, brew] : [grind, brew];
}

const I18N = {
  it: {
    washer: "Lavatrice", dryer: "Asciugatrice",
    wash: "Lavaggio", rinse: "Risciacquo", spin: "Centrifuga",
    dry: "Asciugatura", cool: "Raffreddamento", wrinkle: "Antipiega",
    running: "In funzione", paused: "In pausa", ready: "Pronta", finished: "Completato",
    delayed: "Partenza programmata", unavailable: "Non disponibile",
    start: "Avvia", resume: "Riprendi", pause: "Pausa", stop: "Stop",
    ends_at: "Termina alle", left: "rimanenti",
    remote_off: "Controllo remoto disattivato. Attivalo sull'apparecchio per comandarlo.",
    remote_off_stop: "Controllo remoto disattivato: puoi solo fermare il ciclo. Attivalo sull'apparecchio per gli altri comandi.",
    child_lock: "Blocco bambini attivo",
    program: "Programma", options: "Opzioni", supplies: "Detersivi",
    locked_running: "Non modificabile durante il ciclo",
    temperature: "Temperatura", spinLevel: "Centrifuga", rinseCount: "Risciacqui",
    dryLevel: "Grado asciugatura", dryingTime: "Durata",
    delayEnd: "Fine programmata", off: "Off", in: "tra",
    bubbleSoak: "Bubble Soak", wrinklePrevent: "Antipiega", autoCycleLink: "Auto Cycle Link",
    detergent: "Detersivo", softener: "Ammorbidente",
    detergentAmount: "Dose detersivo", softenerAmount: "Dose ammorbidente",
    device: "Impostazioni dispositivo", close: "Chiudi",
    oven: "Forno", preheat: "Preriscaldamento", cook: "Cottura", mode: "Modalità di cottura",
    setpoint: "Temperatura", cookTime: "Durata cottura", no_timer: "Senza timer", fastPreheat: "Preriscaldamento rapido",
    naturalSteam: "Vapore naturale", lamp: "Luce", sound: "Suono", door_open: "Porta aperta",
    pick_mode: "Scegli una modalità di cottura per avviare il forno.", upper: "Alto", lower: "Basso", soilLevel: "Grado di sporco", preWash: "Prelavaggio", intensive: "Intensivo",
    delayStart: "Partenza ritardata",
    dishwasher: "Lavastoviglie", coffee: "Macchina da caffè", preRinse: "Prelavaggio", grind: "Macinatura", milk: "Latte",
    brew: "Erogazione", hotWater: "Acqua calda", clean: "Pulizia", switched_off: "Spento", turn_on: "Accendi", power: "Alimentazione",
    action_required: "Azione richiesta", error: "Errore", stopping: "Interruzione", starts_at: "Inizia alle", beverage: "Bevanda",
    start_blocked: "Avvio remoto non disponibile. Verifica che sia consentito sull'apparecchio.", varioSpeed: "VarioSpeed Plus",
    intensiveZone: "Zona intensiva", hygienePlus: "Igiene Plus", extraDry: "Extra asciutto", brillianceDry: "Asciugatura brillante",
    ecoDry: "Asciugatura eco", halfLoad: "Mezzo carico", extraRinse: "Risciacquo extra", silence: "Silenzio on demand",
    rinseAid: "Brillantante", salt: "Sale", beanAmount: "Intensità", coffeeStrength: "Intensità", coffeeTemperature: "Temperatura",
    waterTemperature: "Temperatura acqua", fillQuantity: "Quantità", beverageSize: "Dimensione", milkRatio: "Quota di latte",
    flowRate: "Flusso", coarseness: "Macinatura", aroma: "Aroma", beanContainer: "Contenitore chicchi", shotCount: "Shot", cups: "Tazze",
    multipleBeverages: "Più bevande", cupWarmer: "Scaldatazze", beans: "Chicchi", waterTank: "Serbatoio acqua", dripTray: "Raccogligocce",
    empty: "vuoto", supplies_coffee: "Livelli",
  },
  en: {
    washer: "Washer", dryer: "Dryer",
    wash: "Wash", rinse: "Rinse", spin: "Spin",
    dry: "Drying", cool: "Cooling", wrinkle: "Wrinkle prevent",
    running: "Running", paused: "Paused", ready: "Ready", finished: "Finished",
    delayed: "Delayed start", unavailable: "Unavailable",
    start: "Start", resume: "Resume", pause: "Pause", stop: "Stop",
    ends_at: "Ends at", left: "left",
    remote_off: "Remote control is off. Enable it on the appliance to control it.",
    remote_off_stop: "Remote control is off: you can only stop the cycle. Enable it on the appliance for the other controls.",
    child_lock: "Child lock on",
    program: "Program", options: "Options", supplies: "Supplies",
    locked_running: "Locked while a cycle runs",
    temperature: "Temperature", spinLevel: "Spin", rinseCount: "Rinses",
    dryLevel: "Dry level", dryingTime: "Drying time",
    delayEnd: "Delay end", off: "Off", in: "in",
    bubbleSoak: "Bubble Soak", wrinklePrevent: "Wrinkle prevent", autoCycleLink: "Auto Cycle Link",
    detergent: "Detergent", softener: "Softener",
    detergentAmount: "Detergent amount", softenerAmount: "Softener amount",
    device: "Device settings", close: "Close",
    oven: "Oven", preheat: "Preheating", cook: "Cooking", mode: "Cooking mode",
    setpoint: "Temperature", cookTime: "Cook time", no_timer: "No timer", fastPreheat: "Fast preheat",
    naturalSteam: "Natural steam", lamp: "Lamp", sound: "Sound", door_open: "Door open",
    pick_mode: "Pick a cooking mode to start the oven.", upper: "Upper", lower: "Lower", soilLevel: "Soil level", preWash: "Pre-wash", intensive: "Intensive",
    delayStart: "Delay start",
    dishwasher: "Dishwasher", coffee: "Coffee machine", preRinse: "Pre-rinse", grind: "Grinding", milk: "Milk", brew: "Brewing",
    hotWater: "Hot water", clean: "Cleaning", switched_off: "Off", turn_on: "Turn on", power: "Power", action_required: "Action required",
    error: "Error", stopping: "Stopping", starts_at: "Starts at", beverage: "Drink",
    start_blocked: "Remote start is not available. Check that the appliance allows it.", varioSpeed: "VarioSpeed Plus",
    intensiveZone: "Intensive zone", hygienePlus: "Hygiene Plus", extraDry: "Extra dry", brillianceDry: "Brilliance dry",
    ecoDry: "Eco dry", halfLoad: "Half load", extraRinse: "Extra rinse", silence: "Silence on demand", rinseAid: "Rinse aid", salt: "Salt",
    beanAmount: "Strength", coffeeStrength: "Strength", coffeeTemperature: "Temperature", waterTemperature: "Water temperature",
    fillQuantity: "Quantity", beverageSize: "Size", milkRatio: "Milk ratio", flowRate: "Flow rate", coarseness: "Grind", aroma: "Aroma",
    beanContainer: "Bean container", shotCount: "Shots", cups: "Cups", multipleBeverages: "Multiple drinks", cupWarmer: "Cup warmer",
    beans: "Beans", waterTank: "Water tank", dripTray: "Drip tray", empty: "empty", supplies_coffee: "Levels",
  },
  fr: {
    washer: "Lave-linge", dryer: "Sèche-linge",
    wash: "Lavage", rinse: "Rinçage", spin: "Essorage",
    dry: "Séchage", cool: "Refroidissement", wrinkle: "Anti-froissage",
    running: "En cours", paused: "En pause", ready: "Prêt", finished: "Terminé",
    delayed: "Départ différé", unavailable: "Indisponible",
    start: "Démarrer", resume: "Reprendre", pause: "Pause", stop: "Arrêter",
    ends_at: "Fin à", left: "restantes",
    remote_off: "La commande à distance est désactivée. Activez-la sur l’appareil pour le contrôler.",
    remote_off_stop: "La commande à distance est désactivée : seul l’arrêt est possible. Activez-la sur l’appareil pour les autres commandes.",
    child_lock: "Verrouillage enfant activé",
    program: "Programme", options: "Options", supplies: "Produits",
    locked_running: "Modification impossible pendant un cycle",
    temperature: "Température", spinLevel: "Essorage", rinseCount: "Rinçages",
    dryLevel: "Niveau de séchage", dryingTime: "Durée de séchage",
    delayEnd: "Fin différée", off: "Désactivé", in: "dans",
    bubbleSoak: "Trempage intensif", wrinklePrevent: "Anti-froissage", autoCycleLink: "Liaison automatique des cycles",
    detergent: "Lessive", softener: "Adoucissant",
    detergentAmount: "Dose de lessive", softenerAmount: "Dose d’adoucissant",
    device: "Paramètres de l’appareil", close: "Fermer",
    oven: "Four", preheat: "Préchauffage", cook: "Cuisson", mode: "Mode de cuisson",
    setpoint: "Température", cookTime: "Temps de cuisson", no_timer: "Sans minuterie", fastPreheat: "Préchauffage rapide",
    naturalSteam: "Vapeur naturelle", lamp: "Lampe", sound: "Son", door_open: "Porte ouverte",
    pick_mode: "Choisissez un mode de cuisson pour lancer le four.", upper: "Haut", lower: "Bas", soilLevel: "Degré de salissure", preWash: "Prélavage", intensive: "Intensif",
    delayStart: "Départ différé",
    dishwasher: "Lave-vaisselle", coffee: "Machine à café", preRinse: "Prérinçage", grind: "Broyage", milk: "Lait", brew: "Percolation",
    hotWater: "Eau chaude", clean: "Nettoyage", switched_off: "Éteint", turn_on: "Allumer", power: "Alimentation",
    action_required: "Action requise", error: "Erreur", stopping: "Annulation", starts_at: "Démarre à", beverage: "Boisson",
    start_blocked: "Démarrage à distance indisponible. Vérifiez qu’il est autorisé sur l’appareil.", varioSpeed: "VarioSpeed Plus",
    intensiveZone: "Zone intensive", hygienePlus: "Hygiène Plus", extraDry: "Extra séchage", brillianceDry: "Séchage brillance",
    ecoDry: "Séchage éco", halfLoad: "Demi-charge", extraRinse: "Rinçage supplémentaire", silence: "Silence à la demande",
    rinseAid: "Liquide de rinçage", salt: "Sel", beanAmount: "Intensité", coffeeStrength: "Intensité", coffeeTemperature: "Température",
    waterTemperature: "Température de l’eau", fillQuantity: "Quantité", beverageSize: "Taille", milkRatio: "Part de lait",
    flowRate: "Débit", coarseness: "Mouture", aroma: "Arôme", beanContainer: "Bac à grains", shotCount: "Doses", cups: "Tasses",
    multipleBeverages: "Boissons multiples", cupWarmer: "Chauffe-tasses", beans: "Grains", waterTank: "Réservoir d’eau",
    dripTray: "Bac collecteur", empty: "vide", supplies_coffee: "Niveaux",
  },
};

// Oven modes LocalThings has no translation for: Home Assistant shows them raw.
// With two cavities they start with "Upper " or "Lower ", which the tab says already.
const OVEN_MODES = {
  "Convection": { it: "Ventilato", en: "Convection", fr: "Chaleur tournante" },
  "Top Convection": { it: "Calore superiore + ventola", en: "Top heat + convection", fr: "Voûte + chaleur tournante" },
  "Convection Roast": { it: "Arrosto ventilato", en: "Convection roast", fr: "Rôtissage à chaleur tournante" },
  "Convection Bake": { it: "Cottura ventilata", en: "Convection bake", fr: "Cuisson à chaleur tournante" },
  "Bake": { it: "Statico", en: "Bake", fr: "Cuisson traditionnelle" },
  "Broil": { it: "Grill", en: "Broil", fr: "Gril" },
  "Keep Warm": { it: "Mantenimento in caldo", en: "Keep warm", fr: "Maintien au chaud" },
  "Autocook": { it: "Cottura automatica", en: "Auto cook", fr: "Cuisson automatique" },
  "Conventional": { it: "Statico", en: "Conventional", fr: "Convection naturelle" },
  "Top Heat Pluse Convection": { it: "Calore superiore + ventola", en: "Top heat + convection", fr: "Voûte + chaleur tournante" },
  "Bottom Heat Pluse Convection": { it: "Calore inferiore + ventola", en: "Bottom heat + convection", fr: "Sole + chaleur tournante" },
  "Bottom": { it: "Calore inferiore", en: "Bottom heat", fr: "Sole" },
  "Large Grill": { it: "Grill grande", en: "Large grill", fr: "Grand gril" },
  "Small Grill": { it: "Grill piccolo", en: "Small grill", fr: "Petit gril" },
  "Fan Grill": { it: "Grill ventilato", en: "Fan grill", fr: "Gril ventilé" },
  "Eco Convection": { it: "Ventilato eco", en: "Eco convection", fr: "Chaleur tournante éco" },
  "Defrost": { it: "Scongelamento", en: "Defrost", fr: "Décongélation" },
  "Steam Clean": { it: "Pulizia a vapore", en: "Steam clean", fr: "Nettoyage vapeur" },
  "Air Sousvide": { it: "Air Sous Vide", en: "Air Sous Vide", fr: "Air Sous Vide" },
  "Clean Air Pyro": { it: "Pirolisi", en: "Pyrolytic clean", fr: "Pyrolyse" },
};

const OPTION_TILES = {
  washer: [
    { role: "temperature", icon: "mdi:thermometer-water", label: "temperature" },
    { role: "spin", icon: "mdi:rotate-right", label: "spinLevel" },
    { role: "rinse", icon: "mdi:water-sync", label: "rinseCount" },
    { role: "soilLevel", icon: "mdi:liquid-spot", label: "soilLevel" },
    { role: "dryLevel", icon: "mdi:water-percent", label: "dryLevel" },
    { role: "delayEnd", icon: "mdi:timer-sand", label: "delayEnd" },
    { role: "delayStart", icon: "mdi:timer-sand", label: "delayStart" },
    { role: "bubbleSoak", icon: "mdi:chart-bubble", label: "bubbleSoak" },
    { role: "preWash", icon: "mdi:washing-machine", label: "preWash" },
    { role: "intensive", icon: "mdi:arm-flex", label: "intensive" },
    { role: "detergentAmount", icon: "mdi:cup-water", label: "detergentAmount" },
    { role: "softenerAmount", icon: "mdi:flower", label: "softenerAmount" },
  ],
  dryer: [
    { role: "dryLevel", icon: "mdi:water-percent", label: "dryLevel" },
    { role: "dryingTime", icon: "mdi:timer-outline", label: "dryingTime" },
    { role: "delayEnd", icon: "mdi:timer-sand", label: "delayEnd" },
    { role: "delayStart", icon: "mdi:timer-sand", label: "delayStart" },
    { role: "wrinklePrevent", icon: "mdi:tshirt-crew-outline", label: "wrinklePrevent" },
    { role: "autoCycleLink", icon: "mdi:link-variant", label: "autoCycleLink" },
  ],
  oven: [
    { role: "setpoint", icon: "mdi:thermometer", label: "setpoint" },
    { role: "cookTime", icon: "mdi:timer-outline", label: "cookTime" },
    { role: "fastPreheat", icon: "mdi:fire", label: "fastPreheat" },
    { role: "naturalSteam", icon: "mdi:kettle-steam", label: "naturalSteam" },
    { role: "lamp", icon: "mdi:lightbulb-outline", label: "lamp" },
    { role: "sound", icon: "mdi:volume-high", label: "sound" },
  ],
  dishwasher: [
    { role: "varioSpeed", icon: "mdi:fast-forward", label: "varioSpeed" },
    { role: "intensiveZone", icon: "mdi:arm-flex", label: "intensiveZone" },
    { role: "hygienePlus", icon: "mdi:shield-check-outline", label: "hygienePlus" },
    { role: "extraDry", icon: "mdi:heat-wave", label: "extraDry" },
    { role: "brillianceDry", icon: "mdi:glass-wine", label: "brillianceDry" },
    { role: "ecoDry", icon: "mdi:leaf", label: "ecoDry" },
    { role: "halfLoad", icon: "mdi:circle-half-full", label: "halfLoad" },
    { role: "extraRinse", icon: "mdi:water-sync", label: "extraRinse" },
    { role: "silence", icon: "mdi:volume-off", label: "silence" },
    { role: "delayStart", icon: "mdi:timer-sand", label: "delayStart" },
    { role: "delayEnd", icon: "mdi:timer-sand", label: "delayEnd" },
    { role: "power", icon: "mdi:power", label: "power" },
  ],
  coffee: [
    { role: "beanAmount", icon: "mdi:grain", label: "beanAmount" },
    { role: "coffeeStrength", icon: "mdi:grain", label: "coffeeStrength" },
    { role: "fillQuantity", icon: "mdi:cup-water", label: "fillQuantity" },
    { role: "beverageSize", icon: "mdi:cup", label: "beverageSize" },
    { role: "coffeeTemperature", icon: "mdi:thermometer", label: "coffeeTemperature" },
    { role: "waterTemperature", icon: "mdi:thermometer-water", label: "waterTemperature" },
    { role: "milkRatio", icon: "mdi:water-percent", label: "milkRatio" },
    { role: "flowRate", icon: "mdi:speedometer", label: "flowRate" },
    { role: "coarseness", icon: "mdi:dots-grid", label: "coarseness" },
    { role: "aroma", icon: "mdi:scent", label: "aroma" },
    { role: "beanContainer", icon: "mdi:tray-full", label: "beanContainer" },
    { role: "shotCount", icon: "mdi:coffee", label: "shotCount" },
    { role: "cups", icon: "mdi:coffee", label: "cups" },
    { role: "multipleBeverages", icon: "mdi:numeric-2-box-multiple-outline", label: "multipleBeverages" },
    { role: "cupWarmer", icon: "mdi:heat-wave", label: "cupWarmer" },
    { role: "power", icon: "mdi:power", label: "power" },
  ],
};

const SUPPLIES = [
  { role: "detergent", icon: "mdi:cup-water" },
  { role: "softener", icon: "mdi:flower" },
  { role: "rinseAid", icon: "mdi:water-opacity" },
  { role: "salt", icon: "mdi:shaker-outline" },
  { role: "beans", icon: "mdi:grain" },
  { role: "waterTank", icon: "mdi:water" },
  { role: "dripTray", icon: "mdi:tray" },
];
// A binary sensor is on when there is a problem.
const isLow = (role, state) => (role === "dripTray" ? state !== "ok" : ["empty", "nearly_empty", "not_inserted", "less", "on"].includes(state));

function suppliesOf(hass, a) {
  return SUPPLIES.filter(({ role }) => isKnown(a.ents[role])).map(({ role, icon }) => {
    const s = a.ents[role];
    let label = hass.formatEntityState ? hass.formatEntityState(s) : s.state;
    if (role === "beans") label = s.state === "on" ? a.t("empty") : "OK";
    return { icon, warn: isLow(role, s.state), text: `${a.t(role)}: ${label}` };
  });
}

// Can change while a cycle runs, unlike the cycle options.
const LIVE_ROLES = ["detergentAmount", "softenerAmount", "setpoint", "cookTime", "lamp", "sound", "silence"];
// Shown as a duration and stepped in minutes, whatever the unit of the entity.
const DURATION_STEPS = { delayEnd: 60, delayStart: 60, cookTime: 5 };
const COOK_TIME_PRESETS = [10, 20, 30, 45, 60, 90];
const SETPOINT_PRESETS = { "°C": [100, 150, 180, 200, 220, 250], "°F": [200, 300, 350, 400, 425, 450] };

const ICON = { washer: "mdi:washing-machine", dryer: "mdi:tumble-dryer", oven: "mdi:stove", dishwasher: "mdi:dishwasher", coffee: "mdi:coffee-maker" };

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function languageOf(hass) {
  const locale = (hass.locale?.language || hass.language || "en").toLowerCase();
  return locale.startsWith("it") ? "it" : locale.startsWith("fr") ? "fr" : "en";
}

function resolveDevice(hass, config) {
  if (config.device_id) return config.device_id;
  return hass.entities?.[config.entity]?.device_id;
}

const isKnown = (stateObj) => !!stateObj && !["unknown", "unavailable"].includes(stateObj.state);

function collectEntities(hass, deviceId) {
  const ents = {};
  if (!deviceId) return ents;
  for (const entry of Object.values(hass.entities || {})) {
    if (entry.device_id !== deviceId) continue;
    const role = roleOf(entry);
    const stateObj = hass.states[entry.entity_id];
    if (role && stateObj && !ents[role]) ents[role] = stateObj;
  }
  return ents;
}

function detectKind(hass, ents, device) {
  if (isOven(ents)) return "oven";
  if (hass.entities[ents.machineState?.entity_id]?.platform === "homeconnect_ws") return HOMECONNECT_KINDS[device?.model] || "dishwasher";
  const keys = Object.values(ents).map((s) => hass.entities[s.entity_id].translation_key);
  return keys.some((k) => k.startsWith("dryer_")) ? "dryer" : "washer";
}

const parentOf = (hass, id) => hass.devices?.[id]?.via_device_id;
const isOven = (ents) => !!(ents.ovenState || ents.setpoint);

// What the card shows: one appliance, or an oven with one or two cavities.
// LocalThings makes a device of each cavity, the lower one linked to the main.
function readAppliances(hass, config) {
  let mainId = resolveDevice(hass, config);
  const own = collectEntities(hass, mainId);
  if (!isOven(own)) return [readAppliance(hass, config, mainId, own)];

  const parentId = parentOf(hass, mainId);
  if (parentId && isOven(collectEntities(hass, parentId))) mainId = parentId;
  const mainEnts = collectEntities(hass, mainId);
  const main = readAppliance(hass, config, mainId, mainEnts);
  main.name = main.name.replace(/ Main oven$/, "");

  const others = Object.keys(hass.devices || {})
    .filter((id) => id !== mainId && parentOf(hass, id) === mainId)
    .map((id) => [id, collectEntities(hass, id)])
    .filter(([, ents]) => isOven(ents))
    .map(([id, ents]) => {
      // Only the main device has these, but they concern the whole oven.
      for (const role of ["remote", "childLock", "door", "lamp", "sound"]) ents[role] ??= mainEnts[role];
      return readAppliance(hass, config, id, ents);
    });
  // Without its divider the oven is a single cavity, driven by the main device,
  // though the lower one keeps offering modes. Never hide a cavity that cooks.
  const usable = others.filter((c) => c.active || (isKnown(c.ents.divider) ? c.ents.divider.state === "on" : c.available));
  const cavities = [main, ...usable];
  if (cavities.length > 1)
    cavities.forEach((c, i) => {
      c.cavity = cavities.length > 2 ? String(i + 1) : c.t(i ? "lower" : "upper");
      c.name = main.name;
    });
  return cavities;
}

// The cavity to show first: the one that cooks and ends first, then the one
// that just finished, then any that answers.
function leadingCavity(cavities) {
  const byEnd = (x, y) => (x.remainingMin ?? Infinity) - (y.remainingMin ?? Infinity) || 0;
  return (
    cavities.filter((c) => c.active).sort(byEnd)[0] ||
    cavities.find((c) => c.finished) ||
    cavities.find((c) => c.available) ||
    cavities[0]
  );
}

// Snapshot of a device: role -> state object, plus derived status.
function readAppliance(hass, config, deviceId, ents) {
  const device = deviceId ? hass.devices?.[deviceId] : undefined;
  const kind = detectKind(hass, ents, device);
  const lang = languageOf(hass);
  const t = (k) => I18N[lang][k] ?? I18N.en[k] ?? k;

  const machine = MACHINE_STATES[ents.machineState?.state] ?? ents.machineState?.state;
  const job = (kind === "oven" ? ents.ovenState : ents.jobState)?.state;
  const buttons = !!(ents.startButton || ents.stopButton);
  const homeConnect = kind === "dishwasher" || kind === "coffee";
  const jobDone = job === "finish" || job === "finished" || (homeConnect && machine === "finished");
  // The selected program is unavailable while one runs, and the other way round.
  const program = [ents.activeProgram, ents.cycle].find(isKnown) || ents.cycle;
  const available = machine !== undefined && machine !== "unavailable";
  const running =
    // LocalThings appliances can keep "active" for a while after the end.
    (machine === "run" && !(buttons && jobDone)) ||
    // An oven started without a timer cooks while its machine state is idle.
    (kind === "oven" && machine === "stop" && ["preheat", "cooking"].includes(job)) ||
    (homeConnect && (["delayedstart", "aborting"].includes(machine) || (machine === "actionrequired" && isKnown(ents.activeProgram))));
  const paused = machine === "pause";
  const active = running || paused;
  const delayed = job === "delay_wash" || job === "delaywash" || machine === "delayedstart";
  const phases = phasesOf(kind, program?.state);
  const phaseIndex = active ? phases.findIndex((p) => p.states.includes(job)) : -1;
  const finished = !active && jobDone;
  // A dishwasher that is off still reports "ready".
  const off = !active && ["off", "standby", "mainsoff"].includes(ents.powerState?.state);

  let remainingMin = null;
  let endsAt = null;
  const completion = ents.completion?.state;
  if (active && completion && !["unknown", "unavailable"].includes(completion)) {
    endsAt = new Date(completion);
    remainingMin = Math.max(0, Math.round((endsAt - Date.now()) / 60000));
  } else if (machine === "delayedstart") {
    // Remaining time is the length of the program here, not the time left.
    if (isKnown(ents.startIn)) remainingMin = toMinutes(ents.startIn);
  } else if (active && isKnown(ents.remaining)) {
    remainingMin = toMinutes(ents.remaining);
    if (homeConnect) endsAt = new Date(Date.now() + remainingMin * 60000);
  }
  const startsAt = machine === "delayedstart" && remainingMin != null ? new Date(Date.now() + remainingMin * 60000) : null;
  // A coffee machine reports a percentage instead of a time.
  const progress = active && !delayed && remainingMin == null && isKnown(ents.progress) ? `${Math.round(Number(ents.progress.state))} %` : "";

  let temperature = "";
  if (kind === "oven" && active) {
    const target = isKnown(ents.setpoint) ? formatTemperature(ents.setpoint) : "";
    // The oven reports 0 for a moment when it has no measurement.
    const current = isKnown(ents.currentTemp) && Number(ents.currentTemp.state) > 0 ? formatTemperature(ents.currentTemp) : "";
    temperature = current && target && current !== target ? `${current} → ${target}` : current || target;
  }

  let status;
  if (!available) status = t("unavailable");
  else if (machine === "actionrequired") status = t("action_required");
  else if (machine === "error") status = t("error");
  else if (machine === "aborting") status = t("stopping");
  else if (delayed) status = t("delayed");
  else if (paused) status = t("paused");
  else if (running) status = phaseIndex >= 0 ? t(phases[phaseIndex].key) : t("running");
  else if (off) status = t("switched_off");
  else if (finished) status = t("finished");
  else status = t("ready");

  return {
    deviceId, device, ents, kind, lang, t, machine, job, available, running, paused, active,
    delayed, phases, phaseIndex, finished, remainingMin, endsAt, startsAt, status, buttons, temperature,
    homeConnect, program, progress, off,
    // An oven has to be told what to cook before it can start.
    needsMode: kind === "oven" && !active && !(isKnown(ents.cycle) && ents.cycle.state !== "no_operation"),
    remoteOn: ents.remote && !config.ignore_remote_control ? ents.remote.state === "on" : true,
    // A binary sensor of class "lock" is on when unlocked.
    childLocked: ents.childLock?.state === (ents.childLock?.attributes.device_class === "lock" ? "off" : "on"),
    name: device?.name_by_user || device?.name || t(kind),
  };
}

// Service call for an operation (run, pause, stop), or null when the appliance
// cannot do it now. SmartThings has one select, LocalThings one button each.
function operation(a, option) {
  if (!a.available) return null;
  if (!a.buttons) {
    if (!a.ents.operating || !a.remoteOn) return null;
    return ["select", "select_option", { entity_id: a.ents.operating.entity_id, option }];
  }
  if (option === "power") return a.ents.power && a.ents.power.state !== "unavailable" ? ["switch", "turn_on", { entity_id: a.ents.power.entity_id }] : null;
  const button = { run: a.homeConnect && a.paused ? a.ents.resumeButton : a.ents.startButton, pause: a.ents.pauseButton, stop: a.ents.stopButton }[option];
  if (!button || button.state === "unavailable") return null;
  // LocalThings stops an oven, washer or dryer without remote control.
  if (option !== "stop" && !a.remoteOn) return null;
  // The oven button starts a new cook, it does not resume one.
  if (option === "run" && a.kind === "oven" && (a.active || a.needsMode)) return null;
  return ["button", "press", { entity_id: button.entity_id }];
}

function formatTemperature(stateObj) {
  return `${Math.round(Number(stateObj.state))} ${stateObj.attributes.unit_of_measurement || "°C"}`;
}

const minutesPerUnit = (stateObj) => ({ d: 1440, h: 60, s: 1 / 60 })[stateObj.attributes.unit_of_measurement] ?? 1;
const toMinutes = (stateObj) => Math.round((Number(stateObj.state) || 0) * minutesPerUnit(stateObj));

function formatDuration(min) {
  if (min == null) return "";
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h} h ${String(m).padStart(2, "0")} min` : `${m} min`;
}

function formatClock(hass, date) {
  return date.toLocaleTimeString(hass.locale?.language || undefined, { hour: "2-digit", minute: "2-digit" });
}

function optionLabel(hass, role, stateObj, option) {
  let label = hass.formatEntityState ? hass.formatEntityState(stateObj, option) : option;
  if (label === option && /^\d+$/.test(option)) {
    if (role === "temperature") label = `${option} °C`;
    else if (role === "spin") label = `${option} rpm`;
    else if (role === "dryingTime") label = option === "0" ? "Auto" : `${option} min`;
  }
  const mode = role === "cycle" && label === option && OVEN_MODES[option.replace(/^(Upper|Lower) /, "")];
  if (mode) label = mode[languageOf(hass)];
  // A Home Connect program without a translation, e.g. dishcare_dishwasher_program_glass40.
  if (label === option && option.includes("_program_")) {
    const short = option.replace(/^.*_program_((beverage|coffeeworld|cleaningmodes)_)?/, "");
    label = short.charAt(0).toUpperCase() + short.slice(1);
  }
  return label;
}

const SHARED_CSS = `
  :host { --accent: var(--primary-color); }
  ha-icon { --mdc-icon-size: 24px; display: inline-flex; }
  button { font: inherit; color: inherit; border: none; background: none; cursor: pointer; padding: 0; }
  button:disabled { cursor: default; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { 50% { opacity: .45; } }
`;

class SmartThingsLaundryCard extends HTMLElement {
  static getConfigForm() {
    return {
      schema: [
        { name: "device_id", required: true, selector: { device: { filter: [{ integration: "smartthings" }, { integration: "localthings" },
          ...Object.keys(HOMECONNECT_KINDS).map((model) => ({ integration: "homeconnect_ws", model }))] } } },
        { name: "name", selector: { text: {} } },
        { name: "ignore_remote_control", selector: { boolean: {} } },
      ],
    };
  }

  static getStubConfig(hass) {
    // The cycle or mode select tells these apart from other appliances.
    const entry = Object.values(hass.entities || {}).find(
      (e) => roleOf(e) === "cycle" && (e.platform !== "homeconnect_ws" || HOMECONNECT_KINDS[hass.devices?.[e.device_id]?.model]),
    );
    return { device_id: entry?.device_id || "" };
  }

  setConfig(config) {
    if (!config.device_id && !config.entity) throw new Error("Set device_id or entity");
    this._config = config;
    this._sig = null;
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._dialog?.update(hass);
    this._render();
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: 6, rows: 1, min_columns: 4, min_rows: 1 };
  }

  connectedCallback() {
    this._tick = setInterval(() => {
      this._sig = null;
      if (this._hass) this._render();
    }, 30000);
  }

  disconnectedCallback() {
    clearInterval(this._tick);
  }

  _render() {
    if (!this._config) return;
    const cavities = readAppliances(this._hass, this._config);
    const a = leadingCavity(cavities);
    const active = cavities.filter((c) => c.active);
    // Two cavities cooking: one short text each, and no shared button.
    const secondary =
      active.length > 1
        ? active.map((c) => `${c.cavity} ${c.remainingMin != null ? formatDuration(c.remainingMin) : c.status}`).join(" · ")
        : [(a.active || a.finished) && a.cavity, a.status, a.active && (a.progress || formatDuration(a.remainingMin)), a.temperature].filter(Boolean).join(" · ");
    const toggle = active.length === 1 ? operation(a, a.running ? "pause" : "run") : null;
    const running = active.some((c) => c.running);
    // One group of phase segments per cooking cavity.
    const bars = active
      .map((c) => `<div class="bar">${c.phases.map((_, i) => `<span class="seg ${i < c.phaseIndex ? "done" : i === c.phaseIndex ? "now" : ""}"></span>`).join("")}</div>`)
      .join("");
    const sig = JSON.stringify([a.name, a.kind, secondary, active.length, running, a.running, toggle, bars, this._config.name]);
    if (sig === this._sig) return;
    this._sig = sig;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
    }
    const name = this._config.name || a.name;
    this.shadowRoot.innerHTML = `
      <style>
        ${SHARED_CSS}
        ha-card { height: 100%; box-sizing: border-box; cursor: pointer; overflow: hidden; }
        .row { display: flex; align-items: center; gap: 10px; padding: 10px; height: 100%; box-sizing: border-box; }
        .icon { position: relative; flex: none; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
          color: var(--state-icon-color, var(--secondary-text-color));
          background: color-mix(in srgb, var(--secondary-text-color) 15%, transparent); }
        .icon.on { color: var(--accent); background: color-mix(in srgb, var(--accent) 20%, transparent); }
        .icon.on.running ha-icon { animation: pulse 2s ease-in-out infinite; }
        .info { flex: 1; min-width: 0; }
        .name { font-weight: 500; font-size: 14px; line-height: 20px; color: var(--primary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .state { font-size: 12px; line-height: 16px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .bars { display: ${active.length ? "flex" : "none"}; gap: 10px; margin-top: 4px; }
        .bar { flex: 1; display: flex; gap: 3px; }
        .seg { flex: 1; height: 3px; border-radius: 2px; background: color-mix(in srgb, var(--secondary-text-color) 25%, transparent); }
        .seg.done { background: var(--accent); }
        .seg.now { background: var(--accent); animation: pulse 1.6s ease-in-out infinite; }
        .action { flex: none; width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center;
          background: color-mix(in srgb, var(--accent) 20%, transparent); color: var(--accent); }
      </style>
      <ha-card>
        <div class="row">
          <div class="icon ${active.length ? "on" : ""} ${running ? "running" : ""}"><ha-icon icon="${ICON[a.kind]}"></ha-icon></div>
          <div class="info">
            <div class="name">${esc(name)}</div>
            <div class="state">${esc(secondary)}</div>
            <div class="bars">${bars}</div>
          </div>
          ${toggle ? `<button class="action" data-action="toggle" title="${esc(a.running ? a.t("pause") : a.t("resume"))}"><ha-icon icon="${a.running ? "mdi:pause" : "mdi:play"}"></ha-icon></button>` : ""}
        </div>
      </ha-card>`;
  }

  _onClick(ev) {
    const action = ev.target.closest("[data-action]")?.dataset.action;
    if (action === "toggle") {
      ev.stopPropagation();
      const a = leadingCavity(readAppliances(this._hass, this._config));
      const call = operation(a, a.running ? "pause" : "run");
      if (call) this._hass.callService(...call);
      return;
    }
    this._openDialog();
  }

  _openDialog() {
    if (!this._dialog) {
      this._dialog = document.createElement("smartthings-laundry-dialog");
      this._dialog.addEventListener("closed", () => {
        this._dialog.remove();
        this._dialog = null;
      });
    }
    this._dialog.config = this._config;
    document.body.appendChild(this._dialog);
    this._dialog.update(this._hass);
  }
}

class SmartThingsLaundryDialog extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._open = null;
    this._busy = null;
    this._error = null;
    this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
    this._onKey = (ev) => ev.key === "Escape" && this.close();
    this._onPop = () => this._dismiss();
  }

  connectedCallback() {
    document.addEventListener("keydown", this._onKey);
    // A history entry lets the back gesture close the dialog, as HA more-info does.
    history.pushState({ ...history.state, smartthingsLaundryDialog: true }, "");
    window.addEventListener("popstate", this._onPop);
    this._tick = setInterval(() => this._render(true), 30000);
  }

  disconnectedCallback() {
    document.removeEventListener("keydown", this._onKey);
    window.removeEventListener("popstate", this._onPop);
    clearInterval(this._tick);
  }

  update(hass) {
    this._hass = hass;
    this._render();
  }

  close() {
    if (history.state?.smartthingsLaundryDialog) history.back();
    else this._dismiss();
  }

  _dismiss() {
    this.dispatchEvent(new CustomEvent("closed"));
  }

  _render(force = false) {
    if (!this._hass || !this.config) return;
    const cavities = readAppliances(this._hass, this.config);
    const a = this._current(cavities);
    const sig = JSON.stringify([
      a.deviceId, cavities.map((c) => [c.cavity, c.remainingMin]),
      cavities.flatMap((c) => Object.values(c.ents)).map((s) => [
        s.entity_id, s.state, s.attributes.options, s.attributes.min, s.attributes.max, s.attributes.course_supported,
      ]),
      this._open, this._busy, this._error,
    ]);
    if (!force && sig === this._sig) return;
    this._sig = sig;
    // The shell is built once: recreating it would replay the open animation.
    if (!this._shell) {
      this.shadowRoot.innerHTML = `<style>${SHARED_CSS}${DIALOG_CSS}</style>
        <div class="scrim" data-action="close"></div>
        <div class="dialog" role="dialog" aria-modal="true"></div>`;
      this._shell = this.shadowRoot.querySelector(".dialog");
    }
    const name = this.config.name || a.name;
    this._shell.setAttribute("aria-label", name);
    const scroll = this.shadowRoot.querySelector(".content")?.scrollTop ?? 0;
    this._shell.innerHTML = this._template(a, name, cavities);
    this.shadowRoot.querySelector(".content").scrollTop = scroll;
  }

  // The cavity on screen. It stays the same while the dialog is open, unless
  // the user picks another one or it goes away with the divider.
  _current(cavities) {
    const a = cavities.find((c) => c.deviceId === this._cavityId) || leadingCavity(cavities);
    if (this._cavityId && a.deviceId !== this._cavityId) this._open = this._error = null;
    this._cavityId = a.deviceId;
    return a;
  }

  _tabs(a, cavities) {
    if (cavities.length < 2) return "";
    return `<div class="tabs" role="tablist">${cavities
      .map(
        (c) => `
        <button class="tab ${c === a ? "sel" : ""} ${c.active ? "active" : ""}" role="tab" aria-selected="${c === a}" data-action="cavity" data-value="${esc(c.deviceId)}">
          <span>${esc(c.cavity)}</span><small>${esc(c.active && c.remainingMin != null ? formatDuration(c.remainingMin) : c.status)}</small>
        </button>`,
      )
      .join("")}</div>`;
  }

  _template(a, name, cavities) {
    const { t } = a;
    const locked = a.active || !a.available;
    // LocalThings accepts cycle changes without remote control on some models,
    // and reports the refusal on the others.
    const cycleLocked = locked || (!a.buttons && !a.remoteOn) || a.ents.cycle?.state === "unavailable";
    const warnings = a.homeConnect ? suppliesOf(this._hass, a).filter((s) => s.warn) : [];
    const doorOpen = a.ents.door?.state === "on";
    const startBlocked = a.homeConnect && a.available && !a.active && !a.off && !doorOpen && a.machine !== "actionrequired" && !operation(a, "run");
    return `
        <div class="header">
          <button class="icon-btn" data-action="close" title="${esc(t("close"))}"><ha-icon icon="mdi:close"></ha-icon></button>
          <div class="title">
            <div class="name">${esc(name)}</div>
            ${name !== t(a.kind) ? `<div class="sub">${esc(t(a.kind))}</div>` : ""}
          </div>
          ${a.deviceId ? `<button class="icon-btn" data-action="device" title="${esc(t("device"))}"><ha-icon icon="mdi:cog-outline"></ha-icon></button>` : ""}
        </div>
        ${this._tabs(a, cavities)}
        <div class="content">
          ${this._hero(a)}
          ${a.active ? this._stepper(a) : ""}
          <div class="controls">
            ${this._controlButtons(a)}
          </div>
          ${a.available && !a.remoteOn ? `<div class="banner"><ha-icon icon="mdi:remote-off"></ha-icon><span>${esc(t(a.active && a.buttons && operation(a, "stop") ? "remote_off_stop" : "remote_off"))}</span></div>` : ""}
          ${a.available && a.remoteOn && a.needsMode ? `<div class="banner soft"><ha-icon icon="mdi:information-outline"></ha-icon><span>${esc(t("pick_mode"))}</span></div>` : ""}
          ${startBlocked ? `<div class="banner soft"><ha-icon icon="mdi:information-outline"></ha-icon><span>${esc(t("start_blocked"))}</span></div>` : ""}
          ${a.machine === "actionrequired" && warnings.length ? `<div class="banner"><ha-icon icon="mdi:alert"></ha-icon><span>${esc(warnings.map((w) => w.text).join(" · "))}</span></div>` : ""}
          ${doorOpen ? `<div class="banner soft"><ha-icon icon="mdi:door-open"></ha-icon><span>${esc(t("door_open"))}</span></div>` : ""}
          ${a.childLocked ? `<div class="banner soft"><ha-icon icon="mdi:lock"></ha-icon><span>${esc(t("child_lock"))}</span></div>` : ""}
          ${this._error ? `<div class="banner error"><ha-icon icon="mdi:alert-circle-outline"></ha-icon><span>${esc(this._error)}</span></div>` : ""}
          ${a.ents.cycle ? this._programSection(a, cycleLocked) : ""}
          ${this._optionsSection(a, locked)}
          ${this._suppliesSection(a)}
        </div>`;
  }

  _hero(a) {
    const { t } = a;
    const r = 88;
    const circ = 2 * Math.PI * r;
    const n = a.phases.length;
    // Round caps add the 12 px stroke width to each segment.
    const gap = 22;
    const segLen = circ / n - gap;
    const arcs = a.phases
      .map((_, i) => {
        const cls = !a.active ? "" : i < a.phaseIndex ? "done" : i === a.phaseIndex ? "now" : "";
        return `<circle class="arc ${cls}" r="${r}" cx="100" cy="100" stroke-dasharray="${segLen} ${circ - segLen}" stroke-dashoffset="${-(i * (circ / n)) - gap / 2}"></circle>`;
      })
      .join("");
    let big;
    let small;
    if (a.active && a.remainingMin != null) {
      big = formatDuration(a.remainingMin);
      small = a.startsAt ? `${t("starts_at")} ${formatClock(this._hass, a.startsAt)}` : a.endsAt ? `${t("ends_at")} ${formatClock(this._hass, a.endsAt)}` : t("left");
    } else if (a.progress) {
      big = a.progress;
      small = a.program ? optionLabel(this._hass, "cycle", a.program, a.program.state) : "";
    } else {
      big = a.status;
      small = a.program && a.available && !(a.homeConnect && !isKnown(a.program)) ? optionLabel(this._hass, "cycle", a.program, a.program.state) : "";
    }
    return `
      <div class="hero ${a.active ? "active" : ""} ${a.running ? "running" : ""}">
        <svg viewBox="0 0 200 200" aria-hidden="true"><g transform="rotate(-90 100 100)">${arcs}</g></svg>
        <div class="hero-inner">
          <div class="drum"><ha-icon icon="${ICON[a.kind]}"></ha-icon></div>
          <div class="big">${esc(big)}</div>
          <div class="small">${esc(a.active && big !== a.status ? a.status : small)}</div>
          ${a.temperature ? `<div class="small">${esc(a.temperature)}</div>` : ""}
          ${a.active && small && big !== a.status ? `<div class="small muted">${esc(small)}</div>` : ""}
        </div>
      </div>`;
  }

  _stepper(a) {
    return `<div class="stepper">${a.phases
      .map((p, i) => {
        const cls = i < a.phaseIndex ? "done" : i === a.phaseIndex ? "now" : "";
        return `<div class="step ${cls}"><ha-icon icon="${i < a.phaseIndex ? "mdi:check" : p.icon}"></ha-icon><span>${esc(a.t(p.key))}</span></div>`;
      })
      .join('<div class="step-line"></div>')}</div>`;
  }

  _controlButtons(a) {
    const { t } = a;
    const busy = (k) => (this._busy === k ? " busy" : "");
    const cavityLabel = (label) => (a.cavity ? `${label} · ${a.cavity}` : label);
    // Nothing can start before the appliance is on.
    const main = a.off && !operation(a, "run") && operation(a, "power")
      ? { opt: "power", icon: "mdi:power", label: t("turn_on") }
      : a.running
      ? { opt: "pause", icon: "mdi:pause", label: t("pause") }
      : { opt: "run", icon: "mdi:play", label: a.paused ? t("resume") : t("start") };
    // Without a pause button, only offer stop while the appliance runs. Home
    // Connect has the button but makes it unavailable.
    const showMain = !(a.active && ((a.kind === "oven" && !a.ents.pauseButton) || (a.homeConnect && !operation(a, main.opt))));
    const mainButton = `
      <button class="ctl primary${busy(main.opt)}" data-action="operate" data-option="${main.opt}" ${operation(a, main.opt) ? "" : "disabled"}>
        <ha-icon icon="${main.icon}"></ha-icon><span>${esc(cavityLabel(main.label))}</span>
      </button>`;
    return `${showMain ? mainButton : ""}
      <button class="ctl${showMain ? "" : " primary"}${busy("stop")}" data-action="operate" data-option="stop" ${a.active && operation(a, "stop") ? "" : "disabled"}>
        <ha-icon icon="mdi:stop"></ha-icon><span>${esc(cavityLabel(t("stop")))}</span>
      </button>`;
  }

  _programSection(a, locked) {
    const s = a.ents.cycle;
    // no_operation is the idle state of an oven, not a mode it accepts. Home
    // Connect may start a cleaning program as soon as it is selected.
    const options = (s.attributes.options || []).filter((o) => o !== "no_operation" && !o.includes("_cleaningmodes_"));
    const shown = a.homeConnect ? a.program : s;
    const open = this._open === "cycle" && !locked;
    return `
      <div class="section">
        <div class="section-title">${esc(a.t({ oven: "mode", coffee: "beverage" }[a.kind] || "program"))}${locked && a.active ? `<span class="hint">${esc(a.t("locked_running"))}</span>` : ""}</div>
        <button class="select-row ${open ? "open" : ""}" data-action="expand" data-role="cycle" ${locked ? "disabled" : ""}>
          <ha-icon icon="mdi:tune-variant"></ha-icon>
          <span class="grow">${esc(a.homeConnect && !isKnown(shown) ? "-" : optionLabel(this._hass, "cycle", shown, shown.state))}</span>
          <ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>
        </button>
        ${open ? this._pills(a, "cycle", s, options, true) : ""}
      </div>`;
  }

  _pills(a, role, s, options, wide = false) {
    return `<div class="pills ${wide ? "wide" : ""}">${options
      .map(
        (o) =>
          `<button class="pill ${o === s.state ? "sel" : ""}${this._busy === `${role}:${o}` ? " busy" : ""}" data-action="select" data-role="${role}" data-option="${esc(o)}">${esc(optionLabel(this._hass, role, s, o))}</button>`,
      )
      .join("")}</div>`;
  }

  _optionsSection(a, locked) {
    const tiles = OPTION_TILES[a.kind].filter((tile) => a.ents[tile.role]);
    if (!tiles.length) return "";
    let panel = "";
    const html = tiles
      .map((tile) => {
        const s = a.ents[tile.role];
        const domain = s.entity_id.split(".")[0];
        const unavailable = s.state === "unavailable";
        const live = a.available && LIVE_ROLES.includes(tile.role);
        // Options belong to the selected program: none is, none can be set.
        const noProgram = a.homeConnect && tile.role !== "power" && !live && a.ents.cycle?.state === "unavailable";
        const disabled = unavailable || noProgram || (locked && !live) || s.attributes.course_supported === false;
        const isOn = domain === "switch" && s.state === "on";
        let value;
        if (domain === "switch") value = unavailable ? "-" : isOn ? "On" : "Off";
        else if (domain === "number") value = this._numberLabel(a, tile.role, s);
        else value = unavailable ? "-" : optionLabel(this._hass, tile.role, s, s.state);
        const open = this._open === tile.role && !disabled;
        if (open) panel = this._optionPanel(a, tile, s);
        const action = domain === "switch" ? "toggle-switch" : "expand";
        return `
          <button class="tile ${isOn ? "on" : ""} ${open ? "open" : ""}${this._busy === tile.role ? " busy" : ""}" data-action="${action}" data-role="${tile.role}" ${disabled ? "disabled" : ""}>
            <ha-icon icon="${tile.icon}"></ha-icon>
            <span class="tile-text"><span class="tile-label">${esc(a.t(tile.label))}</span><span class="tile-value">${esc(value)}</span></span>
          </button>`;
      })
      .join("");
    return `
      <div class="section">
        <div class="section-title">${esc(a.t("options"))}</div>
        <div class="tiles">${html}</div>
        ${panel}
      </div>`;
  }

  _optionPanel(a, tile, s) {
    const domain = s.entity_id.split(".")[0];
    if (domain === "select") return this._pills(a, tile.role, s, s.attributes.options || []);
    // Work in display units: minutes for durations, the entity's own otherwise.
    const factor = DURATION_STEPS[tile.role] ? minutesPerUnit(s) : 1;
    const step = DURATION_STEPS[tile.role] ?? Number(s.attributes.step ?? 1);
    const min = Number(s.attributes.min ?? 0) * factor;
    const max = Number(s.attributes.max ?? 100) * factor;
    const known = isKnown(s);
    const unit = s.attributes.unit_of_measurement;
    const value = DURATION_STEPS[tile.role] ? toMinutes(s) : Number(s.state) || 0;
    const clamp = (v) => Math.min(max, Math.max(min, v));
    // Snap to the step: the appliance can report a value between two of them.
    // An unset setpoint starts from a usual temperature, not from the minimum.
    const start = clamp(unit === "°F" ? 350 : 180);
    const base = tile.role === "fillQuantity" ? min : 0;
    const down = !known && tile.role === "setpoint" ? start : clamp(base + (Math.ceil((value - base) / step) - 1) * step);
    const up = !known && tile.role === "setpoint" ? start : clamp(base + (Math.floor((value - base) / step) + 1) * step);
    const presets = { setpoint: SETPOINT_PRESETS[unit], cookTime: COOK_TIME_PRESETS }[tile.role] || [];
    const presetLabel = (v) => (tile.role === "setpoint" ? `${v} ${unit}` : formatDuration(v));
    const label = this._numberLabel(a, tile.role, s);
    const shown = ["delayEnd", "delayStart"].includes(tile.role) && value > 0 ? `${a.t("in")} ${label}` : label;
    const attrs = (v) => `data-action="number" data-role="${tile.role}" data-value="${Number((v / factor).toFixed(6))}"`;
    const pills = presets
      .filter((v) => v >= min && v <= max)
      .map((v) => `<button class="pill ${known && v === value ? "sel" : ""}" ${attrs(v)}>${esc(presetLabel(v))}</button>`)
      .join("");
    return `
      <div class="stepper-ctl">
        <button class="round" ${attrs(down)} ${known && value <= min ? "disabled" : ""}><ha-icon icon="mdi:minus"></ha-icon></button>
        <div class="num">${esc(shown)}</div>
        <button class="round" ${attrs(up)} ${known && value >= max ? "disabled" : ""}><ha-icon icon="mdi:plus"></ha-icon></button>
      </div>
      ${pills ? `<div class="pills center">${pills}</div>` : ""}`;
  }

  _numberLabel(a, role, s) {
    if (!isKnown(s)) return "-";
    if (role === "setpoint") return formatTemperature(s);
    if (role === "fillQuantity") return `${Math.round(Number(s.state))} ${s.attributes.unit_of_measurement || "mL"}`;
    if (!DURATION_STEPS[role]) return s.state;
    const min = toMinutes(s);
    if (min > 0) return formatDuration(min);
    return a.t(role === "cookTime" ? "no_timer" : "off");
  }

  _suppliesSection(a) {
    const items = suppliesOf(this._hass, a);
    if (!items.length) return "";
    return `
      <div class="section">
        <div class="section-title">${esc(a.t(a.kind === "coffee" ? "supplies_coffee" : "supplies"))}</div>
        <div class="chips">${items
          .map(({ icon, warn, text }) => `<div class="chip ${warn ? "warn" : ""}"><ha-icon icon="${warn ? "mdi:alert" : icon}"></ha-icon>${esc(text)}</div>`)
          .join("")}</div>
      </div>`;
  }

  async _call(busyKey, domain, service, data) {
    this._busy = busyKey;
    this._error = null;
    this._render();
    try {
      await this._hass.callService(domain, service, data);
    } catch (err) {
      this._error = err?.message || String(err);
    }
    this._busy = null;
    this._render(true);
  }

  _onClick(ev) {
    const el = ev.target.closest("[data-action]");
    if (!el || el.disabled) return;
    const a = this._current(readAppliances(this._hass, this.config));
    const { action, role, option, value } = el.dataset;
    switch (action) {
      case "close":
        this.close();
        break;
      case "device":
        history.replaceState(null, "", `/config/devices/device/${a.deviceId}`);
        this._dismiss();
        window.dispatchEvent(new CustomEvent("location-changed"));
        break;
      case "operate":
        {
          const call = operation(a, option);
          if (call) this._call(option, ...call);
        }
        break;
      case "cavity":
        this._cavityId = value;
        this._open = this._error = this._busy = null;
        this._render(true);
        this.shadowRoot.querySelector(".content").scrollTop = 0;
        break;
      case "expand":
        this._open = this._open === role ? null : role;
        this._render(true);
        break;
      case "select":
        this._open = role === "cycle" ? null : this._open;
        this._call(`${role}:${option}`, "select", "select_option", { entity_id: a.ents[role].entity_id, option });
        break;
      case "number":
        this._call(role, "number", "set_value", { entity_id: a.ents[role].entity_id, value: Number(value) });
        break;
      case "toggle-switch":
        this._call(role, "switch", "toggle", { entity_id: a.ents[role].entity_id });
        break;
    }
  }
}

const DIALOG_CSS = `
  :host { position: fixed; inset: 0; z-index: 7; display: flex; align-items: center; justify-content: center;
    font-family: var(--ha-font-family-body, Roboto, sans-serif); color: var(--primary-text-color); }
  .scrim { position: absolute; inset: 0; background: rgba(0, 0, 0, .45); animation: fade .15s ease-out; }
  @keyframes fade { from { opacity: 0; } }
  @keyframes rise { from { transform: translateY(24px); opacity: 0; } }
  .dialog { position: relative; width: min(460px, 100vw); max-height: min(90vh, 860px); display: flex; flex-direction: column;
    background: var(--ha-dialog-surface-background, var(--card-background-color, #fff)); border-radius: var(--ha-dialog-border-radius, 28px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, .3); overflow: hidden; animation: rise .2s ease-out; }
  @media (max-width: 600px) {
    :host { align-items: flex-end; }
    .dialog { width: 100vw; max-height: 94vh; border-radius: 28px 28px 0 0; }
  }
  .header { display: flex; align-items: center; gap: 4px; padding: 12px 12px 4px; }
  .title { flex: 1; min-width: 0; padding: 0 4px; }
  .title .name { font-size: 20px; line-height: 26px; font-weight: 400; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .title .sub { font-size: 13px; color: var(--secondary-text-color); }
  .icon-btn { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; color: var(--primary-text-color); }
  .icon-btn:hover { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
  .content { overflow-y: auto; padding: 0 24px 24px; }

  .tabs { display: flex; gap: 4px; margin: 8px 24px 4px; padding: 4px; border-radius: 20px; background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .tab { flex: 1; min-width: 0; padding: 6px 8px; border-radius: 16px; display: flex; flex-direction: column; align-items: center; font-size: 14px; line-height: 20px; font-weight: 500; }
  .tab small { font-size: 12px; line-height: 16px; font-weight: 400; color: var(--secondary-text-color); }
  .tab.active small { color: var(--accent); }
  .tab.sel { background: color-mix(in srgb, var(--accent) 22%, transparent); }

  .hero { position: relative; width: 240px; max-width: 70vw; aspect-ratio: 1; margin: 8px auto 12px; }
  .hero svg { width: 100%; height: 100%; }
  .arc { fill: none; stroke-width: 12; stroke-linecap: round; stroke: color-mix(in srgb, var(--secondary-text-color) 18%, transparent); transition: stroke .3s; }
  .arc.done { stroke: var(--accent); }
  .arc.now { stroke: var(--accent); animation: pulse 1.6s ease-in-out infinite; }
  .hero-inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 36px; }
  .drum { width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; margin-bottom: 6px;
    color: var(--secondary-text-color); background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent); }
  .drum ha-icon { --mdc-icon-size: 32px; }
  .hero.active .drum { color: var(--accent); background: color-mix(in srgb, var(--accent) 18%, transparent); }
  .hero.running .drum ha-icon { animation: pulse 2s ease-in-out infinite; }
  .big { font-size: 28px; line-height: 34px; font-weight: 500; }
  .small { font-size: 14px; color: var(--primary-text-color); margin-top: 2px; }
  .small.muted { color: var(--secondary-text-color); font-size: 13px; }

  .stepper { display: flex; align-items: center; justify-content: center; margin: 0 0 16px; }
  .step { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 12px; color: var(--secondary-text-color); min-width: 72px; }
  .step ha-icon { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; --mdc-icon-size: 18px;
    background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent); }
  .step.done, .step.now { color: var(--primary-text-color); }
  .step.done ha-icon { background: var(--accent); color: var(--text-primary-color, #fff); }
  .step.now ha-icon { background: color-mix(in srgb, var(--accent) 25%, transparent); color: var(--accent); outline: 2px solid var(--accent); }
  .step-line { flex: 1; max-width: 40px; height: 2px; margin-bottom: 20px; background: color-mix(in srgb, var(--secondary-text-color) 25%, transparent); }

  .controls { display: flex; gap: 12px; justify-content: center; margin-bottom: 16px; }
  .ctl { flex: 1; max-width: 180px; height: 56px; border-radius: 16px; display: flex; align-items: center; justify-content: center; gap: 8px;
    font-size: 15px; font-weight: 500; background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); transition: background .15s, opacity .15s; }
  .ctl.primary { background: var(--accent); color: var(--text-primary-color, #fff); }
  .ctl:not(:disabled):hover { filter: brightness(1.08); }
  .ctl:disabled { opacity: .5; }
  .ctl.primary:disabled { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); color: var(--primary-text-color); }

  .busy { pointer-events: none; animation: pulse 1s ease-in-out infinite; }
  .banner { display: flex; gap: 10px; align-items: flex-start; padding: 12px 14px; margin-bottom: 12px; border-radius: 12px; font-size: 13px; line-height: 18px;
    background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent); }
  .banner ha-icon { color: var(--warning-color, #ffa600); flex: none; --mdc-icon-size: 20px; }
  .banner.soft { background: color-mix(in srgb, var(--secondary-text-color) 10%, transparent); }
  .banner.soft ha-icon { color: var(--secondary-text-color); }
  .banner.error { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); }
  .banner.error ha-icon { color: var(--error-color, #db4437); }

  .section { margin-top: 16px; }
  .section-title { font-size: 14px; font-weight: 500; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
  .hint { font-size: 12px; font-weight: 400; color: var(--secondary-text-color); }
  .select-row { width: 100%; display: flex; align-items: center; gap: 12px; padding: 0 16px; height: 56px; border-radius: 16px; text-align: left;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .select-row ha-icon:first-child { color: var(--accent); }
  .select-row .grow { flex: 1; font-size: 15px; }
  .select-row .chev { transition: transform .2s; color: var(--secondary-text-color); }
  .select-row.open .chev { transform: rotate(180deg); }
  .select-row:disabled { opacity: .5; }

  .pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .pills.wide { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); }
  .pills.center { justify-content: center; }
  .pill { padding: 8px 14px; min-height: 36px; border-radius: 18px; font-size: 13px; text-align: center;
    border: 1px solid var(--divider-color, rgba(0,0,0,.12)); }
  .pill:hover { background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .pill.sel { background: color-mix(in srgb, var(--accent) 20%, transparent); border-color: var(--accent); color: var(--primary-text-color); font-weight: 500; }

  .tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .tile { display: flex; align-items: center; gap: 10px; padding: 10px 12px; min-height: 56px; border-radius: 16px; text-align: left;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); transition: background .15s; }
  .tile ha-icon { flex: none; color: var(--secondary-text-color); }
  .tile.on ha-icon, .tile.open ha-icon { color: var(--accent); }
  .tile.on { background: color-mix(in srgb, var(--accent) 16%, transparent); }
  .tile.open { outline: 2px solid var(--accent); }
  .tile:disabled { opacity: .45; }
  .tile-text { display: flex; flex-direction: column; min-width: 0; }
  .tile-label { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tile-value { font-size: 14px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .stepper-ctl { display: flex; align-items: center; justify-content: center; gap: 24px; margin-top: 12px; }
  .round { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center;
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
  .round:disabled { opacity: .38; }
  .num { min-width: 110px; text-align: center; font-size: 18px; font-weight: 500; }

  .chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 16px; font-size: 13px;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .chip ha-icon { --mdc-icon-size: 18px; color: var(--secondary-text-color); }
  .chip.warn ha-icon { color: var(--warning-color, #ffa600); }
`;

customElements.define("smartthings-laundry-card", SmartThingsLaundryCard);
customElements.define("smartthings-laundry-dialog", SmartThingsLaundryDialog);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "smartthings-laundry-card",
  name: "SmartThings laundry card",
  description: "Samsung washer, dryer and oven, Bosch / Siemens dishwasher and coffee machine, with a more-info style control dialog.",
  preview: false,
});

console.info(`%c SMARTTHINGS-LAUNDRY-CARD %c ${VERSION} `, "background:#03a9f4;color:#fff", "");
