import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  Camera,
  ChevronDown,
  Eye,
  EyeOff,
  ImageOff,
  Loader2,
  MapPin,
  Maximize2,
  Moon,
  Plus,
  Search,
  Sparkles,
  Sun,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import "./index.css";
import {
  POKEMON,
  findDexByName,
  formsFor,
  normalizeForm,
  pokemonByDex,
} from "./dexData";
// @ts-ignore - supplied local asset
import fulljhotoUrl from "./assets/2a596894abf80385-fulljhoto.webp";
// @ts-ignore - supplied local asset
import newbarkMapUrl from "./assets/newbark-map-header.webp";
// @ts-ignore - supplied local asset
import playerUrl from "./assets/d54c9832e7eb0e95-image_fe19f4c182d6.webp";
// @ts-ignore - supplied local asset
import jimmyUrl from "./assets/db9994bf9f085f64-image_80466b481469.webp";
// @ts-ignore - supplied local asset
import lyraUrl from "./assets/8df8da6c22700c58-image_eac710eddf8f.webp";
// @ts-ignore - supplied local asset
import marinaUrl from "./assets/8efce3a23c629e20-image_9c91c4ba7146.webp";
// @ts-ignore - supplied local asset
import profElmUrl from "./assets/fbe9a5ac330dc890-image_d7ea5b1e960f.webp";
// @ts-ignore - supplied local asset
import controlTowerUrl from "./assets/0200b7fa2aae363f-image_137b4bd41fa5.webp";
// @ts-ignore - supplied local asset
import airportTerminalUrl from "./assets/1f6f13bab00e99d9-image_0d856b14dcf3.webp";
// @ts-ignore - supplied local asset
import hangarUrl from "./assets/27285480f666ef75-image_3eadfc22cc40.webp";
// @ts-ignore - supplied local asset
import runwayUrl from "./assets/db51b92f4478bdfd-image_a4edf73c01ba.webp";
// @ts-ignore - supplied local asset
import route29GateUrl from "./assets/736669f0503fe337-image_9932852e7ab2.webp";
// @ts-ignore - supplied local asset
import cherryPokeMartUrl from "./assets/a734ee0effb57add-image_91831d7034c6.webp";
// @ts-ignore - supplied local asset
import cherrygroveHeaderUrl from "./assets/cherrygrove-map-header.webp";
// @ts-ignore
import route29HeaderUrl from "./assets/route29-map-header.webp";
// @ts-ignore
import route29WindmillHillUrl from "./assets/route29-windmill-hill.webp";
// @ts-ignore
import route29TurbinesUrl from "./assets/route29-windmill-turbines.webp";
// @ts-ignore
import route29GateNorthUrl from "./assets/route29-gate-north.webp";
// @ts-ignore
import route29GateSouthUrl from "./assets/route29-gate-south.webp";
// @ts-ignore
import route29Route26Url from "./assets/route29-route-26.webp";
// @ts-ignore
import route31HeaderUrl from "./assets/route31-map-header.webp";
// @ts-ignore
import route31BerryUrl from "./assets/route31-berry-man-house.webp";
// @ts-ignore
import route31MrPokemonUrl from "./assets/route31-mr-pokemon-house.webp";
// @ts-ignore
import route31PondUrl from "./assets/route31-pond.webp";
// @ts-ignore
import route31TallGrassUrl from "./assets/route31-tall-grass.webp";
/* The remaining Newbark place photos and all Cherrygrove photos are
   plain filename strings in the img field below (e.g.
   "trainer-school.webp"), rendered directly as the img src. */


/* ---------------------------------- data --------------------------------- */

type Region = "Western Jhoto" | "Eastern Jhoto" | "South East Jhoto";

type Area = {
  id: string;
  name: string;
  kind: "town" | "city" | "route" | "place";
  region?: Region;
};

const REGIONS: Region[] = ["Western Jhoto", "Eastern Jhoto", "South East Jhoto"];

const WESTERN_JHOTO = [
  "Violet City",
  "Ruins of Alph",
  "Sprout Tower",
  "Azalea Town",
  "Slowpoke Well",
  "Ilex Forest",
  "National Park",
  "Pokeathlon Dome",
  "Ecruteak City",
  "Bell Tower",
  "Bellchime Trail",
  "Burned Tower",
  "Goldenrod City",
  "Glitter Lighthouse",
  "Moomoo Farm",
  "Battle Tower",
  "Cliff Edge Gate",
  "Cianwood City",
  "Safari Zone",
  "Whirl Islands",
];

const EASTERN_JHOTO = [
  "Mahogany Town",
  "Lake of Rage",
  "Ice Path",
  "Mt. Mortar",
  "Cherrygrove City",
  "Mr. Pokemon's House",
  "New Bark Town",
  "Tohjo Falls",
  "Blackthorn City",
  "Dragon's Den",
  "Indigo Plateau",
  "Victory Road",
  "Silver Cave",
];

const SOUTH_EAST_JHOTO = [
  "Dark City",
  "Greenfield",
  "Sinjoh Ruins",
  "Aurora Highlands",
  "Dun Tower",
  "HeartSoul City",
  "Rocket Base of Jhoto",
  "Sealed Chambers",
  "Underground Cave",
  "Trainer Hill",
  "Teleporter",
  "Altomare",
  "Rocket Harbor",
  "Grand Conference Lab",
  "Emberfall Island",
  "Melemele Isle",
  "Akala Isle",
  "Ula'ula Isle",
  "Poni Isle",
];

const AREA_ID_OVERRIDES: Record<string, string> = {
  "New Bark Town": "newbark-town",
  "Cherrygrove City": "cherrygrove-city",
};

