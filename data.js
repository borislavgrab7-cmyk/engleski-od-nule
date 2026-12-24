/* ============================================================================
 * ENGLESKI OD NULE: 3 ČAROBNA MOSTA — BAZA PODATAKA (data.js)
 * ============================================================================
 * UPUTSTVO ZA RODITELJE:
 * Ovaj fajl sadrži sve riječi, rečenice, prevode, izgovore ("štake") i zadatke.
 * Možete slobodno mijenjati rečenice ili dodavati nove iz djetetove sveske!
 *
 * KAKO DODATI NOVU REČENICU U ZADATKE:
 * 1. Kopirajte jedan postojeći blok { ... }, zalijepite ga ispod i promijenite tekst.
 * 2. Provjerite polja: `actor` (glumac tačno kako piše u rečenici), `golden` (true za He/She/It,
 *    false za Običnu ekipu), `answer` (tačan odgovor iz `options`) i `hint` (kratak, topao trag).
 * 3. Ako koristite novu englesku riječ, dodajte njen naški izgovor u PHONETICS ispod (malim slovima).
 * 4. Pazite da na kraju svakog objekta stoji zarez (,), osim ako je zadnji u listi.
 * 5. Sačuvajte fajl i osvježite stranicu (F5) u pregledaču.
 * ============================================================================ */

