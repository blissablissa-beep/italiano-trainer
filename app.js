const PEOPLE = [
  "io",
  "tu",
  "lui / lei",
  "noi",
  "voi",
  "loro"
];

const FORMS = [
  "Infinito presente",
  "Infinito passato",
  "Participio presente",
  "Participio passato",
  "Gerundio presente",
  "Gerundio passato"
];

const LEVELS = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2"
];

const POS_FILTERS = [
  "all",
  "verb",
  "noun",
  "adjective",
  "adverb",
  "other"
];

const GRADE_FILTERS = [
  "all",
  "unrated",
  "again",
  "hard",
  "good",
  "known"
];

const GRADE_ORDER = {
  again: 0,
  hard: 1,
  good: 2,
  known: 3
};

const I18N = {
  ja: {
    speakLabel: "「%s」をイタリア語で読み上げる",
    speechPreparing: "読み上げ準備中…",
    speechUnsupported: "このブラウザは音声読み上げに対応していません。",
    speechVoiceUnavailable: "イタリア語の音声を利用できません。",
    speechFailed: "読み上げを開始または完了できませんでした。",
    intro:
      "意味だけでなく、語感・語源・結びつき・活用まで。使えるイタリア語を静かに積み上げます。",
    search: "単語・意味・例文を検索",
    meaning: "意味",
    nuance: "語感・ニュアンス",
    etymology: "語源",
    minimal: "Minimal pair",
    synonyms: "類義語",
    equiv: "他言語の相当語",
    collocations: "コロケーション",
    examples: "例文",
    conjugation: "活用",
    rate: "このカードの理解度",
    known: "定着",
    again: "もう一度",
    hard: "難しい",
    good: "理解",
    today: "Today",
    dictionary: "Dictionary",
    bookmarks: "ブックマーク",
    words: "語",
    back: "単語一覧へ戻る",
    allLevels: "全レベル",
    allTypes: "全品詞",
    allGrades: "すべて",
    unrated: "未評価",
    sortAlpha: "ABC順",
    sortGrade: "理解度順",
    quiz: "Quiz",
    showMore: "さらに表示",
    quizTitle: "10問クイズ",
    quizIntro: "意味4択と例文穴埋めを半々で出題します。",
    quizAll: "全カードから",
    quizWeak: "苦手な語から",
    quizBookmarks: "ブックマークから",
    quizLast: "前回",
    quizResult: "結果",
    quizMissed: "間違えた語",
    quizPerfect: "全問正解です。",
    quizMeaningQ: "この語の意味は？",
    quizClozeQ: "例文の空欄に入る語は？",
    quizClozeNote: "選択肢は空欄の形に合わせてあります（不規則な活用では辞書形の場合があります。活用の違いは気にしないでください）。",
    quizScore: "スコア",
    quizCorrect: "正解。",
    quizWrong: "残念。",
    quizNext: "次の問題",
    quizSeeResult: "結果を見る",

    typeLabels: {
      verb: "動詞",
      noun: "名詞",
      adjective: "形容詞",
      adverb: "副詞・副詞句",
      other: "その他"
    }
  },

  it: {
    speakLabel: "Ascolta la pronuncia di «%s»",
    speechPreparing: "Preparazione della pronuncia…",
    speechUnsupported: "Questo browser non supporta la sintesi vocale.",
    speechVoiceUnavailable: "Non è disponibile una voce italiana.",
    speechFailed: "Non è stato possibile avviare o completare la pronuncia.",
    intro:
      "Non solo significati: sfumature, etimologia, collocazioni e coniugazioni per costruire un lessico vivo.",
    search: "Cerca parola, significato o esempio",
    meaning: "Significato",
    nuance: "Sfumature d’uso",
    etymology: "Etimologia",
    minimal: "Contrasto minimo",
    synonyms: "Sinonimi",
    equiv: "Equivalenti",
    collocations: "Collocazioni",
    examples: "Esempi",
    conjugation: "Coniugazione",
    rate: "Quanto conosci questa parola?",
    known: "Acquisita",
    again: "Ripeti",
    hard: "Difficile",
    good: "Capita",
    today: "Oggi",
    dictionary: "Dizionario",
    bookmarks: "Preferiti",
    words: "parole",
    back: "Torna all’elenco",
    allLevels: "Tutti i livelli",
    allTypes: "Tutte le categorie",
    allGrades: "Tutte",
    unrated: "Senza valutazione",
    sortAlpha: "Ordine alfabetico",
    sortGrade: "Per livello di conoscenza",
    quiz: "Quiz",
    showMore: "Mostra altre",
    quizTitle: "Quiz di 10 domande",
    quizIntro: "Metà domande sul significato, metà frasi da completare.",
    quizAll: "Tutte le carte",
    quizWeak: "Parole difficili",
    quizBookmarks: "Preferiti",
    quizLast: "Ultima volta",
    quizResult: "Risultato",
    quizMissed: "Parole sbagliate",
    quizPerfect: "Punteggio perfetto.",
    quizMeaningQ: "Che cosa significa questa parola?",
    quizClozeQ: "Quale parola completa la frase?",
    quizClozeNote: "Le opzioni sono adattate alla forma richiesta quando possibile (con forme irregolari possono restare all’infinito o alla forma base).",
    quizScore: "Punteggio",
    quizCorrect: "Corretto.",
    quizWrong: "Non proprio.",
    quizNext: "Domanda successiva",
    quizSeeResult: "Vedi il risultato",

    typeLabels: {
      verb: "Verbi",
      noun: "Nomi",
      adjective: "Aggettivi",
      adverb: "Avverbi e locuzioni",
      other: "Altro"
    }
  }
};

const INDEX_PAGE_SIZE = 120;

const state = {
  words: [],
  mode: "today",
  lang: localStorage.getItem("itn_lang") || "ja",
  query: "",
  level: "all",
  pos: "all",
  grade: "all",
  sort: "alpha",
  todayOverride: null,
  currentWordId: null,
  indexLimit: INDEX_PAGE_SIZE,

  bookmarks: new Set(
    JSON.parse(
      localStorage.getItem("itn_bookmarks") || "[]"
    )
  ),

  progress: JSON.parse(
    localStorage.getItem("itn_progress") || "{}"
  )
};

const $ = selector =>
  document.querySelector(selector);

const escapeHtml = value =>
  String(value ?? "").replace(
    /[&<>'"]/g,
    character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;"
    })[character]
  );

function save() {
  localStorage.setItem(
    "itn_bookmarks",
    JSON.stringify([...state.bookmarks])
  );

  localStorage.setItem(
    "itn_progress",
    JSON.stringify(state.progress)
  );

  localStorage.setItem(
    "itn_lang",
    state.lang
  );
}

