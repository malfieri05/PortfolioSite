export const person = {
  name: "Michael V. Alfieri",
  nameShort: "Michael Alfieri",
  title: "Actor & Model",
  location: "Los Angeles, CA",
  secondaryLocation: "Portland, OR",
  phone: "(503) 764-5097",
  email: "malfieri05@gmail.com",
  agent: {
    name: "Alice Kim Cowell",
    agency: "ReFresh Talent Agency",
    email: "alice@refreshtalent.com",
    phone: "(949) 427-3955",
  },
  statement:
    "Los Angeles based model and actor with television, commercial, e-commerce, and film experience. Retired professional football player with a natural athletic presence, strong on-camera comfort, and experience taking direction in production environments.",
  union: "Non-Union",
};

export const profileStatsPages = [
  {
    title: "Sizing",
    stats: [
      { label: "Height", value: "6′1″" },
      { label: "Weight", value: "190 lbs" },
      { label: "Chest", value: "40″" },
      { label: "Waist", value: "33″" },
      { label: "Hips", value: "39″" },
      { label: "Inseam", value: "32″" },
      { label: "Neck", value: "16½″" },
      { label: "Sleeve", value: "34″" },
      { label: "Shoe", value: "11" },
    ],
  },
  {
    title: "Profile",
    stats: [
      { label: "Build", value: "Athletic / Toned" },
      { label: "Shirt", value: "L" },
      { label: "Jacket", value: "32L" },
      { label: "Suit", value: "40L" },
      { label: "Eyes", value: "Green" },
      { label: "Hair", value: "Black" },
      { label: "Playing Age", value: "18 – 30" },
      { label: "Ethnicity", value: "White" },
      { label: "Union", value: "Non-Union" },
    ],
  },
];

export const credits = [
  {
    year: "2023 – 2025",
    project: "Columbia Sportswear",
    role: "E-Commerce Model",
    detail:
      "Modeled apparel for Columbia Sportswear e-commerce campaigns in Portland, OR.",
    category: "modeling",
  },
  {
    year: "2025",
    project: "Euphoria",
    role: "Poolside Guy by Sydney Sweeney",
    detail:
      "Television background / featured atmosphere credit directed by Sam Levinson.",
    category: "television",
  },
  {
    year: "2026",
    project: "Justice Central TV",
    role: "Plaintiff: Alan Steinfeld",
    detail:
      "Television credit with Entertainment Studios / Allen Media Group.",
    category: "television",
  },
  {
    year: "2026",
    project: "Delphi",
    role: "Muscle Beach Basketball Player",
    detail:
      "Television credit for Outlier Society production filmed in Venice Beach.",
    category: "television",
  },
  {
    year: "2025",
    project: "JC Resorts Commercial",
    role: "Model",
    detail:
      "Commercial model for Reel City Films at Surf and Sand Resort Laguna Beach.",
    category: "commercial",
  },
  {
    year: "2021",
    project: "Unicorn Town",
    role: "Michael Alfieri / Self",
    detail: "Documentary film directed by Nick Alfieri.",
    category: "film",
  },
];

export const skills = [
  "Football",
  "Basketball",
  "Piano / Keyboards",
  "Guitar",
  "Stand-Up Comedy",
  "Commercial Modeling",
  "Athletic & Fitness Modeling",
  "Valid Passport & Driver's License",
];

// Gallery images from public/images — all 38 shots
export const galleryImages = Array.from({ length: 38 }, (_, i) => ({
  src: `/images/gallery-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `Michael Alfieri — portfolio shot ${i + 1}`,
}));

export const resumeFiles = [
  {
    label: "Acting & Modeling Resume",
    href: "/resume/Michael_V_Alfieri_Model_Acting_Resume.pdf",
  },
];