function toArea(name: string, region: Region): Area {
  return {
    id:
      AREA_ID_OVERRIDES[name] ??
      name
        .toLowerCase()
        .replace(/['.]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
    name,
    kind: name.endsWith(" City")
      ? "city"
      : name.endsWith(" Town")
        ? "town"
        : "place",
    region,
  };
}

const AREAS: Area[] = [
  ...WESTERN_JHOTO.map((name) => toArea(name, "Western Jhoto")),
  ...EASTERN_JHOTO.map((name) => toArea(name, "Eastern Jhoto")),
  ...SOUTH_EAST_JHOTO.map((name) => toArea(name, "South East Jhoto")),
];

const ROUTES: Area[] = Array.from({ length: 25 }, (_, i) => {
  const n = 26 + i;
  return { id: `route-${n}`, name: `Route ${n}`, kind: "route" as const };
});

const INDEX: Area[] = [...AREAS, ...ROUTES];

type GuideCard = {
  name: string;
  img?: string;
  /* Title + EN/TL only: no image and no Zoom label. */
  noImage?: boolean;
  en: string;
  tl: string;
};

const NEWBARK_TRAINERS: GuideCard[] = [
  {
    name: "Player",
    img: playerUrl,
    en: "Player is always joined by his partner Pikachu.",
    tl: "Laging kasama ni Player ang partner nyang si Pikachu.",
  },
  {
    name: "Jimmy",
    img: jimmyUrl,
    en: "An energetic young Trainer from Newbark Town who never backs down from a battle.",
    tl: "Isang masiglang batang Trainer mula Newbark Town na hindi umaatras sa laban.",
  },
  {
    name: "Vincent",
    img: "vincent.webp",
    en: "Jimmy's friendly rival — calm, clever, and always thinking one move ahead.",
    tl: "Jimmy's friendly rival, calm, smart, and always one step ahead in thinking.",
  },
  {
    name: "Casey",
    img: "casey.webp",
    en: "A cheerful Trainer with her Elekid and Chikorita, full of spirit and team pride.",
    tl: "A cheerful Trainer with her Elekid and Chikorita, full of energy and pride in her team.",
  },
  {
    name: "Lyra",
    img: lyraUrl,
    en: "A kind Trainer who explores Jhoto with her Azurill and Marill by her side.",
    tl: "Isang mabait na Trainer na naglalakbay sa Jhoto kasama ang Azurill at Marill niya.",
  },
  {
    name: "Marina",
    img: marinaUrl,
    en: "Top Coordinator Marina, a star performer from Newbark Town who shines on stage with her Pokemon.",
    tl: "Si Top Coordinator Marina, isang sikat na performer mula Newbark Town na nagniningning sa entablado kasama ang Pokemon niya.",
  },
  {
    name: "Prof. Elm (Inside the Lab)",
    img: profElmUrl,
    en: "Prof. Elm inside his laboratory, studying Pokemon eggs and helping new Trainers get started.",
    tl: "Prof. Elm inside his laboratory, studying Pokemon eggs and helping new Trainers get started.",
  },
];

const NEWBARK_PLACES: GuideCard[] = [
  {
    name: "Player House",
    img: "player-house.webp",
    en: "Player's home in Newbark Town, where every great Jhoto journey begins.",
    tl: "The Player's house in Newbark Town, where every great journey in Jhoto begins.",
  },
  {
    name: "Prof. Elm Laboratory",
    img: "prof-elm-lab.webp",
    en: "Prof. Elm's lab, where new Trainers receive their first Pokemon and Pokedex.",
    tl: "Prof. Elm's laboratory, where new Trainers receive their first Pokemon and Pokedex.",
  },
  {
    name: "Pokemon Center",
    img: "pokemon-center.webp",
    en: "Heal your Pokemon here for free and rest before heading back out on the road.",
    tl: "Heal your Pokemon here for free and rest before traveling again.",
  },
  {
    name: "Poke Mart",
    img: "pokemart.webp",
    en: "Buy Poke Balls, Potions, and other supplies for the journey ahead.",
    tl: "Buy Poke Balls, Potions, and other items for the journey ahead.",
  },
  {
    name: "Pokemon Trainer School",
    img: "trainer-school.webp",
    en: "Young Trainers learn the basics of battles, types, and caring for Pokemon here.",
    tl: "Young Trainers learn the basics of battling, types, and caring for Pokemon here.",
  },
  {
    name: "General Hospital",
    img: "general-hospital.webp",
    en: "The town hospital that looks after the people of Newbark Town.",
    tl: "The town hospital that takes care of the people of Newbark Town.",
  },
  {
    name: "Jimmy House",
    img: "jimmy-house.webp",
    en: "Jimmy's home, not far from Player House in the heart of town.",
    tl: "Jimmy's house, close to the Player House in the middle of town.",
  },
  {
    name: "Vincent House",
    img: "vincent-house.webp",
    en: "Vincent's home, where he plans his next battle strategy.",
    tl: "Vincent's house, where he plans his next battle strategy.",
  },
  {
    name: "Casey House",
    img: "casey-house.webp",
    en: "Casey's home, full of energy — just like Casey and her Pokemon.",
    tl: "Casey's house, full of energy, just like Casey and her Pokemon.",
  },
  {
    name: "Lyra House",
    img: "lyra-house.webp",
    en: "Lyra's cozy home, where Azurill and Marill love to play.",
    tl: "Lyra's bright and cozy house, where Azurill and Marill love to play.",
  },
  {
    name: "Marina House",
    img: "marina-house.webp",
    en: "Marina's home, where the Top Coordinator practices for her next contest.",
    tl: "Marina's house, where the Top Coordinator practices for her next contest.",
  },
  {
    name: "Tohjo Falls",
    img: "tohjo-falls.webp",
    en: "A roaring waterfall east of Newbark Town, on the way toward the Indigo Plateau.",
    tl: "Isang malakas na talon sa silangan ng Newbark Town, papunta sa Indigo Plateau.",
  },
];

const CHERRYGROVE_PLACES: GuideCard[] = [
  {
    name: "Sakura Garden",
    img: "sakura-garden.webp",
    en: "A garden of cherry blossoms where petals drift over the paths in the fragrant breeze.",
    tl: "A cherry blossom garden where petals float in the fragrant breeze.",
  },
  {
    name: "Pokemon Center",
    img: "cherrygrove-pokemon-center.webp",
    en: "Heal your Pokemon here for free and rest before heading to Route 30.",
    tl: "Heal your Pokemon here for free and rest before heading to Route 30.",
  },
  {
    name: "Lookout Hill",
    img: "lookout-hill.webp",
    en: "A hill by the sea with a wide view over Cherrygrove City and the water beyond.",
    tl: "A seaside hill with a wide view of Cherrygrove City and the water in the distance.",
  },
  {
    name: "Guide Gent's House",
    img: "guide-gent-house.webp",
    en: "Home of the kind Guide Gent, who shows new Trainers around the city.",
    tl: "Home of the kind Guide Gent, who shows new Trainers around the city.",
  },
  {
    name: "Berry Orchard",
    img: "berry-orchard.webp",
    en: "Rows of Berry trees where Trainers can pick fresh Berries for the road.",
    tl: "Rows of Berry trees where Trainers can pick fresh Berries for the trip.",
  },
  {
    name: "Poke Mart",
    img: cherryPokeMartUrl,
    en: "Buy Poke Balls, Potions, and other supplies for the journey ahead.",
    tl: "Buy Poke Balls, Potions, and other items for the journey ahead.",
  },
  {
    name: "Cherrygrove Airport",
    img: "cherrygrove-airport.webp",
    en: "The city's airport terminal, where flights arrive and depart from Cherrygrove.",
    tl: "The city's airport terminal, where flights arrive and depart from Cherrygrove.",
  },
  {
    name: "Control Tower",
    img: controlTowerUrl,
    en: "The airport control tower, where controllers guide planes safely in and out of Cherrygrove.",
    tl: "The airport control tower, where controllers guide planes safely in and out of Cherrygrove.",
  },
  {
    name: "Airport Terminal",
    img: airportTerminalUrl,
    en: "The main terminal building where passengers check in, wait, and board their flights.",
    tl: "The main terminal building where passengers check in, wait, and board their flights.",
  },
  {
    name: "Hangar",
    img: hangarUrl,
    en: "A large hangar where airplanes are parked, checked, and repaired between flights.",
    tl: "A large hangar where planes are parked, checked, and repaired between flights.",
  },
  {
    name: "Runway",
    img: runwayUrl,
    en: "The long runway where planes take off toward the sky and land back in Cherrygrove.",
    tl: "The long runway where planes take off into the sky and land back in Cherrygrove.",
  },
  {
    name: "Route 29 Gate",
    img: route29GateUrl,
    en: "The gate at the south of Cherrygrove City, where the road continues to Route 29 and Newbark Town.",
    tl: "The gate south of Cherrygrove City, where the road continues to Route 29 and Newbark Town.",
  },
];

const ROUTE29_PLACES: GuideCard[] = [
  { name: "Windmill Hill", img: route29WindmillHillUrl, en: "A grassy hill west of Route 29, topped by an old stone windmill.", tl: "" },
  { name: "Windmill Turbines", img: route29TurbinesUrl, en: "Three wind turbines standing on the hill northeast of Route 29.", tl: "" },
  { name: "Route 29 Gate (North)", img: route29GateNorthUrl, en: "The north gate of Route 29, where the road enters Cherrygrove City.", tl: "" },
  { name: "Route 29 Gate (South)", img: route29GateSouthUrl, en: "The south gate of Route 29, where the road enters Newbark Town.", tl: "" },
  { name: "Route 26", img: route29Route26Url, en: "The branch road east of Route 29, heading toward Tohjo Falls.", tl: "" },
];
const ROUTE31_PLACES: GuideCard[] = [
  { name: "Berrie Man House", img: route31BerryUrl, en: "A red-roof house beside the path, surrounded by Apricorn trees. Berrie Man gives the player an Apricorn Box here.", tl: "" },
  { name: "Mr. Pokemon House", img: route31MrPokemonUrl, en: "A dark-roof house in the northeast of Route 31, near the tall grass. Mr. Pokemon gives the player a Mystery Egg here.", tl: "" },
  { name: "Pond", img: route31PondUrl, en: "A small pond in the southwest of Route 31, beside the dirt path.", tl: "" },
  { name: "Tall Grass", img: route31TallGrassUrl, en: "A patch of tall grass in the center of Route 31, beside the signpost.", tl: "" },
];

/* --------------------- Full Jhoto map pins & labels ---------------------- */
/* Approximate [x, y] positions, in percent, over the map artwork. Every
   index area and route has exactly one point, so it can only ever get one
   pin and one label. */

const MAP_POINTS: Record<string, [number, number]> = {
  "violet-city": [38, 38],
  "ruins-of-alph": [35, 43],
  "sprout-tower": [39, 35],
  "azalea-town": [34, 63],
  "slowpoke-well": [33, 60],
  "ilex-forest": [30, 66],
  "national-park": [37, 45],
  "pokeathlon-dome": [35, 48],
  "ecruteak-city": [43, 31],
  "bell-tower": [45, 28],
  "bellchime-trail": [44, 30],
  "burned-tower": [42, 29],
  "goldenrod-city": [31, 54],
  "glitter-lighthouse": [21, 41],
  "moomoo-farm": [27, 47],
  "battle-tower": [24, 58],
  "cliff-edge-gate": [17, 59],
  "cianwood-city": [12, 63],
  "safari-zone": [8, 58],
  "whirl-islands": [20, 68],
  "mahogany-town": [56, 29],
  "lake-of-rage": [56, 17],
  "ice-path": [63, 24],
  "mt-mortar": [51, 27],
  "cherrygrove-city": [72, 47],
  "mr-pokemons-house": [70, 42],
  "newbark-town": [77, 52],
  "tohjo-falls": [83, 47],
  "blackthorn-city": [68, 24],
  "dragons-den": [69, 21],
  "indigo-plateau": [88, 29],
  "victory-road": [85, 35],
  "silver-cave": [91, 42],
  "dark-city": [79, 68],
  greenfield: [64, 62],
  "sinjoh-ruins": [48, 12],
  "aurora-highlands": [58, 8],
  "dun-tower": [86, 62],
  "heartsoul-city": [66, 72],
  "rocket-base-of-jhoto": [60, 68],
  "sealed-chambers": [52, 74],
  "underground-cave": [45, 70],
  "trainer-hill": [40, 74],
  teleporter: [34, 78],
  altomare: [24, 82],
  "rocket-harbor": [30, 86],
  "grand-conference-lab": [18, 88],
  "emberfall-island": [88, 78],
  "melemele-isle": [70, 88],
  "akala-isle": [78, 90],
  "ulaula-isle": [86, 88],
  "poni-isle": [94, 90],
  "route-26": [67, 41],
  "route-27": [60, 50],
  "route-28": [92, 51],
  "route-29": [66.5, 38],
  "route-30": [64, 29],
  "route-31": [59, 30],
  "route-32": [29, 20],
  "route-33": [20, 40],
  "route-34": [35, 16],
  "route-35": [38, 19],
  "route-36": [47, 21],
  "route-37": [52, 27],
  "route-38": [48, 33],
  "route-39": [56, 37],
  "route-40": [41, 63],
  "route-41": [31, 70],
  "route-42": [64, 20],
  "route-43": [74, 7],
  "route-44": [77, 14],
  "route-45": [89, 34],
  "route-46": [80, 33],
  "route-47": [10, 62],
  "route-48": [9, 57],
  "route-49": [10, 54],
  "route-50": [53, 74],
};

/* Label nudges (dx in map-width percent, dy in px from the point) that keep
   labels in crowded clusters apart instead of stacking on each other. */
const LABEL_OFFSETS: Record<string, { dx?: number; dy?: number }> = {
  /* Western Jhoto cluster: alternate above / below / beside the pin. */
  "violet-city": { dx: -3, dy: -32 },
  "ruins-of-alph": { dx: -4, dy: -24 },
  "sprout-tower": { dx: 3.5, dy: -8 },
  "azalea-town": { dx: 3, dy: 12 },
  "slowpoke-well": { dx: -3.5, dy: -10 },
  "ilex-forest": { dx: -2, dy: 12 },
  "national-park": { dx: 3.5, dy: -6 },
  "pokeathlon-dome": { dx: -3.5, dy: 10 },
  "ecruteak-city": { dy: 14 },
  "bell-tower": { dx: 3.5, dy: -24 },
  "bellchime-trail": { dx: 4, dy: 8 },
  "burned-tower": { dx: -4, dy: -24 },
  "goldenrod-city": { dy: 14 },
  "glitter-lighthouse": { dy: -32 },
  "moomoo-farm": { dx: 2, dy: 12 },
  "battle-tower": { dx: 3, dy: 10 },
  "cliff-edge-gate": { dy: -32 },
  "cianwood-city": { dy: 14 },
  "safari-zone": { dx: 1, dy: -32 },
  "whirl-islands": { dy: 14 },
  /* Eastern Jhoto. */
  "mahogany-town": { dy: 14 },
  "lake-of-rage": { dy: -32 },
  "ice-path": { dx: 3, dy: 12 },
  "mt-mortar": { dx: -3, dy: -28 },
  "cherrygrove-city": { dx: -2, dy: 14 },
  "mr-pokemons-house": { dx: -1, dy: -32 },
  "newbark-town": { dy: 14 },
  "tohjo-falls": { dx: 1, dy: -32 },
  "blackthorn-city": { dy: 14 },
  "dragons-den": { dx: 1, dy: -32 },
  "indigo-plateau": { dy: -32 },
  "victory-road": { dx: -2, dy: 12 },
  "silver-cave": { dx: -1, dy: 14 },
  /* South East Jhoto. */
  "dark-city": { dy: 14 },
  greenfield: { dx: -3, dy: -28 },
  "sinjoh-ruins": { dx: -2, dy: -32 },
  "aurora-highlands": { dy: -32 },
  "dun-tower": { dy: -32 },
  "heartsoul-city": { dy: 14 },
  "rocket-base-of-jhoto": { dx: -3, dy: -28 },
  "sealed-chambers": { dy: 14 },
  "underground-cave": { dy: -32 },
  "trainer-hill": { dy: 14 },
  teleporter: { dy: -32 },
  altomare: { dy: 14 },
  "rocket-harbor": { dx: 3, dy: 12 },
  "grand-conference-lab": { dx: 1, dy: 14 },
  "emberfall-island": { dy: -32 },
  "melemele-isle": { dy: 14 },
  "akala-isle": { dy: 14 },
  "ulaula-isle": { dy: 14 },
  "poni-isle": { dx: -2, dy: 14 },
  "route-29": { dx: 1.5, dy: 10 },
  "route-30": { dx: 2, dy: -24 },
  "route-31": { dx: -2, dy: 10 },
  "route-48": { dx: -2.5, dy: -6 },
  "route-49": { dx: -2.5, dy: -24 },
};

const MAP_ZOOMS = [1, 1.6, 2.4, 3.4];

function JhotoMap({
  selectedId,
  onSelect,
  onZoom,
}: {
  selectedId: string | null;
  onSelect: (area: Area) => void;
  onZoom: () => void;
}) {
  /* Pins and labels start hidden; each has its own toggle. The selected
     area always shows its one pin and one label, and no other area does
     unless the matching toggle is on. */
  const [showLabels, setShowLabels] = useState(false);
  const [showPins, setShowPins] = useState(false);
  const [zoomIdx, setZoomIdx] = useState(0);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const zoom = MAP_ZOOMS[zoomIdx];

  /* Keep the selected point in view inside the zoomed, scrollable map. */
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !selectedId) return;
    const point = MAP_POINTS[selectedId];
    if (!point) return;
    el.scrollTo({
      left: (point[0] / 100) * el.scrollWidth - el.clientWidth / 2,
      top: (point[1] / 100) * el.scrollHeight - el.clientHeight / 2,
      behavior: "smooth",
    });
  }, [selectedId, zoom]);

  /* Cities/towns first, then landmarks, then routes on top, so the small
     specific zones win clicks where zones overlap. */
  const zones = [...INDEX].sort((a, b) => {
    const rank = (area: Area) =>
      area.kind === "route" ? 2 : area.kind === "place" ? 1 : 0;
    return rank(a) - rank(b);
  });

  return (
    <section aria-label="Full Jhoto Map" className="mb-5">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setShowLabels((v) => !v)}
          aria-pressed={showLabels}
          className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-bold shadow-sm transition ${
            showLabels
              ? "border-[var(--primary)] bg-[var(--primary)] text-white"
              : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
          }`}
        >
          {showLabels ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
          {showLabels ? "Hide Labels" : "Show Labels"}
        </button>
        <button
          type="button"
          onClick={() => setShowPins((v) => !v)}
          aria-pressed={showPins}
          className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-bold shadow-sm transition ${
            showPins
              ? "border-[var(--primary)] bg-[var(--primary)] text-white"
              : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
          }`}
        >
          {showPins ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
          {showPins ? "Hide Pins" : "Show Pins"}
        </button>
        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoomIdx((i) => Math.max(0, i - 1))}
            disabled={zoomIdx === 0}
            aria-label="Zoom map out"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-sm disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="min-w-11 text-center text-sm font-bold text-[var(--ink)]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() =>
              setZoomIdx((i) => Math.min(MAP_ZOOMS.length - 1, i + 1))
            }
            disabled={zoomIdx === MAP_ZOOMS.length - 1}
            aria-label="Zoom map in"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-sm disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onZoom}
            className="flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-1.5 text-sm font-bold text-white shadow-sm"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
            Zoom
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="max-h-[80dvh] overflow-auto rounded-2xl border border-[var(--line)] bg-[var(--paper-2)] shadow-[0_10px_30px_rgba(30,43,35,0.18)]"
      >
        <div
          className="relative"
          style={{ width: `${zoom * 100}%` }}
        >
          <img
            src={fulljhotoUrl}
            alt="Full Jhoto Map"
            draggable={false}
            className="block h-auto w-full select-none"
          />

          {/* Clickable zones: always active, even with pins/labels hidden. */}
          {zones.map((area) => {
            const [x, y] = MAP_POINTS[area.id] ?? [50, 50];
            const size =
              area.kind === "route"
                ? { width: "4.2%", height: "6.5%" }
                : area.kind === "place"
                  ? { width: "6.5%", height: "9%" }
                  : { width: "8%", height: "11%" };
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => onSelect(area)}
                aria-label={`Open ${area.name} on the map`}
                aria-pressed={selectedId === area.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition hover:bg-white/25 hover:ring-2 hover:ring-white focus:outline-none focus-visible:bg-white/25 focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                style={{ left: `${x}%`, top: `${y}%`, ...size }}
              />
            );
          })}

          {/* One pin and one label per area; never duplicated. */}
          {INDEX.map((area) => {
            const [x, y] = MAP_POINTS[area.id] ?? [50, 50];
            const isSelected = selectedId === area.id;
            const pinVisible = showPins || isSelected;
            const labelVisible = showLabels || isSelected;
            if (!pinVisible && !labelVisible) return null;
            const offset = LABEL_OFFSETS[area.id] ?? {};
            const labelX = x + (offset.dx ?? 0);
            const labelDy =
              offset.dy ?? (y < 14 ? 12 : area.kind === "route" ? -24 : -32);
            const labelShift =
              labelX < 9 ? "-8%" : labelX > 91 ? "-92%" : "-50%";
            const labelText =
              area.kind === "route" && !isSelected
                ? `R${area.name.replace("Route ", "")}`
                : area.name;
            return (
              <span key={area.id} className="pointer-events-none">
                {pinVisible && (
                  <MapPin
                    aria-hidden="true"
                    fill="currentColor"
                    className={`absolute -translate-x-1/2 -translate-y-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] ${
                      isSelected
                        ? "z-30 h-8 w-8 text-[var(--accent)]"
                        : "z-20 h-5 w-5 text-[var(--accent)]"
                    }`}
                    style={{ left: `${x}%`, top: `${y}%` }}
                  />
                )}
                {labelVisible && (
                  <span
                    className={`absolute whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-extrabold leading-tight shadow sm:text-xs ${
                      isSelected
                        ? "z-40 border-[var(--ink)] bg-[var(--accent)] text-white"
                        : "z-20 border-[var(--ink)]/40 bg-white/95 text-[var(--ink)]"
                    }`}
                    style={{
                      left: `${labelX}%`,
                      top: `${y}%`,
                      transform: `translate(${labelShift}, ${
                        labelDy < 0 ? `calc(-100% + ${labelDy}px)` : `${labelDy}px`
                      })`,
                    }}
                  >
                    {labelText}
                  </span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- records API ------------------------------ */

type Period = "day" | "night" | "special";

type DexRowValue = {
  period: Period;
  name: string;
  dex: number;
  form: string;
  levelFrom: number;
  levelTo: number;
  encounterRate: number;
  method?: string;
  /* Progression requirement, separate from the Special method and
     available on every encounter type (Day / Night / Special). */
  reqBadges?: number;
  reqChampion?: boolean;
  reqPostGame?: boolean;
  reqKind?: "holiday" | "day" | "time";
  reqValue?: string;
  /* "Pokemon on your party": which Pokemon (or Egg, dex 0) triggers it. */
  triggerDex?: number;
  triggerName?: string;
  partyDexes?: number[];
  partyNames?: string[];
  triggers?: string[];
  extraDay?: string;
  extraTime?: string;
  /* Player Birthday holiday: month 1-12, day 1-31. */
  birthdayMonth?: number;
  birthdayDay?: number;
  /* Special Encounter only: true = static in overworld, false = grass/water. */
  staticEncounter?: boolean;
  specialCondition?: string;
};

type DexEntry = {
  id: string;
  value: {
    period: Period;
    name: string;
    dex?: number;
    form?: string;
    levelFrom?: number;
    levelTo?: number;
    encounterRate?: number;
    method?: string;
    reqBadges?: number;
    reqChampion?: boolean;
    reqPostGame?: boolean;
    /* Legacy: Specific Badge rows saved before Progression existed. */
    reqBadge?: number;
    reqKind?: "holiday" | "day" | "time";
    reqValue?: string;
    triggerDex?: number;
    triggerName?: string;
    partyDexes?: number[];
    partyNames?: string[];
    triggers?: string[];
    extraDay?: string;
    extraTime?: string;
    birthdayMonth?: number;
    birthdayDay?: number;
    staticEncounter?: boolean;
    specialCondition?: string;
    /* Legacy fields from older saved rows, migrated on read. */
    level?: string;
    rate?: number;
  };
};

async function api(action: string, args: Record<string, any>) {
  const key = "dexnav:" + args.collection;
  let rows:any[] = []; try { rows = JSON.parse(localStorage.getItem(key) || "[]"); if (!Array.isArray(rows)) rows = []; } catch { rows = []; }
  if (action === "records.list") return { records: rows };
  if (action === "records.create") { const r={id:Date.now().toString(36)+Math.random().toString(36).slice(2), value:args.value}; rows.push(r); localStorage.setItem(key,JSON.stringify(rows)); return r; }
  if (action === "records.replace") { const i=rows.findIndex((r:any)=>r.id===args.id); if(i>=0) rows[i]={id:args.id,value:args.value}; localStorage.setItem(key,JSON.stringify(rows)); return rows[i]; }
  if (action === "records.delete") { localStorage.setItem(key,JSON.stringify(rows.filter((r:any)=>r.id!==args.id))); return {deleted:true}; }
  throw new Error(action);
}

/* Each encounter area has its own separate Dex Nav data, keyed by area
   id, so rows added in one area never appear in another. Route 29 keeps
   its original collection name so its existing saved rows stay put. */
function dexCollectionFor(areaId: string): string {
  return areaId === "route-29"
    ? "dexnav_route29"
    : `dexnav_${areaId.replace(/-/g, "_")}`;
}

/* --------------------------------- pieces --------------------------------- */

function PokeballMark() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-7 w-7 shrink-0 overflow-hidden rounded-full border-2 border-[var(--ink)] bg-[var(--surface)]"
    >
      <span className="absolute inset-x-0 top-0 h-1/2 bg-[var(--accent)]" />
      <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--ink)]" />
      <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--ink)] bg-[var(--surface)]" />
    </span>
  );
}

