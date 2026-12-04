/*
  Mountain Safari — Google reviews (shared by the SK and PL sites)

  Reviews stay in the language they were written in; they are never translated.
  Loaded as /reviews.js (absolute) before main.js / assets/tour.js and rendered
  by assets/trust.js (rating chip, "Posledné recenzie" strip, review grids).

  REAL DATA (since 2 Dec 2026): a selection copied from the Google Maps listing
  — name + text (+ optional photo); rating/count are the profile's figures.
  The `placeholder` switch stays as a safety net for any future sample data.
  While `placeholder: true`:
    • scripts/build-site.mjs publishes an EMPTY reviews.js to dist/, and
    • assets/trust.js renders nothing outside localhost,
  so sample reviews can never reach the live site (fake consumer reviews are an
  unfair commercial practice under EU law). Set it to false only once `items`
  holds the real export.

  Fields:
    rating / count  the figures the Google profile itself shows (not computed
                    from `items`, which may be a subset)
    profileUrl      the public Google Maps / reviews link ("" hides the button)
    tourMatch       per tour id: lowercase, diacritic-free fragments that mark a
                    review as being about that peak. Tour pages list matching
                    reviews first, then the rest.
    items[]         { name, text } required. Optional:
                      photo   reviewer photo, e.g. "brand_assets/reviews/jana.webp"
                              (without it the card shows the name's initial)
                      date    "YYYY-MM-DD" (hidden when missing)
                      rating  1–5 (defaults to 5)
                      tours   explicit tour ids, for reviews that never name the
                              peak but are known to be about it.
                      photos  the reviewer's own trip photos, ONLY with their OK:
                              [{ src: "brand_assets/reviews/veronika-1.webp",
                                 thumb: "brand_assets/reviews/veronika-1-thumb.webp" }]
                              (src ≈1600px for the lightbox, thumb 240px for the card)
                    Without dates the strip keeps the order written here, so
                    list the strongest / newest first.
*/
window.MS_REVIEWS = {
  placeholder: false,
  source: "Google",
  // As shown on the Google profile (2 Dec 2026): 5,0 from 81 reviews.
  rating: 5.0,
  count: 81,
  // Google Maps listing, opened on the reviews panel (tracking params + satellite layer removed).
  profileUrl: "https://www.google.com/maps/place/MOUNTAIN+SAFARI+-+Priate%C4%BEsk%C3%AD+a+bezpe%C4%8Dn%C3%AD+horsk%C3%AD+vodcovia/@49.2695833,20.1439128,624m/data=!4m8!3m7!1s0x4322a0728678db89:0x89c20ee0e981d9f!8m2!3d49.2695798!4d20.1464877!9m1!1b1!16s%2Fg%2F11md8049kq",

  // Keep fragments specific: "ladov" alone would catch "ľadovec" (glacier),
  // "vysok" would catch "vysoká úroveň", "lodow" would catch "lodowiec". For
  // ambiguous reviews, tag them with `tours` instead.
  tourMatch: {
    gerlach: ["gerlach"],
    lomnicky: ["lomnick", "lomnicak"],
    "zimny-lomnicky-stit": ["lomnick", "lomnicak"],
    ladovy: ["ladovy stit", "ladovom stite", "ladoveho stitu", "ladovy", "lodowy szczyt", "lodowym szczycie"],
    vysoka: ["na vysoku", "stit vysoka", "vrch vysoka", "wysoka"],
    montblanc: ["mont blanc", "montblanc"],
    monterosa: ["monte rosa"],
    ortler: ["ortler"],
  },

  // Real Google reviews, transcribed word for word from the client's
  // screenshots of the Maps listing (2 Dec 2026). Order = the client's pick
  // (4 Dec): the reviews with photos lead, Hana Z. in the top three; the rest
  // newest first. The strip and the tour pages keep this order. Keep the
  // reviewers' own wording, spelling and emoji — never "correct" a customer's
  // review (incl. "sprievodca", missing diacritics, Czech). No dates: Maps only
  // shows "a month ago". Photos: add `photo` when the client sends them
  // (Barbora, Veronika and Hana Z. have one on Google).
  items: [
    {
      name: "Lubica Kristelova",
      // Her own photos from the review (summit cross with Tono first). 1 + 3 are
      // Google's 250px saves — swap in the full-size files if they turn up.
      photos: [
        { src: "brand_assets/reviews/lubica-1.webp" },
        { src: "brand_assets/reviews/lubica-2.webp", thumb: "brand_assets/reviews/lubica-2-thumb.webp" },
        { src: "brand_assets/reviews/lubica-3.webp" },
      ],
      text: "Výstup na Gerlach. S vodcom Tónom som bola veľmi spokojná. Pod jeho vedením hore aj dole :) som sa cítila bezpečne, bolo poznať, že vie, čo robí a robí to dobre. Navyše mi prišiel ako rozhľadený človek a ak má niekto chuť na rozhovor, dá sa aj to. :) Tempo bolo primerané, podpora tak akurát. Celé nám to trvalo čosi vyše 8 hodín (zo Sliezskeho domu a späť) aj s prestávkami, nestálo sa často, no ak bolo treba, priestor na oddych bol.\nCelé to bolo výborné, odporúčam!",
    },
    {
      name: "Hana Ziemnioková",
      photo: "brand_assets/reviews/hana-z-avatar.webp",
      photos: [
        { src: "brand_assets/reviews/hana-z-1.webp", thumb: "brand_assets/reviews/hana-z-1-thumb.webp" },
        { src: "brand_assets/reviews/hana-z-2.webp", thumb: "brand_assets/reviews/hana-z-2-thumb.webp" },
      ],
      text: "Výstup na Gerlach byl naprosto skvělý zážitek! ❤️ Úžasná túra, skvělý přístup a horský vůdce Tono je člověk, se kterým si hory opravdu užijete. Moc doporučuju a určitě se zase někdy vrátím! ⛰️",
    },
    {
      name: "Branislav Blascak",
      photo: "brand_assets/reviews/branislav-avatar.webp",
      // The review names no peak; his photo is the Lomnický štít summit platform.
      tours: ["lomnicky", "zimny-lomnicky-stit"],
      photos: [{ src: "brand_assets/reviews/branislav-1.webp" }],
      text: "Very cool guide. Brings in not only safety but also interesting informations about what we see and stand on. Definitely a fun and good feeling. I do recommend!!",
    },
    {
      name: "Miroslav Uhlik",
      photos: [{ src: "brand_assets/reviews/miroslav-1.webp" }],
      text: "Krásny deň na Gerlachu. S Tónom s pocitom istoty a bezpečia. Vrelo doporúčam. Skvelý vodca.",
    },
    {
      name: "Barbora Mokryšová",
      text: "Dnes sme absolvovali nezabudnuteľný výstup na Lomničák so sprievodcom Tonom. Musím vyzdvihnúť ústretový, priateľský a veľmi profesionálny prístup tohto pána😊. Vrelo odporúčame.",
    },
    {
      name: "Veronika Vevuška",
      photo: "brand_assets/reviews/veronika-avatar.webp", // Google's "Local Guide" badge cropped out
      text: "Vcera som bola s Tonom na Gerlachu a bol to skvely den 🙂 Dbal o nasu bezpecnost, perfektne nas navigoval kde na aky kamen stupit ked sme nevedeli, vzdy zachoval pokoj, nechal sa zakecat do akejkolvek temy aby nam cesta ubiehala a spravil nam paradne fotky 📸 Proste bola pohoda, co je vzhladom na narocnost vystupu taky maly zazrak 🙂",
    },
    {
      name: "Hana Vlčková",
      text: "Skvělý guide a hlavně člověk, který je opravdu na svém místě. Moc milý, pohodový a zároveň profesionální. Je znát, že má obrovské zkušenosti a hory zná opravdu ze všech stran – horolezecky, geograficky i díky působení u horské služby. Po celou dobu jsme se cítili bezpečně a v dobrých rukou. Výstup na Gerlach s ním byl skvělý zážitek a určitě bych ho doporučila dál.",
    },
    {
      name: "Vasil Hlinka",
      text: "S vodcom Antonom Sedlákom sme s kamošom prešli 2 parádne túry (Gánok a Rumanov štít) a (Traverz Pyšných štítov + Lomnický štít). Čo k tomu povedať, boli to skvelé výlety. Vodca je skúsený - vie čo robí, máte pohodový pocit bezpečia, je priateľský, dozvedeli sme sa o horách veľa nových informácií (aj z geomorfologického hľadiska), ukázal nám aj iné cesty (kadiaľ sa dá dostať napr. na Lomnický štít), nikam nás nenaháňal (svoje tempo nám nenápadne prispôsobil), všetky štíty sme si mohli pekne vychutnať. Necítili sme sa pod žiadnym tlakom, vodcu môžem len srdečne odporúčať. Určite s ním prejdem v budúcnosti aj nejaké ďalšie túry.",
    },
    {
      name: "Silvia Hanáková",
      text: "Boli sme na výstupe na Ganek a mali sme skvelého sprievodcu Antona 🙏🏻☺️ Bol veľmi príjemný, ochotný a zároveň nám porozprával množstvo zaujímavostí o trase, okolí aj Tatrách ☺️\nVšetko prebehlo hladko a bez problémov a celý výstup sme si naozaj užili. Ďakujeme Antonovi za skvelý deň a určite môžeme len odporučiť ☺️",
    },
  ],
};
