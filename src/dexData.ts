/* Pokedex data for the Dex Nav editor.
   #0001-#1025 official Pokemon through Pecharunt.
   #1026-#1049 extra Pokemon, each with its literal name only.
   #1050-#1103 extra Pokemon, each with its literal name only.
   Every dex number #0001-#1103 has a real name; none is blank.
   Every form of a Pokemon keeps the same dex number. */

const OFFICIAL = [
  /* Gen 1: #0001-#0151 */
  "Bulbasaur|Ivysaur|Venusaur|Charmander|Charmeleon|Charizard|Squirtle|Wartortle|Blastoise|Caterpie",
  "Metapod|Butterfree|Weedle|Kakuna|Beedrill|Pidgey|Pidgeotto|Pidgeot|Rattata|Raticate",
  "Spearow|Fearow|Ekans|Arbok|Pikachu|Raichu|Sandshrew|Sandslash|Nidoran♀|Nidorina",
  "Nidoqueen|Nidoran♂|Nidorino|Nidoking|Clefairy|Clefable|Vulpix|Ninetales|Jigglypuff|Wigglytuff",
  "Zubat|Golbat|Oddish|Gloom|Vileplume|Paras|Parasect|Venonat|Venomoth|Diglett",
  "Dugtrio|Meowth|Persian|Psyduck|Golduck|Mankey|Primeape|Growlithe|Arcanine|Poliwag",
  "Poliwhirl|Poliwrath|Abra|Kadabra|Alakazam|Machop|Machoke|Machamp|Bellsprout|Weepinbell",
  "Victreebel|Tentacool|Tentacruel|Geodude|Graveler|Golem|Ponyta|Rapidash|Slowpoke|Slowbro",
  "Magnemite|Magneton|Farfetch'd|Doduo|Dodrio|Seel|Dewgong|Grimer|Muk|Shellder",
  "Cloyster|Gastly|Haunter|Gengar|Onix|Drowzee|Hypno|Krabby|Kingler|Voltorb",
  "Electrode|Exeggcute|Exeggutor|Cubone|Marowak|Hitmonlee|Hitmonchan|Lickitung|Koffing|Weezing",
  "Rhyhorn|Rhydon|Chansey|Tangela|Kangaskhan|Horsea|Seadra|Goldeen|Seaking|Staryu",
  "Starmie|Mr. Mime|Scyther|Jynx|Electabuzz|Magmar|Pinsir|Tauros|Magikarp|Gyarados",
  "Lapras|Ditto|Eevee|Vaporeon|Jolteon|Flareon|Porygon|Omanyte|Omastar|Kabuto",
  "Kabutops|Aerodactyl|Snorlax|Articuno|Zapdos|Moltres|Dratini|Dragonair|Dragonite|Mewtwo",
  "Mew",
  /* Gen 2: #0152-#0251 */
  "Chikorita|Bayleef|Meganium|Cyndaquil|Quilava|Typhlosion|Totodile|Croconaw|Feraligatr|Sentret",
  "Furret|Hoothoot|Noctowl|Ledyba|Ledian|Spinarak|Ariados|Crobat|Chinchou|Lanturn",
  "Pichu|Cleffa|Igglybuff|Togepi|Togetic|Natu|Xatu|Mareep|Flaaffy|Ampharos",
  "Bellossom|Marill|Azumarill|Sudowoodo|Politoed|Hoppip|Skiploom|Jumpluff|Aipom|Sunkern",
  "Sunflora|Yanma|Wooper|Quagsire|Espeon|Umbreon|Murkrow|Slowking|Misdreavus|Unown",
  "Wobbuffet|Girafarig|Pineco|Forretress|Dunsparce|Gligar|Steelix|Snubbull|Granbull|Qwilfish",
  "Scizor|Shuckle|Heracross|Sneasel|Teddiursa|Ursaring|Slugma|Magcargo|Swinub|Piloswine",
  "Corsola|Remoraid|Octillery|Delibird|Mantine|Skarmory|Houndour|Houndoom|Kingdra|Phanpy",
  "Donphan|Porygon2|Stantler|Smeargle|Tyrogue|Hitmontop|Smoochum|Elekid|Magby|Miltank",
  "Blissey|Raikou|Entei|Suicune|Larvitar|Pupitar|Tyranitar|Lugia|Ho-Oh|Celebi",
  /* Gen 3: #0252-#0386 */
  "Treecko|Grovyle|Sceptile|Torchic|Combusken|Blaziken|Mudkip|Marshtomp|Swampert|Poochyena",
  "Mightyena|Zigzagoon|Linoone|Wurmple|Silcoon|Beautifly|Cascoon|Dustox|Lotad|Lombre",
  "Ludicolo|Seedot|Nuzleaf|Shiftry|Taillow|Swellow|Wingull|Pelipper|Ralts|Kirlia",
  "Gardevoir|Surskit|Masquerain|Shroomish|Breloom|Slakoth|Vigoroth|Slaking|Nincada|Ninjask",
  "Shedinja|Whismur|Loudred|Exploud|Makuhita|Hariyama|Azurill|Nosepass|Skitty|Delcatty",
  "Sableye|Mawile|Aron|Lairon|Aggron|Meditite|Medicham|Electrike|Manectric|Plusle",
  "Minun|Volbeat|Illumise|Roselia|Gulpin|Swalot|Carvanha|Sharpedo|Wailmer|Wailord",
  "Numel|Camerupt|Torkoal|Spoink|Grumpig|Spinda|Trapinch|Vibrava|Flygon|Cacnea",
  "Cacturne|Swablu|Altaria|Zangoose|Seviper|Lunatone|Solrock|Barboach|Whiscash|Corphish",
  "Crawdaunt|Baltoy|Claydol|Lileep|Cradily|Anorith|Armaldo|Feebas|Milotic|Castform",
  "Kecleon|Shuppet|Banette|Duskull|Dusclops|Tropius|Chimecho|Absol|Wynaut|Snorunt",
  "Glalie|Spheal|Sealeo|Walrein|Clamperl|Huntail|Gorebyss|Relicanth|Luvdisc|Bagon",
  "Shelgon|Salamence|Beldum|Metang|Metagross|Regirock|Regice|Registeel|Latias|Latios",
  "Kyogre|Groudon|Rayquaza|Jirachi|Deoxys",
  /* Gen 4: #0387-#0493 */
  "Turtwig|Grotle|Torterra|Chimchar|Monferno|Infernape|Piplup|Prinplup|Empoleon|Starly",
  "Staravia|Staraptor|Bidoof|Bibarel|Kricketot|Kricketune|Shinx|Luxio|Luxray|Budew",
  "Roserade|Cranidos|Rampardos|Shieldon|Bastiodon|Burmy|Wormadam|Mothim|Combee|Vespiquen",
  "Pachirisu|Buizel|Floatzel|Cherubi|Cherrim|Shellos|Gastrodon|Ambipom|Drifloon|Drifblim",
  "Buneary|Lopunny|Mismagius|Honchkrow|Glameow|Purugly|Chingling|Stunky|Skuntank|Bronzor",
  "Bronzong|Bonsly|Mime Jr.|Happiny|Chatot|Spiritomb|Gible|Gabite|Garchomp|Munchlax",
  "Riolu|Lucario|Hippopotas|Hippowdon|Skorupi|Drapion|Croagunk|Toxicroak|Carnivine|Finneon",
  "Lumineon|Mantyke|Snover|Abomasnow|Weavile|Magnezone|Lickilicky|Rhyperior|Tangrowth|Electivire",
  "Magmortar|Togekiss|Yanmega|Leafeon|Glaceon|Gliscor|Mamoswine|Porygon-Z|Gallade|Probopass",
  "Dusknoir|Froslass|Rotom|Uxie|Mesprit|Azelf|Dialga|Palkia|Heatran|Regigigas",
  "Giratina|Cresselia|Phione|Manaphy|Darkrai|Shaymin|Arceus",
  /* Gen 5: #0494-#0649 */
  "Victini|Snivy|Servine|Serperior|Tepig|Pignite|Emboar|Oshawott|Dewott|Samurott",
  "Patrat|Watchog|Lillipup|Herdier|Stoutland|Purrloin|Liepard|Pansage|Simisage|Pansear",
  "Simisear|Panpour|Simipour|Munna|Musharna|Pidove|Tranquill|Unfezant|Blitzle|Zebstrika",
  "Roggenrola|Boldore|Gigalith|Woobat|Swoobat|Drilbur|Excadrill|Audino|Timburr|Gurdurr",
  "Conkeldurr|Tympole|Palpitoad|Seismitoad|Throh|Sawk|Sewaddle|Swadloon|Leavanny|Venipede",
  "Whirlipede|Scolipede|Cottonee|Whimsicott|Petilil|Lilligant|Basculin|Sandile|Krokorok|Krookodile",
  "Darumaka|Darmanitan|Maractus|Dwebble|Crustle|Scraggy|Scrafty|Sigilyph|Yamask|Cofagrigus",
  "Tirtouga|Carracosta|Archen|Archeops|Trubbish|Garbodor|Zorua|Zoroark|Minccino|Cinccino",
  "Gothita|Gothorita|Gothitelle|Solosis|Duosion|Reuniclus|Ducklett|Swanna|Vanillite|Vanillish",
  "Vanilluxe|Deerling|Sawsbuck|Emolga|Karrablast|Escavalier|Foongus|Amoonguss|Frillish|Jellicent",
  "Alomomola|Joltik|Galvantula|Ferroseed|Ferrothorn|Klink|Klang|Klinklang|Tynamo|Eelektrik",
  "Eelektross|Elgyem|Beheeyem|Litwick|Lampent|Chandelure|Axew|Fraxure|Haxorus|Cubchoo",
  "Beartic|Cryogonal|Shelmet|Accelgor|Stunfisk|Mienfoo|Mienshao|Druddigon|Golett|Golurk",
  "Pawniard|Bisharp|Bouffalant|Rufflet|Braviary|Vullaby|Mandibuzz|Heatmor|Durant|Deino",
  "Zweilous|Hydreigon|Larvesta|Volcarona|Cobalion|Terrakion|Virizion|Tornadus|Thundurus|Reshiram",
  "Zekrom|Landorus|Kyurem|Keldeo|Meloetta|Genesect",
  /* Gen 6: #0650-#0721 */
  "Chespin|Quilladin|Chesnaught|Fennekin|Braixen|Delphox|Froakie|Frogadier|Greninja|Bunnelby",
  "Diggersby|Fletchling|Fletchinder|Talonflame|Scatterbug|Spewpa|Vivillon|Litleo|Pyroar|Flabébé",
  "Floette|Florges|Skiddo|Gogoat|Pancham|Pangoro|Furfrou|Espurr|Meowstic|Honedge",
  "Doublade|Aegislash|Spritzee|Aromatisse|Swirlix|Slurpuff|Inkay|Malamar|Binacle|Barbaracle",
  "Skrelp|Dragalge|Clauncher|Clawitzer|Helioptile|Heliolisk|Tyrunt|Tyrantrum|Amaura|Aurorus",
  "Sylveon|Hawlucha|Dedenne|Carbink|Goomy|Sliggoo|Goodra|Klefki|Phantump|Trevenant",
  "Pumpkaboo|Gourgeist|Bergmite|Avalugg|Noibat|Noivern|Xerneas|Yveltal|Zygarde|Diancie",
  "Hoopa|Volcanion",
  /* Gen 7: #0722-#0809 */
  "Rowlet|Dartrix|Decidueye|Litten|Torracat|Incineroar|Popplio|Brionne|Primarina|Pikipek",
  "Trumbeak|Toucannon|Yungoos|Gumshoos|Grubbin|Charjabug|Vikavolt|Crabrawler|Crabominable|Oricorio",
  "Cutiefly|Ribombee|Rockruff|Lycanroc|Wishiwashi|Mareanie|Toxapex|Mudbray|Mudsdale|Dewpider",
  "Araquanid|Fomantis|Lurantis|Morelull|Shiinotic|Salandit|Salazzle|Stufful|Bewear|Bounsweet",
  "Steenee|Tsareena|Comfey|Oranguru|Passimian|Wimpod|Golisopod|Sandygast|Palossand|Pyukumuku",
  "Type: Null|Silvally|Minior|Komala|Turtonator|Togedemaru|Mimikyu|Bruxish|Drampa|Dhelmise",
  "Jangmo-o|Hakamo-o|Kommo-o|Tapu Koko|Tapu Lele|Tapu Bulu|Tapu Fini|Cosmog|Cosmoem|Solgaleo",
  "Lunala|Nihilego|Buzzwole|Pheromosa|Xurkitree|Celesteela|Kartana|Guzzlord|Necrozma|Magearna",
  "Marshadow|Poipole|Naganadel|Stakataka|Blacephalon|Zeraora|Meltan|Melmetal",
  /* Gen 8 + Hisui: #0810-#0905 */
  "Grookey|Thwackey|Rillaboom|Scorbunny|Raboot|Cinderace|Sobble|Drizzile|Inteleon|Skwovet",
  "Greedent|Rookidee|Corvisquire|Corviknight|Blipbug|Dottler|Orbeetle|Nickit|Thievul|Gossifleur",
  "Eldegoss|Wooloo|Dubwool|Chewtle|Drednaw|Yamper|Boltund|Rolycoly|Carkol|Coalossal",
  "Applin|Flapple|Appletun|Silicobra|Sandaconda|Cramorant|Arrokuda|Barraskewda|Toxel|Toxtricity",
  "Sizzlipede|Centiskorch|Clobbopus|Grapploct|Sinistea|Polteageist|Hatenna|Hattrem|Hatterene|Impidimp",
  "Morgrem|Grimmsnarl|Obstagoon|Perrserker|Cursola|Sirfetch'd|Mr. Rime|Runerigus|Milcery|Alcremie",
  "Falinks|Pincurchin|Snom|Frosmoth|Stonjourner|Eiscue|Indeedee|Morpeko|Cufant|Copperajah",
  "Dracozolt|Arctozolt|Dracovish|Arctovish|Duraludon|Dreepy|Drakloak|Dragapult|Zacian|Zamazenta",
  "Eternatus|Kubfu|Urshifu|Zarude|Regieleki|Regidrago|Glastrier|Spectrier|Calyrex|Wyrdeer",
  "Kleavor|Ursaluna|Basculegion|Sneasler|Overqwil|Enamorus",
  /* Gen 9: #0906-#1025 */
  "Sprigatito|Floragato|Meowscarada|Fuecoco|Crocalor|Skeledirge|Quaxly|Quaxwell|Quaquaval|Lechonk",
  "Oinkologne|Tarountula|Spidops|Nymble|Lokix|Pawmi|Pawmo|Pawmot|Tandemaus|Maushold",
  "Fidough|Dachsbun|Smoliv|Dolliv|Arboliva|Squawkabilly|Nacli|Naclstack|Garganacl|Charcadet",
  "Armarouge|Ceruledge|Tadbulb|Bellibolt|Wattrel|Kilowattrel|Maschiff|Mabosstiff|Shroodle|Grafaiai",
  "Bramblin|Brambleghast|Toedscool|Toedscruel|Klawf|Capsakid|Scovillain|Rellor|Rabsca|Flittle",
  "Espathra|Tinkatink|Tinkatuff|Tinkaton|Wiglett|Wugtrio|Bombirdier|Finizen|Palafin|Varoom",
  "Revavroom|Cyclizar|Orthworm|Glimmet|Glimmora|Greavard|Houndstone|Flamigo|Cetoddle|Cetitan",
  "Veluza|Dondozo|Tatsugiri|Annihilape|Clodsire|Farigiraf|Dudunsparce|Kingambit|Great Tusk|Scream Tail",
  "Brute Bonnet|Flutter Mane|Slither Wing|Sandy Shocks|Iron Treads|Iron Bundle|Iron Hands|Iron Jugulis|Iron Moth|Iron Thorns",
  "Frigibax|Arctibax|Baxcalibur|Gimmighoul|Gholdengo|Wo-Chien|Chien-Pao|Ting-Lu|Chi-Yu|Roaring Moon",
  "Iron Valiant|Koraidon|Miraidon|Walking Wake|Iron Leaves|Dipplin|Poltchageist|Sinistcha|Okidogi|Munkidori",
  "Fezandipiti|Ogerpon|Archaludon|Hydrapple|Gouging Fire|Raging Bolt|Iron Boulder|Iron Crown|Terapagos|Pecharunt",
].join("|").split("|");