function PhotoSlot({ label, tall = false }: { label: string; tall?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-[var(--line)] bg-[var(--paper-2)]/50 px-3 text-center ${
        tall ? "min-h-48 py-10" : "min-h-32 py-6"
      }`}
    >
      <ImageOff className="h-6 w-6 text-[var(--ink-soft)]" aria-hidden="true" />
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
        Photo slot — missing photo
      </p>
      <p className="font-display text-base font-bold leading-snug text-[var(--ink)] [overflow-wrap:anywhere]">
        {label}
      </p>
      <p className="flex items-center gap-1 text-xs text-[var(--ink-soft)]">
        <Camera className="h-3.5 w-3.5" aria-hidden="true" />
        Photo to be re-uploaded
      </p>
    </div>
  );
}

function GuideCardGrid({
  title,
  cards,
  onZoom,
}: {
  title: string;
  cards: GuideCard[];
  onZoom: (card: GuideCard) => void;
}) {
  return (
    <section aria-label={title}>
      <h2 className="font-display text-2xl font-bold text-[var(--ink)]">{title}</h2>
      <ul className="mt-4 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <li
            key={card.name}
            className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm"
          >
            {card.noImage ? null : card.img ? (
              <button
                type="button"
                onClick={() => onZoom(card)}
                aria-label={`Zoom photo: ${card.name}`}
                className="group relative block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                <img
                  src={card.img}
                  alt={card.name}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-[var(--ink)]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  Zoom
                </span>
              </button>
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[var(--primary)]/10 px-4 text-center">
                <MapPin className="h-8 w-8 text-[var(--primary)]" aria-hidden="true" />
                <p className="font-display text-lg font-bold text-[var(--primary-deep)] [overflow-wrap:anywhere]">
                  {card.name}
                </p>
                <p className="flex items-center gap-1 text-xs text-[var(--ink-soft)]">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  Photo to be re-uploaded
                </p>
              </div>
            )}
            <div className="p-3.5">
              <h3 className="font-display text-lg font-bold leading-snug text-[var(--ink)] [overflow-wrap:anywhere]">
                {card.name}
              </h3>
              <p className="mt-2 flex gap-2 text-sm leading-relaxed text-[var(--ink)]">
                <span className="mt-0.5 h-fit shrink-0 rounded bg-[var(--primary)] px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white">
                  EN
                </span>
                <span>{card.en}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function HeroPhoto({
  src,
  alt,
  onZoom,
  contain = false,
}: {
  src: string;
  alt: string;
  onZoom: () => void;
  contain?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onZoom}
      aria-label={`Zoom photo: ${alt}`}
      className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper-2)] text-left shadow-[0_10px_30px_rgba(30,43,35,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
    >
      <img
        src={src}
        alt={alt}
        className={
          contain
            ? "h-auto w-full object-contain"
            : "aspect-[16/9] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        }
      />
      <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-[var(--ink)]/85 px-3 py-1.5 text-xs font-semibold text-white">
        <ZoomIn className="h-4 w-4" aria-hidden="true" />
        Tap to zoom
      </span>
    </button>
  );
}

function Lightbox({
  src,
  alt,
  map,
  onClose,
}: {
  src: string;
  alt: string;
  map?: boolean;
  onClose: () => void;
}) {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const gesture = useRef<{ dist: number; scale: number; x: number; y: number; px: number; py: number } | null>(null);
  const clamp = (v: number) => Math.min(4, Math.max(1, Math.round(v * 100) / 100));
  const resetView = () => { setScale(1); setPos({ x: 0, y: 0 }); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${alt}`}
      className="fixed inset-0 z-[100] overflow-hidden bg-black pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
    >
      <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col items-center justify-center px-4">
        <div className="mb-3 flex w-full flex-wrap items-center justify-between gap-2">
          <p className="font-display text-lg font-bold text-white [overflow-wrap:anywhere]">
            {alt}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setScale((s) => clamp(s - 0.5))}
              disabled={scale <= 1}
              aria-label="Zoom out"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white disabled:opacity-40"
            >
              <ZoomOut className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="min-w-12 text-center text-sm font-semibold text-white">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setScale((s) => clamp(s + 0.5))}
              disabled={scale >= 3}
              aria-label="Zoom in"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white disabled:opacity-40"
            >
              <ZoomIn className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={resetView}
              className="h-10 rounded-full bg-white/10 px-3 text-sm font-semibold text-white"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo viewer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          className="flex max-h-[calc(100dvh-var(--safe-area-inset-top)-9rem)] w-full items-center justify-center overflow-hidden rounded-xl bg-black"
          style={{ touchAction: map ? "none" : "pan-x pan-y" }}
          onTouchStart={(e) => {
            if (!map) return;
            if (e.touches.length === 2) {
              const dx = e.touches[0].clientX - e.touches[1].clientX;
              const dy = e.touches[0].clientY - e.touches[1].clientY;
              gesture.current = { dist: Math.hypot(dx, dy), scale, x: pos.x, y: pos.y, px: (e.touches[0].clientX + e.touches[1].clientX) / 2, py: (e.touches[0].clientY + e.touches[1].clientY) / 2 };
            } else if (e.touches.length === 1) {
              gesture.current = { dist: 0, scale, x: pos.x, y: pos.y, px: e.touches[0].clientX, py: e.touches[0].clientY };
            }
          }}
          onTouchMove={(e) => {
            if (!map || !gesture.current) return;
            if (e.touches.length === 2 && gesture.current.dist > 0) {
              const dx = e.touches[0].clientX - e.touches[1].clientX;
              const dy = e.touches[0].clientY - e.touches[1].clientY;
              setScale(clamp(gesture.current.scale * (Math.hypot(dx, dy) / gesture.current.dist)));
              setPos({ x: gesture.current.x + ((e.touches[0].clientX + e.touches[1].clientX) / 2 - gesture.current.px), y: gesture.current.y + ((e.touches[0].clientY + e.touches[1].clientY) / 2 - gesture.current.py) });
            } else if (e.touches.length === 1 && scale > 1) {
              setPos({ x: gesture.current.x + (e.touches[0].clientX - gesture.current.px), y: gesture.current.y + (e.touches[0].clientY - gesture.current.py) });
            }
          }}
          onTouchEnd={() => { if (scale <= 1) setPos({ x: 0, y: 0 }); }}
          onMouseDown={(e) => { if (map && scale > 1) gesture.current = { dist: 0, scale, x: pos.x, y: pos.y, px: e.clientX, py: e.clientY }; }}
          onMouseMove={(e) => { if (map && gesture.current && e.buttons === 1 && scale > 1) setPos({ x: gesture.current.x + (e.clientX - gesture.current.px), y: gesture.current.y + (e.clientY - gesture.current.py) }); }}
        >
          <img
            src={src}
            alt={alt}
            draggable={false}
            onClick={() => { if (!map) setScale((v) => (v >= 3 ? 1 : clamp(v + 0.5))); }}
            onDoubleClick={() => { if (map) (scale > 1 ? resetView() : setScale(2)); }}
            style={map ? { transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})` } : { width: `${scale * 100}%` }}
            className={map ? "max-h-[calc(100dvh-var(--safe-area-inset-top)-9rem)] w-auto max-w-full cursor-grab select-none object-contain" : "mx-auto block h-auto max-w-none cursor-zoom-in object-contain"}
          />
        </div>
        <p className="mt-3 text-center text-xs text-white/70">
          {map ? "Pinch to zoom, drag to move in any direction. Double-tap to reset." : "Tap the photo or use + / \u2212 to zoom."}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------- Dex Nav --------------------------------- */

const PERIODS: { id: Period; label: string; icon: typeof Sun; tone: string }[] = [
  { id: "day", label: "Day Encounter", icon: Sun, tone: "var(--gold)" },
  { id: "night", label: "Night Encounter", icon: Moon, tone: "var(--night)" },
  { id: "special", label: "Special Encounter", icon: Sparkles, tone: "var(--accent)" },
];

/* Special Encounter methods: the Pokemon only appears when the chosen
   method is used. Shown in a compact scrollable dropdown, same style as
   the Form dropdown. Options are exactly these, in this order. */
const METHODS = [
  "Headbutt",
  "Rock Smash",
  "Fishing - Old Rod",
  "Fishing - Good Rod",
  "Fishing - Super Rod",
  "Surfing",
  "Using Honey",
  "Pokemon on your party",
  "Listening Pokegear Radio",
] as const;

/* Older saved rows used slightly different method names; map them onto
   the current exact names so they keep showing the right method. */
const LEGACY_METHODS: Record<string, string> = {
  Fishing: "Fishing - Old Rod",
  "Fishing (Old Rod)": "Fishing - Old Rod",
  "Fishing (Good Rod)": "Fishing - Good Rod",
  "Fishing (Super Rod)": "Fishing - Super Rod",
  "With Pokemon on your party": "Pokemon on your party",
};

/* Requirement choices for Special Encounter: every special method
   above (Headbutt, Listening Pokegear Radio, ...) plus Specific
   Date/Time. Badges / Champion / Post Game are NOT here — they live
   in the separate Progression requirement selector on every form. */
const REQUIREMENTS = [
  ...METHODS,
  "Specific Date/Time",
  "No Requirement",
] as const;

const HOLIDAYS = [
  "Christmas Dec 25",
  "New Year Jan 1",
  "Halloween Oct 31",
  "Valentine Feb 14",
  "Player Birthday",
  "Chinese New Year",
  "Pokemon Day Feb 27",
  "April Fools Apr 1",
  "Easter",
  "Mother's Day",
  "Father's Day",
  "Independence Day Jun 12",
  "Tanabata Jul 7",
] as const;

const MONTH_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

/* Player Birthday month/day, clamped to a real date (Feb 29 allowed). */
function clampBirthday(month: number, day: number): { month: number; day: number } {
  const m = clampInt(Number.isFinite(month) ? month : 1, 1, 12);
  const maxDay = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  return { month: m, day: clampInt(Number.isFinite(day) ? day : 1, 1, maxDay) };
}
const WEEK_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;
const DAY_TIMES = [
  "Midnight 12:00 AM-1:00 AM",
  "Morning 5:00 AM-11:00 AM",
  "Afternoon 11:00 AM-5:00 PM",
  "Evening 5:00 PM-8:00 PM",
  "Night 8:00 PM-5:00 AM",
] as const;

/* Older saved rows used the plain time names; map them to the ranges. */
const LEGACY_DAY_TIMES: Record<string, string> = {
  "Midnight 12:00 AM": DAY_TIMES[0],
  Morning: DAY_TIMES[1],
  Afternoon: DAY_TIMES[2],
  Evening: DAY_TIMES[3],
  Night: DAY_TIMES[4],
};

const METHOD_CONDITIONS: Record<string, string> = {
  "Using Honey": "Put Honey from your bag on a tree with a Pokemon encounter",
  Headbutt: "Using the move Headbutt on a tree with a Pokemon encounter",
  "Rock Smash": "Using the move Rock Smash on a breakable rock with a Pokemon encounter",
};

function isWaterMethod(method?: string): boolean {
  return method === "Surfing" || (method?.startsWith("Fishing") ?? false);
}

function normalizeMethod(method?: string): string {
  /* Legacy progression methods move to the Progression requirement
     (see parseEntry); the Special method itself becomes none. */
  if (
    method === "Specific Badge" ||
    method === "Champion" ||
    method === "Post Game"
  )
    return "No Requirement";
  if (method && (REQUIREMENTS as readonly string[]).includes(method))
    return method;
  if (method && LEGACY_METHODS[method]) return LEGACY_METHODS[method];
  return METHODS[0];
}

/* Chinese New Year date per year: [month index, day]. */
const CHINESE_NEW_YEAR: Record<number, [number, number]> = {
  2024: [1, 10], 2025: [0, 29], 2026: [1, 17], 2027: [1, 6],
  2028: [0, 26], 2029: [1, 13], 2030: [1, 3], 2031: [0, 23],
  2032: [1, 11], 2033: [0, 31], 2034: [1, 19], 2035: [1, 8],
  2036: [0, 28], 2037: [1, 15], 2038: [1, 4], 2039: [0, 24],
  2040: [1, 12], 2041: [1, 1], 2042: [0, 22], 2043: [1, 10],
  2044: [0, 30], 2045: [1, 17], 2046: [1, 6], 2047: [0, 26],
  2048: [1, 14], 2049: [1, 2], 2050: [0, 23],
};

/* Western Easter Sunday for a year: [month index, day] (computus). */
function easterSunday(year: number): [number, number] {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return [month - 1, day];
}

/* Day-of-month of the nth Sunday of a month (Mother's / Father's Day). */
function nthSundayDay(year: number, month: number, n: number): number {
  const firstWeekday = new Date(year, month, 1).getDay();
  return 1 + ((7 - firstWeekday) % 7) + (n - 1) * 7;
}

/* Specific Date/Time is active when the phone's date/time matches. */
function isDateTimeActive(
  kind: string | undefined,
  value: string | undefined,
  now: Date,
  birthdayMonth?: number,
  birthdayDay?: number,
): boolean {
  if (kind === "holiday") {
    if (value === "Player Birthday") {
      if (!birthdayMonth || !birthdayDay) return false;
      const b = clampBirthday(birthdayMonth, birthdayDay);
      return now.getMonth() === b.month - 1 && now.getDate() === b.day;
    }
    const year = now.getFullYear();
    const dates: Record<string, [number, number] | undefined> = {
      "Christmas Dec 25": [11, 25],
      "New Year Jan 1": [0, 1],
      "Halloween Oct 31": [9, 31],
      "Valentine Feb 14": [1, 14],
      "Chinese New Year": CHINESE_NEW_YEAR[year],
      "Pokemon Day Feb 27": [1, 27],
      "April Fools Apr 1": [3, 1],
      Easter: easterSunday(year),
      "Mother's Day": [4, nthSundayDay(year, 4, 2)],
      "Father's Day": [5, nthSundayDay(year, 5, 3)],
      "Independence Day Jun 12": [5, 12],
      "Tanabata Jul 7": [6, 7],
    };
    const d = value ? dates[value] : undefined;
    return !!d && now.getMonth() === d[0] && now.getDate() === d[1];
  }
  if (kind === "day") return WEEK_DAYS[now.getDay()] === value;
  if (kind === "time") {
    const h = now.getHours();
    if (value?.startsWith("Midnight")) return h === 0;
    if (value?.startsWith("Morning")) return h >= 5 && h < 11;
    if (value?.startsWith("Afternoon")) return h >= 11 && h < 17;
    if (value?.startsWith("Evening")) return h >= 17 && h < 20;
    if (value?.startsWith("Night")) return h >= 20 || h < 5;
  }
  return false;
}

type EditorDraft = {
  dex: number | null;
  form: string;
  levelFrom: string;
  levelTo: string;
  rate: string;
  method: string;
  reqBadges: number;
  reqChampion: boolean;
  reqPostGame: boolean;
  reqKind: "holiday" | "day" | "time";
  reqValue: string;
  /* Trigger Pokemon for "Pokemon on your party": dex number, 0 = Egg. */
  triggerDex: number;
  partyCount: number;
  partyDexes: number[];
  birthdayMonth: string;
  birthdayDay: string;
  staticEncounter: boolean;
  specialCondition: string;
  specialConditionOn: boolean;
  triggerPartyOn: boolean;
  triggerRadioOn: boolean;
  triggerDateOn: boolean;
  extraDay: string;
  extraTime: string;
};

function clampInt(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.trunc(value)));
}

/* Normalize a saved row (including legacy rows) into the current shape:
   Pokemon/form kept, level parsed to From-To, encounter rate defaulted
   when missing, condition taken from its Day/Night/Special section. */
function parseEntry(entry: DexEntry): DexRowValue {
  const rawDex =
    entry.value.dex != null
      ? Math.trunc(Number(entry.value.dex))
      : findDexByName(entry.value.name);
  const dex =
    rawDex != null && Number.isFinite(rawDex) && rawDex >= 1 && rawDex <= 1103
      ? rawDex
      : (findDexByName(entry.value.name) ?? 1);
  let levelFrom = Number(entry.value.levelFrom);
  let levelTo = Number(entry.value.levelTo);
  if (!Number.isFinite(levelFrom) || !Number.isFinite(levelTo)) {
    const nums = (entry.value.level ?? "").match(/\d+/g)?.map(Number) ?? [];
    levelFrom = nums[0] ?? 2;
    levelTo = nums[1] ?? nums[0] ?? 2;
  }
  levelFrom = clampInt(levelFrom, 2, 100);
  levelTo = clampInt(levelTo, 2, 100);
  if (levelTo < levelFrom) [levelFrom, levelTo] = [levelTo, levelFrom];
  const rawRate = Number(entry.value.encounterRate ?? entry.value.rate);
  const rawMethod = entry.value.method;
  const method =
    entry.value.period === "special" ? normalizeMethod(rawMethod) : undefined;
  /* Progression requirement: new fields, or migrated from a legacy
     Specific Badge / Champion / Post Game Special method. */
  const reqBadgesRaw = Number(
    entry.value.reqBadges ??
      (rawMethod === "Specific Badge" ? entry.value.reqBadge : undefined),
  );
  const reqBadges = Number.isFinite(reqBadgesRaw)
    ? clampInt(reqBadgesRaw, 0, 8)
    : 0;
  const reqChampion =
    entry.value.reqChampion === true || rawMethod === "Champion";
  const reqPostGame =
    entry.value.reqPostGame === true || rawMethod === "Post Game";
  const reqKind =
    (method === "Specific Date/Time" || entry.value.triggers?.includes("date"))
      ? (entry.value.reqKind ?? "holiday")
      : undefined;
  let reqValue: string | undefined;
  if (method === "Specific Date/Time" || entry.value.triggers?.includes("date")) {
    const saved = entry.value.reqValue ?? "";
    if (reqKind === "time") {
      reqValue =
        LEGACY_DAY_TIMES[saved] ??
        ((DAY_TIMES as readonly string[]).includes(saved) ? saved : DAY_TIMES[0]);
    } else if (reqKind === "day") {
      reqValue = (WEEK_DAYS as readonly string[]).includes(saved)
        ? saved
        : WEEK_DAYS[0];
    } else {
      reqValue = (HOLIDAYS as readonly string[]).includes(saved)
        ? saved
        : HOLIDAYS[0];
    }
  }
  /* Trigger Pokemon (0 = Egg) for "Pokemon on your party" rows. */
  let triggerDex: number | undefined;
  if (method === "Pokemon on your party") {
    const rawTrigger = Number(entry.value.triggerDex);
    if (
      entry.value.triggerDex != null &&
      Number.isFinite(rawTrigger) &&
      rawTrigger >= 0 &&
      rawTrigger <= POKEMON.length
    ) {
      triggerDex = Math.trunc(rawTrigger);
    } else if (entry.value.triggerName === "Egg") {
      triggerDex = 0;
    } else if (entry.value.triggerName) {
      triggerDex = findDexByName(entry.value.triggerName) ?? undefined;
    }
  }
  const triggerName =
    triggerDex === 0
      ? "Egg"
      : triggerDex
        ? pokemonByDex(triggerDex).label
        : method === "Pokemon on your party"
          ? entry.value.triggerName
          : undefined;
  const birthday =
    method === "Specific Date/Time" &&
    reqKind === "holiday" &&
    reqValue === "Player Birthday"
      ? clampBirthday(
          Number(entry.value.birthdayMonth) || 1,
          Number(entry.value.birthdayDay) || 1,
        )
      : null;
  return {
    period: entry.value.period,
    name: pokemonByDex(dex).name,
    dex,
    form: normalizeForm(dex, entry.value.form),
    levelFrom,
    levelTo,
    encounterRate: Number.isFinite(rawRate) ? clampInt(rawRate, 1, 99) : 10,
    method,
    reqBadges,
    reqChampion,
    reqPostGame,
    reqKind,
    reqValue,
    triggerDex,
    triggerName,
    birthdayMonth: birthday?.month,
    birthdayDay: birthday?.day,
    staticEncounter:
      entry.value.period === "special" && !isWaterMethod(method)
        ? entry.value.staticEncounter === true
        : undefined,
    partyDexes: (method === "Pokemon on your party" || entry.value.triggers?.includes("party")) ? (Array.isArray(entry.value.partyDexes) && entry.value.partyDexes.length ? entry.value.partyDexes.slice(0,6) : triggerDex != null ? [triggerDex] : []) : undefined,
    partyNames: (method === "Pokemon on your party" || entry.value.triggers?.includes("party")) ? (Array.isArray(entry.value.partyDexes) && entry.value.partyDexes.length ? entry.value.partyDexes.slice(0,6).map((d:number)=>d===0?"Egg":pokemonByDex(d).label) : triggerName ? [triggerName] : []) : undefined,
    triggers: entry.value.period === "special" ? entry.value.triggers : undefined,
    extraDay: entry.value.extraDay,
    extraTime: entry.value.extraTime,
    specialCondition:
      entry.value.period === "special" && (entry.value.staticEncounter === true || method === "Pokemon on your party" || method === "Listening Pokegear Radio" || method === "Specific Date/Time" || (entry.value.triggers?.length ?? 0) > 0) && !isWaterMethod(method)
        ? (entry.value.specialCondition ?? "")
        : undefined,
  };
}

/* Literal "#number Name" only, e.g. "#1026 Trxatu": no source/game
   label is ever added. A non-Normal form follows the name
   ("#0019 Rattata Alolan"), or stands in for it when the form already
   carries the species name ("#0025 Surfing Pikachu"). */
function displayName(row: { dex: number; name: string; form: string }): string {
  const label = `#${String(row.dex).padStart(4, "0")} ${row.name}`;
  if (!row.form || row.form === "Normal") return label;
  if (row.form.includes(row.name)) {
    return `#${String(row.dex).padStart(4, "0")} ${row.form}`;
  }
  return `${label} ${row.form}`;
}