window.GAME_DATA = {

  /* --------------------------------------------------------------------------
   * 1. RJEČNIK IZGOVORA ("ŠTAKE")
   * Ovdje stoji kako se svaka engleska riječ čita po naški.
   * Aplikacija automatski prikazuje ovaj zapis ispod riječi kada su "štake" uključene.
   * -------------------------------------------------------------------------- */
  PHONETICS: {
    "i": "aj",
    "you": "ju",
    "he": "hi",
    "she": "ši",
    "it": "it",
    "we": "vi",
    "they": "dej",

    "am": "em",
    "is": "iz",
    "are": "ar",
    "isn't": "iznt",
    "aren't": "arnt",
    "not": "not",

    "have": "hev",
    "has": "hez",

    "do": "du",
    "does": "daz",
    "don't": "dount",
    "doesn't": "daznt",

    "a": "a",
    "the": "d",
    "my": "maj",
    "and": "end",
    "at": "et",
    "in": "in",

    "dog": "dog",
    "dogs": "dogz",
    "cat": "ket",
    "cats": "kets",
    "bike": "bajk",
    "bikes": "bajks",
    "ball": "bol",
    "balls": "bolz",
    "book": "buk",
    "books": "buks",
    "pen": "pen",
    "pens": "penz",
    "red": "red",
    "blue": "blu",
    "big": "big",
    "happy": "hepi",
    "sad": "sed",
    "pizza": "pica",
    "football": "futbol",
    "school": "skul",
    "mom": "mam",
    "dad": "ded",
    "friend": "frend",
    "friends": "frendz",
    "sister": "sister",
    "brother": "brader",
    "boy": "boj",
    "girl": "grl",
    "homework": "houmvork",
    "phone": "foun",
    "phones": "founz",
    "like": "lajk",
    "play": "plej",
    "new": "nju",
    "good": "gud",

    // Imena (čitaju se skoro isto)
    "marko": "Marko",
    "ana": "Ana",
    "tom": "Tom",
    "ben": "Ben",
    "sarah": "Sara",
    "luka": "Luka",
    "mia": "Mia",
    "ema": "Ema"
  },

  /* --------------------------------------------------------------------------
   * 2. GLUMCI (I, You, He, She, It, We, They)
   * Koristi se u Nivoima 0, 0.5 i 1 (Sastavi rečenicu).
   * golden: true znači da pripada "Zlatnoj S-ekipi 👑" (samo JEDAN dečko, JEDNA cura, JEDNA stvar).
   * -------------------------------------------------------------------------- */
  ACTORS: [
    {
      id: "I",
      en: "I",
      phonetic: "aj",
      bs: "JA",
      emoji: "🙋",
      golden: false,
      teamLabel: "Obična ekipa",
      note: "Kad govoriš o sebi. Uvijek se piše velikim slovom I!",
      be: "am",
      have: "have",
      doVerb: "do"
    },
    {
      id: "You",
      en: "You",
      phonetic: "ju",
      bs: "TI / VI",
      emoji: "👉",
      golden: false,
      teamLabel: "Obična ekipa",
      note: "Kad pokazuješ prstom na nekoga (jednog ili više njih).",
      be: "are",
      have: "have",
      doVerb: "do"
    },
    {
      id: "He",
      en: "He",
      phonetic: "hi",
      bs: "ON",
      emoji: "👦",
      golden: true,
      teamLabel: "Zlatna S-ekipa 👑",
      note: "Samo JEDAN dečko ili muškarac (npr. Marko, tata).",
      be: "is",
      have: "has",
      doVerb: "does"
    },
    {
      id: "She",
      en: "She",
      phonetic: "ši",
      bs: "ONA",
      emoji: "👧",
      golden: true,
      teamLabel: "Zlatna S-ekipa 👑",
      note: "Samo JEDNA cura ili žena (npr. Ana, mama).",
      be: "is",
      have: "has",
      doVerb: "does"
    },
    {
      id: "It",
      en: "It",
      phonetic: "it",
      bs: "ONO (stvar / životinja)",
      emoji: "🐶",
      golden: true,
      teamLabel: "Zlatna S-ekipa 👑",
      note: "Samo JEDNA stvar ili JEDNA životinja (pas, lopta, telefon).",
      be: "is",
      have: "has",
      doVerb: "does"
    },
    {
      id: "We",
      en: "We",
      phonetic: "vi",
      bs: "MI",
      emoji: "👫",
      golden: false,
      teamLabel: "Obična ekipa",
      note: "Neko + JA (čim si i ti tu, to smo MI!).",
      be: "are",
      have: "have",
      doVerb: "do"
    },
    {
      id: "They",
      en: "They",
      phonetic: "dej",
      bs: "ONI / ONE",
      emoji: "👨‍👩‍👧‍👦",
      golden: false,
      teamLabel: "Obična ekipa",
      note: "Dvoje ili više ljudi, stvari ili životinja (bez mene).",
      be: "are",
      have: "have",
      doVerb: "do"
    }
  ],

  /* --------------------------------------------------------------------------
   * 3. KRAJEVI REČENICA ZA INTERAKTIVNI "SASTAVI REČENICU" (NIVO 1 - TO BE)
   * -------------------------------------------------------------------------- */
  BE_BUILDER_ENDINGS: [
    { en: "happy", emoji: "😊", bs: "sretan / sretna / sretni" },
    { en: "sad", emoji: "😢", bs: "tužan / tužna / tužni" },
    { en: "at school", emoji: "🏫", bs: "u školi" },
    { en: "big", emoji: "🐘", bs: "veliki / velika / veliko" },
    { en: "red", emoji: "🔴", bs: "crven / crvena / crveno" },
    { en: "blue", emoji: "🔵", bs: "plav / plava / plavo" }
  ],

  /* --------------------------------------------------------------------------
   * 4. DEFINICIJA SVIH NIVOA (Putanja igre)
   * -------------------------------------------------------------------------- */
  LEVELS: [
    /* ========================================================================
     * NIVO 0: UPOZNAJ GLUMCE
     * ======================================================================== */
    {
      id: "lvl-0",
      badge: "Nivo 0",
      title: "Upoznaj glumce",
      subtitle: "I, You, He, She, It, We, They",
      theme: "purple", // purple | blue | green | orange | gold
      icon: "🎭",
      type: "actors-match",
      hideTranslationByDefault: false,
      lesson: {
        type: "actors-cards",
        intro: "Svaka engleska rečenica ima svog GLUMCA — osobu ili stvar o kojoj pričamo. Klikni na svaku karticu da čuješ kako se kaže!",
        tip: "Zapamti Zlatnu S-ekipu 👑 (He, She, It) — oni imaju zlatnu krunu jer su uvijek sami (samo JEDAN)!"
      },
      tasks: [
        {
          id: "0-1",
          promptBs: "JA",
          emoji: "🙋",
          options: ["I", "You", "We"],
          answer: "I",
          golden: false,
          hint: "Kad pričaš o sebi, to je uvijek veliko I (aj)!"
        },
        {
          id: "0-2",
          promptBs: "ONA",
          emoji: "👧",
          options: ["He", "She", "It"],
          answer: "She",
          golden: true,
          hint: "Jedna cura je SHE (ši) — dio Zlatne S-ekipe 👑!"
        },
        {
          id: "0-3",
          promptBs: "ON",
          emoji: "👦",
          options: ["He", "She", "They"],
          answer: "He",
          golden: true,
          hint: "Jedan dečko je HE (hi) — dio Zlatne S-ekipe 👑!"
        },
        {
          id: "0-4",
          promptBs: "TI",
          emoji: "👉",
          options: ["I", "You", "He"],
          answer: "You",
          golden: false,
          hint: "Kad pokazuješ na nekoga ispred sebe, to je YOU (ju)."
        },
        {
          id: "0-5",
          promptBs: "ONO (jedan pas)",
          emoji: "🐶",
          options: ["He", "It", "We"],
          answer: "It",
          golden: true,
          hint: "Jedna životinja ili stvar je IT (it) — dio Zlatne S-ekipe 👑!"
        },
        {
          id: "0-6",
          promptBs: "MI (ti i ja)",
          emoji: "👫",
          options: ["We", "They", "You"],
          answer: "We",
          golden: false,
          hint: "Kad smo tu i JA i još neko, to smo MI = WE (vi)!"
        },
        {
          id: "0-7",
          promptBs: "ONI (više njih)",
          emoji: "👨‍👩‍👧‍👦",
          options: ["We", "It", "They"],
          answer: "They",
          golden: false,
          hint: "Kad ih je više, a JA nisam među njima, to su ONI = THEY (dej)!"
        },
        {
          id: "0-8",
          promptBs: "ONO (jedna lopta)",
          emoji: "⚽",
          options: ["It", "She", "They"],
          answer: "It",
          golden: true,
          hint: "Jedna stvar (lopta) je IT (it) — Zlatna S-ekipa 👑!"
        },
        {
          id: "0-9",
          promptBs: "ONA (jedna djevojčica)",
          emoji: "👩",
          options: ["We", "She", "You"],
          answer: "She",
          golden: true,
          hint: "Jedna cura ili žena je uvijek SHE (ši) 👑!"
        },
        {
          id: "0-10",
          promptBs: "ON (jedan dječak)",
          emoji: "👨",
          options: ["He", "It", "I"],
          answer: "He",
          golden: true,
          hint: "Jedan dečko ili muškarac je uvijek HE (hi) 👑!"
        },
        {
          id: "0-11",
          promptBs: "ONE (dvije mačke)",
          emoji: "🐱🐱",
          options: ["It", "They", "She"],
          answer: "They",
          golden: false,
          hint: "Čim su DVIJE ili više (čak i životinje!), to je THEY (dej)!"
        },
        {
          id: "0-12",
          promptBs: "MI (moja ekipa i ja)",
          emoji: "🤝",
          options: ["They", "You", "We"],
          answer: "We",
          golden: false,
          hint: "Čim si i TI u ekipi, to je WE (vi)!"
        }
      ]
    },

    /* ========================================================================
     * NIVO 0.5: SKRIVENI GLUMCI
     * ======================================================================== */
    {
      id: "lvl-0-5",
      badge: "Nivo 0.5",
      title: "Skriveni glumci",
      subtitle: "Marko = HE, psi = THEY",
      theme: "purple",
      icon: "🕵️",
      type: "hidden-actors",
      hideTranslationByDefault: false,
      lesson: {
        type: "hidden-examples",
        intro: "U školi rijetko piše samo 'He' ili 'They'. Često se glumac KRIJE iza imena ili riječi! Pogledaj tajnu šifru:",
        examples: [
          { from: "Marko", emoji: "👦", to: "He", golden: true, explain: "Marko je JEDAN dečko → HE 👑" },
          { from: "Ana", emoji: "👧", to: "She", golden: true, explain: "Ana je JEDNA cura → SHE 👑" },
          { from: "the dog / ball", emoji: "🐶", to: "It", golden: true, explain: "JEDNA životinja ili stvar → IT 👑" },
          { from: "Marko and I", emoji: "🤝", to: "We", golden: false, explain: "Čim piše '... and I' (i ja) → WE" },
          { from: "Marko and Ana", emoji: "👦👧", to: "They", golden: false, explain: "Dvoje ili više njih → THEY" },
          { from: "the dogs", emoji: "🐶🐶", to: "They", golden: false, explain: "Više pasa (slovo s na kraju) → THEY" }
        ]
      },
      tasks: [
        {
          id: "05-1",
          phraseEn: "my dad",
          phraseBs: "moj tata",
          emoji: "👨",
          options: ["He", "She", "They"],
          answer: "He",
          golden: true,
          hint: "My dad (moj tata) je JEDAN muškarac → HE (Zlatna S-ekipa 👑)!"
        },
        {
          id: "05-2",
          phraseEn: "Sarah",
          phraseBs: "Sara",
          emoji: "👧",
          options: ["He", "She", "It"],
          answer: "She",
          golden: true,
          hint: "Sarah je JEDNA cura → SHE (Zlatna S-ekipa 👑)!"
        },
        {
          id: "05-3",
          phraseEn: "the cats",
          phraseBs: "mačke (više njih)",
          emoji: "🐱🐱",
          options: ["It", "We", "They"],
          answer: "They",
          golden: false,
          hint: "The cats ima više mačaka (vidiš -s na kraju!) → THEY (Obična ekipa)."
        },
        {
          id: "05-4",
          phraseEn: "you and I",
          phraseBs: "ti i ja",
          emoji: "🤝",
          options: ["You", "We", "They"],
          answer: "We",
          golden: false,
          hint: "Čim piše 'and I' (i ja), to smo uvijek MI → WE!"
        },
        {
          id: "05-5",
          phraseEn: "my bike",
          phraseBs: "moj bicikl",
          emoji: "🚲",
          options: ["He", "It", "They"],
          answer: "It",
          golden: true,
          hint: "My bike je JEDNA stvar → IT (Zlatna S-ekipa 👑)!"
        },
        {
          id: "05-6",
          phraseEn: "my mom",
          phraseBs: "moja mama",
          emoji: "👩",
          options: ["She", "He", "We"],
          answer: "She",
          golden: true,
          hint: "My mom (moja mama) je JEDNA žena → SHE (Zlatna S-ekipa 👑)!"
        },
        {
          id: "05-7",
          phraseEn: "Tom and Ben",
          phraseBs: "Tom i Ben",
          emoji: "👦👦",
          options: ["He", "We", "They"],
          answer: "They",
          golden: false,
          hint: "Tom i Ben su DVOJICA (ja nisam tu) → THEY!"
        },
        {
          id: "05-8",
          phraseEn: "the dog",
          phraseBs: "pas (jedan)",
          emoji: "🐶",
          options: ["It", "They", "You"],
          answer: "It",
          golden: true,
          hint: "The dog je samo JEDAN pas → IT (Zlatna S-ekipa 👑)!"
        },
        {
          id: "05-9",
          phraseEn: "Ana and I",
          phraseBs: "Ana i ja",
          emoji: "👫",
          options: ["She", "We", "They"],
          answer: "We",
          golden: false,
          hint: "Ana i JA — pošto sam i ja u grupi, to je WE!"
        },
        {
          id: "05-10",
          phraseEn: "Marko",
          phraseBs: "Marko",
          emoji: "👦",
          options: ["He", "It", "They"],
          answer: "He",
          golden: true,
          hint: "Marko je JEDAN dečko → HE (Zlatna S-ekipa 👑)!"
        },
        {
          id: "05-11",
          phraseEn: "the books",
          phraseBs: "knjige (više njih)",
          emoji: "📚",
          options: ["It", "They", "We"],
          answer: "They",
          golden: false,
          hint: "The books su VIŠE knjiga → THEY!"
        },
        {
          id: "05-12",
          phraseEn: "my phone",
          phraseBs: "moj telefon",
          emoji: "📱",
          options: ["It", "He", "They"],
          answer: "It",
          golden: true,
          hint: "My phone je JEDNA stvar → IT (Zlatna S-ekipa 👑)!"
        }
      ]
    },

    /* ========================================================================
     * NIVO 1: PLAVI MOST — TO BE (am / is / are)
     * ======================================================================== */
    {
      id: "lvl-1",
      badge: "Nivo 1",
      title: "Plavi most: TO BE",
      subtitle: "am / is / are — Ko si, kakav si, gdje si",
      theme: "blue",
      icon: "🌉",
      type: "fill-blank",
      bridge: "be",
      hideTranslationByDefault: false,
      lesson: {
        type: "be-lesson",
        intro: "PLAVI MOST koristimo kad kažemo KO SI, KAKAV SI ili GDJE SI. Ima samo 3 riječi:",
        rules: [
          {
            badge: "I → AM",
            title: "I ima privatnog druga: AM",
            desc: "Samo uz I (ja) ide AM. Niko drugi ga ne smije uzeti!",
            exampleEn: "I am happy.",
            exampleBs: "Ja sam sretan.",
            emoji: "😊",
            golden: false
          },
          {
            badge: "He / She / It → IS",
            title: "Zlatna S-ekipa voli S: IS",
            desc: "He, She, It (jedan dečko, jedna cura, jedna stvar) uvijek traže IS (vidiš S na kraju!).",
            exampleEn: "She is at school.",
            exampleBs: "Ona je u školi.",
            emoji: "🏫",
            golden: true
          },
          {
            badge: "You / We / They → ARE",
            title: "Društvo uzima: ARE",
            desc: "Za You, We i They uvijek biramo ARE.",
            exampleEn: "They are happy.",
            exampleBs: "Oni su sretni.",
            emoji: "🎉",
            golden: false
          }
        ]
      },
      tasks: [
        {
          id: "1-1",
          actor: "I",
          before: "I",
          after: "happy.",
          emoji: "😊",
          bs: "Ja sam sretan.",
          options: ["am", "is", "are"],
          answer: "am",
          golden: false,
          hint: "Glumac je I (ja) — on ima svog privatnog druga AM!"
        },
        {
          id: "1-2",
          actor: "She",
          before: "She",
          after: "at school.",
          emoji: "🏫",
          bs: "Ona je u školi.",
          options: ["am", "is", "are"],
          answer: "is",
          golden: true,
          hint: "She (ona) je Zlatna S-ekipa 👑 — ona uvijek traži IS!"
        },
        {
          id: "1-3",
          actor: "They",
          before: "They",
          after: "friends.",
          emoji: "🤝",
          bs: "Oni su prijatelji.",
          options: ["am", "is", "are"],
          answer: "are",
          golden: false,
          hint: "They (oni) su društvo iz Obične ekipe — uzimaju ARE!"
        },
        {
          id: "1-4",
          actor: "He",
          before: "He",
          after: "sad.",
          emoji: "😢",
          bs: "On je tužan.",
          options: ["am", "is", "are"],
          answer: "is",
          golden: true,
          hint: "He (on) je Zlatna S-ekipa 👑 — zato ide IS!"
        },
        {
          id: "1-5",
          actor: "You",
          before: "You",
          after: "a good friend.",
          emoji: "🌟",
          bs: "Ti si dobar prijatelj.",
          options: ["am", "is", "are"],
          answer: "are",
          golden: false,
          hint: "You (ti) je Obična ekipa — uvijek ide sa ARE!"
        },
        {
          id: "1-6",
          actor: "The dog",
          before: "The dog",
          after: "big.",
          emoji: "🐶",
          bs: "Pas je velik.",
          options: ["am", "is", "are"],
          answer: "is",
          golden: true,
          hint: "The dog je JEDAN pas (IT) — Zlatna S-ekipa 👑 traži IS!"
        },
        {
          id: "1-7",
          actor: "We",
          before: "We",
          after: "at school.",
          emoji: "🏫",
          bs: "Mi smo u školi.",
          options: ["am", "is", "are"],
          answer: "are",
          golden: false,
          hint: "We (mi) smo društvo — društvo uvijek uzima ARE!"
        },
        {
          id: "1-8",
          actor: "My bike",
          before: "My bike",
          after: "red.",
          emoji: "🚲",
          bs: "Moj bicikl je crven.",
          options: ["am", "is", "are"],
          answer: "is",
          golden: true,
          hint: "My bike je JEDNA stvar (IT) — Zlatna S-ekipa 👑 voli IS!"
        },
        {
          id: "1-9",
          actor: "I",
          before: "I",
          after: "at school.",
          emoji: "🏫",
          bs: "Ja sam u školi.",
          options: ["am", "is", "are"],
          answer: "am",
          golden: false,
          hint: "Kad god je glumac I (ja), bez razmišljanja biraj AM!"
        },
        {
          id: "1-10",
          actor: "Marko",
          before: "Marko",
          after: "happy.",
          emoji: "👦",
          bs: "Marko je sretan.",
          options: ["am", "is", "are"],
          answer: "is",
          golden: true,
          hint: "Marko je samo JEDAN dečko (HE) — Zlatna S-ekipa 👑 traži IS!"
        },
        {
          id: "1-11",
          actor: "The cats",
          before: "The cats",
          after: "happy.",
          emoji: "🐱🐱",
          bs: "Mačke su sretne.",
          options: ["am", "is", "are"],
          answer: "are",
          golden: false,
          hint: "The cats su VIŠE mačaka (THEY) — društvo uzima ARE!"
        },
        {
          id: "1-12",
          actor: "My ball",
          before: "My ball",
          after: "blue.",
          emoji: "⚽",
          bs: "Moja lopta je plava.",
          options: ["am", "is", "are"],
          answer: "is",
          golden: true,
          hint: "My ball je JEDNA stvar (IT) — Zlatna S-ekipa 👑 traži IS!"
        }
      ]
    },

    /* ========================================================================
     * NIVO 2: ZELENI MOST — TO HAVE (have / has)
     * ======================================================================== */
    {
      id: "lvl-2",
      badge: "Nivo 2",
      title: "Zeleni most: TO HAVE",
      subtitle: "have / has — Šta imaš",
      theme: "green",
      icon: "🎒",
      type: "fill-blank",
      bridge: "have",
      hideTranslationByDefault: false,
      lesson: {
        type: "rules-cards",
        intro: "ZELENI MOST koristimo kad pričamo ŠTA NEKO IMA (psa, bicikl, telefon...). Najlakši most na svijetu — samo 2 riječi!",
        rules: [
          {
            badge: "I / You / We / They → HAVE",
            title: "Svi iz Obične ekipe uzimaju HAVE",
            desc: "I, You, We i They uvijek koriste HAVE (hev).",
            exampleEn: "I have a bike.",
            exampleBs: "Ja imam bicikl.",
            emoji: "🚲",
            golden: false
          },
          {
            badge: "He / She / It → HAS",
            title: "Samo Zlatna S-ekipa krade S → HAS",
            desc: "He, She, It (jedan dečko, jedna cura, jedna stvar) uvijek traže slovo S na kraju: HAS (hez)!",
            exampleEn: "She has a dog.",
            exampleBs: "Ona ima psa.",
            emoji: "🐶",
            golden: true
          }
        ]
      },
      tasks: [
        {
          id: "2-1",
          actor: "I",
          before: "I",
          after: "a dog.",
          emoji: "🐶",
          bs: "Ja imam psa.",
          options: ["have", "has"],
          answer: "have",
          golden: false,
          hint: "I (ja) pripada Običnoj ekipi — zato uzima HAVE!"
        },
        {
          id: "2-2",
          actor: "He",
          before: "He",
          after: "a bike.",
          emoji: "🚲",
          bs: "On ima bicikl.",
          options: ["have", "has"],
          answer: "has",
          golden: true,
          hint: "He (on) je Zlatna S-ekipa 👑 — krade slovo S i postaje HAS!"
        },
        {
          id: "2-3",
          actor: "She",
          before: "She",
          after: "a phone.",
          emoji: "📱",
          bs: "Ona ima telefon.",
          options: ["have", "has"],
          answer: "has",
          golden: true,
          hint: "She (ona) je Zlatna S-ekipa 👑 — uvijek bira HAS!"
        },
        {
          id: "2-4",
          actor: "We",
          before: "We",
          after: "a ball.",
          emoji: "⚽",
          bs: "Mi imamo loptu.",
          options: ["have", "has"],
          answer: "have",
          golden: false,
          hint: "We (mi) smo Obična ekipa — uzimamo HAVE!"
        },
        {
          id: "2-5",
          actor: "You",
          before: "You",
          after: "a blue pen.",
          emoji: "🖊️",
          bs: "Ti imaš plavu olovku.",
          options: ["have", "has"],
          answer: "have",
          golden: false,
          hint: "You (ti) je Obična ekipa — zato ide HAVE!"
        },
        {
          id: "2-6",
          actor: "The dog",
          before: "The dog",
          after: "a red ball.",
          emoji: "🐶",
          bs: "Pas ima crvenu loptu.",
          options: ["have", "has"],
          answer: "has",
          golden: true,
          hint: "The dog je JEDAN pas (IT) — Zlatna S-ekipa 👑 traži HAS!"
        },
        {
          id: "2-7",
          actor: "They",
          before: "They",
          after: "a big cat.",
          emoji: "🐱",
          bs: "Oni imaju veliku mačku.",
          options: ["have", "has"],
          answer: "have",
          golden: false,
          hint: "They (oni) su Obična ekipa — uzimaju HAVE!"
        },
        {
          id: "2-8",
          actor: "Ana",
          before: "Ana",
          after: "a new book.",
          emoji: "📖",
          bs: "Ana ima novu knjigu.",
          options: ["have", "has"],
          answer: "has",
          golden: true,
          hint: "Ana je JEDNA cura (SHE) — Zlatna S-ekipa 👑 bira HAS!"
        },
        {
          id: "2-9",
          actor: "My dad",
          before: "My dad",
          after: "a phone.",
          emoji: "📱",
          bs: "Moj tata ima telefon.",
          options: ["have", "has"],
          answer: "has",
          golden: true,
          hint: "My dad je JEDAN muškarac (HE) — Zlatna S-ekipa 👑 bira HAS!"
        },
        {
          id: "2-10",
          actor: "Tom and Ben",
          before: "Tom and Ben",
          after: "bikes.",
          emoji: "🚲",
          bs: "Tom i Ben imaju bicikle.",
          options: ["have", "has"],
          answer: "have",
          golden: false,
          hint: "Tom and Ben su DVOJICA (THEY) — Obična ekipa uzima HAVE!"
        },
        {
          id: "2-11",
          actor: "My mom",
          before: "My mom",
          after: "a book.",
          emoji: "📖",
          bs: "Moja mama ima knjigu.",
          options: ["have", "has"],
          answer: "has",
          golden: true,
          hint: "My mom je JEDNA žena (SHE) — Zlatna S-ekipa 👑 traži HAS!"
        },
        {
          id: "2-12",
          actor: "Marko and I",
          before: "Marko and I",
          after: "pizza.",
          emoji: "🍕",
          bs: "Marko i ja imamo pizzu.",
          options: ["have", "has"],
          answer: "have",
          golden: false,
          hint: "Marko and I smo MI (WE) — Obična ekipa uzima HAVE!"
        }
      ]
    },

    /* ========================================================================
     * NIVO 3: NARANDŽASTI MOST — TO DO (do / does)
     * ======================================================================== */
    {
      id: "lvl-3",
      badge: "Nivo 3",
      title: "Narandžasti most: TO DO",
      subtitle: "do / does — Šta radiš i ključ za pitanja",
      theme: "orange",
      icon: "🔑",
      type: "fill-blank",
      bridge: "do",
      hideTranslationByDefault: false,
      lesson: {
        type: "rules-cards",
        intro: "NARANDŽASTI MOST ima dva super zadatka — i oba prate isto Zlatno S pravilo (DO za Običnu ekipu, DOES za Zlatnu S-ekipu 👑)!",
        rules: [
          {
            badge: "1. RADIM NEŠTO",
            title: "Kad radiš zadaću ili neki posao",
            desc: "Obična ekipa kaže DO, a Zlatna S-ekipa 👑 (He, She, It) dodaje S i kaže DOES (daz).",
            exampleEn: "I do homework. / He does homework.",
            exampleBs: "Ja radim zadaću. / On radi zadaću.",
            emoji: "📝",
            golden: false
          },
          {
            badge: "2. KLJUČ ZA PITANJA 🔑",
            title: "Otvara pitanja na početku rečenice!",
            desc: "Kad pitaš 'Voliš li...?' ili 'Igra li...?', na početak stavljaš DO (Obična ekipa) ili DOES (Zlatna S-ekipa 👑).",
            exampleEn: "Do you like pizza? / Does he like pizza?",
            exampleBs: "Voliš li pizzu? / Voli li on pizzu?",
            emoji: "🍕",
            golden: true
          }
        ]
      },
      tasks: [
        {
          id: "3-1",
          actor: "I",
          before: "I",
          after: "homework.",
          emoji: "📝",
          bs: "Ja radim zadaću.",
          options: ["do", "does"],
          answer: "do",
          golden: false,
          hint: "I (ja) je Obična ekipa — zato uzima DO!"
        },
        {
          id: "3-2",
          actor: "He",
          before: "He",
          after: "homework.",
          emoji: "📝",
          bs: "On radi zadaću.",
          options: ["do", "does"],
          answer: "does",
          golden: true,
          hint: "He (on) je Zlatna S-ekipa 👑 — traži slovo S na kraju: DOES!"
        },
        {
          id: "3-3",
          actor: "you",
          before: "",
          after: "you like pizza?",
          emoji: "🍕",
          bs: "Voliš li pizzu?",
          options: ["Do", "Does"],
          answer: "Do",
          golden: false,
          hint: "Glumac u pitanju je YOU (ti) — Obična ekipa otvara pitanje sa DO!"
        },
        {
          id: "3-4",
          actor: "she",
          before: "",
          after: "she like pizza?",
          emoji: "🍕",
          bs: "Voli li ona pizzu?",
          options: ["Do", "Does"],
          answer: "Does",
          golden: true,
          hint: "Glumac je SHE (ona) — Zlatna S-ekipa 👑 otvara pitanje sa DOES!"
        },
        {
          id: "3-5",
          actor: "They",
          before: "They",
          after: "homework.",
          emoji: "📝",
          bs: "Oni rade zadaću.",
          options: ["do", "does"],
          answer: "do",
          golden: false,
          hint: "They (oni) su Obična ekipa — uzimaju DO!"
        },
        {
          id: "3-6",
          actor: "he",
          before: "",
          after: "he play football?",
          emoji: "⚽",
          bs: "Igra li on fudbal?",
          options: ["Do", "Does"],
          answer: "Does",
          golden: true,
          hint: "Glumac je HE (on) — Zlatna S-ekipa 👑 traži DOES!"
        },
        {
          id: "3-7",
          actor: "we",
          before: "",
          after: "we play football?",
          emoji: "⚽",
          bs: "Igramo li mi fudbal?",
          options: ["Do", "Does"],
          answer: "Do",
          golden: false,
          hint: "Glumac je WE (mi) — Obična ekipa uzima DO!"
        },
        {
          id: "3-8",
          actor: "Ana",
          before: "Ana",
          after: "homework.",
          emoji: "📝",
          bs: "Ana radi zadaću.",
          options: ["do", "does"],
          answer: "does",
          golden: true,
          hint: "Ana je JEDNA cura (SHE) — Zlatna S-ekipa 👑 traži DOES!"
        },
        {
          id: "3-9",
          actor: "they",
          before: "",
          after: "they like football?",
          emoji: "⚽",
          bs: "Vole li oni fudbal?",
          options: ["Do", "Does"],
          answer: "Do",
          golden: false,
          hint: "Glumac je THEY (oni) — Obična ekipa bira DO!"
        },
        {
          id: "3-10",
          actor: "the dog",
          before: "",
          after: "the dog like pizza?",
          emoji: "🐶",
          bs: "Voli li pas pizzu?",
          options: ["Do", "Does"],
          answer: "Does",
          golden: true,
          hint: "The dog je JEDAN pas (IT) — Zlatna S-ekipa 👑 traži DOES!"
        },
        {
          id: "3-11",
          actor: "Marko",
          before: "",
          after: "Marko play football?",
          emoji: "⚽",
          bs: "Igra li Marko fudbal?",
          options: ["Do", "Does"],
          answer: "Does",
          golden: true,
          hint: "Marko je JEDAN dečko (HE) — Zlatna S-ekipa 👑 bira DOES!"
        },
        {
          id: "3-12",
          actor: "you",
          before: "",
          after: "you have a bike?",
          emoji: "🚲",
          bs: "Imaš li bicikl?",
          options: ["Do", "Does"],
          answer: "Do",
          golden: false,
          hint: "Glumac je YOU (ti) — Obična ekipa otvara pitanje sa DO!"
        }
      ]
    },

    /* ========================================================================
     * NIVO 4: LOVAC NA SLOVO S (TAJNI TRIK!)
     * ======================================================================== */
    {
      id: "lvl-4",
      badge: "Nivo 4",
      title: "Lovac na slovo S",
      subtitle: "Tajni trik za sva 3 mosta!",
      theme: "gold",
      icon: "👑",
      type: "s-hunter",
      hideTranslationByDefault: false,
      lesson: {
        type: "rules-cards",
        intro: "OTKRIO SI NAJVEĆU TAJNU ENGLESKOG! Pogledaj sva 3 mosta za Zlatnu S-ekipu (He / She / It): SVAKI ima slovo S na kraju!",
        rules: [
          {
            badge: "Korak 1: Pogledaj glumca",
            title: "Je li to Zlatna S-ekipa 👑?",
            desc: "Pitaj sebe: je li ovo JEDAN dečko (He), JEDNA cura (She) ili JEDNA stvar/životinja (It)?",
            exampleEn: "My sister → SHE 👑 | My dogs → THEY",
            exampleBs: "Moja sestra = Zlatna S-ekipa 👑 | Moji psi = Obična ekipa",
            emoji: "🔎",
            golden: true
          },
          {
            badge: "Korak 2: Ulovi slovo S!",
            title: "Zlatna S-ekipa → biraj riječ sa S!",
            desc: "Plavi most: iS • Zeleni most: haS • Narandžasti most: doeS. Ako NIJE Zlatna S-ekipa, biraj bez S (am/are, have, do)!",
            exampleEn: "is / has / does",
            exampleBs: "sva tri završavaju na S!",
            emoji: "👑",
            golden: true
          }
        ]
      },
      tasks: [
        {
          id: "4-1",
          bridge: "have",
          actor: "My sister",
          before: "My sister",
          after: "a cat.",
          emoji: "🐱",
          bs: "Moja sestra ima mačku.",
          isGolden: true,
          goldenHint: "My sister je JEDNA cura (SHE) — to JESTE Zlatna S-ekipa 👑!",
          options: ["have", "has"],
          answer: "has",
          hint: "Zlatna S-ekipa 👑 uvijek bira riječ sa slovom S na kraju: haS!"
        },
        {
          id: "4-2",
          bridge: "be",
          actor: "They",
          before: "They",
          after: "at school.",
          emoji: "🏫",
          bs: "Oni su u školi.",
          isGolden: false,
          goldenHint: "They (oni) je VIŠE ljudi — to je Obična ekipa (NE).",
          options: ["am", "is", "are"],
          answer: "are",
          hint: "They je Obična ekipa — društvo uzima ARE!"
        },
        {
          id: "4-3",
          bridge: "do",
          actor: "Marko",
          before: "",
          after: "Marko play football?",
          emoji: "⚽",
          bs: "Igra li Marko fudbal?",
          isGolden: true,
          goldenHint: "Marko je JEDAN dečko (HE) — Zlatna S-ekipa 👑 (DA)!",
          options: ["Do", "Does"],
          answer: "Does",
          hint: "Zlatna S-ekipa 👑 traži slovo S na kraju: DoeS!"
        },
        {
          id: "4-4",
          bridge: "be",
          actor: "The ball",
          before: "The ball",
          after: "red.",
          emoji: "🔴",
          bs: "Lopta je crvena.",
          isGolden: true,
          goldenHint: "The ball je JEDNA stvar (IT) — Zlatna S-ekipa 👑 (DA)!",
          options: ["am", "is", "are"],
          answer: "is",
          hint: "Zlatna S-ekipa 👑 bira riječ sa S: iS!"
        },
        {
          id: "4-5",
          bridge: "have",
          actor: "We",
          before: "We",
          after: "a big dog.",
          emoji: "🐶",
          bs: "Mi imamo velikog psa.",
          isGolden: false,
          goldenHint: "We (mi) je Obična ekipa — nije Zlatna S-ekipa (NE).",
          options: ["have", "has"],
          answer: "have",
          hint: "Obična ekipa ne uzima S — zato biramo HAVE!"
        },
        {
          id: "4-6",
          bridge: "do",
          actor: "you",
          before: "",
          after: "you like pizza?",
          emoji: "🍕",
          bs: "Voliš li pizzu?",
          isGolden: false,
          goldenHint: "You (ti) je Obična ekipa (NE).",
          options: ["Do", "Does"],
          answer: "Do",
          hint: "Obična ekipa ne uzima S — biramo DO!"
        },
        {
          id: "4-7",
          bridge: "have",
          actor: "My dad",
          before: "My dad",
          after: "a blue bike.",
          emoji: "🚲",
          bs: "Moj tata ima plavi bicikl.",
          isGolden: true,
          goldenHint: "My dad je JEDAN muškarac (HE) — Zlatna S-ekipa 👑 (DA)!",
          options: ["have", "has"],
          answer: "has",
          hint: "Zlatna S-ekipa 👑 uvijek krade S: haS!"
        },
        {
          id: "4-8",
          bridge: "be",
          actor: "I",
          before: "I",
          after: "happy.",
          emoji: "😊",
          bs: "Ja sam sretan.",
          isGolden: false,
          goldenHint: "I (ja) je Obična ekipa (NE).",
          options: ["am", "is", "are"],
          answer: "am",
          hint: "I ima svog privatnog druga AM!"
        },
        {
          id: "4-9",
          bridge: "do",
          actor: "Ana",
          before: "Ana",
          after: "homework.",
          emoji: "📝",
          bs: "Ana radi zadaću.",
          isGolden: true,
          goldenHint: "Ana je JEDNA cura (SHE) — Zlatna S-ekipa 👑 (DA)!",
          options: ["do", "does"],
          answer: "does",
          hint: "Zlatna S-ekipa 👑 bira riječ sa S na kraju: doeS!"
        },
        {
          id: "4-10",
          bridge: "have",
          actor: "Tom and Ben",
          before: "Tom and Ben",
          after: "phones.",
          emoji: "📱",
          bs: "Tom i Ben imaju telefone.",
          isGolden: false,
          goldenHint: "Tom and Ben su DVOJICA (THEY) — Obična ekipa (NE).",
          options: ["have", "has"],
          answer: "have",
          hint: "THEY pripada Običnoj ekipi — zato ide HAVE!"
        },
        {
          id: "4-11",
          bridge: "be",
          actor: "My mom",
          before: "My mom",
          after: "happy.",
          emoji: "👩",
          bs: "Moja mama je sretna.",
          isGolden: true,
          goldenHint: "My mom je JEDNA žena (SHE) — Zlatna S-ekipa 👑 (DA)!",
          options: ["am", "is", "are"],
          answer: "is",
          hint: "Zlatna S-ekipa 👑 bira riječ sa S: iS!"
        },
        {
          id: "4-12",
          bridge: "do",
          actor: "they",
          before: "",
          after: "they play football?",
          emoji: "⚽",
          bs: "Igraju li oni fudbal?",
          isGolden: false,
          goldenHint: "They (oni) su Obična ekipa (NE).",
          options: ["Do", "Does"],
          answer: "Do",
          hint: "Obična ekipa ne uzima S — zato ide DO!"
        },
        {
          id: "4-13",
          bridge: "have",
          actor: "The cat",
          before: "The cat",
          after: "a red ball.",
          emoji: "🐱",
          bs: "Mačka ima crvenu loptu.",
          isGolden: true,
          goldenHint: "The cat je JEDNA mačka (IT) — Zlatna S-ekipa 👑 (DA)!",
          options: ["have", "has"],
          answer: "has",
          hint: "Zlatna S-ekipa 👑 traži S na kraju: haS!"
        },
        {
          id: "4-14",
          bridge: "be",
          actor: "The dogs",
          before: "The dogs",
          after: "big.",
          emoji: "🐶🐶",
          bs: "Psi su veliki.",
          isGolden: false,
          goldenHint: "The dogs su VIŠE pasa (THEY) — Obična ekipa (NE).",
          options: ["am", "is", "are"],
          answer: "are",
          hint: "Više pasa (THEY) je društvo — društvo uzima ARE!"
        },
        {
          id: "4-15",
          bridge: "do",
          actor: "he",
          before: "",
          after: "he like pizza?",
          emoji: "🍕",
          bs: "Voli li on pizzu?",
          isGolden: true,
          goldenHint: "He (on) je Zlatna S-ekipa 👑 (DA)!",
          options: ["Do", "Does"],
          answer: "Does",
          hint: "Zlatna S-ekipa 👑 traži slovo S na kraju: DoeS!"
        }
      ]
    },

    /* ========================================================================
     * NIVO 5: MINI KONTROLNI (BEZ TOČKIĆA)
     * ======================================================================== */
    {
      id: "lvl-5",
      badge: "Nivo 5",
      title: "Mini kontrolni",
      subtitle: "Bez točkića — pravi stil 5. razreda!",
      theme: "blue",
      icon: "🏆",
      type: "mini-test",
      hideTranslationByDefault: true,
      lesson: {
        type: "rules-cards",
        intro: "Svaka čast! Došao si do Mini kontrolnog! Ovdje su izmiješana sva 3 mosta i skriveni glumci, baš kao u školi. Bez brige — nema ocjena ni tajmera!",
        rules: [
          {
            badge: "Dugme 'Daj trag' 💡",
            title: "Ako zapneš, pomoć je na 1 klik",
            desc: "1. klik na 'Daj trag' otkriva ko je skriveni glumac (npr. My dog → IT 👑). 2. klik otkriva prevod i sliku!",
            exampleEn: "My dog → IT 👑",
            exampleBs: "Na kraju možeš ponoviti samo ono gdje si zapeo!",
            emoji: "💡",
            golden: true
          }
        ]
      },
      tasks: [
        {
          id: "5-1",
          bridge: "be",
          actor: "My dog",
          actorReveal: "IT 👑 (Zlatna S-ekipa)",
          before: "My dog",
          after: "happy.",
          emoji: "🐶",
          bs: "Moj pas je sretan.",
          options: ["am", "is", "are"],
          answer: "is",
          golden: true,
          hint: "My dog je JEDAN pas (IT) — Zlatna S-ekipa 👑 traži IS!"
        },
        {
          id: "5-2",
          bridge: "have",
          actor: "Tom and Ben",
          actorReveal: "THEY (Obična ekipa)",
          before: "Tom and Ben",
          after: "a football.",
          emoji: "⚽",
          bs: "Tom i Ben imaju fudbalsku loptu.",
          options: ["have", "has"],
          answer: "have",
          golden: false,
          hint: "Tom and Ben su DVOJICA (THEY) — Obična ekipa uzima HAVE!"
        },
        {
          id: "5-3",
          bridge: "do",
          actor: "my mom",
          actorReveal: "SHE 👑 (Zlatna S-ekipa)",
          before: "",
          after: "my mom like pizza?",
          emoji: "🍕",
          bs: "Voli li moja mama pizzu?",
          options: ["Do", "Does"],
          answer: "Does",
          golden: true,
          hint: "My mom je JEDNA žena (SHE) — Zlatna S-ekipa 👑 traži DOES!"
        },
        {
          id: "5-4",
          bridge: "be",
          actor: "I",
          actorReveal: "I (Obična ekipa — privatni drug AM)",
          before: "I",
          after: "at school.",
          emoji: "🏫",
          bs: "Ja sam u školi.",
          options: ["am", "is", "are"],
          answer: "am",
          golden: false,
          hint: "I (ja) uvijek ide sa svojim privatnim drugom AM!"
        },
        {
          id: "5-5",
          bridge: "have",
          actor: "Sarah",
          actorReveal: "SHE 👑 (Zlatna S-ekipa)",
          before: "Sarah",
          after: "a blue bike.",
          emoji: "🚲",
          bs: "Sara ima plavi bicikl.",
          options: ["have", "has"],
          answer: "has",
          golden: true,
          hint: "Sarah je JEDNA cura (SHE) — Zlatna S-ekipa 👑 bira HAS!"
        },
        {
          id: "5-6",
          bridge: "do",
          actor: "They",
          actorReveal: "THEY (Obična ekipa)",
          before: "They",
          after: "homework.",
          emoji: "📝",
          bs: "Oni rade zadaću.",
          options: ["do", "does"],
          answer: "do",
          golden: false,
          hint: "They (oni) je Obična ekipa — zato biramo DO!"
        },
        {
          id: "5-7",
          bridge: "be",
          actor: "Marko and I",
          actorReveal: "WE (Obična ekipa)",
          before: "Marko and I",
          after: "friends.",
          emoji: "🤝",
          bs: "Marko i ja smo prijatelji.",
          options: ["am", "is", "are"],
          answer: "are",
          golden: false,
          hint: "Marko and I smo MI (WE) — društvo uzima ARE!"
        },
        {
          id: "5-8",
          bridge: "have",
          actor: "My dad",
          actorReveal: "HE 👑 (Zlatna S-ekipa)",
          before: "My dad",
          after: "a new phone.",
          emoji: "📱",
          bs: "Moj tata ima novi telefon.",
          options: ["have", "has"],
          answer: "has",
          golden: true,
          hint: "My dad je JEDAN muškarac (HE) — Zlatna S-ekipa 👑 bira HAS!"
        },
        {
          id: "5-9",
          bridge: "do",
          actor: "you",
          actorReveal: "YOU (Obična ekipa)",
          before: "",
          after: "you play football?",
          emoji: "⚽",
          bs: "Igraš li fudbal?",
          options: ["Do", "Does"],
          answer: "Do",
          golden: false,
          hint: "You (ti) je Obična ekipa — pitanje otvara DO!"
        },
        {
          id: "5-10",
          bridge: "be",
          actor: "The book",
          actorReveal: "IT 👑 (Zlatna S-ekipa)",
          before: "The book",
          after: "red.",
          emoji: "📖",
          bs: "Knjiga je crvena.",
          options: ["am", "is", "are"],
          answer: "is",
          golden: true,
          hint: "The book je JEDNA knjiga (IT) — Zlatna S-ekipa 👑 traži IS!"
        },
        {
          id: "5-11",
          bridge: "do",
          actor: "Marko",
          actorReveal: "HE 👑 (Zlatna S-ekipa)",
          before: "Marko",
          after: "homework.",
          emoji: "📝",
          bs: "Marko radi zadaću.",
          options: ["do", "does"],
          answer: "does",
          golden: true,
          hint: "Marko je JEDAN dečko (HE) — Zlatna S-ekipa 👑 traži DOES!"
        },
        {
          id: "5-12",
          bridge: "have",
          actor: "We",
          actorReveal: "WE (Obična ekipa)",
          before: "We",
          after: "pizza.",
          emoji: "🍕",
          bs: "Mi imamo pizzu.",
          options: ["have", "has"],
          answer: "have",
          golden: false,
          hint: "We (mi) je Obična ekipa — uzima HAVE!"
        },
        {
          id: "5-13",
          bridge: "be",
          actor: "The cats",
          actorReveal: "THEY (Obična ekipa)",
          before: "The cats",
          after: "big.",
          emoji: "🐱🐱",
          bs: "Mačke su velike.",
          options: ["am", "is", "are"],
          answer: "are",
          golden: false,
          hint: "The cats su VIŠE mačaka (THEY) — društvo uzima ARE!"
        },
        {
          id: "5-14",
          bridge: "do",
          actor: "Ana",
          actorReveal: "SHE 👑 (Zlatna S-ekipa)",
          before: "",
          after: "Ana have a cat?",
          emoji: "🐱",
          bs: "Ima li Ana mačku?",
          options: ["Do", "Does"],
          answer: "Does",
          golden: true,
          hint: "Ana je JEDNA cura (SHE) — Zlatna S-ekipa 👑 otvara pitanje sa DOES!"
        },
        {
          id: "5-15",
          bridge: "have",
          actor: "I",
          actorReveal: "I (Obična ekipa)",
          before: "I",
          after: "a red pen.",
          emoji: "🖊️",
          bs: "Ja imam crvenu olovku.",
          options: ["have", "has"],
          answer: "have",
          golden: false,
          hint: "I (ja) je Obična ekipa — zato ide HAVE!"
        }
      ]
    },

    /* ========================================================================
     * NIVO 6 (BONUS): NE I PITANJA
     * ======================================================================== */
    {
      id: "lvl-6",
      badge: "Bonus Nivo 6",
      title: "NE i PITANJA",
      subtitle: "isn't, aren't, don't, doesn't + Is/Are/Do/Does",
      theme: "orange",
      icon: "🚀",
      type: "fill-blank",
      isBonus: true,
      hideTranslationByDefault: true,
      lesson: {
        type: "rules-cards",
        intro: "BONUS NIVO! Sad znaš sva 3 mosta. Evo kako da kažeš NE (nisam/nije/ne voli) i kako da postaviš pitanje!",
        rules: [
          {
            badge: "Plavi most + NE",
            title: "ISN'T i AREN'T",
            desc: "Zlatna S-ekipa 👑 kaže ISN'T (iznt = nije). Društvo (You, We, They) kaže AREN'T (arnt = nisu).",
            exampleEn: "He isn't sad. / They aren't sad.",
            exampleBs: "On nije tužan. / Oni nisu tužni.",
            emoji: "🚫",
            golden: true
          },
          {
            badge: "Narandžasti most + NE",
            title: "DON'T i DOESN'T",
            desc: "Obična ekipa kaže DON'T (dount). Zlatna S-ekipa 👑 kaže DOESN'T (daznt — opet ima S!).",
            exampleEn: "I don't like sad books. / She doesn't play football.",
            exampleBs: "Ja ne volim tužne knjige. / Ona ne igra fudbal.",
            emoji: "🙅",
            golden: false
          },
          {
            badge: "Pitanja na početku ❓",
            title: "IS / ARE ili DO / DOES na prvo mjesto!",
            desc: "Za 'Je li / Jesu li' stavi IS ili ARE na početak. Za 'Voli li / Igra li' stavi DO ili DOES.",
            exampleEn: "Is he happy? / Does she like pizza?",
            exampleBs: "Je li on sretan? / Voli li ona pizzu?",
            emoji: "❓",
            golden: true
          }
        ]
      },
      tasks: [
        {
          id: "6-1",
          bridge: "be",
          actor: "He",
          before: "He",
          after: "sad.",
          emoji: "😊",
          bs: "On nije tužan.",
          options: ["isn't", "aren't"],
          answer: "isn't",
          golden: true,
          hint: "He (on) je Zlatna S-ekipa 👑 — zato kažemo ISN'T!"
        },
        {
          id: "6-2",
          bridge: "be",
          actor: "They",
          before: "They",
          after: "at school.",
          emoji: "🏫",
          bs: "Oni nisu u školi.",
          options: ["isn't", "aren't"],
          answer: "aren't",
          golden: false,
          hint: "They (oni) je društvo — zato kažemo AREN'T!"
        },
        {
          id: "6-3",
          bridge: "do",
          actor: "I",
          before: "I",
          after: "play football.",
          emoji: "⚽",
          bs: "Ja ne igram fudbal.",
          options: ["don't", "doesn't"],
          answer: "don't",
          golden: false,
          hint: "I (ja) je Obična ekipa — za NE biramo DON'T!"
        },
        {
          id: "6-4",
          bridge: "do",
          actor: "She",
          before: "She",
          after: "like pizza.",
          emoji: "🍕",
          bs: "Ona ne voli pizzu.",
          options: ["don't", "doesn't"],
          answer: "doesn't",
          golden: true,
          hint: "She (ona) je Zlatna S-ekipa 👑 — za NE biramo DOESN'T!"
        },
        {
          id: "6-5",
          bridge: "be",
          actor: "he",
          before: "",
          after: "he happy?",
          emoji: "😊",
          bs: "Je li on sretan?",
          options: ["Is", "Are"],
          answer: "Is",
          golden: true,
          hint: "He (on) je Zlatna S-ekipa 👑 — pitanje počinje sa IS!"
        },
        {
          id: "6-6",
          bridge: "be",
          actor: "they",
          before: "",
          after: "they friends?",
          emoji: "🤝",
          bs: "Jesu li oni prijatelji?",
          options: ["Is", "Are"],
          answer: "Are",
          golden: false,
          hint: "They (oni) je društvo — pitanje počinje sa ARE!"
        },
        {
          id: "6-7",
          bridge: "do",
          actor: "Marko",
          before: "Marko",
          after: "have a bike.",
          emoji: "🚲",
          bs: "Marko nema bicikl.",
          options: ["don't", "doesn't"],
          answer: "doesn't",
          golden: true,
          hint: "Marko je JEDAN dečko (HE) — Zlatna S-ekipa 👑 bira DOESN'T!"
        },
        {
          id: "6-8",
          bridge: "do",
          actor: "We",
          before: "We",
          after: "have a dog.",
          emoji: "🐶",
          bs: "Mi nemamo psa.",
          options: ["don't", "doesn't"],
          answer: "don't",
          golden: false,
          hint: "We (mi) je Obična ekipa — bira DON'T!"
        },
        {
          id: "6-9",
          bridge: "be",
          actor: "The dog",
          before: "The dog",
          after: "big.",
          emoji: "🐶",
          bs: "Pas nije velik.",
          options: ["isn't", "aren't"],
          answer: "isn't",
          golden: true,
          hint: "The dog je JEDAN pas (IT) — Zlatna S-ekipa 👑 bira ISN'T!"
        },
        {
          id: "6-10",
          bridge: "do",
          actor: "Ana",
          before: "",
          after: "Ana play football?",
          emoji: "⚽",
          bs: "Igra li Ana fudbal?",
          options: ["Do", "Does"],
          answer: "Does",
          golden: true,
          hint: "Ana je JEDNA cura (SHE) — Zlatna S-ekipa 👑 otvara pitanje sa DOES!"
        },
        {
          id: "6-11",
          bridge: "be",
          actor: "you",
          before: "",
          after: "you at school?",
          emoji: "🏫",
          bs: "Jesi li u školi?",
          options: ["Is", "Are"],
          answer: "Are",
          golden: false,
          hint: "You (ti) je Obična ekipa — pitanje počinje sa ARE!"
        },
        {
          id: "6-12",
          bridge: "do",
          actor: "they",
          before: "",
          after: "they like pizza?",
          emoji: "🍕",
          bs: "Vole li oni pizzu?",
          options: ["Do", "Does"],
          answer: "Do",
          golden: false,
          hint: "They (oni) je Obična ekipa — pitanje počinje sa DO!"
        }
      ]
    }
  ]
};
