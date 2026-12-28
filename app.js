const STORAGE_KEY = "elite-train-iphone-v1";
const STORAGE_BACKUP_KEY = `${STORAGE_KEY}-backup`;
const STORAGE_SCHEMA_VERSION = 6;
const CURRENT_REST_PROFILE_VERSION = 2;

const PROGRAM = {
  Push: [
    { exercise: "Ecarte poulie", kind: "isolation", series: "Activation", targetLabel: "15", minReps: 15, maxReps: 15, rest: 60, defaultLoad: 12, loadLabel: "12-15 kg" },
    { exercise: "Developpe couche", kind: "barbell", series: "Top Set", targetLabel: "6-8", minReps: 6, maxReps: 8, rest: 180, defaultLoad: 65, loadLabel: "65 kg" },
    { exercise: "Developpe couche", kind: "barbell", series: "Back-off 1", targetLabel: "8-10", minReps: 8, maxReps: 10, rest: 120, defaultLoad: 58, loadLabel: "58 kg" },
    { exercise: "Developpe couche", kind: "barbell", series: "Back-off 2", targetLabel: "8-10", minReps: 8, maxReps: 10, rest: 120, defaultLoad: 58, loadLabel: "58 kg" },
    { exercise: "Developpe couche", kind: "barbell", series: "Back-off 3", targetLabel: "8-10", minReps: 8, maxReps: 10, rest: 120, defaultLoad: 58, loadLabel: "58 kg" },
    { exercise: "Incline halteres", kind: "dumbbell", series: "Top Set", targetLabel: "6-10", minReps: 6, maxReps: 10, rest: 90, defaultLoad: 30, loadLabel: "30 kg" },
    { exercise: "Incline halteres", kind: "dumbbell", series: "Back-off 1", targetLabel: "8-12", minReps: 8, maxReps: 12, rest: 90, defaultLoad: 26, loadLabel: "26 kg" },
    { exercise: "Incline halteres", kind: "dumbbell", series: "Back-off 2", targetLabel: "8-12", minReps: 8, maxReps: 12, rest: 90, defaultLoad: 26, loadLabel: "26 kg" },
    { exercise: "Incline halteres", kind: "dumbbell", series: "Back-off 3", targetLabel: "8-12", minReps: 8, maxReps: 12, rest: 90, defaultLoad: 26, loadLabel: "26 kg" },
    { exercise: "Elevations laterales", kind: "isolation", series: "Serie 1", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 60, defaultLoad: 7, loadLabel: "7 kg" },
    { exercise: "Elevations laterales", kind: "isolation", series: "Serie 2", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 60, defaultLoad: 7, loadLabel: "7 kg" },
    { exercise: "Elevations laterales", kind: "isolation", series: "Serie 3", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 60, defaultLoad: 7, loadLabel: "7 kg" },
    { exercise: "Elevations laterales", kind: "isolation", series: "Serie 4", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 60, defaultLoad: 7, loadLabel: "7 kg" },
    { exercise: "Developpe epaules", kind: "dumbbell", series: "Serie 1", targetLabel: "8-10", minReps: 8, maxReps: 10, rest: 90, defaultLoad: 20, loadLabel: "20 kg" },
    { exercise: "Developpe epaules", kind: "dumbbell", series: "Serie 2", targetLabel: "8-10", minReps: 8, maxReps: 10, rest: 90, defaultLoad: 20, loadLabel: "20 kg" },
    { exercise: "Developpe epaules", kind: "dumbbell", series: "Serie 3", targetLabel: "8-10", minReps: 8, maxReps: 10, rest: 90, defaultLoad: 20, loadLabel: "20 kg" },
    { exercise: "Triceps poulie", kind: "isolation", series: "Serie 1", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 60, defaultLoad: 25, loadLabel: "25 kg" },
    { exercise: "Triceps poulie", kind: "isolation", series: "Serie 2", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 60, defaultLoad: 25, loadLabel: "25 kg" },
    { exercise: "Triceps poulie", kind: "isolation", series: "Serie 3", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 60, defaultLoad: 25, loadLabel: "25 kg" },
  ],
  Pull: [
    { exercise: "Pullover poulie", kind: "isolation", series: "Activation", targetLabel: "15", minReps: 15, maxReps: 15, rest: 60, defaultLoad: 20, loadLabel: "20 kg" },
    { exercise: "Tirage vertical", kind: "machine", series: "Top Set", targetLabel: "6-10", minReps: 6, maxReps: 10, rest: 120, defaultLoad: 62, loadLabel: "62 kg" },
    { exercise: "Tirage vertical", kind: "machine", series: "Back-off 1", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 90, defaultLoad: 56, loadLabel: "56 kg" },
    { exercise: "Tirage vertical", kind: "machine", series: "Back-off 2", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 90, defaultLoad: 56, loadLabel: "56 kg" },
    { exercise: "Tirage vertical", kind: "machine", series: "Back-off 3", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 90, defaultLoad: 56, loadLabel: "56 kg" },
    { exercise: "Rowing haltere", kind: "dumbbell", series: "Top Set", targetLabel: "8", minReps: 8, maxReps: 8, rest: 90, defaultLoad: 36, loadLabel: "36 kg" },
    { exercise: "Rowing haltere", kind: "dumbbell", series: "Back-off 1", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 90, defaultLoad: 32, loadLabel: "32 kg" },
    { exercise: "Rowing haltere", kind: "dumbbell", series: "Back-off 2", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 90, defaultLoad: 32, loadLabel: "32 kg" },
    { exercise: "Rowing haltere", kind: "dumbbell", series: "Back-off 3", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 90, defaultLoad: 32, loadLabel: "32 kg" },
    { exercise: "Rowing poulie", kind: "machine", series: "Serie 1", targetLabel: "12", minReps: 12, maxReps: 12, rest: 75, defaultLoad: 45, loadLabel: "45 kg" },
    { exercise: "Rowing poulie", kind: "machine", series: "Serie 2", targetLabel: "12", minReps: 12, maxReps: 12, rest: 75, defaultLoad: 45, loadLabel: "45 kg" },
    { exercise: "Rowing poulie", kind: "machine", series: "Serie 3", targetLabel: "12", minReps: 12, maxReps: 12, rest: 75, defaultLoad: 45, loadLabel: "45 kg" },
    { exercise: "Curl incline", kind: "dumbbell", series: "Serie 1", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 60, defaultLoad: 12, loadLabel: "12 kg" },
    { exercise: "Curl incline", kind: "dumbbell", series: "Serie 2", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 60, defaultLoad: 12, loadLabel: "12 kg" },
    { exercise: "Curl incline", kind: "dumbbell", series: "Serie 3", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 60, defaultLoad: 12, loadLabel: "12 kg" },
    { exercise: "Curl poulie", kind: "isolation", series: "Serie 1", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: null, loadLabel: "leger" },
    { exercise: "Curl poulie", kind: "isolation", series: "Serie 2", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: null, loadLabel: "leger" },
    { exercise: "Curl poulie", kind: "isolation", series: "Serie 3", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: null, loadLabel: "leger" },
  ],
  Legs: [
    { exercise: "Squat halteres", kind: "dumbbell", series: "Serie 1", targetLabel: "8-12", minReps: 8, maxReps: 12, rest: 90, defaultLoad: 30, loadLabel: "30 kg" },
    { exercise: "Squat halteres", kind: "dumbbell", series: "Serie 2", targetLabel: "8-12", minReps: 8, maxReps: 12, rest: 90, defaultLoad: 30, loadLabel: "30 kg" },
    { exercise: "Squat halteres", kind: "dumbbell", series: "Serie 3", targetLabel: "8-12", minReps: 8, maxReps: 12, rest: 90, defaultLoad: 30, loadLabel: "30 kg" },
    { exercise: "Squat halteres", kind: "dumbbell", series: "Serie 4", targetLabel: "8-12", minReps: 8, maxReps: 12, rest: 90, defaultLoad: 30, loadLabel: "30 kg" },
    { exercise: "Fentes", kind: "dumbbell", series: "Serie 1", targetLabel: "10", minReps: 10, maxReps: 10, rest: 75, defaultLoad: 20, loadLabel: "20 kg" },
    { exercise: "Fentes", kind: "dumbbell", series: "Serie 2", targetLabel: "10", minReps: 10, maxReps: 10, rest: 75, defaultLoad: 20, loadLabel: "20 kg" },
    { exercise: "Fentes", kind: "dumbbell", series: "Serie 3", targetLabel: "10", minReps: 10, maxReps: 10, rest: 75, defaultLoad: 20, loadLabel: "20 kg" },
    { exercise: "Hip thrust", kind: "barbell", series: "Serie 1", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 120, defaultLoad: 60, loadLabel: "60 kg" },
    { exercise: "Hip thrust", kind: "barbell", series: "Serie 2", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 120, defaultLoad: 60, loadLabel: "60 kg" },
    { exercise: "Hip thrust", kind: "barbell", series: "Serie 3", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 120, defaultLoad: 60, loadLabel: "60 kg" },
    { exercise: "Leg curl", kind: "machine", series: "Serie 1", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: 35, loadLabel: "35 kg" },
    { exercise: "Leg curl", kind: "machine", series: "Serie 2", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: 35, loadLabel: "35 kg" },
    { exercise: "Leg curl", kind: "machine", series: "Serie 3", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: 35, loadLabel: "35 kg" },
    { exercise: "Mollets", kind: "isolation", series: "Serie 1", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 45, defaultLoad: null, loadLabel: "Pdc ou charge" },
    { exercise: "Mollets", kind: "isolation", series: "Serie 2", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 45, defaultLoad: null, loadLabel: "Pdc ou charge" },
    { exercise: "Mollets", kind: "isolation", series: "Serie 3", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 45, defaultLoad: null, loadLabel: "Pdc ou charge" },
    { exercise: "Mollets", kind: "isolation", series: "Serie 4", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 45, defaultLoad: null, loadLabel: "Pdc ou charge" },
  ],
  Upper: [
    { exercise: "Developpe couche", kind: "barbell", series: "Serie 1", targetLabel: "8-10", minReps: 8, maxReps: 10, rest: 120, defaultLoad: 60, loadLabel: "60 kg" },
    { exercise: "Developpe couche", kind: "barbell", series: "Serie 2", targetLabel: "8-10", minReps: 8, maxReps: 10, rest: 120, defaultLoad: 60, loadLabel: "60 kg" },
    { exercise: "Developpe couche", kind: "barbell", series: "Serie 3", targetLabel: "8-10", minReps: 8, maxReps: 10, rest: 120, defaultLoad: 60, loadLabel: "60 kg" },
    { exercise: "Tirage horizontal", kind: "machine", series: "Serie 1", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 75, defaultLoad: 50, loadLabel: "50 kg" },
    { exercise: "Tirage horizontal", kind: "machine", series: "Serie 2", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 75, defaultLoad: 50, loadLabel: "50 kg" },
    { exercise: "Tirage horizontal", kind: "machine", series: "Serie 3", targetLabel: "10-12", minReps: 10, maxReps: 12, rest: 75, defaultLoad: 50, loadLabel: "50 kg" },
    { exercise: "Ecarte poulie", kind: "isolation", series: "Serie 1", targetLabel: "12-15", minReps: 12, maxReps: 15, rest: 60, defaultLoad: 15, loadLabel: "15 kg" },
    { exercise: "Ecarte poulie", kind: "isolation", series: "Serie 2", targetLabel: "12-15", minReps: 12, maxReps: 15, rest: 60, defaultLoad: 15, loadLabel: "15 kg" },
    { exercise: "Ecarte poulie", kind: "isolation", series: "Serie 3", targetLabel: "12-15", minReps: 12, maxReps: 15, rest: 60, defaultLoad: 15, loadLabel: "15 kg" },
    { exercise: "Elevations laterales", kind: "isolation", series: "Serie 1", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 45, defaultLoad: 6, loadLabel: "6-7 kg" },
    { exercise: "Elevations laterales", kind: "isolation", series: "Serie 2", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 45, defaultLoad: 6, loadLabel: "6-7 kg" },
    { exercise: "Elevations laterales", kind: "isolation", series: "Serie 3", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 45, defaultLoad: 6, loadLabel: "6-7 kg" },
    { exercise: "Elevations laterales", kind: "isolation", series: "Serie 4", targetLabel: "15-20", minReps: 15, maxReps: 20, rest: 45, defaultLoad: 6, loadLabel: "6-7 kg" },
    { exercise: "Oiseau", kind: "isolation", series: "Serie 1", targetLabel: "15", minReps: 15, maxReps: 15, rest: 45, defaultLoad: 6, loadLabel: "6 kg" },
    { exercise: "Oiseau", kind: "isolation", series: "Serie 2", targetLabel: "15", minReps: 15, maxReps: 15, rest: 45, defaultLoad: 6, loadLabel: "6 kg" },
    { exercise: "Oiseau", kind: "isolation", series: "Serie 3", targetLabel: "15", minReps: 15, maxReps: 15, rest: 45, defaultLoad: 6, loadLabel: "6 kg" },
    { exercise: "Curl bras", kind: "isolation", series: "Serie 1", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: null, loadLabel: "modere" },
    { exercise: "Curl bras", kind: "isolation", series: "Serie 2", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: null, loadLabel: "modere" },
    { exercise: "Curl bras", kind: "isolation", series: "Serie 3", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: null, loadLabel: "modere" },
    { exercise: "Triceps bras", kind: "isolation", series: "Serie 1", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: null, loadLabel: "modere" },
    { exercise: "Triceps bras", kind: "isolation", series: "Serie 2", targetLabel: "12", minReps: 12, maxReps: 12, rest: 60, defaultLoad: null, loadLabel: "modere" },
  ],
};

const PROGRAM_ENTRY_PRESET_GROUPS = [
  { id: "pecs", label: "Pecs" },
  { id: "dos", label: "Dos" },
  { id: "jambes", label: "Jambes" },
  { id: "epaules", label: "Epaules" },
  { id: "bras", label: "Bras" },
];

const PROGRAM_ENTRY_PRESETS = {
  pecs: [
    { id: "bench-machine", exercise: "Developpe incline machine", kind: "machine", minReps: 8, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "pec-deck", exercise: "Pec deck", kind: "machine", minReps: 10, maxReps: 15, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "fly-cable", exercise: "Ecarte poulie", kind: "isolation", minReps: 12, maxReps: 15, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "chest-press", exercise: "Chest press", kind: "machine", minReps: 8, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
  ],
  dos: [
    { id: "lat-pulldown", exercise: "Tirage vertical", kind: "machine", minReps: 8, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "seated-row", exercise: "Rowing poulie", kind: "machine", minReps: 10, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "one-arm-row", exercise: "Rowing haltere", kind: "dumbbell", minReps: 8, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "pullover", exercise: "Pullover poulie", kind: "isolation", minReps: 12, maxReps: 15, defaultLoad: null, loadLabel: "Charge libre" },
  ],
  jambes: [
    { id: "leg-press", exercise: "Presse a cuisses", kind: "machine", minReps: 8, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "hip-thrust", exercise: "Hip thrust", kind: "barbell", minReps: 8, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "leg-curl", exercise: "Leg curl", kind: "machine", minReps: 10, maxReps: 15, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "leg-extension", exercise: "Leg extension", kind: "machine", minReps: 10, maxReps: 15, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "calves", exercise: "Mollets", kind: "isolation", minReps: 15, maxReps: 20, defaultLoad: null, loadLabel: "Pdc ou charge" },
  ],
  epaules: [
    { id: "shoulder-press", exercise: "Developpe epaules", kind: "dumbbell", minReps: 8, maxReps: 10, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "lateral-raise", exercise: "Elevations laterales", kind: "isolation", minReps: 15, maxReps: 20, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "rear-delt", exercise: "Oiseau", kind: "isolation", minReps: 12, maxReps: 20, defaultLoad: null, loadLabel: "Charge libre" },
  ],
  bras: [
    { id: "incline-curl", exercise: "Curl incline", kind: "dumbbell", minReps: 10, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "hammer-curl", exercise: "Curl marteau", kind: "dumbbell", minReps: 10, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "pushdown", exercise: "Triceps poulie", kind: "isolation", minReps: 10, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
    { id: "overhead-triceps", exercise: "Extension triceps corde", kind: "isolation", minReps: 10, maxReps: 12, defaultLoad: null, loadLabel: "Charge libre" },
  ],
};

const PROGRAM_PLANNER_GOALS = {
  classic: {
    id: "classic",
    title: "Classique",
    description: "Tous les splits deja presents dans l'app",
  },
  "weight-loss": {
    id: "weight-loss",
    title: "Perte de poids",
    description: "Depenser plus tout en gardant une base muscu solide",
  },
  toning: {
    id: "toning",
    title: "Tonification",
    description: "Silhouette plus ferme et plus equilibree",
  },
  "muscle-gain": {
    id: "muscle-gain",
    title: "Prise de muscle",
    description: "Construire du volume et progresser proprement",
  },
  wellbeing: {
    id: "wellbeing",
    title: "Bien-etre + marche",
    description: "Bouger mieux, recuperer et garder le rythme",
  },
};

const PROGRAM_PLANNER_CONSTRAINTS = {
  standard: {
    id: "standard",
    title: "Standard",
    description: "Programme classique, sans adaptation articulaire",
    shortLabel: "Standard",
  },
  "knee-friendly": {
    id: "knee-friendly",
    title: "Genou sensible",
    description: "Exercices plus stables, impact reduit, marche privilegiee",
    shortLabel: "Genou sensible",
  },
  "shoulder-friendly": {
    id: "shoulder-friendly",
    title: "Epaule sensible",
    description: "Presses guidees, prises neutres et overhead lourd retire",
    shortLabel: "Epaule sensible",
  },
  "back-friendly": {
    id: "back-friendly",
    title: "Bas du dos sensible",
    description: "Moins de charge sur le tronc, plus d'appuis stables",
    shortLabel: "Dos sensible",
  },
};

const CARDIO_TYPES = {
  "walk-treadmill": {
    id: "walk-treadmill",
    title: "Marche tapis",
    shortLabel: "Tapis",
  },
  "incline-walk": {
    id: "incline-walk",
    title: "Marche inclinee",
    shortLabel: "Incline",
  },
  bike: {
    id: "bike",
    title: "Velo",
    shortLabel: "Velo",
  },
  elliptical: {
    id: "elliptical",
    title: "Elliptique",
    shortLabel: "Elliptique",
  },
  other: {
    id: "other",
    title: "Cardio libre",
    shortLabel: "Libre",
  },
};

const BODY_ACTIVITY_LEVELS = {
  sedentary: {
    id: "sedentary",
    label: "Sedentaire",
    factor: 1.2,
    note: "Peu de mouvement hors seances",
  },
  light: {
    id: "light",
    label: "Leger",
    factor: 1.375,
    note: "Un peu de marche, 2 a 3 seances/semaine",
  },
  moderate: {
    id: "moderate",
    label: "Modere",
    factor: 1.55,
    note: "Rythme classique salle + vie active normale",
  },
  active: {
    id: "active",
    label: "Actif",
    factor: 1.725,
    note: "Beaucoup de pas, cardio ou seances regulieres",
  },
  veryActive: {
    id: "veryActive",
    label: "Tres actif",
    factor: 1.9,
    note: "Gros volume global, a utiliser seulement si c'est vraiment ton cas",
  },
};

const BODY_CHART_FIELDS = {
  weight: {
    id: "weight",
    label: "Poids",
    shortLabel: "Poids",
    unit: " kg",
    empty: "Ajoute au moins 2 poids pour lire une vraie tendance.",
  },
  waist: {
    id: "waist",
    label: "Tour de taille",
    shortLabel: "Taille",
    unit: " cm",
    empty: "Ajoute au moins 2 tours de taille pour visualiser la courbe.",
  },
  arms: {
    id: "arms",
    label: "Bras",
    shortLabel: "Bras",
    unit: " cm",
    empty: "Ajoute au moins 2 mesures de bras pour voir la progression.",
  },
  thighs: {
    id: "thighs",
    label: "Cuisses",
    shortLabel: "Cuisses",
    unit: " cm",
    empty: "Ajoute au moins 2 mesures de cuisses pour voir la progression.",
  },
};

const HISTORY_SECTION_FILTERS = [
  { key: "all", label: "Tout" },
  { key: "records", label: "PR" },
  { key: "cardio", label: "Cardio" },
  { key: "body", label: "Mensurations" },
  { key: "reviews", label: "Ressenti" },
];

const BODY_SECTION_FILTERS = [
  { key: "entry", label: "Ajouter" },
  { key: "chart", label: "Courbe" },
  { key: "overview", label: "Synthese" },
  { key: "targets", label: "Repere" },
  { key: "nutrition", label: "Macros" },
  { key: "recent", label: "Historique" },
];

const WORKOUT_SECTION_FILTERS = [
  { key: "all", label: "Tout" },
  { key: "last", label: "Derniere serie" },
];

const HISTORY_DETAIL_SECTION_FILTERS = [
  { key: "all", label: "Tout" },
  { key: "records", label: "PR" },
  { key: "chart", label: "Courbe" },
  { key: "groups", label: "Exos" },
];

const PROGRAM_EDITOR_SECTION_FILTERS = [
  { key: "all", label: "Tout" },
  { key: "exercises", label: "Exos" },
  { key: "actions", label: "Actions" },
];

const LOAD_EQUIPMENT_PROFILES = {
  generic: "Autre machine / charge libre",
  dumbbell: "Haltères : 4 kg, puis +1,5 kg",
  barbell: "Barre libre avec disques",
  "ft2-pulley": "Inspire FT2 - une poulie",
  "ft2-stack": "Inspire FT2 · poids sur une colonne",
  "ft2-dual": "Inspire FT2 - deux cables reunis",
  "ft2-smith": "Inspire FT2 - barre guidee",
  "ft2-smith-x2": "Inspire FT2 - barre avec multiplicateur",
};
const POUNDS_TO_KG = 0.45359237;

const state = {
  screen: "dashboard",
  day: "Push",
  currentIndex: 0,
  program: createProgramCopy(),
  programTemplateId: "ppl-upper-4",
  programTemplateTitle: "PPL + Upper",
  programEditorDay: "Push",
  programEditorReorderMode: false,
  programPlannerDays: 4,
  programPlannerGoal: "classic",
  programPlannerConstraint: "standard",
  programTemplatePreviewId: "",
  planSection: "",
  settingsSection: "",
  cycle: createDefaultCycle(),
  exerciseData: {},
  loadEquipment: {},
  history: [],
  cardioSessions: [],
  bodyMetrics: [],
  sessionReviews: [],
  cardioDraft: createDefaultCardioDraft(),
  bodyDraft: createDefaultBodyDraft(),
  bodyProfile: createDefaultBodyProfile(),
  workoutReviewDraft: createDefaultWorkoutReviewDraft(),
  timer: { seconds: 0, active: false },
  timerTotalSeconds: 0,
  restAlertVisible: false,
  restSoundEnabled: true,
  restVibrationEnabled: true,
  rpe: 8,
  repsInput: "",
  showPlates: false,
  workoutFinished: false,
  pendingAdvance: null,
  timerEndsAt: 0,
  workoutStartedAt: "",
  selectedChartKey: "",
  historyDetailKey: "",
  historyOverviewFilter: "all",
  historySectionFilter: "all",
  historyDetailSectionFilter: "all",
  bodySectionFilter: "entry",
  workoutSectionFilter: "all",
  programEditorSectionFilter: "all",
  programTemplatePreviewDay: "",
  bodyChartField: "weight",
  pendingSession: [],
  workoutSwaps: {},
  exerciseSwapOpen: false,
  installHintDismissed: false,
  onboardingCompleted: false,
  onboardingStep: 0,
  historyEditor: null,
  programEntryEditor: null,
  storageMeta: {
    lastSavedAt: "",
    lastExportedAt: "",
    exportCount: 0,
    backupAvailable: false,
    recoveredFromBackup: false,
    saveError: "",
  },
};

const root = document.getElementById("app");
let storageBaseline = null;
const STORAGE_CONFLICT_MESSAGE = "Une autre fenêtre a sauvegardé après l’ouverture de celle-ci.";
function escapeFocusText(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function getStorageSnapshot() {
  return [localStorage.getItem(STORAGE_KEY), localStorage.getItem(STORAGE_BACKUP_KEY)];
}

function checkStorageBaseline() {
  try {
    const current = getStorageSnapshot();
    if (storageBaseline && current.some((value, i) => value !== storageBaseline[i])) {
      state.storageMeta.externalChange = true;
      state.storageMeta.saveError = STORAGE_CONFLICT_MESSAGE;
      syncStorageWarning();
      return false;
    }
    storageBaseline = current;
    state.storageMeta.externalChange = false;
    return true;
  } catch (error) {
    state.storageMeta.saveError = "Impossible de vérifier la sauvegarde locale.";
    syncStorageWarning();
    return false;
  }
}
let restAudioContext = null;
let restAudioElement = null;
let restAudioUrl = "";
let restAudioUnlocked = false;
let scheduledRestToneNodes = [];
let scheduledRestSoundTimeoutId = null;
let hasScheduledRestSound = false;
let pwaRegistration = null;
let pwaUpdateReady = false;
let pwaUpdateDismissed = false;
let pwaReloadOnControllerChange = false;
let workoutFeedback = null;
let backupPreview = null;
let backupReadId = 0;
let workoutFeedbackTimeoutId = null;

function createProgramCopy() {
  return convertFixedLoadProgram(applyRecommendedRestProfile(
    ensureActivationSeriesForProgram(JSON.parse(JSON.stringify(PROGRAM)))
  ));
}

function createDefaultCycle() {
  return {
    goal: "hypertrophy",
    length: 6,
    week: 1,
    startedAt: new Date().toISOString(),
  };
}

function getTodayDateInput() {
  return new Date().toISOString().slice(0, 10);
}

function sanitizeDateInputValue(value, fallback = getTodayDateInput()) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return fallback;
  const [year, month, day] = value.split("-").map((part) => Number(part));
  const parsed = new Date(Date.UTC(year, month - 1, day, 12, 0, 0)).getTime();
  return Number.isFinite(parsed) ? value : fallback;
}

function dateInputValueToIso(value, fallback = new Date().toISOString()) {
  const normalized = sanitizeDateInputValue(value, "");
  if (!normalized) return fallback;
  const [year, month, day] = normalized.split("-").map((part) => Number(part));
  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0)).toISOString();
}

function isoToDateInput(value, fallback = getTodayDateInput()) {
  const iso = sanitizeIsoDate(value, "");
  return iso ? iso.slice(0, 10) : fallback;
}

function createDefaultCardioDraft() {
  return {
    type: "walk-treadmill",
    duration: "",
    speed: "",
    incline: "",
    note: "",
    date: getTodayDateInput(),
  };
}

function createDefaultBodyDraft() {
  return {
    weight: "",
    waist: "",
    arms: "",
    thighs: "",
    date: getTodayDateInput(),
  };
}

function createDefaultBodyProfile() {
  return {
    goal: "auto",
    sex: "male",
    age: "",
    height: "",
    activity: "moderate",
  };
}

function createDefaultWorkoutReviewDraft() {
  return {
    energy: "3",
    pain: "0",
    note: "",
  };
}

function matchesExerciseKeyword(exercise, keywords = []) {
  const value = String(exercise || "").toLowerCase();
  return keywords.some((keyword) => value.includes(keyword));
}

function getRecommendedRest(entry = {}) {
  const exercise = String(entry.exercise || "").toLowerCase();
  const series = String(entry.series || "").toLowerCase();
  const kind = entry.kind || "isolation";
  const maxReps = sanitizePositiveInteger(entry.maxReps, 12, 1);
  const isActivation = series.includes("activation");
  const isTopSet = series.includes("top set");
  const isBackoff = series.includes("back-off") || series.includes("backoff");
  const isLowerBody = matchesExerciseKeyword(exercise, [
    "squat",
    "fentes",
    "hip thrust",
    "leg",
    "mollets",
  ]);
  const isShoulderIsolation = matchesExerciseKeyword(exercise, [
    "laterales",
    "oiseau",
  ]);

  if (isActivation) return 45;

  if (kind === "barbell") {
    if (isTopSet) return 180;
    if (isLowerBody) return 150;
    return maxReps <= 8 || isBackoff ? 150 : 120;
  }

  if (kind === "machine") {
    if (isTopSet) return 120;
    if (isLowerBody) return 75;
    return maxReps <= 10 ? 105 : 90;
  }

  if (kind === "dumbbell") {
    if (isLowerBody) return 120;
    if (isTopSet) return 120;
    return maxReps <= 10 ? 105 : 90;
  }

  if (kind === "isolation") {
    if (isShoulderIsolation || exercise.includes("mollets") || maxReps >= 15) {
      return 45;
    }
    return 60;
  }

  return 75;
}

function applyRecommendedRestProfile(program = {}) {
  const nextProgram = {};

  getProgramDayKeys(program).forEach((day) => {
    nextProgram[day] = (program[day] || []).map((entry) => ({
      ...entry,
      rest: getRecommendedRest(entry),
    }));
  });

  return nextProgram;
}

function getActivationPreset(day) {
  const themeKey = resolveDayThemeKey(day);
  const presets = {
    Push: {
      exercise: "Ecarte poulie",
      kind: "isolation",
      targetLabel: "15",
      minReps: 15,
      maxReps: 15,
      rest: 45,
      defaultLoad: 12,
      loadLabel: "12-15 kg",
    },
    Pull: {
      exercise: "Pullover poulie",
      kind: "isolation",
      targetLabel: "15",
      minReps: 15,
      maxReps: 15,
      rest: 45,
      defaultLoad: 20,
      loadLabel: "20 kg",
    },
    Legs: {
      exercise: "Leg curl",
      kind: "machine",
      targetLabel: "15",
      minReps: 15,
      maxReps: 15,
      rest: 45,
      defaultLoad: 25,
      loadLabel: "25 kg",
    },
    Upper: {
      exercise: "Ecarte poulie",
      kind: "isolation",
      targetLabel: "15",
      minReps: 15,
      maxReps: 15,
      rest: 45,
      defaultLoad: 12,
      loadLabel: "12-15 kg",
    },
  };

  return presets[themeKey] || presets.Push;
}

function getActivationPresetsForDay(day) {
  const value = String(day || "").toLowerCase();

  if (value.includes("arm") || value.includes("bras")) {
    return [
      {
        exercise: "Curl poulie",
        kind: "isolation",
        targetLabel: "15",
        minReps: 15,
        maxReps: 15,
        rest: 45,
        defaultLoad: null,
        loadLabel: "leger",
      },
      {
        exercise: "Triceps poulie",
        kind: "isolation",
        targetLabel: "15",
        minReps: 15,
        maxReps: 15,
        rest: 45,
        defaultLoad: 20,
        loadLabel: "20 kg",
      },
      {
        exercise: "Curl poulie",
        kind: "isolation",
        targetLabel: "15",
        minReps: 15,
        maxReps: 15,
        rest: 45,
        defaultLoad: null,
        loadLabel: "leger",
      },
      {
        exercise: "Triceps bras",
        kind: "isolation",
        targetLabel: "15",
        minReps: 15,
        maxReps: 15,
        rest: 45,
        defaultLoad: null,
        loadLabel: "modere",
      },
    ];
  }

  return Array.from({ length: 4 }, () => getActivationPreset(day));
}

function isActivationEntry(entry) {
  return String(entry?.series || "").toLowerCase().includes("activation");
}

function ensureActivationSeriesForDay(day, entries = []) {
  const activationEntries = entries.filter((entry) => isActivationEntry(entry));
  const otherEntries = entries.filter((entry) => !isActivationEntry(entry));
  const nextActivationEntries = [...activationEntries];
  const activationPresets = getActivationPresetsForDay(day);

  while (nextActivationEntries.length < 4) {
    nextActivationEntries.push({
      ...(activationPresets[nextActivationEntries.length] || getActivationPreset(day)),
      series: `Activation ${nextActivationEntries.length + 1}`,
    });
  }

  return [...nextActivationEntries, ...otherEntries];
}

function ensureActivationSeriesForProgram(program = {}) {
  const nextProgram = {};

  getProgramDayKeys(program).forEach((day) => {
    nextProgram[day] = ensureActivationSeriesForDay(day, Array.isArray(program?.[day]) ? program[day] : []);
  });

  return nextProgram;
}

function sanitizeCycle(cycle = {}) {
  const allowedGoals = ["hypertrophy", "strength"];
  const allowedLengths = [4, 6, 8];
  const goal = allowedGoals.includes(cycle?.goal) ? cycle.goal : "hypertrophy";
  const length = allowedLengths.includes(Number(cycle?.length)) ? Number(cycle.length) : 6;
  const week = Math.min(length, sanitizePositiveInteger(cycle?.week, 1, 1));
  const startedAt =
    typeof cycle?.startedAt === "string" && cycle.startedAt
      ? cycle.startedAt
      : new Date().toISOString();

  return {
    goal,
    length,
    week,
    startedAt,
  };
}

function getProgramDays() {
  return Object.keys(state.program || PROGRAM);
}

function getProgramDayKeys(program = {}) {
  const keys = Object.keys(program || {});
  return keys.length ? keys : Object.keys(PROGRAM);
}

function resolveDayThemeKey(day) {
  const value = String(day || "").toLowerCase();

  if (
    value.includes("push") ||
    value.includes("chest") ||
    value.includes("pec")
  ) {
    return "Push";
  }

  if (
    value.includes("pull") ||
    value.includes("back") ||
    value.includes("dos")
  ) {
    return "Pull";
  }

  if (
    value.includes("leg") ||
    value.includes("lower") ||
    value.includes("jambe") ||
    value.includes("quad") ||
    value.includes("glute")
  ) {
    return "Legs";
  }

  if (
    value.includes("upper") ||
    value.includes("full") ||
    value.includes("arm") ||
    value.includes("bras") ||
    value.includes("shoulder") ||
    value.includes("epaule") ||
    value.includes("delts") ||
    value.includes("arnold")
  ) {
    return "Upper";
  }

  return "Upper";
}

function getDefaultProgramPresetGroup(day, exercise = "") {
  const exerciseValue = String(exercise || "").toLowerCase();
  const dayValue = String(day || "").toLowerCase();

  if (matchesExerciseKeyword(exerciseValue, ["curl", "triceps", "bras", "biceps"])) return "bras";
  if (matchesExerciseKeyword(exerciseValue, ["laterales", "oiseau", "epaules", "epaule", "shoulder"])) return "epaules";
  if (matchesExerciseKeyword(exerciseValue, ["rowing", "tirage", "pullover", "dos", "back"])) return "dos";
  if (matchesExerciseKeyword(exerciseValue, ["squat", "leg", "fentes", "mollets", "jambes", "hip thrust"])) return "jambes";
  if (matchesExerciseKeyword(exerciseValue, ["ecarte", "developpe", "chest", "pec", "incline"])) return "pecs";

  if (matchesExerciseKeyword(dayValue, ["arm", "bras"])) return "bras";
  if (matchesExerciseKeyword(dayValue, ["shoulder", "epaule", "epaules"])) return "epaules";

  const theme = resolveDayThemeKey(day);
  if (theme === "Push") return "pecs";
  if (theme === "Pull") return "dos";
  if (theme === "Legs") return "jambes";
  return "pecs";
}

function getProgramEntryPresetGroups(day, exercise = "") {
  const defaultGroup = getDefaultProgramPresetGroup(day, exercise);
  const groups = [...PROGRAM_ENTRY_PRESET_GROUPS];
  groups.sort((left, right) => {
    if (left.id === defaultGroup) return -1;
    if (right.id === defaultGroup) return 1;
    return 0;
  });
  return groups;
}

function getProgramEntryPresets(groupId) {
  return Array.isArray(PROGRAM_ENTRY_PRESETS[groupId]) ? PROGRAM_ENTRY_PRESETS[groupId] : [];
}

function getProgramEntryPreset(groupId, presetId) {
  return getProgramEntryPresets(groupId).find((preset) => preset.id === presetId) || null;
}

function sanitizePositiveInteger(value, fallback, minimum = 1) {
  const parsed = parseInt(value, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(minimum, parsed);
}

function sanitizePendingAdvance(value) {
  if (!value || typeof value !== "object") return null;

  return {
    nextIndex: sanitizePositiveInteger(value.nextIndex, 0, 0),
    shouldFinish: Boolean(value.shouldFinish),
  };
}

function sanitizeTimestamp(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function sanitizeExerciseKind(value, fallback = "isolation") {
  return ["barbell", "machine", "dumbbell", "isolation"].includes(value) ? value : fallback;
}

function sanitizeLoadNumber(value, fallback = null) {
  if (value === "" || value === null || value === undefined) return null;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(0, Math.round(parsed * 100) / 100);
}

function sanitizeDecimalNumber(
  value,
  fallback = null,
  minimum = 0,
  maximum = Number.POSITIVE_INFINITY
) {
  if (value === "" || value === null || value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(maximum, Math.max(minimum, Math.round(parsed * 10) / 10));
}

function sanitizePlainText(value, fallback) {
  const text = String(value ?? "")
    .replace(/[<>"]/g, "")
    .trim();
  return text || fallback;
}

function sanitizeNumericDraft(value) {
  const text = typeof value === "number" || typeof value === "string" ? String(value).trim() : "";
  return text && Number.isFinite(Number(text)) ? text : "";
}

function sanitizeIsoDate(value, fallback = "") {
  if (typeof value !== "string" || !value) return fallback;
  const parsed = new Date(value).getTime();
  return Number.isFinite(parsed) ? new Date(parsed).toISOString() : fallback;
}

function sanitizeTimerState(timer = {}) {
  const seconds = sanitizePositiveInteger(timer?.seconds, 0, 0);
  const active = Boolean(timer?.active) && seconds > 0;
  return {
    seconds,
    active,
  };
}

function getTimerTotalSeconds(timer = state.timer, timerTotalSeconds = state.timerTotalSeconds) {
  const seconds = sanitizePositiveInteger(timer?.seconds, 0, 0);
  const total = sanitizePositiveInteger(timerTotalSeconds, seconds, 0);
  return Math.max(seconds, total);
}

function getTimerProgressRatio() {
  const total = getTimerTotalSeconds();
  if (total <= 0) return 0;
  return Math.max(0, Math.min(1, state.timer.seconds / total));
}

function formatTargetLabelFromRange(minReps, maxReps) {
  return minReps === maxReps ? `${minReps}` : `${minReps}-${maxReps}`;
}

function sanitizeHistoryEntry(entry = {}) {
  if (!entry || typeof entry !== "object") return null;

  const day = sanitizePlainText(entry.day, "Seance");
  const exercise = sanitizePlainText(entry.exercise, "Exercice");
  const series = sanitizePlainText(entry.series, "Serie 1");
  const kind = sanitizeExerciseKind(entry.kind, "isolation");
  // Widen future program targets only, never a completed set's original target.
  const minReps = sanitizePositiveInteger(entry.minReps, 6, 1);
  const maxReps = Math.max(minReps, sanitizePositiveInteger(entry.maxReps, minReps, 1));
  const reps = sanitizePositiveInteger(entry.reps, minReps, 1);
  const rest = sanitizePositiveInteger(entry.rest, 0, 0);
  const load = sanitizeLoadNumber(entry.load, null);
  const defaultLoadLabel = isNumericLoad(load) ? `${load} kg` : "Charge libre";
  const loadLabel = sanitizePlainText(entry.loadLabel, defaultLoadLabel);
  const date = sanitizeIsoDate(entry.date, new Date().toISOString());
  const rpeRaw = Number(entry.rpe);
  const rpe = Number.isFinite(rpeRaw) ? Math.max(6, Math.min(10, Math.round(rpeRaw * 10) / 10)) : 8;

  return {
    key: sanitizePlainText(entry.key, buildExerciseKey(day, exercise, series)),
    day,
    exercise,
    series,
    kind,
    minReps,
    maxReps,
    target: formatTargetLabelFromRange(minReps, maxReps),
    load,
    loadLabel,
    reps,
    rpe,
    rest,
    date,
    ...(entry.loadEquipment && Object.hasOwn(LOAD_EQUIPMENT_PROFILES, entry.loadEquipment.profile)
      ? { loadEquipment: sanitizeLoadEquipment(entry.loadEquipment) } : {}),
    ...(entry.fixedLoad === true ? { fixedLoad: true,
      fixedProgression: sanitizeFixedProgression(entry.fixedProgression) } : {}),
  };
}

function sanitizeHistoryEntries(entries = []) {
  if (!Array.isArray(entries)) return [];
  return entries
    .map((entry) => sanitizeHistoryEntry(entry))
    .filter(Boolean);
}

function sanitizePendingSessionEntries(entries = []) {
  return sanitizeHistoryEntries(entries);
}

function sanitizeExerciseDataMap(exerciseData = {}) {
  if (!exerciseData || typeof exerciseData !== "object") return {};

  return Object.entries(exerciseData).reduce((accumulator, [key, value]) => {
    if (typeof key !== "string" || !key.trim() || !value || typeof value !== "object") {
      return accumulator;
    }

    const load = sanitizeLoadNumber(value.load, null);
    accumulator[key] = {
      load,
      loadLabel: sanitizePlainText(
        value.loadLabel,
        isNumericLoad(load) ? `${load} kg` : "Charge libre"
      ),
      deload: Boolean(value.deload),
    };
    return accumulator;
  }, {});
}

function sanitizeCardioDraft(draft = {}) {
  return {
    type: CARDIO_TYPES[draft.type] ? draft.type : "walk-treadmill",
    duration: sanitizeNumericDraft(draft.duration),
    speed: sanitizeNumericDraft(draft.speed),
    incline: sanitizeNumericDraft(draft.incline),
    note: sanitizePlainText(draft.note, ""),
    date: sanitizeDateInputValue(draft.date, getTodayDateInput()),
  };
}

function sanitizeCardioEntry(entry = {}) {
  if (!entry || typeof entry !== "object") return null;

  const type = CARDIO_TYPES[entry.type] ? entry.type : "walk-treadmill";
  const duration = sanitizePositiveInteger(entry.duration, 0, 0);
  if (duration <= 0) return null;

  return {
    type,
    duration,
    speed: sanitizeDecimalNumber(entry.speed, null, 0, 25),
    incline: sanitizeDecimalNumber(entry.incline, null, 0, 25),
    note: sanitizePlainText(entry.note, ""),
    date: sanitizeIsoDate(entry.date, new Date().toISOString()),
  };
}

function sanitizeCardioEntries(entries = []) {
  if (!Array.isArray(entries)) return [];
  return entries
    .map((entry) => sanitizeCardioEntry(entry))
    .filter(Boolean);
}

function sanitizeBodyDraft(draft = {}) {
  return {
    weight: sanitizeNumericDraft(draft.weight),
    waist: sanitizeNumericDraft(draft.waist),
    arms: sanitizeNumericDraft(draft.arms),
    thighs: sanitizeNumericDraft(draft.thighs),
    date: sanitizeDateInputValue(draft.date, getTodayDateInput()),
  };
}

function sanitizeBodyProfile(profile = {}) {
  const allowedGoals = ["auto", "weight-loss", "toning", "muscle-gain", "wellbeing"];
  const allowedSexes = ["male", "female"];
  const allowedActivities = Object.keys(BODY_ACTIVITY_LEVELS);

  return {
    goal: allowedGoals.includes(profile.goal) ? profile.goal : "auto",
    sex: allowedSexes.includes(profile.sex) ? profile.sex : "male",
    age: sanitizeNumericDraft(profile.age),
    height: sanitizeNumericDraft(profile.height),
    activity: allowedActivities.includes(profile.activity) ? profile.activity : "moderate",
  };
}

function sanitizeBodyMetricEntry(entry = {}) {
  if (!entry || typeof entry !== "object") return null;

  const weight = sanitizeDecimalNumber(entry.weight, null, 20, 400);
  const waist = sanitizeDecimalNumber(entry.waist, null, 20, 300);
  const arms = sanitizeDecimalNumber(entry.arms, null, 10, 100);
  const thighs = sanitizeDecimalNumber(entry.thighs, null, 20, 120);

  if (
    weight === null &&
    waist === null &&
    arms === null &&
    thighs === null
  ) {
    return null;
  }

  return {
    weight,
    waist,
    arms,
    thighs,
    date: sanitizeIsoDate(entry.date, new Date().toISOString()),
  };
}

function sanitizeBodyMetricEntries(entries = []) {
  if (!Array.isArray(entries)) return [];
  return entries
    .map((entry) => sanitizeBodyMetricEntry(entry))
    .filter(Boolean);
}

function sanitizeWorkoutReviewDraft(draft = {}) {
  const energy = sanitizePositiveInteger(draft.energy, 3, 1);
  const pain = sanitizePositiveInteger(draft.pain, 0, 0);

  return {
    energy: `${Math.min(5, energy)}`,
    pain: `${Math.min(3, pain)}`,
    note: sanitizePlainText(draft.note, ""),
  };
}

function sanitizeSessionReviewEntry(entry = {}) {
  if (!entry || typeof entry !== "object") return null;

  const day = sanitizePlainText(entry.day, "Seance");
  const energy = Math.min(5, sanitizePositiveInteger(entry.energy, 3, 1));
  const pain = Math.min(3, sanitizePositiveInteger(entry.pain, 0, 0));

  return {
    day,
    date: sanitizeIsoDate(entry.date, new Date().toISOString()),
    durationMinutes: sanitizePositiveInteger(entry.durationMinutes, 0, 0),
    setCount: sanitizePositiveInteger(entry.setCount, 0, 0),
    exerciseCount: sanitizePositiveInteger(entry.exerciseCount, 0, 0),
    energy,
    pain,
    note: sanitizePlainText(entry.note, ""),
  };
}

function sanitizeSessionReviewEntries(entries = []) {
  if (!Array.isArray(entries)) return [];
  return entries
    .map((entry) => sanitizeSessionReviewEntry(entry))
    .filter(Boolean);
}

function getRestAlertCopy() {
  const upcoming = state.workoutFinished ? null : getActiveExercise();
  return {
    title: "Repos termine",
    text: state.workoutFinished ? "Tu peux terminer ta seance." : upcoming
      ? `Tu peux repartir sur ${upcoming.exercise} - ${upcoming.series}.`
      : "Tu peux reprendre ton entrainement.",
  };
}

function createRestAudioUrl() {
  const sampleRate = 22050;
  const duration = 0.52;
  const frameCount = Math.floor(sampleRate * duration);
  const pcmData = new Int16Array(frameCount);

  for (let i = 0; i < frameCount; i += 1) {
    const time = i / sampleRate;
    let sample = 0;

    if (time < 0.14) {
      sample += Math.sin(2 * Math.PI * 880 * time) * 0.52;
    } else if (time > 0.2 && time < 0.42) {
      sample += Math.sin(2 * Math.PI * 1174 * time) * 0.6;
    }

    const fadeIn = Math.min(1, time / 0.012);
    const fadeOut = Math.min(1, (duration - time) / 0.035);
    const shaped = sample * fadeIn * fadeOut;
    pcmData[i] = Math.max(-1, Math.min(1, shaped)) * 32767;
  }

  const wavBuffer = new ArrayBuffer(44 + pcmData.length * 2);
  const view = new DataView(wavBuffer);
  const writeAscii = (offset, text) => {
    for (let index = 0; index < text.length; index += 1) {
      view.setUint8(offset + index, text.charCodeAt(index));
    }
  };

  writeAscii(0, "RIFF");
  view.setUint32(4, 36 + pcmData.length * 2, true);
  writeAscii(8, "WAVE");
  writeAscii(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeAscii(36, "data");
  view.setUint32(40, pcmData.length * 2, true);

  pcmData.forEach((value, index) => {
    view.setInt16(44 + index * 2, value, true);
  });

  return URL.createObjectURL(new Blob([wavBuffer], { type: "audio/wav" }));
}

function ensureRestAudioElement() {
  if (restAudioElement) return restAudioElement;

  if (!restAudioUrl) {
    restAudioUrl = createRestAudioUrl();
  }

  restAudioElement = new Audio(restAudioUrl);
  restAudioElement.preload = "auto";
  restAudioElement.playsInline = true;
  restAudioElement.setAttribute("playsinline", "true");
  restAudioElement.setAttribute("webkit-playsinline", "true");

  return restAudioElement;
}

function clearScheduledRestSound() {
  if (scheduledRestSoundTimeoutId) {
    window.clearTimeout(scheduledRestSoundTimeoutId);
    scheduledRestSoundTimeoutId = null;
  }

  hasScheduledRestSound = false;

  scheduledRestToneNodes.forEach(({ oscillator, gainNode }) => {
    try {
      oscillator.onended = null;
      oscillator.stop();
    } catch (error) {}

    try {
      oscillator.disconnect();
    } catch (error) {}

    try {
      gainNode.disconnect();
    } catch (error) {}
  });

  scheduledRestToneNodes = [];
}

function scheduleRestSound(secondsFromNow) {
  clearScheduledRestSound();

  if (!state.restSoundEnabled || secondsFromNow <= 0) {
    return false;
  }

  primeAudioEngine();
  hasScheduledRestSound = false;

  const prewarmDelay = Math.max(0, Math.round((secondsFromNow - 1) * 1000));
  scheduledRestSoundTimeoutId = window.setTimeout(() => {
    primeAudioEngine();
    scheduledRestSoundTimeoutId = null;
  }, prewarmDelay);

  return true;
}

function primeAudioEngine() {
  if (!state.restSoundEnabled) return;

  const audioElement = ensureRestAudioElement();

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (AudioContextClass) {
    if (!restAudioContext) {
      restAudioContext = new AudioContextClass();
    }

    if (restAudioContext.state === "suspended") {
      restAudioContext.resume().catch(() => {});
    }
  }

  if (audioElement && !restAudioUnlocked) {
    audioElement.volume = 0.001;
    audioElement.currentTime = 0;
    audioElement
      .play()
      .then(() => {
        audioElement.pause();
        audioElement.currentTime = 0;
        audioElement.volume = 1;
        restAudioUnlocked = true;
      })
      .catch(() => {});
  }
}

function playRestSound() {
  if (!state.restSoundEnabled) return;

  primeAudioEngine();
  const audioElement = ensureRestAudioElement();

  const playSynth = () => {
    if (!restAudioContext || restAudioContext.state !== "running") return false;

    const now = restAudioContext.currentTime;
    const notes = [
      { start: 0, freq: 880, duration: 0.12 },
      { start: 0.17, freq: 1174, duration: 0.18 },
    ];

    notes.forEach((note) => {
      const oscillator = restAudioContext.createOscillator();
      const gainNode = restAudioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(note.freq, now + note.start);
      gainNode.gain.setValueAtTime(0.0001, now + note.start);
      gainNode.gain.exponentialRampToValueAtTime(0.18, now + note.start + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + note.start + note.duration);

      oscillator.connect(gainNode);
      gainNode.connect(restAudioContext.destination);
      oscillator.start(now + note.start);
      oscillator.stop(now + note.start + note.duration + 0.04);
    });

    return true;
  };

  if (audioElement) {
    audioElement.pause();
    audioElement.currentTime = 0;
    audioElement.volume = 1;
    audioElement.play().catch(() => {
      if (restAudioContext?.state === "suspended") {
        restAudioContext.resume().then(() => {
          playSynth();
        }).catch(() => {});
        return;
      }
      playSynth();
    });
    return;
  }

  if (restAudioContext?.state === "suspended") {
    restAudioContext.resume().then(() => {
      playSynth();
    }).catch(() => {});
    return;
  }

  playSynth();
}

function vibrateRestAlert() {
  if (!state.restVibrationEnabled) return;
  if (!("vibrate" in navigator)) return;
  navigator.vibrate([180, 70, 180]);
}

// Exact rep targets make the progression logic too binary, so we widen them into small working ranges.
function normalizeRepRange(minRepsValue, maxRepsValue, kind = "isolation", series = "") {
  const minReps = sanitizePositiveInteger(minRepsValue, 10, 1);
  const maxReps = Math.max(
    minReps,
    sanitizePositiveInteger(maxRepsValue ?? minReps, minReps, minReps)
  );

  if (maxReps > minReps) {
    return { minReps, maxReps };
  }

  const seriesLabel = sanitizePlainText(series, "").toLowerCase();
  const rangeWidth =
    kind === "isolation" || seriesLabel.includes("activation") ? 3 : 2;

  return {
    minReps,
    maxReps: minReps + rangeWidth,
  };
}

function normalizeProgramEntry(entry, fallback = {}) {
  const kind = ["barbell", "machine", "dumbbell", "isolation"].includes(entry?.kind)
    ? entry.kind
    : fallback.kind || "isolation";
  const series = sanitizePlainText(entry?.series, fallback.series || "Serie 1");
  const { minReps, maxReps } = normalizeRepRange(
    entry?.minReps ?? fallback.minReps ?? 10,
    entry?.maxReps ?? fallback.maxReps ?? entry?.minReps ?? fallback.minReps ?? 10,
    kind,
    series
  );
  const defaultLoad = sanitizeLoadNumber(entry?.defaultLoad, fallback.defaultLoad ?? null);
  const loadLabel = sanitizePlainText(
    entry?.loadLabel,
    fallback.loadLabel || (isNumericLoad(defaultLoad) ? `${defaultLoad} kg` : "Charge libre")
  );

  return {
    exercise: sanitizePlainText(entry?.exercise, fallback.exercise || "Nouvel exercice"),
    kind,
    series,
    targetLabel: formatTargetLabelFromRange(minReps, maxReps),
    minReps,
    maxReps,
    rest: sanitizePositiveInteger(entry?.rest, fallback.rest ?? 60, 0),
    defaultLoad,
    loadLabel,
    ...(entry?.fixedLoad === true ? { fixedLoad: true } : {}),
    ...(entry?.trackingSeries ? { trackingSeries: sanitizePlainText(entry.trackingSeries, series) } : {}),
  };
}

function sanitizeProgram(program) {
  const nextProgram = {};

  getProgramDayKeys(program).forEach((day) => {
    const fallbackEntries = Array.isArray(PROGRAM[day]) ? PROGRAM[day] : Array.isArray(program?.[day]) ? program[day] : [];
    const sourceEntries = ensureActivationSeriesForDay(
      day,
      Array.isArray(program?.[day]) ? program[day] : fallbackEntries
    );
    nextProgram[day] = sourceEntries.map((entry, index) =>
      normalizeProgramEntry(entry, fallbackEntries[index] || fallbackEntries[fallbackEntries.length - 1] || {})
    );
  });

  return nextProgram;
}

function getProgramEntryKey(entry, day = state.day) {
  return buildExerciseKey(day, entry.exercise, entry.trackingSeries || entry.series);
}

function getFixedExerciseEntries(entry, day = entry?.day || state.day) {
  if (!entry || isActivationEntry(entry)) return [];
  const rows = day === state.day ? getExercises() : state.program[day] || [];
  return rows.filter((item) => !isActivationEntry(item)
    && item.exercise === entry.exercise && item.kind === entry.kind);
}

function convertFixedLoadProgram(program, exerciseData = {}) {
  return Object.fromEntries(Object.entries(program).map(([day, entries]) => {
    const groups = new Map();
    entries.forEach((entry) => {
      if (isActivationEntry(entry)) return;
      const key = JSON.stringify([entry.exercise, entry.kind]);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(entry);
    });
    const replacements = new Map();
    for (const group of groups.values()) {
      if (group.every((entry) => entry.fixedLoad)) {
        group.forEach((entry, index) => {
          if (entry.series !== `Serie ${index + 1}`) replacements.set(entry, {
            ...entry, trackingSeries: entry.trackingSeries || entry.series, series: `Serie ${index + 1}`,
          });
        });
        continue;
      }
      const settings = (entry) => exerciseData[getProgramEntryKey(entry, day)]
        || { load: entry.defaultLoad, loadLabel: entry.loadLabel };
      const loaded = group.filter((entry) => isNumericLoad(settings(entry).load))
        .sort((a, b) => settings(a).load - settings(b).load);
      const reference = group.find((entry) => /back-?off/i.test(entry.series)) || loaded[0] || group[0];
      const base = settings(loaded[0] || reference);
      group.forEach((entry, index) => replacements.set(entry, {
        ...entry, fixedLoad: true,
        // Keep the old slot key so charts and completed Top Set/Back-off records remain intact.
        trackingSeries: entry.trackingSeries || entry.series,
        series: `Serie ${index + 1}`,
        minReps: reference.minReps, maxReps: reference.maxReps,
        targetLabel: formatTargetLabelFromRange(reference.minReps, reference.maxReps),
        defaultLoad: base.load,
        loadLabel: isNumericLoad(base.load) ? `${base.load} kg` : base.loadLabel,
      }));
    }
    return [day, entries.map((entry) => replacements.get(entry) || entry)];
  }));
}

function prepareFixedLoadProgram() {
  if (hasWorkoutInProgress()) return;
  const previous = state.program;
  const changedGroups = new Set(Object.entries(previous).flatMap(([day, entries]) =>
    entries.filter((entry) => !isActivationEntry(entry) && !entry.fixedLoad)
      .map((entry) => getLoadEquipmentKey(entry, day))));
  state.program = convertFixedLoadProgram(previous, state.exerciseData);
  for (const [day, entries] of Object.entries(state.program)) {
    entries.forEach((entry) => {
      if (!entry.fixedLoad || !changedGroups.has(getLoadEquipmentKey(entry, day))) return;
      state.exerciseData[getProgramEntryKey(entry, day)] = {
        load: entry.defaultLoad, loadLabel: entry.loadLabel, deload: false,
      };
    });
  }
}

function getSettingsForEntry(entry, day = state.day) {
  const candidates = (entry.fixedLoad ? getFixedExerciseEntries(entry, day) : [entry])
    .map((item) => state.exerciseData[getProgramEntryKey(item, day)]).filter(Boolean);
  const numeric = candidates.filter((item) => isNumericLoad(item.load)).sort((a, b) => a.load - b.load);
  const settings = numeric[0] || candidates[0] || {
    load: entry.defaultLoad, loadLabel: entry.loadLabel, deload: false,
  };
  const equipment = getLoadEquipment(entry, day);
  if (equipment.profile === "ft2-stack") {
    const loads = getFt2ColumnLoads();
    const isColumnLoad = (load) => loads.some((option) => option.load === load);
    if (equipment.ft2ColumnConfirmed && isColumnLoad(settings.load)) return settings;
    // Do not infer a column weight from an old combined or cable-resistance value.
    const keys = new Set((entry.fixedLoad ? getFixedExerciseEntries(entry, day) : [entry])
      .map((item) => getProgramEntryKey(item, day)));
    const lastColumn = state.history.find((item) => keys.has(item.key)
      && item.loadEquipment?.profile === "ft2-stack" && isColumnLoad(item.load));
    const load = lastColumn?.load ?? loads[0].load;
    return { load, loadLabel: `${load} kg`, deload: false };
  }
  if (!isNumericLoad(settings.load)) {
    const load = equipment.profile === "dumbbell" ? DUMBBELL_MIN_KG
      : equipment.profile === "barbell" ? equipment.barWeight : null;
    return load === null ? settings : { load, loadLabel: `${load} kg`, deload: false };
  }
  if (equipment.profile !== "dumbbell") return settings;
  // Offer a real, conservative working weight without rewriting training history.
  const load = roundDumbbellLoadDown(settings.load);
  return { ...settings, load, loadLabel: `${load} kg` };
}

function setExerciseLoad(entry, settings, day = entry?.day || state.day, data = state.exerciseData) {
  const group = entry.fixedLoad ? getFixedExerciseEntries(entry, day) : [entry];
  group.forEach((item) => { data[getProgramEntryKey(item, day)] = { ...settings }; });
}

function sanitizeFixedProgression(value) {
  if (!value || value.version !== 1 || typeof value.sessionId !== "string"
    || !value.sessionId || value.sessionId.length > 100
    || typeof value.groupKey !== "string" || !value.groupKey || value.groupKey.length > 500
    || !Array.isArray(value.slotKeys)
    || !value.slotKeys.length || value.slotKeys.length > 200
    || !value.slotKeys.every((key) => typeof key === "string" && key.length <= 500)
    || new Set(value.slotKeys).size !== value.slotKeys.length) return null;
  // These are internal identifiers, not HTML. Preserve JSON quotes across save/reload.
  return { version: 1, sessionId: value.sessionId,
    groupKey: value.groupKey, slotKeys: value.slotKeys.slice(),
    load: sanitizeLoadNumber(value.load, null),
    minReps: sanitizePositiveInteger(value.minReps, 1, 1),
    maxReps: sanitizePositiveInteger(value.maxReps, 1, 1) };
}

function getFixedProgressionSnapshot(active) {
  if (!active?.fixedLoad || isActivationEntry(active)) return null;
  const groupKey = getLoadEquipmentKey(active);
  const previous = state.pendingSession.find((entry) => entry.fixedProgression?.groupKey === groupKey);
  if (previous) return previous.fixedProgression;
  return { version: 1, sessionId: state.workoutStartedAt || "preview", groupKey,
    slotKeys: getFixedExerciseEntries(active).map((entry) => getProgramEntryKey(entry)),
    load: getSettingsForEntry(active).load, minReps: active.minReps, maxReps: active.maxReps };
}

function getFixedProgressionResult(entry, records = []) {
  const plan = sanitizeFixedProgression(entry.fixedProgression);
  const hold = { type: "hold", load: plan?.load ?? entry.load, reached: 0, total: plan?.slotKeys.length || 0 };
  if (!plan) return hold;
  const group = records.filter((item) => item.fixedLoad && item.fixedProgression?.sessionId === plan.sessionId
    && item.fixedProgression?.groupKey === plan.groupKey);
  const equipment = JSON.stringify(sanitizeLoadEquipment(entry.loadEquipment));
  const matches = (item) => item.load === plan.load && item.minReps === plan.minReps
    && item.maxReps === plan.maxReps && item.reps >= plan.maxReps && !(item.rpe >= 9.5)
    && JSON.stringify(sanitizeLoadEquipment(item.loadEquipment)) === equipment
    && JSON.stringify(sanitizeFixedProgression(item.fixedProgression)) === JSON.stringify(plan);
  const reached = plan.slotKeys.filter((key) => {
    const slots = group.filter((item) => item.key === key);
    return slots.length === 1 && matches(slots[0]);
  }).length;
  const complete = reached === plan.slotKeys.length && group.length === plan.slotKeys.length;
  const next = complete && isNumericLoad(plan.load)
    ? getSteppedLoad(plan.load, "up", entry, sanitizeLoadEquipment(entry.loadEquipment)) : plan.load;
  return { ...hold, reached, load: next, type: next > plan.load ? "progress" : "hold" };
}

function isTemporaryExerciseSwap(entry, day = entry?.day || state.day) {
  if (day !== state.day) return false;
  const key = entry.key || getProgramEntryKey(entry, day);
  return Object.values(state.workoutSwaps).some((item) => getProgramEntryKey(item, day) === key);
}

function isCurrentFixedPlan(entry) {
  if (isTemporaryExerciseSwap(entry)) return false;
  const plan = entry.fixedProgression;
  const group = getFixedExerciseEntries(entry, entry.day);
  return Boolean(plan && group.length && group.every((item) => item.fixedLoad
    && item.minReps === plan.minReps && item.maxReps === plan.maxReps)
    && JSON.stringify(group.map((item) => getProgramEntryKey(item, entry.day)).sort())
      === JSON.stringify(plan.slotKeys.slice().sort())
    && JSON.stringify(getLoadEquipment(group[0], entry.day))
      === JSON.stringify(sanitizeLoadEquipment(entry.loadEquipment)));
}

function createTemplateEntry(exercise, kind, series, minReps, maxReps, defaultLoad = null, loadLabel = "") {
  const normalizedKind = ["barbell", "machine", "dumbbell", "isolation"].includes(kind)
    ? kind
    : "isolation";
  const normalizedSeries = sanitizePlainText(series, "Serie 1");
  const normalizedExercise = sanitizePlainText(exercise, "Nouvel exercice");
  const normalizedRange = normalizeRepRange(minReps, maxReps, normalizedKind, normalizedSeries);

  return {
    exercise: normalizedExercise,
    kind: normalizedKind,
    series: normalizedSeries,
    minReps: normalizedRange.minReps,
    maxReps: normalizedRange.maxReps,
    defaultLoad,
    loadLabel: loadLabel || (isNumericLoad(defaultLoad) ? `${defaultLoad} kg` : "Charge libre"),
  };
}

function createStraightSets(exercise, kind, count, minReps, maxReps, defaultLoad = null, loadLabel = "", prefix = "Serie") {
  return Array.from({ length: count }, (_, index) =>
    createTemplateEntry(exercise, kind, `${prefix} ${index + 1}`, minReps, maxReps, defaultLoad, loadLabel)
  );
}

function createTopBackoffSets(
  exercise,
  kind,
  topMin,
  topMax,
  topLoad,
  topLabel,
  backoffCount,
  backoffMin,
  backoffMax,
  backoffLoad,
  backoffLabel
) {
  return [
    createTemplateEntry(exercise, kind, "Top Set", topMin, topMax, topLoad, topLabel),
    ...Array.from({ length: backoffCount }, (_, index) =>
      createTemplateEntry(
        exercise,
        kind,
        `Back-off ${index + 1}`,
        backoffMin,
        backoffMax,
        backoffLoad,
        backoffLabel
      )
    ),
  ];
}

function finalizeTemplateProgram(program) {
  return convertFixedLoadProgram(applyRecommendedRestProfile(sanitizeProgram(program)));
}

function buildFullBodyA() {
  return [
    ...createStraightSets("Developpe couche", "barbell", 3, 6, 8, 60, "60 kg"),
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Squat halteres", "dumbbell", 3, 8, 12, 30, "30 kg"),
    ...createStraightSets("Incline halteres", "dumbbell", 2, 8, 12, 26, "26 kg"),
    ...createStraightSets("Leg curl", "machine", 2, 10, 12, 35, "35 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12, 25, "25 kg"),
  ];
}

function buildFullBodyB() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Rowing haltere", "dumbbell", 3, 8, 12, 32, "32 kg"),
    ...createStraightSets("Hip thrust", "barbell", 3, 10, 12, 60, "60 kg"),
    ...createStraightSets("Fentes", "dumbbell", 2, 10, 10, 20, "20 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 2, 12, 15, 15, "15 kg"),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 12, null, "leger"),
    ...createStraightSets("Mollets", "isolation", 3, 15, 20, null, "Pdc ou charge"),
  ];
}

function buildFullBodyC() {
  return [
    ...createStraightSets("Developpe couche", "barbell", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Tirage horizontal", "machine", 3, 10, 12, 50, "50 kg"),
    ...createStraightSets("Hip thrust", "barbell", 2, 10, 12, 60, "60 kg"),
    ...createStraightSets("Leg curl", "machine", 2, 12, 12, 35, "35 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 3, 15, 20, 6, "6-7 kg"),
    ...createStraightSets("Curl bras", "isolation", 2, 12, 12, null, "modere"),
    ...createStraightSets("Triceps bras", "isolation", 2, 12, 12, null, "modere"),
  ];
}

function buildFullBodyD() {
  return [
    ...createStraightSets("Incline halteres", "dumbbell", 3, 8, 12, 26, "26 kg"),
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 12, 56, "56 kg"),
    ...createStraightSets("Squat halteres", "dumbbell", 3, 8, 12, 30, "30 kg"),
    ...createStraightSets("Leg curl", "machine", 2, 12, 12, 35, "35 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 15, 6, "6 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12, 25, "25 kg"),
  ];
}

function buildUpperA() {
  return [
    ...createStraightSets("Developpe couche", "barbell", 3, 6, 8, 60, "60 kg"),
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Incline halteres", "dumbbell", 2, 8, 12, 26, "26 kg"),
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12, 45, "45 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 3, 15, 20, 6, "6-7 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12, 25, "25 kg"),
  ];
}

function buildUpperB() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Tirage horizontal", "machine", 3, 10, 12, 50, "50 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 2, 12, 15, 15, "15 kg"),
    ...createStraightSets("Rowing haltere", "dumbbell", 3, 8, 12, 32, "32 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 15, 6, "6 kg"),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 12, null, "leger"),
    ...createStraightSets("Triceps bras", "isolation", 2, 12, 12, null, "modere"),
  ];
}

function buildLowerA() {
  return [
    ...createStraightSets("Squat halteres", "dumbbell", 4, 8, 12, 30, "30 kg"),
    ...createStraightSets("Fentes", "dumbbell", 2, 10, 10, 20, "20 kg"),
    ...createStraightSets("Leg curl", "machine", 3, 12, 12, 35, "35 kg"),
    ...createStraightSets("Hip thrust", "barbell", 2, 10, 12, 60, "60 kg"),
    ...createStraightSets("Mollets", "isolation", 3, 15, 20, null, "Pdc ou charge"),
  ];
}

function buildLowerB() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 3, 10, 12, 60, "60 kg"),
    ...createStraightSets("Squat halteres", "dumbbell", 3, 8, 12, 30, "30 kg"),
    ...createStraightSets("Leg curl", "machine", 3, 12, 12, 35, "35 kg"),
    ...createStraightSets("Fentes", "dumbbell", 2, 10, 10, 20, "20 kg"),
    ...createStraightSets("Mollets", "isolation", 4, 15, 20, null, "Pdc ou charge"),
  ];
}

function buildPushA() {
  return [
    ...createTopBackoffSets("Developpe couche", "barbell", 6, 8, 65, "65 kg", 3, 8, 10, 58, "58 kg"),
    ...createTopBackoffSets("Incline halteres", "dumbbell", 6, 10, 30, "30 kg", 2, 8, 12, 26, "26 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 3, 15, 20, 7, "7 kg"),
    ...createStraightSets("Developpe epaules", "dumbbell", 2, 8, 10, 20, "20 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 3, 10, 12, 25, "25 kg"),
  ];
}

function buildPushB() {
  return [
    ...createTopBackoffSets("Incline halteres", "dumbbell", 6, 10, 30, "30 kg", 3, 8, 12, 26, "26 kg"),
    ...createStraightSets("Developpe couche", "barbell", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 3, 15, 20, 7, "7 kg"),
    ...createStraightSets("Triceps bras", "isolation", 3, 12, 12, null, "modere"),
  ];
}

function buildPullA() {
  return [
    ...createTopBackoffSets("Tirage vertical", "machine", 6, 10, 62, "62 kg", 3, 10, 12, 56, "56 kg"),
    ...createTopBackoffSets("Rowing haltere", "dumbbell", 8, 8, 36, "36 kg", 3, 10, 12, 32, "32 kg"),
    ...createStraightSets("Rowing poulie", "machine", 3, 12, 12, 45, "45 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 3, 10, 12, 12, "12 kg"),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 12, null, "leger"),
  ];
}

function buildPullB() {
  return [
    ...createStraightSets("Tirage horizontal", "machine", 3, 10, 12, 50, "50 kg"),
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 12, 56, "56 kg"),
    ...createStraightSets("Rowing haltere", "dumbbell", 3, 8, 12, 32, "32 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 15, 6, "6 kg"),
    ...createStraightSets("Curl bras", "isolation", 3, 12, 12, null, "modere"),
  ];
}

function buildLegsA() {
  return [
    ...createStraightSets("Squat halteres", "dumbbell", 4, 8, 12, 30, "30 kg"),
    ...createStraightSets("Fentes", "dumbbell", 3, 10, 10, 20, "20 kg"),
    ...createStraightSets("Hip thrust", "barbell", 3, 10, 12, 60, "60 kg"),
    ...createStraightSets("Leg curl", "machine", 3, 12, 12, 35, "35 kg"),
    ...createStraightSets("Mollets", "isolation", 3, 15, 20, null, "Pdc ou charge"),
  ];
}

function buildLegsB() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 3, 10, 12, 60, "60 kg"),
    ...createStraightSets("Squat halteres", "dumbbell", 3, 8, 12, 30, "30 kg"),
    ...createStraightSets("Fentes", "dumbbell", 2, 10, 10, 20, "20 kg"),
    ...createStraightSets("Leg curl", "machine", 3, 12, 12, 35, "35 kg"),
    ...createStraightSets("Mollets", "isolation", 4, 15, 20, null, "Pdc ou charge"),
  ];
}

function buildArmsDay() {
  return [
    ...createStraightSets("Curl incline", "dumbbell", 3, 10, 12, 12, "12 kg"),
    ...createStraightSets("Curl poulie", "isolation", 3, 12, 12, null, "leger"),
    ...createStraightSets("Curl bras", "isolation", 2, 12, 12, null, "modere"),
    ...createStraightSets("Triceps poulie", "isolation", 3, 10, 12, 25, "25 kg"),
    ...createStraightSets("Triceps bras", "isolation", 3, 12, 12, null, "modere"),
  ];
}

function buildChestDay() {
  return [
    ...createTopBackoffSets("Developpe couche", "barbell", 6, 8, 65, "65 kg", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Incline halteres", "dumbbell", 3, 8, 12, 26, "26 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 3, 12, 15, 15, "15 kg"),
    ...createStraightSets("Developpe epaules", "dumbbell", 2, 8, 10, 20, "20 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12, 25, "25 kg"),
  ];
}

function buildBackDay() {
  return [
    ...createTopBackoffSets("Tirage vertical", "machine", 6, 10, 62, "62 kg", 3, 10, 12, 56, "56 kg"),
    ...createStraightSets("Rowing haltere", "dumbbell", 3, 8, 12, 32, "32 kg"),
    ...createStraightSets("Rowing poulie", "machine", 3, 12, 12, 45, "45 kg"),
    ...createStraightSets("Pullover poulie", "isolation", 2, 15, 15, 20, "20 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12, 12, "12 kg"),
  ];
}

function buildShouldersDay() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 4, 15, 20, 7, "7 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 15, 6, "6 kg"),
    ...createStraightSets("Triceps bras", "isolation", 2, 12, 12, null, "modere"),
  ];
}

function buildChestBackA() {
  return [
    ...createStraightSets("Developpe couche", "barbell", 3, 6, 8, 60, "60 kg"),
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Incline halteres", "dumbbell", 2, 8, 12, 26, "26 kg"),
    ...createStraightSets("Rowing poulie", "machine", 2, 10, 12, 45, "45 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 2, 12, 15, 15, "15 kg"),
  ];
}

function buildChestBackB() {
  return [
    ...createStraightSets("Incline halteres", "dumbbell", 3, 8, 12, 26, "26 kg"),
    ...createStraightSets("Tirage horizontal", "machine", 3, 10, 12, 50, "50 kg"),
    ...createStraightSets("Developpe couche", "barbell", 2, 8, 10, 58, "58 kg"),
    ...createStraightSets("Rowing haltere", "dumbbell", 2, 8, 12, 32, "32 kg"),
    ...createStraightSets("Pullover poulie", "isolation", 2, 15, 15, 20, "20 kg"),
  ];
}

function buildShouldersArmsA() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 4, 15, 20, 7, "7 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 15, 6, "6 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 3, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 3, 10, 12, 25, "25 kg"),
  ];
}

function buildShouldersArmsB() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 2, 8, 10, 20, "20 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 4, 15, 20, 7, "7 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 15, 6, "6 kg"),
    ...createStraightSets("Curl poulie", "isolation", 3, 12, 12, null, "leger"),
    ...createStraightSets("Triceps bras", "isolation", 3, 12, 12, null, "modere"),
  ];
}

function buildFullBodyPrimeA() {
  return [
    ...createStraightSets("Developpe couche", "barbell", 3, 6, 8, 60, "60 kg"),
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Souleve de terre roumain", "barbell", 3, 8, 10, 70, "70 kg"),
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 12, 90, "90 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 2, 15, 20, 7, "7 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12, 25, "25 kg"),
  ];
}

function buildFullBodyPrimeB() {
  return [
    ...createStraightSets("Incline halteres", "dumbbell", 3, 8, 10, 28, "28 kg"),
    ...createStraightSets("Rowing poulie", "machine", 3, 8, 12, 45, "45 kg"),
    ...createStraightSets("Squat halteres", "dumbbell", 3, 8, 12, 30, "30 kg"),
    ...createStraightSets("Leg curl", "machine", 3, 10, 12, 35, "35 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 2, 12, 15, 15, "15 kg"),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 15, null, "leger"),
    ...createStraightSets("Mollets", "isolation", 3, 12, 20, null, "Pdc ou charge"),
  ];
}

function buildFullBodyPrimeC() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Tirage horizontal", "machine", 3, 8, 12, 50, "50 kg"),
    ...createStraightSets("Hip thrust", "barbell", 3, 8, 12, 60, "60 kg"),
    ...createStraightSets("Fentes", "dumbbell", 2, 10, 10, 20, "20 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 20, 6, "6 kg"),
    ...createStraightSets("Curl bras", "isolation", 2, 10, 12, null, "modere"),
    ...createStraightSets("Triceps bras", "isolation", 2, 10, 12, null, "modere"),
  ];
}

function buildFullBodyPrimeD() {
  return [
    ...createStraightSets("Presse poitrine", "machine", 3, 8, 10, 55, "55 kg"),
    ...createStraightSets("Tirage vertical prise neutre", "machine", 3, 8, 10, 56, "56 kg"),
    ...createStraightSets("Souleve de terre roumain", "barbell", 3, 8, 10, 70, "70 kg"),
    ...createStraightSets("Leg extension", "machine", 2, 12, 15, 40, "40 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 2, 15, 20, 7, "7 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12, 25, "25 kg"),
  ];
}

function buildUpperPrimeA() {
  return [
    ...createStraightSets("Developpe couche", "barbell", 3, 6, 8, 60, "60 kg"),
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Incline halteres", "dumbbell", 3, 8, 10, 28, "28 kg"),
    ...createStraightSets("Rowing poulie", "machine", 3, 8, 12, 45, "45 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 2, 15, 20, 7, "7 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12, 25, "25 kg"),
  ];
}

function buildUpperPrimeB() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Tirage horizontal", "machine", 3, 8, 12, 50, "50 kg"),
    ...createStraightSets("Presse poitrine", "machine", 3, 8, 10, 55, "55 kg"),
    ...createStraightSets("Rowing chest support", "machine", 3, 10, 12, 45, "45 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 20, 6, "6 kg"),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 15, null, "leger"),
    ...createStraightSets("Triceps bras", "isolation", 2, 12, 15, null, "modere"),
  ];
}

function buildUpperPrimeC() {
  return [
    ...createStraightSets("Incline halteres", "dumbbell", 3, 8, 10, 28, "28 kg"),
    ...createStraightSets("Tirage vertical prise neutre", "machine", 3, 8, 10, 56, "56 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 2, 12, 15, 15, "15 kg"),
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12, 45, "45 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 3, 15, 20, 7, "7 kg"),
    ...createStraightSets("Curl marteau", "dumbbell", 2, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 2, 12, 15, 25, "25 kg"),
  ];
}

function buildLowerPrimeA() {
  return [
    ...createStraightSets("Squat halteres", "dumbbell", 4, 8, 12, 30, "30 kg"),
    ...createStraightSets("Souleve de terre roumain", "barbell", 3, 8, 10, 70, "70 kg"),
    ...createStraightSets("Fentes", "dumbbell", 2, 10, 10, 20, "20 kg"),
    ...createStraightSets("Leg curl", "machine", 3, 10, 12, 35, "35 kg"),
    ...createStraightSets("Mollets", "isolation", 4, 12, 20, null, "Pdc ou charge"),
  ];
}

function buildLowerPrimeB() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 3, 8, 12, 60, "60 kg"),
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 12, 90, "90 kg"),
    ...createStraightSets("Leg extension", "machine", 2, 12, 15, 40, "40 kg"),
    ...createStraightSets("Leg curl", "machine", 3, 10, 12, 35, "35 kg"),
    ...createStraightSets("Mollets", "isolation", 4, 12, 20, null, "Pdc ou charge"),
  ];
}

function buildLowerPrimeC() {
  return [
    ...createStraightSets("Squat halteres", "dumbbell", 3, 8, 12, 30, "30 kg"),
    ...createStraightSets("Souleve de terre roumain", "barbell", 3, 8, 10, 70, "70 kg"),
    ...createStraightSets("Fentes", "dumbbell", 2, 10, 10, 20, "20 kg"),
    ...createStraightSets("Leg curl", "machine", 2, 12, 15, 35, "35 kg"),
    ...createStraightSets("Mollets", "isolation", 4, 15, 20, null, "Pdc ou charge"),
  ];
}

function buildPushPrimeA() {
  return [
    ...createTopBackoffSets("Developpe couche", "barbell", 6, 8, 65, "65 kg", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Incline halteres", "dumbbell", 3, 8, 10, 28, "28 kg"),
    ...createStraightSets("Presse poitrine", "machine", 2, 10, 12, 55, "55 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 3, 15, 20, 7, "7 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 3, 10, 12, 25, "25 kg"),
  ];
}

function buildPushPrimeB() {
  return [
    ...createTopBackoffSets("Incline halteres", "dumbbell", 6, 10, 30, "30 kg", 2, 8, 12, 26, "26 kg"),
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 2, 12, 15, 15, "15 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 3, 15, 20, 7, "7 kg"),
    ...createStraightSets("Triceps bras", "isolation", 3, 12, 15, null, "modere"),
  ];
}

function buildPullPrimeA() {
  return [
    ...createTopBackoffSets("Tirage vertical", "machine", 6, 10, 62, "62 kg", 3, 10, 12, 56, "56 kg"),
    ...createStraightSets("Rowing chest support", "machine", 3, 8, 12, 45, "45 kg"),
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12, 45, "45 kg"),
    ...createStraightSets("Pullover poulie", "isolation", 2, 12, 15, 20, "20 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 3, 10, 12, 12, "12 kg"),
  ];
}

function buildPullPrimeB() {
  return [
    ...createStraightSets("Tirage horizontal", "machine", 3, 8, 12, 50, "50 kg"),
    ...createStraightSets("Tirage vertical prise neutre", "machine", 3, 8, 10, 56, "56 kg"),
    ...createStraightSets("Rowing haltere", "dumbbell", 3, 8, 12, 32, "32 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 20, 6, "6 kg"),
    ...createStraightSets("Curl poulie", "isolation", 3, 12, 15, null, "leger"),
  ];
}

function buildLegsPrimeA() {
  return [
    ...createStraightSets("Squat halteres", "dumbbell", 4, 8, 12, 30, "30 kg"),
    ...createStraightSets("Souleve de terre roumain", "barbell", 3, 8, 10, 70, "70 kg"),
    ...createStraightSets("Fentes", "dumbbell", 2, 10, 10, 20, "20 kg"),
    ...createStraightSets("Leg curl", "machine", 3, 10, 12, 35, "35 kg"),
    ...createStraightSets("Mollets", "isolation", 4, 12, 20, null, "Pdc ou charge"),
  ];
}

function buildLegsPrimeB() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 3, 8, 12, 60, "60 kg"),
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 12, 90, "90 kg"),
    ...createStraightSets("Leg extension", "machine", 2, 12, 15, 40, "40 kg"),
    ...createStraightSets("Leg curl", "machine", 3, 10, 12, 35, "35 kg"),
    ...createStraightSets("Mollets", "isolation", 4, 12, 20, null, "Pdc ou charge"),
  ];
}

function buildArmsPrimeDay() {
  return [
    ...createStraightSets("Curl incline", "dumbbell", 3, 10, 12, 12, "12 kg"),
    ...createStraightSets("Curl poulie", "isolation", 3, 12, 15, null, "leger"),
    ...createStraightSets("Curl marteau", "dumbbell", 2, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 3, 10, 12, 25, "25 kg"),
    ...createStraightSets("Extension triceps haltere", "dumbbell", 2, 10, 12, 16, "16 kg"),
    ...createStraightSets("Triceps bras", "isolation", 2, 12, 15, null, "modere"),
  ];
}

function buildChestPrimeDay() {
  return [
    ...createTopBackoffSets("Developpe couche", "barbell", 6, 8, 65, "65 kg", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Incline halteres", "dumbbell", 3, 8, 10, 28, "28 kg"),
    ...createStraightSets("Presse poitrine", "machine", 3, 8, 10, 55, "55 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 2, 12, 15, 15, "15 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12, 25, "25 kg"),
  ];
}

function buildBackPrimeDay() {
  return [
    ...createTopBackoffSets("Tirage vertical", "machine", 6, 10, 62, "62 kg", 3, 10, 12, 56, "56 kg"),
    ...createStraightSets("Rowing chest support", "machine", 3, 8, 12, 45, "45 kg"),
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12, 45, "45 kg"),
    ...createStraightSets("Pullover poulie", "isolation", 2, 12, 15, 20, "20 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12, 12, "12 kg"),
  ];
}

function buildShouldersPrimeDay() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 4, 15, 20, 7, "7 kg"),
    ...createStraightSets("Oiseau", "isolation", 4, 15, 20, 6, "6 kg"),
    ...createStraightSets("Face pull", "isolation", 3, 12, 15, null, "modere"),
  ];
}

function buildChestBackPrimeA() {
  return [
    ...createStraightSets("Developpe couche", "barbell", 3, 6, 8, 60, "60 kg"),
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 10, 58, "58 kg"),
    ...createStraightSets("Incline halteres", "dumbbell", 3, 8, 10, 28, "28 kg"),
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12, 45, "45 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 2, 12, 15, 15, "15 kg"),
    ...createStraightSets("Pullover poulie", "isolation", 2, 12, 15, 20, "20 kg"),
  ];
}

function buildChestBackPrimeB() {
  return [
    ...createStraightSets("Presse poitrine", "machine", 3, 8, 10, 55, "55 kg"),
    ...createStraightSets("Tirage horizontal", "machine", 3, 8, 12, 50, "50 kg"),
    ...createStraightSets("Incline halteres", "dumbbell", 2, 8, 10, 28, "28 kg"),
    ...createStraightSets("Rowing chest support", "machine", 3, 10, 12, 45, "45 kg"),
    ...createStraightSets("Ecarte poulie", "isolation", 2, 12, 15, 15, "15 kg"),
    ...createStraightSets("Tirage vertical prise neutre", "machine", 2, 8, 10, 56, "56 kg"),
  ];
}

function buildShouldersArmsPrimeA() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10, 20, "20 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 4, 15, 20, 7, "7 kg"),
    ...createStraightSets("Oiseau", "isolation", 3, 15, 20, 6, "6 kg"),
    ...createStraightSets("Curl incline", "dumbbell", 3, 10, 12, 12, "12 kg"),
    ...createStraightSets("Triceps poulie", "isolation", 3, 10, 12, 25, "25 kg"),
  ];
}

function buildShouldersArmsPrimeB() {
  return [
    ...createStraightSets("Developpe epaules", "dumbbell", 2, 8, 10, 20, "20 kg"),
    ...createStraightSets("Elevations laterales", "isolation", 4, 15, 20, 7, "7 kg"),
    ...createStraightSets("Face pull", "isolation", 3, 12, 15, null, "modere"),
    ...createStraightSets("Curl poulie", "isolation", 3, 12, 15, null, "leger"),
    ...createStraightSets("Triceps bras", "isolation", 3, 12, 15, null, "modere"),
  ];
}

function buildObjectiveFullA() {
  return [
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 14),
    ...createStraightSets("Hip thrust", "barbell", 3, 8, 12),
    ...createStraightSets("Tirage vertical", "machine", 3, 10, 12),
    ...createStraightSets("Chest press", "machine", 3, 10, 12),
    ...createStraightSets("Leg curl", "machine", 2, 12, 15),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 15),
  ];
}

function buildObjectiveFullB() {
  return [
    ...createStraightSets("Romanian deadlift", "barbell", 3, 8, 10),
    ...createStraightSets("Fentes arriere", "dumbbell", 3, 10, 12),
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12),
    ...createStraightSets("Developpe incline machine", "machine", 3, 10, 12),
    ...createStraightSets("Elevations laterales", "isolation", 2, 15, 20),
    ...createStraightSets("Triceps poulie", "isolation", 2, 12, 15),
  ];
}

function buildObjectiveFullC() {
  return [
    ...createStraightSets("Goblet squat a box", "dumbbell", 3, 10, 12),
    ...createStraightSets("Hip thrust", "barbell", 3, 10, 12),
    ...createStraightSets("Tirage horizontal", "machine", 3, 10, 12),
    ...createStraightSets("Chest press", "machine", 3, 10, 12),
    ...createStraightSets("Abduction machine", "isolation", 2, 15, 20),
    ...createStraightSets("Mollets", "isolation", 2, 15, 20),
  ];
}

function buildObjectiveLowerA() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 4, 8, 12),
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 14),
    ...createStraightSets("Bulgarian split squat", "dumbbell", 3, 8, 10),
    ...createStraightSets("Leg curl", "machine", 3, 10, 15),
    ...createStraightSets("Mollets", "isolation", 3, 15, 20),
  ];
}

function buildObjectiveUpperA() {
  return [
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 12),
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12),
    ...createStraightSets("Chest press", "machine", 3, 8, 12),
    ...createStraightSets("Elevations laterales", "isolation", 3, 15, 20),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12),
  ];
}

function buildObjectiveLowerB() {
  return [
    ...createStraightSets("Romanian deadlift", "barbell", 3, 8, 10),
    ...createStraightSets("Fentes arriere", "dumbbell", 3, 10, 12),
    ...createStraightSets("Leg extension", "machine", 2, 12, 15),
    ...createStraightSets("Abduction machine", "isolation", 3, 15, 20),
    ...createStraightSets("Leg curl", "machine", 2, 12, 15),
  ];
}

function buildObjectiveUpperB() {
  return [
    ...createStraightSets("Tirage horizontal", "machine", 3, 10, 12),
    ...createStraightSets("Developpe incline machine", "machine", 3, 8, 12),
    ...createStraightSets("Rowing haltere", "dumbbell", 3, 8, 12),
    ...createStraightSets("Oiseau", "isolation", 2, 15, 20),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 15),
    ...createStraightSets("Extension triceps corde", "isolation", 2, 10, 12),
  ];
}

function buildObjectiveGlutesFinish() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 4, 8, 12),
    ...createStraightSets("Abduction machine", "isolation", 3, 15, 20),
    ...createStraightSets("Leg curl", "machine", 3, 12, 15),
    ...createStraightSets("Mollets", "isolation", 2, 15, 20),
  ];
}

function buildKneeFriendlyFullA() {
  return [
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 14),
    ...createStraightSets("Hip thrust", "barbell", 3, 8, 12),
    ...createStraightSets("Tirage vertical", "machine", 3, 10, 12),
    ...createStraightSets("Chest press", "machine", 3, 10, 12),
    ...createStraightSets("Leg curl", "machine", 3, 12, 15),
  ];
}

function buildKneeFriendlyFullB() {
  return [
    ...createStraightSets("Romanian deadlift", "barbell", 3, 8, 10),
    ...createStraightSets("Split squat assiste", "dumbbell", 3, 10, 12),
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12),
    ...createStraightSets("Developpe incline machine", "machine", 3, 10, 12),
    ...createStraightSets("Abduction machine", "isolation", 3, 15, 20),
  ];
}

function buildKneeFriendlyFullC() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 3, 10, 12),
    ...createStraightSets("Step-up bas", "dumbbell", 3, 10, 12),
    ...createStraightSets("Tirage horizontal", "machine", 3, 10, 12),
    ...createStraightSets("Chest press", "machine", 3, 10, 12),
    ...createStraightSets("Leg curl", "machine", 3, 12, 15),
    ...createStraightSets("Mollets", "isolation", 2, 15, 20),
  ];
}

function buildKneeFriendlyLowerA() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 4, 8, 12),
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 14),
    ...createStraightSets("Split squat assiste", "dumbbell", 3, 10, 12),
    ...createStraightSets("Leg curl", "machine", 3, 10, 15),
    ...createStraightSets("Abduction machine", "isolation", 3, 15, 20),
    ...createStraightSets("Mollets", "isolation", 2, 15, 20),
  ];
}

function buildKneeFriendlyLowerB() {
  return [
    ...createStraightSets("Romanian deadlift", "barbell", 3, 8, 10),
    ...createStraightSets("Hip thrust", "barbell", 3, 10, 12),
    ...createStraightSets("Step-up bas", "dumbbell", 3, 10, 12),
    ...createStraightSets("Goblet squat a box", "dumbbell", 3, 10, 12),
    ...createStraightSets("Leg curl", "machine", 3, 12, 15),
    ...createStraightSets("Mollets", "isolation", 2, 15, 20),
  ];
}

function buildMuscleFullA() {
  return [
    ...createStraightSets("Presse a cuisses", "machine", 4, 8, 12),
    ...createStraightSets("Hip thrust", "barbell", 3, 8, 10),
    ...createStraightSets("Tirage vertical", "machine", 3, 8, 12),
    ...createStraightSets("Developpe incline machine", "machine", 3, 8, 12),
    ...createStraightSets("Curl incline", "dumbbell", 2, 10, 12),
    ...createStraightSets("Triceps poulie", "isolation", 2, 10, 12),
  ];
}

function buildMuscleFullB() {
  return [
    ...createStraightSets("Romanian deadlift", "barbell", 3, 8, 10),
    ...createStraightSets("Fentes arriere", "dumbbell", 3, 8, 10),
    ...createStraightSets("Rowing poulie", "machine", 3, 8, 12),
    ...createStraightSets("Chest press", "machine", 3, 8, 12),
    ...createStraightSets("Elevations laterales", "isolation", 3, 12, 20),
    ...createStraightSets("Extension triceps corde", "isolation", 2, 10, 12),
  ];
}

function buildMuscleFullC() {
  return [
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 12),
    ...createStraightSets("Leg curl", "machine", 3, 10, 15),
    ...createStraightSets("Tirage horizontal", "machine", 3, 8, 12),
    ...createStraightSets("Developpe epaules", "dumbbell", 3, 8, 10),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 15),
    ...createStraightSets("Triceps poulie", "isolation", 2, 12, 15),
  ];
}

function buildWellbeingFullA() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 3, 10, 12),
    ...createStraightSets("Tirage vertical", "machine", 3, 10, 12),
    ...createStraightSets("Chest press", "machine", 3, 10, 12),
    ...createStraightSets("Leg curl", "machine", 2, 12, 15),
    ...createStraightSets("Mollets", "isolation", 2, 15, 20),
  ];
}

function buildWellbeingFullB() {
  return [
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 12),
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12),
    ...createStraightSets("Developpe incline machine", "machine", 3, 10, 12),
    ...createStraightSets("Elevations laterales", "isolation", 2, 15, 20),
    ...createStraightSets("Abduction machine", "isolation", 2, 15, 20),
  ];
}

function buildWellbeingFullC() {
  return [
    ...createStraightSets("Romanian deadlift", "barbell", 3, 8, 10),
    ...createStraightSets("Tirage horizontal", "machine", 3, 10, 12),
    ...createStraightSets("Chest press", "machine", 3, 10, 12),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 15),
    ...createStraightSets("Triceps poulie", "isolation", 2, 12, 15),
  ];
}

function buildWellbeingUpperA() {
  return [
    ...createStraightSets("Tirage vertical", "machine", 3, 10, 12),
    ...createStraightSets("Chest press", "machine", 3, 10, 12),
    ...createStraightSets("Elevations laterales", "isolation", 2, 15, 20),
    ...createStraightSets("Curl poulie", "isolation", 2, 12, 15),
  ];
}

function buildWellbeingUpperB() {
  return [
    ...createStraightSets("Rowing poulie", "machine", 3, 10, 12),
    ...createStraightSets("Developpe incline machine", "machine", 3, 10, 12),
    ...createStraightSets("Oiseau", "isolation", 2, 15, 20),
    ...createStraightSets("Triceps poulie", "isolation", 2, 12, 15),
  ];
}

function buildWellbeingLowerA() {
  return [
    ...createStraightSets("Hip thrust", "barbell", 3, 10, 12),
    ...createStraightSets("Presse a cuisses", "machine", 3, 10, 12),
    ...createStraightSets("Leg curl", "machine", 3, 12, 15),
    ...createStraightSets("Mollets", "isolation", 2, 15, 20),
    ...createStraightSets("Abduction machine", "isolation", 2, 15, 20),
  ];
}

function buildWellbeingLowerB() {
  return [
    ...createStraightSets("Romanian deadlift", "barbell", 3, 8, 10),
    ...createStraightSets("Goblet squat a box", "dumbbell", 3, 10, 12),
    ...createStraightSets("Leg curl", "machine", 3, 12, 15),
    ...createStraightSets("Mollets", "isolation", 2, 15, 20),
    ...createStraightSets("Abduction machine", "isolation", 2, 15, 20),
  ];
}

function getProgramPlannerGoalMeta(goal = state.programPlannerGoal) {
  return PROGRAM_PLANNER_GOALS[goal] || PROGRAM_PLANNER_GOALS.classic;
}

function getProgramPlannerConstraintMeta(constraint = state.programPlannerConstraint) {
  return PROGRAM_PLANNER_CONSTRAINTS[constraint] || PROGRAM_PLANNER_CONSTRAINTS.standard;
}

function isClassicProgramPlannerGoal(goal = state.programPlannerGoal) {
  return goal === "classic";
}

function getProgramPlannerAvailableDays(goal = state.programPlannerGoal) {
  return isClassicProgramPlannerGoal(goal) ? [3, 4, 5, 6] : [3, 4, 5];
}

function getRecommendedProgramPlannerDays(goal = state.programPlannerGoal) {
  if (goal === "wellbeing") return 3;
  return 4;
}

function getProgramPlannerConstraintVariant(constraint = "standard") {
  const variants = {
    standard: {
      suffix: "standard",
      note: "Ajoute 10 a 25 min de marche tapis sur 2 a 4 seances si l'objectif le demande.",
    },
    "knee-friendly": {
      suffix: "knee",
      note: "Version genou sensible : exercices plus stables, impact reduit et marche tapis privilegiee.",
    },
    "shoulder-friendly": {
      suffix: "shoulder",
      note: "Version epaule sensible : accent sur les tirages stables, les prises neutres et les presses mieux guidees.",
    },
    "back-friendly": {
      suffix: "back",
      note: "Version bas du dos sensible : moins de charge sur le tronc, plus d'appuis stables et de travail guide.",
    },
  };

  return variants[constraint] || variants.standard;
}

function mergeProgramPlannerNotes(baseNote = "", constraint = "standard") {
  const { note } = getProgramPlannerConstraintVariant(constraint);
  if (constraint === "standard") {
    return sanitizePlainText(baseNote, note);
  }

  return [sanitizePlainText(baseNote, ""), note].filter(Boolean).join(" ");
}

function buildPlannerTemplate(id, title, split, why, days, extra = {}) {
  return {
    id,
    title,
    split,
    why,
    days,
    ...extra,
  };
}

function getClassicProgramPlannerOptions(days = 4) {
  return {
    3: [
      {
        id: "full-body-3",
        title: "Full Body",
        split: "Recommande",
        why: "Trois séances corps entier, faciles à espacer dans la semaine.",
        days: ["Full A", "Full B", "Full C"],
      },
      {
        id: "upper-lower-full-3",
        title: "Upper / Lower / Full",
        split: "Alternative",
        why: "Deux séances ciblées haut et bas, puis une séance corps entier.",
        days: ["Upper", "Lower", "Full"],
      },
      {
        id: "ppl-3",
        title: "Push Pull Legs",
        split: "Alternative",
        why: "Une séance poussée, une tirage et une jambes. Un groupe peut attendre la semaine suivante pour retrouver sa séance dédiée.",
        days: ["Push", "Pull", "Legs"],
      },
    ],
    4: [
      {
        id: "upper-lower-4",
        title: "Upper / Lower",
        split: "Recommande",
        why: "Deux séances haut et deux séances bas : tu peux les répartir en deux paires dans la semaine.",
        days: ["Upper A", "Lower A", "Upper B", "Lower B"],
      },
      {
        id: "full-body-4",
        title: "Full Body 4x",
        split: "Alternative",
        why: "Tu travailles tout le corps quatre fois, avec des exercices qui changent selon la séance.",
        days: ["Full A", "Full B", "Full C", "Full D"],
      },
      {
        id: "ppl-upper-4",
        title: "PPL + Upper",
        split: "Alternative",
        why: "Trois séances poussée, tirage et jambes, puis une deuxième séance haut du corps.",
        days: ["Push", "Pull", "Legs", "Upper"],
      },
    ],
    5: [
      {
        id: "ppl-upper-lower-5",
        title: "PPL + Upper / Lower",
        split: "Recommande",
        why: "Un bloc poussée, tirage et jambes, puis une séance haut et une séance bas.",
        days: ["Push", "Pull", "Legs", "Upper", "Lower"],
      },
      {
        id: "ppl-upper-arms-5",
        title: "PPL + Upper + Arms",
        split: "Alternative",
        why: "Une séance bras dédiée s’ajoute à la séance haut du corps. Le bas a une seule séance dédiée.",
        days: ["Push", "Pull", "Legs", "Upper", "Arms"],
      },
      {
        id: "bro-split-5",
        title: "Bro Split",
        split: "Alternative",
        why: "Une séance dédiée à chaque groupe, avec des séances plus ciblées.",
        days: ["Chest", "Back", "Legs", "Shoulders", "Arms"],
      },
    ],
    6: [
      {
        id: "ppl-x2-6",
        title: "Push Pull Legs x2",
        split: "Recommande",
        why: "Deux tours poussée, tirage et jambes. À choisir si six créneaux tiennent dans ta semaine.",
        days: ["Push A", "Pull A", "Legs A", "Push B", "Pull B", "Legs B"],
      },
      {
        id: "arnold-6",
        title: "Arnold Split",
        split: "Alternative",
        why: "Pecs et dos ensemble, épaules et bras ensemble, puis jambes. Tu fais deux tours.",
        days: ["Chest Back A", "Shoulders Arms A", "Legs A", "Chest Back B", "Shoulders Arms B", "Legs B"],
      },
      {
        id: "upper-lower-x3-6",
        title: "Upper / Lower x3",
        split: "Alternative",
        why: "Trois séances haut et trois séances bas en alternance, avec des exercices différents.",
        days: ["Upper A", "Lower A", "Upper B", "Lower B", "Upper C", "Lower C"],
      },
    ],
  }[days] || [];
}

function getObjectiveProgramPlannerOptions(days = 4, goal = "weight-loss", constraint = "standard") {
  const classicOptions = getClassicProgramPlannerOptions(days);
  const pickClassic = (index) => classicOptions[index] || classicOptions[0];
  const { suffix, note: constraintNote } = getProgramPlannerConstraintVariant(constraint);

  const options = {
    "weight-loss": {
      3: [
        buildPlannerTemplate(
          `weight-loss-3-${suffix}`,
          "Full Body + tapis",
          "Recommande",
          "Le plus simple pour depenser plus sans perdre une vraie base muscu.",
          ["Full A", "Full B", "Full C"],
          { goal, constraint, note: constraintNote }
        ),
        buildPlannerTemplate(
          `toning-3-${suffix}`,
          "Lower / Upper / Lower",
          "Alternative",
          "Plus structure si tu veux deja un peu plus de focus bas du corps.",
          ["Lower 1", "Upper", "Lower 2"],
          { goal: "toning", constraint, note: constraintNote }
        ),
        pickClassic(0),
      ],
      4: [
        buildPlannerTemplate(
          `weight-loss-4-${suffix}`,
          "Lower / Upper + tapis",
          "Recommande",
          "Tres bon compromis entre depense, recuperation et regularite.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2"],
          { goal, constraint, note: constraintNote }
        ),
        buildPlannerTemplate(
          `toning-4-${suffix}`,
          "Lower / Upper / Lower / Upper",
          "Alternative",
          "Plus tonique, avec un peu plus de structure haut / bas.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2"],
          { goal: "toning", constraint, note: constraintNote }
        ),
        pickClassic(0),
      ],
      5: [
        buildPlannerTemplate(
          `weight-loss-5-${suffix}`,
          "4 lifts + plus de depense",
          "Recommande",
          "Plus de frequence sans tomber dans un split trop bodybuild.",
          ["Lower 1", "Upper 1", "Full A", "Lower 2", "Upper 2"],
          { goal, constraint, note: constraintNote }
        ),
        buildPlannerTemplate(
          `toning-5-${suffix}`,
          "Lower / Upper + Glutes",
          "Alternative",
          "Tres bien si tu veux un rendu plus tonique avec un bas du corps present.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2", "Glutes"],
          { goal: "toning", constraint, note: constraintNote }
        ),
        pickClassic(0),
      ],
    },
    toning: {
      3: [
        buildPlannerTemplate(
          `toning-3-${suffix}`,
          "Lower / Upper / Lower",
          "Recommande",
          "Le plus propre pour raffermir la silhouette sans faire des seances trop longues.",
          ["Lower 1", "Upper", "Lower 2"],
          { goal, constraint, note: constraintNote }
        ),
        buildPlannerTemplate(
          `weight-loss-3-${suffix}`,
          "Full Body + tapis",
          "Alternative",
          "Plus simple si tu veux quelque chose de direct et facile a tenir.",
          ["Full A", "Full B", "Full C"],
          { goal: "weight-loss", constraint, note: constraintNote }
        ),
        pickClassic(1),
      ],
      4: [
        buildPlannerTemplate(
          `toning-4-${suffix}`,
          "Lower / Upper / Lower / Upper",
          "Recommande",
          "La structure la plus polyvalente pour tonifier et equilibrer le physique.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2"],
          { goal, constraint, note: constraintNote }
        ),
        buildPlannerTemplate(
          `weight-loss-4-${suffix}`,
          "Lower / Upper + tapis",
          "Alternative",
          "Un peu plus orientee depense si tu veux garder du cardio en soutien.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2"],
          { goal: "weight-loss", constraint, note: constraintNote }
        ),
        pickClassic(0),
      ],
      5: [
        buildPlannerTemplate(
          `toning-5-${suffix}`,
          "Lower / Upper + Glutes",
          "Recommande",
          "Super si tu veux plus de frequence bas du corps sans casser l'equilibre.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2", "Glutes"],
          { goal, constraint, note: constraintNote }
        ),
        buildPlannerTemplate(
          `weight-loss-5-${suffix}`,
          "4 lifts + plus de depense",
          "Alternative",
          "Plus direct si tu veux davantage bouger sur la semaine.",
          ["Lower 1", "Upper 1", "Full A", "Lower 2", "Upper 2"],
          { goal: "weight-loss", constraint, note: constraintNote }
        ),
        pickClassic(0),
      ],
    },
    "muscle-gain": {
      3: [
        buildPlannerTemplate(
          `muscle-gain-3-${suffix}`,
          "Full Body hypertrophie",
          "Recommande",
          "Le meilleur format si tu veux progresser sur 3 jours sans perdre de frequence.",
          ["Full A", "Full B", "Full C"],
          {
            goal,
            constraint,
            note: mergeProgramPlannerNotes("Cardio leger seulement si tu recuperes bien.", constraint),
          }
        ),
        buildPlannerTemplate(
          `toning-3-${suffix}`,
          "Lower / Upper / Lower",
          "Alternative",
          "Une version plus douce si tu veux garder une dominante silhouette.",
          ["Lower 1", "Upper", "Lower 2"],
          { goal: "toning", constraint, note: constraintNote }
        ),
        pickClassic(0),
      ],
      4: [
        buildPlannerTemplate(
          `muscle-gain-4-${suffix}`,
          "Upper / Lower hypertrophie",
          "Recommande",
          "Le format le plus solide pour monter en volume sur 4 jours.",
          ["Upper A", "Lower A", "Upper B", "Lower B"],
          {
            goal,
            constraint,
            note: mergeProgramPlannerNotes("Cardio leger en soutien seulement.", constraint),
          }
        ),
        buildPlannerTemplate(
          `toning-4-${suffix}`,
          "Lower / Upper / Lower / Upper",
          "Alternative",
          "Un peu plus light si tu veux rester entre volume et forme generale.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2"],
          { goal: "toning", constraint, note: constraintNote }
        ),
        pickClassic(2),
      ],
      5: [
        buildPlannerTemplate(
          `muscle-gain-5-${suffix}`,
          "PPL + Upper + Arms",
          "Recommande",
          "Tres bon volume hebdo si tu recuperes bien et veux progresser franchement.",
          ["Push", "Pull", "Legs", "Upper", "Arms"],
          {
            goal,
            constraint,
            note: mergeProgramPlannerNotes(
              "Garde le cardio court et facile pour ne pas casser la recup.",
              constraint
            ),
          }
        ),
        buildPlannerTemplate(
          `toning-5-${suffix}`,
          "Lower / Upper + Glutes",
          "Alternative",
          "Alternative plus douce si tu veux garder un peu moins de fatigue globale.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2", "Glutes"],
          { goal: "toning", constraint, note: constraintNote }
        ),
        pickClassic(2),
      ],
    },
    wellbeing: {
      3: [
        buildPlannerTemplate(
          `wellbeing-3-${suffix}`,
          "Full Body doux",
          "Recommande",
          "Le plus simple pour bouger mieux, sans pression et avec une bonne recuperation.",
          ["Full A", "Full B", "Full C"],
          {
            goal,
            constraint,
            note: mergeProgramPlannerNotes("Ajoute 15 a 30 min de marche tapis a ton rythme.", constraint),
          }
        ),
        buildPlannerTemplate(
          `weight-loss-3-${suffix}`,
          "Full Body + tapis",
          "Alternative",
          "Si tu veux un peu plus de depense tout en gardant quelque chose de simple.",
          ["Full A", "Full B", "Full C"],
          { goal: "weight-loss", constraint, note: constraintNote }
        ),
        pickClassic(0),
      ],
      4: [
        buildPlannerTemplate(
          `wellbeing-4-${suffix}`,
          "Upper / Lower douceur",
          "Recommande",
          "Plus de rythme sur la semaine, mais toujours avec des seances tres tenables.",
          ["Upper A", "Lower A", "Full A", "Full B"],
          {
            goal,
            constraint,
            note: mergeProgramPlannerNotes(
              "Marche tapis douce recommande entre les seances ou en fin de bloc.",
              constraint
            ),
          }
        ),
        buildPlannerTemplate(
          `toning-4-${suffix}`,
          "Lower / Upper / Lower / Upper",
          "Alternative",
          "Si tu veux deja quelque chose d'un peu plus structure sans aller trop loin.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2"],
          { goal: "toning", constraint, note: constraintNote }
        ),
        pickClassic(1),
      ],
      5: [
        buildPlannerTemplate(
          `wellbeing-5-${suffix}`,
          "Rythme doux 5 jours",
          "Recommande",
          "Frequence haute, fatigue basse, parfait si tu aimes bouger souvent.",
          ["Upper A", "Lower A", "Full A", "Upper B", "Lower B"],
          {
            goal,
            constraint,
            note: mergeProgramPlannerNotes(
              "Marche tapis douce possible sur les jours ou tu te sens bien.",
              constraint
            ),
          }
        ),
        buildPlannerTemplate(
          `toning-5-${suffix}`,
          "Lower / Upper + Glutes",
          "Alternative",
          "Si tu veux un rendu un peu plus tonique tout en restant raisonnable.",
          ["Lower 1", "Upper 1", "Lower 2", "Upper 2", "Glutes"],
          { goal: "toning", constraint, note: constraintNote }
        ),
        pickClassic(0),
      ],
    },
  };

  return options[goal]?.[days] || [];
}

function getProgramPlannerOptions(
  days = 4,
  goal = state.programPlannerGoal,
  constraint = state.programPlannerConstraint
) {
  if (isClassicProgramPlannerGoal(goal)) {
    return getClassicProgramPlannerOptions(days);
  }

  return getObjectiveProgramPlannerOptions(days, goal, constraint);
}

function getAllProgramPlannerOptions() {
  const map = new Map();

  [3, 4, 5, 6].forEach((days) => {
    getClassicProgramPlannerOptions(days).forEach((template) => {
      if (!map.has(template.id)) map.set(template.id, template);
    });
  });

  ["weight-loss", "toning", "muscle-gain", "wellbeing"].forEach((goal) => {
    Object.keys(PROGRAM_PLANNER_CONSTRAINTS).forEach((constraint) => {
      [3, 4, 5].forEach((days) => {
        getObjectiveProgramPlannerOptions(days, goal, constraint).forEach((template) => {
          if (!map.has(template.id)) map.set(template.id, template);
        });
      });
    });
  });

  return Array.from(map.values());
}

function getObjectiveGoalFromTemplateId(templateId = "") {
  if (templateId.startsWith("weight-loss-")) return "weight-loss";
  if (templateId.startsWith("toning-")) return "toning";
  if (templateId.startsWith("muscle-gain-")) return "muscle-gain";
  if (templateId.startsWith("wellbeing-")) return "wellbeing";
  return "";
}

function getProgramPlannerConstraintFromTemplateId(templateId = "") {
  const suffix = String(templateId).match(/-(standard|knee|shoulder|back)$/)?.[1];

  switch (suffix) {
    case "knee":
      return "knee-friendly";
    case "shoulder":
      return "shoulder-friendly";
    case "back":
      return "back-friendly";
    case "standard":
      return "standard";
    default:
      return "";
  }
}

function cloneTemplateProgram(program = {}) {
  return Object.fromEntries(
    Object.entries(program).map(([day, entries]) => [
      day,
      Array.isArray(entries) ? entries.map((entry) => ({ ...entry })) : [],
    ])
  );
}

function createTemplateEntryReplacement(entry, replacement = {}) {
  return createTemplateEntry(
    replacement.exercise || entry.exercise,
    replacement.kind || entry.kind,
    entry.series,
    replacement.minReps ?? entry.minReps,
    replacement.maxReps ?? entry.maxReps,
    Object.prototype.hasOwnProperty.call(replacement, "defaultLoad")
      ? replacement.defaultLoad
      : entry.defaultLoad,
    Object.prototype.hasOwnProperty.call(replacement, "loadLabel")
      ? replacement.loadLabel
      : entry.loadLabel
  );
}

function applyExerciseReplacementMap(entries = [], replacementMap = {}) {
  return entries.map((entry) => {
    const replacement = replacementMap[entry.exercise];
    return replacement ? createTemplateEntryReplacement(entry, replacement) : { ...entry };
  });
}

function applyShoulderFriendlyEntries(entries = []) {
  const replacements = {
    "Developpe couche": { exercise: "Chest press", kind: "machine" },
    "Incline halteres": {
      exercise: "Landmine press",
      kind: "barbell",
      defaultLoad: 20,
      loadLabel: "20 kg",
    },
    "Developpe epaules": {
      exercise: "Landmine press",
      kind: "barbell",
      defaultLoad: 20,
      loadLabel: "20 kg",
    },
    "Tirage vertical": { exercise: "Tirage vertical prise neutre", kind: "machine" },
    "Ecarte poulie": {
      exercise: "Face pull",
      kind: "isolation",
      minReps: 12,
      maxReps: 15,
      defaultLoad: null,
      loadLabel: "modere",
    },
    "Pullover poulie": {
      exercise: "Face pull",
      kind: "isolation",
      minReps: 12,
      maxReps: 15,
      defaultLoad: null,
      loadLabel: "modere",
    },
    "Rowing haltere": { exercise: "Rowing chest support", kind: "machine" },
    "Curl incline": {
      exercise: "Curl poulie",
      kind: "isolation",
      minReps: 10,
      maxReps: 15,
      defaultLoad: null,
      loadLabel: "modere",
    },
    "Extension triceps haltere": {
      exercise: "Triceps poulie",
      kind: "isolation",
      minReps: 10,
      maxReps: 15,
      defaultLoad: null,
      loadLabel: "modere",
    },
  };

  return applyExerciseReplacementMap(entries, replacements);
}

function applyBackFriendlyEntries(entries = []) {
  const replacements = {
    "Romanian deadlift": { exercise: "Hip thrust", kind: "barbell", minReps: 8, maxReps: 12 },
    "Souleve de terre roumain": { exercise: "Hip thrust", kind: "barbell", minReps: 8, maxReps: 12 },
    "Squat halteres": { exercise: "Presse a cuisses", kind: "machine", minReps: 10, maxReps: 14 },
    Fentes: {
      exercise: "Split squat assiste",
      kind: "dumbbell",
      minReps: 10,
      maxReps: 12,
      defaultLoad: null,
      loadLabel: "leger a modere",
    },
    "Fentes arriere": {
      exercise: "Split squat assiste",
      kind: "dumbbell",
      minReps: 10,
      maxReps: 12,
      defaultLoad: null,
      loadLabel: "leger a modere",
    },
    "Bulgarian split squat": {
      exercise: "Split squat assiste",
      kind: "dumbbell",
      minReps: 8,
      maxReps: 12,
      defaultLoad: null,
      loadLabel: "leger a modere",
    },
    "Rowing haltere": { exercise: "Rowing chest support", kind: "machine" },
    "Developpe epaules": { exercise: "Chest press", kind: "machine", minReps: 8, maxReps: 12 },
  };

  return applyExerciseReplacementMap(entries, replacements);
}

function applyPlannerConstraintToTemplateProgram(program = {}, constraint = "standard") {
  const clonedProgram = cloneTemplateProgram(program);

  if (constraint === "shoulder-friendly") {
    return finalizeTemplateProgram(
      Object.fromEntries(
        Object.entries(clonedProgram).map(([day, entries]) => [day, applyShoulderFriendlyEntries(entries)])
      )
    );
  }

  if (constraint === "back-friendly") {
    return finalizeTemplateProgram(
      Object.fromEntries(
        Object.entries(clonedProgram).map(([day, entries]) => [day, applyBackFriendlyEntries(entries)])
      )
    );
  }

  return finalizeTemplateProgram(clonedProgram);
}

// Original Elite Train templates for a bench, adjustable dumbbells and one FT2 column.
const PRO_EXERCISES = {
  splitIncline: ["Développé incliné haltères", "dumbbell", 6, 10, 150],
  splitBench: ["Développé couché Smith", "barbell", 8, 12, 150],
  splitFly: ["Écarté poulie FT2", "isolation", 12, 20, 75],
  splitOverhead: ["Extension triceps au-dessus de la tête FT2", "isolation", 12, 18, 75],
  splitLateral: ["Élévations latérales haltères", "dumbbell", 15, 20, 75],
  splitRow: ["Rowing un bras haltère", "dumbbell", 8, 12, 120],
  splitCableRow: ["Tirage horizontal FT2", "machine", 10, 15, 120],
  splitCurl: ["Curl incliné haltères", "dumbbell", 8, 12, 75],
  splitRear: ["Oiseau haltères", "dumbbell", 15, 20, 75],
  splitSquat: ["Squat Smith", "barbell", 6, 10, 150],
  splitLunge: ["Fentes bulgares haltères", "dumbbell", 8, 12, 150],
  splitLegCurl: ["Leg curl FT2", "machine", 10, 15, 75],
  splitThrust: ["Hip thrust haltère", "dumbbell", 8, 12, 120],
  splitCalf: ["Mollets debout Smith", "barbell", 12, 20, 75],
  splitShoulder: ["Développé épaules haltères", "dumbbell", 8, 12, 150],
  splitCableLateral: ["Élévations latérales poulie FT2 (un bras)", "isolation", 12, 20, 75],
  splitRearBench: ["Oiseau haltères sur banc incliné", "dumbbell", 12, 20, 75],
  splitRecallPull: ["Tirage vertical FT2", "machine", 10, 15, 120],
  press: ["Développé couché haltères", "dumbbell", 8, 12, 150],
  incline: ["Développé incliné haltères", "dumbbell", 8, 12, 150],
  shoulder: ["Développé épaules haltères", "dumbbell", 8, 12, 120],
  fly: ["Écarté poulie FT2", "isolation", 12, 16, 75],
  lateral: ["Élévations latérales haltères", "dumbbell", 12, 18, 75],
  row: ["Rowing un bras haltère", "dumbbell", 8, 12, 120],
  pulldown: ["Tirage vertical FT2", "machine", 8, 12, 120],
  cableRow: ["Tirage horizontal FT2", "machine", 10, 14, 120],
  reverse: ["Oiseau haltères", "dumbbell", 12, 18, 75],
  squat: ["Squat haltères", "dumbbell", 8, 12, 150],
  hinge: ["Soulevé de terre roumain haltères", "dumbbell", 8, 12, 150],
  lunge: ["Fentes arrière haltères", "dumbbell", 8, 12, 120],
  bridge: ["Hip thrust haltère", "dumbbell", 10, 15, 120],
  calf: ["Mollets debout haltères", "dumbbell", 12, 18, 75],
  curl: ["Curl incliné haltères", "dumbbell", 10, 15, 75],
  hammer: ["Curl marteau haltères", "dumbbell", 10, 15, 75],
  triceps: ["Extension triceps poulie FT2", "isolation", 10, 15, 75],
  overhead: ["Extension triceps au-dessus de la tête FT2", "isolation", 12, 16, 75],
};

const PRO_PROGRAMS = {
  "elite-ft2-split-epaules-rappels-4": {
    title: "Pecs / Triceps · Dos / Biceps · Jambes · Épaules",
    why: "Une séance épaules dédiée, avec deux séries de rappel pecs et deux de dos.",
    experience: "Intermédiaire", time: "40–60 min",
    details: "Rythme conseillé : lundi, mardi, jeudi et samedi. Pour le rowing un bras, les fentes bulgares et les élévations latérales à la poulie, fais les deux côtés avant de valider la série et de lancer le repos.",
    week: {
      "Pecs / Triceps": {splitIncline: 3, splitBench: 3, splitFly: 2, triceps: 3, splitOverhead: 2, splitLateral: 2},
      "Dos / Biceps": {pulldown: 3, splitRow: 3, splitCableRow: 2, splitCurl: 3, hammer: 2, splitRear: 2},
      Jambes: {splitSquat: 3, splitLunge: 3, splitLegCurl: 3, splitThrust: 2, splitCalf: 3},
      "Épaules + rappels": {splitShoulder: 3, splitCableLateral: 3, splitRearBench: 3, splitFly: 2, splitRecallPull: 2},
    },
  },
  "elite-ft2-full-body-3": {
    title: "Full Body FT2", why: "Le plus simple pour commencer ou tenir trois séances régulières.",
    experience: "Débutant / intermédiaire", time: "35–50 min",
    week: { "Full A": {squat: 3, press: 3, pulldown: 3, hinge: 2, lateral: 2},
            "Full B": {lunge: 3, incline: 2, row: 3, bridge: 2, curl: 2},
            "Full C": {hinge: 3, press: 2, cableRow: 3, squat: 2, triceps: 2} },
  },
  "elite-ft2-upper-lower-4": {
    title: "Haut / Bas FT2", why: "Mon choix à quatre jours pour travailler chaque grande zone deux fois.",
    experience: "Intermédiaire", time: "40–55 min",
    week: { "Upper A": {press: 3, pulldown: 3, row: 2, lateral: 2, curl: 2, triceps: 2},
            "Lower A": {squat: 3, hinge: 3, lunge: 2, calf: 3},
            "Upper B": {incline: 3, cableRow: 3, shoulder: 2, reverse: 2, hammer: 2, overhead: 2},
            "Lower B": {lunge: 3, bridge: 3, hinge: 2, calf: 3} },
  },
  "elite-ft2-pecs-dos-jambes-bras-4": {
    title: "Pecs / Dos / Jambes / Bras", why: "Une priorité par séance, avec un petit rappel pecs et dos le jour des bras.",
    experience: "Intermédiaire · spécialisation", time: "35–55 min",
    week: { Pecs: {press: 3, incline: 3, fly: 2, lateral: 3},
            Dos: {pulldown: 3, row: 3, cableRow: 2, reverse: 3},
            Jambes: {squat: 3, hinge: 3, lunge: 2, bridge: 2, calf: 3},
            Bras: {curl: 3, triceps: 3, hammer: 2, overhead: 2, press: 2, cableRow: 2} },
  },
  "elite-ft2-ppl-upper-lower-5": {
    title: "Push / Pull / Legs + Haut / Bas", why: "Un peu plus de volume, réparti sur cinq jours, sans imposer de séances marathon.",
    experience: "Intermédiaire · cinq jours disponibles", time: "35–55 min",
    week: { Push: {press: 3, shoulder: 2, fly: 2, lateral: 2, triceps: 2},
            Pull: {pulldown: 3, row: 3, reverse: 2, curl: 2},
            Legs: {squat: 3, hinge: 3, lunge: 2, calf: 2},
            Upper: {incline: 3, cableRow: 3, lateral: 2, hammer: 2, overhead: 2},
            Lower: {lunge: 3, bridge: 3, hinge: 2, calf: 3} },
  },
};

function getProProgramTemplate(id) {
  if (!Object.hasOwn(PRO_PROGRAMS, id)) return null;
  const { title, why, experience, time, week, details = "" } = PRO_PROGRAMS[id];
  const note = `${experience} · ${time} environ, selon les réglages et tes temps de repos. FT2 (une colonne), banc et haltères réglables. Commence léger, vise 2 à 3 répétitions de marge, puis monte d’un cran quand toutes les séries atteignent le haut de la fourchette sans être à la limite. Répartis les séances pour garder des jours de récupération.${details ? ` ${details}` : ""}`;
  return { id, title, why, note, experience, time, split: "SÉLECTION ELITE TRAIN", days: Object.keys(week) };
}

function createProProgram(id) {
  const { week } = PRO_PROGRAMS[id];
  function entry(key, series, activation = false) {
    const [exercise, kind, low, high, rest] = PRO_EXERCISES[key];
    return { exercise, kind, series, trackingSeries: `${id}:${series}`,
      ...(activation ? { minReps: 8, maxReps: 12, rest: 45 } : { minReps: low, maxReps: high, rest, fixedLoad: true }),
      defaultLoad: null, loadLabel: activation ? "Échauffement léger" : "Charge à choisir",
    };
  }
  return sanitizeProgram(Object.fromEntries(Object.entries(week).map(([day, prescriptions]) => {
    const focus = Object.keys(prescriptions);
    const activation = Array.from({ length: 4 }, (_, i) =>
      entry(focus[0], `Activation ${i + 1}`, true));
    return [day, [...activation, ...focus.flatMap((key) => Array.from(
      { length: prescriptions[key] }, (_, i) => entry(key, `Serie ${i + 1}`)
    ))]];
  })));
}

function createProgramTemplate(templateId) {
  if (Object.hasOwn(PRO_PROGRAMS, templateId)) return createProProgram(templateId);
  const templates = {
    "full-body-3": () => ({
      "Full A": buildFullBodyPrimeA(),
      "Full B": buildFullBodyPrimeB(),
      "Full C": buildFullBodyPrimeC(),
    }),
    "upper-lower-full-3": () => ({
      Upper: buildUpperPrimeA(),
      Lower: buildLowerPrimeA(),
      Full: buildFullBodyPrimeC(),
    }),
    "ppl-3": () => ({
      Push: buildPushA(),
      Pull: buildPullA(),
      Legs: buildLegsA(),
    }),
    "upper-lower-4": () => ({
      "Upper A": buildUpperPrimeA(),
      "Lower A": buildLowerPrimeA(),
      "Upper B": buildUpperPrimeB(),
      "Lower B": buildLowerPrimeB(),
    }),
    "full-body-4": () => ({
      "Full A": buildFullBodyPrimeA(),
      "Full B": buildFullBodyPrimeB(),
      "Full C": buildFullBodyPrimeC(),
      "Full D": buildFullBodyPrimeD(),
    }),
    "ppl-upper-4": () => ({
      Push: buildPushA(),
      Pull: buildPullA(),
      Legs: buildLegsA(),
      Upper: buildUpperB(),
    }),
    "ppl-upper-lower-5": () => ({
      Push: buildPushPrimeA(),
      Pull: buildPullPrimeA(),
      Legs: buildLegsPrimeA(),
      Upper: buildUpperPrimeB(),
      Lower: buildLowerPrimeB(),
    }),
    "ppl-upper-arms-5": () => ({
      Push: buildPushPrimeA(),
      Pull: buildPullPrimeA(),
      Legs: buildLegsPrimeA(),
      Upper: buildUpperPrimeA(),
      Arms: buildArmsPrimeDay(),
    }),
    "bro-split-5": () => ({
      Chest: buildChestPrimeDay(),
      Back: buildBackPrimeDay(),
      Legs: buildLegsPrimeA(),
      Shoulders: buildShouldersPrimeDay(),
      Arms: buildArmsPrimeDay(),
    }),
    "ppl-x2-6": () => ({
      "Push A": buildPushPrimeA(),
      "Pull A": buildPullPrimeA(),
      "Legs A": buildLegsPrimeA(),
      "Push B": buildPushPrimeB(),
      "Pull B": buildPullPrimeB(),
      "Legs B": buildLegsPrimeB(),
    }),
    "arnold-6": () => ({
      "Chest Back A": buildChestBackPrimeA(),
      "Shoulders Arms A": buildShouldersArmsPrimeA(),
      "Legs A": buildLegsPrimeA(),
      "Chest Back B": buildChestBackPrimeB(),
      "Shoulders Arms B": buildShouldersArmsPrimeB(),
      "Legs B": buildLegsPrimeB(),
    }),
    "upper-lower-x3-6": () => ({
      "Upper A": buildUpperPrimeA(),
      "Lower A": buildLowerPrimeA(),
      "Upper B": buildUpperPrimeB(),
      "Lower B": buildLowerPrimeB(),
      "Upper C": buildUpperPrimeC(),
      "Lower C": buildLowerPrimeC(),
    }),
    "weight-loss-3-standard": () => ({
      "Full A": buildObjectiveFullA(),
      "Full B": buildObjectiveFullB(),
      "Full C": buildObjectiveFullC(),
    }),
    "weight-loss-3-knee": () => ({
      "Full A": buildKneeFriendlyFullA(),
      "Full B": buildKneeFriendlyFullB(),
      "Full C": buildKneeFriendlyFullC(),
    }),
    "weight-loss-4-standard": () => ({
      "Lower 1": buildObjectiveLowerA(),
      "Upper 1": buildObjectiveUpperA(),
      "Lower 2": buildObjectiveLowerB(),
      "Upper 2": buildObjectiveUpperB(),
    }),
    "weight-loss-4-knee": () => ({
      "Lower 1": buildKneeFriendlyLowerA(),
      "Upper 1": buildObjectiveUpperA(),
      "Lower 2": buildKneeFriendlyLowerB(),
      "Upper 2": buildObjectiveUpperB(),
    }),
    "weight-loss-5-standard": () => ({
      "Lower 1": buildObjectiveLowerA(),
      "Upper 1": buildObjectiveUpperA(),
      "Full A": buildObjectiveFullA(),
      "Lower 2": buildObjectiveLowerB(),
      "Upper 2": buildObjectiveUpperB(),
    }),
    "weight-loss-5-knee": () => ({
      "Lower 1": buildKneeFriendlyLowerA(),
      "Upper 1": buildObjectiveUpperA(),
      "Full A": buildKneeFriendlyFullA(),
      "Lower 2": buildKneeFriendlyLowerB(),
      "Upper 2": buildObjectiveUpperB(),
    }),
    "toning-3-standard": () => ({
      "Lower 1": buildObjectiveLowerA(),
      Upper: buildObjectiveUpperA(),
      "Lower 2": buildObjectiveLowerB(),
    }),
    "toning-3-knee": () => ({
      "Lower 1": buildKneeFriendlyLowerA(),
      Upper: buildObjectiveUpperA(),
      "Lower 2": buildKneeFriendlyLowerB(),
    }),
    "toning-4-standard": () => ({
      "Lower 1": buildObjectiveLowerA(),
      "Upper 1": buildObjectiveUpperA(),
      "Lower 2": buildObjectiveLowerB(),
      "Upper 2": buildObjectiveUpperB(),
    }),
    "toning-4-knee": () => ({
      "Lower 1": buildKneeFriendlyLowerA(),
      "Upper 1": buildObjectiveUpperA(),
      "Lower 2": buildKneeFriendlyLowerB(),
      "Upper 2": buildObjectiveUpperB(),
    }),
    "toning-5-standard": () => ({
      "Lower 1": buildObjectiveLowerA(),
      "Upper 1": buildObjectiveUpperA(),
      "Lower 2": buildObjectiveLowerB(),
      "Upper 2": buildObjectiveUpperB(),
      Glutes: buildObjectiveGlutesFinish(),
    }),
    "toning-5-knee": () => ({
      "Lower 1": buildKneeFriendlyLowerA(),
      "Upper 1": buildObjectiveUpperA(),
      "Lower 2": buildKneeFriendlyLowerB(),
      "Upper 2": buildObjectiveUpperB(),
      Glutes: buildObjectiveGlutesFinish(),
    }),
    "muscle-gain-3-standard": () => ({
      "Full A": buildMuscleFullA(),
      "Full B": buildMuscleFullB(),
      "Full C": buildMuscleFullC(),
    }),
    "muscle-gain-3-knee": () => ({
      "Full A": buildKneeFriendlyFullA(),
      "Full B": buildKneeFriendlyFullB(),
      "Full C": buildKneeFriendlyFullC(),
    }),
    "muscle-gain-4-standard": () => ({
      "Upper A": buildUpperPrimeA(),
      "Lower A": buildLowerPrimeA(),
      "Upper B": buildUpperPrimeB(),
      "Lower B": buildLowerPrimeB(),
    }),
    "muscle-gain-4-knee": () => ({
      "Upper A": buildUpperPrimeA(),
      "Lower A": buildKneeFriendlyLowerA(),
      "Upper B": buildUpperPrimeB(),
      "Lower B": buildKneeFriendlyLowerB(),
    }),
    "muscle-gain-5-standard": () => ({
      Push: buildPushPrimeA(),
      Pull: buildPullPrimeA(),
      Legs: buildLegsPrimeA(),
      Upper: buildUpperPrimeA(),
      Arms: buildArmsPrimeDay(),
    }),
    "muscle-gain-5-knee": () => ({
      Push: buildPushPrimeA(),
      Pull: buildPullPrimeA(),
      Legs: buildKneeFriendlyLowerA(),
      Upper: buildUpperPrimeA(),
      Arms: buildArmsPrimeDay(),
    }),
    "wellbeing-3-standard": () => ({
      "Full A": buildWellbeingFullA(),
      "Full B": buildWellbeingFullB(),
      "Full C": buildWellbeingFullC(),
    }),
    "wellbeing-3-knee": () => ({
      "Full A": buildKneeFriendlyFullA(),
      "Full B": buildKneeFriendlyFullB(),
      "Full C": buildKneeFriendlyFullC(),
    }),
    "wellbeing-4-standard": () => ({
      "Upper A": buildWellbeingUpperA(),
      "Lower A": buildWellbeingLowerA(),
      "Full A": buildWellbeingFullA(),
      "Full B": buildWellbeingFullB(),
    }),
    "wellbeing-4-knee": () => ({
      "Upper A": buildWellbeingUpperA(),
      "Lower A": buildKneeFriendlyLowerA(),
      "Full A": buildKneeFriendlyFullA(),
      "Full B": buildKneeFriendlyFullB(),
    }),
    "wellbeing-5-standard": () => ({
      "Upper A": buildWellbeingUpperA(),
      "Lower A": buildWellbeingLowerA(),
      "Full A": buildWellbeingFullA(),
      "Upper B": buildWellbeingUpperB(),
      "Lower B": buildWellbeingLowerB(),
    }),
    "wellbeing-5-knee": () => ({
      "Upper A": buildWellbeingUpperA(),
      "Lower A": buildKneeFriendlyLowerA(),
      "Full A": buildKneeFriendlyFullA(),
      "Upper B": buildWellbeingUpperB(),
      "Lower B": buildKneeFriendlyLowerB(),
    }),
  };

  const directTemplate = templates[templateId];
  if (directTemplate) {
    return finalizeTemplateProgram(directTemplate());
  }

  const objectiveGoal = getObjectiveGoalFromTemplateId(templateId);
  const matchedConstraint = getProgramPlannerConstraintFromTemplateId(templateId);

  if (
    objectiveGoal &&
    ["shoulder-friendly", "back-friendly"].includes(matchedConstraint)
  ) {
    const suffix = getProgramPlannerConstraintVariant(matchedConstraint).suffix;
    const baseTemplate = templates[String(templateId).replace(`-${suffix}`, "-standard")];
    if (baseTemplate) {
      return applyPlannerConstraintToTemplateProgram(baseTemplate(), matchedConstraint);
    }
  }

  return finalizeTemplateProgram(createProgramCopy());
}

function getProgramTemplateById(templateId) {
  const pro = getProProgramTemplate(templateId);
  if (pro) return pro;
  const objectiveGoal = getObjectiveGoalFromTemplateId(templateId);

  if (objectiveGoal) {
    const matchedDays = Number(String(templateId).match(/-(3|4|5)-/)?.[1] || 0);
    const matchedConstraint = getProgramPlannerConstraintFromTemplateId(templateId) || "standard";
    return (
      getObjectiveProgramPlannerOptions(matchedDays, objectiveGoal, matchedConstraint).find(
        (template) => template.id === templateId
      ) || null
    );
  }

  const allOptions = getAllProgramPlannerOptions();
  return allOptions.find((template) => template.id === templateId) || null;
}

function inferProgramTemplateMeta(program = {}) {
  const programDays = getProgramDayKeys(program);
  const allOptions = getAllProgramPlannerOptions();
  const matchedTemplate = allOptions.find(
    (template) =>
      template.days.length === programDays.length &&
      template.days.every((day, index) => day === programDays[index])
  );

  if (matchedTemplate) {
    return {
      id: matchedTemplate.id,
      title: matchedTemplate.title,
    };
  }

  return {
    id: "",
    title: "Programme perso",
  };
}

function getActiveProgramDisplay() {
  const fallbackMeta = inferProgramTemplateMeta(state.program);
  const title = sanitizePlainText(state.programTemplateTitle, fallbackMeta.title);
  const dayCount = getProgramDays().length;
  return `${title} - ${dayCount} jours`;
}

function getSessionOverview(entries = []) {
  const working = entries.filter((entry) => !isActivationEntry(entry));
  const activationCount = entries.length - working.length;
  const exerciseCount = new Set(working.map((entry) => entry.exercise)).size;
  if (!working.length) return { exerciseCount, workSets: 0, activationCount, duration: "" };
  const rests = entries.slice(0, -1).reduce((total, entry) => total + Math.max(0, Number(entry.rest) || 0), 0);
  const transitions = entries.slice(1).filter((entry, index) => entry.exercise !== entries[index].exercise).length;
  // A range accounts for set execution, equipment changes and warm-up not logged in the plan.
  const low = Math.max(5, Math.floor((rests + entries.length * 25 + transitions * 30 + 180) / 300) * 5);
  const high = Math.max(low + 5, Math.ceil((rests + entries.length * 45 + transitions * 60 + 300) / 300) * 5);
  return { exerciseCount, workSets: working.length, activationCount, duration: `${low}–${high} min` };
}

function summarizeTemplateDayEntries(entries = []) {
  const grouped = new Map();

  entries.forEach((entry) => {
    const existing = grouped.get(entry.exercise);
    if (existing) {
      existing.setCount += 1;
      if (entry.targetLabel && !existing.targets.includes(entry.targetLabel)) {
        existing.targets.push(entry.targetLabel);
      }
      return;
    }

    grouped.set(entry.exercise, {
      exercise: entry.exercise,
      setCount: 1,
      targets: entry.targetLabel ? [entry.targetLabel] : [],
    });
  });

  return [...grouped.values()].map((item) => {
    const targetLabel = item.targets.length ? `${item.targets.join(" / ")} reps` : "reps libres";
    const setLabel = `${item.setCount} ${item.setCount > 1 ? "series" : "serie"}`;

    return {
      exercise: item.exercise,
      meta: `${setLabel} - ${targetLabel}`,
    };
  });
}

function formatTimer(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

function getTimerButtonLabel(screenMeta = getScreenMeta()) {
  if (state.timer.active) return "Pause";
  if (state.timer.seconds > 0) return "Reprendre";
  return screenMeta.title;
}

function formatChartMetricValue(value, metric = "reps") {
  const amount = Number(value);
  const safeValue = Number.isFinite(amount)
    ? amount.toLocaleString("fr-FR", { maximumFractionDigits: amount % 1 === 0 ? 0 : 1 })
    : "0";
  return metric === "load" ? `${safeValue} kg` : `${safeValue}`;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
  });
}

function formatDateTimeShort(iso) {
  if (!iso) return "Aucune";

  const value = new Date(iso);
  if (Number.isNaN(value.getTime())) return "Aucune";

  return value.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isNumericLoad(value) {
  return typeof value === "number" && !Number.isNaN(value);
}

function formatLoad(value, fallbackLabel) {
  if (isNumericLoad(value)) return `${value} kg`;
  return fallbackLabel || "Charge libre";
}

function getIncrement(kind) {
  return {
    barbell: 2.5,
    machine: 2.5,
    dumbbell: 1.5,
    isolation: 1,
  }[kind] ?? 1;
}

function getMinimumLoad(kind) {
  return {
    barbell: 20,
    machine: 2.5,
    dumbbell: DUMBBELL_MIN_KG,
    isolation: 1,
  }[kind] ?? 0;
}

function roundToIncrement(value, increment, mode = "nearest") {
  if (!isNumericLoad(value)) return value;
  if (!isNumericLoad(increment) || increment <= 0) {
    return Math.round(value * 100) / 100;
  }

  const ratio = value / increment;
  const rounded =
    mode === "down"
      ? Math.floor(ratio)
      : mode === "up"
      ? Math.ceil(ratio)
      : Math.round(ratio);

  return Math.round(rounded * increment * 100) / 100;
}

function sanitizeLoadEquipment(value = {}) {
  return {
    profile: Object.hasOwn(LOAD_EQUIPMENT_PROFILES, value?.profile) ? value.profile : "generic",
    barWeight: sanitizeDecimalNumber(value?.barWeight, 20, 1, 50),
    ft2Plates: value?.ft2Plates === 21 ? 21 : 16,
    ft2AddOn: value?.ft2AddOn === true,
    ...(value?.profile === "ft2-stack" ? { ft2ColumnConfirmed: value.ft2ColumnConfirmed !== false } : {}),
  };
}

function sanitizeLoadEquipmentMap(value = {}) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value)
    .filter(([key, item]) => key.startsWith("[") && key.length <= 500
      && item && Object.hasOwn(LOAD_EQUIPMENT_PROFILES, item.profile))
    .map(([key, item]) => [key, sanitizeLoadEquipment(item)]));
}

function getLoadEquipmentKey(entry = getActiveExercise(), day = entry?.day || state.day) {
  const namespace = String(entry?.trackingSeries || "").match(/^((?:elite-ft2-|swap-)[^:]+):/)?.[1];
  return JSON.stringify([day, entry?.exercise || "", entry?.kind || "", ...(namespace ? [namespace] : [])]);
}

function getLoadEquipment(entry = getActiveExercise(), day = entry?.day || state.day) {
  const saved = state.loadEquipment[getLoadEquipmentKey(entry, day)];
  // Old cable-resistance settings are preserved, but never treated as column weights.
  if (saved?.profile?.startsWith("ft2-") && saved.profile !== "ft2-stack") {
    return sanitizeLoadEquipment({ profile: "ft2-stack", ft2ColumnConfirmed: false });
  }
  if (saved) return sanitizeLoadEquipment(saved);
  const name = String(entry?.exercise || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const profile = entry?.kind === "dumbbell" || name.includes("haltere") ? "dumbbell"
    : (String(entry?.trackingSeries || "").startsWith("elite-ft2-") ? (name.includes("ft2")
      || (String(entry.trackingSeries).startsWith("elite-ft2-split-epaules-rappels-4:") && name.endsWith(" smith")))
      : (entry?.kind === "machine" || /smith|barre guidee|poulie|cable|tirage vertical/.test(name))) ? "ft2-stack"
    : entry?.kind === "barbell" ? "barbell" : "generic";
  return sanitizeLoadEquipment({ profile, ft2ColumnConfirmed: false });
}

function isFt2Equipment(equipment) {
  return equipment.profile.startsWith("ft2-");
}

const FT2_COLUMN_STEP_KG = 4.5;
const FT2_COLUMN_ADD_ON_KG = 2;
const FT2_COLUMN_LIMIT_KG = 100;
function getFt2ColumnLoads() {
  return Array.from({ length: Math.floor(FT2_COLUMN_LIMIT_KG / FT2_COLUMN_STEP_KG) },
    (_, index) => {
      const base = (index + 1) * FT2_COLUMN_STEP_KG;
      const label = `Cran ${index + 1}`;
      const options = [{ load: base, label, addOn: false }];
      if (base + FT2_COLUMN_ADD_ON_KG <= FT2_COLUMN_LIMIT_KG) {
        options.push({ load: base + FT2_COLUMN_ADD_ON_KG, label, addOn: true });
      }
      return options;
    }).flat();
}

function getFt2Loads(equipment) {
  if (equipment.profile === "ft2-stack") return getFt2ColumnLoads();
  if (!isFt2Equipment(equipment)) return [];
  // FT2: 15 lb head assembly + 15 (or 20) 10 lb plates; pulleys are 2:1.
  // Smith combines both stacks; its multiplier doubles cable resistance, not the 20 lb bar.
  const smith = equipment.profile.startsWith("ft2-smith");
  const factor = equipment.profile === "ft2-pulley" ? 0.5
    : equipment.profile === "ft2-smith-x2" ? 2 : 1;
  const bar = smith ? 20 : 0;
  const toKg = (lbs) => Math.round(lbs * POUNDS_TO_KG * 100) / 100;
  const loads = smith ? [{ load: toKg(bar), label: "Barre seule" }] : [];
  for (let pin = 1; pin <= equipment.ft2Plates; pin += 1) {
    for (const extra of equipment.ft2AddOn ? [0, 5] : [0]) {
      const plateLbs = 15 + (pin - 1) * 10;
      const stack = plateLbs + extra;
      loads.push({ load: toKg(bar + stack * factor), stackKg: toKg(stack), plateLbs, extra,
        label: `${["ft2-pulley", "ft2-stack"].includes(equipment.profile) ? `Cran ${pin}` : `Crans ${pin}/${pin}`}` });
    }
  }
  return loads;
}

const DUMBBELL_MIN_KG = 4;
const DUMBBELL_STEP_KG = 1.5;

function dumbbellLoadAt(index) {
  return DUMBBELL_MIN_KG + Math.max(0, index) * DUMBBELL_STEP_KG;
}

function roundDumbbellLoadDown(load) {
  return dumbbellLoadAt(Math.floor((load - DUMBBELL_MIN_KG) / DUMBBELL_STEP_KG + 1e-8));
}

function formatFt2Pin(option) {
  if (!option) return "";
  if (option.plateLbs == null) return option.label;
  return `${option.label} · ${option.plateLbs} lb${option.extra ? " + appoint" : ""}`;
}

function formatFt2Option(option, equipment) {
  const marker = formatFt2Pin(option);
  const formatKg = (value) => value.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
  const kg = `${formatKg(option.load)} kg`;
  if (option.plateLbs == null || equipment.profile === "ft2-stack") return `${marker} · ${kg}`;
  return `${marker} (colonne ≈ ${formatKg(option.stackKg)} kg) → ${kg}`;
}

function getSteppedLoad(load, direction, entry, equipment = getLoadEquipment(entry)) {
  if (!isNumericLoad(load)) return load;
  if (equipment.profile === "dumbbell") {
    const index = (load - DUMBBELL_MIN_KG) / DUMBBELL_STEP_KG;
    return direction === "up" ? dumbbellLoadAt(Math.floor(index + 1e-8) + 1)
      : Math.min(load, dumbbellLoadAt(Math.ceil(index - 1e-8) - 1));
  }
  if (isFt2Equipment(equipment)) {
    const loads = getFt2Loads(equipment);
    // An old charge may use a different convention. Do not clamp it silently to the FT2 maximum.
    if (load > loads[loads.length - 1].load + 0.01) return load;
    const next = direction === "up" ? loads.find((item) => item.load > load + 0.005)
      : loads.slice().reverse().find((item) => item.load < load - 0.005);
    return next?.load ?? load;
  }
  const step = equipment.profile === "barbell" ? 2.5 : getIncrement(entry.kind);
  const minimum = equipment.profile === "barbell" ? equipment.barWeight : getMinimumLoad(entry.kind);
  const next = Math.round((load + (direction === "up" ? step : -step)) * 100) / 100;
  return direction === "up" ? Math.max(load, next) : Math.min(load, Math.max(minimum, next));
}

function getReducedLoad(load, entry, equipment) {
  if (!isNumericLoad(load)) return load;
  if (equipment.profile === "dumbbell") return Math.min(load, roundDumbbellLoadDown(load * 0.95));
  if (isFt2Equipment(equipment)) {
    const loads = getFt2Loads(equipment);
    if (load > loads[loads.length - 1].load + 0.01) return load;
    const next = loads.slice().reverse().find((item) => item.load <= load * 0.95 + 0.005);
    return Math.min(load, next?.load ?? loads[0].load);
  }
  const step = equipment.profile === "barbell" ? 2.5 : getIncrement(entry.kind);
  const minimum = equipment.profile === "barbell" ? equipment.barWeight : getMinimumLoad(entry.kind);
  const steps = Math.max(1, Math.ceil((load * 0.05 - 1e-9) / step));
  return Math.min(load, Math.max(minimum, Math.round((load - steps * step) * 100) / 100));
}

function updateLoadEquipment(field, value) {
  const active = getActiveExercise();
  if (!active || !["profile", "barWeight", "ft2Plates", "ft2AddOn"].includes(field)) return;
  const current = getLoadEquipment(active);
  const optionsOpen = document.querySelector(".equipment-options")?.open;
  state.loadEquipment[getLoadEquipmentKey(active)] = sanitizeLoadEquipment({
    ...current, [field]: value,
    ...(field === "profile" && value === "ft2-stack" && current.profile !== "ft2-stack"
      ? { ft2ColumnConfirmed: false } : {}),
  });
  saveState();
  renderApp();
  const options = document.querySelector(".equipment-options");
  if (options && optionsOpen) options.open = true;
}

function applyEquipmentLoad(value) {
  const active = getActiveExercise();
  const requested = sanitizeLoadNumber(value);
  if (!active || requested === null) return;
  const equipment = getLoadEquipment(active);
  if (isFt2Equipment(equipment) && !getFt2Loads(equipment).some((item) => item.load === requested)) return;
  if (equipment.profile === "ft2-stack") {
    state.loadEquipment[getLoadEquipmentKey(active)] = sanitizeLoadEquipment({ ...equipment, ft2ColumnConfirmed: true });
  }
  const load = equipment.profile === "dumbbell" ? roundDumbbellLoadDown(requested) : requested;
  setExerciseLoad(active, { ...getCurrentSettings(), load, loadLabel: `${load} kg` });
  state.showPlates = false;
  saveState();
  renderApp();
}

function getAdvice(reps, minReps, maxReps, rpe, previousMiss = false) {
  let action = "Garder";
  let type = "hold";
  const atLimit = rpe >= 9.5;
  let reason = "";

  if (reps >= maxReps && !atLimit) {
    action = "Augmenter";
    type = "progress";
  } else if (reps < minReps && previousMiss) {
    action = "Baisser 5%";
    type = "reduce";
    reason = "Deux séances sous la cible à charge comparable.";
  } else if (reps < minReps) {
    reason = "Une seule série sous la cible : garde la charge et réévalue à la prochaine séance.";
  } else if (atLimit) {
    reason = "Série à la limite : garde la charge.";
  }

  return {
    type,
    action,
    label: `Prochaine seance : ${action}`,
    reason,
    fatigue: atLimit && reps <= minReps ? "Fatigue elevee detectee" : "",
  };
}

function getRecordedSetAdvice(entry) {
  const cutoff = entry.date ? Date.parse(entry.date) : Infinity;
  const previous = state.history.reduce((latest, item) => {
    const when = Date.parse(item.date);
    if (!entry.key || item.key !== entry.key || !(when < cutoff)) return latest;
    if (entry.loadEquipment?.profile === "ft2-stack" && item.loadEquipment?.profile !== "ft2-stack") return latest;
    return !latest || when > Date.parse(latest.date) ? item : latest;
  }, null);
  const previousMiss = Boolean(previous && isNumericLoad(entry.load) && previous.load === entry.load
    && previous.minReps === entry.minReps && previous.maxReps === entry.maxReps
    && previous.reps < entry.minReps);
  return getAdvice(entry.reps, entry.minReps, entry.maxReps, entry.rpe, previousMiss);
}

function getAdvicePresentation(advice, entry) {
  if (!advice || !entry) return null;

  if (advice.type === "progress") {
    return {
      tone: "progress",
      headline: "Objectif valide. Tu peux monter.",
      text: `${entry.reps} reps sur ${entry.exercise}. Continue comme ca et augmente a la prochaine seance.`,
    };
  }

  if (advice.type === "reduce") {
    return {
      tone: "reduce",
      headline: "On ajuste pour repartir fort.",
      text: `${entry.reps} reps sur ${entry.exercise}. La prochaine fois, baisse un peu pour repartir plus propre.`,
    };
  }

  return {
    tone: "hold",
    headline: "Solide. Garde cette charge.",
    text: `${entry.reps} reps sur ${entry.exercise}. Verrouille encore cette charge avant de monter.`,
  };
}

function getPendingAdviceSummary() {
  if (!state.pendingSession.length) return null;

  const counts = { progress: 0, hold: 0, reduce: 0 };

  state.pendingSession.forEach((entry) => {
    const advice = getLoadAdvice(entry);
    counts[advice.type] += 1;
  });

  const latestEntry = state.pendingSession[state.pendingSession.length - 1];
  const latestAdvice = getLoadAdvice(latestEntry);

  return {
    counts,
    latestEntry,
    latestAdvice,
    latestPresentation: getAdvicePresentation(latestAdvice, latestEntry),
  };
}

function renderCompactNextCue(advice) {
  if (!advice) return "";

  const value =
    advice.type === "progress"
      ? "Monter"
      : advice.type === "reduce"
      ? "Baisser"
      : "Garder";

  return `
    <div class="next-cue next-cue--${advice.type}">
      <span class="next-cue__label">Prochaine</span>
      <span class="next-cue__value">${value}</span>
    </div>
  `;
}

function calculatePlates(targetWeight, barWeight = 20) {
  if (!isNumericLoad(targetWeight)) return [];

  const plates = [25, 20, 15, 10, 5, 2.5, 1.25];
  let remaining = (targetWeight - barWeight) / 2;
  if (remaining <= 0) return [];

  const result = [];
  for (const plate of plates) {
    while (remaining + 1e-9 >= plate) {
      result.push(plate);
      remaining = Math.round((remaining - plate) * 100) / 100;
    }
  }
  return result;
}

function buildExerciseKey(day, exercise, series) {
  return `${day}__${exercise}__${series}`;
}

function getNextLoadSettingsFromEntry(entry, records = []) {
  if (entry.fixedLoad || isActivationEntry(entry)) {
    const result = entry.fixedLoad ? getFixedProgressionResult(entry, records) : { load: entry.load };
    return { load: result.load, loadLabel: isNumericLoad(result.load) ? `${result.load} kg` : entry.loadLabel,
      deload: false };
  }
  const advice = getRecordedSetAdvice(entry);
  let nextLoad = entry.load;
  let deload = false;
  // Legacy records keep their original convention; new records snapshot the selected equipment.
  const equipment = entry.loadEquipment ? sanitizeLoadEquipment(entry.loadEquipment)
    : sanitizeLoadEquipment({ profile: entry.kind === "dumbbell" ? "dumbbell"
      : entry.kind === "barbell" ? "barbell" : "generic" });

  if (advice.action === "Augmenter" && isNumericLoad(entry.load)) {
    nextLoad = getSteppedLoad(entry.load, "up", entry, equipment);
  }

  if (advice.action === "Baisser 5%" && isNumericLoad(entry.load)) {
    nextLoad = getReducedLoad(entry.load, entry, equipment);
    deload = true;
  }

  return {
    load: nextLoad,
    loadLabel: entry.loadLabel,
    deload,
  };
}

function recomputeExerciseDataForKey(key, changedEntry = null) {
  if (!key) return;

  const current = Object.entries(state.program).flatMap(([day, entries]) =>
    entries.filter((entry) => entry.fixedLoad && getProgramEntryKey(entry, day) === key)
      .map((entry) => ({ ...entry, day })))[0];
  if (current) {
    // Editing an old Top Set must not reinterpret the new fixed-load program.
    if (!changedEntry?.fixedLoad || !isCurrentFixedPlan(changedEntry) || hasWorkoutInProgress()) return;
    const plan = changedEntry.fixedProgression;
    const records = state.history.filter((entry) => entry.fixedProgression?.groupKey === plan.groupKey);
    if (records.some((entry) => entry.fixedProgression.sessionId > plan.sessionId)) return;
    const result = getFixedProgressionResult(changedEntry, records);
    setExerciseLoad(current, { load: result.load, loadLabel: isNumericLoad(result.load) ? `${result.load} kg` : changedEntry.loadLabel,
      deload: false }, current.day);
    return;
  }

  const nextExerciseData = { ...state.exerciseData };
  const latestEntry = state.history
    .filter((item) => item.key === key)
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

  if (!latestEntry) {
    delete nextExerciseData[key];
    state.exerciseData = nextExerciseData;
    return;
  }

  nextExerciseData[key] = getNextLoadSettingsFromEntry(latestEntry);
  state.exerciseData = nextExerciseData;
}

function migrateExerciseIdentity(day, previousEntry, nextEntry) {
  if (!previousEntry || !nextEntry) return;

  const oldEquipmentKey = getLoadEquipmentKey(previousEntry, day);
  const newEquipmentKey = getLoadEquipmentKey(nextEntry, day);
  if (previousEntry.kind === nextEntry.kind && state.loadEquipment[oldEquipmentKey]
    && !state.loadEquipment[newEquipmentKey]) {
    state.loadEquipment[newEquipmentKey] = { ...state.loadEquipment[oldEquipmentKey] };
  }

  const oldKey = getProgramEntryKey(previousEntry, day);
  const newKey = getProgramEntryKey(nextEntry, day);

  if (oldKey === newKey) return;

  const nextExerciseData = { ...state.exerciseData };
  if (Object.prototype.hasOwnProperty.call(nextExerciseData, oldKey)) {
    nextExerciseData[newKey] = nextExerciseData[oldKey];
    delete nextExerciseData[oldKey];
  }
  state.exerciseData = nextExerciseData;

  state.history = state.history.map((item) =>
    item.key === oldKey
      ? {
          ...item,
          key: newKey,
          day,
          exercise: nextEntry.exercise,
          series: nextEntry.series,
        }
      : item
  );

  state.pendingSession = state.pendingSession.map((item) =>
    item.key === oldKey
      ? {
          ...item,
          key: newKey,
          day,
          exercise: nextEntry.exercise,
          series: nextEntry.series,
        }
      : item
  );

  if (state.selectedChartKey === oldKey) {
    state.selectedChartKey = newKey;
  }
}

function getTimerEndTimestamp(seconds) {
  return seconds > 0 ? Date.now() + seconds * 1000 : 0;
}

const EXERCISE_SWAPS = [
  [["Développé couché haltères", "dumbbell"], ["Développé couché Smith", "machine"]],
  [["Développé incliné haltères", "dumbbell"], ["Développé incliné Smith", "machine"]],
  [["Tirage horizontal FT2", "machine"], ["Rowing un bras haltère", "dumbbell"]],
  [["Squat haltères", "dumbbell"], ["Squat Smith", "machine"]],
  [["Soulevé de terre roumain haltères", "dumbbell"], ["Soulevé de terre roumain Smith", "machine"]],
  [["Curl marteau haltères", "dumbbell"], ["Curl haltères", "dumbbell"]],
];

function swapExerciseName(label) {
  return String(label || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function getExercises() {
  return (state.program[state.day] || []).map((entry, i) => state.workoutSwaps[i] || entry);
}

function getExerciseSwapOptions() {
  const active = getActiveExercise();
  if (!active || state.workoutFinished || isActivationEntry(active)) return [];
  const label = swapExerciseName(active.exercise);
  const group = /developpe incline|^incline halteres/.test(label) ? 1
    : /developpe couche/.test(label) ? 0
    : /^(?:rowing (?:un bras )?haltere(?:s)?|rowing poulie(?: ft2)?|tirage horizontal(?: ft2)?)$/.test(label) ? 2
    : /souleve de terre roumain|\brdl\b/.test(label) ? 4
    : /\bsquat\b/.test(label) ? 3
    : /^curl (?:marteau |biceps )?halteres$/.test(label) ? 5 : -1;
  if (group < 0) return [];
  const planned = state.program[state.day] || [];
  const rows = getExercises();
  const matches = (entry) => !isActivationEntry(entry)
    && entry.exercise === active.exercise && entry.kind === active.kind;
  const slots = rows.flatMap((entry, i) => matches(entry) ? [i] : []);
  if (!slots.length || slots.some((i) => i < state.currentIndex)) return [];
  const logged = new Set(state.pendingSession.map((entry) => entry.key));
  if (slots.some((i) => logged.has(getProgramEntryKey(rows[i])) || logged.has(getProgramEntryKey(planned[i])))) return [];
  const sameEquipment = ([exercise, kind]) => {
    const target = swapExerciseName(exercise);
    if (target === label) return true;
    if (target.endsWith("smith")) return /smith|barre guidee/.test(label);
    if (target === "rowing un bras haltere") return active.kind === "dumbbell";
    if (target === "tirage horizontal ft2") return /tirage horizontal|rowing poulie/.test(label);
    return kind === "dumbbell" && active.kind === "dumbbell" && group !== 5;
  };
  return EXERCISE_SWAPS[group].filter((option) => !sameEquipment(option)
    && !rows.some((entry, i) => !slots.includes(i) && !isActivationEntry(entry)
      && swapExerciseName(entry.exercise) === swapExerciseName(option[0]))
    && !planned.some((entry, i) => !slots.includes(i) && !isActivationEntry(entry)
      && swapExerciseName(entry.exercise) === swapExerciseName(option[0])))
    .map(([exercise, kind]) => ({ exercise, kind, slots }));
}

function sanitizeWorkoutSwaps(value, planned = []) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const allowed = EXERCISE_SWAPS.flat();
  return Object.fromEntries(Object.entries(value).flatMap(([slot, entry]) => {
    if (!/^\d+$/.test(slot) || !planned[slot] || isActivationEntry(planned[slot]) || !entry
      || !allowed.some(([name, kind]) => entry.exercise === name && entry.kind === kind)
      || !/^swap-[a-z0-9-]+:/.test(String(entry.trackingSeries))) return [];
    return [[slot, normalizeProgramEntry({ ...entry, defaultLoad: null, loadLabel: "Charge à choisir" })]];
  }));
}

function applyExerciseSwap(index, permanent) {
  const option = getExerciseSwapOptions()[index];
  if (!state.exerciseSwapOpen || !option || !checkStorageBaseline() || state.storageMeta.recoveryBlocked) return;
  const token = "swap-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  const rows = getExercises();
  for (const [j, slot] of option.slots.entries()) {
    const series = `Serie ${j + 1}`;
    const entry = normalizeProgramEntry({ ...rows[slot], exercise: option.exercise, kind: option.kind,
      series, trackingSeries: `${token}:${series}`, defaultLoad: null, loadLabel: "Charge à choisir" });
    if (permanent) {
      state.program[state.day][slot] = entry;
      delete state.workoutSwaps[slot];
    } else {
      state.workoutSwaps[slot] = entry;
    }
  }
  if (permanent) {
    state.programTemplateId = "";
    state.programTemplateTitle = "Programme perso";
  }
  state.exerciseSwapOpen = false;
  state.repsInput = "";
  state.rpe = 8;
  state.showPlates = false;
  saveState();
  renderApp();
}

function renderExerciseSwap() {
  const options = getExerciseSwapOptions();
  if (!state.exerciseSwapOpen || !options.length) return "";
  return `<div class="sheet-overlay"><article class="sheet-card" role="dialog" aria-modal="true" aria-label="Remplacer l’exercice">
    <div class="sheet-card__head"><h3 class="section-title">Remplacer l’exercice</h3>
      <button class="icon-button" data-action="close-exercise-swap" aria-label="Fermer">×</button></div>
    <div class="sheet-card__body stack-md">
      <p class="muted">Les séries déjà faites restent intactes. Ajuste la charge pour le nouveau mouvement.</p>
      ${options.map(({ exercise }, index) => `<div class="stack-sm">
        <strong>${escapeFocusText(exercise)}</strong>
        <button class="button button--primary" data-action="apply-exercise-swap" data-swap-index="${index}">Cette séance seulement</button>
        <button class="button button--ghost" data-action="apply-exercise-swap" data-swap-index="${index}" data-swap-permanent="yes">Modifier mon programme</button>
      </div>`).join("")}
    </div></article></div>`;
}

function getWorkoutPosition(entries = getExercises(), index = state.currentIndex) {
  const active = entries[index];
  if (!active) return null;
  const warmingUp = isActivationEntry(active);
  const identity = (entry) => JSON.stringify([entry.exercise, entry.kind]);
  const exerciseGroups = new Map();
  const seriesIndices = [];

  entries.forEach((entry, position) => {
    const activation = isActivationEntry(entry);
    const key = identity(entry);
    if (!activation) {
      if (!exerciseGroups.has(key)) exerciseGroups.set(key, []);
      exerciseGroups.get(key).push(position);
    }
    if (warmingUp ? activation : !activation && key === identity(active)) seriesIndices.push(position);
  });

  const phaseOf = (indices) => indices.includes(index) ? "current"
    : indices[indices.length - 1] < index ? "done" : "remaining";
  return {
    exercises: [...exerciseGroups.values()].map(phaseOf),
    series: seriesIndices.map((position) => phaseOf([position])),
    warmingUp,
  };
}

function renderFocusProgress(position) {
  if (!position) return "";
  const row = (label, steps) => {
    if (!steps.length) return "";
    const completed = steps.filter((step) => step === "done").length;
    const current = steps.indexOf("current") + 1;
    const remaining = steps.length - completed - (current > 0 ? 1 : 0);
    const spoken = `${label} : ${completed} terminé${completed === 1 ? "" : "s"}${current ? `, ${current} sur ${steps.length} en cours` : ""}, ${remaining} à venir`;
    return `<div class="focus-progress__row" role="group" aria-label="${spoken}">
      <div class="focus-progress__caption" aria-hidden="true"><span>${label}</span><strong>${current || completed}/${steps.length}</strong></div>
      <div class="focus-progress__track" aria-hidden="true">
        ${steps.map((step) => `<span class="focus-progress__step is-${step}"></span>`).join("")}
      </div>
    </div>`;
  };
  return `<div class="focus-progress" aria-label="Progression de la séance">
    ${row("Exercices", position.exercises)}
    ${row(position.warmingUp ? "Échauffement" : "Séries", position.series)}
  </div>`;
}

function getActiveExercise() {
  return getExercises()[state.currentIndex] || null;
}

function getExerciseKey() {
  const active = getActiveExercise();
  if (!active) return "";
  return getProgramEntryKey(active);
}

function getCurrentSettings() {
  const active = getActiveExercise();
  if (!active) return { load: 0, loadLabel: "", deload: false };
  return getSettingsForEntry(active);
}

function getLastPerformance() {
  const active = getActiveExercise();
  if (!active) return null;
  const slot = getExerciseKey();
  const name = (entry) => String(entry.exercise || "").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/\s+/g, " ");
  const activeName = name(active);
  const profile = getLoadEquipment(active).profile;
  let latest = null;
  let latestTime = -Infinity;
  for (const item of state.history) {
    if (item.kind !== active.kind || name(item) !== activeName
      || isActivationEntry(item) !== isActivationEntry(active)) continue;
    // Without a saved equipment profile, never infer an old FT2 weight convention.
    const legacyProfile = item.kind === "barbell" && !/smith|barre guidee/.test(activeName) ? "barbell"
      : item.kind === "dumbbell" ? "dumbbell" : item.key === slot && profile === "generic" ? "generic" : null;
    if ((item.loadEquipment?.profile ?? legacyProfile) !== profile) continue;
    const time = Date.parse(item.date);
    if (!Number.isFinite(time)) continue;
    if (time > latestTime || (time === latestTime && item.key === slot && latest?.key !== slot)) {
      latest = item;
      latestTime = time;
    }
  }
  return latest;
}

function getLoadAdvice(entry, records = state.pendingSession) {
  const profile = entry.loadEquipment?.profile || (entry.kind === "dumbbell" ? "dumbbell" : "generic");
  if (entry.fixedLoad) {
    if (isTemporaryExerciseSwap(entry)) {
      return { type: "hold", action: "Garder", nextLoad: entry.load, profile,
        reason: "Remplacement pour cette séance seulement.", label: "Cette séance seulement", fatigue: "" };
    }
    const result = getFixedProgressionResult(entry, records);
    const action = result.type === "progress" ? "Augmenter" : "Garder";
    const reason = result.type === "progress" ? "Toutes les séries ont atteint la cible sans être à la limite."
      : entry.rpe >= 9.5 ? "Série à la limite : garde la charge."
      : result.total && result.reached === result.total ? "Aucun cran supérieur disponible."
      : result.total ? "Monte seulement quand toutes les séries atteignent la cible sans être à la limite."
      : "Garde la même charge pour cette série.";
    return { type: result.type, action, nextLoad: result.load, profile, reason, label: `Prochaine séance : ${action}`, fatigue: "" };
  }
  const advice = getRecordedSetAdvice(entry);
  const next = getNextLoadSettingsFromEntry(entry);
  if (isActivationEntry(entry)) {
    return { ...advice, type: "hold", action: "Garder", nextLoad: next.load, profile,
      reason: "Série d’activation : garde la charge.", label: "Prochaine séance : Garder" };
  }
  if ((!isNumericLoad(entry.load) || next.load === entry.load) && advice.type !== "hold") {
    return { ...advice, type: "hold", action: "Garder", nextLoad: next.load, profile,
      reason: isNumericLoad(entry.load) ? "Pas d’autre cran disponible dans ce sens." : "Pas de charge chiffrée pour cet exercice.",
      label: "Prochaine séance : Garder" };
  }
  return { ...advice, nextLoad: next.load, profile, reason: advice.reason || (advice.type === "progress"
    ? "Haut de la fourchette atteint sans être à la limite." : "Vise le haut de la fourchette avant de monter.") };
}

function getCurrentAdvice() {
  const reps = parseRepsInput();
  const active = getActiveExercise();
  if (!active || reps === null) return null;
  const entry = { ...active, ...getCurrentSettings(), reps, rpe: state.rpe, key: getExerciseKey(), day: state.day,
    loadEquipment: getLoadEquipment(active), fixedProgression: getFixedProgressionSnapshot(active) };
  return getLoadAdvice(entry, [...state.pendingSession, entry]);
}

function parseRepsInput(value = state.repsInput) {
  const text = String(value ?? "").trim();
  const reps = Number(text);
  return /^\d+$/.test(text) && Number.isSafeInteger(reps) && reps > 0 ? reps : null;
}

function hasValidRepsInput() {
  return parseRepsInput() !== null;
}

function setRepsInputValue(value) {
  const nextValue = sanitizePositiveInteger(value, 0, 1);
  if (!nextValue) return;

  state.repsInput = String(nextValue);
  saveState();

  const input = document.getElementById("reps-input");
  if (input) {
    input.value = state.repsInput;
  }

  syncValidationButton();
}

function getRepQuickPicks(active = getActiveExercise()) {
  if (!active) return [];
  const min = parseRepsInput(active.minReps);
  const max = parseRepsInput(active.maxReps);
  if (!min || !max || max < min) return [];
  if (max - min >= 3) {
    return [min, min + Math.ceil((max - min) / 3), min + Math.ceil(2 * (max - min) / 3), max];
  }
  const start = Math.max(1, min - Math.floor((4 - (max - min + 1)) / 2));
  return [start, start + 1, start + 2, start + 3];
}

function renderRepQuickPicks(active) {
  const picks = getRepQuickPicks(active);
  if (!picks.length) return "";
  return `<div class="rep-quick-picks" role="group" aria-label="Raccourcis de répétitions">
    ${picks.map((reps) => {
      const current = reps === parseRepsInput();
      return `<button class="rep-quick-pick${current ? " is-active" : ""}" type="button"
        data-action="pick-reps" data-reps-value="${reps}" aria-pressed="${current}"
        aria-label="${reps} répétitions"><strong>${reps}</strong></button>`;
    }).join("")}
  </div>`;
}

function getAdviceShortLabel(adviceType) {
  if (adviceType === "progress") {
    return { icon: "+", label: "Monte" };
  }
  if (adviceType === "reduce") {
    return { icon: "-", label: "Baisse" };
  }
  if (adviceType === "empty") {
    return { icon: ".", label: "Start" };
  }
  return { icon: "=", label: "Garde" };
}

function getLastPerformancePreviewCard() {
  const active = getActiveExercise();
  const last = getLastPerformance();

  if (!active || !last) {
    const verdict = getAdviceShortLabel("empty");
    return {
      tone: "empty",
      eyebrow: "Derniere fois",
      verdict,
      title: "Pas encore de serie sur ce slot",
      meta: `Objectif ${active?.targetLabel || "-"} reps`,
    };
  }

  const advice = getLoadAdvice(last, state.history);
  const verdict = getAdviceShortLabel(advice.type);

  return {
    tone: advice.type,
    eyebrow: "Derniere fois",
    verdict,
    title: `${last.reps} reps a ${formatLoad(last.load, last.loadLabel)}`,
    meta: `${last.series} - ${formatDate(last.date)}`,
  };
}

function renderLastPerformancePreviewCard() {
  const preview = getLastPerformancePreviewCard();

  return `
    <div class="workout-preview workout-preview--compact workout-preview--${preview.tone}">
      <div class="workout-preview__compact-copy">
        <span class="workout-preview__eyebrow">${preview.eyebrow}</span>
        <strong class="workout-preview__title">${preview.title}</strong>
        <span class="workout-preview__meta">${preview.meta}</span>
      </div>
      <span class="workout-preview__badge workout-preview__badge--${preview.tone}">
        <span class="workout-preview__badge-icon">${preview.verdict.icon}</span>
        <span class="workout-preview__badge-text">${preview.verdict.label}</span>
      </span>
    </div>
  `;
}

function getNextExercisePreview() {
  const exercises = getExercises();
  const next = exercises[state.currentIndex + 1];

  if (!next) {
    return {
      title: "Derniere serie",
      meta: "Fin de seance juste apres validation",
      tone: "finish",
    };
  }

  const nextSettings = getSettingsForEntry(next);

  return {
    title: `${next.exercise} - ${next.series}`,
    meta: `${formatLoad(nextSettings.load, nextSettings.loadLabel)} - ${next.rest}s de repos`,
    tone: "next",
  };
}

function renderNextExercisePreview() {
  const preview = getNextExercisePreview();

  return `
    <div class="workout-preview workout-preview--${preview.tone}">
      <span class="workout-preview__eyebrow">${preview.tone === "finish" ? "Apres cette serie" : "Serie d'apres"}</span>
      <strong class="workout-preview__title">${preview.title}</strong>
      <span class="workout-preview__meta">${preview.meta}</span>
    </div>
  `;
}

function formatNextAdviceLoad(advice, compact = false) {
  if (!isNumericLoad(advice?.nextLoad)) return "";
  const kg = `${formatCompactNumber(advice.nextLoad).replace(".", ",")} kg`;
  if (advice.profile === "ft2-stack") return `${kg}${compact ? "/col." : " par colonne"}`;
  if (advice.profile === "dumbbell") return `${kg}${compact ? "/halt." : " par haltère"}`;
  return kg;
}

function renderNextLoadAdvice(entry) {
  const advice = getLoadAdvice(entry);
  const target = formatNextAdviceLoad(advice) || "Même charge";
  return `<span class="last-set-card__recommendation">Prochaine fois : ${target}</span>
    <span>${escapeFocusText(advice.reason)}</span>`;
}

function getValidationButtonState(advice = getCurrentAdvice()) {
  if (!advice) {
    return {
      tone: "idle",
      badge: null,
      cta: "Valider",
      aria: "Valider la serie",
    };
  }

  const verdict = getAdviceShortLabel(advice.type);
  const target = formatNextAdviceLoad(advice);
  verdict.label = formatNextAdviceLoad(advice, true) || "Même charge";

  return {
    tone: advice.type,
    badge: verdict,
    cta: "Valider",
    aria: `Valider la série. Prochaine fois : ${target || "même charge"}. ${advice.reason}`,
    detail: `Prochaine fois : ${target || "même charge"}. ${advice.reason}`,
  };
}

function renderValidationButtonContent(advice = getCurrentAdvice()) {
  const buttonState = getValidationButtonState(advice);

  if (!buttonState.badge) {
    return `<span class="validation-button__cta">${buttonState.cta}</span>`;
  }

  return `
    <span class="validation-button__row">
      <span class="validation-button__badge validation-button__badge--${buttonState.tone}" title="${escapeFocusText(buttonState.detail)}">
        <span class="validation-button__badge-icon">${buttonState.badge.icon}</span>
        <span class="validation-button__badge-text">Proch. : ${buttonState.badge.label}</span>
      </span>
      <span class="validation-button__cta">${buttonState.cta}</span>
    </span>
  `;
}

function getValidationButtonClass(advice = getCurrentAdvice()) {
  const buttonState = getValidationButtonState(advice);
  return `button button--primary validation-button validation-button--${buttonState.tone}`;
}

function getValidationButtonLabel(advice = getCurrentAdvice()) {
  return getValidationButtonState(advice).aria;
}

function syncValidationButton() {
  const button = document.getElementById("validate-set-button");
  if (!button) return;
  const advice = getCurrentAdvice();
  button.className = `${getValidationButtonClass(advice)} validation-button--inline`;
  button.innerHTML = renderValidationButtonContent(advice);
  button.setAttribute("aria-label", getValidationButtonLabel(advice));
  button.disabled = !hasValidRepsInput();
  const reps = parseRepsInput();
  document.querySelectorAll(".rep-quick-pick").forEach((pick) => {
    const current = reps === Number(pick.dataset.repsValue);
    pick.classList.toggle("is-active", current);
    pick.setAttribute("aria-pressed", String(current));
  });
  const minus = document.querySelector('[data-action="decrease-reps"]');
  if (minus) minus.disabled = reps === 1;
}

function getExerciseIndexForEntry(entry, day = state.day) {
  if (!entry) return -1;
  return (state.program[day] || []).findIndex(
    (item) => getProgramEntryKey(item, day) === entry.key
      || (item.exercise === entry.exercise && item.series === entry.series)
  );
}

function reopenLastPendingSet(prefill = false) {
  const lastEntry = state.pendingSession.pop();
  if (!lastEntry) return;

  clearWorkoutFeedback();
  clearScheduledRestSound();
  state.day = lastEntry.day;
  state.screen = "workout";
  state.restAlertVisible = false;
  state.timer = { seconds: 0, active: false };
  state.timerTotalSeconds = 0;
  state.timerEndsAt = 0;
  state.workoutFinished = false;
  state.pendingAdvance = null;
  state.workoutSectionFilter = "all";
  state.currentIndex = Math.max(0, getExerciseIndexForEntry(lastEntry, lastEntry.day));
  state.repsInput = prefill ? String(lastEntry.reps) : "";
  state.rpe = prefill ? lastEntry.rpe : 8;
  state.selectedChartKey = lastEntry.key || state.selectedChartKey;

  if (!state.pendingSession.length) {
    state.workoutStartedAt = new Date().toISOString();
  }

  saveState();
  renderApp();
}

function getLastPendingEntry() {
  return state.pendingSession[state.pendingSession.length - 1] || null;
}

function clearWorkoutFeedback() {
  window.clearTimeout(workoutFeedbackTimeoutId);
  workoutFeedbackTimeoutId = null;
  workoutFeedback = null;
}

function hasCurrentWorkoutFeedback() {
  return Boolean(workoutFeedback && state.screen === "workout"
    && workoutFeedback.entry === getLastPendingEntry()
    && workoutFeedback.expiresAt > Date.now());
}

function syncWorkoutFeedbackUI() {
  const fresh = hasCurrentWorkoutFeedback();
  if (!fresh) clearWorkoutFeedback();
  const visible = state.screen === "workout" && Boolean(getLastPendingEntry());
  const identity = document.querySelector(".app-header__identity");
  const branding = document.querySelector(".app-header__branding");
  const feedback = document.getElementById("workout-feedback");
  if (!identity || !branding || !feedback) return;

  identity.classList.toggle("has-feedback", visible);
  branding.setAttribute("aria-hidden", String(visible));
  feedback.hidden = !visible;
  feedback.classList.toggle("is-warning", fresh && !workoutFeedback.saved);
  const record = fresh && workoutFeedback.record;
  feedback.classList.toggle("is-record", record);
  feedback.querySelector("[role='status']").textContent = fresh
    ? (record ? "Record perso" : workoutFeedback.saved ? "Série validée" : "Non sauvegardée") : "";
  feedback.querySelector(".workout-feedback__hint").hidden = !visible || fresh;
}

// Records compare actual work sets on the same exercise and equipment.
function isNewPersonalRecord(entry) {
  if (!entry || isActivationEntry(entry) || !isNumericLoad(entry.load) || entry.load <= 0) return false;
  const profile = entry.loadEquipment?.profile;
  if (!profile || profile === "generic") return false;
  const name = entry.exercise.trim().toLocaleLowerCase("fr");
  let bestLoad = 0;
  let bestRepsAtLoad = 0;
  for (const previous of [...state.history, ...state.pendingSession]) {
    if (previous === entry || isActivationEntry(previous)
      || previous.kind !== entry.kind || previous.exercise.trim().toLocaleLowerCase("fr") !== name
      || previous.loadEquipment?.profile !== profile
      || !isNumericLoad(previous.load) || previous.load <= 0) continue;
    bestLoad = Math.max(bestLoad, previous.load);
    if (previous.load === entry.load) bestRepsAtLoad = Math.max(bestRepsAtLoad, previous.reps);
  }
  return bestLoad > 0 && (entry.load > bestLoad || (bestRepsAtLoad > 0 && entry.reps > bestRepsAtLoad));
}

function showWorkoutFeedback(saved) {
  clearWorkoutFeedback();
  const entry = getLastPendingEntry();
  workoutFeedback = { entry, saved, record: saved && isNewPersonalRecord(entry), expiresAt: Date.now() + 6000 };
  // Update only the header on expiry: a full render would interrupt reps entry.
  workoutFeedbackTimeoutId = window.setTimeout(syncWorkoutFeedbackUI, 6000);
}

function undoValidatedSet() {
  if (state.screen !== "workout" || !getLastPendingEntry()) return;
  reopenLastPendingSet(true);
  scrollWorkoutViewToTop();
}

function getWorkoutDurationMinutes() {
  const startValue = state.workoutStartedAt || state.pendingSession[0]?.date;
  if (!startValue) return 0;

  const startTime = new Date(startValue).getTime();
  const endSource = state.pendingSession[state.pendingSession.length - 1]?.date || new Date().toISOString();
  const endTime = new Date(endSource).getTime();

  if (!Number.isFinite(startTime) || !Number.isFinite(endTime) || endTime <= startTime) {
    return 0;
  }

  return Math.max(1, Math.round((endTime - startTime) / 60000));
}

function getWorkoutDurationLabel() {
  return `${getWorkoutDurationMinutes()} min`;
}

function getWorkoutCompletionSummary() {
  if (!state.pendingSession.length) return null;

  const counts = { progress: 0, hold: 0, reduce: 0 };
  const exercises = new Set();
  let volume = 0;

  state.pendingSession.forEach((entry) => {
    const advice = getLoadAdvice(entry);
    counts[advice.type] += 1;
    exercises.add(entry.exercise);

    if (isNumericLoad(entry.load)) {
      volume += entry.load * entry.reps;
    }
  });

  const dominantAction =
    counts.progress >= counts.hold && counts.progress >= counts.reduce
      ? "progress"
      : counts.reduce > counts.hold
      ? "reduce"
      : "hold";

  const coachLine =
    dominantAction === "progress"
      ? "Tu as valide la seance. Continue sur cette dynamique."
      : dominantAction === "reduce"
      ? "On ajuste legerement et on repart plus propre la prochaine fois."
      : "Bonne seance. On verrouille encore avant de monter.";

  return {
    setCount: state.pendingSession.length,
    exerciseCount: exercises.size,
    counts,
    volumeLabel: volume > 0 ? `${Math.round(volume)} kg` : "Charge libre",
    durationLabel: getWorkoutDurationLabel(),
    coachLine,
  };
}

function renderLastSetActions() {
  const lastEntry = getLastPendingEntry();
  if (!lastEntry || state.workoutFinished) return "";

  return `
    <div class="last-set-card">
      <div class="last-set-card__copy">
        <span class="label">Derniere serie</span>
        <strong>${lastEntry.exercise}</strong>
        <span>${lastEntry.reps} reps - ${formatLoad(lastEntry.load, lastEntry.loadLabel)}</span>
        ${renderNextLoadAdvice(lastEntry)}
      </div>
      <div class="last-set-card__actions">
        <button class="button button--ghost button--compact" data-action="edit-last-set">Corriger</button>
        <button class="button button--ghost button--compact" data-action="undo-last-set">Annuler</button>
      </div>
    </div>
  `;
}

function ensureSelectedChartKeyIsValid() {
  if (state.selectedChartKey && state.history.some((item) => item.key === state.selectedChartKey)) {
    return;
  }

  state.selectedChartKey = state.history[0]?.key || "";
}

function ensureHistoryDetailKeyIsValid() {
  if (state.historyDetailKey && state.history.some((item) => item.day === state.historyDetailKey)) {
    return;
  }

  state.historyDetailKey = "";
}

function openHistoryDetail(key) {
  if (!key) return;
  state.historyDetailKey = key;
  state.selectedChartKey = getPreferredHistoryChartKey(key, state.selectedChartKey);
  saveState();
  renderApp();
}

function closeHistoryDetail() {
  state.historyDetailKey = "";
  saveState();
  renderApp();
}

function openHistoryEditor(index) {
  const sortedHistory = getSortedHistory();
  const entry = sortedHistory[index];
  if (!entry) return;

  const originalIndex = state.history.findIndex(
    (item) => item.key === entry.key && item.date === entry.date && item.series === entry.series
  );
  if (originalIndex < 0) return;

  state.historyEditor = {
    index: originalIndex,
    reps: String(entry.reps ?? ""),
    load: isNumericLoad(entry.load) ? String(entry.load) : "",
    loadLabel: sanitizePlainText(entry.loadLabel, entry.loadLabel || ""),
  };
  renderApp();
}

function closeHistoryEditor() {
  state.historyEditor = null;
  renderApp();
}

function saveHistoryEditor() {
  if (!state.historyEditor) return;

  const nextHistory = [...state.history];
  const entry = nextHistory[state.historyEditor.index];
  if (!entry) {
    state.historyEditor = null;
    renderApp();
    return;
  }

  const reps = sanitizePositiveInteger(state.historyEditor.reps, entry.reps, 1);
  const load = state.historyEditor.load === "" ? null : sanitizeLoadNumber(state.historyEditor.load, entry.load);
  const loadLabel = sanitizePlainText(
    state.historyEditor.loadLabel,
    isNumericLoad(load) ? `${load} kg` : entry.loadLabel || "Charge libre"
  );

  nextHistory[state.historyEditor.index] = {
    ...entry,
    reps,
    load,
    loadLabel,
  };

  const affectedKey = entry.key;
  const affectedEntry = nextHistory[state.historyEditor.index];
  state.history = nextHistory;
  state.historyEditor = null;
  recomputeExerciseDataForKey(affectedKey, affectedEntry);
  ensureSelectedChartKeyIsValid();
  ensureHistoryDetailKeyIsValid();
  saveState();
  renderApp();
}

function deleteHistoryEntry() {
  if (!state.historyEditor) return;
  if (!window.confirm("Supprimer cette serie de l'historique ?")) return;

  const affectedEntry = state.history[state.historyEditor.index];
  const affectedKey = affectedEntry?.key;
  state.history = state.history.filter((_, index) => index !== state.historyEditor.index);
  state.historyEditor = null;
  recomputeExerciseDataForKey(affectedKey, affectedEntry);
  ensureSelectedChartKeyIsValid();
  ensureHistoryDetailKeyIsValid();
  saveState();
  renderApp();
}

function renderHistoryEditorOverlay() {
  if (!state.historyEditor) return "";

  const currentEntry = state.history[state.historyEditor.index];
  if (!currentEntry) return "";

  return `
    <div class="sheet-overlay">
      <article class="sheet-card">
        <div class="sheet-card__head">
          <div>
            <div class="label">Historique</div>
            <h3 class="section-title">Modifier la série</h3>
          </div>
          <button class="icon-button" data-action="close-history-editor" aria-label="Fermer l'edition">
            X
          </button>
        </div>

        <div class="sheet-card__body">
          <div class="muted">${currentEntry.exercise} - ${currentEntry.series} - ${formatDate(currentEntry.date)}</div>
          <div class="grid-2">
            <div class="field-wrap">
              <label class="label" for="history-editor-reps">Reps</label>
              <input id="history-editor-reps" class="input input--editor" type="number" min="1" value="${state.historyEditor.reps}" />
            </div>
            <div class="field-wrap">
              <label class="label" for="history-editor-load">Charge</label>
              <input id="history-editor-load" class="input input--editor" type="number" min="0" step="0.5" value="${state.historyEditor.load}" />
            </div>
          </div>
          <div class="field-wrap">
            <label class="label" for="history-editor-label">Libelle charge</label>
            <input id="history-editor-label" class="input input--editor" type="text" value="${state.historyEditor.loadLabel}" />
          </div>
        </div>

        <div class="sheet-card__actions">
          <button class="button button--danger" data-action="delete-history-entry">Supprimer</button>
          <button class="button button--ghost" data-action="close-history-editor">Annuler</button>
          <button class="button button--primary" data-action="save-history-entry">Enregistrer</button>
        </div>
      </article>
    </div>
  `;
}

function renderProgramTemplatePreviewOverlay() {
  if (!state.programTemplatePreviewId) return "";

  const template = getProgramTemplateById(state.programTemplatePreviewId);
  if (!template) return "";

  const workoutInProgress = hasWorkoutInProgress();
  const alreadyActive = state.programTemplateId === template.id;
  const previewProgram = alreadyActive ? state.program : createProgramTemplate(template.id);
  const accentDay = getDayTheme(template.days[0]).accentDay;
  const goalMeta = template.goal ? getProgramPlannerGoalMeta(template.goal) : null;
  const constraintMeta = template.constraint ? getProgramPlannerConstraintMeta(template.constraint) : null;
  const availablePreviewDays = Object.keys(previewProgram);
  const activePreviewDay = availablePreviewDays.includes(state.programTemplatePreviewDay)
    ? state.programTemplatePreviewDay
    : availablePreviewDays[0] || "";

  return `
    <div class="sheet-overlay">
      <article class="sheet-card template-preview-sheet" data-accent-day="${accentDay}">
        <div class="sheet-card__head">
          <div>
            <div class="label">Aperçu du programme</div>
            <h3 class="section-title">${template.title}</h3>
          </div>
          <button class="icon-button" data-action="close-program-template-preview" aria-label="Fermer l'apercu">
            X
          </button>
        </div>

        <div class="sheet-card__body template-preview">
          <div class="template-preview__intro">
            <div class="template-preview__eyebrow">
              ${[
                template.split === "Recommande" ? "Recommandé" : template.split,
                goalMeta?.title || "",
                constraintMeta?.shortLabel || "",
                formatProgramRhythm(availablePreviewDays.length),
              ]
                .filter(Boolean)
                .join(" · ")}
            </div>
            <div class="template-preview__why">${template.why}</div>
            ${template.note ? `<div class="template-preview__note">${template.note}</div>` : ""}
          </div>

          <div class="program-hint">
            <strong>Ordre des séances</strong>
            <ol class="template-preview__sequence">
              ${availablePreviewDays.map((day) => `<li>${escapeFocusText(day)}</li>`).join("")}
            </ol>
            <span class="muted">Aucun jour imposé.</span>
          </div>
          <p class="program-hint">${alreadyActive ? "C’est déjà ton programme actif." : "Si tu confirmes, ce programme remplace tes séances prévues. Tes anciennes séances restent dans l’historique."}</p>
          ${!alreadyActive && workoutInProgress ? '<p class="template-preview__warning">Termine ta séance en cours avant de changer de programme.</p>' : ""}

          ${
            availablePreviewDays.length > 1
              ? `
                <div class="history-filter-row history-filter-row--compact">
                  ${availablePreviewDays
                    .map(
                      (day) => `
                        <button
                          class="history-filter-chip ${activePreviewDay === day ? "is-active" : ""}"
                          data-action="set-program-preview-day"
                          data-preview-day="${escapeFocusText(day)}"
                          aria-pressed="${activePreviewDay === day ? "true" : "false"}"
                        >
                          ${escapeFocusText(day)}
                        </button>
                      `
                    )
                    .join("")}
                </div>
              `
              : ""
          }

          <div class="template-preview__days">
            ${Object.entries(previewProgram)
              .filter(([day]) => !activePreviewDay || day === activePreviewDay)
              .map(([day, entries]) => {
                const exerciseSummary = summarizeTemplateDayEntries(entries.filter((entry) => !isActivationEntry(entry)));
                const overview = getSessionOverview(entries);

                return `
                  <section class="template-preview__day" data-accent-day="${getDayTheme(day).accentDay}">
                    <div class="template-preview__day-head">
                      <div class="template-preview__day-title">${escapeFocusText(day)}</div>
                      ${overview.duration ? `<span class="session-duration">${overview.duration} estimées</span>` : ""}
                    </div>
                    <p class="template-preview__day-meta">
                      ${overview.exerciseCount} exercice${overview.exerciseCount === 1 ? "" : "s"} · ${overview.workSets} série${overview.workSets === 1 ? "" : "s"} de travail
                      ${overview.activationCount ? ` · ${overview.activationCount} série${overview.activationCount === 1 ? "" : "s"} d’activation` : ""}
                    </p>

                    <ul class="template-preview__exercise-list">
                      ${exerciseSummary
                        .map(
                          (item) => `
                            <li class="template-preview__exercise">
                              <span class="template-preview__exercise-name">${escapeFocusText(item.exercise)}</span>
                              <span class="template-preview__exercise-meta">${escapeFocusText(item.meta)}</span>
                            </li>
                          `
                        )
                        .join("")}
                    </ul>
                  </section>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="sheet-card__actions">
          <button class="button button--ghost" data-action="close-program-template-preview">Retour</button>
          <button
            class="button button--primary"
            data-action="apply-program-template"
            data-template-id="${template.id}" ${alreadyActive || workoutInProgress ? "disabled" : ""}
          >
            ${alreadyActive ? "Programme actuel" : "Confirmer le changement"}
          </button>
        </div>
      </article>
    </div>
  `;
}

function renderPwaUpdateBanner() {
  if (!pwaUpdateReady || pwaUpdateDismissed) return "";

  return `
    <div class="update-banner">
      <div class="update-banner__copy">
        <span class="label">Mise a jour</span>
        <strong>Une nouvelle version est disponible.</strong>
      </div>
      <div class="update-banner__actions">
        <button class="button button--ghost button--compact" data-action="dismiss-update-banner">Plus tard</button>
        <button class="button button--primary button--compact" data-action="refresh-app">Recharger</button>
      </div>
    </div>
  `;
}

function getProgressPercent() {
  const exercises = getExercises();
  if (!exercises.length) return 0;
  const currentStep = state.workoutFinished
    ? exercises.length
    : Math.min(state.currentIndex + 1, exercises.length);
  return Math.round((currentStep / exercises.length) * 100);
}

function getHistoryKeys() {
  const map = new Map();
  state.history.forEach((item) => {
    if (!map.has(item.key)) map.set(item.key, item);
  });
  return [...map.values()];
}

function getCardioTypeMeta(type) {
  return CARDIO_TYPES[type] || CARDIO_TYPES["walk-treadmill"];
}

function getSortedCardioSessions() {
  return state.cardioSessions
    .slice()
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime());
}

function getRecentCardioSessions(days = 7) {
  const now = Date.now();
  const range = days * 24 * 60 * 60 * 1000;
  return getSortedCardioSessions().filter((entry) => {
    const time = new Date(entry.date).getTime();
    return Number.isFinite(time) && now - time <= range;
  });
}

function getBackupExportSnapshot() {
  const lastExportedAt = typeof state.storageMeta.lastExportedAt === "string" ? state.storageMeta.lastExportedAt : "";
  const exportCount = sanitizePositiveInteger(state.storageMeta.exportCount, 0, 0);

  if (!lastExportedAt) {
    return {
      tone: "warn",
      label: "Export recommande",
      shortLabel: "A faire",
      lastExportLabel: "Aucune copie exportée",
      countLabel: `${exportCount} export`,
      note: "L'autosauvegarde locale aide deja, mais un export JSON dans Fichiers ou iCloud reste la vraie securite si le navigateur se vide.",
      stale: true,
    };
  }

  const exportedTime = new Date(lastExportedAt).getTime();
  if (!Number.isFinite(exportedTime)) {
    return {
      tone: "warn",
      label: "Export recommande",
      shortLabel: "A verifier",
      lastExportLabel: "Date inconnue",
      countLabel: `${exportCount} export${exportCount > 1 ? "s" : ""}`,
      note: "Le dernier export n'a pas pu etre relu correctement. Refais un export pour repartir sur une base saine.",
      stale: true,
    };
  }

  const ageDays = Math.floor((Date.now() - exportedTime) / (24 * 60 * 60 * 1000));
  const countLabel = `${exportCount} export${exportCount > 1 ? "s" : ""}`;

  if (ageDays <= 7) {
    return {
      tone: "ok",
      label: "Export a jour",
      shortLabel: "A jour",
      lastExportLabel: formatDateTimeShort(lastExportedAt),
      countLabel,
      note: "Ta copie externe est recente. Continue simplement a reexporter apres une grosse mise a jour ou une bonne semaine d'entrainement.",
      stale: false,
    };
  }

  if (ageDays <= 14) {
    return {
      tone: "soon",
      label: "Export a actualiser",
      shortLabel: "Bientot",
      lastExportLabel: formatDateTimeShort(lastExportedAt),
      countLabel,
      note: "La sauvegarde existe bien, mais elle commence a dater. Un nouvel export te remettrait a l'abri en cas de souci iPhone ou Safari.",
      stale: true,
    };
  }

  return {
    tone: "warn",
    label: "Export a refaire",
    shortLabel: "Retard",
    lastExportLabel: formatDateTimeShort(lastExportedAt),
    countLabel,
    note: "La derniere copie externe est trop ancienne. Refais un export maintenant pour ne pas perdre tes dernieres seances si l'appareil se vide.",
    stale: true,
  };
}

function getWeeklyCardioMinutes(days = 7) {
  return getRecentCardioSessions(days).reduce((total, entry) => total + entry.duration, 0);
}

function getLatestBodyMetric() {
  return getSortedBodyMetrics()[0] || null;
}

function getPreviousBodyMetric() {
  const metrics = getSortedBodyMetrics();
  return metrics[1] || null;
}

function getSortedBodyMetrics() {
  return state.bodyMetrics
    .slice()
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime());
}

function getRecentBodyMetrics(days = 30) {
  const now = Date.now();
  const range = days * 24 * 60 * 60 * 1000;
  return getSortedBodyMetrics().filter((entry) => {
    const time = new Date(entry.date).getTime();
    return Number.isFinite(time) && now - time <= range;
  });
}

function sanitizeBodyChartField(value) {
  return BODY_CHART_FIELDS[value] ? value : "weight";
}

function getBodyChartFieldOptions() {
  return Object.values(BODY_CHART_FIELDS);
}

function getBodyProgressChartData(field = state.bodyChartField, limit = 8) {
  const selectedField = sanitizeBodyChartField(field);
  const meta = BODY_CHART_FIELDS[selectedField];
  const height = 160;
  const width = 320;
  const paddingX = 16;
  const paddingTop = 18;
  const paddingBottom = 26;
  const floorY = height - paddingBottom;
  const validEntries = state.bodyMetrics
    .filter((entry) => {
      const value = entry?.[selectedField];
      const time = new Date(entry?.date).getTime();
      return Number.isFinite(value) && Number.isFinite(time);
    })
    .slice()
    .sort((left, right) => new Date(left.date).getTime() - new Date(right.date).getTime())
    .slice(-limit);

  if (validEntries.length < 2) {
    return {
      ready: false,
      selectedField,
      meta,
      entries: validEntries,
      entryCount: validEntries.length,
    };
  }

  const values = validEntries.map((entry) => Number(entry[selectedField]));
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const innerWidth = width - paddingX * 2;
  const innerHeight = height - paddingTop - paddingBottom;
  const range = maxValue - minValue;
  const pointY = (value) =>
    range === 0
      ? paddingTop + innerHeight / 2
      : paddingTop + ((maxValue - value) / range) * innerHeight;
  const pointX = (index) =>
    validEntries.length === 1
      ? width / 2
      : paddingX + (index / (validEntries.length - 1)) * innerWidth;
  const points = validEntries.map((entry, index) => {
    const value = Number(entry[selectedField]);
    return {
      entry,
      value,
      x: Math.round(pointX(index) * 10) / 10,
      y: Math.round(pointY(value) * 10) / 10,
    };
  });
  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`)
    .join(" ");
  const firstPoint = points[0];
  const lastPoint = points[points.length - 1];
  const areaPath = `${linePath} L${lastPoint.x} ${floorY} L${firstPoint.x} ${floorY} Z`;
  const firstEntry = validEntries[0];
  const latestEntry = validEntries[validEntries.length - 1];
  const delta = Math.round((Number(latestEntry[selectedField]) - Number(firstEntry[selectedField])) * 10) / 10;
  const trend = delta > 0 ? "up" : delta < 0 ? "down" : "flat";

  return {
    ready: true,
    selectedField,
    meta,
    entries: validEntries,
    entryCount: validEntries.length,
    latestValue: Number(latestEntry[selectedField]),
    latestValueLabel: formatOptionalMetric(Number(latestEntry[selectedField]), meta.unit),
    latestDate: latestEntry.date,
    firstDate: firstEntry.date,
    delta,
    deltaLabel: delta === 0 ? "Stable" : formatSignedMetric(delta, meta.unit),
    rangeLabel: `${formatOptionalMetric(minValue, meta.unit)} a ${formatOptionalMetric(maxValue, meta.unit)}`,
    trend,
    points,
    linePath,
    areaPath,
    height,
    width,
    floorY,
  };
}

function getBodyMetricTrend(field, days = 28) {
  const now = Date.now();
  const range = days * 24 * 60 * 60 * 1000;
  const parseTime = (entry) => new Date(entry.date).getTime();
  const sortAsc = (left, right) => parseTime(left) - parseTime(right);
  const all = state.bodyMetrics
    .filter((entry) => Number.isFinite(entry?.[field]) && Number.isFinite(parseTime(entry)))
    .slice()
    .sort(sortAsc);

  if (all.length < 2) return null;

  const recent = all.filter((entry) => now - parseTime(entry) <= range);
  const source = recent.length >= 2 ? recent : all;
  const first = source[0];
  const latest = source[source.length - 1];
  const daySpan = Math.max(1, Math.round((parseTime(latest) - parseTime(first)) / (24 * 60 * 60 * 1000)));
  const delta = Math.round((latest[field] - first[field]) * 10) / 10;
  const weeklyRate = Math.round(((delta / daySpan) * 7) * 10) / 10;

  return {
    field,
    first,
    latest,
    delta,
    weeklyRate,
    daySpan,
    count: source.length,
    recentWindow: recent.length >= 2,
  };
}

function getRecentSessionReviews(days = 21) {
  const now = Date.now();
  const range = days * 24 * 60 * 60 * 1000;
  return state.sessionReviews
    .slice()
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime())
    .filter((entry) => {
      const time = new Date(entry.date).getTime();
      return Number.isFinite(time) && now - time <= range;
    });
}

function getLatestSessionReview() {
  return getRecentSessionReviews(3650)[0] || null;
}

function getHistoryOverviewFilterOptions() {
  const historyDays = Array.from(new Set(getSortedHistory().map((item) => item.day)));
  const orderedDays = [];
  const pushDay = (day) => {
    if (!day || orderedDays.includes(day) || !historyDays.includes(day)) return;
    orderedDays.push(day);
  };

  getProgramDayKeys(state.program).forEach(pushDay);
  historyDays.forEach(pushDay);

  return [
    { key: "all", label: "Tous" },
    ...orderedDays.map((day) => ({ key: day, label: day })),
  ];
}

function sanitizeHistoryOverviewFilter(value) {
  const normalized = typeof value === "string" ? value : "all";
  const options = getHistoryOverviewFilterOptions();
  return options.some((item) => item.key === normalized) ? normalized : "all";
}

function getFilteredHistoryOverviewEntries(filter = state.historyOverviewFilter) {
  const activeFilter = sanitizeHistoryOverviewFilter(filter);
  const entries = getSortedHistory();
  if (activeFilter === "all") return entries;
  return entries.filter((entry) => entry.day === activeFilter);
}

function getHistorySectionFilterOptions() {
  return HISTORY_SECTION_FILTERS;
}

function sanitizeHistorySectionFilter(value) {
  const normalized = typeof value === "string" ? value : "all";
  return HISTORY_SECTION_FILTERS.some((item) => item.key === normalized) ? normalized : "all";
}

function shouldRenderHistorySection(section, filter = state.historySectionFilter) {
  const activeFilter = sanitizeHistorySectionFilter(filter);
  return activeFilter === "all" || activeFilter === section;
}

function sanitizeBodySectionFilter(value) {
  const normalized = typeof value === "string" ? value : "entry";
  return BODY_SECTION_FILTERS.some((item) => item.key === normalized) ? normalized : "entry";
}

function shouldRenderBodySection(section, filter = state.bodySectionFilter) {
  return sanitizeBodySectionFilter(filter) === section;
}

function sanitizeWorkoutSectionFilter(value) {
  const normalized = typeof value === "string" ? value : "all";
  return WORKOUT_SECTION_FILTERS.some((item) => item.key === normalized) ? normalized : "all";
}

function shouldRenderWorkoutSection(section, filter = state.workoutSectionFilter) {
  const activeFilter = sanitizeWorkoutSectionFilter(filter);
  return activeFilter === "all" || activeFilter === section;
}

function sanitizeHistoryDetailSectionFilter(value) {
  const normalized = typeof value === "string" ? value : "all";
  return HISTORY_DETAIL_SECTION_FILTERS.some((item) => item.key === normalized) ? normalized : "all";
}

function shouldRenderHistoryDetailSection(section, filter = state.historyDetailSectionFilter) {
  const activeFilter = sanitizeHistoryDetailSectionFilter(filter);
  return activeFilter === "all" || activeFilter === section;
}

function sanitizeProgramEditorSectionFilter(value) {
  const normalized = typeof value === "string" ? value : "all";
  return PROGRAM_EDITOR_SECTION_FILTERS.some((item) => item.key === normalized) ? normalized : "all";
}

function shouldRenderProgramEditorSection(section, filter = state.programEditorSectionFilter) {
  const activeFilter = sanitizeProgramEditorSectionFilter(filter);
  return activeFilter === "all" || activeFilter === section;
}

function formatOptionalMetric(value, unit = "", fallback = "-") {
  if (!Number.isFinite(value)) return fallback;
  return `${formatCompactNumber(value)}${unit}`;
}

function formatSignedMetric(value, unit = "", fallback = "-") {
  if (!Number.isFinite(value)) return fallback;
  if (value === 0) return `0${unit}`;
  return `${value > 0 ? "+" : ""}${formatCompactNumber(value)}${unit}`;
}

function formatMetricDelta(current, previous, unit = "") {
  if (!Number.isFinite(current) || !Number.isFinite(previous)) return "Pas assez de recul";
  const delta = Math.round((current - previous) * 10) / 10;
  if (delta === 0) return "Stable";
  return `${delta > 0 ? "+" : ""}${formatCompactNumber(delta)}${unit}`;
}

function formatBodyTrendDelta(trend, unit = "", fallback = "Pas assez de recul") {
  if (!trend) return fallback;
  if (trend.delta === 0) return "Stable";
  return formatSignedMetric(trend.delta, unit, fallback);
}

function formatBodyTrendRate(trend, unit = "", fallback = "Pas assez de recul") {
  if (!trend) return fallback;
  return `${formatSignedMetric(trend.weeklyRate, unit, "0" + unit)}/sem`;
}

function getCardioEntryMeta(entry) {
  if (!entry) return "";
  const parts = [];
  if (Number.isFinite(entry.speed)) parts.push(`${formatCompactNumber(entry.speed)} km/h`);
  if (Number.isFinite(entry.incline)) parts.push(`${formatCompactNumber(entry.incline)}%`);
  return parts.join(" · ");
}

function getBodyEntryMeta(entry) {
  if (!entry) return "";
  const parts = [];
  if (Number.isFinite(entry.weight)) parts.push(`Poids ${formatOptionalMetric(entry.weight, " kg")}`);
  if (Number.isFinite(entry.waist)) parts.push(`Tour taille ${formatOptionalMetric(entry.waist, " cm")}`);
  if (Number.isFinite(entry.arms)) parts.push(`Bras ${formatOptionalMetric(entry.arms, " cm")}`);
  if (Number.isFinite(entry.thighs)) parts.push(`Cuisses ${formatOptionalMetric(entry.thighs, " cm")}`);
  return parts.join(" · ");
}

function getActiveBodyGoal() {
  const bodyGoal = state.bodyProfile?.goal;
  if (bodyGoal && bodyGoal !== "auto") {
    return bodyGoal;
  }
  if (state.programPlannerGoal && state.programPlannerGoal !== "classic") {
    return state.programPlannerGoal;
  }
  return state.cycle.goal === "strength" ? "muscle-gain" : "toning";
}

function getBodyGoalMeta(goal = getActiveBodyGoal()) {
  const cardioTarget = getWeeklyCardioTarget();
  const goals = {
    "weight-loss": {
      id: "weight-loss",
      label: "Perte de poids",
      shortLabel: "Cut",
      rateTarget: "-0.2 a -0.7 kg/sem",
      priorityLabel: "Poids + tour de taille",
      cadenceLabel: "1 a 3 mesures / semaine",
      successLabel: "On veut voir le poids baisser a un rythme propre et le tour de taille suivre dans le bon sens.",
      entryHint: "Pour perdre du poids, garde surtout le poids et le tour de taille chaque semaine.",
      cardioLabel: `${cardioTarget} min / sem`,
    },
    toning: {
      id: "toning",
      label: "Tonification",
      shortLabel: "Recomp",
      rateTarget: "Stable a -0.3 kg/sem",
      priorityLabel: "Tour de taille + poids + bras/cuisses",
      cadenceLabel: "1 a 2 mesures / semaine",
      successLabel: "On cherche une taille qui descend, avec un poids plutot stable ou legerement en baisse.",
      entryHint: "Pour tonifier, le plus parlant reste le tour de taille avec quelques mensurations simples.",
      cardioLabel: `${cardioTarget} min / sem`,
    },
    "muscle-gain": {
      id: "muscle-gain",
      label: "Prise de muscle",
      shortLabel: "Masse",
      rateTarget: "+0.1 a +0.25 kg/sem",
      priorityLabel: "Poids + bras/cuisses + tour de taille",
      cadenceLabel: "1 a 2 mesures / semaine",
      successLabel: "On veut un poids qui monte lentement, avec bras/cuisses qui progressent et une taille qui reste sage.",
      entryHint: "Pour une prise de masse propre, garde le poids, le tour de taille et au moins bras ou cuisses.",
      cardioLabel: `${cardioTarget} min / sem`,
    },
    wellbeing: {
      id: "wellbeing",
      label: "Bien-etre + marche",
      shortLabel: "Bien-etre",
      rateTarget: "Pas de pression sur la balance",
      priorityLabel: "Regularite + tour de taille + cardio",
      cadenceLabel: "2 a 4 mesures / mois",
      successLabel: "Le plus important ici, c'est la regularite, une taille stable ou en baisse et plus de mouvement sur la semaine.",
      entryHint: "Pour le bien-etre, reste simple: poids, tour de taille et un peu de cardio suffisent largement.",
      cardioLabel: `${cardioTarget} min / sem`,
    },
  };

  return goals[goal] || goals.toning;
}

function getBodyProfileMeta() {
  return sanitizeBodyProfile(state.bodyProfile);
}

function getBodyProfileWeight() {
  const latestWeighIn = getSortedBodyMetrics().find((entry) => Number.isFinite(entry.weight));
  const latestWeight = sanitizeDecimalNumber(latestWeighIn?.weight, null, 20, 400);
  if (Number.isFinite(latestWeight)) return latestWeight;
  return sanitizeDecimalNumber(state.bodyDraft.weight, null, 20, 400);
}

function roundToNearestFive(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.round(value / 5) * 5;
}

function getBodyNutritionSnapshot() {
  const profile = getBodyProfileMeta();
  const goal = getActiveBodyGoal();
  const goalMeta = getBodyGoalMeta(goal);
  const activityMeta = BODY_ACTIVITY_LEVELS[profile.activity] || BODY_ACTIVITY_LEVELS.moderate;
  const weight = getBodyProfileWeight();
  const age = sanitizePositiveInteger(profile.age, null, 16);
  const height = sanitizeDecimalNumber(profile.height, null, 120, 240);

  if (!Number.isFinite(weight) || !Number.isFinite(age) || !Number.isFinite(height)) {
    return {
      ready: false,
      goal,
      goalMeta,
      activityMeta,
      profile,
      missing: [
        !Number.isFinite(weight) ? "poids" : "",
        !Number.isFinite(age) ? "age" : "",
        !Number.isFinite(height) ? "taille" : "",
      ].filter(Boolean),
    };
  }

  const bmr =
    profile.sex === "female"
      ? 10 * weight + 6.25 * height - 5 * age - 161
      : 10 * weight + 6.25 * height - 5 * age + 5;
  const maintenanceCalories = roundToNearestFive(bmr * activityMeta.factor);
  const calorieAdjustments = {
    "weight-loss": 0.85,
    toning: 0.92,
    "muscle-gain": 1.08,
    wellbeing: 1,
  };
  const proteinRatios = {
    "weight-loss": 2,
    toning: 1.8,
    "muscle-gain": 1.8,
    wellbeing: 1.6,
  };
  const fatPercents = {
    "weight-loss": 0.3,
    toning: 0.3,
    "muscle-gain": 0.25,
    wellbeing: 0.3,
  };

  const targetCalories = roundToNearestFive(maintenanceCalories * (calorieAdjustments[goal] || 1));
  const proteinPerKg = proteinRatios[goal] || 1.8;
  const proteinGrams = Math.round(weight * proteinPerKg);
  const fatCalories = targetCalories * (fatPercents[goal] || 0.3);
  const fatGrams = Math.max(35, Math.round(fatCalories / 9));
  const carbsCalories = Math.max(0, targetCalories - proteinGrams * 4 - fatGrams * 9);
  const carbsGrams = Math.round(carbsCalories / 4);

  const notes = {
    "weight-loss": "Deficit modere pour descendre sans casser les perfs ni la recup.",
    toning: "Petit deficit propre pour lisser la silhouette sans agressivite inutile.",
    "muscle-gain": "Petit surplus pour monter lentement et garder une taille sage.",
    wellbeing: "Base d'entretien pour bouger mieux et tenir sans pression.",
  };

  return {
    ready: true,
    goal,
    goalMeta,
    activityMeta,
    profile,
    weight,
    age,
    height,
    bmr: roundToNearestFive(bmr),
    maintenanceCalories,
    targetCalories,
    proteinGrams,
    proteinPerKg,
    fatGrams,
    carbsGrams,
    note: notes[goal] || notes.toning,
  };
}

function getPhysiqueCoachSnapshot() {
  const goal = getActiveBodyGoal();
  const goalMeta = getBodyGoalMeta(goal);
  const latest = getLatestBodyMetric();
  const previous = getPreviousBodyMetric();
  const recentMeasures = getRecentBodyMetrics(30);
  const weightTrend = getBodyMetricTrend("weight", 28);
  const waistTrend = getBodyMetricTrend("waist", 28);
  const armsTrend = getBodyMetricTrend("arms", 42);
  const thighsTrend = getBodyMetricTrend("thighs", 42);
  const cardioMinutes = getWeeklyCardioMinutes(7);
  const cardioTarget = getWeeklyCardioTarget();
  const weightStable = !!weightTrend && Math.abs(weightTrend.delta) < 0.6;
  const weightDown = !!weightTrend && weightTrend.delta <= -0.4;
  const waistDown = !!waistTrend && waistTrend.delta <= -0.5;
  const armsUp = !!armsTrend && armsTrend.delta >= 0.3;
  const thighsUp = !!thighsTrend && thighsTrend.delta >= 0.5;
  const weightRate = weightTrend?.weeklyRate ?? null;
  const weightNote = weightTrend
    ? `Poids ${formatBodyTrendDelta(weightTrend, " kg")} sur ${weightTrend.daySpan}j.`
    : "";
  const waistNote = waistTrend
    ? ` Tour taille ${formatBodyTrendDelta(waistTrend, " cm")} sur ${waistTrend.daySpan}j.`
    : "";
  const cardioNote = ` Cardio ${cardioMinutes}/${cardioTarget} min sur 7 jours.`;

  let tone = "hold";
  let headline = latest ? "Base de suivi en place" : "Commence par poser ta base";
  let note = latest
    ? "Garde un rythme simple mais regulier pour lire une vraie tendance."
    : goalMeta.entryHint;

  if (goal === "weight-loss") {
    if (!latest) {
      headline = "Pose ton point de depart";
      note = `${goalMeta.entryHint} Deux mesures suffisent deja pour lire la tendance ensuite.`;
    } else if (waistDown && (weightDown || weightStable)) {
      tone = "progress";
      headline = weightStable ? "Recomposition tres propre" : "Perte de poids dans le bon sens";
      note = `${weightNote}${waistNote}${cardioNote} Continue comme ca.`;
    } else if (Number.isFinite(weightRate) && weightRate < -0.9) {
      tone = "reduce";
      headline = "La baisse semble rapide";
      note = `${weightNote}${waistNote} Si l'energie ou les perfs chutent, ralentis legerement.`;
    } else if (weightTrend?.delta > 0.6 && waistTrend?.delta > 0.6) {
      tone = "reduce";
      headline = "Le suivi monte un peu partout";
      note = `${weightNote}${waistNote}${cardioNote} Revois le rythme global si besoin.`;
    } else if (cardioMinutes < cardioTarget * 0.6) {
      headline = "Bonne base, mais la depense peut monter";
      note = `${weightNote}${waistNote}${cardioNote} Encore un peu plus de marche ferait la difference.`;
    } else {
      headline = "La tendance se construit";
      note = `${weightNote}${waistNote} Encore 2 a 3 semaines de suivi et la lecture sera bien plus nette.`;
    }
  }

  if (goal === "toning") {
    if (!latest) {
      headline = "Pose tes reperes silhouette";
      note = `${goalMeta.entryHint} Un tour de taille par semaine change deja tout pour la lecture.`;
    } else if (waistDown && (weightStable || weightDown)) {
      tone = "progress";
      headline = "Silhouette dans le bon sens";
      note = `${weightNote}${waistNote}${cardioNote} Tres bon signal pour une tonification propre.`;
    } else if ((armsUp || thighsUp) && (!waistTrend || waistTrend.delta <= 0.5)) {
      tone = "progress";
      headline = "Bon signal de recomposition";
      note = `${weightNote}${waistNote} Bras ou cuisses montent sans taille qui s'emballe.`;
    } else if (weightTrend?.delta > 0.7 && waistTrend?.delta > 0.7) {
      tone = "reduce";
      headline = "Ca monte un peu trop partout";
      note = `${weightNote}${waistNote}${cardioNote} Ajuste legerement si ce n'est pas ce que tu veux.`;
    } else {
      headline = "Continue a empiler les mesures";
      note = `${weightNote}${waistNote} On cherche surtout une taille qui descend sur quelques semaines.`;
    }
  }

  if (goal === "muscle-gain") {
    if (!latest) {
      headline = "Pose ta base de prise de masse";
      note = `${goalMeta.entryHint} Avec poids, tour de taille et un bras ou une cuisse, tu lis deja beaucoup de choses.`;
    } else if (Number.isFinite(weightRate) && weightRate >= 0.1 && weightRate <= 0.35 && (!waistTrend || waistTrend.delta <= 1.2)) {
      tone = "progress";
      headline = "Prise de masse propre";
      note = `${weightNote}${waistNote}${cardioNote} Le rythme semble bon sans trop de taille.`;
    } else if ((armsUp || thighsUp) && (!waistTrend || waistTrend.delta <= 1.5)) {
      tone = "progress";
      headline = "Bon signal muscle";
      note = `${weightNote}${waistNote} Les mensurations montent dans le bon sens.`;
    } else if ((Number.isFinite(weightRate) && weightRate > 0.45) || (weightTrend?.delta > 1.5 && waistTrend?.delta > 1.2)) {
      tone = "reduce";
      headline = "Le surplus semble un peu haut";
      note = `${weightNote}${waistNote} Si la taille monte trop vite, garde une prise plus lente.`;
    } else if (weightTrend && weightTrend.delta <= 0) {
      headline = "Le poids bouge peu pour une prise de masse";
      note = `${weightNote}${waistNote}${cardioNote} Attends encore un peu ou revois legerement la strategie.`;
    } else {
      headline = "La tendance a encore besoin de recul";
      note = `${weightNote}${waistNote} On veut surtout une hausse lente et propre.`;
    }
  }

  if (goal === "wellbeing") {
    if (!latest) {
      headline = "Commence simple";
      note = `${goalMeta.entryHint} Une mesure de temps en temps et un peu de marche suffisent pour bien suivre.`;
    } else if (recentMeasures.length >= 2 && cardioMinutes >= cardioTarget * 0.6) {
      tone = "progress";
      headline = "Rythme solide et durable";
      note = `${weightNote}${waistNote}${cardioNote} C'est exactement l'esprit recherche ici.`;
    } else if (cardioMinutes < cardioTarget * 0.6) {
      headline = "Base propre, ajoute juste un peu de marche";
      note = `${weightNote}${waistNote}${cardioNote}`;
    } else {
      headline = "Reste simple et regulier";
      note = `${weightNote}${waistNote} Le plus important est de tenir dans le temps.`;
    }
  }

  return {
    goal,
    goalMeta,
    tone,
    toneLabel:
      tone === "progress" ? "En ligne" : tone === "reduce" ? "Ajuste" : "A suivre",
    latest,
    previous,
    recentMeasuresCount: recentMeasures.length,
    cardioMinutes,
    cardioTarget,
    weightTrend,
    waistTrend,
    armsTrend,
    thighsTrend,
    headline,
    note,
  };
}

function getReviewTone(review) {
  if (!review) return "hold";
  if (review.pain >= 2 || review.energy <= 2) return "reduce";
  if (review.energy >= 4 && review.pain === 0) return "progress";
  return "hold";
}

function updateCardioDraft(field, value) {
  state.cardioDraft = sanitizeCardioDraft({
    ...state.cardioDraft,
    [field]: value,
  });
  saveState();
}

function updateBodyDraft(field, value) {
  state.bodyDraft = sanitizeBodyDraft({
    ...state.bodyDraft,
    [field]: value,
  });
  saveState();
}

function updateBodyProfile(field, value) {
  state.bodyProfile = sanitizeBodyProfile({
    ...state.bodyProfile,
    [field]: value,
  });
  saveState();
}

function updateWorkoutReviewDraft(field, value) {
  state.workoutReviewDraft = sanitizeWorkoutReviewDraft({
    ...state.workoutReviewDraft,
    [field]: value,
  });
  saveState();
}

function saveCardioSession() {
  const entry = sanitizeCardioEntry({
    ...state.cardioDraft,
    date: dateInputValueToIso(state.cardioDraft.date),
  });

  if (!entry) {
    window.alert("Renseigne au moins la duree de la seance cardio.");
    return;
  }

  state.cardioSessions = [entry, ...state.cardioSessions]
    .slice()
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime());
  state.cardioDraft = createDefaultCardioDraft();
  saveState();
  renderApp();
}

function clearCardioDraft() {
  state.cardioDraft = createDefaultCardioDraft();
  saveState();
  renderApp();
}

function saveBodyMetric() {
  const entry = sanitizeBodyMetricEntry({
    ...state.bodyDraft,
    date: dateInputValueToIso(state.bodyDraft.date),
  });

  if (!entry) {
    window.alert("Ajoute au moins une mesure avant d'enregistrer.");
    return;
  }

  state.bodyMetrics = [entry, ...state.bodyMetrics]
    .slice()
    .sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime());
  state.bodyDraft = createDefaultBodyDraft();
  saveState();
  renderApp();
}

function clearBodyDraft() {
  state.bodyDraft = createDefaultBodyDraft();
  saveState();
  renderApp();
}

function buildCurrentSessionReview(summary = getWorkoutCompletionSummary()) {
  if (!summary || !state.pendingSession.length) return null;

  return sanitizeSessionReviewEntry({
    day: state.day,
    date: state.pendingSession[state.pendingSession.length - 1]?.date || new Date().toISOString(),
    durationMinutes: getWorkoutDurationMinutes(),
    setCount: summary.setCount,
    exerciseCount: summary.exerciseCount,
    energy: state.workoutReviewDraft.energy,
    pain: state.workoutReviewDraft.pain,
    note: state.workoutReviewDraft.note,
  });
}

function getChartKey(preferredKey = "") {
  return preferredKey || state.selectedChartKey || getHistoryKeys()[0]?.key || getExerciseKey();
}

function getChartEntries(preferredKey = "") {
  const key = getChartKey(preferredKey);
  if (!key) return [];
  return state.history
    .filter((item) => item.key === key)
    .slice(0, 10)
    .reverse();
}

function getChartMetric(entries) {
  return entries.some((item) => isNumericLoad(item.load)) ? "load" : "reps";
}

function getChartData(preferredKey = "") {
  const selectedKey = getChartKey(preferredKey);
  const entries = getChartEntries(selectedKey);
  const metric = getChartMetric(entries);
  const source =
    metric === "load"
      ? entries.filter((item) => isNumericLoad(item.load))
      : entries;

  return {
    metric,
    selectedKey,
    entries: source.map((item) => ({
      ...item,
      shortDate: formatDate(item.date),
      chartValue: metric === "load" ? item.load : item.reps,
    })),
  };
}

function getExerciseChartPriority(series = "") {
  const label = String(series || "").toLowerCase();
  if (label.includes("top set")) return 0;
  if (label.includes("serie 1")) return 1;
  if (label.includes("back-off")) return 2;
  if (label.includes("activation")) return 3;
  return 4;
}

function getPreferredExerciseChartKey(entries = []) {
  const slots = new Map();
  entries.forEach((item) => {
    if (!slots.has(item.key)) {
      slots.set(item.key, {
        key: item.key,
        count: 0,
        hasLoad: false,
        priority: getExerciseChartPriority(item.series),
        lastDate: 0,
      });
    }

    const slot = slots.get(item.key);
    slot.count += 1;
    slot.hasLoad = slot.hasLoad || isNumericLoad(item.load);
    slot.lastDate = Math.max(slot.lastDate, new Date(item.date).getTime() || 0);
  });

  return (
    [...slots.values()].sort(
      (left, right) =>
        left.priority - right.priority ||
        Number(right.hasLoad) - Number(left.hasLoad) ||
        right.count - left.count ||
        right.lastDate - left.lastDate
    )[0]?.key || ""
  );
}

function getDashboardProgressCards(day = state.day, limit = 6) {
  const blocks = getProgramExerciseBlocks(day);

  return blocks
    .map((block) => {
      const candidates = block.entries
        .map((entry) => {
          const key = getProgramEntryKey(entry, day);
          return {
            key,
            series: entry.series,
            count: state.history.filter((item) => item.key === key).length,
          };
        })
        .filter((item) => item.count > 0)
        .sort(
          (left, right) =>
            getHistorySeriesPriority(left.series) - getHistorySeriesPriority(right.series) ||
            right.count - left.count
        );

      const key = candidates[0]?.key || "";
      if (!key) return null;

      const chart = getChartData(key);
      if (!chart.entries.length) return null;

      const latest = chart.entries[chart.entries.length - 1];
      const first = chart.entries[0];
      const delta = Number(((latest.chartValue || 0) - (first.chartValue || 0)).toFixed(1));
      const threshold = chart.metric === "load" ? 0.5 : 1;
      const trend = delta > threshold ? "up" : delta < -threshold ? "down" : "flat";

      return {
        key,
        exercise: latest.exercise,
        series: latest.series,
        day: latest.day,
        accentDay: resolveDayThemeKey(latest.day),
        metric: chart.metric,
        entryCount: chart.entries.length,
        entries: chart.entries.slice(-6),
        latest,
        first,
        delta,
        trend,
        latestValueLabel: formatChartMetricValue(latest.chartValue, chart.metric),
        deltaLabel:
          trend === "flat"
            ? "Stable"
            : `${delta > 0 ? "+" : ""}${formatChartMetricValue(Math.abs(delta), chart.metric)}`,
      };
    })
    .filter(Boolean)
    .slice(0, limit);
}

function buildPersistedState() {
  const sanitizedProgram = sanitizeProgram(state.program);
  const sanitizedCycle = sanitizeCycle(state.cycle);
  const sanitizedTimer = sanitizeTimerState(state.timer);
  const sanitizedPendingSession = sanitizePendingSessionEntries(state.pendingSession);
  const sanitizedHistory = sanitizeHistoryEntries(state.history);
  const sanitizedExerciseData = sanitizeExerciseDataMap(state.exerciseData);
  const sanitizedCardioSessions = sanitizeCardioEntries(state.cardioSessions);
  const sanitizedBodyMetrics = sanitizeBodyMetricEntries(state.bodyMetrics);
  const sanitizedSessionReviews = sanitizeSessionReviewEntries(state.sessionReviews);
  const availableDays = getProgramDayKeys(sanitizedProgram);
  const currentDay = availableDays.includes(state.day) ? state.day : availableDays[0] || "Push";
  const programEditorDay = availableDays.includes(state.programEditorDay)
    ? state.programEditorDay
    : currentDay;

  return {
    schemaVersion: STORAGE_SCHEMA_VERSION,
    restProfileVersion: CURRENT_REST_PROFILE_VERSION,
    savedAt: new Date().toISOString(),
    screen: state.screen,
    program: sanitizedProgram,
    programTemplateId: state.programTemplateId,
    programTemplateTitle: state.programTemplateTitle,
    programEditorDay,
    programPlannerDays: state.programPlannerDays,
    programPlannerGoal: state.programPlannerGoal,
    programPlannerConstraint: state.programPlannerConstraint,
    planSection: state.planSection,
    settingsSection: state.settingsSection,
    cycle: sanitizedCycle,
    exerciseData: sanitizedExerciseData,
    loadEquipment: sanitizeLoadEquipmentMap(state.loadEquipment),
    history: sanitizedHistory,
    cardioSessions: sanitizedCardioSessions,
    bodyMetrics: sanitizedBodyMetrics,
    sessionReviews: sanitizedSessionReviews,
    cardioDraft: sanitizeCardioDraft(state.cardioDraft),
    bodyDraft: sanitizeBodyDraft(state.bodyDraft),
    bodyProfile: sanitizeBodyProfile(state.bodyProfile),
    workoutReviewDraft: sanitizeWorkoutReviewDraft(state.workoutReviewDraft),
    day: currentDay,
    currentIndex: state.currentIndex,
    timer: sanitizedTimer,
    timerTotalSeconds: getTimerTotalSeconds(sanitizedTimer, state.timerTotalSeconds),
    restAlertVisible: state.restAlertVisible,
    restSoundEnabled: state.restSoundEnabled,
    restVibrationEnabled: state.restVibrationEnabled,
    rpe: state.rpe,
    repsInput: state.repsInput,
    showPlates: state.showPlates,
    workoutFinished: state.workoutFinished,
    pendingAdvance: state.pendingAdvance,
    timerEndsAt: state.timerEndsAt,
    workoutStartedAt: state.workoutStartedAt,
    pendingSession: sanitizedPendingSession,
    workoutSwaps: sanitizeWorkoutSwaps(state.workoutSwaps, sanitizedProgram[currentDay]),
    selectedChartKey: state.selectedChartKey,
    historyDetailKey: state.historyDetailKey,
    lastExportedAt: state.storageMeta.lastExportedAt || "",
    backupExportCount: sanitizePositiveInteger(state.storageMeta.exportCount, 0, 0),
    historyOverviewFilter: sanitizeHistoryOverviewFilter(state.historyOverviewFilter),
    historySectionFilter: sanitizeHistorySectionFilter(state.historySectionFilter),
    historyDetailSectionFilter: sanitizeHistoryDetailSectionFilter(state.historyDetailSectionFilter),
    bodySectionFilter: sanitizeBodySectionFilter(state.bodySectionFilter),
    workoutSectionFilter: sanitizeWorkoutSectionFilter(state.workoutSectionFilter),
    programEditorSectionFilter: sanitizeProgramEditorSectionFilter(state.programEditorSectionFilter),
    bodyChartField: sanitizeBodyChartField(state.bodyChartField),
    installHintDismissed: state.installHintDismissed,
    onboardingCompleted: state.onboardingCompleted,
    onboardingStep: state.onboardingStep,
  };
}

function validatePersistedState(data) {
  const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const invalid = () => { throw new Error("Sauvegarde invalide ou incompatible"); };
  if (!isRecord(data)) invalid();
  const has = (key) => Object.prototype.hasOwnProperty.call(data, key);
  if (!["program", "exerciseData", "history", "pendingSession", "cardioSessions", "bodyMetrics",
    "sessionReviews", "onboardingCompleted"].some(has)) invalid();
  if (has("schemaVersion") && (!Number.isInteger(data.schemaVersion) ||
    data.schemaVersion < 1 || data.schemaVersion > STORAGE_SCHEMA_VERSION)) invalid();

  for (const key of ["program", "exerciseData", "cycle", "timer", "cardioDraft", "bodyDraft",
    "bodyProfile", "workoutReviewDraft", "loadEquipment"]) {
    if (has(key) && !isRecord(data[key])) invalid();
  }
  const validDate = (entry) => typeof entry.date === "string" && Number.isFinite(Date.parse(entry.date));
  const validSet = (entry) => typeof entry.day === "string" && typeof entry.exercise === "string" &&
    entry.exercise.trim() && Number.isFinite(Number(entry.reps)) && Number(entry.reps) > 0 && validDate(entry);
  const checks = {
    history: validSet,
    pendingSession: validSet,
    cardioSessions: (entry) => Number.isFinite(Number(entry.duration)) && Number(entry.duration) > 0 && validDate(entry),
    bodyMetrics: (entry) => validDate(entry) && ["weight", "waist", "arms", "thighs"].some((key) =>
      entry[key] !== null && entry[key] !== "" && Number.isFinite(Number(entry[key]))),
    sessionReviews: (entry) => typeof entry.day === "string" && validDate(entry),
  };
  for (const [key, check] of Object.entries(checks)) {
    if (has(key) && (!Array.isArray(data[key]) || !data[key].every((entry) => isRecord(entry) && check(entry)))) invalid();
  }
  if (has("program") && (!Object.keys(data.program).length || !Object.values(data.program).every((day) =>
    Array.isArray(day) && day.every((entry) => isRecord(entry) && typeof entry.exercise === "string" && entry.exercise.trim())))) invalid();
  if (has("exerciseData") && !Object.values(data.exerciseData).every(isRecord)) invalid();
}

function hydrateState(parsed) {
  validatePersistedState(parsed);
  const previous = { ...state, storageMeta: { ...state.storageMeta } };
  try {
    applyPersistedState(parsed);
  } catch (error) {
    Object.assign(state, previous);
    throw error;
  }
}

function applyPersistedState(parsed) {
  state.program = sanitizeProgram(parsed.program);
  const inferredMeta = inferProgramTemplateMeta(state.program);
  state.programTemplateId =
    typeof parsed.programTemplateId === "string" ? parsed.programTemplateId : inferredMeta.id;
  state.programTemplateTitle = sanitizePlainText(parsed.programTemplateTitle, inferredMeta.title);
  state.screen = "dashboard";
  state.exerciseData = sanitizeExerciseDataMap(parsed.exerciseData);
  state.history = sanitizeHistoryEntries(parsed.history);
  state.cardioSessions = sanitizeCardioEntries(parsed.cardioSessions);
  state.bodyMetrics = sanitizeBodyMetricEntries(parsed.bodyMetrics);
  state.sessionReviews = sanitizeSessionReviewEntries(parsed.sessionReviews);
  state.cardioDraft = sanitizeCardioDraft(parsed.cardioDraft);
  state.bodyDraft = sanitizeBodyDraft(parsed.bodyDraft);
  state.bodyProfile = sanitizeBodyProfile(parsed.bodyProfile);
  state.workoutReviewDraft = sanitizeWorkoutReviewDraft(parsed.workoutReviewDraft);
  state.cycle = sanitizeCycle(parsed.cycle);
  state.programPlannerGoal = PROGRAM_PLANNER_GOALS[parsed.programPlannerGoal]
    ? parsed.programPlannerGoal
    : "classic";
  state.programPlannerConstraint = PROGRAM_PLANNER_CONSTRAINTS[parsed.programPlannerConstraint]
    ? parsed.programPlannerConstraint
    : "standard";
  state.programPlannerDays = [3, 4, 5, 6].includes(Number(parsed.programPlannerDays))
    ? Number(parsed.programPlannerDays)
    : Math.min(6, Math.max(3, getProgramDays().length || 4));
  if (!getProgramPlannerAvailableDays(state.programPlannerGoal).includes(state.programPlannerDays)) {
    state.programPlannerDays = getRecommendedProgramPlannerDays(state.programPlannerGoal);
  }
  if (isClassicProgramPlannerGoal(state.programPlannerGoal)) {
    state.programPlannerConstraint = "standard";
  }
  state.planSection = typeof parsed.planSection === "string" ? parsed.planSection : "";
  state.settingsSection = typeof parsed.settingsSection === "string" ? parsed.settingsSection : "";
  const fallbackDay = getProgramDays()[0] || "Push";
  state.day = getProgramDays().includes(parsed.day) ? parsed.day : fallbackDay;
  state.programEditorDay = getProgramDays().includes(parsed.programEditorDay)
    ? parsed.programEditorDay
    : state.day;
  state.currentIndex = Math.min(
    sanitizePositiveInteger(parsed.currentIndex, 0, 0),
    Math.max(0, (state.program[state.day] || []).length - 1)
  );
  state.timer = sanitizeTimerState(parsed.timer);
  state.timerTotalSeconds = getTimerTotalSeconds(state.timer, parsed.timerTotalSeconds);
  state.restAlertVisible = Boolean(parsed.restAlertVisible);
  state.restSoundEnabled = parsed.restSoundEnabled ?? true;
  state.restVibrationEnabled = parsed.restVibrationEnabled ?? true;
  state.rpe = sanitizeDecimalNumber(parsed.rpe, 8, 6, 10);
  const restoredReps = parseRepsInput(parsed.repsInput ?? "");
  state.repsInput = restoredReps === null ? "" : String(restoredReps);
  state.showPlates = false;
  state.loadEquipment = sanitizeLoadEquipmentMap(parsed.loadEquipment);
  state.workoutFinished = Boolean(parsed.workoutFinished);
  state.pendingAdvance = sanitizePendingAdvance(parsed.pendingAdvance);
  state.timerEndsAt = sanitizeTimestamp(parsed.timerEndsAt);
  state.workoutStartedAt = typeof parsed.workoutStartedAt === "string" ? parsed.workoutStartedAt : "";
  state.pendingSession = sanitizePendingSessionEntries(parsed.pendingSession);
  state.workoutSwaps = state.workoutStartedAt ? sanitizeWorkoutSwaps(parsed.workoutSwaps, state.program[state.day]) : {};
  state.exerciseSwapOpen = false;
  state.selectedChartKey = parsed.selectedChartKey || "";
  state.historyDetailKey = parsed.historyDetailKey || "";
  state.historyOverviewFilter = sanitizeHistoryOverviewFilter(parsed.historyOverviewFilter);
  state.historySectionFilter = sanitizeHistorySectionFilter(parsed.historySectionFilter);
  state.historyDetailSectionFilter = sanitizeHistoryDetailSectionFilter(parsed.historyDetailSectionFilter);
  state.bodySectionFilter = sanitizeBodySectionFilter(parsed.bodySectionFilter);
  state.workoutSectionFilter = sanitizeWorkoutSectionFilter(parsed.workoutSectionFilter);
  state.programEditorSectionFilter = sanitizeProgramEditorSectionFilter(parsed.programEditorSectionFilter);
  state.bodyChartField = sanitizeBodyChartField(parsed.bodyChartField);
  state.installHintDismissed = Boolean(parsed.installHintDismissed);
  state.onboardingCompleted = Boolean(parsed.onboardingCompleted);
  state.onboardingStep = Math.max(0, Math.min(parsed.onboardingStep || 0, 2));
  state.historyEditor = null;
  ensureHistoryDetailKeyIsValid();
  state.storageMeta.recoveredFromBackup = false;
  state.storageMeta.backupAvailable = Boolean(readStorageItemSafely(STORAGE_BACKUP_KEY));
  state.storageMeta.lastSavedAt = typeof parsed.savedAt === "string" ? parsed.savedAt : "";
  state.storageMeta.lastExportedAt = typeof parsed.lastExportedAt === "string" ? parsed.lastExportedAt : "";
  state.storageMeta.exportCount = sanitizePositiveInteger(parsed.backupExportCount, 0, 0);
  state.storageMeta.saveError = "";
  state.storageMeta.recoveryBlocked = false;

  const savedRestProfileVersion = sanitizePositiveInteger(
    parsed.restProfileVersion,
    1,
    1
  );
  if (savedRestProfileVersion < CURRENT_REST_PROFILE_VERSION) {
    state.program = applyRecommendedRestProfile(state.program);
  }

  if (state.timer.active && state.timer.seconds > 0 && !state.timerEndsAt) {
    // Migrate old sessions saved before the timer carried a deadline.
    state.timerEndsAt = getTimerEndTimestamp(state.timer.seconds);
  }
  if (state.timer.active && state.timerEndsAt > 0) {
    const remainingMs = state.timerEndsAt - Date.now();
    if (remainingMs <= 0) {
      state.timer = { seconds: 0, active: false };
      state.timerTotalSeconds = 0;
      state.timerEndsAt = 0;
      state.restAlertVisible = true;
    } else {
      state.timer.seconds = Math.ceil(remainingMs / 1000);
      state.timerTotalSeconds = getTimerTotalSeconds(state.timer, state.timerTotalSeconds);
    }
  }
  prepareFixedLoadProgram();
}

function saveState() {
  // Keep unreadable originals intact until an explicit import or reset.
  if (state.storageMeta.recoveryBlocked) {
    syncStorageWarning();
    return false;
  }
  if (!checkStorageBaseline()) return false;
  let payload;
  let serialized;
  try {
    prepareFixedLoadProgram();
    payload = buildPersistedState();
    serialized = JSON.stringify(payload);
  } catch (error) {
    console.error("Erreur preparation sauvegarde", error);
    state.storageMeta.saveError = "Sauvegarde locale impossible";
    syncStorageWarning();
    return false;
  }
  let mainSaved = false;
  let backupSaved = false;

  try {
    localStorage.setItem(STORAGE_KEY, serialized);
    mainSaved = true;
  } catch (error) {
    console.error("Erreur sauvegarde locale principale", error);
  }

  try {
    localStorage.setItem(STORAGE_BACKUP_KEY, serialized);
    backupSaved = true;
  } catch (error) {
    console.error("Erreur sauvegarde backup local", error);
  }

  if (mainSaved) storageBaseline[0] = serialized;
  if (backupSaved) storageBaseline[1] = serialized;
  if (mainSaved || backupSaved) state.storageMeta.lastSavedAt = payload.savedAt;
  state.storageMeta.backupAvailable = backupSaved || Boolean(readStorageItemSafely(STORAGE_BACKUP_KEY));

  if (mainSaved && backupSaved) {
    state.storageMeta.saveError = "";
  } else if (mainSaved) {
    state.storageMeta.saveError = "Backup local indisponible";
  } else if (backupSaved) {
    state.storageMeta.saveError = "Sauvegarde principale indisponible";
  } else {
    state.storageMeta.saveError = "Sauvegarde locale incomplete";
  }
  syncStorageWarning();
  return mainSaved || backupSaved;
}

function renderStorageWarning() {
  if (!state.storageMeta.saveError) return "";
  if (state.storageMeta.externalChange) {
    return `<div class="storage-warning">${STORAGE_CONFLICT_MESSAGE} Tes saisies ici n’ont pas écrasé la sauvegarde récente.
      Exporte-les avant d’actualiser. <button class="button button--ghost button--compact"
      data-action="export-backup">Exporter cette fenêtre</button></div>`;
  }
  if (state.storageMeta.recoveryBlocked) {
    return `<p class="storage-warning">Les copies locales ne sont pas lisibles. Les originaux sont conserves,
      mais les nouvelles modifications ne seront pas sauvegardees. Importe une sauvegarde depuis Config.</p>`;
  }
  return `<p class="storage-warning">${state.storageMeta.saveError}. Par precaution, ne ferme pas l'app :
    exporte tes donnees depuis Config, Sauvegardes.</p>`;
}

function syncStorageWarning() {
  const warning = document.getElementById("storage-warning");
  if (!warning) return;
  warning.innerHTML = renderStorageWarning();
  warning.hidden = !state.storageMeta.saveError;
  const exportButton = warning.querySelector('[data-action="export-backup"]');
  if (exportButton) exportButton.onclick = exportBackup;
}

function readStorageItemSafely(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.error(`Erreur lecture locale (${key})`, error);
    return null;
  }
}

function restoreState() {
  try {
    const [raw, backupRaw] = getStorageSnapshot();
    storageBaseline = [raw, backupRaw];
    state.storageMeta.backupAvailable = Boolean(backupRaw);
    const candidates = [];
    for (const [value, recoveredFromBackup] of [[raw, false], [backupRaw, true]]) {
      if (!value) continue;
      try {
        const parsed = JSON.parse(value);
        validatePersistedState(parsed);
        candidates.push({ parsed, recoveredFromBackup, savedAt: Date.parse(parsed.savedAt) || 0 });
      } catch (error) {
        console.error("Copie locale illisible", error);
      }
    }
    // A failed primary write can leave the backup newer than the primary.
    candidates.sort((left, right) => right.savedAt - left.savedAt);
    for (const candidate of candidates) {
      try {
        hydrateState(candidate.parsed);
        state.storageMeta.recoveredFromBackup = candidate.recoveredFromBackup;
        return;
      } catch (error) {
        console.error("Restauration locale impossible", error);
      }
    }
    if (raw || backupRaw) {
      state.storageMeta.saveError = "Lecture locale impossible";
      state.storageMeta.recoveryBlocked = true;
      state.onboardingCompleted = true;
      state.installHintDismissed = true;
    }
  } catch (error) {
    console.error("Erreur localStorage", error);
    state.storageMeta.saveError = "Lecture locale impossible";
  }
}

function seedPreviewData() {
  if (state.history.length > 0) return;

  const benchKey = buildExerciseKey("Push", "Developpe couche", "Top Set");
  const curlKey = buildExerciseKey("Pull", "Curl poulie", "Serie 1");

  state.history = [
    { key: benchKey, day: "Push", exercise: "Developpe couche", series: "Top Set", kind: "barbell", load: 62.5, loadLabel: "62.5 kg", reps: 6, rpe: 8.5, minReps: 6, maxReps: 8, date: "2026-03-22T18:00:00.000Z" },
    { key: benchKey, day: "Push", exercise: "Developpe couche", series: "Top Set", kind: "barbell", load: 65, loadLabel: "65 kg", reps: 8, rpe: 9, minReps: 6, maxReps: 8, date: "2026-03-29T18:00:00.000Z" },
    { key: benchKey, day: "Push", exercise: "Developpe couche", series: "Top Set", kind: "barbell", load: 67.5, loadLabel: "67.5 kg", reps: 6, rpe: 9, minReps: 6, maxReps: 8, date: "2026-04-05T18:00:00.000Z" },
    { key: curlKey, day: "Pull", exercise: "Curl poulie", series: "Serie 1", kind: "isolation", load: null, loadLabel: "leger", reps: 14, rpe: 8, minReps: 12, maxReps: 12, date: "2026-04-03T18:00:00.000Z" },
  ];

  state.exerciseData[benchKey] = {
    load: 67.5,
    loadLabel: "67.5 kg",
    deload: false,
  };

  if (!state.selectedChartKey) {
    state.selectedChartKey = benchKey;
  }

  saveState();
}

function resetWorkoutState() {
  state.workoutSwaps = {};
  state.exerciseSwapOpen = false;
  clearWorkoutFeedback();
  state.currentIndex = 0;
  state.repsInput = "";
  state.rpe = 8;
  state.workoutReviewDraft = createDefaultWorkoutReviewDraft();
  state.showPlates = false;
  state.timer = { seconds: 0, active: false };
  state.timerTotalSeconds = 0;
  state.timerEndsAt = 0;
  state.workoutFinished = false;
  state.restAlertVisible = false;
  state.workoutSectionFilter = "all";
  state.pendingAdvance = null;
  state.workoutStartedAt = "";
  clearScheduledRestSound();
  prepareFixedLoadProgram();
}

function startWorkoutDay(day, { restart = false } = {}) {
  if (!getProgramDays().includes(day)) return;
  if (hasWorkoutInProgress()) {
    if (day === state.day && !restart) {
      state.screen = "workout";
      saveState();
      renderApp();
      return;
    }
    if (!window.confirm("Abandonner la seance en cours et en commencer une nouvelle ? Les series non enregistrees seront perdues.")) return;
  }
  state.day = day;
  state.pendingSession = [];
  resetWorkoutState();
  state.workoutStartedAt = new Date().toISOString();
  state.screen = "workout";
  saveState();
  renderApp();
}

function scrollWorkoutViewToTop() {
  const repsInput = document.getElementById("reps-input");
  if (repsInput) {
    repsInput.blur();
  }

  const scrollToTop = () => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    root.scrollTop = 0;
  };

  scrollToTop();
  window.setTimeout(scrollToTop, 140);
}

function scrollDashboardProgressChartIntoView() {
  const chart = document.getElementById("dashboard-progress-chart");
  if (!chart) return;
  chart.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleValidation() {
  const active = getActiveExercise();
  const reps = parseRepsInput();
  if (!active || state.workoutFinished || reps === null) return;
  const settings = getCurrentSettings();
  const equipment = getLoadEquipment(active);
  if (equipment.profile === "ft2-stack" && !equipment.ft2ColumnConfirmed) {
    setExerciseLoad(active, settings);
    state.loadEquipment[getLoadEquipmentKey(active)] = sanitizeLoadEquipment({ ...equipment, ft2ColumnConfirmed: true });
  }
  state.showPlates = false;
  if (!state.workoutStartedAt) {
    state.workoutStartedAt = new Date().toISOString();
  }

  state.restAlertVisible = false;
  state.pendingSession.push({
    key: getExerciseKey(),
    day: state.day,
    exercise: active.exercise,
    series: active.series,
    kind: active.kind,
    loadEquipment: getLoadEquipment(active),
    ...(active.fixedLoad ? { fixedLoad: true, fixedProgression: getFixedProgressionSnapshot(active) } : {}),
    minReps: active.minReps,
    maxReps: active.maxReps,
    target: active.targetLabel,
    load: getCurrentSettings().load,
    loadLabel: getCurrentSettings().loadLabel || active.loadLabel,
    reps,
    rpe: state.rpe,
    rest: active.rest,
    date: new Date().toISOString(),
  });

  const isLastExercise = state.currentIndex >= getExercises().length - 1;
  state.pendingAdvance = null;
  state.timer = isLastExercise
    ? { seconds: 0, active: false }
    : { seconds: active.rest, active: active.rest > 0 };
  state.timerTotalSeconds = isLastExercise ? 0 : active.rest;
  state.timerEndsAt = isLastExercise || active.rest <= 0 ? 0 : getTimerEndTimestamp(active.rest);
  state.repsInput = "";
  state.rpe = 8;

  if (!isLastExercise && active.rest > 0) {
    scheduleRestSound(active.rest);
  } else {
    clearScheduledRestSound();
  }

  if (isLastExercise) {
    state.workoutFinished = true;
    state.currentIndex = 0;
  } else {
    state.currentIndex += 1;
  }

  const saved = saveState();
  showWorkoutFeedback(saved);
  renderApp();
  if (saved) {
    document.getElementById("workout-feedback")?.classList.add("is-just-validated");
    document.querySelector(".focus-progress")?.classList.add("is-just-validated");
  }
  scrollWorkoutViewToTop();
}

function finalizeWorkout() {
  if (!state.pendingSession.length) {
    state.workoutSwaps = {};
    state.exerciseSwapOpen = false;
    state.workoutFinished = false;
    state.workoutStartedAt = "";
    state.workoutReviewDraft = createDefaultWorkoutReviewDraft();
    state.screen = "dashboard";
    renderApp();
    return;
  }

  const nextExerciseData = { ...state.exerciseData };
  const summary = getWorkoutCompletionSummary();
  const reviewEntry = buildCurrentSessionReview(summary);

  const processed = new Set();
  state.pendingSession.forEach((entry) => {
    if (!entry.fixedLoad) {
      nextExerciseData[entry.key] = getNextLoadSettingsFromEntry(entry);
      return;
    }
    const groupKey = entry.fixedProgression?.groupKey;
    if (processed.has(groupKey) || !isCurrentFixedPlan(entry)) return;
    processed.add(groupKey);
    const result = getFixedProgressionResult(entry, state.pendingSession);
    if (result.type === "progress") setExerciseLoad(entry,
      { load: result.load, loadLabel: `${result.load} kg`, deload: false }, entry.day, nextExerciseData);
  });

  state.history = [...state.pendingSession.slice().reverse(), ...state.history];
  if (reviewEntry) {
    state.sessionReviews = [reviewEntry, ...state.sessionReviews];
  }
  state.exerciseData = nextExerciseData;
  state.selectedChartKey = state.pendingSession[state.pendingSession.length - 1]?.key || "";
  state.pendingSession = [];
  state.workoutSwaps = {};
  state.exerciseSwapOpen = false;
  state.workoutFinished = false;
  state.currentIndex = 0;
  state.timer = { seconds: 0, active: false };
  state.restAlertVisible = false;
  clearScheduledRestSound();
  state.timerTotalSeconds = 0;
  state.timerEndsAt = 0;
  state.workoutStartedAt = "";
  state.workoutReviewDraft = createDefaultWorkoutReviewDraft();
  state.screen = "dashboard";
  saveState();
  renderApp();
}

function clearAllData() {
  if (!window.confirm("Effacer definitivement toutes tes donnees, programmes et seances ? Exporte une sauvegarde avant de continuer.")) return;
  if (!checkStorageBaseline()) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
    storageBaseline[0] = null;
    localStorage.removeItem(STORAGE_BACKUP_KEY);
    storageBaseline[1] = null;
  } catch (error) {
    state.storageMeta.saveError = "Réinitialisation incomplète.";
    syncStorageWarning();
    return;
  }
  state.program = createProgramCopy();
  state.programTemplateId = "ppl-upper-4";
  state.programTemplateTitle = "PPL + Upper";
  state.programEditorDay = "Push";
  state.programEditorReorderMode = false;
  state.programPlannerDays = 4;
  state.programPlannerGoal = "classic";
  state.programPlannerConstraint = "standard";
  state.planSection = "";
  state.settingsSection = "";
  state.cycle = createDefaultCycle();
  state.exerciseData = {};
  state.loadEquipment = {};
  state.history = [];
  state.cardioSessions = [];
  state.bodyMetrics = [];
  state.sessionReviews = [];
  state.cardioDraft = createDefaultCardioDraft();
  state.bodyDraft = createDefaultBodyDraft();
  state.bodyProfile = createDefaultBodyProfile();
  state.workoutReviewDraft = createDefaultWorkoutReviewDraft();
  state.pendingSession = [];
  state.selectedChartKey = "";
  state.historyDetailKey = "";
  state.historyOverviewFilter = "all";
  state.bodyChartField = "weight";
  state.installHintDismissed = false;
  state.onboardingCompleted = false;
  state.onboardingStep = 0;
  state.restAlertVisible = false;
  state.pendingAdvance = null;
  state.timer = { seconds: 0, active: false };
  state.timerTotalSeconds = 0;
  state.timerEndsAt = 0;
  state.restSoundEnabled = true;
  state.restVibrationEnabled = true;
  state.historyEditor = null;
  state.programEntryEditor = null;
  state.storageMeta = {
    lastSavedAt: "",
    lastExportedAt: "",
    exportCount: 0,
    backupAvailable: false,
    recoveredFromBackup: false,
    saveError: "",
  };
  resetWorkoutState();
  state.day = "Push";
  state.screen = "dashboard";
  renderApp();
}

function setHistoryOverviewFilter(filter) {
  state.historyOverviewFilter = sanitizeHistoryOverviewFilter(filter);
  saveState();
  renderApp();
}

function setHistorySectionFilter(filter) {
  state.historySectionFilter = sanitizeHistorySectionFilter(filter);
  saveState();
  renderApp();
}

function openHistorySection(section, options = {}) {
  state.screen = "history";
  state.planSection = "";
  state.settingsSection = "";
  state.historyDetailKey = "";
  state.historySectionFilter = sanitizeHistorySectionFilter(section);
  if (section === "body") {
    state.bodySectionFilter = sanitizeBodySectionFilter(options.bodySection || "entry");
  }
  saveState();
  renderApp();
}

function setHistoryDetailSectionFilter(filter) {
  state.historyDetailSectionFilter = sanitizeHistoryDetailSectionFilter(filter);
  saveState();
  renderApp();
}

function setBodySectionFilter(filter) {
  state.bodySectionFilter = sanitizeBodySectionFilter(filter);
  saveState();
  renderApp();
}

function setWorkoutSectionFilter(filter) {
  state.workoutSectionFilter = sanitizeWorkoutSectionFilter(filter);
  saveState();
  renderApp();
}

function setProgramEditorSectionFilter(filter) {
  state.programEditorSectionFilter = sanitizeProgramEditorSectionFilter(filter);
  saveState();
  renderApp();
}

function setProgramTemplatePreviewDay(day) {
  state.programTemplatePreviewDay = typeof day === "string" ? day : "";
  renderApp();
}

function setBodyChartField(field) {
  state.bodyChartField = sanitizeBodyChartField(field);
  saveState();
  renderApp();
}

async function exportBackup() {
  const exportStamp = new Date().toISOString();
  const exportCount = sanitizePositiveInteger(state.storageMeta.exportCount, 0, 0) + 1;
  const stamp = exportStamp.replace(/[:T]/g, "-").slice(0, 16);
  const filename = `elite-train-backup-${stamp}.json`;
  let nutrition;
  try {
    if (!window.EliteNutrition?.backupSnapshot) throw new Error("Nutrition indisponible");
    nutrition = window.EliteNutrition.backupSnapshot();
  } catch (error) {
    window.alert("La sauvegarde complète n’a pas pu être créée : les données Nutrition sont indisponibles ou illisibles. Rien n’a été modifié.");
    return;
  }
  const payload = {
    ...(nutrition === undefined ? {} : { nutrition }),
    version: STORAGE_SCHEMA_VERSION,
    exportedAt: exportStamp,
    source: "elite-train-iphone",
    data: { ...buildPersistedState(), lastExportedAt: exportStamp, backupExportCount: exportCount },
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  let shared = false;
  if (typeof File === "function" && navigator.canShare && navigator.share) {
    const files = [new File([blob], filename, { type: blob.type })];
    try {
      if (navigator.canShare({ files })) {
        await navigator.share({ files, title: "Sauvegarde Elite Train" });
        shared = true;
      }
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  if (!shared) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  state.storageMeta.lastExportedAt = exportStamp;
  state.storageMeta.exportCount = exportCount;
  saveState();
  renderApp();
}

async function importBackupFromFile(file) {
  if (!file) return;
  const readId = ++backupReadId;
  try {
    const raw = await file.text();
    if (readId !== backupReadId || state.screen !== "settings") return;
    const parsed = JSON.parse(raw);
    const isEnvelope = parsed !== null && typeof parsed === "object" &&
      Object.prototype.hasOwnProperty.call(parsed, "data");
    if (isEnvelope && ((parsed.source !== undefined && parsed.source !== "elite-train-iphone") ||
      (parsed.version !== undefined && (!Number.isInteger(parsed.version) || parsed.version < 1 ||
        parsed.version > STORAGE_SCHEMA_VERSION)))) throw new Error("Sauvegarde incompatible");
    const nextState = isEnvelope ? parsed.data : parsed;
    validatePersistedState(nextState);
    const date = [isEnvelope ? parsed.exportedAt : null, nextState.lastExportedAt, nextState.savedAt]
      .find((value) => typeof value === "string" && Number.isFinite(Date.parse(value)));
    const importedState = {
      ...nextState,
      lastExportedAt: [nextState.lastExportedAt, isEnvelope ? parsed.exportedAt : null]
        .find((value) => typeof value === "string" && Number.isFinite(Date.parse(value))) || "",
      backupExportCount: sanitizePositiveInteger(nextState.backupExportCount, 1, 0),
    };
    const hasNutrition = isEnvelope && Object.prototype.hasOwnProperty.call(parsed, "nutrition");
    const nutrition = hasNutrition ? window.EliteNutrition.validateBackup(parsed.nutrition) : undefined;
    const nutritionBaseline = hasNutrition ? window.EliteNutrition.backupRaw() : undefined;
    backupPreview = { data: importedState, date, name: file.name, nutrition, nutritionBaseline };
    renderApp();
  } catch (error) {
    if (readId === backupReadId && state.screen === "settings") {
      window.alert("Ce fichier n’est pas une sauvegarde Elite Train compatible. Rien n’a été modifié.");
    }
  }
}

function getBackupSessionCount(entries = []) {
  return new Set(entries.map((entry) => `${entry.day}|${getDayKey(entry.date)}`)).size;
}

function renderBackupPreview() {
  if (!backupPreview || state.screen !== "settings") return "";
  const { data, date, name, nutrition } = backupPreview;
  const count = data.history?.length || 0;
  const current = state.history.length;
  const bodyCount = data.bodyMetrics?.length || 0;
  const cardioCount = data.cardioSessions?.length || 0;
  const pending = data.pendingSession?.length || 0;
  return `
    <dialog id="backup-preview-dialog" class="sheet-card backup-preview" aria-labelledby="backup-preview-title"
      aria-describedby="backup-preview-warning">
      <div class="sheet-card__head">
        <div><div class="label">Sauvegarde</div><h3 class="section-title" id="backup-preview-title">Aperçu de la restauration</h3></div>
      </div>
      <div class="sheet-card__body stack-sm">
        <p class="backup-preview__filename">${escapeFocusText(name || "Fichier de sauvegarde")}</p>
        <dl class="backup-preview__facts">
          <div><dt>Date de la sauvegarde</dt><dd>${date ? escapeFocusText(formatDateTimeShort(date)) : "Date inconnue"}</dd></div>
          <div><dt>Séances dans le fichier</dt><dd>${getBackupSessionCount(data.history)} · ${count} série${count !== 1 ? "s" : ""}</dd></div>
          <div><dt>Séries sur cet appareil</dt><dd>${current}</dd></div>
          <div><dt>Cardio et mesures</dt><dd>${cardioCount} cardio · ${bodyCount} mesures</dd></div>
          <div><dt>Nutrition</dt><dd>${nutrition ? `${nutrition.meals.length} repas · ${nutrition.goals ? "objectifs inclus" : "sans objectifs"} · ${nutrition.weigh.length} pesées archivées` : "Absente du fichier : journal et objectifs actuels conservés"}</dd></div>
          ${pending ? `<div><dt>Séance en cours dans le fichier</dt><dd>${pending} séries</dd></div>` : ""}
        </dl>
        <p class="program-hint" id="backup-preview-warning">Restaurer remplace le programme, l’historique, les mesures et les réglages de cet appareil.${nutrition ? " Le journal et les objectifs Nutrition actuels seront aussi remplacés." : ""} Rien n’est fusionné ni modifié avant ta confirmation. Annule et exporte une copie si tu veux garder les données actuelles.</p>
      </div>
      <div class="sheet-card__actions backup-preview__actions">
        <button class="button button--ghost" data-action="close-backup-preview" autofocus>Annuler</button>
        <button class="button button--primary" data-action="restore-backup">Restaurer cette sauvegarde</button>
      </div>
    </dialog>`;
}

function closeBackupPreview() {
  backupPreview = null;
  document.getElementById("backup-preview-dialog")?.close();
  renderApp();
  document.querySelector('[data-action="import-backup"]')?.focus({ preventScroll: true });
}

function restoreBackupPreview() {
  if (!backupPreview || state.screen !== "settings") return;
  if (!checkStorageBaseline()) {
    closeBackupPreview();
    window.alert("Une autre fenêtre a sauvegardé. Exporte tes saisies ici et actualise avant de restaurer.");
    return;
  }
  const { data: importedState, nutrition, nutritionBaseline } = backupPreview;
  if (nutrition !== undefined) {
    try {
      if (window.EliteNutrition.backupRaw() !== nutritionBaseline) throw new Error("Données modifiées");
    } catch (error) {
      closeBackupPreview();
      window.alert("Les données Nutrition ont changé. Exporte une copie si tu veux les garder, puis rouvre le fichier.");
      return;
    }
  }
  const previous = { ...state, storageMeta: { ...state.storageMeta } };
  backupPreview = null;
  let nutritionWritten = false;
  try {
    hydrateState(importedState);
    if (nutrition !== undefined) {
      window.EliteNutrition.restoreRaw(JSON.stringify(nutrition));
      nutritionWritten = true;
    }
    if (!saveState()) throw new Error("Écriture locale impossible");
  } catch (error) {
    Object.assign(state, previous);
    let rolledBack = true;
    if (nutritionWritten) {
      try { window.EliteNutrition.restoreRaw(nutritionBaseline); }
      catch (rollbackError) { rolledBack = false; console.error(rollbackError); }
    }
    renderApp();
    window.alert(rolledBack ? "La restauration a échoué. Les données affichées avant l’import sont conservées."
      : "La restauration n’a pas été complète. Vérifie tes données avant de réessayer.");
    return;
  }
  if (nutritionWritten) window.EliteNutrition.resetView();
  clearWorkoutFeedback();
  clearScheduledRestSound();
  renderApp({resetScroll: true});
  window.alert("Sauvegarde restaurée sur cet appareil.");
}

function dismissInstallHint() {
  state.installHintDismissed = true;
  saveState();
  renderApp();
}

function setProgramEditorDay(day) {
  if (!getProgramDays().includes(day)) return;
  state.programEditorDay = day;
  saveState();
  renderApp();
}

function toggleProgramEditorReorderMode() {
  state.programEditorReorderMode = !state.programEditorReorderMode;
  saveState();
  renderApp();
}

function updateProgramEntry(day, index, field, value) {
  const dayEntries = [...(state.program[day] || [])];
  const currentEntry = dayEntries[index];
  if (!currentEntry) return;

  const nextEntry = { ...currentEntry };
  const currentRecommendedRest = getRecommendedRest(currentEntry);

  if (field === "exercise" || field === "series" || field === "loadLabel") {
    nextEntry[field] = sanitizePlainText(value, currentEntry[field]);
  }

  if (field === "kind") {
    nextEntry.kind = ["barbell", "machine", "dumbbell", "isolation"].includes(value)
      ? value
      : currentEntry.kind;
  }

  if (field === "minReps") {
    nextEntry.minReps = sanitizePositiveInteger(value, currentEntry.minReps, 1);
  }

  if (field === "maxReps") {
    nextEntry.maxReps = sanitizePositiveInteger(value, currentEntry.maxReps, 1);
  }

  if (field === "rest") {
    nextEntry.rest = sanitizePositiveInteger(value, currentEntry.rest, 0);
  }

  if (field === "defaultLoad") {
    nextEntry.defaultLoad = sanitizeLoadNumber(value, currentEntry.defaultLoad);
    if (!nextEntry.loadLabel || nextEntry.loadLabel === currentEntry.loadLabel) {
      nextEntry.loadLabel = isNumericLoad(nextEntry.defaultLoad)
        ? `${nextEntry.defaultLoad} kg`
        : "Charge libre";
    }
  }

  const normalizedEntry = normalizeProgramEntry(nextEntry, currentEntry);
  if (
    field !== "rest" &&
    ["exercise", "series", "kind", "minReps", "maxReps"].includes(field) &&
    currentEntry.rest === currentRecommendedRest
  ) {
    normalizedEntry.rest = getRecommendedRest(normalizedEntry);
  }
  if (currentEntry.fixedLoad) {
    updateFixedProgramExercise(day, currentEntry, normalizedEntry);
    saveState();
    renderApp();
    return;
  }
  dayEntries[index] = normalizedEntry;
  state.program = {
    ...state.program,
    [day]: dayEntries,
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";
  migrateExerciseIdentity(day, currentEntry, normalizedEntry);

  saveState();
  renderApp();
}

function updateFixedProgramExercise(day, current, next) {
  const settings = getSettingsForEntry(current, day);
  const changedLoad = current.defaultLoad !== next.defaultLoad || current.loadLabel !== next.loadLabel;
  state.program[day] = (state.program[day] || []).map((item) => {
    if (isActivationEntry(item) || item.exercise !== current.exercise || item.kind !== current.kind) return item;
    const updated = { ...next, fixedLoad: true, series: item.series,
      trackingSeries: item.trackingSeries || item.series };
    migrateExerciseIdentity(day, item, updated);
    return updated;
  });
  setExerciseLoad({ ...next, fixedLoad: true }, changedLoad
    ? { load: next.defaultLoad, loadLabel: next.loadLabel, deload: false } : settings, day);
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";
}

function createProgramEntryDraft(entry) {
  return {
    exercise: sanitizePlainText(entry.exercise, "Nouvel exercice"),
    series: sanitizePlainText(entry.series, "Serie 1"),
    kind: entry.kind || "isolation",
    minReps: String(entry.minReps ?? 10),
    maxReps: String(entry.maxReps ?? 12),
    rest: String(entry.rest ?? 60),
    defaultLoad: isNumericLoad(entry.defaultLoad) ? String(entry.defaultLoad) : "",
    loadLabel: sanitizePlainText(entry.loadLabel, entry.loadLabel || "Charge libre"),
  };
}

function createNewProgramEntry(day) {
  const nextEntry = normalizeProgramEntry({
    exercise: "Nouvel exercice",
    kind: "isolation",
    series: "Serie 1",
    minReps: 10,
    maxReps: 12,
    rest: 60,
    defaultLoad: null,
    loadLabel: "Charge libre",
  });
  nextEntry.rest = getRecommendedRest(nextEntry);
  return nextEntry;
}

function openProgramEntryEditor(day, index = -1, replaceStart = null) {
  if (state.day === day && hasWorkoutInProgress()) return;
  const dayEntries = state.program[day] || [];
  const entry = index >= 0 ? dayEntries[index] : createNewProgramEntry(day);
  if (!entry) return;

  state.programEntryEditor = {
    day,
    index,
    replaceStart,
    autoRest: entry.rest === getRecommendedRest(entry),
    presetGroup: getDefaultProgramPresetGroup(day, entry.exercise),
    showAdvanced: index >= 0,
    draft: createProgramEntryDraft(entry),
  };
  state.programEditorDay = day;
  renderApp();
}

function closeProgramEntryEditor() {
  state.programEntryEditor = null;
  renderApp();
}

function updateProgramEntryEditorDraft(field, value) {
  if (!state.programEntryEditor) return;

  if (field === "kind") {
    state.programEntryEditor.draft.kind = ["barbell", "machine", "dumbbell", "isolation"].includes(value)
      ? value
      : state.programEntryEditor.draft.kind;
  } else {
    state.programEntryEditor.draft[field] = value;
  }

  if (state.programEntryEditor.autoRest && ["exercise", "kind", "minReps", "maxReps"].includes(field)) {
    const baseEntry = normalizeProgramEntry(
      {
        exercise: state.programEntryEditor.draft.exercise,
        series: state.programEntryEditor.draft.series,
        kind: state.programEntryEditor.draft.kind,
        minReps: state.programEntryEditor.draft.minReps,
        maxReps: state.programEntryEditor.draft.maxReps,
        rest: state.programEntryEditor.draft.rest,
        defaultLoad: state.programEntryEditor.draft.defaultLoad,
        loadLabel: state.programEntryEditor.draft.loadLabel,
      },
      createNewProgramEntry(state.programEntryEditor.day)
    );
    state.programEntryEditor.draft.rest = String(getRecommendedRest(baseEntry));
  }
}

function setProgramEntryPresetGroup(groupId) {
  if (!state.programEntryEditor) return;

  const nextGroup = getProgramEntryPresets(groupId).length ? groupId : state.programEntryEditor.presetGroup;
  state.programEntryEditor.presetGroup = nextGroup;
  renderApp();
}

function applyProgramEntryPreset(groupId, presetId) {
  if (!state.programEntryEditor) return;

  const preset = getProgramEntryPreset(groupId, presetId);
  if (!preset) return;

  const fallbackEntry = createNewProgramEntry(state.programEntryEditor.day);
  const series = sanitizePlainText(state.programEntryEditor.draft.series, fallbackEntry.series || "Serie 1");
  const nextEntry = normalizeProgramEntry(
    {
      ...preset,
      series,
    },
    fallbackEntry
  );
  nextEntry.rest = getRecommendedRest(nextEntry);

  state.programEntryEditor.presetGroup = groupId;
  state.programEntryEditor.autoRest = true;
  state.programEntryEditor.draft = createProgramEntryDraft(nextEntry);
  renderApp();
}

function toggleProgramEntryAdvanced() {
  if (!state.programEntryEditor) return;

  state.programEntryEditor.showAdvanced = !state.programEntryEditor.showAdvanced;
  renderApp();
}

function getNextSeriesLabelForDuplicate(entry, dayEntries) {
  if (entry.fixedLoad) {
    const used = new Set(dayEntries.filter((item) => item.exercise === entry.exercise && item.kind === entry.kind)
      .flatMap((item) => [item.series, item.trackingSeries]).filter(Boolean));
    let index = 1;
    while (used.has(`Serie ${index}`)) index += 1;
    return `Serie ${index}`;
  }
  const patterns = [
    { regex: /^Serie\s+(\d+)$/i, prefix: "Serie " },
    { regex: /^Back-off\s+(\d+)$/i, prefix: "Back-off " },
    { regex: /^Activation(?:\s+(\d+))?$/i, prefix: "Activation " },
    { regex: /^Top Set(?:\s+(\d+))?$/i, prefix: "Top Set " },
  ];

  for (const pattern of patterns) {
    const match = String(entry.series || "").match(pattern.regex);
    if (match) {
      const current = Number(match[1] || 1);
      return `${pattern.prefix}${current + 1}`.trim();
    }
  }

  const nextNumber = dayEntries.filter((item) => item.exercise === entry.exercise).length + 1;
  return `Serie ${nextNumber}`;
}

function duplicateProgramEntry(day, index) {
  const dayEntries = [...(state.program[day] || [])];
  const entry = dayEntries[index];
  if (!entry) return;

  const duplicate = normalizeProgramEntry(
    {
      ...entry,
      series: getNextSeriesLabelForDuplicate(entry, dayEntries),
      trackingSeries: undefined,
    },
    entry
  );

  dayEntries.splice(index + 1, 0, duplicate);
  state.program = {
    ...state.program,
    [day]: dayEntries,
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";
  ensureSelectedChartKeyIsValid();
  saveState();
  renderApp();
}

function bumpProgramEntryRest(day, index, delta) {
  const dayEntries = [...(state.program[day] || [])];
  const entry = dayEntries[index];
  if (!entry) return;

  dayEntries[index] = normalizeProgramEntry(
    {
      ...entry,
      rest: Math.max(0, Number(entry.rest || 0) + Number(delta || 0)),
    },
    entry
  );

  state.program = {
    ...state.program,
    [day]: dayEntries,
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";
  saveState();
  renderApp();
}

function saveProgramEntryEditor() {
  if (!state.programEntryEditor) return;

  const { day, index, draft, autoRest, replaceStart } = state.programEntryEditor;
  if (state.day === day && hasWorkoutInProgress()) return;
  if (replaceStart !== null && replaceStart !== undefined) {
    const block = getProgramExerciseBlock(day, replaceStart);
    const name = sanitizePlainText(draft.exercise, "");
    if (!block || !name || name === "Nouvel exercice") {
      window.alert("Choisis un exercice dans la liste ou écris son nom.");
      return;
    }
    if ((state.program[day] || []).some(entry => entry.exercise.toLowerCase() === name.toLowerCase())) {
      window.alert("Cet exercice est déjà dans la séance. Choisis-en un autre.");
      return;
    }
    const entries = [...state.program[day]];
    for (let i = block.startIndex; i <= block.endIndex; i++) {
      const old = entries[i];
      entries[i] = normalizeProgramEntry({ ...old, exercise: name, kind: draft.kind,
        defaultLoad: isNumericLoad(draft.defaultLoad) ? Number(draft.defaultLoad) : 0,
        loadLabel: draft.loadLabel, trackingSeries: undefined });
    }
    state.program = { ...state.program, [day]: entries };
    state.programTemplateId = "";
    state.programTemplateTitle = "Programme perso";
    state.programEntryEditor = null;
    ensureSelectedChartKeyIsValid();
    saveState();
    renderApp();
    return;
  }
  const dayEntries = [...(state.program[day] || [])];
  const currentEntry = index >= 0 ? dayEntries[index] : null;
  const fallbackEntry = currentEntry || createNewProgramEntry(day);
  const currentRecommendedRest = getRecommendedRest(fallbackEntry);

  const normalizedEntry = normalizeProgramEntry(
    {
      ...(currentEntry || {}),
      exercise: draft.exercise,
      series: draft.series,
      kind: draft.kind,
      minReps: draft.minReps,
      maxReps: draft.maxReps,
      rest: draft.rest,
      defaultLoad: draft.defaultLoad,
      loadLabel: draft.loadLabel,
    },
    fallbackEntry
  );

  if (autoRest && String(draft.rest).trim() === String(fallbackEntry.rest ?? currentRecommendedRest)) {
    normalizedEntry.rest = getRecommendedRest(normalizedEntry);
  }

  if (currentEntry?.fixedLoad) {
    updateFixedProgramExercise(day, currentEntry, normalizedEntry);
    state.programEntryEditor = null;
    ensureSelectedChartKeyIsValid();
    saveState();
    renderApp();
    return;
  }
  if (index >= 0 && currentEntry) {
    dayEntries[index] = normalizedEntry;
    migrateExerciseIdentity(day, currentEntry, normalizedEntry);
  } else {
    dayEntries.push(normalizedEntry);
  }

  state.program = {
    ...state.program,
    [day]: dayEntries,
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";
  state.programEditorDay = day;
  state.programEntryEditor = null;
  ensureSelectedChartKeyIsValid();
  saveState();
  renderApp();
}

function addProgramEntry(day) {
  openProgramEntryEditor(day, -1);
}

function removeProgramEntry(day, index) {
  const dayEntries = [...(state.program[day] || [])];
  if (!dayEntries[index]) return;

  dayEntries.splice(index, 1);
  state.program = {
    ...state.program,
    [day]: dayEntries,
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";
  if (
    state.programEntryEditor &&
    state.programEntryEditor.day === day &&
    state.programEntryEditor.index === index
  ) {
    state.programEntryEditor = null;
  }

  if (state.day === day && state.currentIndex >= dayEntries.length) {
    state.currentIndex = Math.max(0, dayEntries.length - 1);
  }

  ensureSelectedChartKeyIsValid();
  saveState();
  renderApp();
}

function resetProgram() {
  state.program = createProgramCopy();
  state.programTemplateId = "ppl-upper-4";
  state.programTemplateTitle = "PPL + Upper";
  state.day = getProgramDayKeys(state.program)[0] || "Push";
  state.programEditorDay = state.day;
  state.programEntryEditor = null;
  state.programPlannerDays = 4;
  state.programPlannerGoal = "classic";
  state.programPlannerConstraint = "standard";
  resetWorkoutState();
  ensureSelectedChartKeyIsValid();
  saveState();
  renderApp();
}

function setProgramPlannerDays(days) {
  if (!getProgramPlannerAvailableDays().includes(Number(days))) return;
  state.programPlannerDays = Number(days);
  state.programTemplatePreviewId = "";
  saveState();
  renderApp();
}

function setProgramPlannerGoal(goal) {
  if (!PROGRAM_PLANNER_GOALS[goal]) return;
  state.programPlannerGoal = goal;
  if (isClassicProgramPlannerGoal(goal)) {
    state.programPlannerConstraint = "standard";
  }
  if (!getProgramPlannerAvailableDays(goal).includes(state.programPlannerDays)) {
    state.programPlannerDays = getRecommendedProgramPlannerDays(goal);
  }
  state.programTemplatePreviewId = "";
  saveState();
  renderApp();
}

function setProgramPlannerConstraint(constraint) {
  if (!PROGRAM_PLANNER_CONSTRAINTS[constraint]) return;
  if (isClassicProgramPlannerGoal()) {
    state.programPlannerConstraint = "standard";
  } else {
    state.programPlannerConstraint = constraint;
  }
  state.programTemplatePreviewId = "";
  saveState();
  renderApp();
}

function openProgramTemplatePreview(templateId) {
  const template = getProgramTemplateById(templateId);
  if (!template) return;
  state.programTemplatePreviewId = templateId;
  state.programTemplatePreviewDay = template.days[0] || "";
  renderApp();
}

function closeProgramTemplatePreview() {
  state.programTemplatePreviewId = "";
  state.programTemplatePreviewDay = "";
  renderApp({ resetScroll: true });
}

function applyProgramTemplate(templateId) {
  const template = getProgramTemplateById(templateId);
  if (!template || template.id === state.programTemplateId || hasWorkoutInProgress()) return;
  if (!state.programTemplateId && !window.confirm("Remplacer ton programme personnalisé ? Ton historique reste intact, mais les séances personnalisées seront remplacées.")) return;

  state.program = createProgramTemplate(templateId);
  state.programTemplateId = template.id;
  state.programTemplateTitle = template.title;
  state.programPlannerDays = template.days.length;
  state.programPlannerGoal = template.goal || "classic";
  state.programPlannerConstraint =
    template.constraint && !isClassicProgramPlannerGoal(template.goal)
      ? template.constraint
      : "standard";
  state.programTemplatePreviewId = "";
  state.programTemplatePreviewDay = "";
  state.programEntryEditor = null;
  state.day = Object.keys(state.program)[0] || "Push";
  state.programEditorDay = state.day;
  state.screen = "dashboard";
  state.planSection = "";
  state.pendingSession = [];
  resetWorkoutState();
  ensureSelectedChartKeyIsValid();
  saveState();
  renderApp();
}

function toggleRestPreference(key) {
  state[key] = !state[key];
  if (key === "restSoundEnabled" && state[key]) {
    primeAudioEngine();
  }
  if (key === "restSoundEnabled" && !state[key]) {
    clearScheduledRestSound();
  }
  saveState();
  renderApp();
}

function dismissRestAlert() {
  state.restAlertVisible = false;
  state.pendingAdvance = null;
  saveState();
  renderApp();
}

function extendRest(seconds = 30) {
  state.timer = {
    seconds,
    active: true,
  };
  state.timerTotalSeconds = seconds;
  state.timerEndsAt = getTimerEndTimestamp(seconds);
  state.restAlertVisible = false;
  scheduleRestSound(seconds);
  saveState();
  renderApp();
}

function triggerRestAlert(options = {}) {
  clearScheduledRestSound();
  state.timerTotalSeconds = 0;
  state.restAlertVisible = true;
  playRestSound();
  vibrateRestAlert();
  saveState();
  renderApp();
}

function testRestAlert() {
  triggerRestAlert();
}

function getOnboardingSlides() {
  return [
    {
      label: "Bienvenue",
      title: "Prêt pour ta première séance ?",
      text: "Ton carnet d’entraînement, ton chrono et ta progression réunis dans une interface claire.",
      points: [],
    },
    {
      label: "Comment ça marche",
      title: "Valide chaque série en quelques secondes",
      text: "Renseigne tes répétitions et valide chaque série. Ton carnet enregistre tes performances.",
      points: ["Charge cible", "Saisie rapide", "Historique visuel"],
    },
    {
      label: "Installation",
      title: "Ajoute-la à ton écran d’accueil",
      text: "Dans Safari, touche Partager, puis « Sur l’écran d’accueil » pour retrouver l’app en plein écran.",
      points: ["Plein écran", "Accès rapide", "Hors ligne"],
    },
  ];
}

function completeOnboarding() {
  state.onboardingCompleted = true;
  state.onboardingStep = 0;
  state.installHintDismissed = true;
  state.screen = "dashboard";
  saveState();
  renderApp();
}

function renderOnboardingOverlay() {
  const slides = getOnboardingSlides();
  const slide = slides[state.onboardingStep] || slides[0];
  const isLast = state.onboardingStep === slides.length - 1;

  return `
    <div class="onboarding-overlay">
      <article class="onboarding-card" data-accent-day="${state.day}">
        <div class="onboarding-card__shade" aria-hidden="true"></div>
        <div class="onboarding-card__content">
          <div class="onboarding-card__top">
            <span class="onboarding-card__label">${slide.label}</span>
            <button class="onboarding-card__skip" data-action="onboarding-skip">
              Passer
            </button>
          </div>

          <div class="onboarding-card__visual" aria-hidden="true">
            <span class="onboarding-card__visual-icon">${renderNavIcon(["workout", "history", "dashboard"][state.onboardingStep] || "workout")}</span>
            <span class="onboarding-card__visual-copy"><strong>ELITE<span>TRAIN</span></strong><small>Étape ${state.onboardingStep + 1} sur ${slides.length}</small></span>
          </div>
          <div class="onboarding-card__body">
            <div class="onboarding-card__counter" aria-hidden="true">
              ${slides
                .map(
                  (_, index) => `
                    <span class="onboarding-card__dot ${
                      index === state.onboardingStep ? "is-active" : ""
                    }"></span>
                  `
                )
                .join("")}
            </div>
            <h2 class="onboarding-card__title">${slide.title}</h2>
            <p class="onboarding-card__text">${slide.text}</p>
            <div class="onboarding-card__points">
              ${slide.points
                .map(
                  (point) => `
                    <span class="onboarding-card__point">${point}</span>
                  `
                )
                .join("")}
            </div>
          </div>

          <div class="onboarding-card__actions">
            ${state.onboardingStep === 0 ? `
              <button class="button button--primary" data-action="onboarding-finish">Garder le programme proposé</button>
              <button class="button button--ghost" data-action="choose-program" data-first-run="true">Choisir mon programme</button>
              <button class="button button--ghost button--compact" data-action="onboarding-next">Voir le guide rapide</button>
            ` : `
            ${
              state.onboardingStep > 0
                ? `
                    <button class="button button--ghost" data-action="onboarding-prev">
                      Retour
                    </button>
                  `
                : `
                    <button class="button button--ghost" data-action="onboarding-skip">
                      Plus tard
                    </button>
                  `
            }
            <button class="button button--primary" data-action="${isLast ? "onboarding-finish" : "onboarding-next"}">
              ${isLast ? "Entrer dans l'app" : "Continuer"}
            </button>`}
          </div>
        </div>
      </article>
    </div>
  `;
}

function hasWorkoutInProgress() {
  return (
    Boolean(state.workoutStartedAt) ||
    Boolean(String(state.repsInput || "").trim()) ||
    state.pendingSession.length > 0 ||
    state.currentIndex > 0 ||
    state.workoutFinished ||
    state.timer.seconds > 0 ||
    state.restAlertVisible
  );
}

function updateCurrentLoad(direction) {
  const active = getActiveExercise();
  const key = getExerciseKey();
  const current = getCurrentSettings();
  if (!active || !key || !isNumericLoad(current.load)) return;

  const equipment = getLoadEquipment(active);
  const nextLoad = getSteppedLoad(current.load, direction, active, equipment);
  if (equipment.profile === "ft2-stack" && !equipment.ft2ColumnConfirmed) {
    state.loadEquipment[getLoadEquipmentKey(active)] = sanitizeLoadEquipment({ ...equipment, ft2ColumnConfirmed: true });
  }

  setExerciseLoad(active, {
    ...current,
    load: nextLoad,
    loadLabel: `${nextLoad} kg`,
  });

  saveState();
  renderApp();
}

function resetCurrentLoad() {
  const active = getActiveExercise();
  const key = getExerciseKey();
  if (!active || !key) return;

  setExerciseLoad(active, {
    load: active.defaultLoad,
    loadLabel: active.loadLabel,
    deload: false,
  });

  saveState();
  renderApp();
}

function discardWorkoutProgress() {
  if (hasWorkoutInProgress() && !window.confirm("Abandonner la seance en cours ? Les series non enregistrees seront perdues.")) return;
  state.pendingSession = [];
  resetWorkoutState();
  state.screen = "dashboard";
  saveState();
  renderApp();
}

function renderPendingSessionSummary(compact = false) {
  return "";
}

function getInstallHintHtml() {
  if (state.installHintDismissed) return "";

  return `
    <div class="install-hint">
      <div class="row row-start">
        <div class="stack-sm">
          <strong>Version iPhone</strong>
          <span>
            Quand cette app sera hebergee, ouvre-la dans Safari puis partage
            -> Ajouter a l'ecran d'accueil.
          </span>
        </div>
        <button class="icon-button" data-action="dismiss-install" aria-label="Fermer l'aide">
          OK
        </button>
      </div>
    </div>
  `;
}

function renderDashboard() {
  const chart = getChartData();
  const historyKeys = getHistoryKeys();

  return `
    <section class="stack-md">
      ${getInstallHintHtml()}
      ${renderResumeCard()}

      <article class="surface surface-pad chart-shell">
        <div class="row">
          <div class="label">Progression recente</div>
          <div class="label">${chart.entries.length} points - ${chart.metric === "load" ? "charge" : "reps"}</div>
        </div>

        ${
          historyKeys.length
            ? `
                <select class="select" id="chart-select" aria-label="Choisir un exercice">
                  ${historyKeys
                    .map(
                      (item) => `
                        <option value="${item.key}" ${item.key === chart.selectedKey ? "selected" : ""}>
                          ${item.exercise} - ${item.series}
                        </option>
                      `
                    )
                    .join("")}
                </select>
                <div class="chart-box">${renderChart()}</div>
              `
            : `<div class="chart-box"><div class="chart-empty">Aucune donnee enregistree pour le moment.</div></div>`
        }
      </article>

      <section class="grid-2">
        <article class="surface stat-card">
          <div class="label">Series loggees</div>
          <div class="stat-card__value">${state.history.length}</div>
        </article>
        <article class="surface stat-card">
          <div class="label">Jour actif</div>
          <div class="stat-card__value">${state.day}</div>
        </article>
      </section>

      <section class="day-list">
        ${getProgramDays()
          .map(
            (day) => `
              <button class="day-button" data-day="${day}">
                <div>
                  <div class="day-button__title">${day.toUpperCase()}</div>
                  <div class="muted">${state.program[day].length} exercices</div>
                </div>
                <div class="day-button__arrow">></div>
              </button>
            `
          )
          .join("")}
      </section>
    </section>
  `;
}

function getSessionCount() {
  const sessions = new Set(
    state.history.map((item) => `${item.day}-${getDayKey(item.date)}`)
  );
  return sessions.size;
}

function getRecentSets(days = 7) {
  const now = Date.now();
  const range = days * 24 * 60 * 60 * 1000;
  return state.history.filter((item) => {
    const time = new Date(item.date).getTime();
    return Number.isFinite(time) && now - time <= range;
  }).length;
}

function formatWeekday(date) {
  return new Date(date)
    .toLocaleDateString("fr-FR", { weekday: "short" })
    .replace(".", "")
    .slice(0, 3);
}

function getDayKey(date) {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getStartOfWeek(date = new Date()) {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  const day = value.getDay();
  const delta = day === 0 ? -6 : 1 - day;
  value.setDate(value.getDate() + delta);
  return value;
}

function getWeeklySessionTarget() {
  return Math.max(3, getProgramDays().length || 4);
}

function getWeeklyCardioTarget() {
  const goal = state.programPlannerGoal;
  if (goal === "weight-loss" || goal === "wellbeing") return 150;
  if (goal === "toning") return 90;
  if (goal === "muscle-gain") return 45;
  return 45;
}

function getWeeklyPlanner() {
  const weekStart = getStartOfWeek();
  const todayKey = getDayKey(new Date());
  const workoutCounts = new Map();
  const workoutSeen = new Set();
  const cardioCounts = new Map();
  const cardioMinutes = new Map();

  state.history.forEach((item) => {
    const key = getDayKey(item.date);
    const sessionKey = `${key}__${item.day}`;
    if (workoutSeen.has(sessionKey)) return;
    workoutSeen.add(sessionKey);
    workoutCounts.set(key, (workoutCounts.get(key) || 0) + 1);
  });

  state.cardioSessions.forEach((item) => {
    const key = getDayKey(item.date);
    cardioCounts.set(key, (cardioCounts.get(key) || 0) + 1);
    cardioMinutes.set(key, (cardioMinutes.get(key) || 0) + item.duration);
  });

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    const key = getDayKey(date);
    const workoutCount = workoutCounts.get(key) || 0;
    const cardioCount = cardioCounts.get(key) || 0;
    const minutes = cardioMinutes.get(key) || 0;

    return {
      key,
      label: formatWeekday(date),
      dateLabel: new Date(date).toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
      }),
      workoutCount,
      cardioCount,
      cardioMinutes: minutes,
      count: workoutCount,
      isToday: key === todayKey,
      isFuture: key > todayKey,
      isDone: workoutCount > 0 || minutes > 0,
    };
  });
}

function getWeeklyPlanStatus() {
  const planner = getWeeklyPlanner();
  const workoutDone = planner.reduce((total, day) => total + day.workoutCount, 0);
  const cardioMinutes = planner.reduce((total, day) => total + day.cardioMinutes, 0);
  const sessionTarget = getWeeklySessionTarget();
  const cardioTarget = getWeeklyCardioTarget();
  const remainingSessions = Math.max(0, sessionTarget - workoutDone);
  const remainingCardio = Math.max(0, cardioTarget - cardioMinutes);
  const nextTrainingDay = getNextTrainingDay();
  const today = planner.find((day) => day.isToday) || null;

  let todayFocus = `Prochaine seance : ${nextTrainingDay}`;
  if (today?.workoutCount > 0 && today?.cardioMinutes > 0) {
    todayFocus = "Aujourd'hui cochee : muscu + cardio";
  } else if (today?.workoutCount > 0) {
    todayFocus =
      remainingCardio > 0
        ? `Aujourd'hui muscu faite · cardio utile : ${remainingCardio} min restants`
        : "Aujourd'hui muscu faite";
  } else if (today?.cardioMinutes > 0) {
    todayFocus =
      remainingSessions > 0
        ? `Aujourd'hui cardio fait · reste ${remainingSessions} seance(s)`
        : "Aujourd'hui cardio coche";
  } else if (remainingSessions > 0) {
    todayFocus = `A faire : ${nextTrainingDay} · ${remainingSessions} seance(s) restantes`;
  } else if (remainingCardio > 0) {
    todayFocus = `A faire : ${remainingCardio} min de cardio cette semaine`;
  }

  return {
    planner,
    workoutDone,
    cardioMinutes,
    sessionTarget,
    cardioTarget,
    remainingSessions,
    remainingCardio,
    todayFocus,
  };
}

function getGlobalRecords(entries = state.history) {
  const numericEntries = entries.filter((item) => isNumericLoad(item.load));
  const heaviest = numericEntries
    .slice()
    .sort((a, b) => (b.load || 0) - (a.load || 0) || b.reps - a.reps)[0] || null;
  const bestReps = entries
    .slice()
    .sort((a, b) => b.reps - a.reps || new Date(b.date).getTime() - new Date(a.date).getTime())[0] || null;

  return { heaviest, bestReps };
}

function getExerciseRecords(limit = 8) {
  const records = new Map();

  state.history.forEach((item) => {
    const current = records.get(item.exercise) || {
      exercise: item.exercise,
      bestLoad: null,
      bestLoadLabel: item.loadLabel,
      bestLoadReps: 0,
      bestReps: 0,
      lastDate: item.date,
      count: 0,
    };

    current.count += 1;
    if (!current.lastDate || new Date(item.date).getTime() > new Date(current.lastDate).getTime()) {
      current.lastDate = item.date;
    }

    if (item.reps > current.bestReps) {
      current.bestReps = item.reps;
    }

    if (
      isNumericLoad(item.load) &&
      (!isNumericLoad(current.bestLoad) ||
        item.load > current.bestLoad ||
        (item.load === current.bestLoad && item.reps > current.bestLoadReps))
    ) {
      current.bestLoad = item.load;
      current.bestLoadLabel = item.loadLabel;
      current.bestLoadReps = item.reps;
    }

    records.set(item.exercise, current);
  });

  return Array.from(records.values())
    .sort(
      (a, b) =>
        b.count - a.count ||
        (isNumericLoad(b.bestLoad) ? b.bestLoad : -1) - (isNumericLoad(a.bestLoad) ? a.bestLoad : -1) ||
        b.bestReps - a.bestReps
    )
    .slice(0, limit);
}

function getHistoryOverviewCards(entries = getSortedHistory()) {
  const cards = new Map();

  entries.forEach((item) => {
    const current = cards.get(item.day) || {
      key: item.day,
      day: item.day,
      bestLoad: null,
      bestLoadLabel: item.loadLabel,
      bestLoadReps: 0,
      bestLoadExercise: "",
      bestReps: 0,
      bestRepsExercise: "",
      lastDate: item.date,
      count: 0,
      exerciseCount: 0,
      slotCount: 0,
      exercises: new Set(),
      slots: new Set(),
    };

    current.count += 1;
    if (!current.lastDate || new Date(item.date).getTime() > new Date(current.lastDate).getTime()) {
      current.lastDate = item.date;
    }

    if (item.reps > current.bestReps) {
      current.bestReps = item.reps;
      current.bestRepsExercise = item.exercise;
    }

    if (
      isNumericLoad(item.load) &&
      (!isNumericLoad(current.bestLoad) ||
        item.load > current.bestLoad ||
        (item.load === current.bestLoad && item.reps > current.bestLoadReps))
    ) {
      current.bestLoad = item.load;
      current.bestLoadLabel = item.loadLabel;
      current.bestLoadReps = item.reps;
      current.bestLoadExercise = item.exercise;
    }

    current.exercises.add(item.exercise);
    current.slots.add(item.key);
    current.exerciseCount = current.exercises.size;
    current.slotCount = current.slots.size;

    cards.set(item.day, current);
  });

  return Array.from(cards.values())
    .map((card) => ({
      ...card,
      exerciseCount: card.exercises.size,
      slotCount: card.slots.size,
    }))
    .sort(
      (left, right) =>
        new Date(right.lastDate).getTime() - new Date(left.lastDate).getTime()
    );
}

function getHistoryDetailEntries(key) {
  return getSortedHistory().filter((item) => item.day === key);
}

function getHistorySeriesPriority(series) {
  const label = String(series || "").toLowerCase();
  if (label.includes("top")) return 0;
  if (label.includes("serie 1")) return 1;
  if (label.includes("back-off")) return 2;
  if (label.includes("activation")) return 3;
  return 4;
}

function getBestLoadEntry(entries) {
  return entries
    .filter((item) => isNumericLoad(item.load))
    .sort((left, right) => (right.load || 0) - (left.load || 0) || right.reps - left.reps)[0] || null;
}

function getBestRepsEntry(entries) {
  return entries
    .slice()
    .sort((left, right) => right.reps - left.reps || (right.load || 0) - (left.load || 0))[0] || null;
}

function getHistoryDetailSlotOptions(day) {
  const slots = new Map();

  getHistoryDetailEntries(day).forEach((item) => {
    const current = slots.get(item.key) || {
      key: item.key,
      day: item.day,
      exercise: item.exercise,
      series: item.series,
      count: 0,
      lastDate: item.date,
    };

    current.count += 1;
    if (!current.lastDate || new Date(item.date).getTime() > new Date(current.lastDate).getTime()) {
      current.lastDate = item.date;
      current.day = item.day;
    }

    slots.set(item.key, current);
  });

  return Array.from(slots.values()).sort(
    (left, right) =>
      left.exercise.localeCompare(right.exercise, "fr", { sensitivity: "base" }) ||
      getHistorySeriesPriority(left.series) - getHistorySeriesPriority(right.series) ||
      new Date(right.lastDate).getTime() - new Date(left.lastDate).getTime()
  );
}

function getPreferredHistoryChartKey(day, preferredKey = "") {
  const slotOptions = getHistoryDetailSlotOptions(day);
  if (!slotOptions.length) return "";

  if (preferredKey && slotOptions.some((item) => item.key === preferredKey)) {
    return preferredKey;
  }

  return slotOptions
    .slice()
    .sort(
      (left, right) =>
        getHistorySeriesPriority(left.series) - getHistorySeriesPriority(right.series) ||
        right.count - left.count ||
        new Date(right.lastDate).getTime() - new Date(left.lastDate).getTime()
    )[0]?.key || slotOptions[0].key;
}

function getHistoryDetailGroups(exercise) {
  const groups = new Map();

  getHistoryDetailEntries(exercise).forEach((item) => {
    const current = groups.get(item.exercise) || {
      key: item.exercise,
      exercise: item.exercise,
      day: item.day,
      lastDate: item.date,
      entries: [],
      slots: new Set(),
    };

    current.entries.push(item);
    current.slots.add(item.key);
    if (!current.lastDate || new Date(item.date).getTime() > new Date(current.lastDate).getTime()) {
      current.lastDate = item.date;
    }

    groups.set(item.exercise, current);
  });

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      slotCount: group.slots.size,
      bestLoadEntry: getBestLoadEntry(group.entries),
      bestRepsEntry: getBestRepsEntry(group.entries),
      slotGroups: getHistoryExerciseSlotGroups(group.entries),
    }))
    .sort(
      (left, right) =>
        new Date(right.lastDate).getTime() - new Date(left.lastDate).getTime() ||
        left.exercise.localeCompare(right.exercise, "fr", { sensitivity: "base" })
    );
}

function getHistoryExerciseSlotGroups(entries) {
  const groups = new Map();

  entries.forEach((item) => {
    const current = groups.get(item.key) || {
      key: item.key,
      day: item.day,
      exercise: item.exercise,
      series: item.series,
      lastDate: item.date,
      entries: [],
    };

    current.entries.push(item);
    if (!current.lastDate || new Date(item.date).getTime() > new Date(current.lastDate).getTime()) {
      current.lastDate = item.date;
    }

    groups.set(item.key, current);
  });

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      bestLoadEntry: getBestLoadEntry(group.entries),
      bestRepsEntry: getBestRepsEntry(group.entries),
    }))
    .sort(
      (left, right) =>
        getHistorySeriesPriority(left.series) - getHistorySeriesPriority(right.series) ||
        new Date(right.lastDate).getTime() - new Date(left.lastDate).getTime()
    );
}

function getCycleGoalLabel(goal) {
  return goal === "strength" ? "Force" : "Hypertrophie";
}

function getCycleBlueprint(goal, length) {
  const hypertrophyPlans = {
    4: [
      { phase: "Base", tone: "hold", focus: "Volume propre", target: "RIR 2", prescription: "Installe les charges de travail et remplis la fourchette sans aller a l'echec." },
      { phase: "Accumulation", tone: "progress", focus: "Plus de reps", target: "RIR 1-2", prescription: "Cherche 1 rep de plus sur les tops sets ou un petit palier si tout est propre." },
      { phase: "Intensification", tone: "progress", focus: "Petit palier", target: "Lourd propre", prescription: "Monte legerement sur les mouvements forts et garde le volume stable." },
      { phase: "Deload", tone: "reduce", focus: "Recuperation", target: "-30% volume", prescription: "Retire 1 a 2 series par exercice ou baisse d'un palier pour relancer le bloc." },
    ],
    6: [
      { phase: "Base", tone: "hold", focus: "Calage", target: "RIR 2", prescription: "Pose tes charges de reference et reste technique sur toutes les series." },
      { phase: "Accumulation 1", tone: "progress", focus: "Reps", target: "Milieu de fourchette", prescription: "Ajoute des reps propres avant de monter la charge." },
      { phase: "Accumulation 2", tone: "progress", focus: "Volume", target: "Haut de fourchette", prescription: "Essaie de valider le haut des reps sur les mouvements principaux." },
      { phase: "Intensification", tone: "progress", focus: "Charge", target: "Petit palier", prescription: "Monte d'un cran sur les tops sets si les validations restent propres." },
      { phase: "Consolidation", tone: "hold", focus: "Verrouillage", target: "Charge tenue", prescription: "Stabilise les nouveaux paliers avant de chercher a remonter." },
      { phase: "Deload", tone: "reduce", focus: "Recup", target: "Volume bas", prescription: "Baisse clairement le volume et garde du jus pour repartir sur un nouveau bloc." },
    ],
    8: [
      { phase: "Base", tone: "hold", focus: "Reference", target: "RIR 2", prescription: "Installe un point de depart propre sur tous les mouvements." },
      { phase: "Accumulation 1", tone: "progress", focus: "Reps", target: "Milieu de fourchette", prescription: "Monte les reps progressivement sans griller la technique." },
      { phase: "Accumulation 2", tone: "progress", focus: "Volume", target: "Haut de fourchette", prescription: "Pousse le volume utile sur les exos prioritaires." },
      { phase: "Build 1", tone: "progress", focus: "Charge", target: "Petit palier", prescription: "Ajoute du poids sur les tops sets validÃ©s." },
      { phase: "Build 2", tone: "progress", focus: "Charge + reps", target: "Solide", prescription: "Essaie de tenir la nouvelle charge avec des reps propres." },
      { phase: "Intensification", tone: "hold", focus: "Stabilite", target: "Lourd propre", prescription: "Freine le volume et verrouille les mouvements forts." },
      { phase: "Pic", tone: "progress", focus: "Validation", target: "Top performance", prescription: "Cherche une grosse seance sans disperser le volume." },
      { phase: "Deload", tone: "reduce", focus: "Recup", target: "Volume bas", prescription: "Deload complet avant de relancer un nouveau cycle." },
    ],
  };

  const strengthPlans = {
    4: [
      { phase: "Technique", tone: "hold", focus: "Barre propre", target: "Qualite", prescription: "Travaille les mouvements forts avec un peu plus de marge et des repos complets." },
      { phase: "Charge", tone: "progress", focus: "Petit palier", target: "RPE controle", prescription: "Ajoute un palier sur les tops sets si la technique tient." },
      { phase: "Intensif", tone: "progress", focus: "Lourd", target: "Top set", prescription: "Priorite aux grosses charges, reduis les accessoires si besoin." },
      { phase: "Deload", tone: "reduce", focus: "Recuperation", target: "Vitesse", prescription: "Baisse franchement la charge et garde seulement des series faciles." },
    ],
    6: [
      { phase: "Base", tone: "hold", focus: "Calage", target: "Vitesse", prescription: "Fixe les charges de reference avec une execution nickel." },
      { phase: "Build 1", tone: "progress", focus: "Charge", target: "Petit palier", prescription: "Monte legerement sur les tops sets validÃ©s." },
      { phase: "Build 2", tone: "progress", focus: "Charge", target: "Top set", prescription: "Continue a charger sans perdre la vitesse de barre." },
      { phase: "Intensification", tone: "hold", focus: "Lourd propre", target: "Bas de fourchette", prescription: "Garde les accessoires simples et concentre-toi sur les mouvements forts." },
      { phase: "Pic", tone: "progress", focus: "Validation", target: "Perf", prescription: "Cherche une grosse validation sur les principaux lifts." },
      { phase: "Deload", tone: "reduce", focus: "Recup", target: "Barre facile", prescription: "Semaine legere pour absorber le bloc et repartir propre." },
    ],
    8: [
      { phase: "Technique", tone: "hold", focus: "Bar path", target: "Qualite", prescription: "Verrouille la technique et les repos sur les lifts principaux." },
      { phase: "Build 1", tone: "progress", focus: "Charge", target: "Petit palier", prescription: "Ajoute du poids progressivement sans te crisper." },
      { phase: "Build 2", tone: "progress", focus: "Charge", target: "Top set", prescription: "Continue la montÃ©e de charge sur les mouvements forts." },
      { phase: "Build 3", tone: "progress", focus: "Charge tenue", target: "Reps bas propres", prescription: "Garde le bas de fourchette avec une execution propre." },
      { phase: "Intensification", tone: "hold", focus: "Nerveux", target: "Repos longs", prescription: "Diminue un peu le volume accessoire pour garder du jus." },
      { phase: "Intensification 2", tone: "hold", focus: "Lourd stable", target: "Top sets", prescription: "Ne cherche pas a tout monter: verrouille les charges lourdes." },
      { phase: "Pic", tone: "progress", focus: "Validation", target: "Meilleure seance", prescription: "Cherche une vraie seance reference sur les lifts du bloc." },
      { phase: "Deload", tone: "reduce", focus: "Recup", target: "Barre rapide", prescription: "Reviens leger et rapide avant de repartir sur un nouveau cycle." },
    ],
  };

  const catalog = goal === "strength" ? strengthPlans : hypertrophyPlans;
  return catalog[length] || hypertrophyPlans[6];
}

function getCycleSnapshot() {
  const cycle = sanitizeCycle(state.cycle);
  const plan = getCycleBlueprint(cycle.goal, cycle.length);
  const current = plan[Math.max(0, Math.min(cycle.week - 1, plan.length - 1))];
  const next = cycle.week < cycle.length ? plan[cycle.week] : null;

  return {
    ...cycle,
    goalLabel: getCycleGoalLabel(cycle.goal),
    progress: Math.round((cycle.week / cycle.length) * 100),
    current,
    next,
    startedLabel: formatDate(cycle.startedAt),
  };
}

function setCycleGoal(goal) {
  state.cycle = sanitizeCycle({
    ...state.cycle,
    goal,
  });
  saveState();
  renderApp();
}

function setCycleLength(length) {
  state.cycle = sanitizeCycle({
    ...state.cycle,
    length: Number(length),
  });
  saveState();
  renderApp();
}

function changeCycleWeek(delta) {
  const nextWeek = Math.max(1, Math.min(state.cycle.length, state.cycle.week + delta));
  state.cycle = sanitizeCycle({
    ...state.cycle,
    week: nextWeek,
  });
  saveState();
  renderApp();
}

function resetCycleBlock() {
  state.cycle = sanitizeCycle({
    ...state.cycle,
    week: 1,
    startedAt: new Date().toISOString(),
  });
  saveState();
  renderApp();
}

function renderCycleSection() {
  const cycle = getCycleSnapshot();

  return `
    <article class="surface surface-pad cycle-shell cycle-shell--${cycle.current.tone}">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Bloc de progression</div>
          <h3 class="section-title dashboard-section-head__title">Semaine ${cycle.week} / ${cycle.length} - ${cycle.current.phase}</h3>
        </div>
        <div class="cycle-badge">${cycle.goalLabel}</div>
      </div>

      <div class="progress-wrap">
        <div class="row">
          <div class="label">Avancement du bloc</div>
          <div class="label">${cycle.progress}%</div>
        </div>
        <div class="progress">
          <div class="progress__fill" style="width:${cycle.progress}%"></div>
        </div>
      </div>

      <div class="cycle-grid">
        <div class="cycle-card">
          <div class="label">Focus</div>
          <div class="cycle-card__value">${cycle.current.focus}</div>
          <div class="cycle-card__meta">${cycle.current.target}</div>
        </div>
        <div class="cycle-card">
          <div class="label">Ensuite</div>
          <div class="cycle-card__value">${cycle.next ? cycle.next.phase : "Fin de bloc"}</div>
          <div class="cycle-card__meta">${cycle.next ? cycle.next.focus : "Relancer un nouveau cycle"}</div>
        </div>
      </div>

      <div class="cycle-note">${cycle.current.prescription}</div>
    </article>
  `;
}

function renderCycleSettings() {
  const cycle = getCycleSnapshot();

  return `
    <article class="surface surface-pad stack-md cycle-settings">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Cycle de progression</div>
          <h3 class="section-title dashboard-section-head__title">Bloc en cours</h3>
        </div>
        <div class="label">Depart ${cycle.startedLabel}</div>
      </div>

      <div class="cycle-settings__summary">
        <span class="cycle-settings__chip">${cycle.goalLabel}</span>
        <span class="cycle-settings__chip">Semaine ${cycle.week}/${cycle.length}</span>
        <span class="cycle-settings__chip">${cycle.current.phase}</span>
      </div>

      <div class="grid-2">
        <div class="field-wrap">
          <label class="label" for="cycle-goal-select">Objectif</label>
          <select id="cycle-goal-select" class="select">
            <option value="hypertrophy" ${cycle.goal === "hypertrophy" ? "selected" : ""}>Hypertrophie</option>
            <option value="strength" ${cycle.goal === "strength" ? "selected" : ""}>Force</option>
          </select>
        </div>

        <div class="field-wrap">
          <label class="label" for="cycle-length-select">Duree</label>
          <select id="cycle-length-select" class="select">
            <option value="4" ${cycle.length === 4 ? "selected" : ""}>4 semaines</option>
            <option value="6" ${cycle.length === 6 ? "selected" : ""}>6 semaines</option>
            <option value="8" ${cycle.length === 8 ? "selected" : ""}>8 semaines</option>
          </select>
        </div>
      </div>

      <div class="cycle-note">${cycle.current.prescription}</div>

      <div class="cycle-settings__actions">
        <button class="button button--ghost" data-action="cycle-prev-week">Semaine -</button>
        <button class="button button--primary" data-action="cycle-next-week">Semaine +</button>
        <button class="button button--ghost" data-action="cycle-reset">Redemarrer bloc</button>
      </div>
    </article>
  `;
}

function getWeeklySessionCount(days = 7) {
  const now = Date.now();
  const range = days * 24 * 60 * 60 * 1000;
  const sessions = new Set();

  state.history.forEach((item) => {
    const time = new Date(item.date).getTime();
    if (Number.isFinite(time) && now - time <= range) {
      sessions.add(`${item.day}-${getDayKey(item.date)}`);
    }
  });

  return sessions.size;
}

function getSortedHistory() {
  return state.history
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function getDaySummary(day) {
  const entries = state.program[day] || [];
  return {
    exerciseCount: new Set(entries.map((item) => item.exercise)).size,
    setCount: entries.length,
  };
}

function getDayTheme(day) {
  const dayName = String(day || "").toLowerCase();
  const accentDay = resolveDayThemeKey(day);
  const themes = {
    Push: {
      subtitle: "Pecs - epaules - triceps",
      cue: "Poussee lourde et propre",
      badge: "Explosif",
      mark: "PSH",
      accentDay: "Push",
    },
    Pull: {
      subtitle: "Dos - biceps - arriere d'epaules",
      cue: "Tirages solides et amplitude",
      badge: "Amplitude",
      mark: "PUL",
      accentDay: "Pull",
    },
    Legs: {
      subtitle: "Quadris - ischios - fessiers",
      cue: "Jambes, gainage et moteur",
      badge: "Moteur",
      mark: "LEG",
      accentDay: "Legs",
    },
    Upper: {
      subtitle: "Haut du corps complet",
      cue: "Equilibre pecs, dos et bras",
      badge: "Equilibre",
      mark: "UPR",
      accentDay: "Upper",
    },
  };

  if (String(day || "").toLowerCase().includes("full")) {
    return {
      ...themes.Upper,
      subtitle: "Corps complet",
      cue: "Frequence, equilibre et progression",
      badge: "Full",
      mark: "FUL",
    };
  }

  if (String(day || "").toLowerCase().includes("lower")) {
    return {
      ...themes.Legs,
      subtitle: "Bas du corps complet",
      cue: "Quadris, ischios et fessiers",
      badge: "Lower",
      mark: "LWR",
    };
  }

  if (String(day || "").toLowerCase().includes("arms")) {
    return {
      ...themes.Upper,
      subtitle: "Bras - delts - finition",
      cue: "Volume propre et congestion",
      badge: "Focus",
      mark: "ARM",
    };
  }

  if (dayName.includes("chest") && dayName.includes("back")) {
    return {
      ...themes.Push,
      subtitle: "Pecs - dos",
      cue: "Gros basiques et densite",
      badge: "Hybride",
      mark: "C/B",
      accentDay: "Push",
    };
  }

  if (dayName.includes("chest")) {
    return {
      ...themes.Push,
      subtitle: "Focus pectoraux",
      cue: "Developpes et ecartes controles",
      badge: "Pecs",
      mark: "PEC",
    };
  }

  if (dayName.includes("back")) {
    return {
      ...themes.Pull,
      subtitle: "Focus dos",
      cue: "Tirages et amplitude controlee",
      badge: "Dos",
      mark: "DOS",
    };
  }

  if (String(day || "").toLowerCase().includes("shoulders")) {
    return {
      ...themes.Upper,
      subtitle: "Epaules - bras",
      cue: "Delts pleins et bras propres",
      badge: "Arnold",
      mark: "S/A",
    };
  }

  return themes[accentDay] || {
    subtitle: "Bloc complet",
    cue: "Construis une seance propre",
    badge: "Elite",
    mark: "ET",
    accentDay: "Upper",
  };
}

function getDayAverageRest(day) {
  const entries = state.program[day] || [];
  if (!entries.length) return 0;

  const total = entries.reduce(
    (sum, entry) => sum + sanitizePositiveInteger(entry.rest, 0, 0),
    0
  );

  return Math.round(total / entries.length);
}

function shortenLabel(text, maxLength = 18) {
  const value = String(text || "");
  if (value.length <= maxLength) return value;
  return `${value.slice(0, Math.max(0, maxLength - 3)).trim()}...`;
}

function formatCompactNumber(value) {
  if (!Number.isFinite(value)) return "0";
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : `${rounded}`;
}

function getNextTrainingDay() {
  const days = getProgramDays();
  if (!days.length) return state.day;

  const sortedHistory = getSortedHistory();
  if (!sortedHistory.length) {
    return days.includes(state.day) ? state.day : days[0];
  }

  const lastDay = sortedHistory[0]?.day;
  const lastIndex = days.indexOf(lastDay);

  if (lastIndex === -1) {
    return days.includes(state.day) ? state.day : days[0];
  }

  return days[(lastIndex + 1) % days.length];
}

function getSmartResumeData() {
  const days = getProgramDays();
  if (!days.length) return null;

  if (hasWorkoutInProgress()) {
    const active = getActiveExercise();
    const exercises = getExercises();

    return {
      mode: "active",
      day: state.day,
      title: state.workoutFinished ? "Seance a valider" : `Reprendre ${state.day}`,
      subtitle: state.workoutFinished
        ? `${state.pendingSession.length} series a enregistrer`
        : `${Math.min(state.currentIndex + 1, exercises.length)} / ${exercises.length} series`,
      meta: active ? `${active.exercise} - ${active.series}` : "Session en cours",
      progress: getProgressPercent(),
      actionLabel: "Reprendre",
      actionAttrs: `data-action="resume-workout"`,
      secondaryLabel: "Annuler",
      secondaryAttrs: `data-action="discard-workout"`,
    };
  }

  const day = getNextTrainingDay();
  const summary = getDaySummary(day);
  const lastEntry = getSortedHistory().find((item) => item.day === day) || null;

  return {
    mode: "next",
    day,
    title: `Prochaine ${day}`,
    subtitle: `${summary.exerciseCount} exos - ${summary.setCount} series`,
    meta: lastEntry ? `Derniere ${formatDate(lastEntry.date)}` : "Jamais lancee",
    progress: 0,
    actionLabel: `Lancer ${day}`,
    actionAttrs: `data-day="${day}"`,
    secondaryLabel: "Historique",
    secondaryAttrs: `data-screen="history"`,
  };
}

function getTopExerciseInsight() {
  if (!state.history.length) {
    return {
      value: "A venir",
      detail: "Commence une seance pour voir ton exercice cle",
    };
  }

  const counts = new Map();
  state.history.forEach((item) => {
    counts.set(item.exercise, (counts.get(item.exercise) || 0) + 1);
  });

  const [exercise, count] = Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0];

  return {
    value: shortenLabel(exercise, 18),
    detail: `${count} series loggees`,
  };
}

function getTrendInsight() {
  const key = state.selectedChartKey || getHistoryKeys()[0]?.key || "";
  if (!key) {
    return {
      tone: "hold",
      value: "A venir",
      detail: "Ajoute 2 perfs sur le meme exercice",
    };
  }

  const entries = getSortedHistory().filter((item) => item.key === key);

  if (entries.length < 2) {
    return {
      tone: "hold",
      value: "Stable",
      detail: "Encore 1 seance pour lire la tendance",
    };
  }

  const [latest, previous] = entries;
  const useLoad = isNumericLoad(latest.load) && isNumericLoad(previous.load);
  const delta = useLoad ? latest.load - previous.load : latest.reps - previous.reps;

  if (delta > 0) {
    return {
      tone: "progress",
      value: useLoad ? `+${formatCompactNumber(delta)} kg` : `+${delta} reps`,
      detail: `${shortenLabel(latest.exercise, 18)} en hausse`,
    };
  }

  if (delta < 0) {
    return {
      tone: "reduce",
      value: useLoad ? `${formatCompactNumber(delta)} kg` : `${delta} reps`,
      detail: `vs ${formatDate(previous.date)}`,
    };
  }

  return {
    tone: "hold",
    value: "Stable",
    detail: `${shortenLabel(latest.exercise, 18)} tient le rythme`,
  };
}

function getRecentTrainingStreak(days = 7) {
  const planner = getWeeklyPlanner(days).slice().reverse();
  let streak = 0;
  let started = false;

  for (const day of planner) {
    if (!started && day.count === 0) continue;
    if (day.count > 0) {
      started = true;
      streak += 1;
      continue;
    }
    if (started) break;
  }

  return streak;
}

function getLatestSessionEntriesByDay(day) {
  const entries = getSortedHistory().filter((item) => item.day === day);
  if (!entries.length) return [];

  const latestKey = getDayKey(entries[0].date);
  return entries.filter((item) => item.day === day && getDayKey(item.date) === latestKey);
}

function pickCoachFocusEntry(day) {
  const entries = getLatestSessionEntriesByDay(day);
  return (
    entries.find((item) => String(item.series || "").toLowerCase().includes("top set")) ||
    entries.find((item) => isNumericLoad(item.load)) ||
    entries[0] ||
    getSortedHistory().find((item) => item.day === day) ||
    null
  );
}

function getStagnationInsight(key) {
  const entries = getSortedHistory().filter((item) => item.key === key).slice(0, 3);
  if (entries.length < 3) {
    return {
      stalled: false,
      label: "Peu de recul",
      detail: "Encore 1 a 2 seances pour lire une vraie tendance",
    };
  }

  const reps = entries.map((item) => item.reps);
  const repSpread = Math.max(...reps) - Math.min(...reps);
  const allNumeric = entries.every((item) => isNumericLoad(item.load));

  if (allNumeric) {
    const sameLoad = entries.every((item) => item.load === entries[0].load);
    const bestReps = Math.max(...reps);

    if (sameLoad && repSpread <= 1 && bestReps < entries[0].maxReps) {
      return {
        stalled: true,
        label: "Stagnation",
        detail: "Meme charge et presque le meme score sur 3 seances",
      };
    }
  }

  if (repSpread === 0) {
    return {
      stalled: true,
      label: "Stagnation",
      detail: "Le score reps ne bouge plus depuis 3 passages",
    };
  }

  return {
    stalled: false,
    label: "Ca bouge",
    detail: "Les derniers passages montrent encore du mouvement",
  };
}

function getHoursSinceLatestSession(day = "") {
  const entries = day
    ? getSortedHistory().filter((item) => item.day === day)
    : getSortedHistory();
  const latestEntry = entries[0];
  if (!latestEntry) return null;

  const latestTime = new Date(latestEntry.date).getTime();
  if (!Number.isFinite(latestTime)) return null;

  return Math.max(0, (Date.now() - latestTime) / (1000 * 60 * 60));
}

function formatRecoveryGap(hours) {
  if (!Number.isFinite(hours)) return "pas encore de recul";
  if (hours < 24) return `${Math.max(1, Math.round(hours))} h`;
  return `${Math.max(1, Math.round(hours / 24))} j`;
}

function getFatigueProfile(day = "") {
  if (!state.history.length) {
    return {
      score: 0,
      label: "Depart",
      tone: "hold",
      detail: "Commence a logger pour affiner les recommandations",
      weeklySessions: 0,
      recentSets: 0,
      reduceSignals: 0,
      streak: 0,
      lastWorkoutHours: null,
      sameDayHours: null,
      lowEnergySignals: 0,
      painSignals: 0,
    };
  }

  const recentEntries = getSortedHistory().slice(0, 12);
  const recentReviews = getRecentSessionReviews(21);
  const weeklySessions = getWeeklySessionCount(7);
  const recentSets = getRecentSets(7);
  const reduceSignals = recentEntries.filter(
    (entry) => entry.reps < entry.minReps
  ).length;
  const lowEnergySignals = recentReviews.filter((entry) => entry.energy <= 2).length;
  const painSignals = recentReviews.filter((entry) => entry.pain >= 2).length;
  const streak = getRecentTrainingStreak(7);
  const lastWorkoutHours = getHoursSinceLatestSession();
  const sameDayHours = day ? getHoursSinceLatestSession(day) : null;

  let score = 0;
  if (weeklySessions >= 5) score += 2;
  else if (weeklySessions >= 4) score += 1;
  if (recentSets >= 24) score += 2;
  else if (recentSets >= 18) score += 1;
  if (reduceSignals >= 3) score += 2;
  else if (reduceSignals >= 2) score += 1;
  if (lowEnergySignals >= 2) score += 1;
  if (painSignals >= 2) score += 2;
  else if (painSignals >= 1) score += 1;
  if (streak >= 3) score += 1;
  if (Number.isFinite(lastWorkoutHours) && lastWorkoutHours < 24) score += 1;
  if (Number.isFinite(sameDayHours) && sameDayHours < 72) score += 1;

  const reviewSignalText =
    painSignals >= 2
      ? " avec douleur recurrente"
      : lowEnergySignals >= 2
      ? " avec energie basse recente"
      : "";

  if (score >= 6) {
    return {
      score,
      label: "Deload",
      tone: "reduce",
      detail: `Volume charge, marge basse et recup courte sur les derniers jours${reviewSignalText}`,
      weeklySessions,
      recentSets,
      reduceSignals,
      streak,
      lastWorkoutHours,
      sameDayHours,
      lowEnergySignals,
      painSignals,
    };
  }

  if (score >= 3) {
    return {
      score,
      label: "A surveiller",
      tone: "hold",
      detail: `Garde de la marge sur les gros mouvements et surveille la recup${reviewSignalText}`,
      weeklySessions,
      recentSets,
      reduceSignals,
      streak,
      lastWorkoutHours,
      sameDayHours,
      lowEnergySignals,
      painSignals,
    };
  }

  return {
    score,
    label: "Frais",
    tone: "progress",
    detail: "Bonne fenetre pour pousser si la technique reste propre",
    weeklySessions,
    recentSets,
    reduceSignals,
    streak,
    lastWorkoutHours,
    sameDayHours,
    lowEnergySignals,
    painSignals,
  };
}

function getRecoveryProfile(day, fatigue = getFatigueProfile(day)) {
  if (!state.history.length) {
    return {
      score: 0,
      label: "Depart",
      tone: "hold",
      value: "A lancer",
      meta: "2 a 3 seances suffisent pour lire ta recup",
    };
  }

  const lastWorkoutGap = formatRecoveryGap(fatigue.lastWorkoutHours);
  const sameDayGap = Number.isFinite(fatigue.sameDayHours)
    ? formatRecoveryGap(fatigue.sameDayHours)
    : "nouveau bloc";

  if (Number.isFinite(fatigue.lastWorkoutHours) && fatigue.lastWorkoutHours < 18) {
    return {
      score: 2,
      label: "Courte",
      tone: "reduce",
      value: "Courte",
      meta: `Derniere seance il y a ${lastWorkoutGap} · ${day} revu il y a ${sameDayGap}`,
    };
  }

  if (
    (Number.isFinite(fatigue.lastWorkoutHours) && fatigue.lastWorkoutHours < 36) ||
    (Number.isFinite(fatigue.sameDayHours) && fatigue.sameDayHours < 72)
  ) {
    return {
      score: 1,
      label: "Moyenne",
      tone: "hold",
      value: "Correcte",
      meta: `Derniere seance il y a ${lastWorkoutGap} · ${day} revu il y a ${sameDayGap}`,
    };
  }

  return {
    score: 0,
    label: "Bonne",
    tone: "progress",
    value: "Bonne",
    meta: `Derniere seance il y a ${lastWorkoutGap} · ${day} revu il y a ${sameDayGap}`,
  };
}

function getDeloadRecommendation(day, cycle, fatigue, recovery, stagnation, focusAdvice) {
  if (cycle.current.tone === "reduce") {
    return {
      tone: "reduce",
      value: "Planifie",
      meta: cycle.current.prescription,
      recommended: true,
      action: "Deload",
      signal: cycle.current.phase,
      note: `${cycle.current.phase} sur ton bloc ${cycle.goalLabel.toLowerCase()}. ${cycle.current.prescription}`,
    };
  }

  if (fatigue.score >= 6 || (fatigue.reduceSignals >= 2 && recovery.score >= 1)) {
    return {
      tone: "reduce",
      value: "Suggere",
      meta:
        fatigue.painSignals >= 1
          ? `Alleger ${day}, calmer le genou / les douleurs et garder 2 reps de marge`
          : `Alleger ${day} de 1 a 2 series et garder 2 reps de marge`,
      recommended: true,
      action: "Deload",
      signal: "Fatigue",
      note:
        fatigue.painSignals >= 1
          ? `Les derniers ressentis montrent de la douleur ou de la gene. Deload leger sur ${day} et execution plus propre avant de repartir.`
          : `Le volume recent et la recup indiquent qu'un deload leger sur ${day} serait utile pour repartir propre.`,
    };
  }

  if (stagnation?.stalled && focusAdvice?.type === "reduce") {
    return {
      tone: "hold",
      value: "Leger",
      meta: "Une seance plus facile peut suffire avant de relancer",
      recommended: false,
      action: "Baisser",
      signal: "Sous cible",
      note: `Le mouvement focus est sous pression. Fais une seance plus facile ou retire un peu de volume avant de remonter.`,
    };
  }

  return {
    tone: "progress",
    value: "RAS",
    meta: "Continue le bloc si la technique reste propre",
    recommended: false,
    action: "",
    signal: "",
    note: "",
  };
}

function getCoachSnapshot() {
  const resume = getSmartResumeData();
  const day = resume?.day || getNextTrainingDay();
  const cycle = getCycleSnapshot();
  const focusEntry = pickCoachFocusEntry(day);
  const fatigue = getFatigueProfile(day);
  const recovery = getRecoveryProfile(day, fatigue);
  const stagnation = focusEntry ? getStagnationInsight(focusEntry.key) : null;
  const focusAdvice = focusEntry
    ? getLoadAdvice(focusEntry, state.history)
    : null;
  const averageRest = getDayAverageRest(day);
  const deloadCall = getDeloadRecommendation(day, cycle, fatigue, recovery, stagnation, focusAdvice);
  const volumeCall =
    deloadCall.recommended
      ? {
          value: "Alleger",
          meta: "Retire 1 a 2 series sur les mouvements qui piquent",
        }
      : fatigue.score >= 3
      ? {
          value: "Stable",
          meta: `${fatigue.recentSets} series sur 7 jours, garde ce volume`,
        }
      : {
          value: "Complet",
          meta: `${fatigue.recentSets} series sur 7 jours, volume plein autorise`,
        };
  const intensityCall =
    deloadCall.recommended
      ? {
          value: "Technique",
          meta: "Reste a 1-2 reps de marge sur les gros exos",
        }
      : focusAdvice?.type === "progress" && fatigue.score <= 1 && recovery.score === 0
      ? {
          value: "Offensif",
          meta: "Tu peux pousser les top sets si la forme reste propre",
        }
      : stagnation?.stalled
      ? {
          value: "Controle",
          meta: "Garde la charge et vole une rep propre",
        }
      : {
          value: "Stable",
          meta: cycle.current.prescription,
        };
  const recoveryCall =
    recovery.score >= 1
      ? {
          value: recovery.value,
          meta: `${recovery.meta} · vise ${averageRest}s de repos`,
        }
      : {
          value: recovery.value,
          meta: `${recovery.meta} · ${averageRest}s de repos moyen`,
        };

  let tone = "hold";
  let action = focusEntry ? "Garder" : "Lancer";
  let signal = focusEntry ? "Routine" : "Reference";
  let note = `Prochaine ${day}: construis une reference propre et reguliere.`;

  if (deloadCall.recommended) {
    tone = deloadCall.tone;
    action = deloadCall.action || "Deload";
    signal = deloadCall.signal || "Fatigue";
    note = deloadCall.note || note;
  } else if (focusEntry && focusAdvice?.type === "reduce") {
    tone = "reduce";
    action = "Baisser";
    signal = "Sous cible";
    note = `${shortenLabel(focusEntry.exercise, 24)} est passe sous la cible. Redescends d'un palier a la prochaine ${day}.`;
  } else if (focusEntry && stagnation?.stalled) {
    tone = "hold";
    action = "Garder";
    signal = "Stagnation";
    note = `${shortenLabel(focusEntry.exercise, 24)} stagne depuis 3 passages. Garde la charge et vise 1 rep propre en plus.`;
  } else if (focusEntry && focusAdvice?.type === "progress" && fatigue.score <= 1) {
    tone = "progress";
    action = "Monter";
    signal = "Progression";
    note = `${shortenLabel(focusEntry.exercise, 24)} valide le haut de fourchette. Monte d'un palier a la prochaine ${day} dans la phase ${cycle.current.phase.toLowerCase()}.`;
  } else if (focusEntry) {
    tone = "hold";
    action = "Garder";
    signal = cycle.current.phase;
    note = `${shortenLabel(focusEntry.exercise, 24)} est globalement propre. ${cycle.current.prescription}`;
  }

  return {
    day,
    tone,
    action,
    readiness: fatigue.label,
    readinessTone: fatigue.tone,
    readinessDetail: fatigue.detail,
    focus: focusEntry ? shortenLabel(focusEntry.exercise, 20) : day,
    focusMeta: focusEntry
      ? `${focusEntry.series} - ${focusEntry.reps} reps au dernier passage`
      : "Pas encore assez de data sur ce bloc",
    signal,
    note,
    cycleLabel: `S${cycle.week}/${cycle.length} - ${cycle.current.phase}`,
    scoreText: `${fatigue.score}/9`,
    streakText: fatigue.streak ? `${fatigue.streak} j d'affilee` : "Streak calme",
    intensityCall,
    volumeCall,
    recoveryCall,
    recoveryLabel: recovery.label,
    deloadCall,
  };
}

function renderFreeBarPlates(settings, barWeight) {
  const plates = calculatePlates(settings.load, barWeight);
  const assembled = Math.round((barWeight + plates.reduce((total, plate) => total + plate, 0) * 2) * 100) / 100;
  const exact = isNumericLoad(settings.load) && Math.abs(assembled - settings.load) < 0.01;
  return `
    <div class="stack-sm">
      <div class="plate-stack">
        <div class="plate-stack__bar"></div>
        ${plates
          .map(
            (plate) => `
              <div class="plate ${
                plate >= 20 ? "plate--large" : plate >= 10 ? "plate--medium" : "plate--small"
              }">
                ${plate}
              </div>
            `
          )
          .join("")}
      </div>
      <div class="plate-caption label">Disques par cote - barre de ${barWeight} kg</div>
      <div class="muted">${exact ? `Total : ${assembled} kg`
        : !isNumericLoad(settings.load) ? "Renseigne une charge pour calculer les disques."
        : settings.load < barWeight ? "La charge cible est inferieure au poids de la barre."
        : `Cible non composable avec ces disques. Montage inferieur : ${assembled} kg.`}</div>
    </div>
  `;
}

function getEquipmentShortLabel(equipment) {
  return { dumbbell: "Par haltere", barbell: "Barre libre", generic: "Charge libre",
    "ft2-pulley": "FT2 / poignee", "ft2-stack": "FT2 / colonne", "ft2-dual": "FT2 / total",
    "ft2-smith": "FT2 / barre", "ft2-smith-x2": "FT2 / barre x2" }[equipment.profile];
}

function renderPlateView(settings) {
  const equipment = getLoadEquipment();
  const ft2 = isFt2Equipment(equipment);
  const loads = getFt2Loads(equipment);
  const matches = ft2 && loads.some((item) => item.load === settings.load);
  const confirmFt2 = !ft2 && /tirage vertical|leg curl|leg extension/i.test(getActiveExercise()?.exercise || "");
  return `
    <div class="plate-card stack-md equipment-panel">
      <div class="field-wrap">
        <label class="label" for="load-equipment-profile">Materiel de cet exercice</label>
        <select id="load-equipment-profile" class="select select--editor">
          ${Object.entries(LOAD_EQUIPMENT_PROFILES).filter(([value]) => !value.startsWith("ft2-") || value === "ft2-stack").map(([value, label]) =>
            `<option value="${value}" ${equipment.profile === value ? "selected" : ""}>${label}</option>`).join("")}
        </select>
      </div>
      ${confirmFt2 ? `<p class="equipment-note">Si tu fais cet exercice sur la FT2, choisis ici le montage que tu utilises. La charge déjà notée ne sera pas convertie automatiquement.</p>` : ""}
      ${ft2 ? `
        <div class="field-wrap">
          <label class="label" for="ft2-load">Poids lu sur une colonne (kg)</label>
          <select id="ft2-load" class="select select--editor">
            ${!matches ? `<option value="" selected>Choisir la graduation sur une colonne</option>` : ""}
            ${loads.map((item) => `<option value="${item.load}" ${item.load === settings.load ? "selected" : ""}>${item.load.toLocaleString("fr-FR")} kg${item.addOn ? " (avec appoint de 2 kg)" : ""}</option>`).join("")}
          </select>
        </div>
        <p class="equipment-note">Crans de 4,5 kg. L’appoint ajoute 2 kg à la colonne utilisée comme repère. Même avec les deux colonnes, ne note qu’une valeur.</p>
        ${!matches ? `<p class="equipment-note">Choisis ton cran pour cet exercice. Les anciennes performances ne sont pas converties.</p>` : ""}
      ` : `
        ${equipment.profile === "barbell" ? `
          <div class="field-wrap">
            <label class="label" for="free-bar-weight">Poids de la barre (kg)</label>
            <input id="free-bar-weight" class="input input--editor" type="number" inputmode="decimal" min="1" max="50" step="0.5" value="${equipment.barWeight}" />
          </div>
          ${renderFreeBarPlates(settings, equipment.barWeight)}
        ` : `<p class="equipment-note">${equipment.profile === "dumbbell" ? "Charge par haltère : 4 kg, 5,5 kg, 7 kg, puis +1,5 kg. Hors cran, la cible prend le cran inférieur disponible. L’historique ne change pas."
          : "Garde ici les kilos indiques sur ton autre machine. Aucun calcul de disques n'est applique."}</p>`}
        <div class="equipment-load-entry">
          <div class="field-wrap">
            <label class="label" for="equipment-load">Charge ${equipment.profile === "dumbbell" ? "par haltere " : ""}(kg)</label>
            <input id="equipment-load" class="input input--editor" type="number" inputmode="decimal" min="${equipment.profile === "dumbbell" ? DUMBBELL_MIN_KG : 0}" step="${equipment.profile === "dumbbell" ? DUMBBELL_STEP_KG : 0.01}" value="${isNumericLoad(settings.load) ? settings.load : ""}" />
          </div>
          <button class="button button--ghost button--compact" data-action="apply-equipment-load">Appliquer</button>
        </div>
      `}
      <p class="equipment-note">Choix memorise pour toutes les series de cet exercice. Changer de materiel ou de repere peut rendre les anciens PR non comparables.</p>
      <button class="button button--ghost button--compact" data-action="toggle-plates">Revenir au poids cible</button>
    </div>
  `;
}

function renderProgramEntryEditorOverlay() {
  if (!state.programEntryEditor) return "";

  const { day, index, draft, presetGroup, showAdvanced, replaceStart } = state.programEntryEditor;
  const replacing = replaceStart !== null && replaceStart !== undefined;
  const title = replacing ? "Remplacer un exercice" : index >= 0 ? "Régler les séries" : "Ajouter un exercice";
  const subtitle = index >= 0 ? `${day} - Exercice ${index + 1}` : replacing ? day + " · Même nombre de séries, mêmes répétitions et temps de repos" : day;
  const presetGroups = getProgramEntryPresetGroups(day, draft.exercise);
  const presetOptions = getProgramEntryPresets(presetGroup);

  return `
    <div class="sheet-overlay">
      <article class="sheet-card exercise-editor-sheet">
        <div class="sheet-card__head">
          <div>
            <div class="label">Edition rapide</div>
            <h3 class="section-title">${title}</h3>
            <div class="muted">${subtitle}</div>
          </div>
          <button class="icon-button" data-action="close-program-entry-editor" aria-label="Fermer l'edition">
            X
          </button>
        </div>

        <div class="sheet-card__body exercise-editor-scroll">
        ${
          index < 0
            ? `
                <div class="program-preset-shell">
                  <div class="label">Ajout rapide</div>
                  <div class="muted">Choisis dans la liste ou saisis le nom de ton exercice.</div>
                  <div class="program-preset-groups">
                    ${presetGroups
                      .map(
                        (group) => `
                          <button
                            class="program-preset-chip ${group.id === presetGroup ? "is-active" : ""}"
                            data-action="select-program-preset-group"
                            data-preset-group="${group.id}"
                          >
                            ${group.label}
                          </button>
                        `
                      )
                      .join("")}
                  </div>
                  <div class="program-preset-grid">
                    ${presetOptions
                      .map(
                        (preset) => `
                          <button
                            class="program-preset-card ${draft.exercise === preset.exercise ? "is-active" : ""}"
                            data-action="apply-program-preset"
                            data-preset-group="${presetGroup}"
                            data-preset-id="${preset.id}"
                          >
                            <span class="program-preset-card__title">${preset.exercise}</span>
                            <span class="program-preset-card__meta">${formatTargetLabelFromRange(preset.minReps, preset.maxReps)} reps - ${getRecommendedRest(preset)}s</span>
                          </button>
                        `
                      )
                      .join("")}
                  </div>
                </div>
              `
            : ""
        }

        <div class="sheet-card__body">
          <div class="field-wrap">
            <label class="label" for="program-editor-exercise">Exercice</label>
            <input id="program-editor-exercise" class="input input--editor" type="text" value="${draft.exercise}" ${index >= 0 ? "readonly" : ""} />
          </div>

          ${replacing ? "" : `<div class="grid-2">
            <div class="field-wrap">
              <label class="label" for="program-editor-series">Serie</label>
              <input id="program-editor-series" class="input input--editor" type="text" value="${draft.series}" ${state.program[day]?.[index]?.fixedLoad ? "disabled" : ""} />
            </div>
            <div class="field-wrap">
              <label class="label">Repos auto</label>
              <div class="input input--editor input--readonly">${draft.rest}s</div>
            </div>
          </div>

          <div class="grid-2">
            <div class="field-wrap">
              <label class="label" for="program-editor-min-reps">Min reps</label>
              <input id="program-editor-min-reps" class="input input--editor" type="number" min="1" inputmode="numeric" value="${draft.minReps}" />
            </div>
            <div class="field-wrap">
              <label class="label" for="program-editor-max-reps">Max reps</label>
              <input id="program-editor-max-reps" class="input input--editor" type="number" min="1" inputmode="numeric" value="${draft.maxReps}" />
            </div>
          </div>

          `}
          <button class="button button--ghost button--compact program-editor-toggle" data-action="toggle-program-entry-advanced">
            ${showAdvanced ? "Masquer les details" : "Plus d'options"}
          </button>

          ${
            showAdvanced
              ? `
                  <div class="program-editor-advanced">
                    <div class="grid-2">
                      <div class="field-wrap">
                        <label class="label" for="program-editor-kind">Type</label>
                        <select id="program-editor-kind" class="select select--editor">
                          <option value="barbell" ${draft.kind === "barbell" ? "selected" : ""}>Barre</option>
                          <option value="machine" ${draft.kind === "machine" ? "selected" : ""}>Machine</option>
                          <option value="dumbbell" ${draft.kind === "dumbbell" ? "selected" : ""}>Halteres</option>
                          <option value="isolation" ${draft.kind === "isolation" ? "selected" : ""}>Isolation</option>
                        </select>
                      </div>
                      <div class="field-wrap">
                        <label class="label" for="program-editor-rest">Repos</label>
                        <input id="program-editor-rest" class="input input--editor" type="number" min="0" inputmode="numeric" value="${draft.rest}" />
                      </div>
                    </div>

                    <div class="grid-2">
                      <div class="field-wrap">
                        <label class="label" for="program-editor-load">Charge dep.</label>
                        <input id="program-editor-load" class="input input--editor" type="number" min="0" step="0.5" inputmode="decimal" value="${draft.defaultLoad}" />
                      </div>
                      <div class="field-wrap">
                        <label class="label" for="program-editor-load-label">Libelle charge</label>
                        <input id="program-editor-load-label" class="input input--editor" type="text" value="${draft.loadLabel}" />
                      </div>
                    </div>
                  </div>
                `
              : ""
          }
        </div>

        </div>
        <div class="sheet-card__actions">
          <button class="button button--ghost" data-action="close-program-entry-editor">Annuler</button>
          <button class="button button--primary" data-action="save-program-entry">${replacing ? "Remplacer l’exercice" : "Enregistrer"}</button>
        </div>
      </article>
    </div>
  `;
}

function getProgramExerciseBlocks(day) {
  const entries = state.program[day] || [];
  const blocks = [];

  entries.forEach((entry, index) => {
    const previousBlock = blocks[blocks.length - 1];
    if (previousBlock && previousBlock.exercise === entry.exercise && previousBlock.entries[0].kind === entry.kind) {
      previousBlock.entries.push(entry);
      previousBlock.endIndex = index;
      return;
    }

    blocks.push({
      day,
      exercise: entry.exercise,
      startIndex: index,
      endIndex: index,
      entries: [entry],
    });
  });

  return blocks.map((block) => ({
    ...block,
    count: block.entries.length,
    representative: block.entries[0],
    meta: getProgramExerciseBlockMeta(block.entries),
  }));
}

function getProgramExerciseBlockMeta(entries = []) {
  if (!entries.length) return "";

  const targets = [...new Set(entries.map((entry) => entry.targetLabel))];
  const rests = [...new Set(entries.map((entry) => entry.rest))];
  const loads = [...new Set(entries.map((entry) => formatLoad(entry.defaultLoad, entry.loadLabel)))];
  const seriesCount = entries.length;

  if (entries.every((entry) => entry.fixedLoad)) {
    return `${seriesCount} series a charge fixe - ${targets[0]} reps - ${loads[0]}`;
  }

  if (seriesCount === 1) {
    const entry = entries[0];
    return `${entry.targetLabel} reps - ${entry.rest}s - ${formatLoad(entry.defaultLoad, entry.loadLabel)}`;
  }

  const isMixed = targets.length > 1 || rests.length > 1 || loads.length > 1;
  if (isMixed) {
    return `${seriesCount} series - schema mixte`;
  }

  return `${seriesCount} series - ${targets[0]} reps - ${rests[0]}s - ${loads[0]}`;
}

function getProgramSeriesGroupDefinition(series = "") {
  const raw = sanitizePlainText(series, "Serie");
  const value = raw.toLowerCase();

  if (/^activation(?:\s+\d+)?$/i.test(raw)) {
    return {
      key: "activation",
      label: "Activation",
      createSeriesLabel: (index) => (index <= 1 ? "Activation" : `Activation ${index}`),
    };
  }

  if (/^top set(?:\s+\d+)?$/i.test(raw)) {
    return {
      key: "top-set",
      label: "Top Set",
      createSeriesLabel: (index) => (index <= 1 ? "Top Set" : `Top Set ${index}`),
    };
  }

  if (/^back-?off(?:\s+\d+)?$/i.test(raw)) {
    return {
      key: "back-off",
      label: "Back-off",
      createSeriesLabel: (index) => `Back-off ${index}`,
    };
  }

  if (/^serie\s+\d+$/i.test(raw)) {
    return {
      key: "serie",
      label: "Serie",
      createSeriesLabel: (index) => `Serie ${index}`,
    };
  }

  return {
    key: `custom:${value}`,
    label: raw,
    createSeriesLabel: (index) => (index <= 1 ? raw : `${raw} ${index}`),
  };
}

function getProgramSeriesGroups(block) {
  const groups = [];

  block.entries.forEach((entry, localIndex) => {
    const definition = getProgramSeriesGroupDefinition(entry.series);
    const absoluteIndex = block.startIndex + localIndex;
    const previousGroup = groups[groups.length - 1];

    if (previousGroup && previousGroup.key === definition.key) {
      previousGroup.entries.push(entry);
      previousGroup.endIndex = absoluteIndex;
      return;
    }

    groups.push({
      key: definition.key,
      label: definition.label,
      definition,
      startIndex: absoluteIndex,
      endIndex: absoluteIndex,
      entries: [entry],
    });
  });

  return groups.map((group) => ({
    ...group,
    count: group.entries.length,
    meta: getProgramExerciseBlockMeta(group.entries),
    representative: group.entries[0],
  }));
}

function getProgramExerciseBlock(day, startIndex) {
  return getProgramExerciseBlocks(day).find((block) => block.startIndex === startIndex) || null;
}

function getProgramSeriesGroup(day, blockStartIndex, groupStartIndex) {
  const block = getProgramExerciseBlock(day, blockStartIndex);
  if (!block) return null;
  return getProgramSeriesGroups(block).find((group) => group.startIndex === groupStartIndex) || null;
}

function setProgramBlockSeriesCount(day, startIndex, value) {
  const nextCount = sanitizePositiveInteger(value, 1, 1);
  const dayEntries = [...(state.program[day] || [])];
  const block = getProgramExerciseBlock(day, startIndex);
  if (!block) return;

  const currentCount = block.count;
  if (nextCount === currentCount) return;

  if (nextCount < currentCount) {
    dayEntries.splice(block.startIndex + nextCount, currentCount - nextCount);
  } else {
    let insertIndex = block.endIndex;
    let workingEntries = [...dayEntries];

    for (let iteration = 0; iteration < nextCount - currentCount; iteration += 1) {
      const sourceEntry = workingEntries[insertIndex];
      const duplicate = normalizeProgramEntry(
        {
          ...sourceEntry,
          series: getNextSeriesLabelForDuplicate(sourceEntry, workingEntries),
          trackingSeries: undefined,
        },
        sourceEntry
      );
      workingEntries.splice(insertIndex + 1, 0, duplicate);
      insertIndex += 1;
    }

    dayEntries.splice(0, dayEntries.length, ...workingEntries);
  }

  state.program = {
    ...state.program,
    [day]: dayEntries,
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";
  ensureSelectedChartKeyIsValid();
  saveState();
  renderApp();
}

function setProgramSeriesGroupCount(day, blockStartIndex, groupStartIndex, value) {
  const nextCount = sanitizePositiveInteger(value, 1, 1);
  const dayEntries = [...(state.program[day] || [])];
  const group = getProgramSeriesGroup(day, blockStartIndex, groupStartIndex);
  if (!group) return;

  const currentCount = group.count;
  if (nextCount === currentCount) return;

  if (nextCount < currentCount) {
    dayEntries.splice(group.startIndex + nextCount, currentCount - nextCount);
  } else {
    let insertIndex = group.endIndex;
    let workingEntries = [...dayEntries];

    for (let iteration = 0; iteration < nextCount - currentCount; iteration += 1) {
      const sourceEntry = workingEntries[insertIndex];
      const duplicate = normalizeProgramEntry(
        {
          ...sourceEntry,
          trackingSeries: undefined,
          series: sourceEntry.fixedLoad ? getNextSeriesLabelForDuplicate(sourceEntry, workingEntries)
            : group.definition.createSeriesLabel(currentCount + iteration + 1),
        },
        sourceEntry
      );
      workingEntries.splice(insertIndex + 1, 0, duplicate);
      insertIndex += 1;
    }

    dayEntries.splice(0, dayEntries.length, ...workingEntries);
  }

  state.program = {
    ...state.program,
    [day]: dayEntries,
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";
  ensureSelectedChartKeyIsValid();
  saveState();
  renderApp();
}

function removeProgramBlock(day, startIndex) {
  const block = getProgramExerciseBlock(day, startIndex);
  if (!block || (state.day === day && hasWorkoutInProgress())) return;
  if (!window.confirm("Retirer « " + block.exercise + " » de " + day + " ? Tes anciennes séries restent dans l’historique.")) return;

  const dayEntries = [...(state.program[day] || [])];
  dayEntries.splice(block.startIndex, block.count);

  state.program = {
    ...state.program,
    [day]: dayEntries,
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";

  if (
    state.programEntryEditor &&
    state.programEntryEditor.day === day &&
    state.programEntryEditor.index >= block.startIndex &&
    state.programEntryEditor.index <= block.endIndex
  ) {
    state.programEntryEditor = null;
  }

  if (state.day === day && state.currentIndex >= dayEntries.length) {
    state.currentIndex = Math.max(0, dayEntries.length - 1);
  }

  ensureSelectedChartKeyIsValid();
  saveState();
  renderApp();
}

function moveProgramBlock(day, startIndex, direction = 0) {
  const nextDirection = Number(direction);
  if (!nextDirection) return;

  const dayEntries = [...(state.program[day] || [])];
  const blocks = getProgramExerciseBlocks(day);
  const currentBlockIndex = blocks.findIndex((block) => block.startIndex === startIndex);
  if (currentBlockIndex < 0) return;

  const targetBlockIndex = currentBlockIndex + nextDirection;
  if (targetBlockIndex < 0 || targetBlockIndex >= blocks.length) return;

  const blockSlices = blocks.map((block) => dayEntries.slice(block.startIndex, block.endIndex + 1));
  const [movingBlock] = blockSlices.splice(currentBlockIndex, 1);
  blockSlices.splice(targetBlockIndex, 0, movingBlock);

  state.program = {
    ...state.program,
    [day]: blockSlices.flat(),
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";

  if (state.programEntryEditor && state.programEntryEditor.day === day) {
    state.programEntryEditor = null;
  }

  ensureSelectedChartKeyIsValid();
  saveState();
  renderApp();
}

function bumpProgramBlockRest(day, startIndex, delta) {
  const block = getProgramExerciseBlock(day, startIndex);
  if (!block) return;

  const dayEntries = [...(state.program[day] || [])];
  for (let index = block.startIndex; index <= block.endIndex; index += 1) {
    const entry = dayEntries[index];
    dayEntries[index] = normalizeProgramEntry(
      {
        ...entry,
        rest: Math.max(0, Number(entry.rest || 0) + Number(delta || 0)),
      },
      entry
    );
  }

  state.program = {
    ...state.program,
    [day]: dayEntries,
  };
  state.programTemplateId = "";
  state.programTemplateTitle = "Programme perso";
  saveState();
  renderApp();
}

function renderProgramEditor() {
  const day = state.programEditorDay;
  const blocks = getProgramExerciseBlocks(day);
  const reorderMode = state.programEditorReorderMode;
  const editableDay = state.day !== day || !hasWorkoutInProgress();
  const showExerciseList = editableDay;
  const showActions = editableDay;

  return `
    <article class="surface surface-pad stack-md program-editor">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Tes exercices</div>
          <h3 class="section-title dashboard-section-head__title">Modifier la séance ${escapeFocusText(day)}</h3>
        </div>
        <button class="button button--ghost button--compact" data-action="toggle-program-reorder-mode">
          ${reorderMode ? "Finir" : "Reorganiser"}
        </button>
      </div>

      <div class="program-hint">
        ${
          reorderMode
            ? "Monte ou descends chaque exercice avec toutes ses series."
            : "Tu modifies uniquement les exercices de cette séance, pas ton programme entier. Tes séances passées restent dans l’historique."
        }
      </div>

      <div class="program-day-tabs">
        ${getProgramDays()
          .map(
            (programDay) => `
              <button
                class="program-day-tab ${programDay === day ? "is-active" : ""}"
                data-program-day="${programDay}"
              >
                ${programDay}
              </button>
            `
          )
          .join("")}
      </div>

      <div class="program-actions">
        ${editableDay
          ? `<button class="button button--primary" data-action="add-program-entry" data-program-day="${day}">Ajouter un exercice</button>`
          : '<p class="program-hint">Termine cette séance avant de modifier ses exercices.</p><button class="button button--primary" data-action="resume-workout">Reprendre la séance</button>'}
      </div>

      ${
        showExerciseList
          ? `
            <div class="program-editor-list">
              ${
                blocks.length
                  ? blocks
                      .map(
                        (block, index) => `
                    <article class="surface surface--soft surface-pad program-entry program-entry--compact program-block">
                      <div class="program-entry__head">
                        <div class="stack-sm">
                          <div class="label">Exercice ${index + 1}</div>
                          <div class="program-entry__title">${block.exercise}</div>
                          <div class="program-entry__meta">${block.count} series au total</div>
                        </div>
                        <button
                          class="program-entry__remove"
                          data-action="remove-program-block"
                          data-program-day="${day}"
                          data-program-block-start="${block.startIndex}"
                          aria-label="Supprimer ${block.exercise}"
                        >
                          Retirer
                        </button>
                      </div>

                      ${
                        reorderMode
                          ? `
                              <div class="program-block__reorder">
                                <button
                                  class="button button--ghost button--compact"
                                  data-action="move-program-block"
                                  data-program-day="${day}"
                                  data-program-block-start="${block.startIndex}"
                                  data-move-direction="-1"
                                  ${index === 0 ? "disabled" : ""}
                                >
                                  Monter
                                </button>
                                <button
                                  class="button button--ghost button--compact"
                                  data-action="move-program-block"
                                  data-program-day="${day}"
                                  data-program-block-start="${block.startIndex}"
                                  data-move-direction="1"
                                  ${index === blocks.length - 1 ? "disabled" : ""}
                                >
                                  Descendre
                                </button>
                              </div>
                            `
                          : ""
                      }

                      <div class="program-block__groups">
                        ${getProgramSeriesGroups(block)
                          .map(
                            (group) => `
                              <div class="program-series-group">
                                <div class="stack-sm">
                                  <div class="label">${group.label}</div>
                                  <div class="program-series-group__meta">${group.meta}</div>
                                </div>

                                <div class="program-series-group__actions">
                                  <div class="field-wrap program-block__series">
                                    <label class="label" for="program-group-series-${day}-${group.startIndex}">Séries</label>
                                    <input
                                      id="program-group-series-${day}-${group.startIndex}"
                                      class="input input--editor input--series-count"
                                      type="number"
                                      min="1"
                                      inputmode="numeric"
                                      value="${group.count}"
                                      data-program-group-count
                                      data-program-day="${day}"
                                      data-program-block-start="${block.startIndex}"
                                      data-program-group-start="${group.startIndex}"
                                    />
                                  </div>

                                  <button class="button button--ghost button--compact" data-action="open-program-entry-editor" data-program-day="${day}" data-program-index="${group.startIndex}">
                                    Régler les séries
                                  </button>
                                </div>
                              </div>
                            `
                          )
                          .join("")}
                      </div>

                      <div class="program-entry__quick-actions">
                        <button class="button button--ghost button--compact" data-action="replace-program-block" data-program-day="${day}" data-program-block-start="${block.startIndex}">
                          Remplacer l’exercice
                        </button>
                        <button class="button button--ghost button--compact" data-action="bump-program-block-rest" data-program-day="${day}" data-program-block-start="${block.startIndex}" data-rest-delta="15">
                          +15s exo
                        </button>
                      </div>
                    </article>
                        `
                      )
                      .join("")
                  : `
                      <article class="surface surface--soft surface-pad">
                        <div class="muted">Aucun exercice sur ce bloc pour le moment.</div>
                      </article>
                    `
              }
            </div>
          `
          : ""
      }

      ${
        showActions
          ? `
            <div class="program-actions">
              <details class="planner-options">
                <summary>Plus d’options</summary>
                <button class="button button--ghost" data-action="reset-program">Revenir au programme de base</button>
              </details>
            </div>
          `
          : ""
      }
    </article>
  `;
}

let plannerOptionsOpen = false;

function renderProgramPlanner() {
  const selectedGoal = getProgramPlannerGoalMeta();
  const selectedConstraint = getProgramPlannerConstraintMeta();
  const availableDays = getProgramPlannerAvailableDays(selectedGoal.id);
  const selectedDays = availableDays.includes(state.programPlannerDays)
    ? state.programPlannerDays
    : getRecommendedProgramPlannerDays(selectedGoal.id);
  const templates = getProgramPlannerOptions(
    selectedDays,
    selectedGoal.id,
    state.programPlannerConstraint
  );

  return `
    <article class="surface surface-pad stack-md program-planner">
      <div class="dashboard-section-head">
        <div>
          <h3 class="section-title dashboard-section-head__title">Choisir un programme</h3>
        </div>
        <div class="label">${getProgramDays().length} blocs actifs</div>
      </div>

      <div class="program-hint"><strong>Programme actuel : ${getActiveProgramDisplay()}</strong><br>
        Changer de programme remplace ton planning de séances, pas ton historique. Choisis ton rythme, puis ouvre un aperçu.
      </div>
      <div>
        <div class="label">SÉLECTION ELITE TRAIN</div>
        <h4 class="section-title">Programmes FT2 et haltères</h4>
        <p class="muted">Quatre plans conçus pour le banc, une colonne FT2 et les haltères réglables. Aucun poids de travail imposé.</p>
      </div>
      <div class="template-list">
        ${Object.keys(PRO_PROGRAMS).map(getProProgramTemplate).map((template) => `
          <article class="surface surface--soft surface-pad template-card" data-accent-day="${getDayTheme(template.days[0]).accentDay}">
            <div class="template-card__head">
              <div class="stack-sm">
                <div class="template-card__eyebrow">${template.days.length} jours · ${template.time} · ${template.experience}</div>
                <div class="template-card__title">${template.title}</div>
                <div class="template-card__meta">${template.why}</div>
              </div>
              ${template.id === state.programTemplateId ? '<span class="pill">Actuel</span>' : ""}
            </div>
            <button class="button button--primary" data-action="open-program-template-preview" data-template-id="${template.id}">Voir le programme</button>
          </article>
        `).join("")}
      </div>
      <details class="planner-options" ${(!isClassicProgramPlannerGoal(selectedGoal.id) || plannerOptionsOpen) ? "open" : ""}>
      <summary>Autres programmes et objectifs</summary>
      <div class="label">Combien de séances par semaine ?</div>
      <div class="planner-days-tabs">
        ${availableDays
          .map(
            (days) => `
              <button class="program-day-tab ${selectedDays === days ? "is-active" : ""}" data-action="set-program-planner-days" data-program-days="${days}" aria-pressed="${selectedDays === days}">
                ${days} jours
              </button>
            `
          )
          .join("")}
      </div>

      <details class="planner-options" ${(!isClassicProgramPlannerGoal(selectedGoal.id) || plannerOptionsOpen) ? "open" : ""}>
        <summary>Options avancées : objectif et articulations</summary>
      <div class="planner-goal-grid">
        ${Object.values(PROGRAM_PLANNER_GOALS)
          .map(
            (goal) => `
              <button
                class="planner-goal-card ${selectedGoal.id === goal.id ? "is-active" : ""}"
                data-action="set-program-planner-goal"
                data-program-goal="${goal.id}"
              >
                <span class="planner-goal-card__eyebrow">Objectif</span>
                <span class="planner-goal-card__title">${goal.title}</span>
                <span class="planner-goal-card__meta">${goal.description}</span>
              </button>
            `
          )
          .join("")}
      </div>

      ${
        isClassicProgramPlannerGoal(selectedGoal.id)
          ? ""
          : `
            <div class="planner-constraint-grid">
              ${Object.values(PROGRAM_PLANNER_CONSTRAINTS)
                .map(
                  (constraint) => `
                    <button
                      class="planner-constraint-card ${selectedConstraint.id === constraint.id ? "is-active" : ""}"
                      data-action="set-program-planner-constraint"
                      data-program-constraint="${constraint.id}"
                    >
                      <span class="planner-constraint-card__title">${constraint.title}</span>
                      <span class="planner-constraint-card__meta">${constraint.description}</span>
                    </button>
                  `
                )
                .join("")}
            </div>
          `
      }

      </details>

      <div class="template-list">
        ${templates
          .map((template) => `
            <article class="surface surface--soft surface-pad template-card ${template.split === "Recommande" ? "template-card--recommended" : ""}" data-accent-day="${getDayTheme(template.days[0]).accentDay}">
              <div class="template-card__head">
                <div class="stack-sm">
                  <div class="template-card__eyebrow">
                    ${[
                      formatProgramRhythm(template.days.length),
                      template.goal ? getProgramPlannerGoalMeta(template.goal).title : "",
                      template.constraint && template.constraint !== "standard"
                        ? getProgramPlannerConstraintMeta(template.constraint).shortLabel
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </div>
                  <div class="template-card__title">${template.title}</div>
                  <div class="template-card__meta">${template.why}</div>
                  ${template.note ? `<div class="template-card__note">${template.note}</div>` : ""}
                </div>
                <span class="pill ${template.split === "Recommande" ? "" : "pill--outline"}">${template.id === state.programTemplateId ? "Actuel" : template.split === "Recommande" ? "Recommandé" : template.days.length + " j"}</span>
              </div>

              <div class="template-card__days">
                ${template.days.map((day) => `<span class="template-card__chip">${day}</span>`).join("")}
              </div>

              <button class="button ${template.split === "Recommande" ? "button--primary" : "button--ghost"}" data-action="open-program-template-preview" data-template-id="${template.id}">
                Voir le programme
              </button>
            </article>
          `)
          .join("")}
      </div>
      </details>
    </article>
  `;
}

function renderRestSettings() {
  return `
    <article class="surface surface-pad stack-md">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Alertes de repos</div>
          <h3 class="section-title dashboard-section-head__title">Visuel + sonore</h3>
        </div>
        <div class="label">In-app</div>
      </div>

      <div class="program-hint">
        Quand le repos se termine, l'app affiche une alerte plein ecran, joue un son si possible et vibre sur les appareils compatibles.
      </div>

      <div class="settings-toggle-list">
        <button class="settings-toggle" data-action="toggle-rest-sound">
          <div>
            <div class="settings-toggle__title">Son de fin de repos</div>
            <div class="settings-toggle__meta">Petit chime genere directement dans l'app</div>
          </div>
          <span class="settings-toggle__switch ${state.restSoundEnabled ? "is-on" : ""}">
            ${state.restSoundEnabled ? "ON" : "OFF"}
          </span>
        </button>

        <button class="settings-toggle" data-action="toggle-rest-vibration">
          <div>
            <div class="settings-toggle__title">Vibration</div>
            <div class="settings-toggle__meta">Utilise la vibration si l'iPhone ou le navigateur l'autorise</div>
          </div>
          <span class="settings-toggle__switch ${state.restVibrationEnabled ? "is-on" : ""}">
            ${state.restVibrationEnabled ? "ON" : "OFF"}
          </span>
        </button>
      </div>

      <button class="button button--ghost" data-action="test-rest-alert">
        Tester l'alerte de repos
      </button>
    </article>
  `;
}

function renderRestAlertOverlay() {
  if (!state.restAlertVisible) return "";

  const copy = getRestAlertCopy();

  return `
    <div class="rest-alert-overlay">
      <article class="rest-alert-card">
        <div class="rest-alert-card__pulse"></div>
        <div class="rest-alert-card__content">
          <div class="rest-alert-card__icon">GO</div>
          <div class="stack-sm center-block">
            <div class="label">Repos termine</div>
            <h2 class="section-title rest-alert-card__title">${copy.title}</h2>
            <div class="rest-alert-card__text">${copy.text}</div>
          </div>

          <div class="rest-alert-card__actions">
            <button class="button button--ghost" data-action="extend-rest-30">
              +30s
            </button>
            <button class="button button--primary" data-action="dismiss-rest-alert">
              Continuer
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}

function renderStorageConfidenceSection() {
  const lastSavedLabel = formatDateTimeShort(state.storageMeta.lastSavedAt);
  const exportMeta = getBackupExportSnapshot();
  const backupLabel = state.storageMeta.backupAvailable ? "Actif" : "Absent";
  const recoveryLabel = state.storageMeta.recoveredFromBackup ? "Oui" : "Non";
  const healthLabel = state.storageMeta.saveError
    ? "A surveiller"
    : exportMeta.stale
      ? "A completer"
      : "A jour";
  const healthMeta = state.storageMeta.saveError
    ? state.storageMeta.saveError
    : `${exportMeta.note}${state.storageMeta.recoveredFromBackup ? " L'app a deja pu relire la copie locale au chargement." : ""}`;

  return `
    <article class="surface surface-pad stack-md storage-shell">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Confiance</div>
          <h3 class="section-title dashboard-section-head__title">Sauvegarde locale</h3>
        </div>
        <div class="label">Auto</div>
      </div>

      <div class="storage-grid">
        <div class="metric">
          <div class="label">Derniere sauvegarde</div>
          <div class="metric__value metric__value--text">${lastSavedLabel}</div>
        </div>
        <div class="metric">
          <div class="label">Copie de secours</div>
          <div class="metric__value">${backupLabel}</div>
        </div>
        <div class="metric">
          <div class="label">Dernier export</div>
          <div class="metric__value metric__value--text">${exportMeta.lastExportLabel}</div>
        </div>
        <div class="metric">
          <div class="label">Etat</div>
          <div class="metric__value">${healthLabel}</div>
        </div>
      </div>

      <div class="confidence-note">${healthMeta}</div>
      <div class="muted">Exports externes: ${exportMeta.countLabel} · Recuperation locale: ${recoveryLabel}</div>
    </article>
  `;
}

function renderSettingsInstallSection() {
  return `
    <article class="surface surface-pad stack-md settings-group">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Installation iPhone</div>
          <h3 class="section-title dashboard-section-head__title">Installation</h3>
        </div>
        <div class="label">PWA</div>
      </div>
      <div class="install-hint">
        Pour l'avoir sur iPhone :
        <br />
        1. Heberge ce dossier en HTTPS.
        <br />
        2. Ouvre l'URL dans Safari.
        <br />
        3. Partager -> Ajouter a l'ecran d'accueil.
      </div>
      <div class="install-hint">
        Les donnees sont stockees localement sur l'appareil via le navigateur.
      </div>
    </article>
  `;
}

function renderCardioSettingsSection() {
  const recent = getSortedCardioSessions().slice(0, 3);
  const weeklyMinutes = getWeeklyCardioMinutes();
  const latest = recent[0];

  return `
    <section class="stack-md">
      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Cardio / tapis</div>
            <h3 class="section-title dashboard-section-head__title">Suivi cardio</h3>
          </div>
          <div class="label">${state.cardioSessions.length} log${state.cardioSessions.length > 1 ? "s" : ""}</div>
        </div>

        <div class="metric-grid">
          <div class="metric">
            <div class="label">7 jours</div>
            <div class="metric__value">${weeklyMinutes} min</div>
          </div>
          <div class="metric">
            <div class="label">Derniere</div>
            <div class="metric__value">${latest ? formatDate(latest.date) : "-"}</div>
          </div>
        </div>

        <div class="muted">Logge une marche tapis ou un cardio simple pour suivre la frequence, la vitesse et l'inclinaison.</div>
      </article>

      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Nouvelle entree</div>
            <h3 class="section-title dashboard-section-head__title">Ajouter un cardio</h3>
          </div>
          <div class="label">Tracking</div>
        </div>

        <div class="grid-2">
          <div class="field-wrap">
            <label class="label" for="cardio-type-select">Type</label>
            <select id="cardio-type-select" class="select select--editor">
              ${Object.values(CARDIO_TYPES)
                .map(
                  (item) => `
                    <option value="${item.id}" ${item.id === state.cardioDraft.type ? "selected" : ""}>
                      ${item.title}
                    </option>
                  `
                )
                .join("")}
            </select>
          </div>
          <div class="field-wrap">
            <label class="label" for="cardio-date-input">Date</label>
            <input id="cardio-date-input" class="input input--editor" type="date" value="${state.cardioDraft.date}" />
          </div>
        </div>

        <div class="grid-2">
          <div class="field-wrap">
            <label class="label" for="cardio-duration-input">Duree (min)</label>
            <input id="cardio-duration-input" class="input input--editor" type="number" min="1" value="${state.cardioDraft.duration}" placeholder="30" />
          </div>
          <div class="field-wrap">
            <label class="label" for="cardio-speed-input">Vitesse</label>
            <input id="cardio-speed-input" class="input input--editor" type="number" min="0" step="0.1" value="${state.cardioDraft.speed}" placeholder="4.8" />
          </div>
        </div>

        <div class="grid-2">
          <div class="field-wrap">
            <label class="label" for="cardio-incline-input">Inclinaison %</label>
            <input id="cardio-incline-input" class="input input--editor" type="number" min="0" step="0.5" value="${state.cardioDraft.incline}" placeholder="6" />
          </div>
          <div class="field-wrap">
            <label class="label" for="cardio-note-input">Note rapide</label>
            <textarea id="cardio-note-input" class="textarea textarea--editor" rows="3" placeholder="Ex: facile, souffle OK, genou nickel">${state.cardioDraft.note}</textarea>
          </div>
        </div>

        <div class="sheet-card__actions">
          <button class="button button--ghost" data-action="clear-cardio-draft">Vider</button>
          <button class="button button--primary" data-action="save-cardio-session">Enregistrer le cardio</button>
        </div>
      </article>

      ${
        recent.length
          ? `
            <article class="surface surface-pad stack-md settings-group">
              <div class="dashboard-section-head">
                <div>
                  <div class="label">Recent</div>
                  <h3 class="section-title dashboard-section-head__title">Dernières séances cardio</h3>
                </div>
                <div class="label">${recent.length} recente${recent.length > 1 ? "s" : ""}</div>
              </div>

              <div class="pending-list">
                ${recent
                  .map((entry) => {
                    const meta = getCardioEntryMeta(entry);
                    return `
                      <div class="pending-item">
                        <div>
                          <div class="pending-item__title">${getCardioTypeMeta(entry.type).title}</div>
                          <div class="pending-item__meta">${formatDate(entry.date)}${meta ? ` · ${meta}` : ""}${entry.note ? ` · ${shortenLabel(entry.note, 34)}` : ""}</div>
                        </div>
                        <div class="pending-item__score">${entry.duration} min</div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </article>
          `
          : ""
      }
    </section>
  `;
}

function renderBodyMetricsSection() {
  const coach = getPhysiqueCoachSnapshot();
  const goalMeta = coach.goalMeta;
  const latest = coach.latest;
  const previous = coach.previous;
  const recent = getSortedBodyMetrics().slice(0, 3);
  const nutrition = getBodyNutritionSnapshot();
  const bodyChart = getBodyProgressChartData(state.bodyChartField);
  const bodyChartFieldOptions = getBodyChartFieldOptions();
  const activeBodySection = sanitizeBodySectionFilter(state.bodySectionFilter);
  const showEntrySection = shouldRenderBodySection("entry", activeBodySection);
  const showChartSection = shouldRenderBodySection("chart", activeBodySection);
  const showOverviewSection = shouldRenderBodySection("overview", activeBodySection);
  const showTargetsSection = shouldRenderBodySection("targets", activeBodySection);
  const showNutritionSection = shouldRenderBodySection("nutrition", activeBodySection);
  const showRecentSection = shouldRenderBodySection("recent", activeBodySection);

  return `
    <section class="stack-md">
      <article class="surface surface-pad stack-sm" data-accent-day="Upper">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Acces rapide</div>
            <h3 class="section-title dashboard-section-head__title">Pilotage mensurations</h3>
          </div>
          <div class="label">${BODY_SECTION_FILTERS.find((item) => item.key === activeBodySection)?.label || "Ajouter"}</div>
        </div>

        <div class="history-filter-row">
          ${BODY_SECTION_FILTERS
            .map(
              (section) => `
                <button
                  class="history-filter-chip ${activeBodySection === section.key ? "is-active" : ""}"
                  data-action="set-body-section-filter"
                  data-body-section="${section.key}"
                  aria-pressed="${activeBodySection === section.key ? "true" : "false"}"
                >
                  ${section.label}
                </button>
              `
            )
            .join("")}
        </div>
      </article>

      ${
        showOverviewSection
          ? `
      <article class="surface surface-pad coach-shell coach-shell--${coach.tone}" data-accent-day="Upper">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Coach forme</div>
            <h3 class="section-title dashboard-section-head__title">${goalMeta.label}: ${coach.headline}</h3>
          </div>
          <div class="coach-score coach-score--${coach.tone}">
            <span>${goalMeta.shortLabel}</span>
            <strong>${coach.toneLabel}</strong>
          </div>
        </div>

        <div class="coach-grid coach-grid--triple">
          <div class="coach-card">
            <div class="label">Poids</div>
            <div class="coach-card__value">${formatBodyTrendDelta(coach.weightTrend, " kg", formatOptionalMetric(latest?.weight, " kg"))}</div>
            <div class="coach-card__meta">${coach.weightTrend ? `Sur ${coach.weightTrend.daySpan}j · ${formatBodyTrendRate(coach.weightTrend, " kg")}` : "Ajoute au moins 2 mesures pour lire une tendance."}</div>
          </div>
          <div class="coach-card">
            <div class="label">Tour taille</div>
            <div class="coach-card__value">${formatBodyTrendDelta(coach.waistTrend, " cm", formatOptionalMetric(latest?.waist, " cm"))}</div>
            <div class="coach-card__meta">${coach.waistTrend ? `Sur ${coach.waistTrend.daySpan}j · ${formatOptionalMetric(latest?.waist, " cm")}` : "Le tour de taille reste la mesure la plus utile avec le poids."}</div>
          </div>
          <div class="coach-card">
            <div class="label">Cadence</div>
            <div class="coach-card__value">${coach.recentMeasuresCount}/30j</div>
            <div class="coach-card__meta">Cardio ${coach.cardioMinutes}/${coach.cardioTarget} min · Cible ${goalMeta.cardioLabel}</div>
          </div>
        </div>

        <div class="coach-note">${coach.note}</div>

        <div class="coach-tags">
          <span class="coach-tag">Priorite ${goalMeta.priorityLabel}</span>
          <span class="coach-tag">Repere ${goalMeta.rateTarget}</span>
          <span class="coach-tag">Mesure ${goalMeta.cadenceLabel}</span>
          <span class="coach-tag">Cardio ${goalMeta.cardioLabel}</span>
        </div>
      </article>
          `
          : ""
      }

      ${
        showEntrySection
          ? `
      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Saisie</div>
            <h3 class="section-title dashboard-section-head__title">Nouvelle mesure</h3>
          </div>
          <div class="label">Corps</div>
        </div>

        <div class="grid-2">
          <div class="field-wrap">
            <label class="label" for="body-date-input">Date</label>
            <input id="body-date-input" class="input input--editor" type="date" value="${state.bodyDraft.date}" />
          </div>
          <div class="field-wrap">
            <label class="label" for="body-weight-input">Poids</label>
            <input id="body-weight-input" class="input input--editor" type="number" min="0" step="0.1" value="${state.bodyDraft.weight}" placeholder="78.4" />
          </div>
        </div>

        <div class="grid-2">
          <div class="field-wrap">
            <label class="label" for="body-waist-input">Tour de taille (cm)</label>
            <input id="body-waist-input" class="input input--editor" type="number" min="0" step="0.1" value="${state.bodyDraft.waist}" placeholder="84" />
          </div>
          <div class="field-wrap">
            <label class="label" for="body-arms-input">Bras (cm)</label>
            <input id="body-arms-input" class="input input--editor" type="number" min="0" step="0.1" value="${state.bodyDraft.arms}" placeholder="38" />
          </div>
        </div>

        <div class="grid-2">
          <div class="field-wrap">
            <label class="label" for="body-thighs-input">Cuisses (cm)</label>
            <input id="body-thighs-input" class="input input--editor" type="number" min="0" step="0.1" value="${state.bodyDraft.thighs}" placeholder="58" />
          </div>
          <div class="field-wrap">
            <label class="label">Conseil</label>
            <div class="install-hint">${goalMeta.entryHint} Tu peux ne rentrer qu'une seule mesure: le plus important reste la regularite.</div>
          </div>
        </div>

        <div class="sheet-card__actions">
          <button class="button button--ghost" data-action="clear-body-draft">Vider</button>
          <button class="button button--primary" data-action="save-body-metric">Enregistrer la mesure</button>
        </div>
      </article>
          `
          : ""
      }

      ${
        showChartSection
          ? `
      <article class="surface surface-pad stack-md settings-group chart-shell" data-accent-day="Upper">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Courbe mensurations</div>
            <h3 class="section-title dashboard-section-head__title">Évolution visuelle</h3>
          </div>
          <div class="chart-shell__metric">${bodyChart.ready ? `${bodyChart.entryCount} mesure${bodyChart.entryCount > 1 ? "s" : ""}` : "En attente"}</div>
        </div>

        <div class="history-filter-row history-filter-row--compact">
          ${bodyChartFieldOptions
            .map(
              (item) => `
                <button
                  class="history-filter-chip ${state.bodyChartField === item.id ? "is-active" : ""}"
                  data-action="set-body-chart-field"
                  data-body-chart-field="${item.id}"
                  aria-pressed="${state.bodyChartField === item.id ? "true" : "false"}"
                >
                  ${item.shortLabel}
                </button>
              `
            )
            .join("")}
        </div>

        ${
          bodyChart.ready
            ? `
              <div class="body-progress-hero">
                <div>
                  <div class="label">${bodyChart.meta.label}</div>
                  <div class="body-progress-hero__value">${bodyChart.latestValueLabel}</div>
                  <div class="body-progress-hero__meta">Derniere mesure le ${formatDate(bodyChart.latestDate)} · Fenetre ${formatDate(bodyChart.firstDate)} -> ${formatDate(bodyChart.latestDate)}</div>
                </div>
                <div class="body-progress-badge body-progress-badge--${bodyChart.trend}">
                  ${bodyChart.deltaLabel}
                </div>
              </div>

              <div class="body-progress-chart">
                <svg class="body-progress-chart__svg" viewBox="0 0 ${bodyChart.width} ${bodyChart.height}" preserveAspectRatio="none" aria-label="Courbe de progression ${bodyChart.meta.label}">
                  <defs>
                    <linearGradient id="body-progress-fill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stop-color="rgba(22, 196, 127, 0.34)"></stop>
                      <stop offset="100%" stop-color="rgba(22, 196, 127, 0)"></stop>
                    </linearGradient>
                  </defs>
                  <line class="body-progress-chart__guide" x1="16" y1="34" x2="304" y2="34"></line>
                  <line class="body-progress-chart__guide" x1="16" y1="74" x2="304" y2="74"></line>
                  <line class="body-progress-chart__guide" x1="16" y1="${bodyChart.floorY}" x2="304" y2="${bodyChart.floorY}"></line>
                  <path class="body-progress-chart__area" d="${bodyChart.areaPath}"></path>
                  <path class="body-progress-chart__line" d="${bodyChart.linePath}"></path>
                  ${bodyChart.points
                    .map(
                      (point, index) => `
                        <circle
                          class="body-progress-chart__dot ${index === bodyChart.points.length - 1 ? "is-latest" : ""}"
                          cx="${point.x}"
                          cy="${point.y}"
                          r="${index === bodyChart.points.length - 1 ? 4.5 : 3.5}"
                        ></circle>
                      `
                    )
                    .join("")}
                </svg>
              </div>

              <div class="body-progress-chart__foot">
                <span>${formatDate(bodyChart.firstDate)}</span>
                <span>${bodyChart.rangeLabel}</span>
                <span>${formatDate(bodyChart.latestDate)}</span>
              </div>
            `
            : `
              <div class="chart-empty">
                <div>
                  <strong>Pas encore assez de donnees</strong>
                  <span>${bodyChart.entryCount === 1 ? `Encore une mesure de ${bodyChart.meta.shortLabel.toLowerCase()} et la courbe apparaitra.` : bodyChart.meta.empty}</span>
                </div>
              </div>
            `
        }
      </article>
          `
          : ""
      }

      ${
        showOverviewSection
          ? `
      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Mensurations</div>
            <h3 class="section-title dashboard-section-head__title">Vue d'ensemble</h3>
          </div>
          <div class="label">${state.bodyMetrics.length} entree${state.bodyMetrics.length > 1 ? "s" : ""}</div>
        </div>

        <div class="coach-pulse-grid">
          <div class="coach-pulse">
            <span class="label">Poids actuel</span>
            <strong>${formatOptionalMetric(latest?.weight, " kg")}</strong>
            <span>${formatMetricDelta(latest?.weight, previous?.weight, " kg")}</span>
          </div>
          <div class="coach-pulse">
            <span class="label">Tour taille</span>
            <strong>${formatOptionalMetric(latest?.waist, " cm")}</strong>
            <span>${formatMetricDelta(latest?.waist, previous?.waist, " cm")}</span>
          </div>
          <div class="coach-pulse">
            <span class="label">Bras</span>
            <strong>${formatOptionalMetric(latest?.arms, " cm")}</strong>
            <span>${formatBodyTrendDelta(coach.armsTrend, " cm")}</span>
          </div>
          <div class="coach-pulse">
            <span class="label">Cuisses</span>
            <strong>${formatOptionalMetric(latest?.thighs, " cm")}</strong>
            <span>${formatBodyTrendDelta(coach.thighsTrend, " cm")}</span>
          </div>
          <div class="coach-pulse">
            <span class="label">Cardio 7j</span>
            <strong>${coach.cardioMinutes} min</strong>
            <span>Cible ${coach.cardioTarget} min</span>
          </div>
          <div class="coach-pulse">
            <span class="label">Mesures 30j</span>
            <strong>${coach.recentMeasuresCount}</strong>
            <span>${goalMeta.cadenceLabel}</span>
          </div>
        </div>

        <div class="confidence-note">
          ${
            latest
              ? `Derniere mesure le ${formatDate(latest.date)} · ${getBodyEntryMeta(latest)}`
              : "Ajoute ton poids, ton tour de taille et quelques mensurations pour lire la vraie progression."
          }
        </div>
      </article>
          `
          : ""
      }

      ${
        showTargetsSection
          ? `
      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Repere</div>
            <h3 class="section-title dashboard-section-head__title">Ce qu'on veut voir</h3>
          </div>
          <div class="label">${goalMeta.label}</div>
        </div>

        <div class="metric-grid">
          <div class="metric">
            <div class="label">Rythme poids</div>
            <div class="metric__value">${goalMeta.rateTarget}</div>
          </div>
          <div class="metric">
            <div class="label">Cardio cible</div>
            <div class="metric__value">${goalMeta.cardioLabel}</div>
          </div>
          <div class="metric">
            <div class="label">Priorite</div>
            <div class="metric__value">${goalMeta.priorityLabel}</div>
          </div>
          <div class="metric">
            <div class="label">Cadence</div>
            <div class="metric__value">${goalMeta.cadenceLabel}</div>
          </div>
        </div>

        <div class="install-hint">${goalMeta.successLabel}</div>
      </article>
          `
          : ""
      }

      ${
        showNutritionSection
          ? `
      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Profil nutrition</div>
            <h3 class="section-title dashboard-section-head__title">Calories et macros</h3>
          </div>
          <div class="label">${nutrition.goalMeta.label}</div>
        </div>

        <div class="grid-2">
          <div class="field-wrap">
            <label class="label" for="body-goal-select">Objectif nutrition</label>
            <select id="body-goal-select" class="select select--editor">
              <option value="auto" ${state.bodyProfile.goal === "auto" ? "selected" : ""}>Auto (objectif actif)</option>
              <option value="weight-loss" ${state.bodyProfile.goal === "weight-loss" ? "selected" : ""}>Perte de poids</option>
              <option value="toning" ${state.bodyProfile.goal === "toning" ? "selected" : ""}>Tonification</option>
              <option value="muscle-gain" ${state.bodyProfile.goal === "muscle-gain" ? "selected" : ""}>Prise de muscle</option>
              <option value="wellbeing" ${state.bodyProfile.goal === "wellbeing" ? "selected" : ""}>Bien-etre + marche</option>
            </select>
          </div>
          <div class="field-wrap">
            <label class="label" for="body-sex-select">Sexe</label>
            <select id="body-sex-select" class="select select--editor">
              <option value="male" ${state.bodyProfile.sex === "male" ? "selected" : ""}>Homme</option>
              <option value="female" ${state.bodyProfile.sex === "female" ? "selected" : ""}>Femme</option>
            </select>
          </div>
        </div>

        <div class="grid-2">
          <div class="field-wrap">
            <label class="label" for="body-age-input">Age</label>
            <input id="body-age-input" class="input input--editor" type="number" min="16" max="90" step="1" value="${state.bodyProfile.age}" placeholder="31" />
          </div>
          <div class="field-wrap">
            <label class="label" for="body-height-input">Taille (cm)</label>
            <input id="body-height-input" class="input input--editor" type="number" min="120" max="240" step="1" value="${state.bodyProfile.height}" placeholder="178" />
          </div>
        </div>

        <div class="field-wrap">
          <label class="label" for="body-activity-select">Activite</label>
          <select id="body-activity-select" class="select select--editor">
            ${Object.values(BODY_ACTIVITY_LEVELS)
              .map(
                (item) => `
                  <option value="${item.id}" ${state.bodyProfile.activity === item.id ? "selected" : ""}>
                    ${item.label}
                  </option>
                `
              )
              .join("")}
          </select>
          <div class="muted">${nutrition.activityMeta.note}</div>
        </div>

        ${
          nutrition.ready
            ? `
              <div class="coach-pulse-grid">
                <div class="coach-pulse">
                  <span class="label">Entretien</span>
                  <strong>${nutrition.maintenanceCalories} kcal</strong>
                  <span>BMR ${nutrition.bmr} kcal</span>
                </div>
                <div class="coach-pulse">
                  <span class="label">Objectif</span>
                  <strong>${nutrition.targetCalories} kcal</strong>
                  <span>${nutrition.goalMeta.label}</span>
                </div>
                <div class="coach-pulse">
                  <span class="label">Proteines</span>
                  <strong>${nutrition.proteinGrams} g</strong>
                  <span>${formatCompactNumber(nutrition.proteinPerKg)} g/kg</span>
                </div>
                <div class="coach-pulse">
                  <span class="label">Glucides</span>
                  <strong>${nutrition.carbsGrams} g</strong>
                  <span>Variable d'ajustement</span>
                </div>
                <div class="coach-pulse">
                  <span class="label">Lipides</span>
                  <strong>${nutrition.fatGrams} g</strong>
                  <span>Base hormonale + satiete</span>
                </div>
                <div class="coach-pulse">
                  <span class="label">Poids calcule</span>
                  <strong>${formatOptionalMetric(nutrition.weight, " kg")}</strong>
                  <span>${nutrition.profile.sex === "female" ? "Formule femme" : "Formule homme"}</span>
                </div>
              </div>
              <div class="install-hint">${nutrition.note} Ajuste ensuite apres 2 a 3 semaines selon le poids, le tour de taille et les perfs.</div>
            `
            : `
              <div class="install-hint">
                Renseigne ${nutrition.missing.join(", ")} pour calculer tes calories et tes macros. Le poids est pris depuis ta derniere mesure si tu l'as deja note.
              </div>
            `
        }
      </article>
          `
          : ""
      }

      ${
        showRecentSection && recent.length
          ? `
            <article class="surface surface-pad stack-md settings-group">
              <div class="dashboard-section-head">
                <div>
                  <div class="label">Recent</div>
                  <h3 class="section-title dashboard-section-head__title">Dernières mesures</h3>
                </div>
                <div class="label">${recent.length} recent${recent.length > 1 ? "es" : "e"}</div>
              </div>

              <div class="pending-list">
                ${recent
                  .map(
                    (entry) => `
                      <div class="pending-item">
                        <div>
                          <div class="pending-item__title">${formatDate(entry.date)}</div>
                          <div class="pending-item__meta">${getBodyEntryMeta(entry)}</div>
                        </div>
                      </div>
                    `
                  )
                  .join("")}
              </div>
            </article>
          `
          : ""
      }
    </section>
  `;
}

function renderSettingsDataSection() {
  const exportMeta = getBackupExportSnapshot();

  return `
    <section class="stack-md">
      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Tes données</div>
            <h3 class="section-title dashboard-section-head__title">Copie de secours</h3>
          </div>
        </div>

        <div class="metric-grid">
          <div class="metric">
            <div class="label">Dernière copie exportée</div>
            <div class="metric__value metric__value--text">${exportMeta.lastExportLabel}</div>
          </div>
          <div class="metric">
            <div class="label">Statut</div>
            <div class="metric__value">${exportMeta.shortLabel}</div>
          </div>
        </div>

        <div class="install-hint">Un fichier regroupe tes séances, ton programme, tes repas, tes objectifs et tes mensurations. Il n’est pas synchronisé automatiquement : enregistre-le dans Fichiers (par exemple iCloud Drive), puis restaure-le sur le nouveau téléphone.</div>

        <div class="backup-actions">
          <button class="button button--primary" data-action="export-backup">
            Exporter une copie
          </button>
          <button class="button button--ghost" data-action="import-backup">
            Choisir un fichier à restaurer
          </button>
        </div>
        <input id="backup-input" class="backup-input" type="file" accept="application/json,.json" />
      </article>

      ${renderStorageConfidenceSection()}

      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Zone sensible</div>
            <h3 class="section-title dashboard-section-head__title">Réinitialisation</h3>
          </div>
          <div class="label">Danger</div>
        </div>
        <div class="muted">
          Cette action efface les donnees locales de l'appareil. Fais un export juste avant si tu veux une vraie copie de secours.
        </div>
        <button class="button button--danger" data-action="clear-data">
          Reinitialiser toutes les donnees
        </button>
      </article>
    </section>
  `;
}

function getSettingsSections() {
  const backupLabel = state.storageMeta.backupAvailable ? "Backup actif" : "Pas de backup";
  const exportMeta = getBackupExportSnapshot();
  const soundLabel = state.restSoundEnabled ? "Son ON" : "Son OFF";
  const vibrationLabel = state.restVibrationEnabled ? "Vibreur ON" : "Vibreur OFF";

  return [
    {
      id: "app",
      label: "Installation iPhone",
      title: "Installation",
      summary: "Icône, écran d’accueil et mode app",
      meta: "Accès rapide depuis Safari avec stockage local",
      stats: ["PWA", "Safari"],
      mark: "APP",
      accentDay: state.day,
      content: renderSettingsInstallSection(),
    },
    {
      id: "alerts",
      label: "Alertes",
      title: "Repos",
      summary: "Son, vibration et test d'alerte",
      meta: `${soundLabel} · ${vibrationLabel}`,
      stats: [soundLabel, vibrationLabel],
      mark: "REST",
      accentDay: state.day,
      content: renderRestSettings(),
    },
    {
      id: "data",
      label: "Sauvegarde et restauration",
      title: exportMeta.label,
      summary: "Exporter une copie ou restaurer depuis Fichiers",
      meta: state.storageMeta.saveError || exportMeta.note,
      stats: [backupLabel, exportMeta.shortLabel],
      mark: "DATA",
      accentDay: state.day,
      content: renderSettingsDataSection(),
    },
  ];
}

function getPlanSections() {
  const cycle = getCycleSnapshot();
  const weeklyPlan = getWeeklyPlanStatus();
  const blocks = getProgramExerciseBlocks(state.programEditorDay);

  return [
    {
      id: "week",
      label: "Planning de la semaine",
      title: `${weeklyPlan.workoutDone}/${weeklyPlan.sessionTarget} muscu · ${weeklyPlan.cardioMinutes}/${weeklyPlan.cardioTarget} min`,
      summary: "Séances, cardio et objectifs de la semaine",
      meta: weeklyPlan.todayFocus,
      stats: [`${weeklyPlan.remainingSessions} reste`, `${weeklyPlan.remainingCardio} min`],
      mark: "WEEK",
      accentDay: getNextTrainingDay(),
      content: renderWeeklyPlanner(),
    },
    {
      id: "cycle",
      label: "Bloc en cours",
      title: `${cycle.goalLabel} · S${cycle.week}/${cycle.length}`,
      summary: "Objectif, progression et récupération",
      meta: `${cycle.current.phase} - ${cycle.current.focus}`,
      stats: [cycle.current.phase, cycle.current.target],
      mark: "CYCLE",
      accentDay: state.day,
      content: renderCycleSettings(),
    },
    {
      id: "planner",
      label: "Changer de programme",
      title: getActiveProgramDisplay(),
      summary: "Choisir un nouveau programme selon ton rythme",
      meta: `${getProgramDays().length} bloc(s) actifs`,
      stats: [`${state.programPlannerDays} jours`, state.programTemplateId ? "Modèle" : "Perso"],
      mark: "SPLIT",
      accentDay: getProgramDays()[0] || state.day,
      content: renderProgramPlanner(),
    },
    {
      id: "editor",
      label: "Modifier une séance",
      title: state.programEditorDay,
      summary: "Ajouter, remplacer ou réorganiser les exercices",
      meta: `${blocks.length} exercice(s) groupé(s)`,
      stats: ["Séries", "Repos"],
      mark: "EDIT",
      accentDay: state.programEditorDay,
      content: renderProgramEditor(),
    },
  ];
}

function getActivePlanSection() {
  return getPlanSections().find((section) => section.id === state.planSection) || null;
}

function openPlanSection(sectionId) {
  state.planSection = sectionId;
  saveState();
  renderApp();
}

function closePlanSection() {
  state.planSection = "";
  saveState();
  renderApp();
}

function formatProgramRhythm(count) {
  return `${count} séance${count === 1 ? "" : "s"} par semaine`;
}

function renderPlanSectionIcon(sectionId) {
  const paths = {
    week: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h3m4 0h3m-10 3h3"/>',
    cycle: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2M4 5l2 2m12 0 2-2"/>',
    editor: '<path d="M4 17.5V20h2.5L19 7.5 16.5 5 4 17.5Zm10.5-10.5 2.5 2.5M4 7h6"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[sectionId] || paths.week}</svg>`;
}

function renderPlanHub() {
  const sections = getPlanSections().filter((section) => section.id !== "planner");
  const days = getProgramDays();
  const programName = sanitizePlainText(state.programTemplateTitle, inferProgramTemplateMeta(state.program).title);

  return `
    <section class="stack-md settings-shell">
      <article class="surface surface-pad stack-md settings-group plan-current-program">
        <div>
          <div class="label">Programme en cours</div>
          <h2 class="section-title dashboard-section-head__title">${escapeFocusText(programName)}</h2>
          <p class="muted">${formatProgramRhythm(days.length)}</p>
          <ol class="plan-current-program__days" aria-label="Ordre de tes séances">
            ${days.map((day) => `<li>${escapeFocusText(day)}</li>`).join("")}
          </ol>
        </div>
        <button type="button" class="button button--primary" data-action="open-plan-section" data-plan-section="planner">Changer de programme</button>
      </article>

      <div class="settings-hub">
        ${sections
          .map(
            (section) => `
              <button type="button" class="settings-panel-card plan-panel-card" data-card-scope="plan" data-action="open-plan-section" data-plan-section="${section.id}">
                <span class="plan-panel-card__icon">${renderPlanSectionIcon(section.id)}</span>
                <div class="plan-panel-card__content">
                  <div class="settings-panel-card__eyebrow">${({week: "Organisation", cycle: "Progression", editor: "Programme"})[section.id]}</div>
                  <div class="settings-panel-card__title">${section.label}</div>
                  <div class="settings-panel-card__desc">${section.summary}</div>
                </div>
                <span class="settings-panel-card__arrow" aria-hidden="true">›</span>
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderPlanDetail() {
  const sections = getPlanSections();
  const section = getActivePlanSection();
  if (!section) {
    return renderPlanHub();
  }

  if (["planner", "editor"].includes(section.id)) return `
    <section class="stack-md settings-shell">
      <div class="plan-path">
        <button class="button button--ghost button--compact" data-screen="dashboard">‹ Accueil</button>
        <button class="button button--ghost button--compact" data-action="close-plan-section">Tout le plan</button>
      </div>
      ${section.content}
    </section>
  `;

  return `
    <section class="stack-md settings-shell">
      <article class="surface surface-pad stack-md settings-group settings-detail-shell" data-accent-day="${section.accentDay}">
        <div class="settings-detail-header">
          <button class="button button--ghost button--compact" data-action="close-plan-section">
            Retour
          </button>
          <span class="pill pill--outline">${section.label}</span>
        </div>
        <div class="stack-sm">
          <div class="label">Plan</div>
          <h2 class="section-title dashboard-section-head__title">${section.label}</h2>
          <div class="muted">${section.title} - ${section.meta}</div>
        </div>
        <div class="history-filter-row history-filter-row--compact">
          ${sections
            .map(
              (item) => `
                <button
                  class="history-filter-chip ${item.id === section.id ? "is-active" : ""}"
                  data-action="open-plan-section"
                  data-plan-section="${item.id}"
                  aria-pressed="${item.id === section.id ? "true" : "false"}"
                >
                  ${item.label}
                </button>
              `
            )
            .join("")}
        </div>
      </article>

      ${section.content}
    </section>
  `;
}

function renderPlan() {
  if (state.planSection) {
    return renderPlanDetail();
  }

  return renderPlanHub();
}

function getActiveSettingsSection() {
  return getSettingsSections().find((section) => section.id === state.settingsSection) || null;
}

function openSettingsSection(sectionId) {
  state.settingsSection = sectionId;
  if (sectionId === "body") {
    state.bodySectionFilter = "entry";
  }
  saveState();
  renderApp();
}

function closeSettingsSection() {
  state.settingsSection = "";
  saveState();
  renderApp();
}

function renderSettingsHub() {
  const sections = getSettingsSections();

  return `
    <section class="stack-md settings-shell">
      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Options</div>
            <h2 class="section-title dashboard-section-head__title">Réglages</h2>
          </div>
          <div class="label">${sections.length} blocs</div>
        </div>
        <div class="muted">
          Chaque bloc s’ouvre seul pour garder un menu plus clair et plus rapide à parcourir.
        </div>
      </article>

      <div class="settings-hub">
        ${sections
          .map(
            (section) => `
              <button class="settings-panel-card" data-action="open-settings-section" data-settings-section="${section.id}" data-accent-day="${section.accentDay}" data-theme-day="${section.accentDay}" data-settings-mark="${section.mark}">
                <div>
                  <div class="settings-panel-card__eyebrow">Bloc</div>
                  <div class="settings-panel-card__title">${section.label}</div>
                  <div class="settings-panel-card__desc">${section.summary}</div>
                </div>
                <div class="settings-panel-card__arrow">></div>
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderSettingsDetail() {
  const section = getActiveSettingsSection();
  if (!section) {
    return renderSettingsHub();
  }

  return `
    <section class="stack-md settings-shell">
      <article class="surface surface-pad stack-md settings-group settings-detail-shell" data-accent-day="${section.accentDay}">
        <div class="settings-detail-header">
          <button class="button button--ghost button--compact" data-action="close-settings-section">
            Retour
          </button>
          <span class="pill pill--outline">${section.label}</span>
        </div>
        <div class="stack-sm">
          <div class="label">Détail du bloc</div>
          <h2 class="section-title dashboard-section-head__title">${section.label}</h2>
          <div class="muted">${section.title} - ${section.meta}</div>
        </div>
      </article>

      ${section.content}
    </section>
  `;
}

function renderSettings() {
  if (state.settingsSection) {
    return renderSettingsDetail();
  }

  return renderSettingsHub();
}

function renderLegacySettings() {
  return `
    <section class="stack-md settings-shell">
      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Options</div>
            <h2 class="section-title dashboard-section-head__title">Réglages</h2>
          </div>
          <div class="label">PWA</div>
        </div>
        <div class="install-hint">
          Pour l'avoir sur iPhone :
          <br />
          1. Heberge ce dossier en HTTPS.
          <br />
          2. Ouvre l'URL dans Safari.
          <br />
          3. Partager -> Ajouter a l'ecran d'accueil.
        </div>
        <div class="install-hint">
          Les donnees sont stockees localement sur l'appareil via le navigateur.
        </div>
      </article>

      ${renderCycleSettings()}
      ${renderProgramPlanner()}
      ${renderRestSettings()}
      ${renderStorageConfidenceSection()}

      <article class="surface surface-pad stack-md settings-group">
        <div class="dashboard-section-head">
          <div>
          <div class="label">Donnees</div>
          <h3 class="section-title dashboard-section-head__title">Sauvegarde et réinitialisation</h3>
          </div>
          <div class="label">JSON</div>
        </div>
        <div class="muted">
          Exporte tes donnees pour les conserver ou les restaurer plus tard.
        </div>
        <div class="backup-actions">
          <button class="button button--ghost" data-action="export-backup">
            Exporter les donnees
          </button>
          <button class="button button--primary" data-action="import-backup">
            Importer un backup
          </button>
        </div>
        <input id="backup-input" class="backup-input" type="file" accept="application/json,.json" />
        <button class="button button--danger" data-action="clear-data">
          Reinitialiser toutes les donnees
        </button>
      </article>

      ${renderProgramEditor()}
    </section>
  `;
}

// Keep existing mensurations in the regular workout backup and show them in Nutrition.
window.EliteBodyMeasurements = {
  list() {
    return getSortedBodyMetrics().map(entry => ({
      day: isoToDateInput(entry.date), weight: entry.weight, waist: entry.waist,
      arms: entry.arms, thighs: entry.thighs,
    }));
  },
  save(day, values) {
    if (sanitizeDateInputValue(day, "") !== day || !day) return false;
    const before = state.bodyMetrics;
    const recent = getSortedBodyMetrics().find(entry => isoToDateInput(entry.date, "") === day);
    const entry = sanitizeBodyMetricEntry({ ...recent, ...values, date: recent?.date || dateInputValueToIso(day) });
    if (!entry) return false;
    state.bodyMetrics = [entry, ...before.filter(item => item !== recent)]
      .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    if (saveState()) return true;
    state.bodyMetrics = before;
    return false;
  },
};

function renderBody() {
  if (state.screen === "nutrition") return window.EliteNutrition?.render() || "<p>Nutrition indisponible.</p>";
  if (state.screen === "dashboard") return renderPremiumDashboard();
  if (state.screen === "history") return renderHistory();
  if (state.screen === "plan") return renderPlan();
  if (state.screen === "settings") return renderSettings();
  return renderWorkout();
}

function bindEvents() {
  const plannerOptions = document.querySelector(".program-planner .planner-options");
  if (plannerOptions) plannerOptions.ontoggle = () => { plannerOptionsOpen = plannerOptions.open; };
  document.querySelectorAll("[data-screen]").forEach((button) => {
    button.onclick = () => {
      primeAudioEngine();
      state.screen = button.dataset.screen;
      saveState();
      renderApp({ resetScroll: true });
    };
  });

  document.querySelectorAll("button[data-day]").forEach((button) => {
    button.onclick = () => {
      primeAudioEngine();
      startWorkoutDay(button.dataset.day);
    };
  });

  document.querySelectorAll(".program-day-tab").forEach((button) => {
    button.onclick = () => setProgramEditorDay(button.dataset.programDay);
  });

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.onclick = () => {
      primeAudioEngine();
      const action = button.dataset.action;

      if (action === "toggle-timer") {
        if (state.timer.seconds <= 0) {
          state.timer.active = false;
          state.timerTotalSeconds = 0;
          state.timerEndsAt = 0;
          clearScheduledRestSound();
        } else if (state.timer.active) {
          state.timer.active = false;
          state.timerEndsAt = 0;
          clearScheduledRestSound();
        } else {
          state.timer.active = true;
          state.timerEndsAt = getTimerEndTimestamp(state.timer.seconds);
          scheduleRestSound(state.timer.seconds);
        }
        saveState();
        renderApp();
      }

      if (action === "toggle-set-effort") {
        state.rpe = state.rpe >= 9.5 ? 8 : 10;
        button.setAttribute("aria-pressed", String(state.rpe >= 9.5));
        saveState();
        syncValidationButton();
      }

      if (action === "open-exercise-swap" || action === "close-exercise-swap") {
        state.exerciseSwapOpen = action === "open-exercise-swap";
        renderApp();
        document.querySelector(`[data-action="${state.exerciseSwapOpen ? "close" : "open"}-exercise-swap"]`)?.focus();
      }

      if (action === "apply-exercise-swap") {
        applyExerciseSwap(Number(button.dataset.swapIndex), button.dataset.swapPermanent === "yes");
      }

      if (action === "toggle-plates") {
        state.showPlates = !state.showPlates;
        saveState();
        renderApp();
        scrollWorkoutViewToTop();
      }


      if (action === "increase-load") {
        updateCurrentLoad("up");
      }

      if (action === "decrease-load") {
        updateCurrentLoad("down");
      }

      if (action === "reset-load") {
        resetCurrentLoad();
      }

      if (action === "validate-set") {
        handleValidation();
      }

      if (action === "increase-reps" || action === "decrease-reps") {
        const reps = parseRepsInput() ?? (parseRepsInput(getActiveExercise()?.minReps) || 1);
        const next = reps + (action === "increase-reps" ? 1 : -1);
        if (Number.isSafeInteger(next)) setRepsInputValue(Math.max(1, next));
      }

      if (action === "pick-reps") {
        setRepsInputValue(button.dataset.repsValue);
      }

      if (action === "edit-last-set") {
        reopenLastPendingSet(true);
      }

      if (action === "undo-last-set") {
        reopenLastPendingSet(false);
      }

      if (action === "undo-validated-set") {
        undoValidatedSet();
      }

      if (action === "finalize-workout") {
        finalizeWorkout();
      }

      if (action === "restart-workout") {
        startWorkoutDay(state.day, { restart: true });
      }

      if (action === "resume-workout") {
        state.screen = "workout";
        saveState();
        renderApp();
      }

      if (action === "apply-equipment-load") {
        const input = document.getElementById("equipment-load");
        if (input && input.value !== "" && input.checkValidity()) applyEquipmentLoad(input.value);
      }

      if (action === "leave-workout-screen") {
        state.screen = "dashboard";
        saveState();
        renderApp();
      }

      if (action === "focus-dashboard-chart") {
        state.selectedChartKey = button.dataset.chartKey || state.selectedChartKey;
        state.screen = "history";
        openHistoryDetail(button.dataset.historyDay || "");
      }

      if (action === "discard-workout") {
        discardWorkoutProgress();
      }

      if (action === "clear-data") {
        clearAllData();
      }

      if (action === "export-backup") {
        exportBackup();
      }

      if (action === "import-backup") {
        document.getElementById("backup-input")?.click();
      }

      if (action === "open-backup-settings") {
        state.screen = "settings";
        state.settingsSection = "data";
        saveState();
        renderApp();
      }

      if (action === "close-backup-preview") closeBackupPreview();
      if (action === "restore-backup") restoreBackupPreview();

      if (action === "cycle-prev-week") {
        changeCycleWeek(-1);
      }

      if (action === "cycle-next-week") {
        changeCycleWeek(1);
      }

      if (action === "cycle-reset") {
        resetCycleBlock();
      }

      if (action === "set-program-planner-days") {
        setProgramPlannerDays(button.dataset.programDays);
      }

      if (action === "set-program-planner-goal") {
        setProgramPlannerGoal(button.dataset.programGoal);
      }

      if (action === "set-program-planner-constraint") {
        setProgramPlannerConstraint(button.dataset.programConstraint);
      }

      if (action === "apply-program-template") {
        applyProgramTemplate(button.dataset.templateId);
      }

      if (action === "open-program-template-preview") {
        openProgramTemplatePreview(button.dataset.templateId);
      }

      if (action === "close-program-template-preview") {
        closeProgramTemplatePreview();
      }

      if (action === "toggle-rest-sound") {
        toggleRestPreference("restSoundEnabled");
      }

      if (action === "toggle-rest-vibration") {
        toggleRestPreference("restVibrationEnabled");
      }

      if (action === "test-rest-alert") {
        testRestAlert();
      }

      if (action === "save-cardio-session") {
        saveCardioSession();
      }

      if (action === "clear-cardio-draft") {
        clearCardioDraft();
      }

      if (action === "save-body-metric") {
        saveBodyMetric();
      }

      if (action === "clear-body-draft") {
        clearBodyDraft();
      }

      if (action === "open-settings-section") {
        openSettingsSection(button.dataset.settingsSection || "");
      }

      if (action === "open-history-section") {
        openHistorySection(button.dataset.historySection || "all", {
          bodySection: button.dataset.bodySection || "entry",
        });
      }

      if (action === "open-body-settings") {
        openHistorySection("body", { bodySection: "entry" });
      }

      if (action === "set-history-overview-filter") {
        setHistoryOverviewFilter(button.dataset.historyFilter || "all");
      }

      if (action === "set-history-section-filter") {
        setHistorySectionFilter(button.dataset.historySection || "all");
      }

      if (action === "set-history-detail-section-filter") {
        setHistoryDetailSectionFilter(button.dataset.historyDetailSection || "all");
      }

      if (action === "set-body-section-filter") {
        setBodySectionFilter(button.dataset.bodySection || "entry");
      }

      if (action === "set-workout-section-filter") {
        setWorkoutSectionFilter(button.dataset.workoutSection || "all");
      }

      if (action === "set-program-editor-section-filter") {
        setProgramEditorSectionFilter(button.dataset.programEditorSection || "all");
      }

      if (action === "set-program-preview-day") {
        setProgramTemplatePreviewDay(button.dataset.previewDay || "");
      }

      if (action === "set-body-chart-field") {
        setBodyChartField(button.dataset.bodyChartField || "weight");
      }

      if (action === "close-settings-section") {
        closeSettingsSection();
      }

      if (action === "choose-program" || action === "edit-workout-day") {
        if (button.dataset.firstRun === "true") {
          state.onboardingCompleted = true;
          state.onboardingStep = 0;
        }
        if (action === "edit-workout-day") {
          state.programEditorDay = button.dataset.programDay;
          state.programEditorSectionFilter = "all";
          state.programEditorReorderMode = false;
        }
        state.screen = "plan";
        openPlanSection(action === "choose-program" ? "planner" : "editor");
      }

      if (action === "open-plan-section") {
        openPlanSection(button.dataset.planSection || "");
      }

      if (action === "close-plan-section") {
        closePlanSection();
      }

      if (action === "dismiss-rest-alert") {
        dismissRestAlert();
      }

      if (action === "extend-rest-30") {
        extendRest(30);
      }

      if (action === "replace-program-block") {
        const day = button.dataset.programDay;
        const start = Number(button.dataset.programBlockStart);
        if (getProgramExerciseBlock(day, start)) openProgramEntryEditor(day, -1, start);
      }

      if (action === "add-program-entry") {
        addProgramEntry(button.dataset.programDay || state.programEditorDay);
      }

      if (action === "toggle-program-reorder-mode") {
        toggleProgramEditorReorderMode();
      }

      if (action === "move-program-block") {
        moveProgramBlock(
          button.dataset.programDay || state.programEditorDay,
          Number(button.dataset.programBlockStart),
          Number(button.dataset.moveDirection)
        );
      }

      if (action === "remove-program-entry") {
        removeProgramEntry(
          button.dataset.programDay || state.programEditorDay,
          Number(button.dataset.programIndex)
        );
      }

      if (action === "remove-program-block") {
        removeProgramBlock(
          button.dataset.programDay || state.programEditorDay,
          Number(button.dataset.programBlockStart)
        );
      }

      if (action === "open-program-entry-editor") {
        openProgramEntryEditor(
          button.dataset.programDay || state.programEditorDay,
          Number(button.dataset.programIndex)
        );
      }

      if (action === "close-program-entry-editor") {
        closeProgramEntryEditor();
      }

      if (action === "save-program-entry") {
        saveProgramEntryEditor();
      }

      if (action === "select-program-preset-group") {
        setProgramEntryPresetGroup(button.dataset.presetGroup || "");
      }

      if (action === "apply-program-preset") {
        applyProgramEntryPreset(
          button.dataset.presetGroup || "",
          button.dataset.presetId || ""
        );
      }

      if (action === "toggle-program-entry-advanced") {
        toggleProgramEntryAdvanced();
      }

      if (action === "duplicate-program-entry") {
        duplicateProgramEntry(
          button.dataset.programDay || state.programEditorDay,
          Number(button.dataset.programIndex)
        );
      }

      if (action === "bump-program-entry-rest") {
        bumpProgramEntryRest(
          button.dataset.programDay || state.programEditorDay,
          Number(button.dataset.programIndex),
          Number(button.dataset.restDelta || 0)
        );
      }

      if (action === "bump-program-block-rest") {
        bumpProgramBlockRest(
          button.dataset.programDay || state.programEditorDay,
          Number(button.dataset.programBlockStart),
          Number(button.dataset.restDelta || 0)
        );
      }

      if (action === "reset-program") {
        resetProgram();
      }

      if (action === "dismiss-install") {
        dismissInstallHint();
      }

      if (action === "open-history-editor") {
        openHistoryEditor(Number(button.dataset.historyIndex));
      }

      if (action === "open-history-detail") {
        openHistoryDetail(button.dataset.historyKey || "");
      }

      if (action === "close-history-detail") {
        closeHistoryDetail();
      }

      if (action === "close-history-editor") {
        closeHistoryEditor();
      }

      if (action === "save-history-entry") {
        saveHistoryEditor();
      }

      if (action === "delete-history-entry") {
        deleteHistoryEntry();
      }

      if (action === "dismiss-update-banner") {
        pwaUpdateDismissed = true;
        renderApp();
      }

      if (action === "refresh-app") {
        pwaUpdateDismissed = false;
        if (pwaRegistration?.waiting) {
          pwaReloadOnControllerChange = true;
          pwaRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
        } else {
          window.location.reload();
        }
      }

      if (action === "onboarding-next") {
        state.onboardingStep = Math.min(state.onboardingStep + 1, getOnboardingSlides().length - 1);
        saveState();
        renderApp();
      }

      if (action === "onboarding-prev") {
        state.onboardingStep = Math.max(state.onboardingStep - 1, 0);
        saveState();
        renderApp();
      }

      if (action === "onboarding-skip" || action === "onboarding-finish") {
        completeOnboarding();
      }
    };
  });

  document.querySelectorAll("[data-program-input]").forEach((input) => {
    input.onchange = (event) => {
      updateProgramEntry(
        event.target.dataset.programDay,
        Number(event.target.dataset.programIndex),
        event.target.dataset.programField,
        event.target.value
      );
    };
  });

  document.querySelectorAll("[data-program-group-count]").forEach((input) => {
    input.onchange = (event) => {
      setProgramSeriesGroupCount(
        event.target.dataset.programDay,
        Number(event.target.dataset.programBlockStart),
        Number(event.target.dataset.programGroupStart),
        event.target.value
      );
    };
  });

  const chartSelect = document.getElementById("chart-select");
  if (chartSelect) {
    chartSelect.onchange = (event) => {
      state.selectedChartKey = event.target.value;
      saveState();
      renderApp();
    };
  }

  const historyDetailChartSelect = document.getElementById("history-detail-chart-select");
  if (historyDetailChartSelect) {
    historyDetailChartSelect.onchange = (event) => {
      state.selectedChartKey = event.target.value;
      saveState();
      renderApp();
    };
  }

  const backupInput = document.getElementById("backup-input");
  if (backupInput) {
    backupInput.onchange = async (event) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      await importBackupFromFile(file);
    };
  }

  const cycleGoalSelect = document.getElementById("cycle-goal-select");
  if (cycleGoalSelect) {
    cycleGoalSelect.onchange = (event) => {
      setCycleGoal(event.target.value);
    };
  }

  const cycleLengthSelect = document.getElementById("cycle-length-select");
  if (cycleLengthSelect) {
    cycleLengthSelect.onchange = (event) => {
      setCycleLength(event.target.value);
    };
  }

  const cardioTypeSelect = document.getElementById("cardio-type-select");
  if (cardioTypeSelect) {
    cardioTypeSelect.onchange = (event) => {
      updateCardioDraft("type", event.target.value);
    };
  }

  const cardioDateInput = document.getElementById("cardio-date-input");
  if (cardioDateInput) {
    cardioDateInput.oninput = (event) => {
      updateCardioDraft("date", event.target.value);
    };
  }

  const cardioDurationInput = document.getElementById("cardio-duration-input");
  if (cardioDurationInput) {
    cardioDurationInput.oninput = (event) => {
      updateCardioDraft("duration", event.target.value);
    };
  }

  const cardioSpeedInput = document.getElementById("cardio-speed-input");
  if (cardioSpeedInput) {
    cardioSpeedInput.oninput = (event) => {
      updateCardioDraft("speed", event.target.value);
    };
  }

  const cardioInclineInput = document.getElementById("cardio-incline-input");
  if (cardioInclineInput) {
    cardioInclineInput.oninput = (event) => {
      updateCardioDraft("incline", event.target.value);
    };
  }

  const cardioNoteInput = document.getElementById("cardio-note-input");
  if (cardioNoteInput) {
    cardioNoteInput.oninput = (event) => {
      updateCardioDraft("note", event.target.value);
    };
  }

  const bodyDateInput = document.getElementById("body-date-input");
  if (bodyDateInput) {
    bodyDateInput.oninput = (event) => {
      updateBodyDraft("date", event.target.value);
    };
  }

  const bodyWeightInput = document.getElementById("body-weight-input");
  if (bodyWeightInput) {
    bodyWeightInput.oninput = (event) => {
      updateBodyDraft("weight", event.target.value);
    };
  }

  const bodyWaistInput = document.getElementById("body-waist-input");
  if (bodyWaistInput) {
    bodyWaistInput.oninput = (event) => {
      updateBodyDraft("waist", event.target.value);
    };
  }

  const bodyArmsInput = document.getElementById("body-arms-input");
  if (bodyArmsInput) {
    bodyArmsInput.oninput = (event) => {
      updateBodyDraft("arms", event.target.value);
    };
  }

  const bodyThighsInput = document.getElementById("body-thighs-input");
  if (bodyThighsInput) {
    bodyThighsInput.oninput = (event) => {
      updateBodyDraft("thighs", event.target.value);
    };
  }

  const bodyGoalSelect = document.getElementById("body-goal-select");
  if (bodyGoalSelect) {
    bodyGoalSelect.onchange = (event) => {
      updateBodyProfile("goal", event.target.value);
      renderApp();
    };
  }

  const bodySexSelect = document.getElementById("body-sex-select");
  if (bodySexSelect) {
    bodySexSelect.onchange = (event) => {
      updateBodyProfile("sex", event.target.value);
      renderApp();
    };
  }

  const bodyAgeInput = document.getElementById("body-age-input");
  if (bodyAgeInput) {
    bodyAgeInput.oninput = (event) => {
      updateBodyProfile("age", event.target.value);
    };
    bodyAgeInput.onchange = () => {
      renderApp();
    };
  }

  const bodyHeightInput = document.getElementById("body-height-input");
  if (bodyHeightInput) {
    bodyHeightInput.oninput = (event) => {
      updateBodyProfile("height", event.target.value);
    };
    bodyHeightInput.onchange = () => {
      renderApp();
    };
  }

  const bodyActivitySelect = document.getElementById("body-activity-select");
  if (bodyActivitySelect) {
    bodyActivitySelect.onchange = (event) => {
      updateBodyProfile("activity", event.target.value);
      renderApp();
    };
  }

  const equipmentProfile = document.getElementById("load-equipment-profile");
  if (equipmentProfile) equipmentProfile.onchange = (event) => updateLoadEquipment("profile", event.target.value);
  const freeBarWeight = document.getElementById("free-bar-weight");
  if (freeBarWeight) freeBarWeight.onchange = (event) => {
    if (event.target.value !== "" && event.target.checkValidity()) updateLoadEquipment("barWeight", Number(event.target.value));
  };
  const ft2Plates = document.getElementById("ft2-plates");
  if (ft2Plates) ft2Plates.onchange = (event) => updateLoadEquipment("ft2Plates", Number(event.target.value));
  const ft2AddOn = document.getElementById("ft2-add-on");
  if (ft2AddOn) ft2AddOn.onchange = (event) => updateLoadEquipment("ft2AddOn", event.target.checked);
  const ft2Load = document.getElementById("ft2-load");
  if (ft2Load) ft2Load.onchange = (event) => {
    if (event.target.value !== "") applyEquipmentLoad(event.target.value);
  };

  const repsInput = document.getElementById("reps-input");
  if (repsInput) {
    repsInput.oninput = (event) => {
      state.repsInput = event.target.value;
      saveState();
      syncValidationButton();
    };
    repsInput.onkeydown = (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        handleValidation();
      }
    };
    repsInput.onblur = () => {
      if (state.screen !== "workout" || state.workoutFinished) return;
      window.setTimeout(scrollWorkoutViewToTop, 80);
    };
  }

  const rpeInput = document.getElementById("rpe-input");
  if (rpeInput) {
    rpeInput.oninput = (event) => {
      state.rpe = Number(event.target.value);
      saveState();
      renderApp();
    };
  }

  const workoutReviewEnergy = document.getElementById("workout-review-energy");
  if (workoutReviewEnergy) {
    workoutReviewEnergy.onchange = (event) => {
      updateWorkoutReviewDraft("energy", event.target.value);
    };
  }

  const workoutReviewPain = document.getElementById("workout-review-pain");
  if (workoutReviewPain) {
    workoutReviewPain.onchange = (event) => {
      updateWorkoutReviewDraft("pain", event.target.value);
    };
  }

  const workoutReviewNote = document.getElementById("workout-review-note");
  if (workoutReviewNote) {
    workoutReviewNote.oninput = (event) => {
      updateWorkoutReviewDraft("note", event.target.value);
    };
  }

  const historyEditorReps = document.getElementById("history-editor-reps");
  if (historyEditorReps) {
    historyEditorReps.oninput = (event) => {
      if (!state.historyEditor) return;
      state.historyEditor.reps = event.target.value;
    };
  }

  const historyEditorLoad = document.getElementById("history-editor-load");
  if (historyEditorLoad) {
    historyEditorLoad.oninput = (event) => {
      if (!state.historyEditor) return;
      state.historyEditor.load = event.target.value;
    };
  }

  const historyEditorLabel = document.getElementById("history-editor-label");
  if (historyEditorLabel) {
    historyEditorLabel.oninput = (event) => {
      if (!state.historyEditor) return;
      state.historyEditor.loadLabel = event.target.value;
    };
  }

  const programEditorExercise = document.getElementById("program-editor-exercise");
  if (programEditorExercise) {
    programEditorExercise.oninput = (event) => {
      updateProgramEntryEditorDraft("exercise", event.target.value);
    };
  }

  const programEditorSeries = document.getElementById("program-editor-series");
  if (programEditorSeries) {
    programEditorSeries.oninput = (event) => {
      updateProgramEntryEditorDraft("series", event.target.value);
    };
  }

  const programEditorKind = document.getElementById("program-editor-kind");
  if (programEditorKind) {
    programEditorKind.onchange = (event) => {
      updateProgramEntryEditorDraft("kind", event.target.value);
    };
  }

  const programEditorMinReps = document.getElementById("program-editor-min-reps");
  if (programEditorMinReps) {
    programEditorMinReps.oninput = (event) => {
      updateProgramEntryEditorDraft("minReps", event.target.value);
    };
  }

  const programEditorMaxReps = document.getElementById("program-editor-max-reps");
  if (programEditorMaxReps) {
    programEditorMaxReps.oninput = (event) => {
      updateProgramEntryEditorDraft("maxReps", event.target.value);
    };
  }

  const programEditorRest = document.getElementById("program-editor-rest");
  if (programEditorRest) {
    programEditorRest.oninput = (event) => {
      updateProgramEntryEditorDraft("rest", event.target.value);
    };
  }

  const programEditorLoad = document.getElementById("program-editor-load");
  if (programEditorLoad) {
    programEditorLoad.oninput = (event) => {
      updateProgramEntryEditorDraft("defaultLoad", event.target.value);
    };
  }

  const programEditorLoadLabel = document.getElementById("program-editor-load-label");
  if (programEditorLoadLabel) {
    programEditorLoadLabel.oninput = (event) => {
      updateProgramEntryEditorDraft("loadLabel", event.target.value);
    };
  }

  document.ondblclick = (event) => {
    if (event.target.closest("button")) {
      event.preventDefault();
    }
  };
}

function tickTimer() {
  if (!state.timer.active || state.timer.seconds <= 0) return;

  if (state.timerEndsAt > 0) {
    const remainingMs = state.timerEndsAt - Date.now();
    if (remainingMs <= 0) {
      state.timer.seconds = 0;
      state.timer.active = false;
      state.timerTotalSeconds = 0;
      state.timerEndsAt = 0;
      triggerRestAlert();
      return;
    }

    state.timer.seconds = Math.ceil(remainingMs / 1000);
    syncTimerButtonUI();
    return;
  }

  state.timer.seconds -= 1;
  if (state.timer.seconds <= 0) {
    state.timer.seconds = 0;
    state.timer.active = false;
    state.timerTotalSeconds = 0;
    state.timerEndsAt = 0;
    triggerRestAlert();
    return;
  }

  syncTimerButtonUI();
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (pwaReloadOnControllerChange) {
      window.location.reload();
    }
  });

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").then((registration) => {
      pwaRegistration = registration;

      const showUpdateReady = () => {
        pwaUpdateReady = true;
        pwaUpdateDismissed = false;
        renderApp();
      };

      if (registration.waiting) {
        showUpdateReady();
      }

      registration.addEventListener("updatefound", () => {
        const installingWorker = registration.installing;
        if (!installingWorker) return;

        installingWorker.addEventListener("statechange", () => {
          if (installingWorker.state === "installed" && navigator.serviceWorker.controller) {
            showUpdateReady();
          }
        });
      });

      registration.update().catch(() => {});
    }).catch(() => {});
  });
}

function formatDashboardMuscles(theme) {
  return theme.subtitle
    .replace(/epaules/gi, (name) => name[0] === "E" ? "Épaules" : "épaules")
    .replace("arriere", "arrière").replace("delts", "deltoïdes").replaceAll(" - ", " · ");
}

const DASHBOARD_MUSCLE_NAMES = {
  chest: "Pecs", back: "Dos", shoulders: "Épaules", rearDelts: "Épaules",
  biceps: "Biceps", triceps: "Triceps", core: "Abdos",
  quads: "Quadriceps", hamstrings: "Ischios", glutes: "Fessiers", calves: "Mollets",
};

function getDashboardSessionMuscles(day) {
  const muscles = new Set();
  for (const entry of state.program[day] || []) {
    if (isActivationEntry(entry)) continue;
    const exercise = entry.exercise.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    if (/\btriceps\b|pushdown/.test(exercise)) muscles.add("triceps");
    else if (/leg curl|leg flexion/.test(exercise)) muscles.add("hamstrings");
    else if (/\bcurl\b/.test(exercise)) muscles.add("biceps");
    else if (/oiseau|face pull|rear delt/.test(exercise)) muscles.add("rearDelts");
    else if (/epaule|deltoide|elevation|overhead press|shoulder press/.test(exercise)) muscles.add("shoulders");
    else if (/rowing|tirage|pullover|traction|(?:^| )row(?: |$)|pulldown/.test(exercise)) muscles.add("back");
    else if (/couche|incline|ecarte|poitrine|chest press|pec deck|push.?up|pompes/.test(exercise)) muscles.add("chest");
    else if (/hip thrust|abduction|glute bridge/.test(exercise)) muscles.add("glutes");
    else if (/deadlift|souleve de terre/.test(exercise)) { muscles.add("hamstrings"); muscles.add("glutes"); }
    else if (/squat|fente|step.?up|lunge/.test(exercise)) { muscles.add("quads"); muscles.add("glutes"); }
    else if (/leg extension|leg press|presse a cuisse/.test(exercise)) muscles.add("quads");
    else if (/mollet|calf|calves/.test(exercise)) muscles.add("calves");
    else if (/abdo|crunch|gainage|planche|plank/.test(exercise)) muscles.add("core");
  }
  return muscles;
}

// Positions in the transparent 4 × 3 atlas derived from the Focus illustrations.
const HOME_SESSION_TILE = Object.freeze({
  chest: 0, back: 1, shoulders: 2, rearDelts: 3, biceps: 4,
  triceps: 5, quads: 6, hamstrings: 7, glutes: 8, calves: 9,
});

const HOME_SESSION_CATEGORY = {
  Push: "Séance de poussée",
  Pull: "Séance de tirage",
  Legs: "Bas du corps",
  Upper: "Haut du corps",
};

function getHomeSessionVisual(day, theme) {
  const muscles = [...getDashboardSessionMuscles(day)];
  const featured = muscles.find((muscle) => Object.hasOwn(HOME_SESSION_TILE, muscle)) ?? muscles[0];
  const primary = DASHBOARD_MUSCLE_NAMES[featured];
  const secondary = [...new Set(muscles.map((id) => DASHBOARD_MUSCLE_NAMES[id]))].filter((label) => label !== primary);
  const tile = HOME_SESSION_TILE[featured];
  const art = tile === undefined ? "" : `<span class="session-card__art" aria-hidden="true">
    <span class="session-card__figure" style="--art-x:${(tile % 4) * 100 / 3}%;--art-y:${Math.floor(tile / 4) * 50}%"></span>
  </span>`;
  const targets = primary
    ? `<strong>${primary}</strong>${secondary.length ? ` <span>${secondary.join(" · ")}</span>` : ""}`
    : `<span>${escapeFocusText(formatDashboardMuscles(theme))}</span>`;
  return {art, targets};
}

function renderPremiumDayList() {
  const days = getProgramDays();
  return `
    <section class="day-list">
      ${days.map((day, index) => {
        const summary = getDaySummary(day);
        const theme = getDayTheme(day);
        const {art, targets} = getHomeSessionVisual(day, theme);
        const name = escapeFocusText(day);
        const category = /full|corps entier/i.test(day) ? "Corps entier" : HOME_SESSION_CATEGORY[theme.accentDay];
        const descriptionId = `home-muscles-${index}`;
        return `
          <div class="workout-day-choice">
            <button type="button" class="day-button session-card${art ? " session-card--illustrated" : ""}" data-day="${name}"
              data-theme-day="${theme.accentDay}" aria-label="Démarrer ${name}" aria-describedby="${descriptionId}">
              <span class="session-card__copy">
                <span class="session-card__category">${category}</span>
                <span class="day-button__title">${name}</span>
                <span class="session-card__targets" id="${descriptionId}">${targets}</span>
                <span class="session-card__stats">${summary.exerciseCount} exercices · ${summary.setCount} séries</span>
              </span>
              ${art}
              <span class="session-card__chevron" aria-hidden="true"></span>
            </button>
            <button type="button" class="button button--ghost button--compact" data-action="edit-workout-day"
              data-program-day="${name}" aria-label="Modifier la séance ${name}">Modifier</button>
          </div>`;
      }).join("")}
    </section>`;
}

function renderResumeCard() {
  const resume = getSmartResumeData();
  if (!resume) return "";
  const theme = getDayTheme(resume.day);

  return `
    <article class="surface surface-pad smart-resume" data-accent-day="${theme.accentDay}">
      <div class="row row-start">
        <div class="stack-sm smart-resume__copy">
          <div class="label">Reprise intelligente</div>
          <h2 class="section-title smart-resume__title">${resume.title}</h2>
          <div class="smart-resume__cue">${theme.cue}</div>
          <div class="muted">${resume.subtitle}</div>
          <div class="smart-resume__meta">
            <span class="smart-resume__chip">${resume.day}</span>
            <span class="smart-resume__chip">${resume.meta}</span>
          </div>
        </div>
        <span class="pill">${resume.mode === "active" ? "Maintenant" : theme.badge}</span>
      </div>

      <div class="progress-wrap">
        <div class="row">
          <div class="label">${resume.mode === "active" ? "Progression" : "Preparation"}</div>
          <div class="label">${resume.progress}%</div>
        </div>
        <div class="progress">
          <div class="progress__fill" style="width:${resume.progress}%"></div>
        </div>
      </div>

      <div class="smart-resume__actions">
        <button class="button button--primary" ${resume.actionAttrs}>
          ${resume.actionLabel}
        </button>
        <button class="button button--ghost" ${resume.secondaryAttrs}>
          ${resume.secondaryLabel}
        </button>
      </div>
    </article>
  `;
}

function renderWeeklyPlanner() {
  const weeklyPlan = getWeeklyPlanStatus();
  const planner = weeklyPlan.planner;
  const resume = getSmartResumeData();
  const accentDay = resume?.day || getNextTrainingDay();
  const theme = getDayTheme(accentDay);

  return `
    <article class="surface surface-pad planner-shell" data-accent-day="${theme.accentDay}">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Planning</div>
          <h3 class="section-title dashboard-section-head__title">Semaine en cours</h3>
        </div>
        <div class="label">${weeklyPlan.workoutDone}/${weeklyPlan.sessionTarget} séance(s)</div>
      </div>

      <div class="planner-summary">
        <div class="planner-summary__card">
          <div class="label">Muscu</div>
          <div class="planner-summary__value">${weeklyPlan.workoutDone}/${weeklyPlan.sessionTarget}</div>
          <div class="planner-summary__meta">
            ${weeklyPlan.remainingSessions ? `${weeklyPlan.remainingSessions} restante${weeklyPlan.remainingSessions > 1 ? "s" : ""}` : "Objectif valide"}
          </div>
        </div>
        <div class="planner-summary__card">
          <div class="label">Cardio</div>
          <div class="planner-summary__value">${weeklyPlan.cardioMinutes}</div>
          <div class="planner-summary__meta">
            ${weeklyPlan.cardioTarget} min cible
          </div>
        </div>
        <div class="planner-summary__card">
          <div class="label">Focus</div>
          <div class="planner-summary__value planner-summary__value--text">${getNextTrainingDay()}</div>
          <div class="planner-summary__meta">
            ${weeklyPlan.remainingCardio ? `${weeklyPlan.remainingCardio} min cardio restants` : "Cardio dans le rythme"}
          </div>
        </div>
      </div>

      <div class="planner-grid">
        ${planner
          .map(
            (day) => `
              <div class="planner-day ${day.isDone ? "is-done" : ""} ${day.isToday ? "is-today" : ""} ${day.isFuture ? "is-future" : ""}">
                <div class="planner-day__label">${day.label}</div>
                <div class="planner-day__activities">
                  ${
                    day.workoutCount
                      ? `
                        <div class="planner-activity">
                          <span class="planner-activity__icon planner-activity__icon--workout">
                            ${renderPlannerActivityIcon("workout")}
                          </span>
                        </div>
                      `
                      : ""
                  }
                  ${
                    day.cardioMinutes
                      ? `
                        <div class="planner-activity">
                          <span class="planner-activity__icon planner-activity__icon--cardio">
                            ${renderPlannerActivityIcon("cardio")}
                          </span>
                        </div>
                      `
                      : ""
                  }
                </div>
                <div class="planner-day__date">${day.dateLabel}</div>
              </div>
            `
          )
          .join("")}
      </div>

      <div class="planner-note">
        <span class="planner-note__pill">${hasWorkoutInProgress() ? "À finir" : theme.badge}</span>
        <span>${weeklyPlan.todayFocus}</span>
      </div>
    </article>
  `;
}

function renderRecordsSection() {
  const records = getExerciseRecords();
  const { heaviest, bestReps } = getGlobalRecords();

  return `
    <section class="stack-md">
      <article class="surface surface-pad records-shell" data-accent-day="${state.day}">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Records</div>
            <h3 class="section-title dashboard-section-head__title">PR et meilleures perfs</h3>
          </div>
          <div class="label">${records.length} exos</div>
        </div>

        <div class="records-summary">
          <div class="metric metric--record">
            <div class="label">Charge max</div>
            <div class="metric__value">
              ${heaviest ? formatLoad(heaviest.load, heaviest.loadLabel) : "-"}
            </div>
            <div class="records-summary__meta">
              ${heaviest ? `${shortenLabel(heaviest.exercise, 18)} - ${heaviest.reps} reps` : "Pas encore de PR"}
            </div>
          </div>
          <div class="metric metric--record">
            <div class="label">Reps max</div>
            <div class="metric__value">${bestReps ? bestReps.reps : "-"}</div>
            <div class="records-summary__meta">
              ${bestReps ? shortenLabel(bestReps.exercise, 18) : "Pas encore de PR"}
            </div>
          </div>
        </div>

        ${
          records.length
            ? `
                <div class="records-list">
                  ${records
                    .map(
                      (record) => `
                        <article class="record-card">
                          <div class="record-card__top">
                            <div>
                              <div class="record-card__eyebrow">Record local</div>
                              <div class="record-card__title">${record.exercise}</div>
                            </div>
                            <div class="record-card__count">${record.count} serie(s)</div>
                          </div>
                          <div class="record-card__stats">
                            <span class="record-card__stat"><strong>${formatLoad(record.bestLoad, record.bestLoadLabel)}</strong><em>Charge</em></span>
                            <span class="record-card__stat"><strong>${record.bestReps}</strong><em>Reps</em></span>
                          </div>
                          <div class="record-card__meta">Derniere: ${formatDate(record.lastDate)}</div>
                        </article>
                      `
                    )
                    .join("")}
                </div>
              `
            : `<div class="chart-empty">Aucun record disponible pour le moment.</div>`
        }
      </article>
    </section>
  `;
}

function renderCoachSection() {
  const coach = getCoachSnapshot();

  return `
    <article class="surface surface-pad coach-shell coach-shell--${coach.tone}" data-accent-day="${coach.day}">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Coach intelligent</div>
          <h3 class="section-title dashboard-section-head__title">Prochaine ${coach.day}: ${coach.action}</h3>
        </div>
        <div class="coach-score coach-score--${coach.readinessTone}">
          <span>${coach.readiness}</span>
          <strong>${coach.scoreText}</strong>
        </div>
      </div>

      <div class="coach-grid coach-grid--triple">
        <div class="coach-card">
          <div class="label">Charge</div>
          <div class="coach-card__value">${coach.action}</div>
          <div class="coach-card__meta">${coach.focus} - ${coach.signal}</div>
        </div>
        <div class="coach-card">
          <div class="label">Intensite</div>
          <div class="coach-card__value">${coach.intensityCall.value}</div>
          <div class="coach-card__meta">${coach.cycleLabel} - ${coach.streakText}</div>
        </div>
        <div class="coach-card">
          <div class="label">Volume</div>
          <div class="coach-card__value">${coach.volumeCall.value}</div>
          <div class="coach-card__meta">${coach.volumeCall.meta}</div>
        </div>
      </div>

      <div class="coach-note">${coach.note}</div>

      <div class="coach-pulse-grid">
        <div class="coach-pulse">
          <span class="label">Recup</span>
          <strong>${coach.recoveryCall.value}</strong>
          <span>${coach.recoveryCall.meta}</span>
        </div>
        <div class="coach-pulse">
          <span class="label">Deload</span>
          <strong>${coach.deloadCall.value}</strong>
          <span>${coach.deloadCall.meta}</span>
        </div>
        <div class="coach-pulse">
          <span class="label">Bloc</span>
          <strong>${coach.cycleLabel}</strong>
          <span>${coach.focusMeta}</span>
        </div>
      </div>

      <div class="coach-tags">
        <span class="coach-tag">Fatigue ${coach.readiness}</span>
        <span class="coach-tag">Recup ${coach.recoveryLabel}</span>
        <span class="coach-tag">Lecture ${coach.signal}</span>
        <span class="coach-tag">Bloc ${coach.day}</span>
      </div>
    </article>
  `;
}

function renderPremiumDashboard() {
  const sessionCount = getSessionCount();
  const weeklySessions = getWeeklySessionCount();
  const recentSets = getRecentSets();
  const resume = getSmartResumeData();
  const heroDay = resume?.day || state.day;
  const heroSummary = getSessionOverview(state.program[heroDay]);
  const heroTheme = getDayTheme(heroDay);
  const heroVisual = getHomeSessionVisual(heroDay, heroTheme);
  const heroActionLabel = resume?.mode === "active"
    ? (state.workoutFinished ? "Reprendre pour enregistrer" : "Reprendre ma séance")
    : "Démarrer la séance";
  const heroActionAttrs = resume?.mode === "active"
    ? `data-action="resume-workout"`
    : `data-day="${escapeFocusText(heroDay)}"`;
  const heroBadge = resume?.mode === "active" ? "Séance en cours" : "Prochaine séance";
  const active = resume?.mode === "active" && !state.workoutFinished ? getActiveExercise() : null;
  const position = active ? getWorkoutPosition() : null;
  const heroCopy = resume?.mode === "active"
    ? (state.workoutFinished ? "Tes séries sont prêtes à être enregistrées."
      : active && position ? `${escapeFocusText(active.exercise)} · ${position.warmingUp ? "Activation" : "Série"} ${position.series.indexOf("current") + 1}/${position.series.length}`
      : "Reprends là où tu t’es arrêté.")
    : `${heroSummary.exerciseCount} exercices · ${heroSummary.workSets} séries de travail`;
  const activeProgramDisplay = getActiveProgramDisplay();

  return `
    <section class="stack-md">
      <article class="dashboard-hero dashboard-hero--quiet session-hero" data-accent-day="${heroTheme.accentDay}" data-theme-day="${heroTheme.accentDay}">
        <div class="dashboard-hero__content">
          <div class="dashboard-hero__intro${heroVisual.art ? " session-hero__intro--illustrated" : ""}">
            <div class="dashboard-hero__copy">
              <p class="dashboard-hero__eyebrow">${heroBadge}</p>
              <h2 class="dashboard-hero__title">${escapeFocusText(heroDay)}</h2>
              <div class="session-card__targets" aria-label="Muscles travaillés">${heroVisual.targets}</div>
              <p class="dashboard-hero__text">${heroCopy}</p>
              ${resume?.mode !== "active" && heroSummary.duration
                ? `<span class="session-duration">${heroSummary.duration} estimées</span>` : ""}
            </div>
            ${heroVisual.art}
          </div>

          <button class="button button--primary dashboard-hero__start" ${heroActionAttrs}>
            ${heroActionLabel}
          </button>

          <div class="dashboard-hero__foot">
            <p class="dashboard-hero__active-program">Programme actif : <span>${escapeFocusText(activeProgramDisplay)}</span></p>
            <dl class="dashboard-hero__stats" aria-label="Statistiques d’entraînement">
              <div><dt>Séances cette semaine</dt><dd>${weeklySessions}</dd></div>
              <div><dt>Séances au total</dt><dd>${sessionCount}</dd></div>
              <div><dt>Séries sur 7 jours</dt><dd>${recentSets}</dd></div>
            </dl>
          </div>
        </div>
      </article>

      <div class="home-shortcuts" aria-label="Raccourcis">
        <button class="home-shortcut" data-action="choose-program">
          <span>Plan</span><strong>Changer de programme</strong><span aria-hidden="true">›</span>
        </button>
        <button class="home-shortcut" data-action="open-history-section" data-history-section="all">
          <span>Historique</span><strong>Mes progrès</strong><span aria-hidden="true">›</span>
        </button>
      </div>
      ${getInstallHintHtml()}
      ${renderWeeklyPlanner()}
      ${renderDashboardProgressOverview(heroDay)}

      <div class="dashboard-section-head">
        <div>
          <h3 class="section-title dashboard-section-head__title">Toutes tes séances</h3>
        </div>
        <div class="muted">${getProgramDays().length} séances</div>
      </div>

      ${renderPremiumDayList()}

      <article class="surface surface-pad dashboard-backup">
        <div><strong>Sauvegarde et restauration</strong>
          <div class="muted">Dernière copie exportée : ${getBackupExportSnapshot().lastExportLabel}</div></div>
        <button class="button button--ghost button--compact" data-action="open-backup-settings">Gérer mes sauvegardes</button>
      </article>
    </section>
  `;
}

function renderFixedLoadProgress(active, settings) {
  if (!active.fixedLoad) return "";
  const entry = { ...active, ...settings, day: state.day, key: getExerciseKey(),
    loadEquipment: getLoadEquipment(active), fixedProgression: getFixedProgressionSnapshot(active) };
  const result = getFixedProgressionResult(entry, state.pendingSession);
  return `<p class="fixed-load-progress" role="status">Charge fixe : ${result.reached}/${result.total} séries validées</p>`;
}

const EXERCISE_ART = {
  "ecarte poulie": ["push", 0, "Pectoraux"],
  "developpe couche": ["push", 1, "Pectoraux · Triceps · Épaules"],
  "incline halteres": ["incline", null, "Haut des pectoraux · Épaules · Triceps"],
  "developpe incline halteres": ["incline", null, "Haut des pectoraux · Épaules · Triceps"],
  "elevations laterales": ["push", 2, "Épaules"],
  "developpe epaules": ["push", 3, "Épaules · Triceps"],
  "triceps poulie": ["pull", 0, "Triceps"],
  "pullover poulie": ["pull", 1, "Grands dorsaux"],
  "tirage vertical": ["pull", 2, "Grands dorsaux · Biceps"],
  "rowing haltere": ["pull", 3, "Grand dorsal · Milieu du dos"],
  "rowing poulie": ["mix", 0, "Milieu du dos · Biceps"],
  "curl incline": ["mix", 1, "Biceps"],
  "curl poulie": ["mix", 2, "Biceps"],
  "squat halteres": ["legs", 0, "Quadriceps · Fessiers"],
  "hip thrust": ["legs", 2, "Fessiers"],
  "leg curl": ["mix", 3, "Ischio-jambiers"],
  "fentes": ["legs", 1, "Quadriceps · Fessiers"],
  "mollets": ["legs", 3, "Mollets"],
  "oiseau": ["upper", 1, "Arrière des épaules"],
  "curl bras": ["upper", 2, "Biceps"],
  "triceps bras": ["upper", 3, "Triceps"],
  "tirage horizontal": ["mix", 0, "Milieu du dos · Biceps"],
};

function getExerciseArt(active) {
  const name = String(active.exercise || "").trim().toLowerCase().normalize("NFD")
    .replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ");
  const curatedAliases = {
    "developpe couche halteres": "developpe couche",
    "squat smith": "squat halteres",
    "fentes bulgares halteres": "fentes",
    "leg curl ft2": "leg curl",
    "mollets debout smith": "mollets",
    "elevations laterales poulie ft2 (un bras)": "elevations laterales",
    "oiseau halteres sur banc incline": "oiseau",
    "developpe epaules halteres": "developpe epaules",
    "ecarte poulie ft2": "ecarte poulie",
    "elevations laterales halteres": "elevations laterales",
    "rowing un bras haltere": "rowing haltere",
    "tirage vertical ft2": "tirage vertical",
    "tirage horizontal ft2": "tirage horizontal",
    "oiseau halteres": "oiseau",
    "fentes arriere halteres": "fentes",
    "hip thrust haltere": "hip thrust",
    "mollets debout halteres": "mollets",
    "curl incline halteres": "curl incline",
    "curl marteau halteres": "curl bras",
    "extension triceps poulie ft2": "triceps poulie",
  };
  // L’image représente le mouvement, pas le profil utilisé pour calculer la charge.
  const key = /^developpe couche(?: a la)? (?:barre(?: libre| guidee)?|smith|ft2)$/.test(name)
    ? "developpe couche" : Object.hasOwn(curatedAliases, name) ? curatedAliases[name] : name;
  return Object.hasOwn(EXERCISE_ART, key) ? EXERCISE_ART[key] : null;
}

function renderExerciseArt(art) {
  if (!art) return "";
  const [file, tile, muscles] = art;
  const x = tile === null ? 50 : (tile % 2) * 100;
  const y = tile === null ? 50 : Math.floor(tile / 2) * 100;
  return `<span class="target-muscle-thumb" role="img" aria-label="Muscles principaux : ${muscles}"
    style="background-image:url('./assets/exercise-${file}.png');background-position:${x}% ${y}%;background-size:${tile === null ? "cover" : "200% 200%"}"></span>`;
}

function renderWeightView(settings, active, last) {
  const theme = getDayTheme(state.day);
  const equipment = getLoadEquipment(active);
  const ft2Pin = isFt2Equipment(equipment)
    ? getFt2Loads(equipment).find((option) => option.load === settings.load) : null;
  const art = getExerciseArt(active);
  const adjust = isNumericLoad(settings.load);
  const loadLabel = adjust
    ? `<span class="weight-card__number">${settings.load.toLocaleString("fr-FR")}<span class="weight-card__unit"> kg</span></span>`
    : `<span class="weight-card__free">${escapeFocusText(settings.loadLabel || "Charge libre")}</span>`;
  const step = (direction, sign, label) => `<button type="button" class="icon-button focus-load-step"
    data-action="${direction === "up" ? "increase" : "decrease"}-load" aria-label="${label}"
    ${getSteppedLoad(settings.load, direction, active, equipment) === settings.load ? "disabled" : ""}>${sign}</button>`;
  const detail = equipment.profile === "ft2-stack"
    ? (ft2Pin ? formatFt2Pin(ft2Pin) : "Une colonne")
    : (equipment.profile === "dumbbell" ? "Par haltère" : getEquipmentShortLabel(equipment));

  return `
    <div class="weight-card weight-card--focus focus-exercise-panel${art ? " focus-exercise-panel--art" : ""}" data-accent-day="${theme.accentDay}">
      <div class="focus-exercise-top">
        <h2 class="hero-title">${escapeFocusText(active.exercise)}</h2>
        ${getExerciseSwapOptions().length ? '<button type="button" class="focus-toolbar-button focus-swap-button" data-action="open-exercise-swap" aria-label="Remplacer l’exercice">Changer</button>' : ""}
        ${settings.deload ? `<span class="pill pill--amber">Deload suggéré</span>` : ""}
      </div>
      ${art ? `<div class="focus-exercise-figure">${renderExerciseArt(art)}</div>
        <p class="focus-exercise-muscles">${art[2]}</p>` : ""}
      <div class="focus-load-row" role="group" aria-label="Ajuster la charge">
        ${adjust ? step("down", "−", "Baisser la charge") : ""}
        <div class="focus-load-readout">${loadLabel}<small>${escapeFocusText(detail)} · Repos ${active.rest} s</small></div>
        ${adjust ? step("up", "+", "Augmenter la charge") : ""}
      </div>
      ${last ? `<div class="focus-exercise-last">Dernière : ${last.reps} × ${escapeFocusText(formatLoad(last.load, last.loadLabel))}</div>` : ""}
      ${renderFixedLoadProgress(active, settings)}
    </div>
  `;
}

function renderWorkoutReviewPanel() {
  return `
    <article class="surface surface-pad stack-md session-review-shell">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Ressenti</div>
          <h3 class="section-title dashboard-section-head__title">Note ta séance</h3>
        </div>
        <div class="label">Coach</div>
      </div>

      <div class="grid-2">
        <div class="field-wrap">
          <label class="label" for="workout-review-energy">Energie</label>
          <select id="workout-review-energy" class="select select--editor">
            <option value="1" ${state.workoutReviewDraft.energy === "1" ? "selected" : ""}>1 · Vide</option>
            <option value="2" ${state.workoutReviewDraft.energy === "2" ? "selected" : ""}>2 · Bas</option>
            <option value="3" ${state.workoutReviewDraft.energy === "3" ? "selected" : ""}>3 · Correct</option>
            <option value="4" ${state.workoutReviewDraft.energy === "4" ? "selected" : ""}>4 · Bon</option>
            <option value="5" ${state.workoutReviewDraft.energy === "5" ? "selected" : ""}>5 · Gros jus</option>
          </select>
        </div>

        <div class="field-wrap">
          <label class="label" for="workout-review-pain">Douleur / gene</label>
          <select id="workout-review-pain" class="select select--editor">
            <option value="0" ${state.workoutReviewDraft.pain === "0" ? "selected" : ""}>0 · RAS</option>
            <option value="1" ${state.workoutReviewDraft.pain === "1" ? "selected" : ""}>1 · Legere</option>
            <option value="2" ${state.workoutReviewDraft.pain === "2" ? "selected" : ""}>2 · A surveiller</option>
            <option value="3" ${state.workoutReviewDraft.pain === "3" ? "selected" : ""}>3 · Forte</option>
          </select>
        </div>
      </div>

      <div class="field-wrap">
        <label class="label" for="workout-review-note">Note rapide</label>
        <textarea id="workout-review-note" class="textarea textarea--editor" rows="3" placeholder="Ex: super pecs, souffle moyen, genou nickel, fatigue en fin de bloc">${state.workoutReviewDraft.note}</textarea>
      </div>
    </article>
  `;
}

function getWorkoutFinishTone(summary) {
  if (!summary) return "hold";
  if (summary.counts.progress >= summary.counts.hold && summary.counts.progress >= summary.counts.reduce) {
    return "progress";
  }
  return summary.counts.reduce > summary.counts.hold ? "reduce" : "hold";
}

function getRecapEquipmentKey(entry) {
  if (!entry.loadEquipment || !Object.hasOwn(LOAD_EQUIPMENT_PROFILES, entry.loadEquipment.profile)) return null;
  const { profile, barWeight, ft2Plates, ft2AddOn } = sanitizeLoadEquipment(entry.loadEquipment);
  return JSON.stringify([profile, /barbell|smith/.test(profile) ? barWeight : null,
    isFt2Equipment({ profile }) ? ft2Plates : null, isFt2Equipment({ profile }) ? ft2AddOn : null]);
}

function getRecapExerciseName(entry) {
  return String(entry.exercise || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .trim().toLowerCase().replace(/\s+/g, " ");
}

function getWorkoutRecapCues(records = state.pendingSession, history = state.history) {
  const nameKey = (entry) => JSON.stringify([getRecapExerciseName(entry), entry.kind, getRecapEquipmentKey(entry)]);
  const slotKey = (entry) => JSON.stringify([nameKey(entry), entry.series, entry.load]);
  const comparable = (entry) => !isActivationEntry(entry) && isNumericLoad(entry.load) && getRecapEquipmentKey(entry) !== null;
  const sessionTime = Math.min(...records.map((item) => Date.parse(item.date)).filter(Number.isFinite));
  const previous = new Map(), groups = new Map();
  for (const item of history) {
    const time = Date.parse(item.date);
    if (!comparable(item) || !Number.isFinite(time) || time >= sessionTime) continue;
    const slot = slotKey(item);
    const past = previous.get(slot);
    if (!past || time > past.time) previous.set(slot, { time, reps: item.reps });
  }
  for (const item of records) {
    if (isActivationEntry(item)) continue;
    const key = nameKey(item);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }

  return [...groups.values()].flatMap((sets) => {
    const exercise = sets[0].exercise;
    const limit = sets.find((entry) => entry.rpe >= 9.5);
    if (limit) {
      const limitedNames = [...new Set(sets.filter((entry) => entry.rpe >= 9.5).map((entry) => entry.series))].join(" · ");
      return [{ exercise, tone: "hold", rank: 0,
        headline: limit.fixedLoad ? "Garde la même charge" : "Pas de hausse sur cette série",
        text: limit.fixedLoad ? "Au moins une série à la limite. Toutes les séries doivent passer avant de monter."
          : `${limitedNames} : à la limite. Les autres séries restent évaluées séparément.` }];
    }
    const best = sets.reduce((gain, entry) => {
      if (!comparable(entry)) return gain;
      const prev = previous.get(slotKey(entry));
      const delta = Number.isFinite(prev?.reps) ? entry.reps - prev.reps : 0;
      return delta > (gain?.delta || 0) ? { delta, entry } : gain;
    }, null);
    const gainText = best ? `+${best.delta} rép. à ${formatNextAdviceLoad({
      nextLoad: best.entry.load, profile: best.entry.loadEquipment.profile
    })} sur la même série` : "";
    const planned = sets.map((entry) => ({ entry, advice: getLoadAdvice(entry, records) }));
    const reduce = planned.find(({ advice }) => advice.type === "reduce");
    if (reduce) {
      const target = formatNextAdviceLoad(reduce.advice);
      if (target) return [{ exercise, tone: "reduce", rank: 1, headline: `Ajuste à ${target}`,
        text: `${reduce.entry.series} : ${reduce.advice.reason}` }];
    }
    const progress = planned.find(({ entry, advice }) => advice.type === "progress"
      && (!entry.fixedLoad || isCurrentFixedPlan(entry)));
    if (progress) {
      const target = formatNextAdviceLoad(progress.advice);
      if (target) return [{ exercise, tone: "progress", rank: 2, headline: `Passe à ${target}`,
        text: progress.entry.fixedLoad
          ? `${progress.advice.reason}${gainText ? " " + gainText + "." : ""}`
          : `${progress.entry.series} seulement. ${gainText ? gainText + "." : progress.advice.reason}` }];
    }
    return best ? [{ exercise, tone: "result", rank: 3, headline: gainText,
      text: "Compare avec ta dernière série comparable, sans changer de charge." }] : [];
  }).sort((a, b) => a.rank - b.rank).slice(0, 3);
}

function renderWorkoutRecap() {
  const cues = getWorkoutRecapCues();
  return `<section class="finish-coach" aria-labelledby="finish-coach-title">
    <div><p class="label">Bilan de séance</p><h3 id="finish-coach-title" class="section-title">À retenir pour la suite</h3></div>
    ${cues.length ? `<ul class="finish-coach__list">${cues.map((cue) => `<li class="finish-coach__cue finish-coach__cue--${cue.tone}">
      <span class="finish-coach__exercise">${escapeFocusText(cue.exercise)}</span>
      <strong>${escapeFocusText(cue.headline)}</strong>
      <p>${escapeFocusText(cue.text)}</p>
    </li>`).join("")}</ul>` : `<p class="muted">Pas de hausse conseillée ni de gain de répétitions comparable à signaler.</p>`}
  </section>`;
}

function renderFinishAdvice() {
  const groups = new Map();
  const fixed = new Set();
  for (const entry of state.pendingSession) {
    const name = entry.exercise;
    if (entry.fixedLoad) {
      const key = entry.fixedProgression?.groupKey || name;
      if (fixed.has(key)) continue;
      fixed.add(key);
    }
    const advice = getLoadAdvice(entry);
    const target = formatNextAdviceLoad(advice) || "Même charge";
    const choices = groups.get(name) || new Map();
    const key = JSON.stringify([advice.type, target, advice.reason]);
    if (!choices.has(key)) choices.set(key, { ...advice, target, series: [] });
    if (!entry.fixedLoad && entry.series) choices.get(key).series.push(entry.series);
    groups.set(name, choices);
  }

  const renderGroup = (entries) => entries.map(([name, choices]) => `
    <li class="finish-advice__exercise">
      <strong>${escapeFocusText(name)}</strong>
      ${choices.map((choice) => `
        <div class="finish-advice__shift finish-advice__shift--${choice.type}">
          <span>${choice.type === "progress" ? "Monter" : choice.type === "reduce" ? "Baisser" : "Garder"} : <b>${choice.target}</b></span>
          ${choice.series.length ? `<small>${escapeFocusText(choice.series.join(" · "))}</small>` : ""}
          <small>${escapeFocusText(choice.reason)}</small>
        </div>`).join("")}
    </li>`).join("");

  const changes = [];
  const stable = [];
  for (const [name, choices] of groups) {
    const list = [...choices.values()];
    (list.some((item) => item.type !== "hold") ? changes : stable).push([name, list]);
  }

  return `
    <section class="finish-advice" aria-labelledby="finish-advice-title">
      <h3 class="section-title" id="finish-advice-title">Charges pour la prochaine séance</h3>
      ${changes.length ? `<ul class="finish-advice__list">${renderGroup(changes)}</ul>`
        : '<p class="muted">Garde les mêmes charges la prochaine fois.</p>'}
      ${stable.length ? `<details class="finish-advice__stable">
        <summary>Charges à garder (${stable.length} exercice${stable.length > 1 ? "s" : ""})</summary>
        <ul class="finish-advice__list">${renderGroup(stable)}</ul>
      </details>` : ""}
    </section>`;
}


// Compare only against saved, earlier work sets on equivalent equipment.
function getFinishPersonalRecords(records = state.pendingSession, history = state.history) {
  const valid = e => !isActivationEntry(e) && isNumericLoad(e.load) && e.load > 0
    && getRecapEquipmentKey(e) !== null && e.loadEquipment?.profile !== "generic";
  const key = e => JSON.stringify([getRecapExerciseName(e), e.kind, getRecapEquipmentKey(e)]);
  const past = new Map(), current = new Map();
  const started = Math.min(...records.map(e => Date.parse(e.date)).filter(Number.isFinite));
  for (const e of history) {
    if (!valid(e) || !(Date.parse(e.date) < started)) continue;
    const k=key(e); if (!past.has(k)) past.set(k,[]); past.get(k).push(e);
  }
  for (const e of records) {
    if (!valid(e)) continue;
    const k=key(e); if (!current.has(k)) current.set(k,[]); current.get(k).push(e);
  }
  const results=[];
  for(const [k, rows] of current) {
    const old=past.get(k); if (!old?.length) continue;
    const maxOld=Math.max(...old.map(e=>e.load));
    const best=rows.reduce((a,b)=>a.load>b.load || (a.load===b.load && a.reps>=b.reps) ? a : b);
    if(best.load>maxOld) {
      results.push({entry:best, type:"Charge", gain:"+"+formatCompactNumber(best.load-maxOld)+" kg"});continue;
    }
    const gains=rows.map(e=>{
      const comparable=old.filter(prev=>prev.load===e.load); if(!comparable.length) return null;
      const delta=e.reps-Math.max(...comparable.map(prev=>prev.reps));
      return delta>0 ? {entry:e,delta} : null;
    }).filter(Boolean).sort((a,b)=>b.delta-a.delta || b.entry.load-a.entry.load);
    if(gains.length) results.push({entry:gains[0].entry,type:"Répétitions",gain:"+"+gains[0].delta+" rép."});
  }
  return results;
}

function renderFinishRecords() {
  const records = getFinishPersonalRecords();
  const trophy = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8v6a4 4 0 0 1-8 0V3ZM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 13v5m-4 3h8m-6-3h4"/></svg>';
  return `<section class="finish-records ${records.length ? "finish-records--gold" : ""}" aria-label="Records personnels">
    <div class="finish-records__head"><span class="finish-records__icon">${trophy}</span><div><div class="label">Performances</div><strong>${records.length ? records.length+" nouveau"+(records.length>1?"x":"")+" record"+(records.length>1?"s":"") : "Séance enregistrable"}</strong></div></div>
    ${records.length ? `<ul>${records.map(r=>`<li><div><strong>${escapeFocusText(r.entry.exercise)}</strong><small>${r.type} · ${escapeFocusText(formatLoad(r.entry.load,r.entry.loadLabel))} × ${r.entry.reps} rép.</small></div><b>${r.gain}</b></li>`).join("")}</ul>` : '<p class="muted">Pas de nouveau record comparable. Chaque séance construit ta progression.</p>'}
  </section>`;
}

function renderWorkoutCompletionScreen() {
  const summary = getWorkoutCompletionSummary();
  const lastEntry = getLastPendingEntry();
  const theme = getDayTheme(state.day);

  if (!summary) {
    return `
      <section class="stack-md">
        <section class="surface surface-pad-lg center-block stack-md session-finish" data-accent-day="${theme.accentDay}">
          <div class="session-finish__back">
            <button class="icon-button icon-button--back" data-action="leave-workout-screen" aria-label="Retour a l'accueil">
              ←
            </button>
          </div>
          <div class="trophy" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="m8 16 6 6 11-13"/><circle cx="16" cy="16" r="13"/></svg></div>
          <div class="stack-sm">
            <h2 class="section-title">Séance terminée</h2>
          </div>
          <button class="button button--primary" data-action="finalize-workout">
            Terminer la séance
          </button>
        </section>
      </section>
    `;
  }

  const finishTone = getWorkoutFinishTone(summary);
  const finishBadge =
    finishTone === "progress"
      ? "Progression nette"
      : finishTone === "reduce"
      ? "Ajustement propre"
      : "Base solide";

  return `
    <section class="stack-md">
      <section class="surface surface-pad-lg session-finish session-finish--${finishTone}" data-accent-day="${theme.accentDay}">
        <div class="session-finish__back">
          <button class="icon-button icon-button--back" data-action="leave-workout-screen" aria-label="Retour a l'accueil">
            ←
          </button>
        </div>
        <div class="session-finish__hero">
          <div class="trophy" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="m8 16 6 6 11-13"/><circle cx="16" cy="16" r="13"/></svg></div>
          <div class="stack-sm">
            <div class="session-finish__topline">
              <div class="label">Fin de séance</div>
              <span class="session-finish__day">${state.day}</span>
            </div>
            <h2 class="section-title session-finish__title">Séance terminée.</h2>
            <div class="session-finish__subtag">${finishBadge} - ${theme.cue}</div>
            <div class="muted">${summary.coachLine}</div>
          </div>
        </div>

        <div class="grid-2 session-finish__stats">
          <article class="dashboard-mini-card">
             <div class="label">Séries validées</div>
            <div class="dashboard-mini-card__value">${summary.setCount}</div>
            <div class="dashboard-mini-card__meta">${summary.exerciseCount} exos</div>
          </article>
          <article class="dashboard-mini-card">
             <div class="label">Durée</div>
            <div class="dashboard-mini-card__value">${summary.durationLabel}</div>
            <div class="dashboard-mini-card__meta">${summary.volumeLabel} de volume</div>
          </article>
        </div>

        <button class="button button--primary session-finish__save" data-action="finalize-workout">
          Enregistrer la séance
        </button>
        ${renderFinishRecords()}
        ${renderWorkoutRecap()}
        <details class="finish-coach__details">
          <summary>Détail des charges par série</summary>
          ${renderFinishAdvice()}
        </details>

        ${
          lastEntry
            ? `
                <div class="last-set-card last-set-card--summary">
                  <div class="last-set-card__copy">
                    <span class="label">Derniere serie</span>
                    <strong>${lastEntry.exercise}</strong>
                    <span>${lastEntry.reps} reps - ${formatLoad(lastEntry.load, lastEntry.loadLabel)}</span>
        ${renderNextLoadAdvice(lastEntry)}
                  </div>
                  <div class="last-set-card__actions">
                    <button class="button button--ghost button--compact" data-action="edit-last-set">Corriger</button>
                    <button class="button button--ghost button--compact" data-action="undo-last-set">Annuler</button>
                  </div>
                </div>
              `
            : ""
        }

        ${renderWorkoutReviewPanel()}

        <div class="stack-sm session-finish__actions">
          <button class="button button--ghost" data-action="restart-workout">
            Annuler et recommencer
          </button>
        </div>
      </section>
    </section>
  `;
}

function renderWorkout() {
  const active = getActiveExercise();
  const settings = getCurrentSettings();
  const last = getLastPerformance();
  const advice = getCurrentAdvice();
  const theme = getDayTheme(state.day);
  const position = getWorkoutPosition();
  const lastSetMarkup = renderLastSetActions();
  const hasLastSet = Boolean(lastSetMarkup);
  const normalizedWorkoutSection = sanitizeWorkoutSectionFilter(state.workoutSectionFilter);
  const activeWorkoutSection =
    hasLastSet || normalizedWorkoutSection === "all" ? normalizedWorkoutSection : "all";
  const showMainWorkoutSection = activeWorkoutSection === "all";
  const showLastSetSection = hasLastSet && activeWorkoutSection === "last";

  if (state.workoutFinished) {
    return renderWorkoutCompletionScreen();
  }

  if (!active) {
    return renderEmptyState(
      "Aucun bloc actif pour cette journee",
      "Passe par Plan ou choisis une autre seance pour remettre ton split en mouvement.",
      "Seance",
      theme.accentDay,
      {
        icon: theme.mark,
        actionMarkup: `<button class="button button--ghost button--compact" data-screen="plan">Ouvrir Plan</button>`,
      }
    );
  }

  return `
    <section class="surface surface-pad-lg stack-md workout-shell workout-shell--focus" data-accent-day="${theme.accentDay}">
      ${renderExerciseSwap()}
      <div class="focus-toolbar">
        <button type="button" class="focus-toolbar-button focus-toolbar-back" data-action="leave-workout-screen"
          aria-label="Retour à l’accueil" title="Retour à l’accueil">‹</button>
        ${renderFocusProgress(position)}
        ${hasLastSet ? `<button type="button" class="focus-toolbar-button" data-action="set-workout-section-filter"
          data-workout-section="${showLastSetSection ? "all" : "last"}"
          aria-label="${showLastSetSection ? "Revenir à la série en cours" : "Voir la dernière série"}"
          title="${showLastSetSection ? "Série en cours" : "Dernière série"}">${showLastSetSection ? "Suite" : "Préc."}</button>` : ""}
        <button type="button" class="focus-toolbar-button" data-action="toggle-plates"
          aria-label="${state.showPlates ? "Masquer le matériel" : "Afficher le matériel"}"
          aria-pressed="${state.showPlates}">Matériel</button>
      </div>
      ${state.showPlates && showMainWorkoutSection ? `<h2 class="hero-title focus-equipment-heading">${escapeFocusText(active.exercise)}</h2>` : ""}

      ${
        showMainWorkoutSection
          ? `
            ${state.showPlates ? renderPlateView(settings) : renderWeightView(settings, active, last)}

            <div class="focus-reps-panel">
              <div class="focus-reps-head">
                <label class="label" for="reps-input">Répétitions</label>
                <span>Cible : ${escapeFocusText(active.targetLabel)}</span>
              </div>
              <div class="focus-reps-row">
                <div class="focus-reps-stepper" role="group" aria-label="Ajuster les répétitions">
                  <button type="button" class="icon-button focus-load-step" data-action="decrease-reps" aria-label="Retirer une répétition"
                    ${parseRepsInput() === 1 ? "disabled" : ""}>−</button>
                  <input id="reps-input" class="input input--reps" type="number" min="1" inputmode="numeric"
                    placeholder="${active.minReps}" value="${escapeFocusText(state.repsInput)}" />
                  <button type="button" class="icon-button focus-load-step" data-action="increase-reps" aria-label="Ajouter une répétition">+</button>
                </div>
                ${renderRepQuickPicks(active)}
              </div>
            </div>

            <button class="effort-toggle focus-effort-row" type="button" data-action="toggle-set-effort"
              aria-pressed="${state.rpe >= 9.5}" aria-label="Dernière répétition à la limite">
              <span>À la limite</span><span class="focus-effort-switch" aria-hidden="true"></span>
            </button>
            <button id="validate-set-button" class="${getValidationButtonClass(advice)} validation-button--inline"
              data-action="validate-set" aria-label="${getValidationButtonLabel(advice)}"
              ${hasValidRepsInput() ? "" : "disabled"}>
              ${renderValidationButtonContent(advice)}
            </button>
          `
          : ""
      }

      ${showLastSetSection ? lastSetMarkup : ""}
    </section>
  `;
}

function getScreenMeta(screen = state.screen) {
  return {
    nutrition: { title: "Nutrition", kicker: "Nutrition", navLabel: "Nutrition" },
    dashboard: {
      title: "Chrono",
      kicker: "Accueil",
      navLabel: "Accueil",
    },
    workout: {
      title: "Séance",
      kicker: "Entraînement",
      navLabel: "Séance",
    },
    history: {
      title: "Suivi",
      kicker: "Progression",
      navLabel: "Suivi",
    },
    plan: {
      title: "Plan",
      kicker: "Programme",
      navLabel: "Plan",
    },
    settings: {
      title: "Réglages",
      kicker: "Options",
      navLabel: "Réglages",
    },
  }[screen] || {
    title: "Chrono",
    kicker: "Accueil",
    navLabel: "Accueil",
  };
}

function renderNavIcon(screen) {
  if (screen === "nutrition") return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18M17 3c-2 2-2 5-2 9h4M19 3v18"></path></svg>`;
  if (screen === "dashboard") {
    return `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="6" height="6" rx="2"></rect>
        <rect x="14" y="4" width="6" height="10" rx="2"></rect>
        <rect x="4" y="14" width="6" height="6" rx="2"></rect>
        <rect x="14" y="16" width="6" height="4" rx="2"></rect>
      </svg>
    `;
  }

  if (screen === "workout") {
    return `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 10h3v4H3z"></path>
        <path d="M18 10h3v4h-3z"></path>
        <path d="M6 9h2v6H6z"></path>
        <path d="M16 9h2v6h-2z"></path>
        <path d="M8 11h8v2H8z"></path>
      </svg>
    `;
  }

  if (screen === "history") {
    return `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 18h14"></path>
        <path d="M7 15l3-3 3 2 4-5"></path>
        <circle cx="7" cy="15" r="1.4"></circle>
        <circle cx="10" cy="12" r="1.4"></circle>
        <circle cx="13" cy="14" r="1.4"></circle>
        <circle cx="17" cy="9" r="1.4"></circle>
      </svg>
    `;
  }

  if (screen === "plan") {
    return `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="4" width="14" height="16" rx="3"></rect>
        <path d="M8 9h8"></path>
        <path d="M8 13h8"></path>
        <path d="M8 17h5"></path>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 7h14"></path>
      <path d="M7 12h10"></path>
      <path d="M9 17h6"></path>
      <circle cx="7" cy="7" r="2"></circle>
      <circle cx="15" cy="12" r="2"></circle>
      <circle cx="11" cy="17" r="2"></circle>
    </svg>
  `;
}

function renderPlannerActivityIcon(type = "workout") {
  if (type === "cardio") {
    return `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 18h14"></path>
        <path d="M7.5 18l2.2-8.2h5.4l2.4 8.2"></path>
        <path d="M10.4 9.8V6.9h3.2v2.9"></path>
        <path d="M14.8 7h2.7"></path>
        <path d="M8.8 14.1h6.5"></path>
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 9.5h2.3v5H3.5z"></path>
      <path d="M18.2 9.5h2.3v5h-2.3z"></path>
      <path d="M5.8 8.6h2.1v6.8H5.8z"></path>
      <path d="M16.1 8.6h2.1v6.8h-2.1z"></path>
      <path d="M7.9 10.9h8.2v2.2H7.9z"></path>
      <path d="M12 10.9v2.2"></path>
    </svg>
  `;
}

function getNavItems() {
  return ["dashboard", "workout", "nutrition", "plan"].map((screen) => ({
    screen,
    ...getScreenMeta(screen),
  }));
}

function dismissBootSplash() {
  const splash = document.getElementById("boot-splash");
  if (!splash || splash.dataset.dismissed === "1") return;

  splash.dataset.dismissed = "1";
  requestAnimationFrame(() => splash.classList.add("is-hidden"));
  window.setTimeout(() => {
    if (splash.parentNode) splash.parentNode.removeChild(splash);
  }, 320);
}

function renderEmptyState(title, text, eyebrow = "A venir", accentDay = state.day, options = {}) {
  const icon = options.icon || "ET";
  const actionMarkup = options.actionMarkup || "";
  return `
    <article class="surface surface-pad empty-state" data-accent-day="${accentDay}">
      <div class="empty-state__icon">${icon}</div>
      <div class="empty-state__eyebrow">${eyebrow}</div>
      <h3 class="empty-state__title">${title}</h3>
      <p class="empty-state__text">${text}</p>
      ${actionMarkup ? `<div class="empty-state__actions">${actionMarkup}</div>` : ""}
    </article>
  `;
}


function getPremiumPlot(entries, width = 300, height = 140, inset = 12) {
  const values = entries.map(e => Number(e.chartValue)).filter(Number.isFinite);
  const max = Math.max(...values, 1);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const points = values.map((value,index) => ({
    x: values.length === 1 ? width / 2 : inset + index * (width - 2*inset) / (values.length-1),
    y: height - inset - (value-min)/span * (height-2*inset), value
  }));
  return { max, min, points, line: points.map(p=>p.x.toFixed(2)+","+p.y.toFixed(2)).join(" ") };
}

function renderDashboardProgressSparkline(entries = [], metric = "load") {
  if (!entries.length) return "";
  const { points, line } = getPremiumPlot(entries, 220, 52, 5);
  const last = points.at(-1);
  return `<div class="premium-spark" aria-hidden="true"><svg viewBox="0 0 220 52" preserveAspectRatio="none">
    <path d="M5 47H215" class="premium-spark__baseline"/>
    ${points.length > 1 ? `<polygon points="${points[0].x},47 ${line} ${last.x},47" class="premium-spark__area"/><polyline points="${line}" class="premium-spark__line"/>`: ""}
    <circle cx="${last.x}" cy="${last.y}" r="3" class="premium-spark__point"/>
  </svg></div>`;
}


function renderDashboardProgressOverview(day = state.day) {
  const cards = getDashboardProgressCards(day);
  if (!cards.length) {
    return `
      <article class="surface surface-pad progress-overview-shell" data-accent-day="${resolveDayThemeKey(day)}">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Vue globale</div>
            <h3 class="section-title dashboard-section-head__title">Progression du ${day}</h3>
            <div class="dashboard-hero__cue">Cette vue suivra les exercices de la séance dès que tu auras un peu d’historique.</div>
          </div>
        </div>

        ${renderEmptyState(
          `Pas encore assez de recul sur ${day}`,
          "Fais quelques passages sur cette seance et les cartes de progression apparaitront ici.",
          "Progression",
          resolveDayThemeKey(day),
          {
            icon: "GR",
            actionMarkup: '<button class="button button--ghost button--compact" data-screen="history">Voir la progression</button>',
          }
        )}
      </article>
    `;
  }

  return `
    <article class="surface surface-pad progress-overview-shell" data-accent-day="${resolveDayThemeKey(day)}">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Vue globale</div>
          <h3 class="section-title dashboard-section-head__title">Progression du ${day}</h3>
          <div class="dashboard-hero__cue">Retrouve en un coup d’œil les exercices de cette séance.</div>
        </div>
        <div class="chart-shell__metric">${cards.length} exo${cards.length > 1 ? "s" : ""}</div>
      </div>

      <div class="progress-overview-grid">
        ${cards
          .map(
            (card) => `
              <button
                class="progress-overview-card"
                data-action="focus-dashboard-chart"
                data-chart-key="${card.key}"
                data-history-day="${card.day}"
                data-accent-day="${card.accentDay}"
                aria-label="Voir le suivi detaille de ${card.exercise}"
              >
                <div class="progress-overview-card__top">
                  <div>
                    <div class="progress-overview-card__eyebrow">${card.day} - ${card.series}</div>
                    <div class="progress-overview-card__title">${card.exercise}</div>
                  </div>
                  <span class="progress-overview-card__delta progress-overview-card__delta--${card.trend}">
                    ${card.deltaLabel}
                  </span>
                </div>

                <div class="progress-overview-card__stats">
                  <div>
                    <div class="label">Dernier</div>
                    <div class="progress-overview-card__value">${card.latestValueLabel}</div>
                  </div>
                  <div>
                    <div class="label">Points</div>
                    <div class="progress-overview-card__meta">${card.entryCount}</div>
                  </div>
                </div>

                ${renderDashboardProgressSparkline(card.entries, card.metric)}

                <div class="progress-overview-card__foot">
                  <span>${formatDate(card.first.date)} -> ${formatDate(card.latest.date)}</span>
                  <span>${card.metric === "load" ? "Charge" : "Reps"}</span>
                </div>
              </button>
            `
          )
          .join("")}
      </div>
    </article>
  `;
}


function renderChart(preferredKey = "") {
  const chart = getChartData(preferredKey);
  if (!chart.entries.length) {
    return `<div class="chart-empty"><div class="chart-empty__icon">ET</div><strong>Pas encore de données</strong><span>Lance deux passages sur le même exercice pour lire une vraie courbe.</span></div>`;
  }
  const {max,min,points,line} = getPremiumPlot(chart.entries, 300, 128, 12);
  const values = points.map(p=>p.value);
  const best = Math.max(...values), last = points.at(-1);
  const unit = chart.metric === "load" ? "kg" : "rép.";
  const format = value => Number(value.toFixed(1)).toLocaleString("fr-FR");
  const area = points.length > 1 ? `<polygon points="${points[0].x},116 ${line} ${last.x},116" class="premium-chart__area"/><polyline points="${line}" class="premium-chart__line"/>` : "";
  return `<div class="premium-chart">
    <div class="premium-chart__summary">
      <div><span>Dernière valeur</span><strong>${format(last.value)} <small>${unit}</small></strong></div>
      <div class="premium-chart__best"><span>Meilleur point affiché</span><strong>${format(best)} <small>${unit}</small></strong></div>
    </div>
    <div class="premium-chart__plot">
      <div class="premium-chart__axis"><span>${format(max)}</span><span>${format((max+min)/2)}</span><span>${format(min)}</span></div>
      <svg viewBox="0 0 300 128" role="img" aria-label="Progression des ${points.length} dernières valeurs, dernière : ${format(last.value)} ${unit}">
        <path class="premium-chart__grid" d="M12 12H288 M12 64H288 M12 116H288"/>
        ${area}
        ${points.map((point,index)=>`<circle class="premium-chart__point ${point.value === best ? "is-best" : ""} ${index === points.length-1 ? "is-last" : ""}" cx="${point.x}" cy="${point.y}" r="${index === points.length-1 ? 4.5 : 3.2}"><title>${escapeFocusText(chart.entries[index].shortDate)} · ${format(point.value)} ${unit}</title></circle>`).join("")}
      </svg>
    </div>
    <div class="premium-chart__dates"><span>${escapeFocusText(chart.entries[0].shortDate)}</span>${points.length > 1 ? `<span>${escapeFocusText(chart.entries.at(-1).shortDate)}</span>` : ""}</div>
    <details class="premium-chart__values"><summary>Voir toutes les valeurs</summary><ul>${chart.entries.map(entry=>`<li><span>${escapeFocusText(entry.shortDate)}</span><strong>${format(entry.chartValue)} ${unit}</strong></li>`).join("")}</ul></details>
  </div>`;
}


function renderLifestyleDashboardSection() {
  if (!state.cardioSessions.length && !state.bodyMetrics.length && !state.sessionReviews.length) {
    return "";
  }

  const weeklyCardioMinutes = getWeeklyCardioMinutes();
  const latestBody = getLatestBodyMetric();
  const latestReview = getLatestSessionReview();

  return `
    <article class="surface surface-pad stack-md" data-accent-day="${state.day}">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Hors salle</div>
          <h3 class="section-title dashboard-section-head__title">Cardio, physique et ressenti</h3>
        </div>
        <div class="label">Lifestyle</div>
      </div>

      <div class="dashboard-hero__stats">
        <div class="dashboard-hero__stat">
          <span class="dashboard-hero__stat-value">${weeklyCardioMinutes}</span>
          <span class="dashboard-hero__stat-label">Cardio 7j</span>
        </div>
        <div class="dashboard-hero__stat">
          <span class="dashboard-hero__stat-value">${latestBody?.weight ? formatCompactNumber(latestBody.weight) : "-"}</span>
          <span class="dashboard-hero__stat-label">${latestBody?.weight ? "Poids kg" : "Poids"}</span>
        </div>
        <div class="dashboard-hero__stat">
          <span class="dashboard-hero__stat-value">${latestReview ? `${latestReview.energy}/5` : "-"}</span>
          <span class="dashboard-hero__stat-label">${latestReview ? `Gene ${latestReview.pain}/3` : "Ressenti"}</span>
        </div>
      </div>
    </article>
  `;
}

function renderCardioOverviewSection() {
  const recent = getSortedCardioSessions().slice(0, 3);
  const weeklyMinutes = getWeeklyCardioMinutes();

  return `
    <button class="surface surface-pad stack-md surface-button history-entry-card" data-action="open-history-section" data-history-section="cardio" data-accent-day="Legs" aria-label="Ouvrir le suivi cardio">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Cardio / tapis</div>
          <h3 class="section-title dashboard-section-head__title">Dernières séances cardio</h3>
        </div>
        <div class="label">${state.cardioSessions.length ? `${weeklyMinutes} min / 7j` : "Ouvrir"}</div>
      </div>

      <div class="metric-grid">
        <div class="metric">
          <div class="label">7 jours</div>
          <div class="metric__value">${weeklyMinutes} min</div>
        </div>
        <div class="metric">
          <div class="label">Total</div>
          <div class="metric__value">${state.cardioSessions.length}</div>
        </div>
      </div>

      ${
        recent.length
          ? `
            <div class="pending-list">
              ${recent
                .map((entry) => {
                  const meta = getCardioEntryMeta(entry);
                  return `
                    <div class="pending-item">
                      <div>
                        <div class="pending-item__title">${getCardioTypeMeta(entry.type).title}</div>
                        <div class="pending-item__meta">${formatDate(entry.date)}${meta ? ` · ${meta}` : ""}${entry.note ? ` · ${shortenLabel(entry.note, 40)}` : ""}</div>
                      </div>
                      <div class="pending-item__score">${entry.duration} min</div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `
          : `<div class="muted">Ajoute une marche ou un cardio pour lancer le suivi et retrouver ici tes dernieres donnees.</div>`
      }

      <div class="history-entry-card__footer" aria-hidden="true">
        <span>Ouvrir le detail</span>
        <span class="history-entry-card__arrow">></span>
      </div>
    </button>
  `;
}

function renderBodyMetricsOverviewSection() {
  const latest = getLatestBodyMetric();
  const coach = getPhysiqueCoachSnapshot();
  const nutrition = getBodyNutritionSnapshot();
  const previous = getPreviousBodyMetric();

  return `
    <button class="surface surface-pad stack-md surface-button history-entry-card" data-action="open-history-section" data-history-section="body" data-body-section="entry" data-accent-day="Upper" aria-label="Ouvrir le suivi des mensurations">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Mensurations</div>
          <h3 class="section-title dashboard-section-head__title">${coach.goalMeta.label}</h3>
        </div>
        <div class="label">${latest ? formatDate(latest.date) : "Ouvrir"}</div>
      </div>

      <div class="metric-grid">
        <div class="metric">
          <div class="label">Poids</div>
          <div class="metric__value">${formatOptionalMetric(latest?.weight, " kg")}</div>
        </div>
        <div class="metric">
          <div class="label">Tour taille</div>
          <div class="metric__value">${formatOptionalMetric(latest?.waist, " cm")}</div>
        </div>
        <div class="metric">
          <div class="label">Bras</div>
          <div class="metric__value">${formatOptionalMetric(latest?.arms, " cm")}</div>
        </div>
        <div class="metric">
          <div class="label">Cuisses</div>
          <div class="metric__value">${formatOptionalMetric(latest?.thighs, " cm")}</div>
        </div>
      </div>

      <div class="muted">
        ${
          latest
            ? `${coach.headline} · Poids ${formatMetricDelta(latest.weight, previous?.weight, " kg")} · Tour taille ${formatMetricDelta(latest.waist, previous?.waist, " cm")}`
            : `${coach.goalMeta.entryHint} Ouvre ce bloc pour ajouter ta premiere mesure.`
        }
      </div>
      ${
        nutrition.ready && latest
          ? `<div class="muted">Objectif ~ ${nutrition.targetCalories} kcal · P ${nutrition.proteinGrams} g · G ${nutrition.carbsGrams} g · L ${nutrition.fatGrams} g</div>`
          : ""
      }

      <div class="history-entry-card__footer" aria-hidden="true">
        <span>Ouvrir le detail</span>
        <span class="history-entry-card__arrow">></span>
      </div>
    </button>
  `;
}

function renderSessionReviewsOverviewSection() {
  const recent = getRecentSessionReviews(30).slice(0, 3);
  const avgEnergy = recent.length
    ? Math.round((recent.reduce((total, entry) => total + entry.energy, 0) / recent.length) * 10) / 10
    : null;
  const avgPain = recent.length
    ? Math.round((recent.reduce((total, entry) => total + entry.pain, 0) / recent.length) * 10) / 10
    : null;

  return `
    <button class="surface surface-pad stack-md surface-button history-entry-card" data-action="open-history-section" data-history-section="reviews" data-accent-day="${state.day}" aria-label="Ouvrir le suivi ressenti">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Ressenti</div>
          <h3 class="section-title dashboard-section-head__title">Bilan récent</h3>
        </div>
        <div class="label">${recent.length ? `${recent.length} recent${recent.length > 1 ? "s" : ""}` : "Ouvrir"}</div>
      </div>

      <div class="metric-grid">
        <div class="metric">
          <div class="label">Energie moy.</div>
          <div class="metric__value">${avgEnergy ? `${formatCompactNumber(avgEnergy)}/5` : "-"}</div>
        </div>
        <div class="metric">
          <div class="label">Gene moy.</div>
          <div class="metric__value">${avgPain !== null ? `${formatCompactNumber(avgPain)}/3` : "-"}</div>
        </div>
      </div>

      ${
        recent.length
          ? `
            <div class="pending-list">
              ${recent
                .map(
                  (entry) => `
                    <div class="pending-item">
                      <div>
                        <div class="pending-item__title">${entry.day} · ${formatDate(entry.date)}</div>
                        <div class="pending-item__meta">${entry.exerciseCount} exos · ${entry.setCount} series · ${entry.durationMinutes} min${entry.note ? ` · ${shortenLabel(entry.note, 42)}` : ""}</div>
                      </div>
                      <div class="pending-item__score">
                        <span class="pill ${getReviewTone(entry) === "progress" ? "" : getReviewTone(entry) === "reduce" ? "pill--amber" : "pill--outline"}">E${entry.energy} · D${entry.pain}</span>
                      </div>
                    </div>
                  `
                )
                .join("")}
            </div>
          `
          : `<div class="muted">Le ressenti de fin de seance apparaitra ici apres tes prochains enregistrements.</div>`
      }

      <div class="history-entry-card__footer" aria-hidden="true">
        <span>Ouvrir le detail</span>
        <span class="history-entry-card__arrow">></span>
      </div>
    </button>
  `;
}

function renderSessionReviewsDetailSection() {
  const reviews = getRecentSessionReviews(3650).slice(0, 12);
  if (!reviews.length) {
    return renderHistorySectionEmptyState("reviews");
  }

  const avgEnergy =
    Math.round((reviews.reduce((total, entry) => total + entry.energy, 0) / reviews.length) * 10) / 10;
  const avgPain =
    Math.round((reviews.reduce((total, entry) => total + entry.pain, 0) / reviews.length) * 10) / 10;

  return `
    <article class="surface surface-pad stack-md" data-accent-day="${state.day}">
      <div class="dashboard-section-head">
        <div>
          <div class="label">Ressenti</div>
          <h3 class="section-title dashboard-section-head__title">Journal de ressenti</h3>
        </div>
        <div class="label">${reviews.length} entree${reviews.length > 1 ? "s" : ""}</div>
      </div>

      <div class="metric-grid">
        <div class="metric">
          <div class="label">Energie moy.</div>
          <div class="metric__value">${Number.isFinite(avgEnergy) ? `${formatCompactNumber(avgEnergy)}/5` : "-"}</div>
        </div>
        <div class="metric">
          <div class="label">Gene moy.</div>
          <div class="metric__value">${Number.isFinite(avgPain) ? `${formatCompactNumber(avgPain)}/3` : "-"}</div>
        </div>
      </div>

      <div class="pending-list">
        ${reviews
          .map(
            (entry) => `
              <div class="pending-item">
                <div>
                  <div class="pending-item__title">${entry.day} · ${formatDate(entry.date)}</div>
                  <div class="pending-item__meta">${entry.exerciseCount} exos · ${entry.setCount} series · ${entry.durationMinutes} min${entry.note ? ` · ${shortenLabel(entry.note, 64)}` : ""}</div>
                </div>
                <div class="pending-item__score">
                  <span class="pill ${getReviewTone(entry) === "progress" ? "" : getReviewTone(entry) === "reduce" ? "pill--amber" : "pill--outline"}">E${entry.energy} · D${entry.pain}</span>
                </div>
              </div>
            `
          )
          .join("")}
      </div>
    </article>
  `;
}

function renderHistorySectionEmptyState(section) {
  const emptyStates = {
    cardio: {
      title: "Aucun cardio pour l'instant",
      text: "Ajoute une seance tapis ou cardio pour retrouver ici tes durees et tes tendances.",
      eyebrow: "Cardio",
      accentDay: "Legs",
      icon: "TR",
      actionMarkup:
        '<button class="button button--ghost button--compact" data-action="open-history-section" data-history-section="cardio">Ouvrir cardio</button>',
    },
    body: {
      title: "Aucune mesure pour l'instant",
      text: "Ajoute ton poids ou tes mensurations pour suivre visuellement ta progression physique.",
      eyebrow: "Mensurations",
      accentDay: "Upper",
      icon: "BM",
      actionMarkup:
        '<button class="button button--ghost button--compact" data-action="open-history-section" data-history-section="body" data-body-section="entry">Nouvelle mesure</button>',
    },
    reviews: {
      title: "Aucun ressenti pour l'instant",
      text: "Ton energie, ta gene et tes notes de fin de seance apparaitront ici apres enregistrement.",
      eyebrow: "Ressenti",
      accentDay: state.day,
      icon: "JR",
      actionMarkup: '<button class="button button--ghost button--compact" data-screen="workout">Aller vers la seance</button>',
    },
  };

  const current = emptyStates[section];
  if (!current) return "";
  return renderEmptyState(current.title, current.text, current.eyebrow, current.accentDay, {
    icon: current.icon,
    actionMarkup: current.actionMarkup,
  });
}

function renderHistoryOverview() {
  const filterOptions = getHistoryOverviewFilterOptions();
  const activeFilter = sanitizeHistoryOverviewFilter(state.historyOverviewFilter);
  const sectionOptions = getHistorySectionFilterOptions();
  const activeSectionFilter = sanitizeHistorySectionFilter(state.historySectionFilter);
  const filteredHistory = getFilteredHistoryOverviewEntries(activeFilter);
  const cards = getHistoryOverviewCards(filteredHistory);
  const { heaviest, bestReps } = getGlobalRecords(filteredHistory);
  const showRecords = shouldRenderHistorySection("records", activeSectionFilter);
  const shouldRenderRecordsSection = showRecords && (state.history.length || activeSectionFilter === "records");
  const showCardio = shouldRenderHistorySection("cardio", activeSectionFilter);
  const showBody = shouldRenderHistorySection("body", activeSectionFilter);
  const showReviews = shouldRenderHistorySection("reviews", activeSectionFilter);
  const cardioSection = showCardio
    ? activeSectionFilter === "cardio"
      ? renderCardioSettingsSection()
      : renderCardioOverviewSection()
    : "";
  const bodySection = showBody
    ? activeSectionFilter === "body"
      ? renderBodyMetricsSection()
      : renderBodyMetricsOverviewSection()
    : "";
  const reviewSection = showReviews
    ? activeSectionFilter === "reviews"
      ? renderSessionReviewsDetailSection()
      : renderSessionReviewsOverviewSection()
    : "";

  return `
    <section class="history-list">
      ${activeSectionFilter !== "records" ? `
      <article class="surface surface-pad stack-sm" data-accent-day="${state.day}">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Acces direct</div>
            <h3 class="section-title dashboard-section-head__title">Trouver le bon bloc instantanément</h3>
          </div>
          <div class="label">${sectionOptions.find((option) => option.key === activeSectionFilter)?.label || "Tout"}</div>
        </div>

        <div class="history-filter-row">
          ${sectionOptions
            .map(
              (option) => `
                <button
                  class="history-filter-chip ${activeSectionFilter === option.key ? "is-active" : ""}"
                  data-action="set-history-section-filter"
                  data-history-section="${option.key}"
                  aria-pressed="${activeSectionFilter === option.key ? "true" : "false"}"
                >
                  ${option.label}
                </button>
              `
            )
            .join("")}
        </div>
      </article>

      ` : ""}

      ${cardioSection}
      ${bodySection}
      ${reviewSection}

      ${
        shouldRenderRecordsSection && filterOptions.length > 1
          ? `
            <article class="surface surface-pad stack-sm" data-accent-day="${state.day}">
              <div class="dashboard-section-head">
                <div>
                  <div class="label">Filtre rapide</div>
                  <h3 class="section-title dashboard-section-head__title">Trouver une séance</h3>
                </div>
                <div class="label">${activeFilter === "all" ? "Tout afficher" : activeFilter}</div>
              </div>

              <div class="history-filter-row">
                ${filterOptions
                  .map(
                    (option) => `
                      <button
                        class="history-filter-chip ${activeFilter === option.key ? "is-active" : ""}"
                        data-action="set-history-overview-filter"
                        data-history-filter="${option.key}"
                        aria-pressed="${activeFilter === option.key ? "true" : "false"}"
                      >
                        ${option.label}
                      </button>
                    `
                  )
                  .join("")}
              </div>
            </article>
          `
          : ""
      }

      ${
        shouldRenderRecordsSection
          ? `
            <article class="surface surface-pad records-shell" data-accent-day="${state.day}">
              <div class="dashboard-section-head">
                <div>
                  <div class="label">Suivi</div>
                  <h3 class="section-title dashboard-section-head__title">Records par séance</h3>
                </div>
                <div class="label">${cards.length} seance${cards.length > 1 ? "s" : ""}</div>
              </div>

              <div class="records-summary">
                <div class="metric metric--record">
                  <div class="label">Charge max</div>
                  <div class="metric__value">${heaviest ? formatLoad(heaviest.load, heaviest.loadLabel) : "-"}</div>
                  <div class="records-summary__meta">
                    ${heaviest ? `${shortenLabel(heaviest.exercise, 18)} - ${heaviest.reps} reps` : "Pas encore de PR"}
                  </div>
                </div>
                <div class="metric metric--record">
                  <div class="label">Reps max</div>
                  <div class="metric__value">${bestReps ? bestReps.reps : "-"}</div>
                  <div class="records-summary__meta">
                    ${bestReps ? shortenLabel(bestReps.exercise, 18) : "Pas encore de PR"}
                  </div>
                </div>
              </div>
            </article>

            <div class="history-group-list">
              ${
                cards.length
                  ? cards
                      .map(
                        (card) => `
                          <button class="surface surface-pad history-group-card history-entry-card history-entry-card--session" data-action="open-history-detail" data-history-key="${card.key}" data-accent-day="${card.day}">
                            <div class="history-group-card__top">
                              <div class="history-card__identity">
                                <div class="history-card__eyebrow">${card.exerciseCount} exo${card.exerciseCount > 1 ? "s" : ""} - ${card.slotCount} slot${card.slotCount > 1 ? "s" : ""}</div>
                                <div class="history-card__title">${card.day}</div>
                              </div>
                              <span class="pill pill--outline">${formatDate(card.lastDate)}</span>
                            </div>

                            <div class="history-group-card__stats">
                              <span class="history-group-card__stat">
                                <strong>${isNumericLoad(card.bestLoad) ? formatLoad(card.bestLoad, card.bestLoadLabel) : "-"}</strong>
                                <em>PR charge</em>
                                <span class="history-group-card__detail">${card.bestLoadExercise ? shortenLabel(card.bestLoadExercise, 16) : "Aucun exo"}</span>
                              </span>
                              <span class="history-group-card__stat">
                                <strong>${card.bestReps}</strong>
                                <em>PR reps</em>
                                <span class="history-group-card__detail">${card.bestRepsExercise ? shortenLabel(card.bestRepsExercise, 16) : "Aucun exo"}</span>
                              </span>
                              <span class="history-group-card__stat">
                                <strong>${card.count}</strong>
                                <em>Logs</em>
                              </span>
                              <span class="history-group-card__stat">
                                <strong>${card.exerciseCount}</strong>
                                <em>Exos</em>
                              </span>
                            </div>

                            <div class="history-entry-card__footer" aria-hidden="true">
                              <span>Voir les exos et la courbe</span>
                              <span class="history-entry-card__arrow">></span>
                            </div>
                          </button>
                        `
                      )
                      .join("")
                  : `
                      ${renderEmptyState(
                        "Aucune seance pour ce filtre",
                        "Repasse sur l'ensemble ou change de seance pour retrouver tes records tout de suite.",
                        "Suivi",
                        state.day,
                        {
                          icon: "PR",
                          actionMarkup:
                            '<button class="button button--ghost button--compact" data-action="set-history-overview-filter" data-history-filter="all">Voir tout</button>',
                        }
                      )}
                    `
              }
            </div>
          `
          : ""
      }
    </section>
  `;
}

function renderHistoryDetail() {
  const day = state.historyDetailKey;
  const entries = getHistoryDetailEntries(day);
  if (!entries.length) {
    return renderHistoryOverview();
  }

  const latest = entries[0];
  const bestLoadEntry = getBestLoadEntry(entries);
  const bestRepsEntry = getBestRepsEntry(entries);
  const slotOptions = getHistoryDetailSlotOptions(day);
  const detailGroups = getHistoryDetailGroups(day);
  const chartKey = getPreferredHistoryChartKey(day, state.selectedChartKey);
  const chart = getChartData(chartKey);
  const sortedHistory = getSortedHistory();
  const activeDetailSection = sanitizeHistoryDetailSectionFilter(state.historyDetailSectionFilter);
  const showDetailRecords = shouldRenderHistoryDetailSection("records", activeDetailSection);
  const showDetailChart = shouldRenderHistoryDetailSection("chart", activeDetailSection);
  const showDetailGroups = shouldRenderHistoryDetailSection("groups", activeDetailSection);

  return `
    <section class="history-list">
      <article class="surface surface-pad history-detail-hero" data-accent-day="${latest.day}">
        <div class="history-detail-hero__top">
          <button class="button button--ghost button--compact" data-action="close-history-detail">
            Retour
          </button>
          <span class="pill pill--outline">${latest.day}</span>
        </div>

        <div class="stack-sm">
          <div class="history-card__eyebrow">${detailGroups.length} exo${detailGroups.length > 1 ? "s" : ""} - ${slotOptions.length} slot${slotOptions.length > 1 ? "s" : ""}</div>
          <h2 class="section-title">${latest.day}</h2>
          <div class="muted">Tous les PR de cette seance, puis le detail groupe par exercice.</div>
        </div>

        <div class="history-filter-row history-filter-row--compact">
          ${HISTORY_DETAIL_SECTION_FILTERS
            .map(
              (section) => `
                <button
                  class="history-filter-chip ${activeDetailSection === section.key ? "is-active" : ""}"
                  data-action="set-history-detail-section-filter"
                  data-history-detail-section="${section.key}"
                  aria-pressed="${activeDetailSection === section.key ? "true" : "false"}"
                >
                  ${section.label}
                </button>
              `
            )
            .join("")}
        </div>

        ${
          showDetailRecords
            ? `
        <div class="records-summary">
          <div class="metric metric--record">
            <div class="label">PR charge</div>
            <div class="metric__value">
              ${bestLoadEntry ? formatLoad(bestLoadEntry.load, bestLoadEntry.loadLabel) : "-"}
            </div>
            <div class="records-summary__meta">${entries.length} passage(s)</div>
          </div>
          <div class="metric metric--record">
            <div class="label">PR reps</div>
            <div class="metric__value">${bestRepsEntry ? bestRepsEntry.reps : "-"}</div>
            <div class="records-summary__meta">${slotOptions.length} slot(s) actifs</div>
          </div>
        </div>
            `
            : ""
        }
      </article>

      ${
        showDetailChart
          ? `
      <article class="surface surface-pad chart-shell" data-accent-day="${latest.day}">
        <div class="dashboard-section-head">
          <div>
            <div class="label">Progression</div>
            <h3 class="section-title dashboard-section-head__title">Courbe de progression · ${latest.day}</h3>
          </div>
          <div class="chart-shell__metric">${chart.entries.length} pts - ${chart.metric === "load" ? "charge" : "reps"}</div>
        </div>

        ${
          slotOptions.length > 1
            ? `
              <select class="select" id="history-detail-chart-select" aria-label="Choisir un slot de progression">
                ${slotOptions
                  .map(
                    (option) => `
                      <option value="${option.key}" ${option.key === chartKey ? "selected" : ""}>
                        ${option.exercise} - ${option.series}
                      </option>
                    `
                  )
                  .join("")}
              </select>
            `
            : ""
        }

        <div class="chart-box">${renderChart(chartKey)}</div>
      </article>
          `
          : ""
      }

      ${
        showDetailGroups
          ? `
      <div class="history-slot-list">
        ${detailGroups
          .map(
            (group) => `
              <article class="surface surface-pad history-slot-card" data-accent-day="${group.day}">
                <div class="history-group-card__top">
                  <div class="history-card__identity">
                    <div class="history-card__eyebrow">${group.slotCount} slot${group.slotCount > 1 ? "s" : ""}</div>
                    <div class="history-card__title">${group.exercise}</div>
                  </div>
                  <span class="pill pill--outline">${group.entries.length} log${group.entries.length > 1 ? "s" : ""}</span>
                </div>

                <div class="history-group-card__stats">
                  <span class="history-group-card__stat">
                    <strong>${group.bestLoadEntry ? formatLoad(group.bestLoadEntry.load, group.bestLoadEntry.loadLabel) : "-"}</strong>
                    <em>PR charge</em>
                  </span>
                  <span class="history-group-card__stat">
                    <strong>${group.bestRepsEntry ? group.bestRepsEntry.reps : "-"}</strong>
                    <em>PR reps</em>
                  </span>
                </div>
              </article>
            `
          )
          .join("")}
      </div>

      ${detailGroups
        .map(
          (group) => `
            <section class="stack-sm">
              <div class="row">
                <div class="label">${group.exercise}</div>
                <div class="label">${group.slotCount} slot${group.slotCount > 1 ? "s" : ""}</div>
              </div>

              ${group.slotGroups
                .map(
                  (slotGroup) => `
                    <section class="stack-sm">
                      <div class="row">
                        <div class="label">${slotGroup.series}</div>
                        <div class="label">${slotGroup.entries.length} log${slotGroup.entries.length > 1 ? "s" : ""}</div>
                      </div>

                      ${slotGroup.entries
                        .map(
                          (item) => `
                            <article class="surface surface-pad history-card" data-accent-day="${item.day}">
                              <div class="row row-start">
                                <div class="history-card__identity">
                                  <div class="history-card__eyebrow">${item.day} - ${item.series}</div>
                                  <div class="history-card__title">${item.exercise}</div>
                                </div>
                                <div class="history-card__head-tools">
                                  <span class="pill pill--outline">${formatDate(item.date)}</span>
                                  <button class="button button--ghost button--compact" data-action="open-history-editor" data-history-index="${sortedHistory.findIndex((sortedItem) => sortedItem.key === item.key && sortedItem.date === item.date && sortedItem.series === item.series)}">
                                    Modifier
                                  </button>
                                </div>
                              </div>
                              <div class="metric-grid">
                                <div class="metric metric--history">
                                  <div class="label">Charge</div>
                                  <div class="metric__value">${formatLoad(item.load, item.loadLabel)}</div>
                                </div>
                                <div class="metric metric--history">
                                  <div class="label">Reps</div>
                                  <div class="metric__value">${item.reps}</div>
                                </div>
                              </div>
                            </article>
                          `
                        )
                        .join("")}
                    </section>
                  `
                )
                .join("")}
            </section>
          `
        )
        .join("")}
          `
          : ""
      }
    </section>
  `;
}


// Weekly muscle report: derived view only, no new persisted fields.
const WEEKLY_MUSCLES = Object.freeze({
  chest: "Pectoraux", back: "Dos", shoulders: "Épaules", biceps: "Biceps",
  triceps: "Triceps", core: "Abdos", quads: "Quadriceps", hamstrings: "Ischios",
  glutes: "Fessiers", calves: "Mollets",
});

function getWeeklyMuscleTargets(exercise) {
  const name = String(exercise || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  const target = (primary, secondary = []) => ({ primary, secondary });
  if (/triceps|pushdown/.test(name)) return target(["triceps"]);
  if (/leg curl|leg flexion|ischio/.test(name)) return target(["hamstrings"]);
  if (/\bcurl\b/.test(name)) return target(["biceps"]);
  if (/oiseau|face pull|rear delt|reverse fly/.test(name)) return target(["shoulders"], ["back"]);
  if (/epaule|deltoide|elevation|overhead press|shoulder press|landmine press/.test(name)) {
    return target(["shoulders"], /developpe|press/.test(name) ? ["triceps"] : []);
  }
  if (/pull.?over/.test(name)) return target(["back"]);
  if (/rowing|tirage|traction|\brow\b|pulldown|pull.?up/.test(name)) {
    return target(["back"], /horizontal|rowing|\brow\b/.test(name) ? ["biceps", "shoulders"] : ["biceps"]);
  }
  if (/ecarte|pec deck|fly/.test(name)) return target(["chest"]);
  if (/couche|incline|poitrine|chest press|push.?up|pompes/.test(name)) return target(["chest"], ["triceps", "shoulders"]);
  if (/hip thrust|abduction|glute bridge|pont fessier/.test(name)) return target(["glutes"], /abduction/.test(name) ? [] : ["hamstrings"]);
  if (/deadlift|souleve de terre|\brdl\b/.test(name)) return target(["hamstrings", "glutes"], ["back"]);
  if (/squat|fente|step.?up|lunge/.test(name)) return target(["quads", "glutes"]);
  if (/leg extension/.test(name)) return target(["quads"]);
  if (/leg press|presse a cuisse/.test(name)) return target(["quads"], ["glutes"]);
  if (/mollet|calf|calves/.test(name)) return target(["calves"]);
  if (/abdo|crunch|gainage|planche|plank/.test(name)) return target(["core"]);
  return target([]);
}

function buildWeeklyMuscleReport(program = state.program, history = state.history, now = new Date()) {
  const start = getStartOfWeek(now);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  const groups = Object.fromEntries(Object.keys(WEEKLY_MUSCLES).map(key =>
    [key, { planned: 0, actual: 0, secondary: 0 }]));
  let planned = 0, actual = 0, unknownPlanned = 0, unknownActual = 0;
  const isWork = entry => entry && !isActivationEntry(entry)
    && !/echauffement|warm[- ]?up/i.test(String(entry.series || "").normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
  function add(entry, type) {
    // One history row equals one validated set, also for unilateral exercises.
    const { primary, secondary } = getWeeklyMuscleTargets(entry.exercise);
    if (type === "actual") {
      actual++;
      if (!primary.length) unknownActual++;
    } else {
      planned++;
      if (!primary.length) unknownPlanned++;
    }
    for (const key of new Set(primary)) groups[key][type]++;
    if (type === "actual") {
      for (const key of new Set(secondary)) if (!primary.includes(key)) groups[key].secondary++;
    }
  }
  for (const rows of Object.values(program || {})) {
    if (Array.isArray(rows)) for (const entry of rows) if (isWork(entry)) add(entry, "planned");
  }
  for (const entry of history || []) {
    const date = new Date(entry?.date);
    if (isWork(entry) && Number.isFinite(date.getTime()) && date >= start && date < end && date <= now
        && Number(entry.reps) > 0) add(entry, "actual");
  }
  return { groups, planned, actual, unknownPlanned, unknownActual, start, end };
}

function renderWeeklyMuscleSilhouette(groups, back = false) {
  // Use the actual Focus illustrations in their original pose and proportions.
  // Only the muscle-area tint changes; outlines, head, arms and shoes are the original artwork.
  const tone = key => {
    const row = groups[key];
    return row.actual ? (row.planned && row.actual >= row.planned ? "#65d3a0" : "#358b66")
      : row.secondary ? "#566f60" : "#303b36";
  };
  const id = "weekly-focus-" + (back ? "rear" : "front");
  const muscle = (key,d,originalHighlight=false) => '<path data-muscle="' + key + '" d="' + d
    + '" fill="' + tone(key) + '" fill-opacity="' + (originalHighlight ? .93 : .49)
    + '" stroke="#a9baa9" stroke-opacity=".14" stroke-width="1" stroke-linejoin="round"/>';
  const sym = (key,d,originalHighlight=false) => muscle(key,d,originalHighlight)
    + '<g transform="translate(630 0) scale(-1 1)">' + muscle(key,d,originalHighlight) + '</g>';
  const defs = '<defs><filter id="' + id + '-mono"><feColorMatrix type="saturate" values="0"/></filter></defs>';
  const base = '<image class="weekly-focus-original" href="./assets/exercise-' + (back ? 'legs' : 'push')
    + '.png" x="' + (back ? -627 : 0) + '" y="-627" width="1254" height="1254" filter="url(#' + id + '-mono)"/>';
  if (back) {
    const areas =
      muscle("shoulders","M252 116Q265 105 273 120Q275 140 269 155Q258 156 250 140Z") +
      muscle("shoulders","M316 116Q333 101 349 110Q369 121 366 142Q364 154 357 160Q342 155 333 143Q323 156 312 149Q304 137 316 116Z") +
      muscle("back","M276 106L294 90Q296 111 288 131L282 168L278 185Q270 169 263 158L274 143Z") +
      muscle("back","M304 98Q314 105 330 107Q311 117 307 135Q308 152 329 156L341 170L345 211Q321 207 301 209Q297 183 294 158Q289 127 304 98Z") +
      muscle("triceps","M246 145Q253 148 263 159L255 179Q250 192 237 190L239 168Z") +
      muscle("triceps","M336 151Q349 157 361 147L368 170Q373 191 369 206Q352 198 343 179Z") +
      muscle("glutes","M281 213Q296 209 305 219Q293 239 294 258Q286 274 268 265L265 250Q266 229 281 213Z") +
      muscle("glutes","M305 217Q327 207 346 216Q356 229 355 247Q345 272 319 272Q298 272 296 256Q292 236 305 217Z") +
      muscle("hamstrings","M267 272Q283 276 303 269L303 306Q298 329 281 350L265 357Q261 326 267 272Z") +
      muscle("hamstrings","M308 276Q333 277 355 261L356 301Q349 336 332 358L316 355Q306 320 308 276Z") +
      muscle("calves","M270 356Q286 353 284 389Q282 408 267 433L263 451L257 427Q245 405 250 384Q256 365 270 356Z",true) +
      muscle("calves","M329 358Q346 352 343 389Q342 412 327 436L323 451L315 432Q305 413 307 388Q314 368 329 358Z",true);
    return '<svg class="weekly-muscle-silhouette weekly-muscle-silhouette--original" viewBox="202 7 205 578" aria-hidden="true">' + defs + base + areas + '</svg>';
  }
  const areas =
    sym("shoulders","M228 108Q248 89 275 106L282 112Q269 113 257 124Q243 114 228 115Z",true) +
    sym("chest","M257 124Q272 114 290 112Q305 112 315 119L315 148Q306 158 286 155Q267 152 257 124Z") +
    sym("biceps","M158 117Q182 109 197 117Q214 108 231 114Q243 118 250 128Q231 137 210 136Q190 132 170 139L151 136Z") +
    sym("core","M277 160Q293 157 315 162L315 234Q288 237 278 230L273 205 269 183Z") +
    sym("quads","M272 241Q286 247 308 285L300 316Q290 346 278 360Q265 366 259 346Q249 322 252 301Q256 269 272 241Z") +
    sym("calves","M258 371Q266 375 276 365L281 387Q284 409 273 434Q263 456 260 482L243 487Q240 462 241 434Q234 403 246 384Z");
  return '<svg class="weekly-muscle-silhouette weekly-muscle-silhouette--original" viewBox="48 7 534 578" aria-hidden="true">' + defs + base + areas + '</svg>';
}

function renderWeeklyMuscleReport() {
  const report = buildWeeklyMuscleReport();
  const { groups, actual, planned } = report;
  const sunday = new Date(report.end);
  sunday.setDate(sunday.getDate() - 1);
  const short = date => date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  const marked = Object.values(groups).filter(row => row.actual || row.secondary).length;
  const rows = Object.entries(groups).map(([key,row]) => {
    const ratio = row.planned > 0 ? Math.min(100, 100 * row.actual / row.planned) : row.actual > 0 ? 100 : 0;
    const hint = row.secondary ? " · +" + row.secondary + " indirectes" : "";
    return '<div class="weekly-muscle-row"><div class="weekly-muscle-row__top"><strong>'
      + WEEKLY_MUSCLES[key] + '</strong><span class="weekly-muscle-row__value"><b>' + row.actual
      + '</b> / ' + row.planned + '</span></div><div class="weekly-muscle-track"><span style="width:'
      + ratio + '%"></span></div><small>' + (row.planned === 0 ? (row.actual ? "Hors programme" : "Non prévu") : row.actual >= row.planned ? "Prévu atteint" : "Séries directes")
      + hint + '</small></div>';
  }).join("");
  return '<article class="surface surface-pad weekly-muscle-report" aria-label="Bilan musculaire de la semaine">'
    + '<header class="weekly-muscle-head"><div><div class="label">Cette semaine · ' + short(report.start) + ' – ' + short(sunday)
    + '</div><h3 class="section-title">Bilan musculaire</h3></div><span class="weekly-muscle-tag">' + marked + '/10 zones</span></header>'
    + '<div class="weekly-muscle-summary"><strong>' + actual + '<span> / ' + planned + '</span></strong><div>Séries de travail enregistrées<small>Objectif du programme actuel</small></div></div>'
    + '<div class="weekly-muscle-map"><div>' + renderWeeklyMuscleSilhouette(groups) + '<span>Avant</span></div><div>'
    + renderWeeklyMuscleSilhouette(groups, true) + '<span>Arrière</span></div></div>'
    + '<div class="weekly-muscle-legend"><span><i style="background:#65d3a0"></i>Directes prévues atteintes</span><span><i style="background:#358b66"></i>Directes réalisées</span><span><i style="background:#566f60"></i>Indirectes seules</span><span><i style="background:#303b36"></i>Pas encore travaillé</span></div>'
    + (actual ? "" : '<p class="weekly-muscle-empty">Aucune série enregistrée cette semaine. La silhouette se colore au fil de tes séances sauvegardées.</p>')
    + '<div class="weekly-muscle-grid">' + rows + '</div>'
    + '<details class="weekly-muscle-help"><summary>Comment sont comptées les séries ?</summary><p>Du lundi au dimanche, seules les séries de travail enregistrées comptent. Les échauffements sont exclus. Un exercice unilatéral est compté une seule fois par série enregistrée. Les muscles secondaires sont affichés séparément, sans être ajoutés au total direct. Une série peut cibler plusieurs muscles : le total en haut compte chaque série une seule fois. La comparaison suit le programme actuel, même s’il a changé cette semaine.</p></details>'
    + (report.unknownActual || report.unknownPlanned ? '<p class="weekly-muscle-empty">Muscles non reconnus : ' + report.unknownActual + ' série(s) réalisée(s), ' + report.unknownPlanned + ' prévue(s). Elles restent dans le total global.</p>' : '')
    + '</article>';
}

function renderHistory() {
  if (state.historyDetailKey && getHistoryDetailEntries(state.historyDetailKey).length) {
    return renderHistoryDetail();
  }
  const section = sanitizeHistorySectionFilter(state.historySectionFilter);
  if (section !== "all") {
    return `
      <div class="stack-md elite-progress">
        <button class="button button--ghost button--compact elite-progress__back" data-action="open-history-section" data-history-section="all">‹ Mes progrès</button>
        ${renderHistoryOverview()}
      </div>`;
  }
  const cards = getHistoryOverviewCards();
  const week = getWeeklySessionCount();
  const count = getSessionCount();
  const backup = getBackupExportSnapshot();
  return `
    <section class="stack-md elite-progress">
      <button class="button button--ghost button--compact elite-progress__back" data-screen="dashboard">‹ Accueil</button>
      <article class="surface surface-pad elite-progress__hero">
        <div class="label">Entraînement</div>
        <h2 class="section-title">Mes progrès</h2>
        <p class="muted">Retrouve tes séances et les courbes de tes exercices.</p>
        <div class="elite-progress__stats">
          <div><strong>${week}</strong><span>7 derniers jours</span></div>
          <div><strong>${count}</strong><span>Séances au total</span></div>
        </div>
      </article>
      ${renderWeeklyMuscleReport()}
      <div class="stack-sm">
        <div class="elite-progress__between"><h3 class="section-title">Par type de séance</h3><button class="button button--ghost button--compact" data-action="open-history-section" data-history-section="records">Records</button></div>
        ${cards.length ? cards.map(card => `
          <button class="surface surface-pad elite-progress__row" type="button" data-action="open-history-detail" data-history-key="${escapeFocusText(card.key)}" data-accent-day="${escapeFocusText(card.day)}">
            <span class="elite-progress__mark" aria-hidden="true">${renderNavIcon("workout")}</span>
            <span><strong>${escapeFocusText(card.day)}</strong><small>Dernière séance : ${escapeFocusText(formatDate(card.lastDate))} · ${card.exerciseCount} exercice${card.exerciseCount > 1 ? "s" : ""}</small></span>
            <span class="elite-progress__arrow" aria-hidden="true">›</span>
          </button>`).join("") : `
            <article class="surface surface-pad stack-sm"><strong>Pas encore de séance enregistrée</strong><span class="muted">Ta première séance apparaîtra ici.</span><button class="button button--ghost button--compact" data-screen="workout">Ouvrir ma séance</button></article>`}
      </div>
      <details class="surface surface-pad elite-progress__details" aria-label="Copie de sauvegarde">
        <summary>Sauvegarde et restauration</summary>
        <div class="stack-sm elite-progress__shortcuts">
          <div class="muted">Dernier export : ${escapeFocusText(backup.lastExportLabel)}</div>
          <button type="button" class="button button--ghost button--compact" data-action="export-backup">Sauvegarder dans Fichiers</button>
          <button type="button" class="button button--ghost button--compact" data-action="open-backup-settings">Gérer mes sauvegardes</button>
        </div>
      </details>
    </section>
  `;
}

let lastRenderedPage = "";

function getNavigationPage() {
  switch (state.screen) {
    case "nutrition":
      return "nutrition:" + (window.EliteNutrition?.page() || "");
    case "plan":
      return JSON.stringify(["plan", state.planSection,
        state.planSection === "editor" ? state.programEditorDay : ""]);
    case "settings":
      return JSON.stringify(["settings", state.settingsSection]);
    case "history":
      return JSON.stringify(["history", state.historyDetailKey,
        state.historyDetailKey ? "" : state.historySectionFilter]);
    case "workout":
      return JSON.stringify(["workout", state.day]);
    default:
      return state.screen;
  }
}

function resetPageScroll() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
  if (root.scrollTop) root.scrollTop = 0;
}

function renderApp({ resetScroll = false } = {}) {
  prepareFixedLoadProgram();
  const nextPage = getNavigationPage();
  const pageChanged = nextPage !== lastRenderedPage;
  const enteringHome = pageChanged && nextPage === "dashboard";
  lastRenderedPage = nextPage;
  const isTimerEndingSoon = state.timer.active && state.timer.seconds > 0 && state.timer.seconds <= 5;
  const hideBottomNav = state.screen === "workout";
  const screenMeta = getScreenMeta();
  const timerButtonLabel = getTimerButtonLabel(screenMeta);
  const timerProgress = getTimerProgressRatio();
  const hasTimerProgress = getTimerTotalSeconds() > 0 && state.timer.seconds > 0;
  const navItems = getNavItems();

  root.innerHTML = `
    <div class="app-shell ${hideBottomNav ? "app-shell--focus" : ""} ${state.screen === "nutrition" && state.timer.seconds <= 0 ? "app-shell--nutrition" : ""}">
      <header class="app-header">
        <div class="app-width app-header__inner">
          <div class="app-header__identity">
            <div class="app-header__branding">
              <h1 class="brand">ELITE<span class="brand__accent">TRAIN</span></h1>
              <div class="screen-kicker">${screenMeta.kicker} - ${state.day}</div>
            </div>
            <div id="workout-feedback" class="workout-feedback" hidden>
              <span role="status" aria-live="polite" aria-atomic="true"></span>
              <span class="workout-feedback__hint" hidden>Dernière série</span>
              <button class="workout-feedback__undo" data-action="undo-validated-set"
                aria-label="Annuler la dernière série">Annuler</button>
            </div>
          </div>

          <div class="elite-header-actions">
          <button
            class="timer-button ${state.timer.active ? "is-active" : ""} ${isTimerEndingSoon ? "is-warning" : ""} ${hasTimerProgress ? "has-progress" : ""}"
            data-action="toggle-timer"
            aria-label="${getTimerAccessibleLabel()}"
            style="--timer-progress: ${timerProgress.toFixed(4)};"
          >
            <span class="timer-button__copy">
              <span class="timer-button__label">${timerButtonLabel}</span>
              <span class="timer-button__time mono">${formatTimer(state.timer.seconds)}</span>
            </span>
            <svg class="timer-button__ring" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
              <circle class="timer-button__ring-track" cx="16" cy="16" r="13"></circle>
              <circle class="timer-button__ring-fill" cx="16" cy="16" r="13" pathLength="100" transform="rotate(-90 16 16)"></circle>
            </svg>
          </button>
          ${hideBottomNav ? "" : `<button type="button" class="elite-settings-gear" data-screen="settings" aria-label="Réglages" title="Réglages">${renderNavIcon("settings")}</button>`}
          </div>
        </div>
      </header>

      ${renderPwaUpdateBanner()}

      <main class="app-width page">
        <div id="storage-warning" role="status" ${state.storageMeta.saveError ? "" : "hidden"}>${renderStorageWarning()}</div>
        ${renderBody()}
      </main>

      ${
        hideBottomNav
          ? ""
          : `
              <nav class="bottom-nav bottom-nav--simple" aria-label="Navigation principale">
                <div class="bottom-nav__inner">
                  ${navItems
                    .map(
                      (item) => `
                        <button class="nav-button ${state.screen === item.screen ? "is-active" : ""}" data-screen="${item.screen}" aria-label="${item.navLabel}">
                          <span class="nav-button__icon">${renderNavIcon(item.screen)}</span>
                          <span class="nav-button__label">${item.navLabel}</span>
                        </button>
                      `
                    )
                    .join("")}
                </div>
              </nav>
            `
      }

      ${!state.onboardingCompleted ? renderOnboardingOverlay() : ""}
      ${renderRestAlertOverlay()}
      ${renderProgramTemplatePreviewOverlay()}
      ${renderHistoryEditorOverlay()}
      ${renderProgramEntryEditorOverlay()}
      ${renderBackupPreview()}
    </div>
  `;

  if (enteringHome) root.querySelector(".session-hero .session-card__figure")?.classList.add("is-muscle-intro");
  bindEvents();
  if (state.screen === "nutrition") window.EliteNutrition?.bind(() => renderApp());
  const previewDialog = document.getElementById("backup-preview-dialog");
  if (previewDialog) {
    previewDialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeBackupPreview();
    });
    previewDialog.showModal();
  }
  syncWorkoutFeedbackUI();
  dismissBootSplash();
  if (resetScroll || pageChanged) resetPageScroll();
}

function getTimerAccessibleLabel() {
  return state.timer.seconds > 0
    ? `Repos : ${formatTimer(state.timer.seconds)}. ${state.timer.active ? "Mettre en pause" : "Reprendre"}`
    : "Pause ou reprise du timer";
}

function syncTimerButtonUI() {
  const timerButton = document.querySelector(".timer-button");
  if (!timerButton) return;

  const isTimerEndingSoon = state.timer.active && state.timer.seconds > 0 && state.timer.seconds <= 5;
  const screenMeta = getScreenMeta();
  const hasTimerProgress = getTimerTotalSeconds() > 0 && state.timer.seconds > 0;

  timerButton.className = `timer-button ${state.timer.active ? "is-active" : ""} ${
    isTimerEndingSoon ? "is-warning" : ""
  } ${hasTimerProgress ? "has-progress" : ""}`.trim();
  timerButton.setAttribute("aria-label", getTimerAccessibleLabel());
  timerButton.style.setProperty("--timer-progress", getTimerProgressRatio().toFixed(4));

  const label = timerButton.querySelector(".timer-button__label");
  const time = timerButton.querySelector(".timer-button__time");
  if (label) {
    label.textContent = getTimerButtonLabel(screenMeta);
  }
  if (time) {
    time.textContent = formatTimer(state.timer.seconds);
  }
}

document.addEventListener("keydown", (event) => {
  if (!state.exerciseSwapOpen || state.screen !== "workout") return;
  const dialog = document.querySelector('[aria-label="Remplacer l’exercice"][role="dialog"]');
  if (event.key === "Escape" && dialog) {
    event.preventDefault();
    dialog.querySelector('[data-action="close-exercise-swap"]')?.click();
  }
  if (event.key === "Tab" && dialog) {
    const buttons = [...dialog.querySelectorAll("button")];
    const edge = event.shiftKey ? buttons[0] : buttons.at(-1);
    if (document.activeElement === edge || !dialog.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? buttons.at(-1) : buttons[0])?.focus();
    }
  }
});
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
window.addEventListener("popstate", resetPageScroll);
window.addEventListener("pageshow", ({ persisted }) => { if (persisted) resetPageScroll(); });
restoreState();
renderApp();
registerServiceWorker();
setInterval(tickTimer, 1000);
window.addEventListener("focus", tickTimer);
window.addEventListener("storage", (event) => {
  if (event.key === null || event.key === STORAGE_KEY || event.key === STORAGE_BACKUP_KEY) {
    checkStorageBaseline();
  }
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    tickTimer();
  }
});