function conditionLabel(row: any): string {
  if (row.period === "day") return "Day only";
  if (row.period === "night") return "Night only";
  const parts: string[] = [];
  const party = row.method === "Pokemon on your party" || row.triggers?.includes("party");
  const radio = row.method === "Listening Pokegear Radio" || row.triggers?.includes("radio");
  const date = row.method === "Specific Date/Time" || row.triggers?.includes("date");
  if (!party && !radio && !date) return row.method ?? METHODS[0];
  if (row.method && !["Pokemon on your party","Listening Pokegear Radio","Specific Date/Time"].includes(row.method)) parts.push(row.method);
  if (party) parts.push(row.partyNames?.length ? `Pokemon on your party (${row.partyNames.length}): ${row.partyNames.join(", ")}` : "Pokemon on your party");
  if (radio) parts.push("Listening Pokegear Radio");
  if (date) {
    if (row.reqValue === "Player Birthday" && row.birthdayMonth && row.birthdayDay) { const b=clampBirthday(row.birthdayMonth,row.birthdayDay); parts.push(`Player Birthday · ${MONTH_SHORT[b.month-1]} ${b.day}`); }
    else if (row.reqValue) parts.push(row.reqValue);
    if (row.extraDay) parts.push(row.extraDay);
    if (row.extraTime) parts.push(row.extraTime);
  }
  return parts.join(" · ");
}

function staticLabel(on?: boolean): string {
  return on ? "Static: ON" : "Static: OFF";
}

/* Progression requirement label, shown on the entry whenever any part
   is set, combined when several are set, e.g.
   "Requirement: 5 Badges · Champion · Post Game".
   Display label only: it never hides or filters an entry.
   Null when nothing is set. */
function progressionLabel(row: {
  reqBadges?: number;
  reqChampion?: boolean;
  reqPostGame?: boolean;
}): string | null {
  const parts: string[] = [];
  if (row.reqBadges && row.reqBadges > 0)
    parts.push(`${row.reqBadges} ${row.reqBadges === 1 ? "Badge" : "Badges"}`);
  if (row.reqChampion) parts.push("Champion");
  if (row.reqPostGame) parts.push("Post Game");
  return parts.length > 0 ? `Requirement: ${parts.join(" · ")}` : null;
}

const PERIOD_RANK: Record<Period, number> = { day: 0, night: 1, special: 2 };

/* The scrollable Pokemon list shows one 60-Pokemon window in dex order,
   starting at the first search match (or #0001 with no search), e.g.
   searching Pikachu starts at #0025-#0084 and starting at #1084 shows
   #1084-#1103 (20 Pokemon). The window then slides BOTH ways: scrolling
   near the top shifts it back to earlier Pokemon, scrolling near the
   bottom shifts it forward to later Pokemon, with the panel scroll
   position adjusted so the Pokemon on screen do not jump. Hard stops
   at both ends — #0001 Bulbasaur at the top, #1103 Zapmolcuno at the
   bottom — and it never wraps around in either direction. */
const POKEMON_WINDOW_SIZE = 60;
/* Pokemon loaded per slide when scrolling near either edge. */
const POKEMON_WINDOW_SHIFT = 20;

function cleanPokemonSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