function validateWords(words) {
  if (!Array.isArray(words)) {
    throw new Error(
      "words.json must be an array"
    );
  }

  const ids = new Set();

  for (const word of words) {
    const required = [
      "id",
      "sid",
      "word",
      "ipa",
      "level",
      "grammar",
      "usage",
      "meaning",
      "nuance",
      "etymology",
      "minimal",
      "synonyms",
      "equivalents",
      "collocations",
      "examples"
    ];

    for (const field of required) {
      if (word[field] === undefined) {
        throw new Error(
          `${word.id || "unknown"}: missing ${field}`
        );
      }
    }

    if (ids.has(word.id)) {
      throw new Error(
        `duplicate id: ${word.id}`
      );
    }

    ids.add(word.id);

    if (
      word.grammar.pos === "verb" &&
      (
        !word.grammar.auxiliary ||
        !word.grammar.pastParticiple ||
        !word.grammar.gerundPresent ||
        !word.conjugations
      )
    ) {
      throw new Error(
        `${word.id}: incomplete verb data`
      );
    }
  }

  return words;
}

function normalizePos(word) {
  const pos = String(
    word.grammar?.pos || ""
  ).toLowerCase();

  if (pos === "verb") {
    return "verb";
  }

  if (pos === "noun") {
    return "noun";
  }

  if (
    pos === "adjective" ||
    pos === "adj"
  ) {
    return "adjective";
  }

  if (
    pos === "adverb" ||
    pos === "adv" ||
    pos.includes("adverb")
  ) {
    return "adverb";
  }

  return "other";
}

function localDayNumber() {
  const now = new Date();

  return Math.floor(
    new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    ).getTime() / 86400000
  );
}

function seededShuffle(items, seed) {
  const result = [...items];

  let value = seed || 1;

  const random = () => {
    value =
      (
        value * 1664525 +
        1013904223
      ) >>> 0;

    return value / 4294967296;
  };

  for (
    let index = result.length - 1;
    index > 0;
    index -= 1
  ) {
    const target = Math.floor(
      random() * (index + 1)
    );

    [
      result[index],
      result[target]
    ] = [
      result[target],
      result[index]
    ];
  }

  return result;
}

function getTodayWords() {
  if (state.todayOverride) {
    return state.todayOverride
      .map(id =>
        state.words.find(
          word => word.id === id
        )
      )
      .filter(Boolean);
  }

  return seededShuffle(
    state.words,
    localDayNumber()
  ).slice(0, 5);
}

function searchableText(word) {
  return [
    word.word,
    word.id,
    ...(word.meaning?.ja || []),
    ...(word.meaning?.it || []),
    ...(word.synonyms || []),
    ...(word.collocations || []).flatMap(
      item => {
        if (typeof item === "string") {
          return [item];
        }

        if (
          item &&
          typeof item === "object"
        ) {
          return [
            item.it,
            item.ja
          ].filter(Boolean);
        }

        return [];
      }
    ),

    ...(word.examples || []).flatMap(
      example => [
        example.it,
        example.ja
      ]
    )
  ]
    .join(" ")
    .toLocaleLowerCase();
}

const gradeOf = word =>
  state.progress[word.id]?.grade || null;

function getIndexWords() {
  let words =
    state.mode === "bookmarks"
      ? state.words.filter(word =>
          state.bookmarks.has(word.id)
        )
      : [...state.words];

  if (state.level !== "all") {
    words = words.filter(
      word => word.level === state.level
    );
  }

  if (state.pos !== "all") {
    words = words.filter(
      word =>
        normalizePos(word) === state.pos
    );
  }

  if (state.grade === "unrated") {
    words = words.filter(
      word => !gradeOf(word)
    );
  } else if (state.grade !== "all") {
    words = words.filter(
      word =>
        gradeOf(word) === state.grade
    );
  }

  const query =
    state.query.toLocaleLowerCase();

  if (query) {
    words = words.filter(word =>
      searchableText(word).includes(query)
    );
  }

  return words.sort((a, b) => {
    if (query) {
      const aExact =
        a.word.toLocaleLowerCase() === query
          ? 0
          : 1;

      const bExact =
        b.word.toLocaleLowerCase() === query
          ? 0
          : 1;

      if (aExact !== bExact) {
        return aExact - bExact;
      }

      const aStarts =
        a.word
          .toLocaleLowerCase()
          .startsWith(query)
          ? 0
          : 1;

      const bStarts =
        b.word
          .toLocaleLowerCase()
          .startsWith(query)
          ? 0
          : 1;

      if (aStarts !== bStarts) {
        return aStarts - bStarts;
      }
    }

    if (state.sort === "grade") {
      const gradeA =
        GRADE_ORDER[gradeOf(a)] ?? 4;

      const gradeB =
        GRADE_ORDER[gradeOf(b)] ?? 4;

      if (gradeA !== gradeB) {
        return gradeA - gradeB;
      }
    }

    return a.word.localeCompare(
      b.word,
      "it",
      {
        sensitivity: "base"
      }
    );
  });
}

// ==================================================
// Quiz
// ==================================================

const QUIZ = {
  scope: "all",
  questions: [],
  index: 0,
  score: 0,
  answered: false,
  selected: -1,
  finished: false,
  historySaved: false,
  wrong: []
};

const QUIZ_HISTORY_KEY = "itn_quiz_history";

const QUIZ_FUNCTION_WORDS = new Set([
  "mi", "ti", "si", "ci", "vi", "lo", "la", "li", "le", "gli", "ne",
  "il", "i", "un", "uno", "una", "del", "dello", "della", "dei",
  "degli", "delle", "al", "allo", "alla", "ai", "agli", "alle",
  "dal", "dallo", "dalla", "dai", "dagli", "dalle", "nel", "nello",
  "nella", "nei", "negli", "nelle", "sul", "sullo", "sulla", "sui",
  "sugli", "sulle", "col", "coi",
  "sono", "sei", "è", "siamo", "siete", "ero", "eri", "era",
  "eravamo", "eravate", "erano", "sarò", "sarai", "sarà", "saremo",
  "sarete", "saranno", "sia", "fossi", "fosse", "fossimo", "foste",
  "fossero", "stato", "stata", "stati", "state", "essendo",
  "ho", "hai", "ha", "abbiamo", "avete", "hanno", "avevo", "avevi",
  "aveva", "avevamo", "avevate", "avevano", "avrò", "avrai", "avrà",
  "avremo", "avrete", "avranno", "abbia", "avessi", "avesse",
  "avessimo", "aveste", "avessero", "avendo", "avuto"
]);