/* #1026-#1049: every slot has its exact literal name, nothing added. */
const EXTRA_NAMES: Record<number, string> = {
  1026: "Trxatu",
  1027: "Ghost",
  1028: "Porygon3",
  1029: "Nidogod",
  1030: "Kurusu",
  1031: "Akua",
  1032: "Akueria",
  1033: "Boohoo",
  1034: "Ikary",
  1035: "Purakkusu",
  1036: "Taaban",
  1037: "Wartillery",
  1038: "Madaamu",
  1039: "Shibirifegu",
  1040: "Gorochu",
  1041: "Yanmteura",
  1042: "Auredian",
  1043: "Guardia",
  1044: "Blessparce",
  1045: "Dun",
  1046: "Wrongsparce",
  1047: "Porygon3.1",
  1048: "Essence",
  1049: "Sacred Dragon",
};

/* #1050-#1103: every slot has its exact literal name, nothing added. */
const LATE_NAMES =
  "Hanamogura|Hanaryu|Honoguma|Borubea|Dainabea|Mikon|Monja|Jaranra|Gyopin|Para|Hinazu|Konya|Puchikon|Betobebi|Pudi|Baririna|Rippu|Ekushingu|Animon|Tsubomitto|Nameru|Rifi|Hanei|Puku|Mizuuo|Manbo1|Gurotesu|Kokumo|Tsuheddo|Yoroidori|Sani|Paon|Tsuinzu|Peinta|Rinri|Berurun|Mitsuboshi|Haneko|Poponeko|Wataneko|Bomushika|Gifuto|Kotora|Raitora|Norowara|Kyonpan|Urufuman|Wa-Urufu|Rai|En|Sui|Bulu|Teiru|Zapmolcuno".split(
    "|",
  );

