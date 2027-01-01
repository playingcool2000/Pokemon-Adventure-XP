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
import fulljhotoUrl from "container:///mnt/data/src/assets/2a596894abf80385-fulljhoto.webp";
// @ts-ignore - supplied local asset
import newbarkMapUrl from "container:///mnt/data/src/assets/c7d5c8234f77dad9-photo3876000196820077497.jpeg";
// @ts-ignore - supplied local asset
import playerUrl from "container:///mnt/data/src/assets/d54c9832e7eb0e95-image_fe19f4c182d6.webp";
// @ts-ignore - supplied local asset
import jimmyUrl from "container:///mnt/data/src/assets/db9994bf9f085f64-image_80466b481469.webp";
// @ts-ignore - supplied local asset
import vincentUrl from "container:///mnt/data/src/assets/301f8cb9665c2449-image_b91ccfbedddc.webp";
// @ts-ignore - supplied local asset
import caseyUrl from "container:///mnt/data/src/assets/8faa6a1928a8f317-image_63e12bac8afb.webp";
// @ts-ignore - supplied local asset
import lyraUrl from "container:///mnt/data/src/assets/8df8da6c22700c58-image_eac710eddf8f.webp";
// @ts-ignore - supplied local asset
import marinaUrl from "container:///mnt/data/src/assets/8efce3a23c629e20-image_9c91c4ba7146.webp";
// @ts-ignore - supplied local asset
import profElmUrl from "container:///mnt/data/src/assets/fbe9a5ac330dc890-image_d7ea5b1e960f.webp";
// @ts-ignore - supplied local asset
import playerHouseUrl from "container:///mnt/data/src/assets/3207ff9524fea958-image_76042dc37cf2.webp";
// @ts-ignore - supplied local asset
import profElmLabUrl from "container:///mnt/data/src/assets/b7d6f7bee6c44d24-image_4f075d13b854.webp";
// @ts-ignore - supplied local asset
import pokemonCenterUrl from "container:///mnt/data/src/assets/197bf8ba8830493f-image_54ba8fbbbe50.webp";
// @ts-ignore - supplied local asset
import pokeMartUrl from "container:///mnt/data/src/assets/c47216777f653dce-image_458369e8fb31.webp";
// @ts-ignore - supplied local asset
import generalHospitalUrl from "container:///mnt/data/src/assets/bc36ad4382d07a05-image_6f81ffda4b03.webp";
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
    img: vincentUrl,
    en: "Jimmy's friendly rival — calm, clever, and always thinking one move ahead.",
    tl: "Ang palakaibigang karibal ni Jimmy — kalmado, matalino, at laging nauuna ng isang hakbang mag-isip.",
  },
  {
    name: "Casey",
    img: caseyUrl,
    en: "A cheerful Trainer with her Elekid and Chikorita, full of spirit and team pride.",
    tl: "Isang masayahing Trainer kasama ang Elekid at Chikorita niya, puno ng sigla at pagmamalaki sa team.",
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
    tl: "Si Prof. Elm sa loob ng laboratoryo niya, nag-aaral ng Pokemon eggs at tumutulong sa mga bagong Trainer na magsimula.",
  },
];

