export type Teacher = {
  name: string;
  role: string;
  shortRole: string;
  image: string;
  bio: string;
  credentials?: string[];
};

export const teachersPage = {
  metaTitle: "Our Teachers",
  metaDescription: "Our Teachers",
  eyebrow: "Experienced Teachers",
  title: "Enjoy Learning with Our Team",
};

// Order follows the our-teachers page; shortRole is the label used on the home team section.
export const teachers: Teacher[] = [
  {
    name: "Bhojraj Ji",
    role: "Lead Teacher & Head of Training",
    shortRole: "Yoga Teacher (Lead)",
    image: "/images/teachers/bhojraj.jpg",
    bio: "Rooted in a traditional Gurukul lineage in Haridwar, Bhojraj Ji brings over a decade of international teaching experience, guiding students from the 100 Hour course through 500 Hour certification. He bridges classical Hatha roots with a modern, evidence-informed approach to anatomy, alignment and sequencing.",
    credentials: [
      "E-RYT 500",
      "Vinyasa Yoga",
      "Philosophy",
      "Teaching Methodology",
      "Alignment & Adjustment",
      "Yoga Anatomy",
    ],
  },
  {
    name: "Rohit Ji",
    role: "Pranayama & Adjustment Teacher",
    shortRole: "Alignment Teacher",
    image: "/images/teachers/rohit-ji.jpg",
    bio: "Rohit Ji came to yoga for physical fitness and found a complete transformation, which shapes the patient, student-centred way he teaches. His classes focus on intelligent sequencing, safe adjustment techniques and classical pranayama such as Kapalabhati, Nadi Shodhana and Bhramari.",
    credentials: ["E-RYT 500", "Alignment", "Pranayama", "Hands-On Adjustment"],
  },
  {
    name: "Azmi Ji",
    role: "Yoga Philosophy & Vedic Studies Teacher",
    shortRole: "Philosophy Teacher",
    image: "/images/teachers/azmi.jpg",
    bio: "Azmi Ji spent two years from 2012 studying Nada meditation and Vedic philosophy with a respected Balinese spiritual master, then majored in Yoga and Health at Hindu Dharma University in Bali. He teaches the Yoga Sutras, the Bhagavad Gita and the Vedic worldview as a living, practical guide to understanding the self.",
    credentials: ["E-RYT 500", "Yoga Philosophy", "Vedic Studies", "Nada Meditation"],
  },
  {
    name: "Ankit Ji",
    role: "Hatha & Pranayama Teacher",
    shortRole: "Pranayama Teacher",
    image: "/images/teachers/ankit.jpg",
    bio: "Born in Devprayag and raised in Rishikesh, Ankit Ji began practicing under experienced gurus at an early age and holds Bachelor's and Master's degrees in Yogic Science. He makes Ashtanga Flow, Hatha and Pranayama accessible through precise alignment, intelligent breath work and mindful progression.",
    credentials: ["E-RYT 500", "Ashtanga Flow", "Hatha", "Pranayama", "Bachelor's & Master's in Yogic Science"],
  },
];
