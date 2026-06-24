export type ScrapbookPage = {
  id: number;
  chapter: string;
  bengali: string[];
  quote: string;
  illustration: string; // emoji-like sketch placeholder
  caption: string;
  decorations: ("washi" | "flower" | "doodle" | "stain" | "wash" | "tape")[];
  accent: string; // hex tint for page wash
  photo?: boolean; // reserve photo placeholder
};

export const COVER_TITLE = "রাগ কোরো না প্লিজ...";
export const COVER_SUBTITLE = "একটা ছোট্ট স্ক্র্যাপবুক — শুধু তোমার জন্য";

export const PAGES: ScrapbookPage[] = [
  {
    id: 1,
    chapter: "প্রথম পাতা",
    bengali: [
      "জানি তুমি এখন আমার সাথে কথা বলতে চাও না।",
      "তবু এই কয়েকটা পাতা একটু পড়বে?",
      "আমি বইয়ের ভেতরে লুকিয়ে আছি — তোমার রাগের ঠিক উল্টো পাশে।",
    ],
    quote: "রাত ২টা ৪৭ — তোমার নাম লিখে কেটে দিলাম, আবার লিখলাম।",
    illustration: "✒️",
    caption: "প্রথম শব্দটা সবচেয়ে কঠিন ছিল।",
    decorations: ["washi", "stain", "doodle"],
    accent: "#f4d9d0",
  },
  {
    id: 2,
    chapter: "ভুল",
    bengali: [
      "সেদিন রাতে আমি যা বলেছিলাম —",
      "ওটা আমি বলতে চাইনি।",
      "ক্লান্তি আমার মুখ দিয়ে কথা বলেছিল, আমি না।",
    ],
    quote: "শব্দ ফিরিয়ে নেওয়া যায় না, জানি। কিন্তু দুঃখটা ফিরিয়ে দিতে পারি কি?",
    illustration: "🕯️",
    caption: "সেই কথাগুলো এখনো আমার বুকে আটকে আছে।",
    decorations: ["wash", "flower", "doodle"],
    accent: "#e8d5c4",
    photo: true,
  },
  {
    id: 3,
    chapter: "আয়না",
    bengali: [
      "আজ সকালে আয়নায় তাকিয়ে নিজেকেই চিনতে পারলাম না।",
      "যে মানুষটা তোমাকে কাঁদিয়েছিল —",
      "ওটা সত্যিই কি আমি ছিলাম?",
    ],
    quote: "ভুল মানুষ হওয়া সহজ। ভুল স্বীকার করা — অনেক কঠিন।",
    illustration: "🪞",
    caption: "নিজেকে ক্ষমা করার আগে তোমার কাছে চাইছি।",
    decorations: ["tape", "stain", "doodle"],
    accent: "#d8c8b8",
  },
  {
    id: 4,
    chapter: "পুরোনো ছবি",
    bengali: [
      "মনে আছে সেই বৃষ্টির দিনটা?",
      "তুমি ছাতা ভুলে গিয়েছিলে, আমি ভিজে গিয়েছিলাম —",
      "আর তুমি হাসতে হাসতে বলেছিলে, 'বোকা একটা।'",
    ],
    quote: "তোমার ওই হাসিটাই আমার সবচেয়ে দামি স্মৃতি।",
    illustration: "☔",
    caption: "এখানে একটা ছবি আটকানো — আমাদের প্রথম বৃষ্টির।",
    decorations: ["washi", "flower", "wash"],
    accent: "#c9d8d0",
    photo: true,
  },
  {
    id: 5,
    chapter: "চায়ের কাপ",
    bengali: [
      "তুমি চিনি ছাড়া চা খাও।",
      "আমি দু-চামচ বেশি দিই।",
      "এই ছোট্ট ঝগড়াটা সবচেয়ে মিষ্টি ছিল।",
    ],
    quote: "ভালোবাসা মানে — কাউকে চা বানিয়ে দেওয়া তার পছন্দমতো।",
    illustration: "☕",
    caption: "চায়ের দাগটা ইচ্ছে করে রেখেছি।",
    decorations: ["stain", "doodle", "tape"],
    accent: "#e0c9a6",
  },
  {
    id: 6,
    chapter: "গান",
    bengali: [
      "আমাদের সেই গানটা মনে আছে?",
      "তুমি ভুল সুরে গাইতে, আমি হাসতাম।",
      "এখন একা শুনি — একই ভুল সুরে।",
    ],
    quote: "তুমি ছাড়া গানগুলোও বেসুরো লাগে।",
    illustration: "🎵",
    caption: "আমাদের প্লেলিস্টের প্রথম গানটা এখানে রাখলাম।",
    decorations: ["wash", "doodle", "washi"],
    accent: "#d6c8e0",
    photo: true,
  },
  {
    id: 7,
    chapter: "নিঃশব্দ",
    bengali: [
      "তোমার চুপ থাকাটা সবচেয়ে জোরে কথা বলে।",
      "প্রত্যেকটা না-আসা মেসেজ —",
      "একটা করে চিৎকার আমার বুকের ভেতরে।",
    ],
    quote: "কথা না-বলাও একটা ভাষা। তোমার এই ভাষাটা আমি বুঝে গেছি।",
    illustration: "🌙",
    caption: "আজ রাতেও ফোনের দিকে তাকিয়ে আছি।",
    decorations: ["wash", "stain"],
    accent: "#bcc4d4",
  },
  {
    id: 8,
    chapter: "আমি",
    bengali: [
      "আমি ভেবেছিলাম রাগ করে থাকলে শক্ত মানুষ হওয়া যায়।",
      "ভুল ভেবেছিলাম।",
      "শক্ত মানুষ হওয়া মানে — ভুলটা স্বীকার করতে পারা।",
    ],
    quote: "ইগো ছোট্ট জিনিস। তুমি অনেক বড়।",
    illustration: "🌱",
    caption: "নিজেকে ভাঙছি, একটু একটু করে।",
    decorations: ["doodle", "flower", "tape"],
    accent: "#c8d4b8",
  },
  {
    id: 9,
    chapter: "দরজা",
    bengali: [
      "তোমার মনের দরজা বন্ধ — জানি।",
      "আমি ধাক্কা দেব না।",
      "শুধু বাইরে দাঁড়িয়ে থাকব, যতদিন না তুমি একটু ফাঁক করো।",
    ],
    quote: "অপেক্ষা করতে শিখছি। তোমার গতিতে।",
    illustration: "🚪",
    caption: "আমি কোথাও যাচ্ছি না।",
    decorations: ["stain", "doodle"],
    accent: "#d4c0b0",
  },
  {
    id: 10,
    chapter: "ধন্যবাদ",
    bengali: [
      "সব রাগ-অভিমানের নিচে —",
      "তোমার জন্য একটা গভীর কৃতজ্ঞতা আছে।",
      "তুমি আমার জীবনে এসেছিলে — এটাই যথেষ্ট।",
    ],
    quote: "তোমাকে ভালোবাসা শেখানোর জন্য — ধন্যবাদ।",
    illustration: "🌼",
    caption: "তোমার দেওয়া ছোট্ট জিনিসগুলো এখনো আছে।",
    decorations: ["flower", "washi", "wash"],
    accent: "#f0d8c0",
    photo: true,
  },
  {
    id: 11,
    chapter: "ছোট কথা",
    bengali: [
      "তুমি যখন রান্না করতে করতে গান গাও —",
      "ওটাই আমার সবচেয়ে প্রিয় কনসার্ট।",
      "তুমি জানতেও না, আমি দরজায় দাঁড়িয়ে শুনতাম।",
    ],
    quote: "তোমার সাধারণ মুহূর্তগুলোই আমার অসাধারণ।",
    illustration: "🍳",
    caption: "তোমার রেসিপির খাতাটা এখানে রাখলাম মনে মনে।",
    decorations: ["doodle", "stain", "tape"],
    accent: "#e8d8b8",
  },
  {
    id: 12,
    chapter: "তোমার হাত",
    bengali: [
      "তোমার হাতটা ধরে যখন রাস্তা পার হতাম —",
      "তখন পৃথিবীর কোনো গাড়িই আমাকে ভয় পায়নি।",
      "এখন একা পার হই। দু-বার করে দেখি।",
    ],
    quote: "নিরাপত্তা একটা মানুষের নাম — তোমার নাম।",
    illustration: "🤝",
    caption: "তোমার হাতের মাপের একটা ছাপ এঁকে রাখলাম।",
    decorations: ["wash", "doodle"],
    accent: "#d8c8d0",
  },
  {
    id: 13,
    chapter: "হাসির কথা",
    bengali: [
      "মনে আছে তুমি 'বিরিয়ানি' কে 'বিরায়ানি' বলতে?",
      "আমি প্রতিবার ঠিক করে দিতাম, তুমি প্রতিবার ভুলে যেতে।",
      "এখন আমিও বিরায়ানি বলি। অভ্যাস হয়ে গেছে।",
    ],
    quote: "তোমার ভুলগুলোও আমার অভ্যাস হয়ে গেছে।",
    illustration: "🍚",
    caption: "সেই রেস্টুরেন্টের রসিদটা এখানে।",
    decorations: ["tape", "stain", "doodle"],
    accent: "#f0d0b8",
  },
  {
    id: 14,
    chapter: "ছোট ঝগড়া",
    bengali: [
      "তুমি বলতে আনারস পিৎজায় চলে।",
      "আমি বলতাম এটা অপরাধ।",
      "এই একটা বিষয়ে — তুমি জিতে গেছ। চলে। সত্যিই চলে।",
    ],
    quote: "তোমার কাছে হারতেই ভালো লাগে।",
    illustration: "🍕",
    caption: "সেই রাতের পিৎজার বক্সটা মনে আছে?",
    decorations: ["doodle", "washi"],
    accent: "#f4d8a8",
  },
  {
    id: 15,
    chapter: "নাচ",
    bengali: [
      "রান্নাঘরে গান বাজিয়ে তুমি যে নাচটা নাচতে —",
      "সেটা পৃথিবীর সবচেয়ে বাজে নাচ।",
      "এবং সবচেয়ে সুন্দর জিনিস আমি দেখেছি।",
    ],
    quote: "তোমার বাজে নাচটাই — আমার সবচেয়ে প্রিয় মুভি।",
    illustration: "💃",
    caption: "এখানে একটা ভিডিও আটকানো ছিল মনে মনে।",
    decorations: ["wash", "flower"],
    accent: "#e8c8d8",
    photo: true,
  },
  {
    id: 16,
    chapter: "প্রতিজ্ঞা",
    bengali: [
      "আমি বদলাতে চাই — তোমার জন্য না।",
      "তোমার পাশে থাকার যোগ্য হওয়ার জন্য।",
      "এই পার্থক্যটা আমি এতদিনে বুঝলাম।",
    ],
    quote: "ভালো মানুষ হওয়া একটা সিদ্ধান্ত — রোজ সকালে নতুন করে নিতে হয়।",
    illustration: "🌅",
    caption: "একটা ছোট্ট তালিকা — কী কী বদলাব।",
    decorations: ["doodle", "tape", "wash"],
    accent: "#d4c8b0",
  },
  {
    id: 17,
    chapter: "শোনা",
    bengali: [
      "এখন থেকে আমি কথা কম বলব।",
      "তোমাকে শুনব বেশি।",
      "তোমার চুপ থাকার ভেতরের শব্দগুলোও শোনার চেষ্টা করব।",
    ],
    quote: "ভালোবাসা মানে — মানুষটাকে বোঝার ধৈর্য।",
    illustration: "👂",
    caption: "তোমার বলা কথাগুলো লিখে রাখার জন্য একটা পাতা।",
    decorations: ["doodle", "stain"],
    accent: "#c8d4d4",
  },
  {
    id: 18,
    chapter: "ছোট ছোট জিনিস",
    bengali: [
      "তোমার পছন্দের ফুলের নাম — মনে রাখব।",
      "কোন গান শুনলে তোমার মন ভালো হয় — মনে রাখব।",
      "আর কখনো 'মনে নেই' বলব না।",
    ],
    quote: "ছোট ছোট খেয়াল — এটাই বড় ভালোবাসা।",
    illustration: "🌸",
    caption: "তোমার পছন্দের জিনিসের একটা ছোট্ট লিস্ট।",
    decorations: ["flower", "washi", "doodle"],
    accent: "#f0d0d0",
  },
  {
    id: 19,
    chapter: "শেষ অনুরোধ",
    bengali: [
      "একটা সুযোগ — শুধু একটা।",
      "যদি না দাও, রাগ করব না।",
      "তবু রোজ সকালে তোমার ভালো থাকার জন্য একটা প্রার্থনা থাকবে।",
    ],
    quote: "তোমার ছাড়া আমার সব দিন — অর্ধেক দিন।",
    illustration: "🕊️",
    caption: "আমার শেষ চিঠিটা এখানে।",
    decorations: ["wash", "flower", "tape"],
    accent: "#e0d0e0",
    photo: true,
  },
  {
    id: 20,
    chapter: "সত্যি কথা",
    bengali: [
      "তোমার রাগের কারণ আমি — এটা সত্যি।",
      "তোমার হাসির কারণও আমি ছিলাম — এটাও সত্যি।",
      "দুটোর জন্যই দায়িত্ব নিচ্ছি।",
    ],
    quote: "তোমার চোখের জলের কাছে — আমি চিরঋণী।",
    illustration: "💧",
    caption: "একটা সত্যি কথা, পেন্সিলে লেখা।",
    decorations: ["stain", "doodle"],
    accent: "#c4cfd8",
  },
];