/* Dex number the 60-window starts at, or null when nothing matches. */
function pokemonWindowStart(rawQuery: string): number | null {
  const q = rawQuery.trim().toLowerCase().replace(/^#/, "").trim();
  if (!q) return 1;
  /* Dex number search: "25", "0025", "#0025", or "#0025 Pikachu". */
  const dexMatch = q.match(/^(\d{1,4})(?:\s.*)?$/);
  if (dexMatch) {
    const n = parseInt(dexMatch[1], 10);
    return n >= 1 && n <= POKEMON.length ? n : null;
  }
  const cleaned = cleanPokemonSearch(q);
  if (!cleaned) return 1;
  /* An exact literal name wins first, so "Trxatu" starts at #1026,
     "Essence" at #1048, and "Dun" at #1045 instead of Dunsparce. */
  const exact = POKEMON.find((p) => cleanPokemonSearch(p.name) === cleaned);
  if (exact) return exact.dex;
  const startsWith = POKEMON.find((p) =>
    cleanPokemonSearch(p.name).startsWith(cleaned),
  );
  if (startsWith) return startsWith.dex;
  const includes = POKEMON.find((p) =>
    cleanPokemonSearch(p.name).includes(cleaned),
  );
  return includes ? includes.dex : null;
}

function PokemonPicker({
  dex,
  fallbackName,
  label,
  onSelect,
  includeEgg = false,
}: {
  dex: number | null;
  fallbackName?: string;
  label: string;
  onSelect: (dex: number) => void;
  /* Trigger Pokemon picker only: "Egg" is an extra option (dex 0). */
  includeEgg?: boolean;
}) {
  const [query, setQuery] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const lastScrollTopRef = useRef(0);
  /* Scroll adjustment to apply right after a slide, so the Pokemon on
     screen stay exactly where they were (no jump). */
  const pendingAdjustRef = useRef<number | null>(null);
  const touchYRef = useRef<number | null>(null);
  const currentLabel =
    includeEgg && dex === 0
      ? "Egg"
      : dex
        ? pokemonByDex(dex).label
        : (fallbackName ?? "");
  /* A new search resets the window to start at its first match (or
     #0001 with no search); scrolling then slides that window up/down. */
  const searchStartDex = pokemonWindowStart(query ?? "");
  const [windowStart, setWindowStart] = useState<number | null>(1);
  const [prevQuery, setPrevQuery] = useState<string | null>(null);
  if (query !== prevQuery) {
    setPrevQuery(query);
    setWindowStart(searchStartDex);
  }
  /* At most these 60 rows are rendered, inside #0001-#1103 only. */
  const shown =
    windowStart == null
      ? []
      : POKEMON.slice(
          windowStart - 1,
          Math.min(windowStart - 1 + POKEMON_WINDOW_SIZE, POKEMON.length),
        );
  const endDex = shown[shown.length - 1]?.dex;
  const fmtDex = (d: number) => `#${String(d).padStart(4, "0")}`;
  const windowHint =
    windowStart != null && endDex != null
      ? `${shown.length} Pokemon · ${fmtDex(windowStart)}-${fmtDex(endDex)}`
      : null;

  /* Egg sits at the top of the Trigger Pokemon list; it stays visible
     while the search could still match "Egg". */
  const eggQuery = cleanPokemonSearch(query ?? "");
  const eggVisible =
    includeEgg && (!eggQuery || "egg".startsWith(eggQuery));

  /* After a slide, shift the scroll position by the rows added/removed
     above, before paint, so the visible Pokemon do not move. */
  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!el || pendingAdjustRef.current == null) return;
    el.scrollTop += pendingAdjustRef.current;
    pendingAdjustRef.current = null;
    lastScrollTopRef.current = el.scrollTop;
  }, [windowStart]);

  /* A new search (or reopening) puts its first Pokemon at the top. When
     earlier Pokemon exist, start a few px down instead of exactly at
     the top, so scrolling up is possible right away and loads them. */
  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!open || !el) return;
    el.scrollTop = searchStartDex != null && searchStartDex > 1 ? 8 : 0;
    lastScrollTopRef.current = el.scrollTop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, query]);

  function rowHeight(): number {
    return (
      panelRef.current?.querySelector<HTMLElement>("[data-pokemon-row]")
        ?.offsetHeight || 36
    );
  }

  /* Slide back to earlier Pokemon; hard stop at #0001, never wraps.
     A short end window (e.g. #1084-#1103) first expands to a full
     60 (#1044-#1103), then slides 20 at a time. */
  function shiftWindowBack() {
    if (windowStart == null || windowStart <= 1) return;
    const currentEnd = Math.min(
      windowStart + POKEMON_WINDOW_SIZE - 1,
      POKEMON.length,
    );
    let target = windowStart - POKEMON_WINDOW_SHIFT;
    if (currentEnd - windowStart + 1 < POKEMON_WINDOW_SIZE) {
      target = Math.min(target, currentEnd - POKEMON_WINDOW_SIZE + 1);
    }
    target = Math.max(1, target);
    if (target >= windowStart) return;
    pendingAdjustRef.current = (windowStart - target) * rowHeight();
    setWindowStart(target);
  }

  /* Slide forward to later Pokemon; hard stop with #1103 at the
     bottom (#1044-#1103), never wraps back to #0001. */
  function shiftWindowForward() {
    const maxStart = POKEMON.length - POKEMON_WINDOW_SIZE + 1;
    if (windowStart == null || windowStart >= maxStart) return;
    const target = Math.min(windowStart + POKEMON_WINDOW_SHIFT, maxStart);
    pendingAdjustRef.current = -(target - windowStart) * rowHeight();
    setWindowStart(target);
  }

  /* Scrolling near the top loads earlier Pokemon, near the bottom
     loads later ones. Direction matters: the programmatic scroll
     adjustments above must not trigger a slide back the other way. */
  function handlePanelScroll() {
    const el = panelRef.current;
    if (!el) return;
    const scrollTop = el.scrollTop;
    const prev = lastScrollTopRef.current;
    lastScrollTopRef.current = scrollTop;
    if (scrollTop === prev) return;
    const nearEdge = rowHeight() * 10;
    if (scrollTop < prev && scrollTop < nearEdge) {
      shiftWindowBack();
    } else if (
      scrollTop > prev &&
      el.scrollHeight - scrollTop - el.clientHeight < nearEdge
    ) {
      shiftWindowForward();
    }
  }

  function pick(nextDex: number) {
    onSelect(Math.trunc(Number(nextDex)));
    setQuery(null);
    setOpen(false);
  }

  return (
    <div className="relative min-w-0">
      <input
        value={query ?? currentLabel}
        placeholder={currentLabel || "Search Pokemon…"}
        aria-label={label}
        autoComplete="off"
        onFocus={() => {
          setQuery("");
          setOpen(true);
        }}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onBlur={() => {
          setOpen(false);
          setQuery(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && includeEgg && eggQuery === "egg") {
            e.preventDefault();
            pick(0);
            e.currentTarget.blur();
          } else if (e.key === "Enter" && searchStartDex != null) {
            e.preventDefault();
            pick(searchStartDex);
            e.currentTarget.blur();
          } else if (e.key === "Escape") {
            setOpen(false);
            setQuery(null);
            e.currentTarget.blur();
          }
        }}
        className="h-10 w-full min-w-0 rounded-lg border border-[var(--line)] bg-white py-2 pl-2.5 pr-8 text-sm font-semibold text-[var(--ink)] placeholder:font-normal placeholder:text-[var(--ink-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
      />
      <ChevronDown
        className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-soft)]"
        aria-hidden="true"
      />
      {open && (
        <div
          ref={panelRef}
          onScroll={handlePanelScroll}
          onWheel={(e) => {
            /* At a hard edge the panel cannot scroll further, so a
               wheel tick there still slides the window (e.g. starting
               at #1103, where the short list does not overflow). */
            const el = panelRef.current;
            if (!el) return;
            if (e.deltaY < 0 && el.scrollTop <= 0) shiftWindowBack();
            else if (
              e.deltaY > 0 &&
              el.scrollTop + el.clientHeight >= el.scrollHeight - 1
            ) {
              shiftWindowForward();
            }
          }}
          onTouchStart={(e) => {
            touchYRef.current = e.touches[0]?.clientY ?? null;
          }}
          onTouchMove={(e) => {
            /* Same for touch: swiping down at the very top (or on a
               list too short to scroll) loads earlier Pokemon. */
            const el = panelRef.current;
            const y = e.touches[0]?.clientY;
            if (!el || y == null || touchYRef.current == null) return;
            if (y - touchYRef.current > 24 && el.scrollTop <= 0) {
              touchYRef.current = y;
              shiftWindowBack();
            }
          }}
          className="mt-1 max-h-[280px] overflow-y-auto overscroll-contain rounded-xl border border-[var(--line)] bg-white shadow-sm"
        >
          {shown.length === 0 && !eggVisible ? (
            <p className="px-3 py-2.5 text-sm text-[var(--ink-soft)]">
              No Pokemon matches.
            </p>
          ) : (
            <>
              {windowHint && (
                <p className="sticky top-0 z-10 border-b border-[var(--line)] bg-white px-3 py-2 text-xs font-extrabold tracking-wide text-[var(--ink-soft)]">
                  {windowHint}
                </p>
              )}
              {eggVisible && (
                <button
                  type="button"
                  data-pokemon-row=""
                  aria-label="Egg"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    pick(0);
                  }}
                  className={`block w-full px-3 py-2 text-left text-sm text-[var(--ink)] hover:bg-[var(--primary)]/10 ${
                    dex === 0 ? "bg-[var(--primary)]/10 font-bold" : ""
                  }`}
                >
                  Egg
                </button>
              )}
              {shown.map((p) => (
                <button
                  key={p.dex}
                  type="button"
                  data-pokemon-row=""
                  onMouseDown={(e) => {
                    e.preventDefault();
                    pick(p.dex);
                  }}
                  className={`block w-full px-3 py-2 text-left text-sm text-[var(--ink)] hover:bg-[var(--primary)]/10 ${
                    p.dex === dex ? "bg-[var(--primary)]/10 font-bold" : ""
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* Shared state so only one Form dropdown is open at a time across every
   Add row and saved row in Day / Night / Special. */
const FormDropdownContext = createContext<{
  openFormId: string | null;
  setOpenFormId: (id: string | null) => void;
}>({ openFormId: null, setOpenFormId: () => {} });

function EditorFields({
  draft,
  contextLabel,
  showMethod,
  onChange,
  trailing,
}: {
  draft: EditorDraft;
  contextLabel: string;
  showMethod: boolean;
  onChange: (next: EditorDraft) => void;
  trailing: ReactNode;
}) {
  const dexId = draft.dex != null ? Math.trunc(Number(draft.dex)) : null;
  const forms = dexId ? formsFor(dexId) : ["Normal"];
  /* Selected form is always one of this Pokemon's real forms (legacy
     short names like "Mega" map to "Mega Venusaur", never to Normal). */
  const selectedForm = dexId ? normalizeForm(dexId, draft.form) : forms[0];
  const reqOptions: readonly string[] =
    draft.reqKind === "holiday"
      ? HOLIDAYS
      : draft.reqKind === "day"
        ? WEEK_DAYS
        : DAY_TIMES;
  const reqKindLabel =
    draft.reqKind === "holiday"
      ? "Holiday"
      : draft.reqKind === "day"
        ? "Day"
        : "Time";
  const fieldLabel =
    "mb-1 block text-[11px] font-extrabold uppercase tracking-[0.1em] text-[var(--ink-soft)]";
  const formId = useId();
  const methodId = useId();
  const reqId = useId();
  const { openFormId, setOpenFormId } = useContext(FormDropdownContext);
  const formOpen = openFormId === formId;
  const methodOpen = openFormId === methodId;
  const reqOpen = openFormId === reqId;
  const formRef = useRef<HTMLDivElement | null>(null);
  const formPanelRef = useRef<HTMLDivElement | null>(null);
  const methodRef = useRef<HTMLDivElement | null>(null);
  const methodPanelRef = useRef<HTMLDivElement | null>(null);
  const reqRef = useRef<HTMLDivElement | null>(null);
  const reqPanelRef = useRef<HTMLDivElement | null>(null);

  /* While open: tap outside or Escape closes without changing the form,
     and the panel scrolls so the selected form is in view. */
  useEffect(() => {
    if (!formOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (formRef.current && !formRef.current.contains(e.target as Node)) {
        setOpenFormId(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFormId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    const panel = formPanelRef.current;
    const selectedRow =
      panel?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (panel && selectedRow) {
      panel.scrollTop = Math.max(
        0,
        selectedRow.offsetTop -
          panel.clientHeight / 2 +
          selectedRow.clientHeight / 2,
      );
    }
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [formOpen, setOpenFormId]);

  /* Same behavior for the Special Encounter Method dropdown:
     compact closed box, scrollable panel opening downward, tap outside
     or Escape closes without changing the method. */
  useEffect(() => {
    if (!methodOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (methodRef.current && !methodRef.current.contains(e.target as Node)) {
        setOpenFormId(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFormId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    const panel = methodPanelRef.current;
    const selectedRow =
      panel?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (panel && selectedRow) {
      panel.scrollTop = Math.max(
        0,
        selectedRow.offsetTop -
          panel.clientHeight / 2 +
          selectedRow.clientHeight / 2,
      );
    }
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [methodOpen, setOpenFormId]);

  /* Same behavior for the Holiday / Day / Time select: one scrollable
     dropdown in normal flow, so it pushes the form taller instead of
     overlapping the content below. */
  useEffect(() => {
    if (!reqOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (reqRef.current && !reqRef.current.contains(e.target as Node)) {
        setOpenFormId(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFormId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    const panel = reqPanelRef.current;
    const selectedRow =
      panel?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (panel && selectedRow) {
      panel.scrollTop = Math.max(
        0,
        selectedRow.offsetTop -
          panel.clientHeight / 2 +
          selectedRow.clientHeight / 2,
      );
    }
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [reqOpen, setOpenFormId]);

  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <div className="min-w-0">
        <span className={fieldLabel}>Pokemon</span>
        <PokemonPicker
          dex={draft.dex}
          label={`Pokemon, ${contextLabel}`}
          onSelect={(dex) =>
            onChange({ ...draft, dex, form: formsFor(dex)[0] })
          }
        />
      </div>
      {/* Form: one compact box showing only the selected form. Tapping it
          opens a scrollable panel directly below with every form option
          for this Pokemon (e.g. Pikachu's 20 forms — scroll inside the
          panel to reach Gigantamax). Tapping an option selects it, closes
          the panel, and saves the row / sets the Add-row value. */}
      <div className="relative min-w-0" ref={formRef}>
        <span className={fieldLabel}>Form · {forms.length}</span>
        <button
          type="button"
          onClick={() => setOpenFormId(formOpen ? null : formId)}
          aria-haspopup="listbox"
          aria-expanded={formOpen}
          aria-label={`Form, ${contextLabel}: ${selectedForm}. ${forms.length} options`}
          className="flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-white px-2.5 text-left text-sm font-semibold text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
        >
          <span className="min-w-0 [overflow-wrap:anywhere]">
            {selectedForm}
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-[var(--ink-soft)] transition ${
              formOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
        {formOpen && (
          <div
            ref={formPanelRef}
            role="listbox"
            aria-label={`Form options, ${contextLabel}`}
            className="mt-1 max-h-[260px] overflow-y-auto overscroll-contain rounded-xl border border-[var(--line)] bg-white shadow-sm"
          >
            {forms.map((form) => {
              const isSelected = form === selectedForm;
              return (
                <button
                  key={form}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  aria-label={`Form ${form}, ${contextLabel}`}
                  onClick={() => {
                    setOpenFormId(null);
                    onChange({ ...draft, form });
                  }}
                  className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm leading-snug [overflow-wrap:anywhere] ${
                    isSelected
                      ? "bg-[var(--accent)] font-bold text-white"
                      : "text-[var(--ink)] hover:bg-[var(--primary)]/10"
                  }`}
                >
                  <span className="min-w-0">{form}</span>
                  {isSelected && <span aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="min-w-0">
          <span className={fieldLabel}>{showMethod && draft.staticEncounter && !isWaterMethod(draft.method) ? "Level" : "Level From"}</span>
          <input
            type="number"
            inputMode="numeric"
            min={2}
            max={100}
            value={draft.levelFrom}
            onChange={(e) => onChange({ ...draft, levelFrom: e.target.value })}
            onBlur={() => {
              if (draft.levelFrom.trim() !== "") {
                onChange({
                  ...draft,
                  levelFrom: String(clampInt(Number(draft.levelFrom) || 2, 2, 100)),
                });
              }
            }}
            placeholder="3"
            aria-label={`Level From, ${contextLabel}`}
            autoComplete="off"
            className="h-11 w-full min-w-0 rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-base font-semibold text-[var(--ink)] placeholder:font-normal placeholder:text-[var(--ink-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          />
        </div>
        {!(showMethod && draft.staticEncounter && !isWaterMethod(draft.method)) && (
        <div className="min-w-0">
          <span className={fieldLabel}>Level To</span>
          <input
            type="number"
            inputMode="numeric"
            min={2}
            max={100}
            value={draft.levelTo}
            onChange={(e) => onChange({ ...draft, levelTo: e.target.value })}
            onBlur={() => {
              if (draft.levelTo.trim() !== "") {
                onChange({
                  ...draft,
                  levelTo: String(clampInt(Number(draft.levelTo) || 2, 2, 100)),
                });
              }
            }}
            placeholder="5"
            aria-label={`Level To, ${contextLabel}`}
            autoComplete="off"
            className="h-11 w-full min-w-0 rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-base font-semibold text-[var(--ink)] placeholder:font-normal placeholder:text-[var(--ink-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          />
        </div>
        )}
      </div>
      <div className={showMethod ? "grid grid-cols-1 gap-2" : ""}>
        {!(showMethod && draft.staticEncounter && !isWaterMethod(draft.method)) && (
        <div className="min-w-0">
          <span className={fieldLabel}>Encounter Rate</span>
          <div className="relative">
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={99}
              value={draft.rate}
              onChange={(e) => onChange({ ...draft, rate: e.target.value })}
              onBlur={() => {
                if (draft.rate.trim() !== "") {
                  onChange({
                    ...draft,
                    rate: String(clampInt(Number(draft.rate) || 1, 1, 99)),
                  });
                }
              }}
              placeholder="20"
              aria-label={`Encounter Rate percent, ${contextLabel}`}
              autoComplete="off"
              className="h-11 w-full min-w-0 rounded-lg border border-[var(--line)] bg-white py-2 pl-3 pr-8 text-base font-semibold text-[var(--ink)] placeholder:font-normal placeholder:text-[var(--ink-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-base font-bold text-[var(--ink-soft)]"
            >
              %
            </span>
          </div>
        </div>
        )}
        {showMethod && (
          <div className="relative min-w-0" ref={methodRef}>
            <span className={fieldLabel}>Requirement · {REQUIREMENTS.length}</span>
            <button
              type="button"
              onClick={() => setOpenFormId(methodOpen ? null : methodId)}
              aria-haspopup="listbox"
              aria-expanded={methodOpen}
              aria-label={`Requirement, ${contextLabel}: ${draft.method}. ${REQUIREMENTS.length} options`}
              className="flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-white px-2.5 text-left text-sm font-semibold text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            >
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {draft.method}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--ink-soft)] transition ${
                  methodOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {methodOpen && (
              <div
                ref={methodPanelRef}
                role="listbox"
                aria-label={`Requirement options, ${contextLabel}`}
                className="mt-1 max-h-[240px] overflow-y-auto overscroll-contain rounded-xl border border-[var(--line)] bg-white shadow-sm"
              >
                {REQUIREMENTS.map((method) => {
                  const isSelected = method === draft.method;
                  return (
                    <button
                      key={method}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      aria-label={`Requirement ${method}, ${contextLabel}`}
                      onClick={() => {
                        setOpenFormId(null);
                        onChange({ ...draft, method });
                      }}
                      className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm leading-snug [overflow-wrap:anywhere] ${
                        isSelected
                          ? "bg-[var(--accent)] font-bold text-white"
                          : "text-[var(--ink)] hover:bg-[var(--primary)]/10"
                      }`}
                    >
                      <span className="min-w-0">{method}</span>
                      {isSelected && <span aria-hidden="true">✓</span>}
                    </button>
                  );
                })}
              </div>
            )}
            {(draft.method === "Pokemon on your party" || draft.triggerPartyOn) && (
              <div className="mt-2">
                <span className={fieldLabel}>Pokemon Needed in Party</span>
                <select value={draft.partyCount} aria-label={`Pokemon needed in party, ${contextLabel}`} onChange={(e) => onChange({ ...draft, partyCount: Number(e.target.value) })} className="h-11 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-base font-semibold text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]">
                  {[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} Pokemon</option>)}
                </select>
                {Array.from({ length: draft.partyCount }, (_, i) => (
                  <div key={i} className="mt-2">
                    <span className={fieldLabel}>Party Slot {i + 1}</span>
                    <PokemonPicker dex={draft.partyDexes[i] ?? 0} includeEgg label={`Party Slot ${i + 1}, ${contextLabel}`} onSelect={(dex) => { const partyDexes=[...draft.partyDexes]; partyDexes[i]=dex; onChange({ ...draft, partyDexes, triggerDex: partyDexes[0] ?? 0 }); }} />
                  </div>
                ))}
              </div>
            )}
            {(draft.method === "Specific Date/Time" || draft.triggerDateOn) && (
              <div className="mt-2">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Date/Time type">
                  {(
                    [
                      ["holiday", "Holiday", HOLIDAYS[0]],
                      ["day", "Day", WEEK_DAYS[0]],
                      ["time", "Time", DAY_TIMES[0]],
                    ] as const
                  ).map(([kind, label, first]) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => {
                        setOpenFormId(null);
                        onChange({ ...draft, reqKind: kind, reqValue: first });
                      }}
                      aria-pressed={draft.reqKind === kind}
                      className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                        draft.reqKind === kind
                          ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                          : "border-[var(--line)] bg-white text-[var(--ink)]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {/* One scrollable select for the chosen category, in
                    normal flow: opening it makes the form taller and
                    pushes content below down — no overlap, no long
                    chip list. */}
                <div className="mt-2 min-w-0" ref={reqRef}>
                  <span className={fieldLabel}>
                    {reqKindLabel} · {reqOptions.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpenFormId(reqOpen ? null : reqId)}
                    aria-haspopup="listbox"
                    aria-expanded={reqOpen}
                    aria-label={`${reqKindLabel} select, ${contextLabel}: ${draft.reqValue}. ${reqOptions.length} options`}
                    className="flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-white px-2.5 text-left text-sm font-semibold text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                  >
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      {draft.reqValue}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--ink-soft)] transition ${
                        reqOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {reqOpen && (
                    <div
                      ref={reqPanelRef}
                      role="listbox"
                      aria-label={`${reqKindLabel} options, ${contextLabel}`}
                      className="mt-1 max-h-[220px] overflow-y-auto overscroll-contain rounded-xl border border-[var(--line)] bg-white shadow-sm"
                    >
                      {reqOptions.map((option) => {
                        const isSelected = option === draft.reqValue;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            aria-label={`Specific Date/Time ${option}`}
                            onClick={() => {
                              setOpenFormId(null);
                              onChange({ ...draft, reqValue: option });
                            }}
                            className={`flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm leading-snug [overflow-wrap:anywhere] ${
                              isSelected
                                ? "bg-[var(--accent)] font-bold text-white"
                                : "text-[var(--ink)] hover:bg-[var(--primary)]/10"
                            }`}
                          >
                            <span className="min-w-0">{option}</span>
                            {isSelected && <span aria-hidden="true">✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
                {draft.reqKind === "holiday" &&
                  draft.reqValue === "Player Birthday" && (
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <div className="min-w-0">
                        <span className={fieldLabel}>Month</span>
                        <input
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={12}
                          value={draft.birthdayMonth}
                          onChange={(e) =>
                            onChange({ ...draft, birthdayMonth: e.target.value })
                          }
                          onBlur={() => {
                            const b = clampBirthday(
                              Number(draft.birthdayMonth) || 1,
                              Number(draft.birthdayDay) || 1,
                            );
                            onChange({
                              ...draft,
                              birthdayMonth: String(b.month),
                              birthdayDay: String(b.day),
                            });
                          }}
                          placeholder="1"
                          aria-label={`Player Birthday month, ${contextLabel}`}
                          autoComplete="off"
                          className="h-11 w-full min-w-0 rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-base font-semibold text-[var(--ink)] placeholder:font-normal placeholder:text-[var(--ink-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className={fieldLabel}>Day</span>
                        <input
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={31}
                          value={draft.birthdayDay}
                          onChange={(e) =>
                            onChange({ ...draft, birthdayDay: e.target.value })
                          }
                          onBlur={() => {
                            const b = clampBirthday(
                              Number(draft.birthdayMonth) || 1,
                              Number(draft.birthdayDay) || 1,
                            );
                            onChange({
                              ...draft,
                              birthdayMonth: String(b.month),
                              birthdayDay: String(b.day),
                            });
                          }}
                          placeholder="1"
                          aria-label={`Player Birthday day, ${contextLabel}`}
                          autoComplete="off"
                          className="h-11 w-full min-w-0 rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-base font-semibold text-[var(--ink)] placeholder:font-normal placeholder:text-[var(--ink-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                        />
                      </div>
                    </div>
                  )}
              </div>
            )}
          </div>
        )}
      </div>
                        {showMethod && (
        <div className="min-w-0">
          <span className={fieldLabel}>Additional Triggers</span>
          <div className="flex flex-col gap-1.5">
            {([["Pokemon on your party","triggerPartyOn"],["Listening Pokegear Radio","triggerRadioOn"],["Specific Date/Time","triggerDateOn"]] as const).map(([label,key]) => {
              const locked = draft.method === label;
              const on = locked || draft[key];
              return (
                <button key={key} type="button" role="switch" aria-checked={on} disabled={locked} aria-label={`${label} trigger, ${contextLabel}`}
                  onClick={() => onChange({ ...draft, [key]: !draft[key] })}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm font-extrabold ${on ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary-deep)]" : "border-[var(--line)] bg-white text-[var(--ink)]"}`}>
                  <span>{label}: {on ? "On" : "Off"}</span>
                  <span aria-hidden="true" className={`relative h-7 w-[52px] shrink-0 rounded-full ${on ? "bg-[var(--primary)]" : "bg-gray-400"}`}><span className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all" style={{ left: on ? "calc(100% - 1.625rem)" : "0.125rem" }} /></span>
                </button>
              );
            })}
          </div>
          {(draft.method === "Specific Date/Time" || draft.triggerDateOn) && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div><span className={fieldLabel}>Day</span>
                <select value={draft.extraDay} onChange={(e)=>onChange({...draft,extraDay:e.target.value})} aria-label={`Trigger day, ${contextLabel}`} className="h-11 w-full rounded-lg border border-[var(--line)] bg-white px-2 text-sm font-semibold text-[var(--ink)]">
                  <option value="">Any Day</option>{WEEK_DAYS.map(d=><option key={d} value={d}>{d}</option>)}
                </select></div>
              <div><span className={fieldLabel}>Time</span>
                <select value={draft.extraTime} onChange={(e)=>onChange({...draft,extraTime:e.target.value})} aria-label={`Trigger time, ${contextLabel}`} className="h-11 w-full rounded-lg border border-[var(--line)] bg-white px-2 text-sm font-semibold text-[var(--ink)]">
                  <option value="">Any Time</option>{DAY_TIMES.map(d=><option key={d} value={d}>{d}</option>)}
                </select></div>
            </div>
          )}
        </div>
      )}
      {showMethod && !isWaterMethod(draft.method) && (
        <div className="min-w-0">
          <span className={fieldLabel}>Static Encounter</span>
          <button
            type="button"
            role="switch"
            aria-checked={draft.staticEncounter}
            aria-label={`Static Encounter, ${contextLabel}`}
            onClick={() =>
              onChange({ ...draft, staticEncounter: !draft.staticEncounter })
            }
            className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm font-extrabold leading-snug shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
              draft.staticEncounter
                ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary-deep)]"
                : "border-[var(--line)] bg-white text-[var(--ink)]"
            }`}
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">
              {staticLabel(draft.staticEncounter)}
            </span>
            <span
              aria-hidden="true"
              className={`relative h-7 w-[52px] shrink-0 rounded-full shadow-inner transition-colors ${
                draft.staticEncounter ? "bg-[var(--primary)]" : "bg-gray-400"
              }`}
            >
              <span
                className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all duration-200"
                style={{
                  left: draft.staticEncounter
                    ? "calc(100% - 1.625rem)"
                    : "0.125rem",
                }}
              />
            </span>
          </button>
          {(draft.staticEncounter || draft.triggerPartyOn || draft.triggerRadioOn || draft.triggerDateOn || ["Pokemon on your party", "Listening Pokegear Radio", "Specific Date/Time"].includes(draft.method)) && (
            <div className="mt-2 min-w-0">
              {!draft.staticEncounter && (
                <>
                  <span className={fieldLabel}>Special Condition</span>
                  <button type="button" role="switch" aria-checked={draft.specialConditionOn} aria-label={`Special Condition on off, ${contextLabel}`}
                    onClick={() => onChange({ ...draft, specialConditionOn: !draft.specialConditionOn })}
                    className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm font-extrabold shadow-sm ${draft.specialConditionOn ? "border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary-deep)]" : "border-[var(--line)] bg-white text-[var(--ink)]"}`}>
                    <span>{draft.specialConditionOn ? "Special Condition: On" : "Special Condition: Off"}</span>
                    <span aria-hidden="true" className={`relative h-7 w-[52px] shrink-0 rounded-full shadow-inner ${draft.specialConditionOn ? "bg-[var(--primary)]" : "bg-gray-400"}`}>
                      <span className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all" style={{ left: draft.specialConditionOn ? "calc(100% - 1.625rem)" : "0.125rem" }} />
                    </span>
                  </button>
                </>
              )}
              {(draft.staticEncounter || draft.specialConditionOn) && (
                <div className="mt-2">
                  {draft.staticEncounter && <span className={fieldLabel}>Special Condition</span>}
                  <input type="text" value={draft.specialCondition} onChange={(e) => onChange({ ...draft, specialCondition: e.target.value })} placeholder="Type special condition here" aria-label={`Special Condition, ${contextLabel}`} autoComplete="off" className="h-11 w-full min-w-0 rounded-lg border border-[var(--line)] bg-white px-3 py-2 text-base font-semibold text-[var(--ink)] placeholder:font-normal placeholder:text-[var(--ink-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
                </div>
              )}
            </div>
          )}
        </div>
      )}
      {/* Progression requirement: on every add form (Day / Night /
          Special), separate from the Special method dropdown. */}
      <div className="min-w-0 rounded-xl border border-[var(--line)] bg-white/60 p-2.5">
        <span className={fieldLabel}>Progression Requirement</span>
        <span className={fieldLabel}>Required Badges</span>
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label={`Required Badges, ${contextLabel}`}
        >
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChange({ ...draft, reqBadges: n })}
              aria-pressed={draft.reqBadges === n}
              aria-label={`Required Badges ${n}, ${contextLabel}`}
              className={`h-9 min-w-9 rounded-lg border px-2 text-sm font-extrabold ${
                draft.reqBadges === n
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--line)] bg-white text-[var(--ink)]"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {(
            [
              ["Champion", "reqChampion"],
              ["Post Game", "reqPostGame"],
            ] as const
          ).map(([label, key]) => {
            const on = draft[key];
            return (
              <button
                key={key}
                type="button"
                role="switch"
                aria-checked={on}
                aria-label={`${label} requirement, ${contextLabel}`}
                onClick={() =>
                  onChange(
                    key === "reqChampion"
                      ? { ...draft, reqChampion: !on }
                      : { ...draft, reqPostGame: !on },
                  )
                }
                className={`flex min-h-[44px] items-center gap-2 rounded-full border px-3 py-1 shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
                  on
                    ? "border-[var(--primary)] bg-[var(--primary)]/10"
                    : "border-[var(--line)] bg-white"
                }`}
              >
                <span className="text-sm font-extrabold text-[var(--ink)]">
                  {label}
                </span>
                <span
                  className={`min-w-8 text-center text-sm font-extrabold ${
                    on ? "text-[var(--primary)]" : "text-[var(--ink-soft)]"
                  }`}
                >
                  {on ? "ON" : "OFF"}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative h-7 w-[52px] shrink-0 rounded-full shadow-inner transition-colors ${
                    on ? "bg-[var(--primary)]" : "bg-gray-400"
                  }`}
                >
                  <span
                    className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all duration-200"
                    style={{
                      left: on ? "calc(100% - 1.625rem)" : "0.125rem",
                    }}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="min-w-0">{trailing}</div>
    </div>
  );
}