function quizShuffle(items) {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

const quizNorm = value =>
  String(value ?? "")
    .replace(/[​‌‍]/g, "")
    .replace(/[’‘]/g, "'")
    .trim()
    .toLocaleLowerCase()
    .replace(/\s+/g, " ");

function quizGloss(card, lang = state.lang) {
  const senses =
    card.meaning?.[lang] || card.meaning?.ja || [];
  const first = String(senses[0] || "").trim();
  return first.replace(/[。.]$/, "");
}

function quizGlossAll(card) {
  const senses =
    card.meaning?.[state.lang] || card.meaning?.ja || [];
  const cleaned = senses
    .map(sense => String(sense).trim().replace(/[。.]$/, ""))
    .filter(Boolean);
  return cleaned.length
    ? cleaned.join(" ／ ")
    : quizGloss(card);
}

const quizSynonymCache = new Map();
const quizTokenCache = new Map();

function quizSynonymWords(card) {
  if (!quizSynonymCache.has(card.id)) {
    quizSynonymCache.set(
      card.id,
      new Set(
        (Array.isArray(card.synonyms) ? card.synonyms : [])
          .map(item =>
            quizNorm(
              typeof item === "string" ? item : item?.word
            )
          )
          .filter(Boolean)
      )
    );
  }
  return quizSynonymCache.get(card.id);
}

function quizMeaningTokens(card) {
  if (quizTokenCache.has(card.id)) {
    return quizTokenCache.get(card.id);
  }

  const stop = new Set([
    "する", "している", "される", "こと", "もの", "ように",
    "ため", "から", "まで", "ある", "いる", "なる", "れる",
    "られる", "させる", "など", "的", "人", "物", "事",
    "して", "いる", "てい", "でい", "にし", "をし", "があ",
    "はあ", "こと", "もの", "ため", "よう", "ある", "なる",
    "れる", "られ", "させ", "れた", "した", "する", "から",
    "まで", "への", "との", "には", "では", "ても", "でも",
    "その", "この", "あの", "それ", "これ", "自分", "相手",
    "場合", "状態", "行為", "対象", "意味", "表現", "用法",
    "di", "a", "da", "in", "con", "su", "per", "tra", "fra",
    "il", "lo", "la", "i", "gli", "le", "un", "uno", "una",
    "che", "e", "o", "non", "si", "come", "anche", "più",
    "essere", "avere", "qualcosa", "qualcuno", "persona",
    "cosa", "modo", "parte", "altro", "altra", "altri", "altre",
    "questo", "questa", "quello", "quella", "proprio", "propria",
    "stesso", "stessa", "molto", "molta", "fare", "dire",
    "potere", "volere", "dovere", "riferito", "riferita",
    "indica", "esprime", "usato", "usata"
  ]);
  const tokens = new Set();
  const texts = [
    ...(card.meaning?.ja || []),
    ...(card.meaning?.it || [])
  ];

  for (const text of texts) {
    const parts = String(text)
      .toLocaleLowerCase()
      .split(/[^a-zà-öø-ÿ぀-ヿ一-鿿]+/i);

    for (const token of parts) {
      if (token.length < 2 || stop.has(token)) continue;
      tokens.add(token);

      // Japanese glosses are phrases; index kanji/kana bigrams so
      // near-synonyms sharing a content word are also excluded.
      if (/[぀-ヿ一-鿿]/.test(token)) {
        for (let i = 0; i + 2 <= token.length; i += 1) {
          const bigram = token.slice(i, i + 2);
          if (!stop.has(bigram)) tokens.add(bigram);
        }
      }
    }
  }

  quizTokenCache.set(card.id, tokens);
  return tokens;
}

function quizMeaningOverlap(a, b) {
  let shared = 0;
  for (const token of a) {
    if (b.has(token)) {
      shared += 1;
      if (shared >= 2) return shared;
    }
  }
  return shared;
}

// keyOf(other) returns an array of uniqueness keys (e.g. the gloss in
// each language); every key must be new so labels never repeat.
function quizDistractors(card, keyOf) {
  const synonyms = quizSynonymWords(card);
  const ownTokens = quizMeaningTokens(card);
  const ownKeys = keyOf(card).map(quizNorm);

  const usable = state.words.filter(other => {
    if (other === card) return false;
    if (quizNorm(other.word) === quizNorm(card.word)) return false;
    if (synonyms.has(quizNorm(other.word))) return false;
    if (quizSynonymWords(other).has(quizNorm(card.word))) {
      return false;
    }
    if (
      quizMeaningOverlap(ownTokens, quizMeaningTokens(other)) >= 2
    ) {
      return false;
    }
    const keys = keyOf(other);
    return keys.length && keys.every(key => key);
  });

  const pos = normalizePos(card);
  const tiers = [
    usable.filter(
      other =>
        other.level === card.level &&
        normalizePos(other) === pos
    ),
    usable.filter(other => normalizePos(other) === pos),
    usable.filter(other => other.level === card.level),
    usable
  ];

  const picked = [];
  const seen = new Set(ownKeys);

  for (const tier of tiers) {
    for (const other of quizShuffle(tier)) {
      const keys = keyOf(other).map(quizNorm);
      if (keys.some(key => seen.has(key))) continue;
      keys.forEach(key => seen.add(key));
      picked.push(other);
      if (picked.length === 3) return picked;
    }
  }

  return picked;
}

// Expand "accorto/a" -> ["accorto", "accorta"], "accorti/e" -> ...
function quizExpandSlash(token) {
  if (!token.includes("/")) return [token];
  const [left, right] = token.split("/");
  if (!left || !right) return [left || token];
  if (right.length >= left.length) return [left, right];
  return [left, left.slice(0, left.length - right.length) + right];
}

// Content tokens of a conjugated form string, dropping pronouns,
// articles and auxiliaries ("mi sono accorto/a" -> accorto, accorta).
function quizFormTokens(form) {
  const cleaned = String(form ?? "")
    .replace(/\([^)]*\)/g, " ")
    .trim();
  const tokens = [];

  for (const raw of cleaned.split(/\s+/)) {
    const token = raw.replace(/^[.,;:!?«»"“”]+|[.,;:!?«»"“”]+$/g, "");
    if (!token) continue;
    for (const variant of quizExpandSlash(token)) {
      if (!QUIZ_FUNCTION_WORDS.has(quizNorm(variant))) {
        tokens.push(variant);
      }
    }
  }

  return tokens;
}

// All surface forms of a card, each with the paradigm slot(s) it
// occupies, so a distractor can be put into the same slot.
function quizCardForms(card) {
  const byForm = new Map();
  const add = (form, slot) => {
    for (const value of quizExpandSlash(
      String(form ?? "").trim()
    )) {
      if (value.length < 2) continue;
      const key = quizNorm(value);
      if (!byForm.has(key)) {
        byForm.set(key, { form: value, slots: [] });
      }
      byForm.get(key).slots.push(slot);
    }
  };

  add(card.word, "base");
  const grammar = card.grammar || {};
  add(grammar.plural, "plural");
  add(grammar.feminine, "feminine");
  add(grammar.femininePlural, "femininePlural");
  add(grammar.pastParticiple, "pastParticiple");
  add(grammar.gerundPresent, "gerundPresent");
  (grammar.adjectiveForms || []).forEach((form, index) =>
    add(form, `adj:${index}`)
  );

  if (card.conjugations) {
    for (const [mood, tenses] of Object.entries(card.conjugations)) {
      for (const [tense, forms] of Object.entries(tenses || {})) {
        (forms || []).forEach((form, person) => {
          quizFormTokens(form).forEach((token, tokenIndex) =>
            add(token, `conj:${mood}|${tense}|${person}|${tokenIndex}`)
          );
        });
      }
    }
  }

  return [...byForm.values()];
}