export type DexPokemon = { dex: number; name: string; label: string };

export function dexLabel(dex: number, name: string): string {
  return `#${String(dex).padStart(4, "0")} ${name}`;
}

export const POKEMON: DexPokemon[] = Array.from({ length: 1103 }, (_, i) => {
  const dex = i + 1;
  const name =
    dex <= 1025
      ? OFFICIAL[dex - 1]
      : dex <= 1049
        ? EXTRA_NAMES[dex]
        : LATE_NAMES[dex - 1050];
  return { dex, name, label: dexLabel(dex, name) };
});

export function pokemonByDex(dex: number): DexPokemon {
  const id = Math.trunc(Number(dex));
  return POKEMON[Math.min(1103, Math.max(1, Number.isFinite(id) ? id : 1)) - 1];
}

export function findDexByName(name: string): number | null {
  /* Accept legacy saved names carrying a "#number" prefix or a
     source/game suffix in parentheses; only the literal name counts. */
  const q = name
    .trim()
    .toLowerCase()
    .replace(/^#\d+\s*/, "")
    .replace(/\s*\([^)]*\)\s*$/, "")
    .trim();
  if (q === "rinrin") return 1084;
  const hit = POKEMON.find((p) => p.name.toLowerCase() === q);
  return hit ? hit.dex : null;
}