export const FINAL_NOTE = {
  bengali: [
    "এই বইটা শেষ — কিন্তু আমার অপেক্ষা শেষ না।",
    "তুমি যেদিন আবার হাসবে আমার সামনে —",
    "সেদিনই বইটার আসল শেষ পাতা লেখা হবে।",
    "ভালো থেকো। অনেক ভালো থেকো।",
    "— আমি",
  ],
};

export const ENDING_LINE_1 = "যদি এখনও একটু রাগ থাকে, তাহলে আরেকবার প্রথম পাতা থেকে পড়ো ❤️";
export const ENDING_LINE_2 = "তোমার হাসিটাই আমার সবচেয়ে প্রিয়।";

// Melody frequencies (Aaja Sanam and Hai Rama)
export const B3 = 246.94;
export const C4 = 261.63;
export const D4 = 293.66;
export const E4 = 329.63;
export const F4 = 349.23;
export const G4 = 392.00;
export const A4 = 440.00;
export const B4 = 493.88;
export const C5 = 523.25;
export const D5 = 587.33;
export const E5 = 659.25;

export interface MelodyNote {
  f: number; // frequency (0 for rest)
  d: number; // duration in beats
}

export const AAJA_SANAM_MELODY: MelodyNote[] = [
  // Aaja sanam madhur chandni mein hum
  { f: G4, d: 2 },
  { f: C5, d: 2 },
  { f: B4, d: 1 },
  { f: C5, d: 1 },
  { f: D5, d: 1 },
  { f: C5, d: 1 },
  { f: B4, d: 1 },
  { f: A4, d: 1 },
  { f: B4, d: 1 },
  { f: G4, d: 3 },
  { f: 0, d: 2 }, // rest

  // Tum mile to nazaare badal gaye
  { f: G4, d: 2 },
  { f: B4, d: 2 },
  { f: A4, d: 1 },
  { f: B4, d: 1 },
  { f: C5, d: 1 },
  { f: A4, d: 1 },
  { f: G4, d: 1 },
  { f: F4, d: 1 },
  { f: G4, d: 1 },
  { f: E4, d: 3 },
  { f: 0, d: 2 }, // rest

  // Sanam mohabaat ke safar mein
  { f: G4, d: 1.5 },
  { f: E4, d: 0.5 },
  { f: F4, d: 1.5 },
  { f: D4, d: 0.5 },
  { f: E4, d: 1.5 },
  { f: C4, d: 0.5 },
  { f: D4, d: 1.5 },
  { f: B3, d: 0.5 },
  { f: C4, d: 2 },

  // hum raahi mil gaye
  { f: C4, d: 1 },
  { f: E4, d: 1 },
  { f: G4, d: 1 },
  { f: C5, d: 1.5 },
  { f: B4, d: 0.5 },
  { f: C5, d: 3 },
  { f: 0, d: 3 } // rest
];