function quizFormForSlot(card, slot, matched) {
  const grammar = card.grammar || {};
  const pick = value => {
    if (!value) return null;
    const variants = quizExpandSlash(String(value).trim());
    const ending = quizNorm(matched).slice(-1);
    return (
      variants.find(
        variant => quizNorm(variant).slice(-1) === ending
      ) || variants[0]
    );
  };

  if (slot === "base") return card.word;
  if (slot === "plural") return pick(grammar.plural);
  if (slot === "feminine") return pick(grammar.feminine);
  if (slot === "femininePlural") {
    return pick(grammar.femininePlural);
  }
  if (slot === "pastParticiple") {
    return pick(grammar.pastParticiple);
  }
  if (slot === "gerundPresent") {
    return pick(grammar.gerundPresent);
  }
  if (slot.startsWith("adj:")) {
    return pick(
      (grammar.adjectiveForms || [])[Number(slot.slice(4))]
    );
  }
  if (slot.startsWith("conj:")) {
    const [mood, tense, person, tokenIndex] =
      slot.slice(5).split("|");
    const forms = card.conjugations?.[mood]?.[tense];
    const form = forms?.[Number(person)];
    if (!form) return null;
    const tokens = quizFormTokens(form);
    if (!tokens.length) return null;
    // Prefer the variant whose ending matches the blank's ending
    // (e.g. accorta vs accorto); otherwise the token at the slot.
    const ending = quizNorm(matched).slice(-1);
    return (
      tokens.find(
        token => quizNorm(token).slice(-1) === ending
      ) ||
      tokens[Number(tokenIndex)] ||
      tokens[0]
    );
  }
  return null;
}

const quizCapitalizeLike = (label, matched) =>
  /^[A-ZÀ-ÖØ-Þ]/.test(matched)
    ? label.charAt(0).toLocaleUpperCase() + label.slice(1)
    : label;

// Put a distractor into the form the blank takes, using its own
// paradigm where possible, then regular gender/number endings.
function quizInflectChoice(other, cloze, card) {
  const matched = cloze.matched;

  if (quizNorm(matched) === quizNorm(card.word)) {
    return {
      label: quizCapitalizeLike(other.word, matched),
      adjusted: true
    };
  }

  for (const slot of cloze.slots) {
    if (slot === "base") continue;
    const form = quizFormForSlot(other, slot, matched);
    if (form) {
      return {
        label: quizCapitalizeLike(form, matched),
        adjusted: true
      };
    }
  }

  // Regular noun/adjective ending swap: -o/-a/-e -> -a/-i/-e etc.
  const base = quizNorm(card.word);
  const target = quizNorm(matched);
  if (
    !base.includes(" ") &&
    !target.includes(" ") &&
    base.length > 2 &&
    target.length > 2 &&
    base.slice(0, -1) === target.slice(0, -1) &&
    /[aoei]$/.test(base) &&
    /[aoei]$/.test(target) &&
    /[aoei]$/.test(quizNorm(other.word)) &&
    !other.word.includes(" ")
  ) {
    return {
      label: quizCapitalizeLike(
        other.word.slice(0, -1) + target.slice(-1),
        matched
      ),
      adjusted: true
    };
  }

  return {
    label: quizCapitalizeLike(other.word, matched),
    adjusted: false
  };
}

const quizEscapeRegExp = value =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function quizCloze(card) {
  const examples = (card.examples || []).filter(
    example => example?.it
  );
  if (!examples.length) return null;

  const candidates = quizCardForms(card)
    .filter(entry => entry.form.length >= 2)
    .sort((a, b) => b.form.length - a.form.length);

  for (const example of quizShuffle(examples)) {
    for (const entry of candidates) {
      const pattern = new RegExp(
        `(?<![A-Za-zÀ-ÖØ-öø-ÿ])${quizEscapeRegExp(entry.form).replace(
          /['’]/g,
          "['’]"
        )}(?![A-Za-zÀ-ÖØ-öø-ÿ])`,
        "i"
      );
      const match = example.it.match(pattern);
      if (match) {
        return {
          sentence: example.it.replace(pattern, "_____"),
          full: example.it,
          fullJa: example.ja || "",
          matched: match[0],
          slots: entry.slots
        };
      }
    }
  }

  return null;
}

function buildQuizQuestion(card, preferCloze) {
  if (preferCloze) {
    const cloze = quizCloze(card);
    if (cloze) {
      const distractors = quizDistractors(card, other =>
        other === card
          ? [cloze.matched]
          : [quizInflectChoice(other, cloze, card).label]
      );
      if (distractors.length === 3) {
        const choices = quizShuffle([
          {
            cardId: card.id,
            label: cloze.matched,
            correct: true,
            adjusted: true
          },
          ...distractors.map(other => ({
            cardId: other.id,
            ...quizInflectChoice(other, cloze, card),
            correct: false
          }))
        ]);
        return {
          type: "cloze",
          cardId: card.id,
          prompt: cloze.sentence,
          full: cloze.full,
          fullJa: cloze.fullJa,
          noteNeeded:
            quizNorm(cloze.matched) !== quizNorm(card.word),
          choices
        };
      }
    }
  }

  const distractors = quizDistractors(card, other => [
    quizGloss(other, "ja"),
    quizGloss(other, "it")
  ]);
  if (distractors.length < 3) return null;

  return {
    type: "meaning",
    cardId: card.id,
    prompt: card.word,
    full: "",
    fullJa: "",
    noteNeeded: false,
    choices: quizShuffle([
      { cardId: card.id, label: "", correct: true },
      ...distractors.map(other => ({
        cardId: other.id,
        label: "",
        correct: false
      }))
    ])
  };
}

function quizPool(scope) {
  if (scope === "weak") {
    return state.words.filter(card =>
      ["again", "hard"].includes(gradeOf(card))
    );
  }
  if (scope === "bookmarks") {
    return state.words.filter(card =>
      state.bookmarks.has(card.id)
    );
  }
  if (scope.startsWith("level:")) {
    const level = scope.slice(6);
    return state.words.filter(card => card.level === level);
  }
  return state.words;
}