/* ------------------------------- forms ---------------------------------- */

const TYPES = [
  "Normal", "Fire", "Water", "Electric", "Grass", "Ice", "Fighting",
  "Poison", "Ground", "Flying", "Psychic", "Bug", "Rock", "Ghost",
  "Dragon", "Dark", "Steel", "Fairy",
];

const ALCREMIE_FLAVORS = [
  "Vanilla Cream", "Ruby Cream", "Matcha Cream", "Mint Cream",
  "Lemon Cream", "Salted Cream", "Ruby Swirl", "Caramel Swirl",
  "Rainbow Swirl",
];
const ALCREMIE_SWEETS = [
  "Strawberry Sweet", "Berry Sweet", "Love Sweet", "Star Sweet",
  "Clover Sweet", "Flower Sweet", "Ribbon Sweet",
];

/* Exact form lists that must not gain extra entries. */
const EXACT_FORMS: Record<number, string[]> = {
  3: ["Normal", "Mega Venusaur", "Gigantamax Venusaur"],
  6: [
    "Normal", "Mega Charizard X", "Mega Charizard Y",
    "Gigantamax Charizard", "Delta Charizard",
  ],
  17: ["Normal", "Zombie Corpse 4"],
  19: ["Normal", "Alolan"],
  20: ["Normal", "Alolan"],
  31: ["Normal", "Mega Nidoqueen"],
  34: ["Normal", "Mega Nidoking"],
  25: [
    "Normal", "Surfing Pikachu", "Flying Pikachu", "Detective Pikachu",
    "Cosplay Pikachu", "Rock Star Pikachu", "Belle Pikachu",
    "Pop Star Pikachu", "PhD Pikachu", "Libre Pikachu",
    "Original Cap Pikachu", "Hoenn Cap Pikachu", "Sinnoh Cap Pikachu",
    "Unova Cap Pikachu", "Kalos Cap Pikachu", "Alola Cap Pikachu",
    "Partner Cap Pikachu", "World Cap Pikachu", "Partner Pikachu",
    "Gigantamax Pikachu",
  ],
  52: ["Normal", "Alolan", "Galarian", "Gigantamax Meowth"],
  54: ["Normal", "Zombie Corpse 1"],
  80: ["Normal", "Galarian", "Mega Slowbro", "Zombie Corpse 2"],
  95: ["Normal", "Crystal Onix"],
  108: ["Normal", "Zombie Corpse 3"],
  117: ["Normal", "Zombie Corpse 6"],
  122: ["Normal", "Galarian", "Zombie Corpse 5"],
  149: ["Normal", "Delta Dragonite", "Mega Dragonite"],
  150: [
    "Normal", "Mega Mewtwo X", "Mega Mewtwo Y", "Armored Mewtwo",
    "Shadow Mewtwo",
  ],
  208: ["Normal", "Mega Steelix", "Crystal Steelix"],
  250: ["Normal", "Shadow Ho-Oh"],
  282: ["Normal", "Mega Gardevoir", "Delta Gardevoir"],
  330: ["Normal", "Mega Flygon"],
  350: ["Normal", "Mega Milotic"],
  718: ["Cell", "Core", "10%", "50%", "100% Complete", "Mega Zygarde"],
  1103: ["Normal"],
};