const NEWBARK_PLACES: GuideCard[] = [
  {
    name: "Player House",
    img: playerHouseUrl,
    en: "Player's home in Newbark Town, where every great Jhoto journey begins.",
    tl: "Ang bahay ni Player sa Newbark Town, kung saan nagsisimula ang bawat dakilang paglalakbay sa Jhoto.",
  },
  {
    name: "Prof. Elm Laboratory",
    img: profElmLabUrl,
    en: "Prof. Elm's lab, where new Trainers receive their first Pokemon and Pokedex.",
    tl: "Ang laboratoryo ni Prof. Elm, kung saan natatanggap ng mga bagong Trainer ang una nilang Pokemon at Pokedex.",
  },
  {
    name: "Pokemon Center",
    img: pokemonCenterUrl,
    en: "Heal your Pokemon here for free and rest before heading back out on the road.",
    tl: "Pagalingin dito nang libre ang Pokemon mo at magpahinga bago muling bumiyahe.",
  },
  {
    name: "Poke Mart",
    img: pokeMartUrl,
    en: "Buy Poke Balls, Potions, and other supplies for the journey ahead.",
    tl: "Bumili ng Poke Balls, Potions, at iba pang gamit para sa darating na paglalakbay.",
  },
  {
    name: "Pokemon Trainer School",
    img: "trainer-school.webp",
    en: "Young Trainers learn the basics of battles, types, and caring for Pokemon here.",
    tl: "Dito natututunan ng mga batang Trainer ang basics ng laban, types, at pag-aalaga ng Pokemon.",
  },
  {
    name: "General Hospital",
    img: generalHospitalUrl,
    en: "The town hospital that looks after the people of Newbark Town.",
    tl: "Ang ospital ng bayan na nag-aalaga sa mga tao ng Newbark Town.",
  },
  {
    name: "Jimmy House",
    img: "jimmy-house.webp",
    en: "Jimmy's home, not far from Player House in the heart of town.",
    tl: "Ang bahay ni Jimmy, malapit lang sa Player House sa gitna ng bayan.",
  },
  {
    name: "Vincent House",
    img: "vincent-house.webp",
    en: "Vincent's home, where he plans his next battle strategy.",
    tl: "Ang bahay ni Vincent, kung saan niya pinaplano ang susunod niyang strategy sa laban.",
  },
  {
    name: "Casey House",
    img: "casey-house.webp",
    en: "Casey's home, full of energy — just like Casey and her Pokemon.",
    tl: "Ang bahay ni Casey, puno ng sigla — katulad ni Casey at ng Pokemon niya.",
  },
  {
    name: "Lyra House",
    img: "lyra-house.webp",
    en: "Lyra's cozy home, where Azurill and Marill love to play.",
    tl: "Ang maaliwalas na bahay ni Lyra, kung saan gustong-gustong maglaro nina Azurill at Marill.",
  },
  {
    name: "Marina House",
    img: "marina-house.webp",
    en: "Marina's home, where the Top Coordinator practices for her next contest.",
    tl: "Ang bahay ni Marina, kung saan nag-eensayo ang Top Coordinator para sa susunod niyang contest.",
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
    tl: "Isang hardin ng cherry blossoms kung saan lumilipad ang mga talulot sa mabangong hangin.",
  },
  {
    name: "Pokemon Center",
    img: "cherrygrove-pokemon-center.webp",
    en: "Heal your Pokemon here for free and rest before heading to Route 30.",
    tl: "Pagalingin dito nang libre ang Pokemon mo at magpahinga bago pumunta sa Route 30.",
  },
  {
    name: "Lookout Hill",
    img: "lookout-hill.webp",
    en: "A hill by the sea with a wide view over Cherrygrove City and the water beyond.",
    tl: "Isang burol sa tabi ng dagat na may malawak na tanawin ng Cherrygrove City at ng tubig sa malayo.",
  },
  {
    name: "Guide Gent's House",
    img: "guide-gent-house.webp",
    en: "Home of the kind Guide Gent, who shows new Trainers around the city.",
    tl: "Bahay ng mabait na si Guide Gent, na naglilibot sa mga bagong Trainer sa lungsod.",
  },
  {
    name: "Berry Orchard",
    img: "berry-orchard.webp",
    en: "Rows of Berry trees where Trainers can pick fresh Berries for the road.",
    tl: "Mga hanay ng Berry trees kung saan makakapitas ang mga Trainer ng sariwang Berries para sa biyahe.",
  },
  {
    name: "Poke Mart",
    img: "cherrygrove-poke-mart.webp",
    en: "Buy Poke Balls, Potions, and other supplies for the journey ahead.",
    tl: "Bumili ng Poke Balls, Potions, at iba pang gamit para sa darating na paglalakbay.",
  },
  {
    name: "Cherrygrove Airport",
    img: "airport-terminal.webp",
    en: "The city's airport terminal, where flights arrive and depart from Cherrygrove.",
    tl: "Ang airport terminal ng lungsod, kung saan dumarating at umaalis ang mga flight mula Cherrygrove.",
  },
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
    /* Legacy fields from older saved rows, migrated on read. */
    level?: string;
    rate?: number;
  };
};

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body || body.error) {
    throw new Error(
      (body && body.error) || `Request failed (${res.status})`,
    );
  }
  return body.data;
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
            {card.img ? (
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
              <p className="mt-2 flex gap-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                <span className="mt-0.5 h-fit shrink-0 rounded bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white">
                  TL
                </span>
                <span>{card.tl}</span>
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
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  const [scale, setScale] = useState(1);
  const clamp = (v: number) => Math.min(3, Math.max(1, Math.round(v * 10) / 10));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${alt}`}
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--ink)]/95 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]"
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
              onClick={() => setScale(1)}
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
        <div className="w-full overflow-auto rounded-xl">
          <img
            src={src}
            alt={alt}
            onClick={() => setScale((s) => (s >= 3 ? 1 : clamp(s + 0.5)))}
            style={{ transform: `scale(${scale})` }}
            className="mx-auto max-h-[calc(100dvh-var(--safe-area-inset-top)-9rem)] w-auto max-w-full cursor-zoom-in object-contain transition-transform duration-200"
          />
        </div>
        <p className="mt-3 text-center text-xs text-white/70">
          Tap the photo or use + / − to zoom. Scroll to pan while zoomed in.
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
  "Using Honey",
  "Pokemon on your party",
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

function normalizeMethod(method?: string): string {
  if (method && (METHODS as readonly string[]).includes(method)) return method;
  if (method && LEGACY_METHODS[method]) return LEGACY_METHODS[method];
  return METHODS[0];
}

type EditorDraft = {
  dex: number | null;
  form: string;
  levelFrom: string;
  levelTo: string;
  rate: string;
  method: string;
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
  return {
    period: entry.value.period,
    name: pokemonByDex(dex).name,
    dex,
    form: normalizeForm(dex, entry.value.form),
    levelFrom,
    levelTo,
    encounterRate: Number.isFinite(rawRate) ? clampInt(rawRate, 1, 99) : 10,
    method:
      entry.value.period === "special"
        ? normalizeMethod(entry.value.method)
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

function conditionLabel(row: { period: Period; method?: string }): string {
  if (row.period === "day") return "Day only";
  if (row.period === "night") return "Night only";
  return row.method ?? METHODS[0];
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
}: {
  dex: number | null;
  fallbackName?: string;
  label: string;
  onSelect: (dex: number) => void;
}) {
  const [query, setQuery] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const lastScrollTopRef = useRef(0);
  /* Scroll adjustment to apply right after a slide, so the Pokemon on
     screen stay exactly where they were (no jump). */
  const pendingAdjustRef = useRef<number | null>(null);
  const touchYRef = useRef<number | null>(null);
  const currentLabel = dex ? pokemonByDex(dex).label : (fallbackName ?? "");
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
          if (e.key === "Enter" && searchStartDex != null) {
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
          className="absolute inset-x-0 top-full z-30 mt-1 max-h-[280px] overflow-y-auto overscroll-contain rounded-xl border border-[var(--line)] bg-white shadow-xl"
        >
          {shown.length === 0 ? (
            <p className="px-3 py-2.5 text-sm text-[var(--ink-soft)]">
              No Pokemon matches. / Walang tumugma.
            </p>
          ) : (
            <>
              <p className="sticky top-0 z-10 border-b border-[var(--line)] bg-white px-3 py-2 text-xs font-extrabold tracking-wide text-[var(--ink-soft)]">
                {windowHint}
              </p>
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
  const fieldLabel =
    "mb-1 block text-[11px] font-extrabold uppercase tracking-[0.1em] text-[var(--ink-soft)]";
  const formId = useId();
  const methodId = useId();
  const { openFormId, setOpenFormId } = useContext(FormDropdownContext);
  const formOpen = openFormId === formId;
  const methodOpen = openFormId === methodId;
  const formRef = useRef<HTMLDivElement | null>(null);
  const formPanelRef = useRef<HTMLDivElement | null>(null);
  const methodRef = useRef<HTMLDivElement | null>(null);
  const methodPanelRef = useRef<HTMLDivElement | null>(null);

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
            className="absolute inset-x-0 top-full z-30 mt-1 max-h-[260px] overflow-y-auto overscroll-contain rounded-xl border border-[var(--line)] bg-white shadow-xl"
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
          <span className={fieldLabel}>Level From</span>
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
      </div>
      <div className={showMethod ? "grid grid-cols-1 gap-2" : ""}>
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
        {showMethod && (
          <div className="relative min-w-0" ref={methodRef}>
            <span className={fieldLabel}>Method · {METHODS.length}</span>
            <button
              type="button"
              onClick={() => setOpenFormId(methodOpen ? null : methodId)}
              aria-haspopup="listbox"
              aria-expanded={methodOpen}
              aria-label={`Method, ${contextLabel}: ${draft.method}. ${METHODS.length} options`}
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
                aria-label={`Method options, ${contextLabel}`}
                className="absolute inset-x-0 top-full z-30 mt-1 max-h-[240px] overflow-y-auto overscroll-contain rounded-xl border border-[var(--line)] bg-white shadow-xl"
              >
                {METHODS.map((method) => {
                  const isSelected = method === draft.method;
                  return (
                    <button
                      key={method}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      aria-label={`Method ${method}, ${contextLabel}`}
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
          </div>
        )}
      </div>
      <div className="min-w-0">{trailing}</div>
    </div>
  );
}

/* One added Pokemon in the list below the editor columns:
   Pokemon | Level (editable From-To) | Encounter Rate (editable) | condition */
function AddedRow({
  entry,
  deleting,
  onUpdate,
  onDelete,
}: {
  entry: DexEntry;
  deleting: boolean;
  onUpdate: (entry: DexEntry, value: DexRowValue) => Promise<boolean>;
  onDelete: (entry: DexEntry) => void;
}) {
  const row = parseEntry(entry);
  const name = displayName(row);
  const [levelFrom, setLevelFrom] = useState(String(row.levelFrom));
  const [levelTo, setLevelTo] = useState(String(row.levelTo));
  const [rate, setRate] = useState(String(row.encounterRate));
  const [showRange, setShowRange] = useState(row.levelFrom !== row.levelTo);

  async function commit(patch: Partial<DexRowValue>) {
    const value: DexRowValue = { ...row, ...patch };
    if (value.period !== "special") delete value.method;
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
    <li className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5 sm:grid sm:grid-cols-[minmax(0,1fr)_8.5rem_5rem_10rem_2.25rem] sm:gap-2">
      <span className="min-w-[6.5rem] flex-1 text-[15px] font-bold leading-snug text-[var(--ink)] [overflow-wrap:anywhere] sm:min-w-0">
        {name}
      </span>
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
        {showRange ? (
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
      <span className="rounded-full bg-[var(--primary)]/10 px-2.5 py-1 text-xs font-bold leading-snug text-[var(--primary-deep)] [overflow-wrap:anywhere]">
        {conditionLabel(row)}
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
  const [error, setError] = useState<string | null>(null);
  const pendingKey = useRef<string | null>(null);

  async function add() {
    if (busy) return;
    if (!draft.dex) {
      setError("Pumili muna ng Pokemon. / Pick a Pokemon first.");
      return;
    }
    const fromRaw = Number(draft.levelFrom);
    if (draft.levelFrom.trim() === "" || !Number.isFinite(fromRaw)) {
      setError("Ilagay ang Level From (2-100). / Enter Level From (2-100).");
      return;
    }
    const rateRaw = Number(draft.rate);
    if (draft.rate.trim() === "" || !Number.isFinite(rateRaw)) {
      setError("Ilagay ang Encounter Rate (1%-99%). / Enter Encounter Rate (1%-99%).");
      return;
    }
    let levelFrom = clampInt(fromRaw, 2, 100);
    let levelTo =
      draft.levelTo.trim() === ""
        ? levelFrom
        : clampInt(Number(draft.levelTo) || levelFrom, 2, 100);
    if (levelTo < levelFrom) [levelFrom, levelTo] = [levelTo, levelFrom];
    if (!pendingKey.current) {
      pendingKey.current = `dex-${areaId}-${meta.id}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    }
    setBusy(true);
    setError(null);
    const value: DexRowValue = {
      period: meta.id,
      name: pokemonByDex(draft.dex).name,
      dex: Math.trunc(Number(draft.dex)),
      form: normalizeForm(draft.dex, draft.form),
      levelFrom,
      levelTo,
      encounterRate: clampInt(rateRaw, 1, 99),
      ...(meta.id === "special" ? { method: draft.method } : {}),
    };
    const ok = await onAdd(value, pendingKey.current);
    if (ok) {
      /* Reset/clear this column right away for the next Pokemon. */
      pendingKey.current = null;
      setDraft(EMPTY_DRAFT);
    } else {
      setError("Hindi na-save, subukan ulit. / Could not save, try again.");
    }
    setBusy(false);
  }

  return (
    <div className="min-w-0 rounded-xl border border-[var(--line)] bg-[var(--paper)]/60 p-3">
      <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-[var(--ink)]">
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
          style={{ background: meta.tone }}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        {meta.label}
      </h3>
      <p className="mb-3 mt-1.5 text-xs leading-snug text-[var(--ink-soft)]">
        {meta.id === "day" && "Day only — lalabas lang sa umaga."}
        {meta.id === "night" && "Night only — lalabas lang sa gabi."}
        {meta.id === "special" &&
          "Lalabas lang kapag ginamit ang method. / Only appears when the method is used."}
      </p>
      <EditorFields
        draft={draft}
        contextLabel={meta.label}
        showMethod={meta.id === "special"}
        onChange={(next) => {
          pendingKey.current = null;
          setError(null);
          setDraft(next);
        }}
        trailing={
          <>
            {error && (
              <p
                role="alert"
                className="mb-2 rounded-lg bg-[var(--accent)]/10 px-2.5 py-2 text-xs font-semibold text-[var(--accent)] [overflow-wrap:anywhere]"
              >
                {error}
              </p>
            )}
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

function DexNav({ areaId, areaName }: { areaId: string; areaName: string }) {
  const collection = dexCollectionFor(areaId);
  /* Per-area Dex Nav On/Off, saved in its own collection so turning one
     area ON never affects another. Untouched areas have no record and
     stay OFF automatically. Turning OFF only hides the Dex Nav; added
     Pokemon rows in `collection` are never deleted by the toggle. */
  const toggleCollection = `dexnav_toggle_${areaId.replace(/-/g, "_")}`;
  const [enabled, setEnabled] = useState(false);
  const [toggleLoading, setToggleLoading] = useState(true);
  const [toggleBusy, setToggleBusy] = useState(false);
  const [toggleError, setToggleError] = useState<string | null>(null);
  const pendingToggleKey = useRef<{ key: string; enabled: boolean } | null>(
    null,
  );
  /* The switch itself is local state and flips instantly on tap; saving
     it runs in the background and never blocks or undoes the flip. */
  const toggleRecordIdRef = useRef<string | null>(null);
  const toggleSaveChain = useRef<Promise<void>>(Promise.resolve());
  const userToggledRef = useRef(false);
  const [entries, setEntries] = useState<DexEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(
    null,
  );
  const [openFormId, setOpenFormId] = useState<string | null>(null);
  /* Day only first, then Night only, then Special methods; insertion
     order is kept inside each group. */
  const sorted = [...entries].sort(
    (a, b) => PERIOD_RANK[a.value.period] - PERIOD_RANK[b.value.period],
  );

  useEffect(() => {
    if (!enabled) {
      /* OFF: editor columns and the added list stay hidden (not shown);
         the saved rows themselves are kept untouched. */
      setLoading(false);
      return;
    }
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
        setLoadError(null);
      } catch {
        if (!cancelled) {
          setLoadError("Saved Dex Nav entries could not be loaded right now.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [collection, enabled]);

  /* Load this area's saved On/Off state. No saved record = OFF. */
  useEffect(() => {
    let cancelled = false;
    setEnabled(false);
    setToggleLoading(true);
    setToggleError(null);
    (async () => {
      try {
        const data = await api("records.list", {
          collection: toggleCollection,
        });
        if (cancelled) return;
        const records = (data?.records ?? []).filter(
          (r: { value?: { enabled?: unknown } }) =>
            r?.value && typeof r.value.enabled === "boolean",
        );
        const latest = records.reduce(
          (
            best: { id: string; value: { enabled: boolean }; updated_at?: string } | null,
            r: { id: string; value: { enabled: boolean }; updated_at?: string },
          ) =>
            !best ||
            String(r.updated_at ?? "") >= String(best.updated_at ?? "")
              ? r
              : best,
          null,
        );
        if (latest) {
          if (!toggleRecordIdRef.current) {
            toggleRecordIdRef.current = latest.id;
          }
          /* Never override a switch the user already tapped. */
          if (!userToggledRef.current) {
            setEnabled(latest.value.enabled === true);
          }
        }
      } catch {
        /* Saved On/Off could not be loaded: stay OFF locally; the
           switch still works the moment it is tapped. */
      } finally {
        if (!cancelled) setToggleLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [toggleCollection]);

  /* Flip this area's switch instantly from local state: tapping ON
     shows the Day/Night/Special columns right away, with no waiting
     on the server. The new On/Off value is then saved in the
     background (queued, so rapid taps save in order); if that save
     fails the switch stays as tapped and only a note says it was not
     saved. Turning OFF hides the Dex Nav without deleting any added
     Pokemon. */
  function toggleDexNav() {
    const next = !enabled;
    userToggledRef.current = true;
    setEnabled(next);
    if (!next) setOpenFormId(null);
    setToggleError(null);
    setToggleBusy(true);
    toggleSaveChain.current = toggleSaveChain.current.then(async () => {
      try {
        let saved;
        if (toggleRecordIdRef.current) {
          saved = await api("records.replace", {
            collection: toggleCollection,
            id: toggleRecordIdRef.current,
            value: { areaId, enabled: next },
          });
        } else {
          if (
            !pendingToggleKey.current ||
            pendingToggleKey.current.enabled !== next
          ) {
            pendingToggleKey.current = {
              key: `dexnav-toggle-${areaId}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
              enabled: next,
            };
          }
          saved = await api("records.create", {
            collection: toggleCollection,
            value: { areaId, enabled: next },
            idempotency_key: pendingToggleKey.current.key,
          });
          pendingToggleKey.current = null;
        }
        toggleRecordIdRef.current = saved.id;
      } catch {
        setToggleError(
          next
            ? "Naka-ON na ang Dex Nav dito; hindi lang na-save ang switch, kaya baka naka-OFF ito pagbalik mo. / Dex Nav is ON here; only saving the switch failed, so it may be OFF when you return."
            : "Naka-OFF na ang Dex Nav dito; hindi lang na-save ang switch, kaya baka naka-ON ito pagbalik mo. / Dex Nav is OFF here; only saving the switch failed, so it may be ON when you return.",
        );
      } finally {
        setToggleBusy(false);
      }
    });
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
      setMessage({
        kind: "ok",
        text: `${displayName(value)} added — ${conditionLabel(value)}.`,
      });
      return true;
    } catch {
      setMessage({
        kind: "error",
        text: "Could not save the row. Check your connection and tap Add again. / Hindi na-save, subukan ulit.",
      });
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
      setMessage({ kind: "ok", text: `${displayName(value)} saved.` });
      return true;
    } catch {
      setMessage({
        kind: "error",
        text: `Could not save the ${displayName(value)} row. Try the change again. / Hindi na-save, subukan ulit.`,
      });
      return false;
    }
  }

  async function deleteEntry(entry: DexEntry) {
    setDeletingId(entry.id);
    setMessage(null);
    try {
      await api("records.delete", { collection, id: entry.id });
      setEntries((prev) => prev.filter((e) => e.id !== entry.id));
      setMessage({ kind: "ok", text: `${displayName(parseEntry(entry))} removed.` });
    } catch {
      setMessage({
        kind: "error",
        text: `Could not remove ${displayName(parseEntry(entry))}. Try again.`,
      });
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
          this toggle is the only thing shown in the section. */}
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
          {(toggleLoading || toggleBusy) && (
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin text-[var(--ink-soft)]"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
      {toggleError && (
        <p
          role="alert"
          className="mt-3 rounded-xl bg-[var(--accent)]/10 px-3 py-2 text-sm font-semibold text-[var(--accent)] [overflow-wrap:anywhere]"
        >
          {toggleError}
        </p>
      )}
      {enabled && (
      <>

      <div className="mt-4 flex flex-col gap-3">
        {message && (
          <p
            role="status"
            className={`rounded-xl px-3 py-2 text-sm font-semibold [overflow-wrap:anywhere] ${
              message.kind === "ok"
                ? "bg-[var(--primary)]/10 text-[var(--primary-deep)]"
                : "bg-[var(--accent)]/10 text-[var(--accent)]"
            }`}
          >
            {message.text}
          </p>
        )}
        {loadError && !loading && (
          <p role="status" className="rounded-xl bg-[var(--gold)]/20 px-3 py-2 text-sm font-semibold text-[var(--ink)]">
            {loadError}
          </p>
        )}
      </div>

      {loading ? (
        <p className="mt-5 flex items-center gap-2 text-sm text-[var(--ink-soft)]">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Loading saved encounters…
        </p>
      ) : (
        <>
          {/* Only three editor columns: Day, Night, Special Encounter. */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PERIODS.map((p) => (
              <EditorColumn key={p.id} meta={p} areaId={areaId} onAdd={addEntry} />
            ))}
          </div>

          {/* Added Pokemon list for this route/area, below the columns. */}
          <div className="mt-7">
            <h3 className="font-display text-[22px] font-bold text-[var(--ink)]">
              {areaName}
            </h3>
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
            {sorted.length === 0 ? (
              <p className="mt-3 rounded-xl border border-dashed border-[var(--line)] px-3 py-4 text-sm text-[var(--ink-soft)]">
                Wala pang Pokemon dito. / No Pokemon added yet.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--paper)]/50">
                {sorted.map((entry) => {
                  const row = parseEntry(entry);
                  return (
                    <AddedRow
                      key={`${entry.id}-${row.dex}-${row.form}-${row.levelFrom}-${row.levelTo}-${row.encounterRate}-${row.method ?? ""}`}
                      entry={entry}
                      deleting={deletingId === entry.id}
                      onUpdate={updateEntry}
                      onDelete={(rowEntry) => void deleteEntry(rowEntry)}
                    />
                  );
                })}
              </ul>
            )}
          </div>
        </>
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
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);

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
          onZoom={() => setZoom({ src: fulljhotoUrl, alt: "Full Jhoto Map" })}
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
                  setZoom({ src: newbarkMapUrl, alt: "Newbark Town map" })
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
            <div className="mt-8">
              <DexNav
                key="newbark-town"
                areaId="newbark-town"
                areaName="Newbark Town"
              />
            </div>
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
          </article>
        )}

        {selected?.id === "cherrygrove-city" && (
          <article>
            <h1 className="font-display text-[clamp(2rem,7vw,3.25rem)] font-bold leading-[1.05]">
              Cherrygrove City
            </h1>
            <div className="mt-4">
              <HeroPhoto
                src="cherrygrove-city.webp"
                alt="Cherrygrove City"
                onZoom={() =>
                  setZoom({ src: "cherrygrove-city.webp", alt: "Cherrygrove City" })
                }
              />
            </div>
            <p className="mt-5 max-w-3xl text-[17px] leading-relaxed">
              Cherrygrove City is the city of fragrant flowers, lying between
              Route 29 and Route 30. Travelers stop here for its airport,
              stroll through Sakura Garden, and climb Lookout Hill by the sea
              for the view.
            </p>
            <p className="mt-2 max-w-3xl text-[17px] leading-relaxed text-[var(--ink-soft)]">
              Ang Cherrygrove City ay ang lungsod ng mababangong bulaklak,
              nasa pagitan ng Route 29 at Route 30. Humihinto dito ang mga
              manlalakbay para sa airport nito, namamasyal sa Sakura Garden,
              at umaakyat sa Lookout Hill sa tabi ng dagat para sa tanawin.
            </p>
            <div className="mt-8">
              <DexNav
                key="cherrygrove-city"
                areaId="cherrygrove-city"
                areaName="Cherrygrove City"
              />
            </div>
            <div className="mt-10">
              <GuideCardGrid
                title="Places"
                cards={CHERRYGROVE_PLACES}
                onZoom={(card) =>
                  card.img && setZoom({ src: card.img, alt: card.name })
                }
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
              <PhotoSlot label="Route 29 — header photo" tall />
            </div>
            <p className="mt-5 max-w-3xl text-[17px] leading-relaxed">
              Route 29 connects Newbark Town, through its south Route 29 Gate,
              to Cherrygrove City at its north Route 29 Gate. Windmill Hill is
              to the west, the Windmill Turbines stand to the northeast, and
              Route 26 branches east toward Tohjo Falls.
            </p>
            <div className="mt-8">
              <DexNav key="route-29" areaId="route-29" areaName="Route 29" />
            </div>
          </article>
        )}

        {selected &&
          selected.id !== "newbark-town" &&
          selected.id !== "cherrygrove-city" &&
          selected.id !== "route-29" && (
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
        <Lightbox src={zoom.src} alt={zoom.alt} onClose={() => setZoom(null)} />
      )}
    </div>
  );
}