/* One added Pokemon in the list below the editor columns:
   Pokemon | Level (editable From-To) | Encounter Rate (editable) | condition */
function PokemonIcon({ dex, name, form }: { dex?: number; name?: string; form?: string }) {
  const safeDex = Number(dex) || 0; const safeName = String(name || ""); const safeForm = String(form || "");
  const base = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${safeDex}.png`;
  const [src, setSrc] = useState(base);
  useEffect(() => {
    setSrc(base);
    if (!safeForm || safeForm === "Normal" || !safeDex || safeDex > 1025) return;
    const slugify = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const species = slugify(safeName); let slug = "";
    if (safeForm === "Alolan") slug = `${species}-alola`;
    else if (safeForm === "Galarian") slug = `${species}-galar`;
    else if (safeForm === "Hisuian") slug = `${species}-hisui`;
    else if (safeForm === "Paldean") slug = `${species}-paldea`;
    else if (safeForm === "Primal") slug = `${species}-primal`;
    else if (safeForm.startsWith("Mega ")) slug = `${species}-mega${safeForm.endsWith(" X") ? "-x" : safeForm.endsWith(" Y") ? "-y" : ""}`;
    else if (safeForm.startsWith("Gigantamax")) slug = `${species}-gmax`;
    else { const rest = slugify(safeForm.replace(safeName, "")); if (rest) slug = `${species}-${rest}`; }
    if (!slug || slug === species) return;
    let cancelled = false;
    fetch(`https://pokeapi.co/api/v2/pokemon/${slug}`).then((r) => (r.ok ? r.json() : null)).then((d) => { if (!cancelled && d?.sprites?.front_default) setSrc(d.sprites.front_default); }).catch(() => {});
    return () => { cancelled = true; };
  }, [safeDex, safeName, safeForm, base]);
  if (!safeDex || safeDex > 1025) return null;
  return <img src={src} alt="" loading="lazy" className="h-10 w-10 shrink-0 object-contain [image-rendering:pixelated]" onError={(e) => { if (e.currentTarget.src !== base) e.currentTarget.src = base; else e.currentTarget.style.display = "none"; }} />;
}

