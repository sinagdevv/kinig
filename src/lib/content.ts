// Curated patient-facing wording. Every string here is fixed text, never generated.
// Filipino wording is a first draft and needs native-speaker and clinical review (docs/SAFETY.md).

export type Lang = "en" | "fil";
export type T = Record<Lang, string>;

export type Phrase = {
  id: string;
  text: T;
  /** Button label when the full sentence is too long for a small button. */
  short?: T;
  /** Statements staff may need to see right away. Shown with a reminder to use the nurse call. */
  urgent?: boolean;
};

export type Category = {
  id: string;
  label: T;
  phrases: Phrase[];
};

export const QUICK: Phrase[] = [
  { id: "yes", text: { en: "Yes.", fil: "Oo." } },
  { id: "no", text: { en: "No.", fil: "Hindi." } },
  { id: "unsure", text: { en: "I am not sure.", fil: "Hindi ako sigurado." }, short: { en: "Not sure", fil: "Hindi sigurado" } },
  { id: "wait", text: { en: "Please wait. I am not finished.", fil: "Sandali lang. Hindi pa ako tapos." }, short: { en: "Wait", fil: "Sandali" } },
];

export const CATEGORIES: Category[] = [
  {
    id: "pain",
    label: { en: "Pain or discomfort", fil: "Sakit o hindi komportable" },
    phrases: [
      { id: "pain.hurt", text: { en: "I am in pain.", fil: "May masakit sa akin." } },
      { id: "pain.uncomfortable", text: { en: "I feel uncomfortable.", fil: "Hindi ako komportable." } },
      { id: "pain.worse", text: { en: "The pain is getting worse.", fil: "Lumalala ang sakit." } },
      { id: "pain.better", text: { en: "The pain is better.", fil: "Gumaan na ang sakit." } },
      { id: "pain.breathe", text: { en: "It is hard to breathe.", fil: "Nahihirapan akong huminga." }, urgent: true },
    ],
  },
  {
    id: "thirst",
    label: { en: "Thirst", fil: "Uhaw" },
    phrases: [
      { id: "thirst.thirsty", text: { en: "I am thirsty.", fil: "Nauuhaw ako." } },
      { id: "thirst.dry", text: { en: "My mouth is dry.", fil: "Tuyo ang bibig ko." } },
      { id: "thirst.allowed", text: { en: "Am I allowed to drink?", fil: "Puwede na ba akong uminom?" } },
      { id: "thirst.hungry", text: { en: "I am hungry.", fil: "Nagugutom ako." } },
    ],
  },
  {
    id: "position",
    label: { en: "Position", fil: "Posisyon" },
    phrases: [
      { id: "position.change", text: { en: "Please help me change position.", fil: "Pakitulungan akong magpalit ng posisyon." } },
      { id: "position.sit", text: { en: "I want to sit up.", fil: "Gusto kong umupo." } },
      { id: "position.raise", text: { en: "Please raise the head of the bed.", fil: "Pakitaas ang ulunan ng kama." } },
      { id: "position.lower", text: { en: "Please lower the head of the bed.", fil: "Pakibaba ang ulunan ng kama." } },
      { id: "position.pillow", text: { en: "Please fix my pillow.", fil: "Pakiayos ang unan ko." } },
    ],
  },
  {
    id: "care",
    label: { en: "Personal care", fil: "Personal na pangangalaga" },
    phrases: [
      { id: "care.toilet", text: { en: "I need to use the toilet.", fil: "Kailangan kong magbanyo." } },
      { id: "care.mouth", text: { en: "Please clean my mouth.", fil: "Pakilinis ang bibig ko." } },
      { id: "care.phlegm", text: { en: "There is phlegm in my throat.", fil: "May plema sa lalamunan ko." } },
      { id: "care.cold", text: { en: "I feel cold.", fil: "Nilalamig ako." } },
      { id: "care.hot", text: { en: "I feel hot.", fil: "Naiinitan ako." } },
      { id: "care.glasses", text: { en: "I need my glasses.", fil: "Kailangan ko ang salamin ko." } },
    ],
  },
  {
    id: "rest",
    label: { en: "Rest", fil: "Pahinga" },
    phrases: [
      { id: "rest.rest", text: { en: "I want to rest.", fil: "Gusto kong magpahinga." } },
      { id: "rest.tired", text: { en: "I am tired.", fil: "Pagod na ako." } },
      { id: "rest.cantsleep", text: { en: "I cannot sleep.", fil: "Hindi ako makatulog." } },
      { id: "rest.light", text: { en: "Please turn off the light.", fil: "Pakipatay ang ilaw." } },
      { id: "rest.quiet", text: { en: "It is too noisy.", fil: "Masyadong maingay." } },
    ],
  },
  {
    id: "feelings",
    label: { en: "Feelings", fil: "Damdamin" },
    phrases: [
      { id: "feel.scared", text: { en: "I feel scared.", fil: "Natatakot ako." } },
      { id: "feel.anxious", text: { en: "I feel anxious.", fil: "Nababalisa ako." } },
      { id: "feel.sad", text: { en: "I feel sad.", fil: "Nalulungkot ako." } },
      { id: "feel.family", text: { en: "I want to speak with my family.", fil: "Gusto kong makausap ang pamilya ko." } },
      { id: "feel.stay", text: { en: "Please stay with me.", fil: "Samahan mo muna ako." } },
      { id: "feel.okay", text: { en: "I am okay.", fil: "Ayos lang ako." } },
    ],
  },
  {
    id: "questions",
    label: { en: "Questions", fil: "Mga tanong" },
    phrases: [
      { id: "q.ask", text: { en: "I have a question.", fil: "May tanong ako." } },
      { id: "q.explain", text: { en: "Please explain again.", fil: "Pakipaliwanag ulit." } },
      { id: "q.happening", text: { en: "What is happening?", fil: "Ano ang nangyayari?" } },
      { id: "q.where", text: { en: "Where am I?", fil: "Nasaan ako?" } },
      { id: "q.tube", text: { en: "When will the tube come out?", fil: "Kailan tatanggalin ang tubo?" } },
      { id: "q.family", text: { en: "Where is my family?", fil: "Nasaan ang pamilya ko?" } },
      { id: "q.doctor", text: { en: "Can I talk to the doctor?", fil: "Puwede ko bang makausap ang doktor?" } },
      { id: "q.time", text: { en: "What time is it?", fil: "Anong oras na?" } },
    ],
  },
  {
    id: "help",
    label: { en: "Assistance", fil: "Tulong" },
    phrases: [
      { id: "help.need", text: { en: "I need assistance.", fil: "Kailangan ko ng tulong." } },
      { id: "help.nurse", text: { en: "Please call the nurse.", fil: "Pakitawag ang nars." } },
      { id: "help.breathe", text: { en: "It is hard to breathe.", fil: "Nahihirapan akong huminga." }, urgent: true },
      { id: "help.wait", text: { en: "Please wait. I am not finished.", fil: "Sandali lang. Hindi pa ako tapos." } },
      { id: "help.slow", text: { en: "Please speak slowly.", fil: "Pakibagalan ang pagsasalita." } },
    ],
  },
];