/* Base alternate-form lists; regional / Mega / Gigantamax / special /
   Shadow entries below are appended when they apply. */
const BASE_FORMS: Record<number, string[]> = {
  26: ["Normal", "Alolan", "Mega X", "Mega Y"],
  128: [
    "Normal", "Paldean Combat Breed", "Paldean Blaze Breed",
    "Paldean Aqua Breed",
  ],
  133: ["Normal", "Partner Eevee", "Gigantamax"],
  172: ["Normal", "Spiky-eared Pichu"],
  201: [
    ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c) => `Unown ${c}`),
    "Unown !", "Unown ?",
  ],
  249: ["Normal", "Shadow Lugia"],
  250: ["Normal", "Shadow Ho-Oh"],
  351: ["Normal", "Sunny", "Rainy", "Snowy"],
  386: ["Normal", "Attack", "Defense", "Speed"],
  412: ["Plant Cloak", "Sandy Cloak", "Trash Cloak"],
  413: ["Plant Cloak", "Sandy Cloak", "Trash Cloak"],
  421: ["Overcast", "Sunshine"],
  422: ["West Sea", "East Sea"],
  423: ["West Sea", "East Sea"],
  479: ["Normal", "Heat", "Wash", "Frost", "Fan", "Mow"],
  483: ["Normal", "Origin"],
  484: ["Normal", "Origin"],
  487: ["Altered", "Origin"],
  492: ["Land", "Sky"],
  493: [...TYPES],
  521: ["Male", "Female"],
  550: ["Red-Striped", "Blue-Striped", "White-Striped"],
  555: ["Normal", "Zen", "Galarian", "Galarian Zen"],
  585: ["Spring", "Summer", "Autumn", "Winter"],
  586: ["Spring", "Summer", "Autumn", "Winter"],
  592: ["Male", "Female"],
  593: ["Male", "Female"],
  641: ["Incarnate", "Therian"],
  642: ["Incarnate", "Therian"],
  645: ["Incarnate", "Therian"],
  646: ["Normal", "Black Kyurem", "White Kyurem"],
  647: ["Ordinary", "Resolute"],
  648: ["Aria", "Pirouette"],
  649: ["Normal", "Shock Drive", "Burn Drive", "Chill Drive", "Douse Drive"],
  658: ["Normal", "Ash-Greninja (Battle Bond)", "Mega"],
  666: [
    "Meadow Pattern", "Polar Pattern", "Tundra Pattern",
    "Continental Pattern", "Garden Pattern", "Elegant Pattern",
    "Icy Snow Pattern", "Modern Pattern", "Marine Pattern",
    "Archipelago Pattern", "High Plains Pattern", "Sandstorm Pattern",
    "River Pattern", "Monsoon Pattern", "Savanna Pattern", "Sun Pattern",
    "Ocean Pattern", "Jungle Pattern", "Fancy Pattern", "Poké Ball Pattern",
  ],
  668: ["Male", "Female"],
  669: ["Red Flower", "Orange Flower", "Yellow Flower", "Blue Flower", "White Flower"],
  670: [
    "Red Flower", "Orange Flower", "Yellow Flower", "Blue Flower",
    "White Flower", "Eternal Flower", "Mega Floette",
  ],
  671: ["Red Flower", "Orange Flower", "Yellow Flower", "Blue Flower", "White Flower"],
  676: [
    "Natural", "Heart Trim", "Star Trim", "Diamond Trim", "Debutante Trim",
    "Matron Trim", "Dandy Trim", "La Reine Trim", "Kabuki Trim",
    "Pharaoh Trim",
  ],
  678: ["Male", "Female"],
  681: ["Shield", "Blade"],
  710: ["Small Size", "Average Size", "Large Size", "Super Size"],
  711: ["Small Size", "Average Size", "Large Size", "Super Size"],
  716: ["Neutral", "Active"],
  720: ["Confined", "Unbound"],
  741: ["Baile Style", "Pom-Pom Style", "Pa'u Style", "Sensu Style"],
  745: ["Midday", "Midnight", "Dusk"],
  746: ["Solo", "School"],
  773: [...TYPES],
  774: [
    "Meteor", "Red Core", "Orange Core", "Yellow Core", "Green Core",
    "Blue Core", "Indigo Core", "Violet Core",
  ],
  778: ["Disguised", "Busted"],
  800: ["Normal", "Dusk Mane", "Dawn Wings", "Ultra"],
  801: ["Normal", "Original Color", "Mega"],
  845: ["Normal", "Gulping", "Gorging"],
  849: ["Amped", "Low Key", "Gigantamax Amped", "Gigantamax Low Key"],
  854: ["Authentic", "Antique"],
  855: ["Authentic", "Antique"],
  869: [
    ...ALCREMIE_FLAVORS.flatMap((flavor) =>
      ALCREMIE_SWEETS.map((sweet) => `${flavor} (${sweet})`),
    ),
    "Gigantamax",
  ],
  875: ["Ice Face", "Noice Face"],
  876: ["Male", "Female"],
  877: ["Full Belly", "Hangry"],
  888: ["Hero of Many Battles", "Crowned Sword"],
  889: ["Hero of Many Battles", "Crowned Shield"],
  890: ["Normal", "Eternamax"],
  892: [
    "Single Strike", "Rapid Strike", "Gigantamax Single Strike",
    "Gigantamax Rapid Strike",
  ],
  898: ["Normal", "Ice Rider", "Shadow Rider"],
  902: ["Male", "Female"],
  905: ["Incarnate", "Therian"],
  916: ["Male", "Female"],
  925: ["Family of Four", "Family of Three"],
  931: ["Green Plumage", "Blue Plumage", "Yellow Plumage", "White Plumage"],
  964: ["Zero", "Hero"],
  978: ["Curly", "Droopy", "Stretchy"],
  982: ["Two-Segment", "Three-Segment"],
  999: ["Chest", "Roaming"],
  1017: ["Teal Mask", "Wellspring Mask", "Hearthflame Mask", "Cornerstone Mask"],
  1024: ["Normal", "Terastal", "Stellar"],
};