function startQuiz(scope) {
  QUIZ.scope = scope;
  QUIZ.questions = [];
  QUIZ.index = 0;
  QUIZ.score = 0;
  QUIZ.answered = false;
  QUIZ.selected = -1;
  QUIZ.finished = false;
  QUIZ.historySaved = false;
  QUIZ.wrong = [];

  for (const card of quizShuffle(quizPool(scope))) {
    if (QUIZ.questions.length >= 10) break;
    const question = buildQuizQuestion(
      card,
      QUIZ.questions.length % 2 === 1
    );
    if (question) QUIZ.questions.push(question);
  }

  render();
}

function saveQuizHistory() {
  if (QUIZ.historySaved) return;
  QUIZ.historySaved = true;
  try {
    const parsed = JSON.parse(
      localStorage.getItem(QUIZ_HISTORY_KEY) || "[]"
    );
    const list = Array.isArray(parsed) ? parsed : [];
    list.push({
      date: new Date().toISOString(),
      score: QUIZ.score,
      total: QUIZ.questions.length,
      scope: QUIZ.scope
    });
    localStorage.setItem(
      QUIZ_HISTORY_KEY,
      JSON.stringify(list.slice(-50))
    );
  } catch {
    // History is optional; ignore storage failures.
  }
}

function lastQuizHistory() {
  try {
    const parsed = JSON.parse(
      localStorage.getItem(QUIZ_HISTORY_KEY) || "[]"
    );
    return Array.isArray(parsed) && parsed.length
      ? parsed[parsed.length - 1]
      : null;
  } catch {
    return null;
  }
}

function quizScopeButtons(text) {
  const button = (scope, label, count) => `
    <button
      class="quiz-btn"
      type="button"
      data-quiz-scope="${scope}"
      ${count < 4 ? "disabled" : ""}
    >
      ${escapeHtml(label)}（${count}）
    </button>
  `;

  return `
    <div class="quiz-scopes">
      ${button("all", text.quizAll, quizPool("all").length)}
      ${button("weak", text.quizWeak, quizPool("weak").length)}
      ${button(
        "bookmarks",
        text.quizBookmarks,
        quizPool("bookmarks").length
      )}
      ${LEVELS.map(level =>
        button(
          `level:${level}`,
          state.lang === "ja" ? `${level}から` : level,
          quizPool(`level:${level}`).length
        )
      ).join("")}
    </div>
  `;
}

