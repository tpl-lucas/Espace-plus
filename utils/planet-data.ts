export interface PlanetDetails {
  id: string;
  name: string;
  texture: string;
  color: string;
  details: {
    description: string;
    rotation: string;
    orbitalPeriod: string;
    radius: string;
    temperature: string;
    gravity: string;
    moons: string;
  };
  composition: {
    description: string;
  };
  surface: {
    description: string;
  };
  sound: {
    description: string;
    audioUrl: string | null;
  };
}

export const PLANETS_DATA: Record<string, PlanetDetails> = {
  soleil: {
    id: "soleil",
    name: "Le Soleil",
    texture: "/planetes/sun.jpg",
    color: "#ff9500",
    details: {
      description:
        "Le Soleil est l'étoile au centre de notre système solaire. C'est une sphère presque parfaite de plasma chaud, chauffée par des réactions de fusion nucléaire en son cœur. Il représente 99,86 % de la masse totale du système solaire et fournit l'énergie nécessaire à la vie sur Terre.",
      rotation: "25,05 jours",
      orbitalPeriod: "225–250 millions d'années",
      radius: "696 340 km",
      temperature: "5 505 °C (surface)",
      gravity: "274 m/s²",
      moons: "8 planètes en orbite",
    },
    composition: {
      description:
        "Le Soleil est composé principalement d'hydrogène (73,46 %) et d'hélium (24,85 %). Les réactions de fusion nucléaire dans son noyau convertissent l'hydrogène en hélium, libérant une quantité colossale d'énergie. Le noyau atteint une température de 15 millions de degrés Celsius et une pression 250 milliards de fois celle de la surface terrestre.",
    },
    surface: {
      description:
        "La surface visible du Soleil, appelée photosphère, présente une texture granulaire causée par les cellules de convection. On y observe des taches solaires, zones plus froides et sombres liées au champ magnétique. La couronne solaire, visible lors des éclipses, s'étend sur des millions de kilomètres avec des températures dépassant 1 million de degrés.",
    },
    sound: {
      description:
        "Les sons du Soleil, reproduits à partir de données spatiales, offrent une interprétation unique des vibrations solaires. Les oscillations acoustiques du Soleil, captées par les instruments de la NASA, révèlent un bourdonnement grave et continu.",
      audioUrl: null,
    },
  },
  mercure: {
    id: "mercure",
    name: "Mercure",
    texture: "/planetes/mercury.jpg",
    color: "#b5b5b5",
    details: {
      description:
        "Mercure est la plus petite planète du système solaire et la plus proche du Soleil. et la premiere planete la plus chaude Elle n'a pratiquement pas d'atmosphère, ce qui entraîne des variations de température extrêmes entre le jour et la nuit. Sa surface criblée de cratères ressemble à celle de la Lune.",
      rotation: "58,65 jours",
      orbitalPeriod: "87,97 jours",
      radius: "2 439 km",
      temperature: "-173 à 427 °C",
      gravity: "3,7 m/s²",
      moons: "0",
    },
    composition: {
      description:
        "Mercure possède un noyau de fer exceptionnellement grand, représentant environ 85 % de son rayon. Ce noyau est partiellement fondu, générant un faible champ magnétique. La fine couche de silicates qui l'entoure est bien moins épaisse que celle des autres planètes telluriques.",
    },
    surface: {
      description:
        "La surface de Mercure est couverte de cratères d'impact, de plaines lisses et de falaises abruptes appelées rupes. Le bassin Caloris, d'un diamètre de 1 550 km, est l'une des plus grandes structures d'impact du système solaire. L'absence d'atmosphère signifie qu'il n'y a aucune érosion.",
    },
    sound: {
      description:
        "Les sons de Mercure, reproduits à partir de données spatiales, offrent une interprétation unique des vibrations magnétosphériques. La magnétosphère de Mercure produit des oscillations subtiles captées par la sonde MESSENGER.",
      audioUrl: null,
    },
  },
  venus: {
    id: "venus",
    name: "Vénus",
    texture: "/planetes/venus.jpg",
    color: "#e8cda0",
    details: {
      description:
        "Vénus est la deuxième planète du système solaire et la plus chaude, avec une température de surface suffisante pour faire fondre le plomb. Surnommée l'étoile du berger, elle est enveloppée d'une épaisse atmosphère de dioxyde de carbone qui crée un effet de serre dévastateur.",
      rotation: "243,02 jours (rétrograde)",
      orbitalPeriod: "224,7 jours",
      radius: "6 051 km",
      temperature: "462 °C",
      gravity: "8,87 m/s²",
      moons: "0",
    },
    composition: {
      description:
        "Vénus possède une atmosphère dense composée à 96,5 % de dioxyde de carbone, avec des nuages d'acide sulfurique. La pression atmosphérique à la surface est 92 fois supérieure à celle de la Terre. Sa structure interne est probablement similaire à celle de la Terre, avec un noyau de fer et un manteau rocheux.",
    },
    surface: {
      description:
        "La surface de Vénus est dominée par de vastes plaines volcaniques, des hauts plateaux et des milliers de volcans. Maat Mons, le plus grand volcan, culmine à 8 km. La planète a été entièrement resurfacée par le volcanisme il y a environ 500 millions d'années, effaçant la plupart des cratères d'impact.",
    },
    sound: {
      description:
        "Les sons de Vénus, reproduits à partir de données spatiales, offrent une interprétation unique des vibrations atmosphériques. L'épaisse atmosphère de Vénus crée des phénomènes acoustiques uniques, avec des vents violents dans la haute atmosphère.",
      audioUrl: null,
    },
  },
  terre: {
    id: "terre",
    name: "La Terre",
    texture: "/planetes/earth.jpg",
    color: "#4a90d9",
    details: {
      description:
        "La Terre est la troisième planète à partir du Soleil et la seule planète connue à abriter la vie. Environ 29,2 % de la surface terrestre est constituée de terres, tandis que les 70,8 % restants sont couverts d'eau. Ses propriétés physiques et son histoire géologique ont permis à la vie d'évoluer et de prospérer.",
      rotation: "0,99 jours",
      orbitalPeriod: "365,26 jours",
      radius: "6 371 km",
      temperature: "16 degrés",
      gravity: "9,81 m/s²",
      moons: "1 (la Lune)",
    },
    composition: {
      description:
        "L'intérieur de la Terre, comme celui des autres planètes telluriques, est divisé en couches selon leurs propriétés chimiques ou physiques (rhéologiques). La couche externe est une croûte solide en silicate, chimiquement distincte, qui est soutenue par un manteau solide très visqueux.",
    },
    surface: {
      description:
        "La surface de la Terre est façonnée par la tectonique des plaques, l'érosion et le volcanisme. Les océans couvrent 361 millions de km², avec une profondeur moyenne de 3 688 m. Les chaînes de montagnes, les fosses océaniques et les volcans témoignent de l'activité géologique continue de notre planète.",
    },
    sound: {
      description:
        "Les sons des planètes, reproduits à partir de données spatiales, offrent une interprétation unique des vibrations cosmiques. Chaque planète ayant sa propre signature sonore distincte.",
      audioUrl: null,
    },
  },
  mars: {
    id: "mars",
    name: "Mars",
    texture: "/planetes/mars.jpg",
    color: "#c1440e",
    details: {
      description:
        "Mars est la quatrième planète du système solaire, surnommée la planète rouge en raison de l'oxyde de fer qui couvre sa surface. Elle possède la plus haute montagne du système solaire, Olympus Mons, et le plus grand canyon, Valles Marineris. C'est la future destination de l'exploration humaine.",
      rotation: "1,03 jours",
      orbitalPeriod: "687 jours",
      radius: "3 389 km",
      temperature: "-63 °C (moyenne)",
      gravity: "3,72 m/s²",
      moons: "2 (Phobos, Deimos)",
    },
    composition: {
      description:
        "Mars possède un noyau dense composé principalement de fer, de nickel et de soufre, entouré d'un manteau de silicates. Son atmosphère ténue, composée à 95 % de dioxyde de carbone, ne retient que peu de chaleur. Des dépôts de glace d'eau existent aux pôles et sous la surface.",
    },
    surface: {
      description:
        "La surface de Mars présente un contraste saisissant : l'hémisphère nord est constitué de plaines basses et lisses, tandis que l'hémisphère sud est couvert de cratères et de hauts plateaux. Olympus Mons s'élève à 21,9 km d'altitude. Valles Marineris s'étend sur 4 000 km de long et atteint 7 km de profondeur.",
    },
    sound: {
      description:
        "Les sons de Mars, reproduits à partir de données captées par le rover Perseverance, révèlent une atmosphère silencieuse ponctuée par le sifflement du vent martien. La vitesse du son sur Mars est plus lente que sur Terre en raison de la fine atmosphère.",
      audioUrl: null,
    },
  },
  jupiter: {
    id: "jupiter",
    name: "Jupiter",
    texture: "/planetes/jupiter.jpg",
    color: "#c88b3a",
    details: {
      description:
        "Jupiter est la plus grande planète du système solaire, une géante gazeuse dont la masse est 2,5 fois supérieure à celle de toutes les autres planètes combinées. Sa Grande Tache Rouge est une tempête anticyclonique plus grande que la Terre qui fait rage depuis au moins 350 ans.",
      rotation: "0,41 jours",
      orbitalPeriod: "11,86 ans",
      radius: "69 911 km",
      temperature: "-110 °C (nuages)",
      gravity: "24,79 m/s²",
      moons: "95 confirmées",
    },
    composition: {
      description:
        "Jupiter est composée principalement d'hydrogène (90 %) et d'hélium (10 %). Sous l'épaisse atmosphère, la pression est si intense que l'hydrogène se transforme en un état métallique liquide, conduisant l'électricité et générant le puissant champ magnétique de la planète. Un petit noyau rocheux pourrait exister au centre.",
    },
    surface: {
      description:
        "Jupiter n'a pas de surface solide. Son atmosphère est constituée de bandes nuageuses alternées, poussées par des vents atteignant 620 km/h. La Grande Tache Rouge, large de 16 350 km, est la plus grande tempête du système solaire. Des éclairs gigantesques illuminent les couches profondes de l'atmosphère.",
    },
    sound: {
      description:
        "Les sons de Jupiter, captés par les sondes Voyager et Juno, révèlent des émissions radio intenses générées par son immense magnétosphère. Ces signaux, convertis en audio, produisent des sons étranges et envoûtants.",
      audioUrl: null,
    },
  },
  saturne: {
    id: "saturne",
    name: "Saturne",
    texture: "/planetes/saturn.jpg",
    color: "#e8d5a3",
    details: {
      description:
        "Saturne est la sixième planète du système solaire, célèbre pour son spectaculaire système d'anneaux composés de milliards de particules de glace et de roche. C'est la deuxième plus grande planète et sa densité est si faible qu'elle flotterait sur l'eau si un océan assez grand existait.",
      rotation: "0,44 jours",
      orbitalPeriod: "29,46 ans",
      radius: "58 232 km",
      temperature: "-140 °C",
      gravity: "10,44 m/s²",
      moons: "146 confirmées",
    },
    composition: {
      description:
        "Saturne est composée à 96 % d'hydrogène et 3 % d'hélium. Son intérieur contient probablement un noyau rocheux entouré d'hydrogène métallique. Les anneaux, bien que larges de 282 000 km, ne font que 10 mètres d'épaisseur en moyenne et sont composés de particules allant de grains de sable à des blocs de la taille d'une maison.",
    },
    surface: {
      description:
        "Comme Jupiter, Saturne n'a pas de surface solide. Son atmosphère présente des bandes nuageuses et des tempêtes, dont un hexagone permanent au pôle nord d'environ 30 000 km de diamètre. Les vents peuvent atteindre 1 800 km/h à l'équateur, les plus rapides du système solaire.",
    },
    sound: {
      description:
        "Les sons de Saturne, captés par la sonde Cassini, incluent les émissions radio de ses aurores et les interactions entre le vent solaire et sa magnétosphère. Chaque anneau produit une signature acoustique distincte lorsque les particules entrent en collision.",
      audioUrl: null,
    },
  },
  uranus: {
    id: "uranus",
    name: "Uranus",
    texture: "/planetes/uranus.jpg",
    color: "#73c2d4",
    details: {
      description:
        "Uranus est la septième planète du système solaire, une géante de glace qui se distingue par son axe de rotation incliné à 98°, la faisant littéralement rouler sur son orbite. Découverte en 1781 par William Herschel, c'est la première planète trouvée à l'aide d'un télescope.",
      rotation: "0,72 jours (rétrograde)",
      orbitalPeriod: "84,01 ans",
      radius: "25 362 km",
      temperature: "-224 °C",
      gravity: "8,87 m/s²",
      moons: "28 confirmées",
    },
    composition: {
      description:
        "Uranus est composée d'un manteau de glaces d'eau, d'ammoniac et de méthane entourant un petit noyau rocheux. Le méthane dans sa haute atmosphère absorbe la lumière rouge, lui donnant sa teinte bleu-vert caractéristique. Son intérieur pourrait contenir un océan d'eau supercritique.",
    },
    surface: {
      description:
        "Uranus possède l'atmosphère la plus froide du système solaire. Sa surface nuageuse apparaît relativement uniforme, mais des observations récentes ont révélé des tempêtes et des bandes nuageuses. Ses 13 anneaux fins et sombres sont composés de particules extrêmement sombres.",
    },
    sound: {
      description:
        "Les sons d'Uranus, reproduits à partir de données de Voyager 2, révèlent les interactions entre le vent solaire et sa magnétosphère asymétrique. L'inclinaison extrême de son axe crée des modèles magnétosphériques uniques.",
      audioUrl: null,
    },
  },
  neptune: {
    id: "neptune",
    name: "Neptune",
    texture: "/planetes/pluto.jpg",
    color: "#3f54ba",
    details: {
      description:
        "Neptune est la huitième et dernière planète du système solaire, une géante de glace balayée par les vents les plus violents jamais mesurés, atteignant 2 100 km/h. Invisible à l'œil nu, elle a été découverte en 1846 grâce à des calculs mathématiques prédisant sa position.",
      rotation: "0,67 jours",
      orbitalPeriod: "164,8 ans",
      radius: "24 622 km",
      temperature: "-218 °C",
      gravity: "11,15 m/s²",
      moons: "16 confirmées",
    },
    composition: {
      description:
        "Neptune est similaire à Uranus dans sa composition : un manteau de glaces d'eau, d'ammoniac et de méthane autour d'un noyau rocheux. Cependant, Neptune génère 2,6 fois plus de chaleur qu'elle n'en reçoit du Soleil, suggérant une source d'énergie interne importante.",
    },
    surface: {
      description:
        "L'atmosphère de Neptune est la plus dynamique du système solaire externe. La Grande Tache Sombre, observée par Voyager 2, était un anticyclone de la taille de la Terre. Des nuages de méthane s'élèvent à grande altitude, projetant des ombres sur les couches inférieures.",
    },
    sound: {
      description:
        "Les sons de Neptune, reproduits à partir de données de Voyager 2, offrent une interprétation des vents les plus rapides du système solaire. Les émissions radio de sa magnétosphère créent une signature sonore profonde et mystérieuse.",
      audioUrl: null,
    },
  },
};

export const getPlanetBySlug = (slug: string): PlanetDetails | null => {
  return PLANETS_DATA[slug.toLowerCase()] || null;
};

export const getAllPlanetSlugs = (): string[] => {
  return Object.keys(PLANETS_DATA);
};