function AddedRow({
  entry,
  deleting,
  now,
  onUpdate,
  onDelete,
}: {
  entry: DexEntry;
  deleting: boolean;
  now: Date;
  onUpdate: (entry: DexEntry, value: DexRowValue) => Promise<boolean>;
  onDelete: (entry: DexEntry) => void;
}) {
  const row = parseEntry(entry);
  const name = displayName(row);
  const isDateTime = row.method === "Specific Date/Time";
  const activeNow =
    isDateTime &&
    isDateTimeActive(
      row.reqKind,
      row.reqValue,
      now,
      row.birthdayMonth,
      row.birthdayDay,
    );
  const progression = progressionLabel(row);
  const [levelFrom, setLevelFrom] = useState(String(row.levelFrom));
  const [levelTo, setLevelTo] = useState(String(row.levelTo));
  const [rate, setRate] = useState(String(row.encounterRate));
  const [showRange, setShowRange] = useState(row.levelFrom !== row.levelTo);
  const [condition, setCondition] = useState(row.specialCondition ?? "");
  const isStatic = row.period === "special" && row.staticEncounter === true;

  async function commit(patch: Partial<DexRowValue>) {
    const value: DexRowValue = { ...row, ...patch };
    if (value.period !== "special") {
      delete value.method;
      delete value.reqKind;
      delete value.reqValue;
      delete value.staticEncounter;
      delete value.specialCondition;
    }
    if (value.method !== "Pokemon on your party") {
      delete value.triggerDex;
      delete value.triggerName;
      delete value.partyDexes;
      delete value.partyNames;
    }
    if (
      !(
        value.method === "Specific Date/Time" &&
        value.reqValue === "Player Birthday"
      )
    ) {
      delete value.birthdayMonth;
      delete value.birthdayDay;
    }
    const ok = await onUpdate(entry, value);
    if (!ok) {
      setLevelFrom(String(row.levelFrom));
      setLevelTo(String(row.levelTo));
      setRate(String(row.encounterRate));
      setShowRange(row.levelFrom !== row.levelTo);
    }
  }

  function commitLevels(changed: "from" | "to") {
    let from = Number(levelFrom);
    let to = showRange ? Number(levelTo) : from;
    if (!Number.isFinite(from) || !Number.isFinite(to)) {
      setLevelFrom(String(row.levelFrom));
      setLevelTo(String(row.levelTo));
      return;
    }
    from = clampInt(from, 2, 100);
    to = clampInt(to, 2, 100);
    if (changed === "from" && from > to) to = from;
    if (changed === "to" && to < from) from = to;
    setLevelFrom(String(from));
    setLevelTo(String(to));
    if (from !== row.levelFrom || to !== row.levelTo) {
      void commit({ levelFrom: from, levelTo: to });
    }
  }

  function commitRate() {
    const next = Number(rate);
    if (!Number.isFinite(next)) {
      setRate(String(row.encounterRate));
      return;
    }
    const clamped = clampInt(next, 1, 99);
    setRate(String(clamped));
    if (clamped !== row.encounterRate) {
      void commit({ encounterRate: clamped });
    }
  }

  const numInput =
    "h-8 w-10 min-w-0 rounded-md border border-[var(--line)] bg-white px-1 text-center text-[15px] font-bold text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]";

  return (
    <li
      className={`flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5 sm:grid sm:grid-cols-[minmax(0,1fr)_8.5rem_5rem_10rem_2.25rem] sm:gap-2 ${
        isDateTime && !activeNow ? "bg-gray-100 opacity-60 grayscale" : ""
      }`}
    >
      <span className="flex min-w-[6.5rem] flex-1 items-center gap-2 text-[15px] font-bold leading-snug text-[var(--ink)] [overflow-wrap:anywhere] sm:min-w-0"><PokemonIcon dex={row.dex} name={row.name} form={row.form} />{name}</span>
      <span className="flex items-center gap-1 text-sm font-semibold text-[var(--ink)]">
        Lv.
        <input
          type="number"
          inputMode="numeric"
          min={2}
          max={100}
          value={levelFrom}
          onChange={(e) => {
            setLevelFrom(e.target.value);
            if (!showRange) setLevelTo(e.target.value);
          }}
          onBlur={() => commitLevels("from")}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
          aria-label={`Level From, ${name}`}
          className={numInput}
        />
        {isStatic ? null : showRange ? (
          <>
            <span aria-hidden="true">-</span>
            <input
              type="number"
              inputMode="numeric"
              min={2}
              max={100}
              value={levelTo}
              onChange={(e) => setLevelTo(e.target.value)}
              onBlur={() => commitLevels("to")}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              aria-label={`Level To, ${name}`}
              className={numInput}
            />
          </>
        ) : (
          <button
            type="button"
            onClick={() => setShowRange(true)}
            aria-label={`Set level range for ${name}`}
            className="rounded-md px-1 py-1 text-xs font-bold text-[var(--primary)] underline"
          >
            – To
          </button>
        )}
      </span>
      {!isStatic && (
      <span className="flex items-center gap-0.5 text-sm font-semibold text-[var(--ink)]">
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={99}
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          onBlur={commitRate}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
          aria-label={`Encounter Rate percent, ${name}`}
          className={numInput}
        />
        %
      </span>
      )}
      <span className="flex flex-wrap items-center gap-1.5">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-bold leading-snug [overflow-wrap:anywhere] ${
            isDateTime && !activeNow
              ? "bg-gray-300 text-gray-600"
              : "bg-[var(--primary)]/10 text-[var(--primary-deep)]"
          }`}
        >
          {conditionLabel(row)}
        </span>
        {progression && (
          <span className="rounded-full bg-[var(--accent)]/10 px-2.5 py-1 text-xs font-bold leading-snug text-[var(--accent)] [overflow-wrap:anywhere]">
            {progression}
          </span>
        )}
                                        {(row.specialCondition ?? "") !== "" && (
          <span className="w-full text-sm font-semibold leading-snug text-[var(--ink)] [overflow-wrap:anywhere]">{row.specialCondition}</span>
        )}
        {activeNow && (
          <span className="rounded-full bg-[var(--primary)] px-2.5 py-1 text-xs font-extrabold tracking-wide text-white">
            ACTIVE NOW
          </span>
        )}
      </span>
      <button
        type="button"
        onClick={() => onDelete(entry)}
        disabled={deleting}
        aria-label={`Delete ${name} from the list`}
        className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/40 text-[var(--accent)] transition hover:bg-[var(--accent)]/10 disabled:opacity-50 sm:ml-0"
      >
        {deleting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </li>
  );
}

const EMPTY_DRAFT: EditorDraft = {
  dex: null,
  form: "Normal",
  levelFrom: "",
  levelTo: "",
  rate: "",
  method: METHODS[0],
  reqBadges: 0,
  reqChampion: false,
  reqPostGame: false,
  reqKind: "holiday",
  reqValue: HOLIDAYS[0],
  triggerDex: 0,
  partyCount: 1,
  partyDexes: [0,0,0,0,0,0],
  birthdayMonth: "1",
  birthdayDay: "1",
  staticEncounter: false,
  specialCondition: "",
  specialConditionOn: false,
  triggerPartyOn: false,
  triggerRadioOn: false,
  triggerDateOn: false,
  extraDay: "",
  extraTime: "",
};

/* One of the only three Dex Nav editor columns. Clicking Add saves the
   Pokemon to the list below and immediately clears this same column —
   no new column is ever created. */
function EditorColumn({
  meta,
  areaId,
  onAdd,
}: {
  meta: (typeof PERIODS)[number];
  areaId: string;
  onAdd: (value: DexRowValue, idempotencyKey: string) => Promise<boolean>;
}) {
  const Icon = meta.icon;
  const [draft, setDraft] = useState<EditorDraft>(EMPTY_DRAFT);
  const [busy, setBusy] = useState(false);
  const pendingKey = useRef<string | null>(null);

  async function add() {
    if (busy) return;
    if (!draft.dex) return;
    const fromRaw = Number(draft.levelFrom);
    if (draft.levelFrom.trim() === "" || !Number.isFinite(fromRaw)) return;
    const isStatic = meta.id === "special" && draft.staticEncounter && !isWaterMethod(draft.method);
    const rateRaw = Number(draft.rate);
    if (!isStatic && (draft.rate.trim() === "" || !Number.isFinite(rateRaw))) return;
    let levelFrom = clampInt(fromRaw, 2, 100);
    let levelTo =
      isStatic || draft.levelTo.trim() === ""
        ? levelFrom
        : clampInt(Number(draft.levelTo) || levelFrom, 2, 100);
    if (levelTo < levelFrom) [levelFrom, levelTo] = [levelTo, levelFrom];
    if (!pendingKey.current) {
      pendingKey.current = `dex-${areaId}-${meta.id}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    }
    setBusy(true);
    const birthday = clampBirthday(
      Number(draft.birthdayMonth) || 1,
      Number(draft.birthdayDay) || 1,
    );
    const value: DexRowValue = {
      period: meta.id,
      name: pokemonByDex(draft.dex).name,
      dex: Math.trunc(Number(draft.dex)),
      form: normalizeForm(draft.dex, draft.form),
      levelFrom,
      levelTo,
      encounterRate: isStatic ? 100 : clampInt(rateRaw, 1, 99),
      reqBadges: clampInt(draft.reqBadges, 0, 8),
      reqChampion: draft.reqChampion,
      reqPostGame: draft.reqPostGame,
      ...(meta.id === "special"
        ? {
            method: draft.method,
            triggers: [draft.method === "Pokemon on your party" || draft.triggerPartyOn ? "party" : "", draft.method === "Listening Pokegear Radio" || draft.triggerRadioOn ? "radio" : "", draft.method === "Specific Date/Time" || draft.triggerDateOn ? "date" : ""].filter(Boolean),
            extraDay: draft.extraDay || undefined,
            extraTime: draft.extraTime || undefined,
            staticEncounter: isStatic,
            ...((isStatic || (draft.specialConditionOn && (draft.triggerPartyOn || draft.triggerRadioOn || draft.triggerDateOn || ["Pokemon on your party", "Listening Pokegear Radio", "Specific Date/Time"].includes(draft.method)))) ? { specialCondition: draft.specialCondition.trim() } : {}),
            ...((draft.method === "Pokemon on your party" || draft.triggerPartyOn)
              ? {
                  triggerDex: draft.partyDexes[0] ?? 0,
                  partyDexes: draft.partyDexes.slice(0, draft.partyCount),
                  partyNames: draft.partyDexes.slice(0, draft.partyCount).map((d) => d === 0 ? "Egg" : pokemonByDex(d).label),
                  specialCondition: isStatic || draft.specialConditionOn ? draft.specialCondition.trim() : "",
                  triggerName:
                    draft.triggerDex === 0
                      ? "Egg"
                      : pokemonByDex(draft.partyDexes[0] ?? 0).label,
                }
              : {}),
            ...((draft.method === "Specific Date/Time" || draft.triggerDateOn)
              ? {
                  reqKind: draft.reqKind,
                  reqValue: draft.reqValue,
                  ...(draft.reqKind === "holiday" &&
                  draft.reqValue === "Player Birthday"
                    ? {
                        birthdayMonth: birthday.month,
                        birthdayDay: birthday.day,
                      }
                    : {}),
                }
              : {}),
          }
        : {}),
    };
    const ok = await onAdd(value, pendingKey.current);
    if (ok) {
      /* Reset/clear this column right away for the next Pokemon. */
      pendingKey.current = null;
      setDraft(EMPTY_DRAFT);
    }
    setBusy(false);
  }

  return (
    <div className="min-w-0 rounded-xl border border-[var(--line)] bg-[var(--paper)]/60 p-3">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-[var(--ink)]">
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
          style={{ background: meta.tone }}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        {meta.label}
      </h3>
      <EditorFields
        draft={draft}
        contextLabel={meta.label}
        showMethod={meta.id === "special"}
        onChange={(next) => {
          pendingKey.current = null;
          setDraft(next);
        }}
        trailing={
          <>
            <button
              type="button"
              onClick={() => void add()}
              disabled={busy}
              aria-label={`Add Pokemon to ${meta.label}`}
              className="flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 text-base font-bold text-white shadow disabled:opacity-60"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              Add
            </button>
          </>
        }
      />
    </div>
  );
}