/** Smaller set for simplified mode: fewest choices that still cover the core needs. */
export const SIMPLE_IDS = ["yes", "no", "wait", "pain.hurt", "thirst.thirsty", "help.need"];

// ---------- Body regions ----------
// `side` is always the PATIENT's anatomical side.

export type Side = "left" | "right" | null;
export type Region = {
  id: string;
  side: Side;
  /** label shown in lists and summaries */
  label: T;
  /** phrase used after a sensation: "pain in my left hand" / "pananakit sa kaliwang kamay" */
  in: T;
  views: ("front" | "back")[];
};

function sided(base: string, en: string, fil: string, views: Region["views"]): Region[] {
  return (["left", "right"] as const).map((side) => {
    const enSide = side === "left" ? "left" : "right";
    const filSide = side === "left" ? "kaliwang" : "kanang";
    return {
      id: `${side}-${base}`,
      side,
      label: { en: `${cap(enSide)} ${en}`, fil: `${cap(filSide)} ${fil}` },
      in: { en: `in my ${enSide} ${en}`, fil: `sa ${filSide} ${fil}` },
      views,
    };
  });
}

function center(id: string, en: string, fil: string, enIn: string, filIn: string, views: Region["views"]): Region {
  return { id, side: null, label: { en: cap(en), fil: cap(fil) }, in: { en: enIn, fil: filIn }, views };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const REGIONS: Region[] = [
  center("head", "head", "ulo", "in my head", "sa ulo", ["front"]),
  center("neck", "neck and throat", "leeg at lalamunan", "in my neck and throat", "sa leeg at lalamunan", ["front"]),
  center("chest", "chest", "dibdib", "in my chest", "sa dibdib", ["front"]),
  center("abdomen", "stomach area", "tiyan", "in my stomach area", "sa tiyan", ["front"]),
  center("pelvis", "lower belly and groin", "puson at singit", "in my lower belly and groin", "sa puson at singit", ["front"]),
  center("back-head", "back of the head", "likod ng ulo", "at the back of my head", "sa likod ng ulo", ["back"]),
  center("back-neck", "back of the neck", "batok", "at the back of my neck", "sa batok", ["back"]),
  center("upper-back", "upper back", "itaas na likod", "in my upper back", "sa itaas na likod", ["back"]),
  center("lower-back", "lower back", "ibabang likod", "in my lower back", "sa ibabang likod", ["back"]),
  center("buttocks", "buttocks and tailbone", "puwitan", "in my buttocks and tailbone", "sa puwitan", ["back"]),
  ...sided("shoulder", "shoulder", "balikat", ["front", "back"]),
  ...sided("upper-arm", "upper arm", "braso", ["front", "back"]),
  ...sided("elbow", "elbow", "siko", ["front", "back"]),
  ...sided("forearm", "forearm", "bisig", ["front", "back"]),
  ...sided("hand", "hand", "kamay", ["front", "back"]),
  ...sided("thigh", "thigh", "hita", ["front"]),
  ...sided("knee", "knee", "tuhod", ["front", "back"]),
  ...sided("shin", "shin", "lulod", ["front"]),
  ...sided("foot", "foot", "paa", ["front"]),
  ...(["left", "right"] as const).map((side): Region => {
    const fil = side === "left" ? "kaliwang" : "kanang";
    return {
      id: `${side}-back-thigh`,
      side,
      label: { en: `Back of ${side} thigh`, fil: `Likod ng ${fil} hita` },
      in: { en: `at the back of my ${side} thigh`, fil: `sa likod ng ${fil} hita` },
      views: ["back"],
    };
  }),
  ...sided("calf", "calf", "binti", ["back"]),
  ...sided("heel", "heel", "sakong", ["back"]),
];

export const regionById = (id: string) => REGIONS.find((r) => r.id === id);

// ---------- Sensations (shared by body view and sentence builder) ----------

export type Sensation = {
  id: string;
  label: T;
  /** caregiver-facing noun: "pain" / "pananakit" */
  noun: T;
  /** patient sentence; {p} is the place list ("in my left shoulder" / "kaliwang balikat") */
  say: T;
  /** patient sentence when no place is chosen */
  alone: T;
};

export const SENSATIONS: Sensation[] = [
  { id: "pain", label: { en: "Pain", fil: "Sakit" }, noun: { en: "pain", fil: "pananakit" },
    say: { en: "I feel pain {p}.", fil: "Masakit ang {p} ko." }, alone: { en: "I feel pain.", fil: "May masakit sa akin." } },
  { id: "discomfort", label: { en: "Discomfort", fil: "Hindi komportable" }, noun: { en: "discomfort", fil: "hindi magandang pakiramdam" },
    say: { en: "I feel discomfort {p}.", fil: "Hindi komportable ang {p} ko." }, alone: { en: "I feel discomfort.", fil: "Hindi ako komportable." } },
  { id: "itch", label: { en: "Itching", fil: "Pangangati" }, noun: { en: "itching", fil: "pangangati" },
    say: { en: "I feel itching {p}.", fil: "Makati ang {p} ko." }, alone: { en: "I feel itching.", fil: "Nangangati ako." } },
  { id: "numb", label: { en: "Numbness", fil: "Pamamanhid" }, noun: { en: "numbness", fil: "pamamanhid" },
    say: { en: "I feel numbness {p}.", fil: "Manhid ang {p} ko." }, alone: { en: "I feel numbness.", fil: "May namamanhid sa akin." } },
  { id: "burn", label: { en: "Burning", fil: "Hapdi" }, noun: { en: "burning", fil: "hapdi" },
    say: { en: "I feel burning {p}.", fil: "Mahapdi ang {p} ko." }, alone: { en: "I feel burning.", fil: "May mahapdi sa akin." } },
  { id: "tight", label: { en: "Tightness", fil: "Paninikip" }, noun: { en: "tightness", fil: "paninikip" },
    say: { en: "I feel tightness {p}.", fil: "Naninikip ang {p} ko." }, alone: { en: "I feel tightness.", fil: "May naninikip sa akin." } },
  { id: "other", label: { en: "Something else", fil: "Iba pa" }, noun: { en: "a sensation not on the list", fil: "pakiramdam na wala sa listahan" },
    say: { en: "I feel something different {p}.", fil: "Iba ang pakiramdam sa {p} ko." }, alone: { en: "I feel something different.", fil: "Iba ang pakiramdam ko." } },
  { id: "unsure", label: { en: "Not sure", fil: "Hindi sigurado" }, noun: { en: "a sensation they are not sure how to describe", fil: "pakiramdam na hindi niya matukoy" },
    say: { en: "I feel something {p}, but I am not sure what.", fil: "May nararamdaman ako sa {p} ko, pero hindi ako sigurado kung ano." },
    alone: { en: "I feel something, but I am not sure what.", fil: "May nararamdaman ako, pero hindi ako sigurado kung ano." } },
];

/** The sentence builder offers the concrete sensations only. */
export const BUILDER_SENSATIONS = SENSATIONS.filter((s) => s.id !== "other" && s.id !== "unsure");

// ---------- Sentence builder vocabulary ----------

export type Starter = "feel" | "need" | "want" | "ask" | "answer";

export const STARTERS: { id: Starter; label: T }[] = [
  { id: "feel", label: { en: "I feel", fil: "Nararamdaman ko" } },
  { id: "need", label: { en: "I need", fil: "Kailangan ko" } },
  { id: "want", label: { en: "I want", fil: "Gusto ko" } },
  { id: "ask", label: { en: "I want to ask", fil: "Gusto kong itanong" } },
  { id: "answer", label: { en: "My answer", fil: "Ang sagot ko" } },
];

/** A complete item: picking it finishes the sentence with exactly this text. */
export type Item = { id: string; label: T; text: T; urgent?: boolean };

export const FEEL_STATES: Item[] = [
  { id: "cold", label: { en: "Cold", fil: "Nilalamig" }, text: { en: "I feel cold.", fil: "Nilalamig ako." } },
  { id: "hot", label: { en: "Hot", fil: "Naiinitan" }, text: { en: "I feel hot.", fil: "Naiinitan ako." } },
  { id: "nausea", label: { en: "Nauseous", fil: "Nasusuka" }, text: { en: "I feel nauseous.", fil: "Nasusuka ako." } },
  { id: "dizzy", label: { en: "Dizzy", fil: "Nahihilo" }, text: { en: "I feel dizzy.", fil: "Nahihilo ako." } },
  { id: "breath", label: { en: "Short of breath", fil: "Kinakapos ng hininga" }, text: { en: "I feel short of breath.", fil: "Kinakapos ako ng hininga." }, urgent: true },
  { id: "weak", label: { en: "Weak", fil: "Nanghihina" }, text: { en: "I feel weak.", fil: "Nanghihina ako." } },
  { id: "tired", label: { en: "Tired", fil: "Pagod" }, text: { en: "I feel tired.", fil: "Pagod ako." } },
];

export const FEEL_EMOTIONS: Item[] = [
  { id: "scared", label: { en: "Scared", fil: "Natatakot" }, text: { en: "I feel scared.", fil: "Natatakot ako." } },
  { id: "anxious", label: { en: "Anxious", fil: "Nababalisa" }, text: { en: "I feel anxious.", fil: "Nababalisa ako." } },
  { id: "sad", label: { en: "Sad", fil: "Malungkot" }, text: { en: "I feel sad.", fil: "Nalulungkot ako." } },
  { id: "lonely", label: { en: "Lonely", fil: "Nag-iisa" }, text: { en: "I feel lonely.", fil: "Pakiramdam ko ay nag-iisa ako." } },
  { id: "confused", label: { en: "Confused", fil: "Nalilito" }, text: { en: "I feel confused.", fil: "Nalilito ako." } },
  { id: "frustrated", label: { en: "Frustrated", fil: "Naiinis" }, text: { en: "I feel frustrated.", fil: "Naiinis ako." } },
  { id: "calm", label: { en: "Calm", fil: "Panatag" }, text: { en: "I feel calm.", fil: "Panatag ako." } },
  { id: "okay", label: { en: "Okay", fil: "Ayos lang" }, text: { en: "I feel okay.", fil: "Ayos lang ako." } },
];

export const NEEDS: Item[] = [
  { id: "help", label: { en: "Help", fil: "Tulong" }, text: { en: "I need help.", fil: "Kailangan ko ng tulong." } },
  { id: "position", label: { en: "To change position", fil: "Magpalit ng posisyon" }, text: { en: "I need to change position.", fil: "Kailangan kong magpalit ng posisyon." } },
  { id: "toilet", label: { en: "The toilet", fil: "Magbanyo" }, text: { en: "I need to use the toilet.", fil: "Kailangan kong magbanyo." } },
  { id: "mouth", label: { en: "My mouth cleaned", fil: "Malinisan ang bibig" }, text: { en: "I need my mouth cleaned.", fil: "Kailangan kong malinisan ang bibig ko." } },
  { id: "blanket", label: { en: "A blanket", fil: "Kumot" }, text: { en: "I need a blanket.", fil: "Kailangan ko ng kumot." } },
  { id: "glasses", label: { en: "My glasses", fil: "Salamin ko" }, text: { en: "I need my glasses.", fil: "Kailangan ko ang salamin ko." } },
  { id: "nurse", label: { en: "The nurse", fil: "Ang nars" }, text: { en: "I need the nurse.", fil: "Kailangan ko ang nars." } },
];

export const WANTS: Item[] = [
  { id: "sit", label: { en: "To sit up", fil: "Umupo" }, text: { en: "I want to sit up.", fil: "Gusto kong umupo." } },
  { id: "lie", label: { en: "To lie down", fil: "Humiga" }, text: { en: "I want to lie down.", fil: "Gusto kong humiga." } },
  { id: "sleep", label: { en: "To sleep", fil: "Matulog" }, text: { en: "I want to sleep.", fil: "Gusto kong matulog." } },
  { id: "drink", label: { en: "Something to drink", fil: "Uminom" }, text: { en: "I want something to drink.", fil: "Gusto kong uminom." } },
  { id: "family", label: { en: "To see my family", fil: "Makita ang pamilya" }, text: { en: "I want to see my family.", fil: "Gusto kong makita ang pamilya ko." } },
  { id: "doctor", label: { en: "To talk to the doctor", fil: "Makausap ang doktor" }, text: { en: "I want to talk to the doctor.", fil: "Gusto kong makausap ang doktor." } },
  { id: "pray", label: { en: "To pray", fil: "Magdasal" }, text: { en: "I want to pray.", fil: "Gusto kong magdasal." } },
  { id: "alone", label: { en: "Some privacy", fil: "Mapag-isa" }, text: { en: "I want some privacy.", fil: "Gusto kong mapag-isa muna." } },
  { id: "dark", label: { en: "The light off", fil: "Patayin ang ilaw" }, text: { en: "I want the light off.", fil: "Gusto kong patayin ang ilaw." } },
];

export const ASKS: Item[] = CATEGORIES.find((c) => c.id === "questions")!.phrases.map((p) => ({
  id: p.id,
  label: p.text,
  text: p.text,
}));

export const ANSWERS: Item[] = QUICK.slice(0, 3).map((p) => ({ id: p.id, label: p.text, text: p.text }));

// ---------- Conversation mode ----------

export const CAREGIVER_QUESTIONS: { id: string; text: T }[] = [
  { id: "comfortable", text: { en: "Are you comfortable?", fil: "Komportable ka ba?" } },
  { id: "pain", text: { en: "Are you in pain?", fil: "May masakit ba sa iyo?" } },
  { id: "assist", text: { en: "Would you like assistance?", fil: "Gusto mo ba ng tulong?" } },
  { id: "understand", text: { en: "Did you understand?", fil: "Naintindihan mo ba?" } },
  { id: "explain", text: { en: "Would you like me to explain again?", fil: "Gusto mo bang ipaliwanag ko ulit?" } },
  { id: "position", text: { en: "Do you want to change position?", fil: "Gusto mo bang magpalit ng posisyon?" } },
  { id: "family", text: { en: "Do you want us to call your family?", fil: "Gusto mo bang tawagan namin ang pamilya mo?" } },
  { id: "rest", text: { en: "Do you want to rest now?", fil: "Gusto mo na bang magpahinga?" } },
];

export type ReplyId = "yes" | "no" | "unsure" | "wait" | "repeat" | "other";
export const REPLIES: { id: ReplyId; label: T }[] = [
  { id: "yes", label: { en: "Yes", fil: "Oo" } },
  { id: "no", label: { en: "No", fil: "Hindi" } },
  { id: "unsure", label: { en: "Not sure", fil: "Hindi sigurado" } },
  { id: "wait", label: { en: "Wait", fil: "Sandali" } },
  { id: "repeat", label: { en: "Please repeat", fil: "Pakiulit" } },
  { id: "other", label: { en: "Let me clarify", fil: "Lilinawin ko" } },
];

// ---------- Communication passport ----------

export const PASSPORT_METHODS: { id: string; label: T }[] = [
  { id: "touch", label: { en: "Pointing or tapping", fil: "Pagturo o pag-tap" } },
  { id: "yesno", label: { en: "Yes/no questions", fil: "Mga tanong na oo/hindi" } },
  { id: "nod", label: { en: "Nodding or shaking my head", fil: "Pagtango o pag-iling" } },
  { id: "blink", label: { en: "Blinking", fil: "Pagkurap" } },
  { id: "writing", label: { en: "Writing or typing", fil: "Pagsulat o pag-type" } },
  { id: "letters", label: { en: "Pointing to letters", fil: "Pagturo sa mga titik" } },
  { id: "switch", label: { en: "One switch or key", fil: "Isang switch o pindutan" } },
];