const ALOLAN = new Set([
  19, 20, 26, 27, 28, 37, 38, 50, 51, 52, 53, 74, 75, 76, 88, 89, 103, 105,
]);
const GALARIAN = new Set([
  52, 77, 78, 79, 80, 83, 110, 122, 144, 145, 146, 199, 222, 263, 264,
  554, 555, 562, 618,
]);
const HISUIAN = new Set([
  58, 59, 100, 101, 157, 211, 215, 503, 549, 570, 571, 628, 705, 706, 713,
  724,
]);
const PALDEAN = new Set([194]);

/* Mega Evolution holders, including Legends: Z-A Megas. */
const MEGA = new Set([
  /* X/Y + ORAS */
  3, 9, 15, 18, 65, 80, 94, 115, 127, 130, 142, 181, 208, 212, 214, 229,
  248, 254, 257, 260, 282, 302, 303, 306, 308, 310, 319, 323, 334, 354,
  359, 362, 373, 376, 380, 381, 384, 428, 445, 448, 460, 475, 531, 719,
  /* Legends: Z-A */
  36, 71, 121, 149, 154, 160, 227, 478, 500, 530, 545, 560, 604, 609, 652,
  655, 668, 678, 687, 689, 691, 701, 740, 768, 780, 870,
  /* Z-A DLC */
  358, 485, 491, 623, 807, 952, 970, 978, 998,
]);