function DexNav({
  areaId,
  areaName,
}: {
  areaId: string;
  areaName: string;
}) {
  const collection = dexCollectionFor(areaId);
  /* Dex Nav On/Off is local useState only: never saved to the server,
     starts OFF for every area, and never shows an error message.
     Turning OFF hides only the editor (Day | Night | Special Encounter
     buttons and form). The added Pokemon list is a separate permanent
     "Encounter Pokemon" section directly below this panel: it stays
     visible always, including when Dex Nav is OFF, and toggling OFF
     never hides or deletes its entries or requirement labels. */
  const [enabled, setEnabled] = useState(false);
  /* Editor tabs: Day is selected by default; only the selected
     panel shows, the other two stay hidden. */
  const [activePeriod, setActivePeriod] = useState<Period>("day");
  const [entries, setEntries] = useState<DexEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [openFormId, setOpenFormId] = useState<string | null>(null);
  /* Day only first, then Night only, then Special methods; insertion
     order is kept inside each group. */
  const sorted = [...entries].sort(
    (a, b) => PERIOD_RANK[a.value.period] - PERIOD_RANK[b.value.period],
  );
  /* Added entries ALWAYS show: badge / Champion / Post Game / date /
     time requirements are display labels only, never a filter. */
  const visible = sorted;
  /* Phone date/time for Specific Date/Time ACTIVE NOW, refreshed. */
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    /* Always load the saved rows, even while Dex Nav is OFF: the
       permanent Encounter Pokemon list below shows them either way. */
    let cancelled = false;
    /* Switching areas starts fresh: never show another area's rows. */
    setLoading(true);
    setEntries([]);
    setMessage(null);
    setOpenFormId(null);
    (async () => {
      try {
        const data = await api("records.list", { collection });
        if (cancelled) return;
        const records: DexEntry[] = (data?.records ?? []).filter(
          (r: DexEntry) =>
            r?.value &&
            typeof r.value.name === "string" &&
            ["day", "night", "special"].includes(r.value.period),
        );
        setEntries(records);
      } catch {
        /* No error text in the Dex Nav, ever. */
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [collection]);

  /* Local useState only: flip instantly, never saved to the server,
     never shows an error. OFF hides only the editor; ON shows the
     Day/Night/Special editor. The Encounter Pokemon list below stays
     visible either way and no added Pokemon is ever deleted here. */
  function toggleDexNav() {
    const next = !enabled;
    setEnabled(next);
    if (!next) setOpenFormId(null);
  }

  async function addEntry(
    value: DexRowValue,
    idempotencyKey: string,
  ): Promise<boolean> {
    setMessage(null);
    try {
      const created = await api("records.create", {
        collection,
        value,
        idempotency_key: idempotencyKey,
      });
      setEntries((prev) =>
        prev.some((e) => e.id === created.id) ? prev : [...prev, created],
      );
      return true;
    } catch {
      return false;
    }
  }

  async function updateEntry(
    entry: DexEntry,
    value: DexRowValue,
  ): Promise<boolean> {
    setMessage(null);
    try {
      const replaced = await api("records.replace", {
        collection,
        id: entry.id,
        value,
      });
      setEntries((prev) =>
        prev.map((e) => (e.id === entry.id ? replaced : e)),
      );
      setMessage(`${displayName(value)} saved.`);
      return true;
    } catch {
      return false;
    }
  }

  async function deleteEntry(entry: DexEntry) {
    setDeletingId(entry.id);
    setMessage(null);
    try {
      await api("records.delete", { collection, id: entry.id });
      setEntries((prev) => prev.filter((e) => e.id !== entry.id));
      setMessage(`${displayName(parseEntry(entry))} removed.`);
    } catch {
      /* No error text in the Dex Nav, ever. */
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <FormDropdownContext.Provider value={{ openFormId, setOpenFormId }}>
    <section
      aria-label={`${areaName} Dex Nav`}
      className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-5"
    >
      {/* Dex Nav On/Off switch for this area only. Default OFF: while OFF,
          only the editor below is hidden; the separate Encounter Pokemon
          section under this panel stays visible. */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-bold text-[var(--ink)]">Dex Nav</h2>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label={`Dex Nav, ${areaName}`}
          onClick={toggleDexNav}
          className={`flex min-h-[52px] items-center gap-2.5 rounded-full border px-3 py-1.5 shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
            enabled
              ? "border-[var(--primary)] bg-[var(--primary)]/10"
              : "border-[var(--line)] bg-[var(--paper)]/70"
          }`}
        >
          <span
            className={`min-w-9 text-center text-base font-extrabold tracking-wide ${
              enabled ? "text-[var(--primary)]" : "text-[var(--ink-soft)]"
            }`}
          >
            {enabled ? "ON" : "OFF"}
          </span>
          <span
            aria-hidden="true"
            className={`relative h-9 w-[68px] shrink-0 rounded-full shadow-inner transition-colors ${
              enabled ? "bg-[var(--primary)]" : "bg-gray-400"
            }`}
          >
            <span
              className="absolute top-1 h-7 w-7 rounded-full bg-white shadow transition-all duration-200"
              style={{ left: enabled ? "calc(100% - 2rem)" : "0.25rem" }}
            />
          </span>
        </button>
      </div>
      {/* Editor only: hidden while Dex Nav is OFF. */}
      {enabled && (
        <>
          {/* Three tab buttons in one row: Day | Night | Special
              Encounter. Only the selected editor panel shows; the
              other two stay mounted but hidden, so switching tabs
              keeps their entered values. */}
          <div className="mt-5 w-full max-w-2xl">
            <div
              role="tablist"
              aria-label="Encounter editor"
              className="flex gap-1.5 sm:gap-2"
            >
              {PERIODS.map((p) => {
                const Icon = p.icon;
                const isActive = activePeriod === p.id;
                const tabLabel =
                  p.id === "special"
                    ? "Special Encounter"
                    : p.id === "day"
                      ? "Day"
                      : "Night";
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActivePeriod(p.id);
                      setOpenFormId(null);
                    }}
                    className={`flex min-h-[44px] min-w-0 flex-1 basis-0 items-center justify-center gap-1.5 rounded-xl border px-1.5 py-2 text-center text-[13px] font-extrabold leading-tight shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] sm:px-3 sm:text-sm ${
                      isActive
                        ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                        : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
                    }`}
                  >
                    <Icon
                      className="hidden h-4 w-4 shrink-0 min-[480px]:block"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">{tabLabel}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3">
              {PERIODS.map((p) => (
                <div
                  key={p.id}
                  role="tabpanel"
                  aria-label={p.label}
                  hidden={activePeriod !== p.id}
                  className={activePeriod === p.id ? "" : "hidden"}
                >
                  <EditorColumn meta={p} areaId={areaId} onAdd={addEntry} />
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>

    {/* Separate permanent section directly below the Dex Nav panel:
        the added Pokemon stay visible always, including when Dex Nav
        is OFF, with their requirement labels. */}
    <section
      aria-label={`${areaName} Encounter Pokemon`}
      className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-5"
    >
      <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
        Encounter Pokemon
      </h2>
      {message && (
        <p
          role="status"
          className="mt-3 rounded-xl bg-[var(--primary)]/10 px-3 py-2 text-sm font-semibold text-[var(--primary-deep)] [overflow-wrap:anywhere]"
        >
          {message}
        </p>
      )}
      {loading ? (
        <p className="mt-4 flex items-center gap-2 text-sm text-[var(--ink-soft)]">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Loading saved encounters…
        </p>
      ) : (
        <>
            <div
              aria-hidden="true"
              className="mt-3 hidden px-3 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[var(--ink-soft)] sm:grid sm:grid-cols-[minmax(0,1fr)_8.5rem_5rem_10rem_2.25rem] sm:gap-2"
            >
              <span>Pokemon</span>
              <span>Level</span>
              <span>Encounter Rate</span>
              <span>Condition</span>
              <span />
            </div>
            {visible.length === 0 ? (
              <p className="mt-3 rounded-xl border border-dashed border-[var(--line)] px-3 py-4 text-sm text-[var(--ink-soft)]">
                No Pokemon added yet.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--paper)]/50">
                {visible.map((entry) => {
                  const row = parseEntry(entry);
                  return (
                    <AddedRow
                      key={`${entry.id}-${row.dex}-${row.form}-${row.levelFrom}-${row.levelTo}-${row.encounterRate}-${row.method ?? ""}-${row.reqBadges ?? 0}-${row.reqChampion ? "champion" : ""}-${row.reqPostGame ? "postgame" : ""}-${row.reqValue ?? ""}-${row.triggerName ?? ""}-${row.birthdayMonth ?? ""}-${row.birthdayDay ?? ""}-${row.staticEncounter ? "static-on" : "static-off"}`}
                      entry={entry}
                      deleting={deletingId === entry.id}
                      now={now}
                      onUpdate={updateEntry}
                      onDelete={(rowEntry) => void deleteEntry(rowEntry)}
                    />
                  );
                })}
              </ul>
            )}
        </>
      )}
    </section>
    </FormDropdownContext.Provider>
  );
}

/* ----------------------------------- app ---------------------------------- */

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [zoom, setZoom] = useState<{
    src: string;
    alt: string;
    map?: boolean;
  } | null>(null);

  const selected = useMemo(
    () => INDEX.find((a) => a.id === selectedId) ?? null,
    [selectedId],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INDEX;
    return INDEX.filter((a) => a.name.toLowerCase().includes(q));
  }, [query]);

  function select(area: Area | null, scrollToMap = true) {
    setSelectedId(area ? area.id : null);
    if (scrollToMap) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goToIndex() {
    setSelectedId(null);
    /* Wait for the index list to mount, then bring it into view. */
    window.setTimeout(() => {
      document
        .getElementById("guide-index")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  return (
    <div
      data-safe-area-inset-root=""
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
      className="min-h-screen overflow-x-clip bg-[var(--paper)] text-[var(--ink)]"
    >
      {/* Floating header */}
      <header
        data-safe-area-sticky-top=""
        style={{ top: "var(--safe-area-inset-top)" }}
        className="sticky z-40 border-b border-[var(--primary-deep)] bg-[var(--primary)] text-white shadow-[0_6px_20px_rgba(10,68,55,0.35)]"
      >
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-2.5 px-4">
          <PokeballMark />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[15px] font-extrabold tracking-wide">
              Pokemon Adventure XP
            </p>
            <p className="truncate text-xs text-white/80">
              Full Jhoto Guide{selected ? ` · ${selected.name}` : ""}
            </p>
          </div>
          {selected && (
            <button
              type="button"
              onClick={() => select(null)}
              className="ml-auto flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-sm font-bold text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Index
            </button>
          )}
        </div>
      </header>

      {/* Floating index */}
      <nav
        data-safe-area-sticky-top=""
        aria-label="Guide index"
        style={{ top: "calc(var(--safe-area-inset-top) + 3.5rem)" }}
        className="sticky z-30 border-b border-[var(--line)] bg-[var(--paper)]/95 shadow-[0_4px_14px_rgba(30,43,35,0.08)] backdrop-blur"
      >
        <div className="mx-auto w-full max-w-5xl px-4">
          {/* Only Index lives here. The one area the user opened appears
              beside it; every other area stays hidden from this bar. */}
          <div className="flex min-w-0 items-center gap-1.5 py-2.5">
            <button
              type="button"
              onClick={goToIndex}
              aria-pressed={selectedId === null}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-bold transition ${
                selectedId === null
                  ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
              }`}
            >
              Index
            </button>
            {selected && (
              <span
                aria-current="page"
                className="min-w-0 truncate rounded-full border border-[var(--accent)] bg-[var(--accent)] px-3.5 py-1.5 text-sm font-bold text-white shadow"
              >
                {selected.name}
              </span>
            )}
          </div>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-5">
        {/* Map header stays on top; only the selected area shows below it. */}
        <JhotoMap
          selectedId={selectedId}
          onSelect={(area) => select(area, false)}
          onZoom={() => setZoom({ src: fulljhotoUrl, alt: "Full Jhoto Map", map: true })}
        />
        {!selected && (
          <div id="guide-index">
            <h1 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-bold leading-[1.05]">
              Full Jhoto Guide
            </h1>
            <p className="mt-2 max-w-xl text-base text-[var(--ink-soft)]">
              Pick an area from the index, the map, or the list below. Only the
              area you tap opens — its photo, description, places, and Dex Nav.
            </p>

            <div className="relative mt-5 max-w-md">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--ink-soft)]"
                aria-hidden="true"
              />
              <label className="sr-only" htmlFor="index-search">
                Search the index
              </label>
              <input
                id="index-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search area or route…"
                autoComplete="off"
                className="w-full rounded-full border border-[var(--line)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-base text-[var(--ink)] placeholder:text-[var(--ink-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>

            {filtered.length === 0 ? (
              <p className="mt-8 text-base text-[var(--ink-soft)]">
                No area matches “{query.trim()}”.
              </p>
            ) : (
              <>
                {REGIONS.map(
                  (region) =>
                    filtered.some((a) => a.region === region) && (
                      <section key={region} aria-label={region} className="mt-8">
                        <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--accent)]">
                          {region}
                        </h2>
                        <ul className="mt-3 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3">
                          {filtered
                            .filter((a) => a.region === region)
                            .map((area) => (
                              <li key={area.id}>
                                <button
                                  type="button"
                                  onClick={() => select(area)}
                                  className="h-full w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left shadow-sm transition hover:border-[var(--primary)]"
                                >
                                  <span className="font-display text-xl font-bold leading-snug [overflow-wrap:anywhere] sm:text-2xl">
                                    {area.name}
                                  </span>
                                </button>
                              </li>
                            ))}
                        </ul>
                      </section>
                    ),
                )}

                {filtered.some((a) => a.kind === "route") && (
                  <section aria-label="Routes 26 to 50" className="mt-8">
                    <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--accent)]">
                      Routes 26–50
                    </h2>
                    <ul className="mt-3 grid grid-cols-2 gap-2 min-[560px]:grid-cols-3 lg:grid-cols-5">
                      {filtered
                        .filter((a) => a.kind === "route")
                        .map((area) => (
                          <li key={area.id}>
                            <button
                              type="button"
                              onClick={() => select(area)}
                              className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-3 text-left shadow-sm transition hover:border-[var(--primary)]"
                            >
                              <span className="block font-display text-lg font-bold leading-tight">
                                {area.name}
                              </span>
                            </button>
                          </li>
                        ))}
                    </ul>
                  </section>
                )}
              </>
            )}
          </div>
        )}

        {selected?.id === "newbark-town" && (
          <article>
            <h1 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-bold leading-[1.05]">
              Newbark Town
            </h1>
            <div className="mt-4">
              <HeroPhoto
                src={newbarkMapUrl}
                alt="Newbark Town map"
                contain
                onZoom={() =>
                  setZoom({ src: newbarkMapUrl, alt: "Newbark Town map", map: true })
                }
              />
            </div>
            <p className="mt-3 text-sm font-semibold text-[var(--ink-soft)]">
              Newbark Town map — tap to zoom. / Mapa ng Newbark Town — i-tap
              para i-zoom.
            </p>
            <p className="mt-5 max-w-3xl text-[17px] leading-relaxed">
              Newbark Town is the hometown of Player, Jimmy, Vincent, Casey,
              Lyra, and Top Coordinator Marina. The Route 29 Gate is to the
              north, Route 27 leads south to Dark City, and Tohjo Falls lies to
              the east.
            </p>
            <p className="mt-2 max-w-3xl text-[17px] leading-relaxed text-[var(--ink-soft)]">
              Ang Newbark Town ang bayang sinilangan nina Player, Jimmy,
              Vincent, Casey, Lyra, at Top Coordinator Marina. Nasa hilaga ang
              Route 29 Gate, papuntang Dark City sa timog ang Route 27, at nasa
              silangan ang Tohjo Falls.
            </p>
            <div className="mt-10">
              <GuideCardGrid
                title="Trainers of Newbark Town"
                cards={NEWBARK_TRAINERS}
                onZoom={(card) =>
                  card.img && setZoom({ src: card.img, alt: card.name })
                }
              />
            </div>
            <div className="mt-10">
              <GuideCardGrid
                title="Places"
                cards={NEWBARK_PLACES}
                onZoom={(card) =>
                  card.img && setZoom({ src: card.img, alt: card.name })
                }
              />
            </div>
            {/* Dex Nav + Encounter Pokemon: last, at the very bottom,
                after the description, Trainers, and Places. */}
            <div className="mt-10">
              <DexNav
                key="newbark-town"
                areaId="newbark-town"
                areaName="Newbark Town"
              />
            </div>
          </article>
        )}

        {selected?.id === "cherrygrove-city" && (
          <article>
            <h1 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-bold leading-[1.05]">
              Cherrygrove City
            </h1>
            <div className="mt-4">
              <HeroPhoto
                src={cherrygroveHeaderUrl}
                alt="Cherrygrove City"
                onZoom={() =>
                  setZoom({ src: cherrygroveHeaderUrl, alt: "Cherrygrove City", map: true })
                }
              />
            </div>
            <p className="mt-5 max-w-3xl text-[17px] leading-relaxed">
              Cherrygrove City is the city of fragrant flowers, lying between
              Route 29 and Route 30. Travelers stop here for its airport,
              stroll through Sakura Garden, and climb Lookout Hill by the sea
              for the view.
            </p>
            <div className="mt-10">
              <GuideCardGrid
                title="Places"
                cards={CHERRYGROVE_PLACES}
                onZoom={(card) =>
                  card.img && setZoom({ src: card.img, alt: card.name })
                }
              />
            </div>
            {/* Dex Nav + Encounter Pokemon: last, at the very bottom,
                after the description and Places. */}
            <div className="mt-10">
              <DexNav
                key="cherrygrove-city"
                areaId="cherrygrove-city"
                areaName="Cherrygrove City"
              />
            </div>
          </article>
        )}

        {selected?.id === "route-29" && (
          <article>
            <h1 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-bold leading-[1.05]">
              Route 29
            </h1>
            <div className="mt-4">
              <HeroPhoto src={route29HeaderUrl} alt="Route 29" onZoom={() => setZoom({ src: route29HeaderUrl, alt: "Route 29", map: true })} />
            </div>
            <p className="mt-5 max-w-3xl text-[17px] leading-relaxed">
              Route 29 connects Newbark Town, through its south Route 29 Gate,
              to Cherrygrove City at its north Route 29 Gate. Windmill Hill is
              to the west, the Windmill Turbines stand to the northeast, and
              Route 26 branches east toward Tohjo Falls.
            </p>
            <div className="mt-10"><GuideCardGrid title="Places" cards={ROUTE29_PLACES} onZoom={(card) => card.img && setZoom({ src: card.img, alt: card.name })} /></div>
            <div className="mt-10">
              <DexNav
                key="route-29"
                areaId="route-29"
                areaName="Route 29"
              />
            </div>
          </article>
        )}


        {selected?.id === "route-31" && (
          <article>
            <h1 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-bold leading-[1.05]">Route 31</h1>
            <div className="mt-4"><HeroPhoto src={route31HeaderUrl} alt="Route 31" onZoom={() => setZoom({ src: route31HeaderUrl, alt: "Route 31", map: true })} /></div>
            <p className="mt-5 max-w-3xl text-[17px] leading-relaxed">Route 31 is the forest route north of Cherrygrove City. The dirt path winds past a small pond and the Berrie Man House, through tall grass beside the signpost, and past Mr. Pokemon House before heading north.</p>
            <div className="mt-10"><GuideCardGrid title="Places" cards={ROUTE31_PLACES} onZoom={(card) => card.img && setZoom({ src: card.img, alt: card.name })} /></div>
            <div className="mt-10"><DexNav key="route-31" areaId="route-31" areaName="Route 31" /></div>
          </article>
        )}

        {selected &&
          selected.id !== "newbark-town" &&
          selected.id !== "cherrygrove-city" &&
          selected.id !== "route-29" &&
          selected.id !== "route-31" && (
            <article>
              <h1 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-bold leading-[1.05] [overflow-wrap:anywhere]">
                {selected.name}
              </h1>
              <p className="mt-5 text-[17px] leading-relaxed text-[var(--ink-soft)]">
                Description coming soon.
              </p>
              <div className="mt-8">
                <DexNav
                  key={selected.id}
                  areaId={selected.id}
                  areaName={selected.name}
                />
              </div>
            </article>
          )}
      </main>

      {zoom && (
        <Lightbox
          src={zoom.src}
          alt={zoom.alt}
          map={zoom.map}
          onClose={() => setZoom(null)}
        />
      )}
    </div>
  );
}
