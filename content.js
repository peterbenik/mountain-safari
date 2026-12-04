/*
  Mountain Safari — content data (Slovak / sk)
  Every copy string, tour, testimonial, FAQ and process step used by index.html
  lives in this single object. To add Polish, clone this file to content.pl.js,
  translate the string VALUES only (keep every key identical), and swap the
  <script src="content.js"> tag in index.html for <script src="content.pl.js">.
  main.js never contains hard-coded copy — it only reads from window.MS_CONTENT.

  DRAFT-CONTENT FLAG: the client replaced the summer lineup on 2026-08-18.
  Mnich, Grossglockner, Matterhorn, Eiger and Obergabelhorn were dropped;
  Lomnický štít, Ľadový štít, Vysoká and Monte Rosa were added in their place.
  All 7 "leto" tours and the single "zima" tour (zimny-lomnicky-stit) now have
  real copy, pricing and photography. The rest of the winter catalogue (skialp
  + kurzy) was removed on request and is being re-added one tour at a time.
  OPEN: Monte Rosa has no `included` list, and the monte-rosa-leto source photo
  is only 800x400 — soft on the detail-page hero. Both need client input.
*/
window.MS_CONTENT = {
  meta: {
    lang: "sk",
    siteTitle: "Mountain Safari — Horskí vodcovia Vysoké Tatry",
    metaDescription: "IVBV/UIAGM/IFMGA licencovaní horskí vodcovia vo Vysokých Tatrách. Súkromné výstupy šité na mieru — od ľahkých túr po náročné štíty.",
  },

  nav: {
    logoText: "Mountain Safari",
    links: [
      { label: "Túry", href: "#tours" },
      { label: "O nás", href: "#about" },
      { label: "Proces", href: "#process" },
      { label: "Recenzie", href: "#testimonials" },
      { label: "Galéria", href: "#gallery" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "Rezervovať",
    phone: "+421903624085",
    phoneDisplay: "+421 903 624 085",
    phoneDisplayShort: "0903 624 085",
    phoneAriaLabel: "Zavolať nám",
  },

  hero: {
    bgImage: "brand_assets/Background.webp",
    bgImageAlt: "Panoráma zasneženého tatranského hrebeňa za úsvitu",
    badgeImage: "brand_assets/ivbv-ifmga-uiagm.webp",
    badgeImageAlt: "IVBV/UIAGM/IFMGA — certifikát horského vodcu",
    eyebrow: "Vysoké Tatry — zážitok na celý život",
    heading: "Dobrodružstvo, na ktoré budete spomínať celý život.",
    subheading: "Horskí vodcovia IVBV/UIAGM/IFMGA do Vysokých Tatier a Álp.",
    ctaLabel: "Vyberte si vrchol",
    ctaHref: "#tours",
    ctaSecondaryLabel: "Mám otázku",
  },

  about: {
    eyebrow: "Kto na vás dá pozor?",
    heading: "Kto na vás dá pozor?",
    paragraph: [
      "Voláme sa Anton Sedlák a Štefan Krasňan.",
      "Sme dvaja horskí vodcovia s medzinárodnou licenciou **IVBV/UIAGM/IFMGA** a máme za sebou stovky úspešných výstupov vo Vysokých Tatrách a v Alpách.",
      "Tempo a trasu vám vždy nastavíme na mieru, aby ste to nielen zvládli, ale aj si to užili.",
      "Ak sú podmienky v deň výstupu nepriaznivé, nemáme problém **preložiť váš termín** alebo **vrátiť vám peniaze**.",
      "Váš zážitok z cesty na vrchol je pre nás priorita a urobíme všetko pre to, aby ste svoje limity prekonali tým najbezpečnejším spôsobom.",
      "Nie ste si istý, či by ste svoju túru zvládli?",
      "**Zavolajte nám.**",
    ],
    ctaPrimaryLabel: "Zavolajte nám",
    ctaSecondaryLabel: "Napíšte nám",
    photoAnton: "brand_assets/Anton.webp",
    photoAntonAlt: "Anton Sedlák, horský vodca IVBV/UIAGM/IFMGA",
    photoStefan: "brand_assets/stefan-krasnan.webp",
    photoStefanAlt: "Štefan Krasňan, horský vodca IVBV/UIAGM/IFMGA",
    nameAnton: "Anton",
    nameStefan: "Štefan",
  },

  toursSection: {
    eyebrow: "Výber túry",
    heading: "Ktorý je váš vysnívaný vrch?",
    difficultyLabel: "Obtiažnosť:",
    priceFromLabel: "Od",
    priceOnRequestLabel: "Cena na vyžiadanie",
    guideRatioPrefix: "Max",
    guideRatioSuffix: "na vodcu",
    guideRatioUnit: { one: "osoba", few: "osoby", many: "osôb" },
    ctaLabel: "Viac info",
    ctaReserveLabel: "Rezervovať",
    callCtaLabel: "Zavolajte nám",
    showAllLabel: "Zobraziť všetkých {count} túr",
    showLessLabel: "Zobraziť menej",
  },

  seasonToggle: {
    heading: "Ktorý je váš vysnívaný vrch?",
    options: [
      { id: "leto", label: "Letné túry" },
      { id: "zima", label: "Zimné túry" },
    ],
    defaultSeason: "leto",
    regionLabels: { tatry: "Vysoké Tatry", alpy: "Alpy", svet: "Svet" },
    emptyState: "Žiadne túry v tejto kategórii.",
    liveAnnounceTemplate: "Zobrazené: {season} — {count} túr",
  },

  tours: [
    /* ===== LETO — Vysoké Tatry (show all) ===== */
    {
      id: "gerlach",
      slug: "gerlachovsky-stit",
      name: "Gerlachovský štít",
      location: "2655 m n.m.",
      duration: "1 deň",
      difficulty: 3,
      priceFrom: 430,
      currency: "€",
      season: "leto",
      region: "tatry",
      guideRatio: "3:1",
      showOnLp: true,
      featured: true,
      image: "brand_assets/Gerlachovský.webp",
      imageAlt: "Výstup na Gerlachovský štít, najvyšší vrch Slovenska",
      description: "Výstup vedie zo Sliezskeho domu cez Velickú dolinu a exponovanú Velickú próbu istenú lanom. Z vrcholu sa otvára výhľad na celé Tatry a kus Slovenska, aký zdola nikdy neuvidíte.",
      link: "https://www.mountainsafari.sk/kurzy/gerlachovsky-stit/",
      meetingPoint: "Tatranská Polianka, Vysoké Tatry",
      meetingTime: "cca 4:00 až 7:30 (podľa sezóny a počasia)",
      pricingDetail: [
        { label: "1 osoba", price: 430, unit: "€" },
        { label: "2 osoby", price: 450, unit: "€ (225 €/os.)" },
        { label: "3 osoby", price: 500, unit: "€ (167 €/os.)" },
      ],
      // Zimná cena (november – apríl) existuje, ale Gerlachovský štít nemá vlastnú zimnú kartu
      // na mountainsafari.sk/sezona/zima/ — pozri poznámku v odpovedi, treba ujasniť s klientom.
      winterPricingDetail: [
        { label: "1 osoba", price: 450, unit: "€" },
        { label: "2 osoby", price: 500, unit: "€ (250 €/os.)" },
      ],
      routes: [
        { name: "Klasická trasa", duration: "8 h", maxGroup: 3 },
        { name: "Tatarkova ferrata", duration: "9 h", maxGroup: 2 },
        { name: "Martinova cesta", duration: "10 až 12 h", maxGroup: 2 },
      ],
      included: [
        "Plánovanie a realizácia horským vodcom IVBV/UIAGM/IFMGA vrátane jeho nákladov",
        "Požičanie výstroje (sedačka, prilba, cepín, mačky)",
      ],
      excluded: [
        "Transport Tatranská Polianka do Sliezskeho domu a späť: 20 €/osoba",
      ],
    },
    {
      id: "lomnicky",
      slug: "lomnicky-stit",
      name: "Lomnický štít",
      location: "2634 m n.m.",
      duration: "1 deň",
      difficulty: 2,
      priceFrom: 390,
      currency: "€",
      season: "leto",
      region: "tatry",
      guideRatio: "3:1",
      showOnLp: true,
      image: "brand_assets/lomnicky-stit-leto.webp",
      imageAlt: "Letný výstup na Lomnický štít vo Vysokých Tatrách",
      description: "Jeden z najvyšších a najikonickejších vrcholov Slovenska. Výstup na Lomnický štít vedie divokým vysokohorským terénom, mimo značených turistických chodníkov, cez skalné pasáže a exponované úseky istené lanom. Odmenou je vrchol vo výške 2 634 m a jedinečný výhľad na Vysoké Tatry, Belianske Tatry aj hlboko do slovenského a poľského vnútrozemia.",
      meetingPoint: "Tatranská Lomnica, Vysoké Tatry",
      meetingTime: "8:00",
      pricingDetail: [
        { label: "1 osoba", price: 390, unit: "€" },
        { label: "2 osoby", price: 430, unit: "€ (215 €/os.)" },
        { label: "3 osoby", price: 450, unit: "€ (150 €/os.)" },
      ],
      longDescription: [
        "Tento výstup vedú výhradne licencovaní horskí vodcovia (IVBV/UIAGM/IFMGA), ktorí dokonale poznajú terén, počasie aj aktuálne podmienky. Celý deň sa venujeme jednej skupine. Tempo aj konkrétnu trasu prispôsobíme vašim skúsenostiam, kondícii a podmienkam v horách.",
        "Bezpečnosť je u nás na prvom mieste. Pred výstupom si spoločne prejdeme plán, techniku aj potrebnú výstroj a počas náročných pasáží ste istení lanom a neustále pod dohľadom vodcu. Cieľom nie je len stáť na vrchole Lomnického štítu, ale zažiť Tatry z perspektívy, ktorú z turistického chodníka nikdy neuvidíte.",
      ],
      routes: [
        { name: "Klasická cesta", duration: "6 h", maxGroup: 3 },
        { name: "Téryho kuloár", duration: "7 h", maxGroup: 2 },
        { name: "Medené lávky", duration: "8 h", maxGroup: 2 },
        { name: "Birkenmajerova hrana", duration: "6 h", maxGroup: 2 },
      ],
      included: [
        "Plánovanie a realizácia horským vodcom IVBV/UIAGM/IFMGA vrátane jeho nákladov",
        "Požičanie výstroje (sedačka, prilba, cepín, mačky)",
      ],
      excluded: [
        "Transport Tatranská Lomnica na Lomnické sedlo a späť: cca 40 €/osoba (www.vt.sk)",
      ],
    },
    {
      id: "ladovy",
      slug: "ladovy-stit",
      name: "Ľadový štít",
      location: "2627 m n.m.",
      duration: "1 deň",
      difficulty: 3,
      priceFrom: 430,
      currency: "€",
      season: "leto",
      region: "tatry",
      guideRatio: "3:1",
      showOnLp: true,
      image: "brand_assets/ladovy-stit-leto.webp",
      imageAlt: "Výstup na Ľadový štít, tretí najvyšší vrch Slovenska",
      description: "Tretí najvyšší vrch Slovenska a jeden z najmohutnejších tatranských štítov. Výstup na Ľadový štít (2 627 m) vedie nádherným vysokohorským prostredím Malej Studenej doliny, okolo Téryho chaty a ďalej mimo značených turistických chodníkov cez strmé skalné a exponované hrebene. Z vrcholu sa otvára fantastický výhľad na najvyššie štíty Vysokých Tatier a okolité doliny.",
      meetingPoint: "Hrebienok alebo Téryho chata",
      meetingTime: "Hrebienok 4:00 až 6:00, Téryho chata 7:00 až 8:00",
      pricingDetail: [
        { label: "1 osoba", price: 430, unit: "€" },
        { label: "2 osoby", price: 470, unit: "€ (235 €/os.)" },
        { label: "3 osoby", price: 500, unit: "€ (167 €/os.)" },
      ],
      longDescription: [
        "Tento výstup vedú výhradne licencovaní horskí vodcovia (IVBV/UIAGM/IFMGA), ktorí dokonale poznajú terén, počasie aj aktuálne podmienky. Celý deň sa venujeme jednej skupine. Tempo aj priebeh výstupu prispôsobíme vašim skúsenostiam, kondícii a podmienkam v horách.",
        "Bezpečnosť je u nás na prvom mieste. Pred výstupom si spoločne prejdeme plán, techniku aj potrebnú výstroj a v exponovaných pasážach ste istení lanom a pod neustálym dohľadom vodcu. Ľadový štít nie je len ďalší vrchol, je to poctivý vysokohorský deň v srdci Tatier a zážitok, na ktorý sa nezabúda.",
      ],
      routes: [
        { name: "Cesta cez Ľadového koňa", duration: "6 h", maxGroup: 3 },
        { name: "Hrebeň Ľadových štítov", duration: "7 h", maxGroup: 2 },
      ],
      included: [
        "Plánovanie a realizácia horským vodcom IVBV/UIAGM/IFMGA vrátane jeho nákladov",
        "Požičanie výstroje (sedačka, prilba, cepín, mačky)",
      ],
    },
    {
      id: "vysoka",
      slug: "vysoka",
      name: "Vysoká",
      location: "2547 m n.m.",
      duration: "1 deň",
      difficulty: 3,
      priceFrom: 430,
      currency: "€",
      season: "leto",
      region: "tatry",
      guideRatio: "3:1",
      showOnLp: true,
      image: "brand_assets/vysoka-leto.webp",
      imageAlt: "Výstup na Vysokú vo Vysokých Tatrách",
      description: "Jeden z najkrajších a najcharakteristickejších vrcholov Vysokých Tatier. Vysoká (2 547 m) so svojím typickým dvojvrcholom patrí medzi tatranské klasiky. Výstup vedie cez Mengusovskú dolinu, okolo Popradského plesa a ďalej divokým vysokohorským terénom mimo značených turistických chodníkov. Záverečné skalné a exponované pasáže absolvujete istení lanom.",
      meetingPoint: "Popradské pleso",
      meetingTime: "4:00 až 6:00",
      pricingDetail: [
        { label: "1 osoba", price: 430, unit: "€" },
        { label: "2 osoby", price: 470, unit: "€ (235 €/os.)" },
        { label: "3 osoby", price: 500, unit: "€ (167 €/os.)" },
      ],
      longDescription: [
        "Z vrcholu sa otvára nádherný výhľad na Gerlach, Rysy, Končistú aj okolité tatranské doliny.",
        "Tento výstup vedú výhradne licencovaní horskí vodcovia (IVBV/UIAGM/IFMGA), ktorí dokonale poznajú terén, počasie aj aktuálne podmienky. Celý deň sa venujeme jednej skupine. Tempo aj trasu prispôsobíme vašim skúsenostiam, kondícii a podmienkam v horách.",
        "Bezpečnosť je u nás na prvom mieste. Pred výstupom si spoločne prejdeme plán, techniku aj potrebnú výstroj a počas náročnejších pasáží ste istení lanom a pod dohľadom vodcu. Vysoká ponúka presne to, čo si človek predstaví pod skutočným tatranským dobrodružstvom: dlhý horský deň, lezenie, expozíciu a vrchol, na ktorý vedie cesta ďaleko od turistických chodníkov.",
      ],
      routes: [
        { name: "Klasická cesta", duration: "8 h", maxGroup: 3 },
        { name: "Koruna Vysokej", duration: "10 h", maxGroup: 2 },
      ],
      included: [
        "Plánovanie a realizácia horským vodcom IVBV/UIAGM/IFMGA vrátane jeho nákladov",
        "Požičanie výstroje (sedačka, prilba, cepín, mačky)",
      ],
      excluded: [
        "Transport zo zastávky TEŽ Popradské Pleso k Hotelu Popradské pleso: 10 €/osoba",
      ],
    },

    /* ===== LETO — Alpy ===== */
    {
      id: "montblanc",
      slug: "mont-blanc",
      name: "Mont Blanc",
      location: "4808 m n.m.",
      duration: "5 dní",
      difficulty: 3,
      priceFrom: 1700,
      currency: "€",
      season: "leto",
      region: "alpy",
      guideRatio: "2:1",
      showOnLp: true,
      image: "brand_assets/Mont blanc.webp",
      imageAlt: "Výstup na Mont Blanc, najvyšší vrch Álp",
      description: "Pridajte sa k nám na nezabudnuteľné dobrodružstvo na vrchol Mont Blancu, legendárnu „strechu Európy“. V sprievode skúseného a certifikovaného horského vodcu sa bezpečne a sebavedome vydáte cez ľadovce, skalnaté hrebene a dychberúcu alpskú scenériu.",
      link: "https://www.mountainsafari.sk/kurzy/vystup-na-mont-blanc-4808m/",
      meetingPoint: "Chamonix / Nid d'Aigle, Francúzsko",
      pricingDetail: [
        { label: "Dvojdňový výstup, 2 osoby", price: 1700, unit: "€" },
        { label: "Aklimatizačná túra (Francúzsko)", price: 600, unit: "€/deň" },
        { label: "Aklimatizačná túra (Švajčiarsko)", price: 800, unit: "€/deň" },
      ],
      pricingNote: "Program sa uvádza aj ako „od 2 900 €“ za celý 5-dňový program vrátane aklimatizácie.",
      requirements: [
        "Bezpečná chôdza v náročnom exponovanom teréne",
        "Isté používanie mačiek a cepínu na ľade a firne",
        "Lezenie v obtiažnosti II (UIAA)",
        "Výborná fyzická kondícia",
      ],
      included: [
        "Plánovanie a realizácia horským vodcom IVBV/UIAGM/IFMGA",
        "Požičanie výstroje (cepín, mačky)",
      ],
      excluded: [
        "Ubytovanie a polpenzia na chatách, doprava lanovkami",
      ],
    },
    {
      id: "monterosa",
      slug: "monte-rosa",
      name: "Monte Rosa",
      location: "4634 m n.m.",
      duration: "3 dni",
      difficulty: 4,
      priceFrom: 950,
      currency: "€",
      season: "leto",
      region: "alpy",
      guideRatio: "2:1",
      showOnLp: true,
      image: "brand_assets/monte-rosa-leto.webp",
      imageAlt: "Výstup na Dufourspitze v masíve Monte Rosa",
      description: "Najvyšší horský masív Švajčiarska a jedno z najväčších vysokohorských dobrodružstiev Álp. Cieľom je Dufourspitze (4 634 m), najvyšší vrchol masívu Monte Rosa a druhý najvyšší vrch Álp. Výstup vedie svetom ľadovcov, obrovských snehových plání a vysokých štvortisícoviek, s panorámou Matterhornu a veľkej časti Západných Álp.",
      meetingPoint: "Zermatt, Švajčiarsko",
      pricingDetail: [
        { label: "1 osoba", price: 1700, unit: "€" },
        { label: "2 osoby", price: 950, unit: "€/os. (spolu 1900 €)" },
      ],
      longDescription: [
        "Na rozdiel od jednodňových tatranských výstupov je Monte Rosa skutočná vysokohorská expedícia. Výstupu predchádza aklimatizácia a noc na horskej chate. Samotný vrcholový deň začína ešte za tmy a vedie cez rozsiahly ľadovec až k záverečnému exponovanému hrebeňu Dufourspitze, kde sa kombinuje pohyb v mačkách, istenie lanom a ľahké skalné lezenie.",
        "Výstup vedú licencovaní horskí vodcovia IVBV/UIAGM/IFMGA. Počas celej túry ste naviazaní na lane a vodca rozhoduje o trase podľa aktuálnych podmienok na ľadovci, počasia a vašej kondície. Tempo a program prispôsobíme tak, aby ste mali čo najlepšiu šancu bezpečne dosiahnuť vrchol.",
        "Monte Rosa nie je len o nadmorskej výške 4 634 metrov. Je to prvý krok do sveta veľkých alpských výstupov: ľadovce, svitanie vo výške 4 000 metrov a pocit stáť na jednom z najvyšších miest Európy.",
      ],
      requirements: [
        "Bezpečná chôdza v náročnom exponovanom teréne",
        "Isté používanie mačiek a cepínu na ľade a firne",
        "Lezenie v obtiažnosti II (UIAA)",
        "Výborná fyzická kondícia",
      ],
    },

    {
      id: "ortler",
      slug: "ortler-hintergrat",
      name: "Ortler - Hintergrat",
      location: "3905 m n.m.",
      duration: "2 dni",
      difficulty: 4,
      priceFrom: 500,
      currency: "€",
      season: "leto",
      region: "alpy",
      guideRatio: "2:1",
      showOnLp: true,
      image: "brand_assets/Ortler - HINTERGRAT.webp",
      imageAlt: "Výstup na Ortler po hrebeni Hintergrat",
      description: "Najvyšší vrch Južného Tirolska, majestátny ľadovo-skalný kolos opradený starou legendou. Dvojdňový výstup vedie po legendárnom hrebeni Hintergrat, jednej z klasík Východných Álp, so striedaním firnu a skaly. Veľká túra pre skúsených, na ktorú sa nezabúda.",
      link: "https://www.mountainsafari.sk/kurzy/ortler-hintergtat/",
      meetingPoint: "Chata Hintergrathütte (parkovisko Langenstein, cca 1 h chôdze chodníkom č. 3)",
      meetingTime: "Príchod na chatu najneskôr do 17:30",
      pricingDetail: [
        { label: "1 osoba", price: 1000, unit: "€" },
        { label: "2 osoby", price: 500, unit: "€/os. (spolu 1000 €)" },
      ],
      longDescription: [
        "Prvý deň prídete poobede na chatu Hintergrathütte, kde sa ubytujete, pripravíte výstroj a spoločne navečeriate. Druhý deň sú raňajky o 3:30 a o 4:00 sa vydáte na vrchol.",
        "Výstup vedie po legendárnom hrebeni Hintergrat (4 až 5 hodín), zostup po normálnej ceste (Normalweg) cez chatu Payerhütte a ďalej do Suldenu (cca 2,5 h). Celý deň predstavuje až 12 hodín aktivity vo vysokohorskom prostredí.",
      ],
      included: [
        "Plánovanie a realizácia horským vodcom IVBV/UIAGM/IFMGA vrátane jeho nákladov",
        "Požičanie výstroje (cepín, mačky)",
      ],
      requirements: [
        "Prevýšenie až 1200 m za 6 hodín, spolu okolo 2000 m",
        "Bez závratov v exponovanom teréne (skala, ľad)",
        "Lezenie v obtiažnosti III (UIAA)",
        "Isté používanie mačiek a cepínu",
      ],
    },

    /* ===== ZIMA — Vysoké Tatry (show all) ===== */
    {
      id: "zimny-lomnicky-stit",
      slug: "zimny-lomnicky-stit",
      name: "Zimný Lomnický štít",
      location: "2634 m n.m.",
      duration: "1 deň",
      difficulty: 3,
      priceFrom: 370,
      currency: "€",
      season: "zima",
      region: "tatry",
      guideRatio: "2:1",
      showOnLp: true,
      image: "brand_assets/Lomnický.webp",
      imageAlt: "Zimný výstup na Lomnický štít vo Vysokých Tatrách",
      description: "Zimný výstup na druhý najvyšší vrchol Vysokých Tatier. Klasická cesta, Birkenmajer alebo Téryho kuloár. Aj týmito cestami môžete v zime vystúpiť na Lomnický štít.",
      link: "https://www.mountainsafari.sk/kurzy/zimny-lomnicak-2-634m/",
      pricingDetail: [
        { label: "1 osoba", price: 370, unit: "€" },
        { label: "2 osoby", price: 420, unit: "€" },
      ],
      meetingPoint: "Infocentrum lyžiarske stredisko Tatranská Lomnica alebo Starý Smokovec a Hrebienok (podľa trasy); individuálne možný aj začiatok od Skalnatej alebo Zamkovského chaty. Na Lomnické sedlo vedie aj lanovka z Tatranskej Lomnice.",
      meetingTime: "8:00",
      routes: [
        { name: "Klasická cesta z Lomnického sedla" },
        { name: "Birkenmajerova hrana" },
        { name: "Téryho kuloár a Jordánová cesta" },
      ],
      included: [
        "Plánovanie a realizácia horským vodcom IVBV/UIAGM/IFMGA vrátane jeho nákladov",
        "Požičanie horolezeckej výstroje (prilba, mačky, cepín, sedačka)",
        "Požičanie lavínovej výstroje (vyhľadávač, lopatka, sonda)",
      ],
      note: "Pri dobrých snehových podmienkach je možné uskutočniť kombinovanú skialpinisticko-horolezeckú túru s výstupom zo Skalnatej doliny alebo Malej Studenej doliny a lyžovaním viacerými variantami podľa lyžiarskej úrovne a schopností.",
    },
  ],

  process: {
    eyebrow: "Ako to prebieha",
    heading: "Ako to prebieha?",
    steps: [
      { number: 1, title: "Vyberte si vrchol", description: "Vyberte si svoj vysnívaný vrchol a napíšte nám cez formulár alebo nám zavolajte.", icon: "icon-pin" },
      { number: 2, title: "Konzultácia", description: "Spolu prejdeme vaše skúsenosti a kondíciu. Dohodneme termín a poradíme, čo všetko budete potrebovať.", icon: "icon-mail" },
      { number: 3, title: "Stále sme v kontakte", description: "Až do dňa výstupu vám odpovedáme na otázky a sledujeme podmienky.", icon: "icon-route" },
      { number: 4, title: "Túra", description: "Stretneme sa na dohodnutom mieste a vyrazíme.", icon: "icon-clock" },
    ],
    ctaLabel: "Rezervovať termín",
  },

  testimonialsSection: {
    heading: "Slová našich klientov",
    ctaLabel: "Rezervovať",
    // PLACEHOLDER — real quotes pending, see README "Placeholder checklist".
    // wistiaId is optional per item: card renders as a video testimonial when set,
    // or falls back to a text-only quote card (with avatarImage) when omitted.
    items: [
      {
        id: "t1",
        quote: "[Najlepší zážitok v horách, aký sme kedy mali.]",
        name: "Andrea",
        wistiaId: "76mzm8drx9",
        avatarImage: "https://placehold.co/120x120/1a2234/7b96c9.webp?text=Foto",
      },
      {
        id: "t2",
        quote: "[Cítili sme sa v bezpečí od prvej minúty.]",
        name: "Marek",
        wistiaId: "9i0tnerz8t",
        avatarImage: "https://placehold.co/120x120/1a2234/7b96c9.webp?text=Foto",
      },
      {
        id: "t3",
        quote: "[Profesionalita a ľudský prístup zároveň.]",
        name: "Miška",
        wistiaId: "lzcq83z32w",
        avatarImage: "https://placehold.co/120x120/1a2234/7b96c9.webp?text=Foto",
      },
    ],
  },

  /* ===== TRUST LAYER — labels for the Google reviews UI (assets/trust.js).
     The reviews themselves live in /reviews.js (shared by SK + PL). ===== */
  reviewsUi: {
    stripHeading: "Posledné recenzie",
    seeAllLabel: "Všetky recenzie",
    sourceSuffix: "na Google",
    sourceLabel: "Recenzia z Google",
    // Intl.PluralRules("sk"): one = 1, few = 2–4, many = desatinné, other = 0 a 5+
    countForms: { one: "recenzia", few: "recenzie", many: "recenzie", other: "recenzií" },
    ratingAria: "Hodnotenie {rating} z 5",
    readMoreLabel: "Čítať ďalej",
    readLessLabel: "Zobraziť menej",
    prevLabel: "Predchádzajúce recenzie",
    nextLabel: "Ďalšie recenzie",
    googleProfileLabel: "Pozrieť všetky na Google",
    photosAllLabel: "Všetky",
    photosAllAria: "Zobraziť všetky fotky ({n})",
    galleryAllLabel: "Všetky fotky",
    // Under the review strip — EU Omnibus: say whether/how reviews are checked
    // and that only a selection is shown ({rating} / {count} filled in).
    reviewPhotoAlt: "Fotka z výstupu od {name}",
    reviewPhotoAria: "Fotka {i} z {n} od {name} — zväčšiť",
    disclosure: "Výber recenzií z nášho profilu na Google (recenzie nie sú overené). Hodnotenie {rating} vychádza zo všetkých {count} recenzií.",
  },

  /* ===== VIANOČNÝ POUKAZ — seasonal promo rendered by assets/voucher.js =====
     PLACEHOLDER COPY: marketing texts in [brackets] are waiting for the client.
     Switches:
       enabled       master switch for every promo element on this locale.
       backendReady  set true ONLY once the Apps Script with the voucher branch
                     (typ: "poukaz" → own tab "Poukazy - M.Safari" in the leads sheet) is redeployed.
                     While false the form only SIMULATES a submit, and
                     scripts/build-site.mjs refuses to publish an enabled promo.
       startsAt / endsAt  outside this window nothing renders, so the promo
                     switches itself off after Christmas.
     Exit intent (desktop) and the slide-in card (touch) each interrupt at most
     once per `snoozeDays`, never after a voucher was ordered. */
  voucherPromo: {
    enabled: true,
    // true since 3 Dec 2026: Apps Script 2026-12-03-voucher-2 is live and the
    // "Poukazy - M.Safari" tab exists (doGet voucherSheet: true).
    backendReady: true,
    startsAt: "2026-11-20T00:00:00+01:00",
    endsAt: "2026-12-24T23:59:00+01:00",
    slideInScrollPct: 20,
    exitMinDwellMs: 8000,
    snoozeDays: 3,
    eyebrow: "Vianoce 2026",
    // Labels printed on the illustrated gift card (band artwork).
    art: { brand: "Mountain Safari", title: "Darčekový poukaz", line: "Výstup na vrchol s horským vodcom", forLabel: "Pre" },
    heroPill: { label: "[Vianočný darček: poukaz na výstup]" },
    band: {
      heading: "[Darujte zážitok, na ktorý sa nezabúda]",
      body: "[Poukaz na výstup s licencovaným horským vodcom. Obdarovaný si termín vyberie sám, v lete aj v zime.]",
      points: ["[Platnosť 12 mesiacov]", "[Termín podľa obdarovaného]", "[Poukaz do 24 hodín]"],
      ctaLabel: "[Darovať poukaz]",
    },
    // Gift ticket in the desktop booking card on tour pages (under "Rezervovať výstup").
    sidebarCta: { label: "[Darovať výstup ako poukaz]" },
    tourCallout: {
      heading: "[Darujte tento výstup na Vianoce]",
      body: "[Poukaz na {tour}. Obdarovaný si termín vyberie sám.]",
      ctaLabel: "[Chcem poukaz]",
    },
    popup: {
      heading: "[Ešte hľadáte vianočný darček?]",
      body: "[Darujte výstup na Gerlach, Lomnický štít či Mont Blanc s horským vodcom. Poukaz vám pošleme do 24 hodín.]",
      ctaLabel: "[Chcem darovať poukaz]",
      dismissLabel: "Nie, ďakujem",
    },
    slideIn: {
      heading: "[Vianočný poukaz na výstup]",
      body: "[Darček, na ktorý sa nezabúda]",
      ctaLabel: "[Pozrieť]",
    },
    form: {
      title: "[Vianočný poukaz]",
      intro: "[Napíšte nám, pre koho a na aký výstup poukaz chcete. Ozveme sa do 24 hodín s platbou a poukazom.]",
      fields: {
        name: { label: "Vaše meno a priezvisko", placeholder: "Ján Mandúch" },
        email: { label: "E-mail", placeholder: "jan@gmail.com" },
        phone: { label: "Telefón", placeholder: "+421 888 888 888" },
        voucher: { label: "Poukaz na", placeholderOption: "Vyberte výstup" },
        people: { label: "Pre koľko osôb", placeholderOption: "Vyberte počet" },
        recipient: { label: "Pre koho je poukaz", placeholder: "Meno obdarovaného (nepovinné)" },
        message: { label: "Venovanie alebo poznámka", placeholder: "Text venovania alebo otázky…" },
      },
      submitLabel: "Odoslať dopyt na poukaz",
      submitLoadingLabel: "Odosielam…",
      errorMessage: "Niečo sa pokazilo. Skúste to prosím znova, alebo nám napíšte na WhatsApp.",
    },
    closeLabel: "Zavrieť",
  },

  gallerySection: {
    eyebrow: "Momentky z hôr",
    heading: "Zážitky na celý život",
    bgImage: "brand_assets/Background.webp",
    bgImageAlt: "",
    ctaLabel: "Rezervovať",
    // The grid shows the first 6; the 6th tile opens the lightbox on all of them.
    // PLACEHOLDER slots 7+ (placehold.co) wait for the client's guide-with-client
    // photos and are only rendered on localhost (assets/trust.js visibleImages).
    images: [
      { src: "brand_assets/Gallery 1.webp", alt: "[Fotografia z výstupu 1]" },
      { src: "brand_assets/Gallery2.webp", alt: "[Fotografia z výstupu 2]" },
      { src: "brand_assets/GALLERY3.webp", alt: "[Fotografia z výstupu 3]" },
      { src: "brand_assets/Gallery4.webp", alt: "[Fotografia z výstupu 4]" },
      { src: "brand_assets/gallery5.webp", alt: "[Fotografia z výstupu 5]" },
      { src: "brand_assets/Gallery6.webp", alt: "[Fotografia z výstupu 6]" },
      { src: "https://placehold.co/1200x900/1a2234/7b96c9.webp?text=Vodca+s+klientmi+7", alt: "[Horský vodca s klientmi 7]" },
      { src: "https://placehold.co/900x1200/1a2234/7b96c9.webp?text=Vodca+s+klientmi+8", alt: "[Horský vodca s klientmi 8]" },
      { src: "https://placehold.co/1200x900/1a2234/7b96c9.webp?text=Vodca+s+klientmi+9", alt: "[Horský vodca s klientmi 9]" },
      { src: "https://placehold.co/1200x900/1a2234/7b96c9.webp?text=Vodca+s+klientmi+10", alt: "[Horský vodca s klientmi 10]" },
      { src: "https://placehold.co/900x1200/1a2234/7b96c9.webp?text=Vodca+s+klientmi+11", alt: "[Horský vodca s klientmi 11]" },
      { src: "https://placehold.co/1200x900/1a2234/7b96c9.webp?text=Vodca+s+klientmi+12", alt: "[Horský vodca s klientmi 12]" },
      { src: "https://placehold.co/1200x900/1a2234/7b96c9.webp?text=Vodca+s+klientmi+13", alt: "[Horský vodca s klientmi 13]" },
      { src: "https://placehold.co/900x1200/1a2234/7b96c9.webp?text=Vodca+s+klientmi+14", alt: "[Horský vodca s klientmi 14]" },
      { src: "https://placehold.co/1200x900/1a2234/7b96c9.webp?text=Vodca+s+klientmi+15", alt: "[Horský vodca s klientmi 15]" },
    ],
  },

  faqSection: {
    heading: "Časté otázky",
    morePrompt: "Nenašli ste odpoveď na svoju otázku?",
    moreLinkLabel: "Pozrite si všetky časté otázky",
    moreLinkHref: "https://www.mountainsafari.sk/faq/",
    items: [
      { question: "Čo všetko je v cene?", answer: "V cene je horský vodca s licenciou IVBV/UIAGM/IFMGA, jeho vedenie a istenie počas celého výstupu, posúdenie podmienok a naplánovanie túry. Špecializovaný výstroj vám v prípade potreby zapožičiame, stačí dať vedieť vopred. Ostatné náklady ako ubytovanie na chate či parkovanie vám vždy povieme dopredu, aby ste mali jasný prehľad ešte pred rezerváciou." },
      { question: "Akú kondíciu potrebujem?", answer: "Túru vyberáme podľa vašej kondície a skúseností, nie naopak. Pred výstupom sa vás opýtame na pár vecí a odporučíme vrchol, ktorý zvládnete. Od ľahších túr pre úplných začiatočníkov až po náročné výstupy. Tempo nastavíme na vás, nikoho neženieme a nikto nezostane pozadu. Veľa ľudí u nás vyšlo na svoj prvý vrchol aj bez akýchkoľvek skúseností s lanom." },
      { question: "Čo ak sa pokazí počasie v deň výstupu?", answer: "Ak podmienky nie sú vhodné, nikam vás netlačíme. Vrátime vám peniaze v plnej výške, alebo, ak chcete, dohodneme náhradný termín. Rozhodnutie je na vás." },
      { question: "Idem sám. Nie je to problém?", answer: "Vôbec nie, veľa klientov ide bez partie. Chodíme v malých skupinách a dávame pozor na každého. Ak chcete súkromný výstup len pre seba alebo svojich blízkych, aj to vieme zariadiť." },
      // PLACEHOLDER — real insurance policy pending confirmation, see README / Proposal Part 5, open question 2.
      { question: "Je poistka v cene?", answer: "Poistka nie je automaticky súčasťou ceny. Pred výstupom vám vieme poradiť, akú poistku si zabezpečiť, prípadne vám ju pomôžeme dojednať." },
      { question: "Kedy sa dá ísť?", answer: "Letné túry organizujeme približne od júna do októbra, zimné od decembra do apríla. Presný termín si dohodneme telefonicky alebo cez formulár, zvyčajne do 24 hodín." },
    ],
  },

  finalCta: {
    line1: "Ak chcete prekonať svoje limity a mať zážitok na celý život…",
    line2: "Rezervujte si cestu na vrchol s horským vodcom, ktorému môžete veriť.",
    ctaLabel: "Rezervujte si cestu na vrchol",
    cutoutImage: "brand_assets/Gallery6.webp",
    cutoutAlt: "Anton Sedlák a Štefan Krasňan pri výstupe v horách",
    trustHeading: "S kým spolupracujeme",
    // IVBV/UIAGM/IFMGA sem nepatrí — je to kvalifikácia vodcov, nie partner.
    // Žije ako trust badge v hero sekcii.
    partnerLogos: [
      { src: "brand_assets/Partner 2.webp", alt: "Fjällräven" },
      { src: "brand_assets/SKIBA Partner.jpg", alt: "SKIBA" },
    ],
  },

  footer: {
    logoText: "Mountain Safari",
    linksHeading: "Navigácia",
    guidesHeading: "Vodcovia",
    guides: [
      { name: "Anton Sedlák", phone: "+421903624085", phoneDisplay: "+421 903 624 085" },
      { name: "Štefan Krasňan", phone: "+421904295135", phoneDisplay: "+421 904 295 135" },
    ],
    email: "info@mountainsafari.sk",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/mtn_safari/?hl=en" },
      { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61568565786611" },
    ],
    credentialsNote: "IVBV/UIAGM/IFMGA licencovaní vodcovia · členovia NAHVSR",
    // hrefs are bare filenames; each renderer prefixes the locale root so they
    // resolve correctly from /, /pl/, /tury/ and /pl/tury/ alike.
    legalLinks: [
      { label: "Ochrana osobných údajov", href: "ochrana-osobnych-udajov.html" },
      { label: "Informácie o prevádzkovateľovi", href: "impressum.html" },
      // No href: reopens the consent banner (assets/consent.js) so a visitor can
      // withdraw or change consent, which the privacy notice promises they can.
      { label: "Nastavenia cookies", consent: true },
    ],
    copyrightName: "Mountain Safari",
  },

  /* ===== LEGAL — GDPR privacy notice + Slovak imprint (zákon č. 22/2004 Z. z.
     o elektronickom obchode). Rendered to static pages by
     scripts/build-legal-pages.mjs; the /pl/ copies come from content.pl.js.

     Empty company fields are OMITTED from the rendered page rather than shown
     as blank labels. Currently empty and still owed by the client: `address`,
     `vat`, `register`; `name` is the trading name, not the registered obchodné
     meno. The imprint is legally incomplete without sídlo + registration — fill
     them from orsr.sk (and verify IČO/DIČ there) before ads run. ===== */
  legal: {
    company: {
      name: "Mountain Safari",
      address: "",
      ico: "57 001 898",
      dic: "2122531961",
      vat: "",
      register: "",
      email: "info@mountainsafari.sk",
      phone: "+421 903 624 085",
    },
    backLabel: "Späť na hlavnú stránku",
    updatedLabel: "Naposledy aktualizované",
    updated: "26. augusta 2026",

    privacy: {
      slug: "ochrana-osobnych-udajov.html",
      title: "Ochrana osobných údajov",
      intro: "Vaše súkromie berieme vážne. Tento dokument vysvetľuje, aké osobné údaje o vás spracúvame, prečo ich spracúvame a aké práva v súvislosti s nimi máte.",
      sections: [
        {
          heading: "1. Kto spracúva vaše údaje",
          body: ["Prevádzkovateľom, ktorý určuje účely a prostriedky spracúvania vašich osobných údajov, je:"],
          list: [
            "{company}",
            "Sídlo: {address}",
            "IČO: {ico} · DIČ: {dic}",
            "E-mail: {email} · Telefón: {phone}",
          ],
        },
        {
          heading: "2. Aké údaje spracúvame",
          body: ["Spracúvame výhradne údaje, ktoré nám sami poskytnete cez rezervačný formulár, a základné technické údaje o návšteve stránky."],
          list: [
            "Údaje z formulára: meno, telefónne číslo, e-mailová adresa, vybraný výstup, preferovaný termín a text vašej správy.",
            "Technické údaje: IP adresa, typ prehliadača a zariadenia, čas návštevy a stránka, z ktorej ste prišli.",
          ],
        },
        {
          heading: "3. Prečo údaje spracúvame a na akom právnom základe",
          list: [
            "Vybavenie vašej rezervácie alebo dopytu a komunikácia s vami — právnym základom je vykonanie opatrení pred uzatvorením zmluvy na vašu žiadosť podľa čl. 6 ods. 1 písm. b) GDPR.",
            "Bezpečnosť a prevádzka stránky — právnym základom je náš oprávnený záujem podľa čl. 6 ods. 1 písm. f) GDPR.",
            "Meranie návštevnosti a reklamy — len na základe vášho súhlasu podľa čl. 6 ods. 1 písm. a) GDPR, ktorý môžete kedykoľvek odvolať.",
          ],
        },
        {
          heading: "4. Ako dlho údaje uchovávame",
          body: ["Údaje z formulára uchovávame po dobu vybavenia vašej požiadavky a následne 3 roky, aby sme vedeli reagovať na prípadné otázky alebo reklamácie. Ak si želáte skoršie vymazanie, napíšte nám na {email} a údaje bezodkladne odstránime, pokiaľ nám ich uchovanie neukladá zákon."],
        },
        {
          heading: "5. Komu vaše údaje sprístupňujeme",
          body: ["Vaše údaje nepredávame a neposkytujeme tretím stranám na marketingové účely. Využívame však overených dodávateľov, ktorí pre nás údaje spracúvajú:"],
          list: [
            "Google Ireland Ltd. / Google LLC — uloženie rezervácií (Google Sheets) a odosielanie potvrdzovacích e-mailov (Gmail).",
            "Netlify, Inc. — hosting tejto stránky vrátane technických logov servera.",
            "Wistia, Inc. — prehrávanie videorecenzií vložených na stránke.",
            "Horskí vodcovia spolupracujúci s prevádzkovateľom — v rozsahu potrebnom na realizáciu výstupu.",
          ],
        },
        {
          heading: "6. Prenos údajov mimo EÚ",
          body: ["Niektorí z uvedených dodávateľov sídlia v Spojených štátoch amerických. Prenos údajov je v takom prípade zabezpečený štandardnými zmluvnými doložkami schválenými Európskou komisiou, prípadne účasťou dodávateľa na rámci EU–US Data Privacy Framework."],
        },
        {
          heading: "7. Cookies a meranie návštevnosti",
          body: ["Stránka používa technicky nevyhnutné súbory cookie, ktoré zabezpečujú jej správne fungovanie. Analytické a reklamné cookies (Google Analytics, Google Ads) nasadzujeme len s vaším súhlasom. Vložené videá od poskytovateľa Wistia môžu do vášho zariadenia uložiť vlastné cookies — ich nastavenia nájdete v zásadách daného poskytovateľa. Súhlas môžete kedykoľvek odvolať vymazaním cookies vo vašom prehliadači."],
        },
        {
          heading: "8. Aké máte práva",
          body: ["V súvislosti so spracúvaním vašich osobných údajov máte podľa GDPR nasledujúce práva:"],
          list: [
            "právo na prístup k údajom a na ich kópiu,",
            "právo na opravu nesprávnych alebo neúplných údajov,",
            "právo na vymazanie („právo na zabudnutie“),",
            "právo na obmedzenie spracúvania,",
            "právo na prenosnosť údajov,",
            "právo namietať proti spracúvaniu založenému na oprávnenom záujme,",
            "právo kedykoľvek odvolať udelený súhlas.",
          ],
        },
        {
          heading: "9. Kam sa môžete obrátiť",
          body: [
            "Ktorékoľvek z uvedených práv si môžete uplatniť e-mailom na {email}. Odpovieme vám najneskôr do jedného mesiaca.",
            "Ak máte za to, že spracúvaním vašich údajov porušujeme právne predpisy, máte právo podať sťažnosť dozornému orgánu: Úrad na ochranu osobných údajov Slovenskej republiky, Hraničná 12, 820 07 Bratislava, dataprotection.gov.sk.",
          ],
        },
      ],
    },

    imprint: {
      slug: "impressum.html",
      title: "Informácie o prevádzkovateľovi",
      intro: "Údaje zverejnené v súlade so zákonom č. 22/2004 Z. z. o elektronickom obchode a zákonom č. 250/2007 Z. z. o ochrane spotrebiteľa.",
      sections: [
        {
          heading: "Prevádzkovateľ",
          list: [
            "{company}",
            "Sídlo: {address}",
            "IČO: {ico}",
            "DIČ: {dic}",
            "IČ DPH: {vat}",
            "Zápis: {register}",
          ],
        },
        {
          heading: "Kontakt",
          list: [
            "E-mail: {email}",
            "Telefón: {phone}",
            "Anton Sedlák — horský vodca IVBV/UIAGM/IFMGA, +421 903 624 085",
            "Štefan Krasňan — horský vodca IVBV/UIAGM/IFMGA, +421 904 295 135",
          ],
        },
        {
          heading: "Kvalifikácia",
          body: ["Výstupy vedú horskí vodcovia s platnou medzinárodnou licenciou IVBV/UIAGM/IFMGA, členovia Národnej asociácie horských vodcov Slovenskej republiky (NAHVSR)."],
        },
        {
          heading: "Orgán dozoru",
          body: ["Slovenská obchodná inšpekcia (SOI), Inšpektorát SOI pre Prešovský kraj, Obrancov mieru 6, 080 01 Prešov — odbor výkonu dozoru. Kontrolu dodržiavania predpisov o ochrane spotrebiteľa vykonáva SOI podľa miesta sídla prevádzkovateľa."],
        },
        {
          heading: "Riešenie sporov",
          body: ["Spotrebiteľ má právo obrátiť sa na predávajúceho so žiadosťou o nápravu na {email}. Ak predávajúci na žiadosť odpovie zamietavo alebo neodpovie do 30 dní, spotrebiteľ má právo podať návrh na začatie alternatívneho riešenia sporu podľa zákona č. 391/2015 Z. z. Zoznam subjektov ARS vedie Ministerstvo hospodárstva SR; návrh možno podať aj cez platformu ec.europa.eu/consumers/odr."],
        },
        {
          heading: "Zodpovednosť za obsah",
          body: ["Obsah tejto stránky vrátane cien a popisov výstupov má informatívny charakter. O realizácii výstupu a konečnej trase rozhoduje horský vodca podľa aktuálnych podmienok v horách. Záväzné podmienky vám potvrdíme pri rezervácii."],
        },
      ],
    },
  },

  modal: {
    title: "Rezervovať výstup",
    fields: {
      name: { label: "Meno a priezvisko", placeholder: "Ján Mandúch", required: true },
      phone: { label: "Telefón", placeholder: "+421 888 888 888", required: true },
      email: { label: "E-mail", placeholder: "jan@gmail.com", required: true },
      tour: { label: "Ktorý výstup", placeholderOption: "Vyberte výstup", otherOptionLabel: "Iné / neviem", required: true },
      // Cena sa odvíja od počtu osôb (napr. Gerlach 430 / 450 / 500 €), preto je
      // toto pole povinné. Možnosti sa neskladajú napevno — vychádzajú z
      // guideRatio vybraného výstupu (3:1 → 1–3 osoby, 2:1 → 1–2 osoby), takže
      // formulár neponúkne skupinu, ktorú vodca na danú túru nezoberie.
      people: {
        label: "Počet osôb",
        placeholderOption: "Vyberte počet",
        required: true,
        optionLabels: { one: "1 osoba", few: "{n} osoby" },
        hint: "Tento výstup vedieme v skupine do {max} osôb.",
        hintNoTour: "Najprv vyberte výstup. Od neho závisí veľkosť skupiny.",
      },
      // Termín sa presunul sem: pevné pole na dátum nútilo ľudí vymyslieť si
      // presný deň, hoci ho väčšina ešte nemá. Vo voľnom texte ho napíšu spolu
      // so všetkým ostatným, čo potrebujeme vedieť.
      message: { label: "Správa", placeholder: "Preferovaný termín, špeciálne požiadavky, otázky…", required: false },
    },
    submitLabel: "Odoslať dopyt",
    submitLoadingLabel: "Odosielam…",
    errorMessage: "Niečo sa pokazilo. Skúste to prosím znova, alebo nás kontaktujte cez WhatsApp.",
    whatsappFallbackLabel: "Radšej cez WhatsApp?",
    closeLabel: "Zavrieť",
    errors: {
      required: "Toto pole je povinné.",
      invalidEmail: "Zadajte platný e-mail.",
      invalidPhone: "Zadajte platné telefónne číslo.",
    },
  },

  whatsapp: {
    phone: "421903624085",
    prefilledMessage: "Dobrý deň, mám záujem o výstup s Mountain Safari.",
    fabAriaLabel: "Kontaktovať cez WhatsApp",
  },

  thankYou: {
    eyebrow: "Rezervácia prijatá",
    title: "Ďakujeme!",
    greeting: "Ďakujeme, {name}!",
    summaryWithDate: "Vaša rezervácia na výstup {tour} v termíne {date} bola úspešne prijatá.",
    summaryNoDate: "Vaša rezervácia na výstup {tour} bola úspešne prijatá.",
    reassurance: "Ozveme sa vám čo najskôr — zvyčajne do 24 hodín.",
    guidesNote: "Naši horskí vodcovia sú licencovaní IVBV/UIAGM/IFMGA — vaše hory budú v tých najistejších rukách.",
    whatsappIntro: "Potrebujete niečo doriešiť skôr?",
    whatsappLabel: "Napísať na WhatsApp",
    backHomeLabel: "Späť na hlavnú stránku",
  },

  tracking: {
    ga4MeasurementId: "G-2L4FCK798G",
    // Google Ads conversions are NOT fired from this codebase. Container
    // GTM-W7JLM2W4 owns all three, on conversion id 17529225722:
    //   LEAD formulár túry  PpEeCIq11OwcEPqDy6ZB  (URL contains thank-you.html)
    //   Volanie click       yZuNCIi21OwcEPqDy6ZB  (linkClick, href starts tel:)
    //   Whatsapp click      HxbICI211OwcEPqDy6ZB  (linkClick, href contains wa.me)
    // Recorded here for reference only — change them in GTM, not here.
  },

  appsScriptUrl: "https://script.google.com/macros/s/AKfycby7nJ-gsmA9LbRnbzQWlRQk8Hj9jegqebFdp9T1L6TqKmxht92PCVRwdAVvyRVitvcmAw/exec",

  devMode: false,

  /* ===== SITE — absolute URLs for SEO (canonical / Open Graph / JSON-LD / sitemap).
     baseUrl is the Netlify landing-page subdomain, NOT www.mountainsafari.sk — the
     WordPress site still owns www. Canonicals/OG/sitemap must all agree with it. ===== */
  site: {
    baseUrl: "https://lp.mountainsafari.sk",
    name: "Mountain Safari",
    defaultOgImage: "brand_assets/Gerlachovský.webp",
    ogLocale: "sk_SK",
  },

  /* ===== TOUR DETAIL PAGES — Slovak UI labels for the per-tour sub-pages (/tury/<slug>.html).
     Copy only; the page structure lives in assets/tour.js. ===== */
  tourDetail: {
    breadcrumbHome: "Domov",
    breadcrumbTours: "Túry",
    backToTours: "Všetky túry",
    overviewHeading: "O výstupe",
    pricingHeading: "Cenník",
    pricingSeasonSummer: "Leto",
    pricingSeasonWinter: "Zima",
    routesHeading: "Trasy výstupu",
    routeColName: "Trasa",
    routeColDuration: "Trvanie",
    routeColGroup: "Max. skupina",
    routeGroupUnit: "os.",
    inclusionHeading: "Čo je v cene",
    includedHeading: "Cena zahŕňa",
    excludedHeading: "Cena nezahŕňa",
    requirementsHeading: "Náročnosť a požiadavky",
    logisticsHeading: "Miesto a čas stretnutia",
    meetingPointLabel: "Miesto stretnutia",
    meetingTimeLabel: "Čas stretnutia",
    meetingTbd: "Presné miesto a čas stretnutia vám potvrdíme pri rezervácii.",
    meetingDisclaimerTitle: "Dôležité: dochvíľnosť",
    meetingDisclaimer: "Na miesto stretnutia príďte, prosím, presne v dohodnutom čase. Výstup je časovo aj poveternostne náročný a už aj malé meškanie môže ohroziť bezpečnosť, správne načasovanie túry alebo úplne znemožniť jej uskutočnenie.",
    galleryHeading: "Galéria",
    reviewsHeading: "Recenzie klientov",
    videosHeading: "Videorecenzie",
    policiesHeading: "Podmienky a storno",
    faqHeading: "Časté otázky",
    relatedHeading: "Ďalšie výstupy, ktoré by vás mohli zaujať",
    // Sidebar / booking card
    quickFactsHeading: "Rýchly prehľad",
    durationLabel: "Trvanie",
    difficultyLabel: "Náročnosť",
    guideRatioLabel: "Pomer vodcu",
    altitudeLabel: "Výška",
    meetingLabel: "Nástup",
    priceFromLabel: "od",
    priceOnRequestLabel: "Cena na vyžiadanie",
    bookCtaLabel: "Rezervovať výstup",
    callCtaLabel: "Zavolajte nám",
    whatsappCtaLabel: "Napíšte na WhatsApp",
    reassurance: "Nezáväzný dopyt • odpovieme do 24 hodín",
  },

  /* ===== TOUR DEFAULTS — placeholder scaffolding used when a tour lacks its own
     gallery / requirements / policies / long copy. Client replaces per tour later.
     PLACEHOLDER: policy/disclaimer wording must be reviewed with the client/legal before launch. ===== */
  tourDefaults: {
    longDescription: [
      "Tento výstup vedú výhradne licencovaní horskí vodcovia (IVBV/UIAGM/IFMGA), ktorí poznajú terén, počasie aj podmienky ako málokto. Celý deň sa venujeme jednej skupine. Tempo aj trasu prispôsobíme vašim skúsenostiam a aktuálnym podmienkam v horách.",
      "Bezpečnosť je u nás na prvom mieste. Pred výstupom si spoločne prejdeme plán, techniku aj výstroj, a počas celej túry ste pod dohľadom vodcu. Cieľom nie je len vrchol, ale zážitok, na ktorý budete spomínať celý život.",
    ],
    requirements: [
      "Dobrá fyzická kondícia primeraná dĺžke a prevýšeniu túry",
      "Bez závratov v exponovanom teréne",
      "Ochota rešpektovať pokyny horského vodcu",
      "Vhodné oblečenie a obuv do hôr (výstroj vieme zapožičať)",
    ],
    // Fallback photo mosaic for tours without their own `gallery: [...]`.
    // PLACEHOLDER (placehold.co) — rendered on localhost only, so a tour page
    // shows no mosaic live until the client's photos for that peak arrive.
    gallery: [
      { src: "https://placehold.co/1200x800/1a2234/7b96c9.webp?text=Vodca+s+klientmi+1", alt: "[Horský vodca s klientmi na výstupe 1]" },
      { src: "https://placehold.co/900x900/1a2234/7b96c9.webp?text=Foto+2", alt: "[Horský vodca s klientmi na výstupe 2]" },
      { src: "https://placehold.co/900x900/1a2234/7b96c9.webp?text=Foto+3", alt: "[Horský vodca s klientmi na výstupe 3]" },
      { src: "https://placehold.co/900x900/1a2234/7b96c9.webp?text=Foto+4", alt: "[Horský vodca s klientmi na výstupe 4]" },
      { src: "https://placehold.co/900x900/1a2234/7b96c9.webp?text=Foto+5", alt: "[Horský vodca s klientmi na výstupe 5]" },
      { src: "https://placehold.co/1200x800/1a2234/7b96c9.webp?text=Foto+6", alt: "[Horský vodca s klientmi na výstupe 6]" },
      { src: "https://placehold.co/900x1200/1a2234/7b96c9.webp?text=Foto+7", alt: "[Horský vodca s klientmi na výstupe 7]" },
      { src: "https://placehold.co/1200x800/1a2234/7b96c9.webp?text=Foto+8", alt: "[Horský vodca s klientmi na výstupe 8]" },
      { src: "https://placehold.co/1200x800/1a2234/7b96c9.webp?text=Foto+9", alt: "[Horský vodca s klientmi na výstupe 9]" },
      { src: "https://placehold.co/900x1200/1a2234/7b96c9.webp?text=Foto+10", alt: "[Horský vodca s klientmi na výstupe 10]" },
      { src: "https://placehold.co/1200x800/1a2234/7b96c9.webp?text=Foto+11", alt: "[Horský vodca s klientmi na výstupe 11]" },
      { src: "https://placehold.co/1200x800/1a2234/7b96c9.webp?text=Foto+12", alt: "[Horský vodca s klientmi na výstupe 12]" },
    ],
    policies: [
      { title: "Počasie a bezpečnosť", body: "O konečnom termíne a realizácii rozhoduje horský vodca podľa aktuálnych podmienok. Pri nevhodnom počasí hľadáme náhradný termín. Vaša bezpečnosť je prednejšia než vrchol." },
      // Zámerne bez konkrétnych termínov/percent — klient ich nemá určené, platba
      // často nejde vopred, takže storno sa rieši individuálne pri rezervácii.
      { title: "Storno podmienky", body: "Termín je možné bezplatne presunúť po dohode vopred. Konkrétne storno podmienky vám potvrdíme pri rezervácii." },
      { title: "Poistenie", body: "Odporúčame individuálne cestovné a úrazové poistenie do hôr vrátane záchrany v horskom teréne. Poistenie nie je súčasťou ceny." },
    ],
  },
};