/* Second Mega form (Z-A DLC Z Megas). */
const MEGA_Z: Record<number, string> = {
  359: "Mega Absol Z",
  445: "Mega Garchomp Z",
  448: "Mega Lucario Z",
};

const PRIMAL = new Set([382, 383]);

const GIGANTAMAX = new Set([
  3, 9, 12, 68, 94, 99, 131, 143, 169, 186, 569, 809, 812, 815, 818, 823,
  826, 834, 839, 841, 842, 844, 851, 858, 861, 879, 884,
]);

/* Crystal, Delta (only Charizard/Dragonite/Gardevoir), extra Megas,
   and Zombie Corpse forms. */
const SPECIAL_FORMS: Record<number, string[]> = {
  17: ["Zombie Corpse 4"],
  31: ["Mega Nidoqueen"],
  34: ["Mega Nidoking"],
  80: ["Zombie Corpse 2"],
  95: ["Crystal Onix"],
  108: ["Zombie Corpse 3"],
  117: ["Zombie Corpse 6"],
  122: ["Zombie Corpse 5"],
  149: ["Delta Dragonite"],
  208: ["Crystal Steelix"],
  282: ["Delta Gardevoir"],
  330: ["Mega Flygon"],
  350: ["Mega Milotic"],
};

/* Shadow forms: legendaries and mythicals/specials only
   (Shadow Mewtwo, Shadow Lugia, and Shadow Ho-Oh are listed above). */