function renderQuiz() {
  const text = I18N[state.lang];
  const cardById = id =>
    state.words.find(word => word.id === id);

  if (!QUIZ.questions.length || QUIZ.finished) {
    const last = lastQuizHistory();
    return `
      <section class="card quiz-card">
        ${
          QUIZ.finished
            ? `
              <h2 class="word">
                ${text.quizResult}: ${QUIZ.score} / ${QUIZ.questions.length}
              </h2>
              ${
                QUIZ.wrong.length
                  ? `
                    <h3 class="label">${text.quizMissed}</h3>
                    <ul class="quiz-missed">
                      ${QUIZ.wrong
                        .map(
                          card => `
                            <li>
                              <strong>${escapeHtml(card.word)}</strong>
                              — ${escapeHtml(quizGlossAll(card))}
                            </li>
                          `
                        )
                        .join("")}
                    </ul>
                  `
                  : `<p>${text.quizPerfect}</p>`
              }
            `
            : `
              <h2 class="word">${text.quizTitle}</h2>
              <p class="quiz-intro">${text.quizIntro}</p>
              ${
                last
                  ? `<p class="quiz-meta">${text.quizLast}: ${last.score} / ${last.total}</p>`
                  : ""
              }
            `
        }
        ${quizScopeButtons(text)}
      </section>
    `;
  }

  const question = QUIZ.questions[QUIZ.index];
  const card = cardById(question.cardId);
  const isLast = QUIZ.index === QUIZ.questions.length - 1;

  const choices = question.choices
    .map((choice, index) => {
      const label =
        question.type === "meaning"
          ? quizGloss(cardById(choice.cardId))
          : choice.label;
      const classes = ["quiz-btn", "quiz-choice"];
      if (QUIZ.answered && choice.correct) {
        classes.push("quiz-correct");
      } else if (QUIZ.answered && index === QUIZ.selected) {
        classes.push("quiz-wrong");
      }
      return `
        <button
          class="${classes.join(" ")}"
          type="button"
          data-quiz-choice="${index}"
          ${QUIZ.answered ? "disabled" : ""}
        >
          ${escapeHtml(label)}
        </button>
      `;
    })
    .join("");

  const feedback = QUIZ.answered
    ? `
      <div class="quiz-feedback">
        <p>
          ${
            question.choices[QUIZ.selected]?.correct
              ? text.quizCorrect
              : text.quizWrong
          }
          <strong>${escapeHtml(card.word)}</strong>
          — ${escapeHtml(quizGlossAll(card))}
        </p>
        ${
          question.full
            ? `
              <p class="example">${escapeHtml(question.full)}</p>
              ${
                state.lang === "ja" && question.fullJa
                  ? `<p class="translation">${escapeHtml(question.fullJa)}</p>`
                  : ""
              }
            `
            : ""
        }
        <div class="grade-box">
          <span>${text.rate}</span>
          <div class="grades">
            ${["again", "hard", "good", "known"]
              .map(
                grade => `
                  <button
                    class="grade ${gradeOf(card) === grade ? "active" : ""}"
                    data-grade="${grade}"
                    data-id="${escapeHtml(card.id)}"
                    type="button"
                  >
                    ${text[grade]}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
        <button
          class="quiz-btn quiz-next"
          type="button"
          data-quiz-next
        >
          ${isLast ? text.quizSeeResult : text.quizNext}
        </button>
      </div>
    `
    : "";

  return `
    <section class="card quiz-card">
      <p class="quiz-meta">
        ${QUIZ.index + 1} / ${QUIZ.questions.length}
        ・ ${text.quizScore} ${QUIZ.score}
      </p>
      <h3 class="label">
        ${
          question.type === "cloze"
            ? text.quizClozeQ
            : text.quizMeaningQ
        }
      </h3>
      ${
        question.type === "cloze" && question.noteNeeded
          ? `<p class="quiz-note">${text.quizClozeNote}</p>`
          : ""
      }
      <h2 class="word quiz-prompt">${escapeHtml(question.prompt)}</h2>
      <div class="quiz-choices">${choices}</div>
      ${feedback}
    </section>
  `;
}

function makeSection(label, body) {
  return `
    <section class="section">
      <h3 class="label">
        ${label}
      </h3>

      ${body}
    </section>
  `;
}

function makeChipList(items = []) {
  return `
    <div class="chip-list">
      ${items
        .map(item => {
          let value = "";

          if (typeof item === "string") {
            value = item;
          } else if (
            item &&
            typeof item === "object"
          ) {
            const italian = item.it || "";
            const japanese = item.ja || "";

            value =
              state.lang === "ja"
                ? [italian, japanese]
                    .filter(Boolean)
                    .join(" — ")
                : italian || japanese;
          }

          if (!value) {
            return "";
          }

          return `
            <span class="chip">
              ${escapeHtml(value)}
            </span>
          `;
        })
        .join("")}
    </div>
  `;
}

function makeConjugations(word, text) {
  if (!word.conjugations) {
    return "";
  }

  const moods = Object.entries(
    word.conjugations
  )
    .map(([mood, tenses]) => {
      const blocks = Object.entries(tenses)
        .map(([tense, forms]) => {
          const rows = forms
            .map((form, index) => {
              const heading =
                mood === "Forme indefinite"
                  ? FORMS[index]
                  : PEOPLE[index];

              return `
                <tr>
                  <th>
                    ${escapeHtml(heading)}
                  </th>

                  <td>
                    ${escapeHtml(form)}
                  </td>
                </tr>
              `;
            })
            .join("");

          return `
            <details class="tense">
              <summary>
                ${escapeHtml(tense)}
              </summary>

              <table class="conj-table">
                <tbody>
                  ${rows}
                </tbody>
              </table>
            </details>
          `;
        })
        .join("");

      return `
        <details class="mood">
          <summary>
            ${escapeHtml(mood)}
          </summary>

          ${blocks}
        </details>
      `;
    })
    .join("");

  return `
    <details class="conjugation">
      <summary>
        ${text.conjugation}
      </summary>

      ${moods}
    </details>
  `;
}

function makeCard(word) {
  const text = I18N[state.lang];

  const meanings =
    word.meaning[state.lang] ||
    word.meaning.ja;

  const nuance =
    word.nuance[state.lang] ||
    word.nuance.ja;

  const etymology =
    word.etymology[state.lang] ||
    word.etymology.ja;

  const usage = [
    ...(word.usage?.register || []),
    ...(word.usage?.medium || []),
    ...(word.usage?.situations || [])
  ];

  const minimal = `
    <div class="minimal">
      ${word.minimal
        .map(item => `
          <b>
            ${escapeHtml(item.word)}
          </b>

          <span>
            ${escapeHtml(
              item[state.lang] ||
              item.ja
            )}
          </span>
        `)
        .join("")}
    </div>
  `;

  const equivalents = Object.entries(
    word.equivalents || {}
  )
    .map(([language, list]) => `
      <span class="chip">
        <b>
          ${language.toUpperCase()}
        </b>

        · ${escapeHtml(list.join(", "))}
      </span>
    `)
    .join("");

  const examples = word.examples
    .map(example => `
      <div class="example-block">
        <p class="example">
          ${escapeHtml(example.it)}
        </p>

        ${
          state.lang === "ja"
            ? `
              <p class="translation">
                ${escapeHtml(example.ja)}
              </p>
            `
            : ""
        }
      </div>
    `)
    .join("");

  const verbSection =
    word.grammar.pos === "verb"
      ? `
        <div class="section">
          <div class="verb-summary">
            <span>
              ausiliare
              <b>
                ${escapeHtml(
                  word.grammar.auxiliary
                )}
              </b>
            </span>

            <span>
              participio
              <b>
                ${escapeHtml(
                  word.grammar.pastParticiple
                )}
              </b>
            </span>

            <span>
              gerundio
              <b>
                ${escapeHtml(
                  word.grammar.gerundPresent
                )}
              </b>
            </span>
          </div>

          ${makeConjugations(word, text)}
        </div>
      `
      : "";

  return `
    <article
      class="card"
      id="card-${escapeHtml(word.id)}"
    >
      <header class="card-head">
        <div>
          <div class="word-row">
            <h2 class="word">
              ${escapeHtml(word.word)}
            </h2>

            <span class="word-audio">
              <button
                class="speak-button"
                data-speak="${escapeHtml(word.word)}"
                aria-label="${escapeHtml(
                  text.speakLabel.replace(
                    "%s",
                    word.word
                  )
                )}"
                title="${escapeHtml(
                  text.speakLabel.replace(
                    "%s",
                    word.word
                  )
                )}"
                type="button"
              >
                <span aria-hidden="true">🔊</span>
              </button>

              <span
                class="speech-status"
                role="status"
                aria-live="polite"
              ></span>
            </span>

            <span class="ipa">
              ${escapeHtml(word.ipa)}
            </span>
          </div>

          <div class="grammar">
            ${escapeHtml(
              word.grammar.label[state.lang] ||
              word.grammar.label.ja
            )}

            ${
              word.grammar.plural
                ? `
                  · pl.
                  ${escapeHtml(
                    word.grammar.plural
                  )}
                `
                : ""
            }

            ${
              word.grammar.pattern
                ? `
                  ·
                  ${escapeHtml(
                    word.grammar.pattern
                  )}
                `
                : ""
            }
          </div>

          <div class="badges">
            <span class="badge level">
              ${escapeHtml(word.level)}
            </span>

            <span class="badge">
              ${escapeHtml(
                String(
                  word.frequency || ""
                ).replaceAll("_", " ")
              )}
            </span>

            ${usage
              .map(item => `
                <span class="badge usage">
                  ${escapeHtml(item)}
                </span>
              `)
              .join("")}
          </div>
        </div>

        <button
          class="bookmark ${
            state.bookmarks.has(word.id)
              ? "on"
              : ""
          }"
          data-bookmark="${escapeHtml(word.id)}"
          aria-label="ブックマーク"
          type="button"
        >
          ★
        </button>
      </header>

      <div class="card-body">
        ${makeSection(
          text.meaning,
          `
            <p class="meaning">
              ${escapeHtml(
                meanings.join("；")
              )}
            </p>

            <p class="it-note">
              ${escapeHtml(
                word.meaning.it.join(" ")
              )}
            </p>
          `
        )}

        ${makeSection(
          text.nuance,
          `
            <p>
              ${escapeHtml(nuance)}
            </p>
          `
        )}

        <div class="twocol">
          ${makeSection(
            text.etymology,
            `
              <p>
                ${escapeHtml(etymology)}
              </p>
            `
          )}

          ${makeSection(
            text.minimal,
            minimal
          )}
        </div>

        <div class="twocol">
          ${makeSection(
            text.synonyms,
            makeChipList(word.synonyms)
          )}

          ${makeSection(
            text.equiv,
            `
              <div class="chip-list">
                ${equivalents}
              </div>
            `
          )}
        </div>

        ${makeSection(
          text.collocations,
          makeChipList(word.collocations)
        )}

        ${makeSection(
          text.examples,
          examples
        )}

        ${verbSection}

        <div class="grade-box">
          <span>
            ${text.rate}
          </span>

          <div class="grades">
            ${[
              "again",
              "hard",
              "good",
              "known"
            ]
              .map(grade => `
                <button
                  class="grade"
                  data-grade="${grade}"
                  data-id="${escapeHtml(word.id)}"
                  type="button"
                >
                  ${text[grade]}
                </button>
              `)
              .join("")}
          </div>
        </div>
      </div>
    </article>
  `;
}

function makeWordIndex(words) {
  const text = I18N[state.lang];

  if (!words.length) {
    return $("#emptyTemplate").innerHTML;
  }

  const shown = words.slice(0, state.indexLimit);

  return `
    <div
      class="word-index"
      role="list"
    >
      ${shown
        .map(word => `
          <a
            class="word-link"
            href="#word=${encodeURIComponent(
              word.id
            )}"
            role="listitem"
          >
            <span class="index-word">
              ${escapeHtml(word.word)}
            </span>

            <span class="index-meta">
              ${
                gradeOf(word)
                  ? `
                    <span
                      class="grade-badge grade-${gradeOf(word)}"
                    >
                      ${escapeHtml(
                        text[gradeOf(word)]
                      )}
                    </span>
                  `
                  : ""
              }

              <span class="mini-badge">
                ${escapeHtml(word.level)}
              </span>
            </span>
          </a>
        `)
        .join("")}
    </div>

    ${
      words.length > shown.length
        ? `
          <div class="show-more-row">
            <button
              class="show-more"
              id="showMoreIndex"
              type="button"
            >
              ${text.showMore}
              (${shown.length} / ${words.length})
            </button>
          </div>
        `
        : ""
    }
  `;
}

function renderFilters() {
  const text = I18N[state.lang];

  $("#levelFilters").innerHTML = [
    "all",
    ...LEVELS
  ]
    .map(level => `
      <button
        class="filter-chip ${
          state.level === level
            ? "active"
            : ""
        }"
        data-level="${level}"
        type="button"
      >
        ${
          level === "all"
            ? text.allLevels
            : level
        }
      </button>
    `)
    .join("");

  $("#posFilters").innerHTML =
    POS_FILTERS
      .map(pos => `
        <button
          class="filter-chip ${
            state.pos === pos
              ? "active"
              : ""
          }"
          data-pos="${pos}"
          type="button"
        >
          ${
            pos === "all"
              ? text.allTypes
              : text.typeLabels[pos]
          }
        </button>
      `)
      .join("");

  $("#gradeFilters").innerHTML =
    GRADE_FILTERS
      .map(grade => `
        <button
          class="filter-chip ${
            state.grade === grade
              ? "active"
              : ""
          }"
          data-grade-filter="${grade}"
          type="button"
        >
          ${
            grade === "all"
              ? text.allGrades
              : text[grade]
          }
        </button>
      `)
      .join("");

  $("#sortFilters").innerHTML = [
    ["alpha", text.sortAlpha],
    ["grade", text.sortGrade]
  ]
    .map(([sort, label]) => `
      <button
        class="filter-chip ${
          state.sort === sort
            ? "active"
            : ""
        }"
        data-sort="${sort}"
        type="button"
      >
        ${label}
      </button>
    `)
    .join("");
}

function readWordRoute() {
  return location.hash.startsWith("#word=")
    ? decodeURIComponent(
        location.hash.slice(6)
      )
    : null;
}

function clearWordRoute() {
  state.currentWordId = null;

  if (
    location.hash.startsWith("#word=")
  ) {
    history.replaceState(
      null,
      "",
      location.pathname +
      location.search
    );
  }
}

function render() {
  stopItalianSpeech();

  const text = I18N[state.lang];

  const routedId = readWordRoute();

  if (routedId) {
    state.currentWordId = routedId;
  }

  $("#introText").textContent =
    text.intro;

  $("#searchInput").placeholder =
    text.search;

  $("#langBtn").textContent =
    state.lang.toUpperCase();

  $("#todayLabel").textContent =
    text.today;

  $("#dictionaryLabel").textContent =
    text.dictionary;

  $("#bookmarkLabel").textContent =
    text.bookmarks;

  $("#quizLabel").textContent =
    text.quiz;

  $("#quizCount").textContent = 10;

  $("#todayCount").textContent =
    Math.min(5, state.words.length);

  $("#dictionaryCount").textContent =
    state.words.length;

  $("#bookmarkCount").textContent =
    state.bookmarks.size;

  document
    .querySelectorAll(".tab")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.mode === state.mode
      );
    });

  const detailWord =
    state.currentWordId
      ? state.words.find(
          word =>
            word.id === state.currentWordId
        )
      : null;

  if (detailWord) {
    $("#filterPanel").hidden = true;
    $("#shuffleBtn").hidden = true;
    $("#status").textContent = "";

    $("#cards").innerHTML = `
      <button
        class="back-link"
        id="backToIndex"
        type="button"
      >
        ← ${text.back}
      </button>

      ${makeCard(detailWord)}
    `;

    return;
  }

  if (state.mode === "quiz") {
    $("#filterPanel").hidden = true;
    document.querySelector(".tools").hidden = true;
    $("#status").textContent = text.quizTitle;
    $("#cards").innerHTML = renderQuiz();
    return;
  }

  document.querySelector(".tools").hidden = false;

  const showIndex =
    state.mode !== "today" ||
    Boolean(state.query);

  $("#filterPanel").hidden =
    !showIndex;

  $("#shuffleBtn").hidden =
    state.mode !== "today" ||
    Boolean(state.query);

  if (showIndex) {
    renderFilters();

    const words = getIndexWords();

    $("#status").textContent =
      `${words.length} ${text.words}`;

    $("#cards").innerHTML =
      makeWordIndex(words);
  } else {
    const words = getTodayWords();

    $("#status").textContent =
      `${words.length} ${text.words}`;

    $("#cards").innerHTML =
      words.length
        ? words
            .map(makeCard)
            .join("")
        : $("#emptyTemplate").innerHTML;
  }
}

let activeItalianSpeech = null;

function stopItalianSpeech() {
  if (!activeItalianSpeech) {
    return;
  }

  activeItalianSpeech.finish();
  window.speechSynthesis?.cancel();
}

function speakItalian(spoken, status) {
  const synth = window.speechSynthesis;
  const Utterance =
    window.SpeechSynthesisUtterance;
  const text = I18N[state.lang];

  if (
    !synth ||
    typeof Utterance !== "function"
  ) {
    if (status) {
      status.textContent =
        text.speechUnsupported;
    }

    return;
  }

  stopItalianSpeech();

  const utterance =
    new Utterance(spoken);
  const voices = synth.getVoices();
  const voice = voices.find(
    item =>
      item.lang.toLowerCase() === "it-it"
  ) || voices.find(
    item => /^it(?:-|$)/i.test(item.lang)
  );

  utterance.lang = voice?.lang || "it-IT";
  utterance.rate = 0.9;

  if (voice) {
    utterance.voice = voice;
  }

  const request = {
    utterance,

    finish(message = "") {
      if (activeItalianSpeech !== request) {
        return;
      }

      clearTimeout(startTimer);

      if (status) {
        status.textContent = message;
      }

      activeItalianSpeech = null;
    }
  };

  const startTimer = setTimeout(() => {
    request.finish(text.speechFailed);
    synth.cancel();
  }, 5000);

  activeItalianSpeech = request;

  if (status) {
    status.textContent =
      text.speechPreparing;
  }

  utterance.onstart = () => {
    if (activeItalianSpeech !== request) {
      return;
    }

    clearTimeout(startTimer);

    if (status) {
      status.textContent = "";
    }
  };

  utterance.onend = () =>
    request.finish();

  utterance.onerror = ({ error }) => {
    request.finish(
      error === "language-unavailable" ||
      error === "voice-unavailable"
        ? text.speechVoiceUnavailable
        : text.speechFailed
    );
  };

  try {
    synth.speak(utterance);
  } catch {
    request.finish(text.speechFailed);
  }
}

document.addEventListener(
  "click",
  event => {
    const speakButton =
      event.target.closest("[data-speak]");

    if (speakButton) {
      const status = speakButton
        .closest(".word-audio")
        ?.querySelector(".speech-status");

      speakItalian(
        speakButton.dataset.speak,
        status
      );

      return;
    }

    const bookmarkButton =
      event.target.closest(
        "[data-bookmark]"
      );

    if (bookmarkButton) {
      const id =
        bookmarkButton.dataset.bookmark;

      if (state.bookmarks.has(id)) {
        state.bookmarks.delete(id);
      } else {
        state.bookmarks.add(id);
      }

      save();
      render();
      return;
    }

    const gradeButton =
      event.target.closest(
        "[data-grade]"
      );

    if (gradeButton) {
      const intervals = {
        again: 0,
        hard: 1,
        good: 4,
        known: 14
      };

      const days =
        intervals[
          gradeButton.dataset.grade
        ];

      state.progress[
        gradeButton.dataset.id
      ] = {
        grade:
          gradeButton.dataset.grade,

        due:
          Date.now() +
          days * 86400000
      };

      save();
      render();
      return;
    }

    const quizScopeButton =
      event.target.closest("[data-quiz-scope]");

    if (quizScopeButton) {
      startQuiz(quizScopeButton.dataset.quizScope);
      return;
    }

    const quizChoiceButton =
      event.target.closest("[data-quiz-choice]");

    if (quizChoiceButton) {
      if (!QUIZ.answered) {
        const question =
          QUIZ.questions[QUIZ.index];
        QUIZ.selected = Number(
          quizChoiceButton.dataset.quizChoice
        );
        QUIZ.answered = true;

        if (question.choices[QUIZ.selected]?.correct) {
          QUIZ.score += 1;
        } else {
          const card = state.words.find(
            word => word.id === question.cardId
          );
          if (card) QUIZ.wrong.push(card);
        }

        render();
      }
      return;
    }

    if (event.target.closest("[data-quiz-next]")) {
      if (QUIZ.index >= QUIZ.questions.length - 1) {
        QUIZ.finished = true;
        saveQuizHistory();
      } else {
        QUIZ.index += 1;
        QUIZ.answered = false;
        QUIZ.selected = -1;
      }
      render();
      return;
    }

    if (
      event.target.closest("#showMoreIndex")
    ) {
      state.indexLimit += INDEX_PAGE_SIZE;
      render();
      return;
    }

    const tabButton =
      event.target.closest(".tab");

    if (tabButton) {
      clearWordRoute();

      state.mode =
        tabButton.dataset.mode;

      state.query = "";
      state.indexLimit = INDEX_PAGE_SIZE;

      $("#searchInput").value = "";

      render();
      return;
    }

    const levelButton =
      event.target.closest(
        "[data-level]"
      );

    if (levelButton) {
      state.level =
        levelButton.dataset.level;
      state.indexLimit = INDEX_PAGE_SIZE;

      render();
      return;
    }

    const posButton =
      event.target.closest(
        "[data-pos]"
      );

    if (posButton) {
      state.pos =
        posButton.dataset.pos;
      state.indexLimit = INDEX_PAGE_SIZE;

      render();
      return;
    }

    const gradeFilterButton =
      event.target.closest(
        "[data-grade-filter]"
      );

    if (gradeFilterButton) {
      state.grade =
        gradeFilterButton.dataset
          .gradeFilter;
      state.indexLimit = INDEX_PAGE_SIZE;

      render();
      return;
    }

    const sortButton =
      event.target.closest(
        "[data-sort]"
      );

    if (sortButton) {
      state.sort =
        sortButton.dataset.sort;
      state.indexLimit = INDEX_PAGE_SIZE;

      render();
      return;
    }

    if (
      event.target.closest(
        "#backToIndex"
      )
    ) {
      clearWordRoute();
      render();
    }
  }
);

$("#langBtn").addEventListener(
  "click",
  () => {
    state.lang =
      state.lang === "ja"
        ? "it"
        : "ja";

    save();
    render();
  }
);

$("#themeBtn").addEventListener(
  "click",
  () => {
    document.documentElement
      .classList.toggle("dark");
  }
);

$("#shuffleBtn").addEventListener(
  "click",
  () => {
    state.todayOverride =
      seededShuffle(
        state.words,
        Date.now() >>> 0
      )
        .slice(0, 5)
        .map(word => word.id);

    render();
  }
);

$("#searchInput").addEventListener(
  "input",
  event => {
    clearWordRoute();

    state.query =
      event.target.value.trim();
    state.indexLimit = INDEX_PAGE_SIZE;

    render();
  }
);

window.addEventListener(
  "hashchange",
  () => {
    state.currentWordId =
      readWordRoute();

    render();
  }
);

Promise.all(
  [
    "./data/words.json",
    "./data/words2.json",
    "./data/words3.json",
    "./data/words4.json",
    "./data/words5.json",
    "./data/words6.json",
    "./data/words7.json",
    "./data/words8.json",
    "./data/words9.json",
    "./data/words10.json",
    "./data/words11.json",
    "./data/words12.json"
  ].map(path =>
    fetch(
      `${path}?v=4`,
      {
        cache: "no-store"
      }
    ).then(response => {
      if (!response.ok) {
        throw new Error(
          `データを読み込めません: ${path}`
        );
      }

      return response.json();
    })
  )
)
  .then(groups => groups.flat())
  .then(validateWords)
  .then(words => {
    state.words = words;
    render();
  })
  .catch(error => {
    console.error(error);

    $("#status").textContent =
      `データ読み込みエラー: ${error.message}`;
  });

if (
  "serviceWorker" in navigator &&
  location.protocol !== "file:"
) {
  navigator.serviceWorker.register(
    "./sw.js"
  );
}