export const F5 = 698.46;
export const G5 = 783.99;
export const A5 = 880.00;

export const HAI_RAMA_MELODY: MelodyNote[] = [
  // Hai Rama (G4 -> C5 -> B4)
  { f: G4, d: 1.5 },
  { f: C5, d: 1.5 },
  { f: B4, d: 1 },
  
  // ye kya hua (C5 -> D5 -> E5 -> D5)
  { f: C5, d: 1 },
  { f: D5, d: 1 },
  { f: E5, d: 2 },
  { f: D5, d: 1 },
  { f: 0, d: 1 }, // rest

  // Phool banke sajan (C5 -> D5 -> E5 -> C5 -> D5 -> C5)
  { f: C5, d: 1 },
  { f: D5, d: 1 },
  { f: E5, d: 1.5 },
  { f: C5, d: 0.5 },
  { f: D5, d: 1.5 },
  { f: C5, d: 0.5 },

  // khil gaya (B4 -> A4 -> G4)
  { f: B4, d: 1 },
  { f: A4, d: 1 },
  { f: G4, d: 3 },
  { f: 0, d: 2 }, // rest

  // Mera aangan (G4 -> C5 -> B4)
  { f: G4, d: 1.5 },
  { f: C5, d: 1.5 },
  { f: B4, d: 1 },

  // chehek gaya (C5 -> D5 -> E5 -> D5 -> C5 -> B4 -> A4 -> G4)
  { f: C5, d: 1 },
  { f: D5, d: 1 },
  { f: E5, d: 2 },
  { f: D5, d: 1 },
  { f: C5, d: 1 },
  { f: B4, d: 1 },
  { f: A4, d: 1.5 },
  { f: G4, d: 0.5 },
  { f: C5, d: 3 },
  { f: 0, d: 3 } // rest
];