const SHADOW = new Set([
  144, 145, 146, 151, 243, 244, 245, 251, 377, 378, 379, 380, 381, 382,
  383, 384, 385, 386, 480, 481, 482, 483, 484, 485, 486, 487, 488, 489,
  490, 491, 492, 493, 494, 638, 639, 640, 641, 642, 643, 644, 645, 646,
  647, 648, 649, 716, 717, 719, 720, 721, 785, 786, 787, 788, 791, 792,
  800, 801, 802, 807, 808, 809, 888, 889, 890, 893, 894, 895, 896, 897,
  898, 905, 1001, 1002, 1003, 1004, 1007, 1008, 1014, 1015, 1016, 1024,
  1025,
]);

export function formsFor(dex: number): string[] {
  /* Numeric dex number is the single key everywhere: coerce first, so a
     saved "19" / "0019" string can never miss the number-keyed maps. */
  const id = Math.trunc(Number(dex));
  if (!Number.isFinite(id) || id < 1 || id > 1103) return ["Normal"];
  const name = POKEMON[id - 1].name;
  /* Expand generic entries to full visible names: Mega Venusaur,
     Gigantamax Pikachu, Mega Charizard X, ... */
  const display = (form: string): string => {
    if (form === "Mega") return `Mega ${name}`;
    if (form === "Mega X") return `Mega ${name} X`;
    if (form === "Mega Y") return `Mega ${name} Y`;
    if (form === "Gigantamax") return `Gigantamax ${name}`;
    const gmaxSuffix = ["Amped", "Low Key", "Single Strike", "Rapid Strike"].find(
      (suffix) => form === `Gigantamax ${suffix}`,
    );
    if (gmaxSuffix) return `Gigantamax ${name} (${gmaxSuffix})`;
    return form;
  };
  const exact = EXACT_FORMS[id];
  if (exact) return [...new Set(exact.map(display))];
  const forms = [...(BASE_FORMS[id] ?? ["Normal"])];
  const add = (form: string) => {
    if (!forms.includes(form)) forms.push(form);
  };
  if (ALOLAN.has(id)) add("Alolan");
  if (GALARIAN.has(id)) add("Galarian");
  if (HISUIAN.has(id)) add("Hisuian");
  if (PALDEAN.has(id)) add("Paldean");
  if (MEGA.has(id)) add("Mega");
  if (MEGA_Z[id]) add(MEGA_Z[id]);
  if (PRIMAL.has(id)) add("Primal");
  if (GIGANTAMAX.has(id)) add("Gigantamax");
  for (const form of SPECIAL_FORMS[id] ?? []) add(form);
  if (SHADOW.has(id)) add("Shadow");
  return [...new Set(forms.map(display))];
}

/* Map a saved form value onto the current form list, including legacy
   short names ("Mega", "Gigantamax", "Mega X") saved by older versions,
   so a saved row never falls back to Normal by accident. */
export function normalizeForm(dex: number, form?: string | null): string {
  const forms = formsFor(dex);
  /* Drop any legacy source/game label saved after the form name. */
  const saved = (form ?? "")
    .trim()
    .replace(/\s*\((?:fanmade|beta|team rocket edition|z-a)\)\s*$/i, "")
    .trim();
  if (!saved) return forms[0];
  if (forms.includes(saved)) return saved;
  const name = pokemonByDex(dex).name;
  const legacy: Record<string, string> = {
    Mega: `Mega ${name}`,
    "Mega X": `Mega ${name} X`,
    "Mega Y": `Mega ${name} Y`,
    Gigantamax: `Gigantamax ${name}`,
    "Gigantamax Amped": `Gigantamax ${name} (Amped)`,
    "Gigantamax Low Key": `Gigantamax ${name} (Low Key)`,
    "Gigantamax Single Strike": `Gigantamax ${name} (Single Strike)`,
    "Gigantamax Rapid Strike": `Gigantamax ${name} (Rapid Strike)`,
  };
  if (legacy[saved] && forms.includes(legacy[saved])) return legacy[saved];
  const partial = forms.find(
    (f) =>
      f.toLowerCase().startsWith(saved.toLowerCase()) ||
      f.toLowerCase().includes(saved.toLowerCase()),
  );
  return partial ?? forms[0];
}
