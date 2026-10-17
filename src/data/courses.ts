// Course data scraped from baliyogpeeth.com course pages.
// Prices, dates, durations and hours are kept exactly as published.

export type FeeTier = { label: string; was?: number; now: number; note?: string };

export type SyllabusSection = {
  title: string;
  /** Optional intro paragraph shown above the list (from the source accordion). */
  intro?: string;
  items: string[];
  groups?: { title: string; items: string[] }[];
  /** Only used by the 500 hour course, which shows separate 200 / 300 hour syllabi. */
  phase?: string;
};

export type ScheduleItem = { time: string; activity: string };

export type Course = {
  slug: string;
  hours: string;
  title: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  details: { label: string; value: string }[];
  /** "Starting from" price shown in the Course Details sidebar. */
  priceFrom: { was: number; now: number };
  intro: string[];
  highlights: string[];
  fees: FeeTier[];
  dates: { range: string; seats: string }[];
  syllabus: SyllabusSection[];
  /** Note shown under the syllabus (about additional classes / course scope). */
  syllabusNote?: string;
  additionalClasses?: string[];
  schedule: ScheduleItem[];
  /** Only used by the 500 hour course: separate schedules for each phase. */
  schedulePhases?: { title: string; items: ScheduleItem[] }[];
  included: { title: string; desc: string }[];
  excluded: { title: string; desc: string }[];
  bring: { title: string; items: string[] }[];
  /** Excursion note differs per course (1 excursion for 100 hour, 2 for the rest). */
  excursionNote: string;
  faqs: { q: string; a: string }[];
  extraSections?: { title: string; items: string[] }[];
};

/* ------------------------------------------------------------------ */
/* Shared building blocks (identical on several course pages)          */
/* ------------------------------------------------------------------ */

const commonDetails = (o: {
  duration: string;
  level: string;
  certification: string;
  style: string;
  date: string;
}) => [
  { label: "Duration", value: o.duration },
  { label: "Level", value: o.level },
  { label: "Certification", value: o.certification },
  { label: "Yoga Style", value: o.style },
  { label: "Language", value: "English" },
  { label: "Date", value: o.date },
];

const fees = (privateWas: number, privateNow: number, sharedWas: number, sharedNow: number, without: number): FeeTier[] => [
  { label: "Private Room", was: privateWas, now: privateNow },
  { label: "Shared Room", was: sharedWas, now: sharedNow },
  { label: "Without Accommodation", now: without, note: "Food included" },
];

const included = (stay: string, excursionCount: number) => [
  { title: "A/C Accommodation", desc: `${stay} of private or shared accommodation` },
  { title: "Nutritious Food", desc: "Daily nutritious vegetarian meals thrice a day" },
  { title: "Books For Study", desc: "Course books and course manual" },
  { title: "Cleansing Kit", desc: "Yogic cleansing material" },
  { title: "Fire Ceremony", desc: "Be part of the opening and closing fire ceremony" },
  { title: "Ayurvedic Massage", desc: "1 complimentary Ayurvedic massage" },
  { title: "Excursions", desc: `${excursionCount} weekend excursion${excursionCount === 1 ? "" : "s"}` },
  { title: "Wi-Fi Access", desc: "Unlimited free high-speed Wi-Fi" },
  { title: "Water Supply", desc: "24x7 normal, hot and cold water supply" },
  { title: "Amenities", desc: "In-room satellite TV, fridge, air conditioning" },
  { title: "CCTV Surveillance", desc: "24x7 CCTV surveillance" },
  { title: "Free Pickup", desc: "Free taxi pickup from the airport to our place" },
];

const excluded = [
  { title: "Air Fare", desc: "Air fare and other expenses" },
  { title: "Additional Stay", desc: "Additional nights stay beyond course duration" },
  { title: "Sunday Off", desc: "No lunch or dinner on Sundays" },
  { title: "Extra Massages", desc: "Extra massages beyond the complimentary ones" },
];

const bring = [
  {
    title: "Clothes",
    items: [
      "Please carry a white dress for the course ceremony",
      "As for yoga gear, we recommend carrying a couple of pairs of leggings or yoga pants and supportive tops, especially if you have a favorite style",
      "Pants (for yoga, town, travel, hiking)",
      "Tops (for yoga, short or long sleeved shirts for other activities)",
      "Outer layer (sweatshirt or light jacket/fleece)",
      "Sleepwear",
      "Sandals or flip-flops",
      "Please carry a bath towel",
    ],
  },
  {
    title: "Yoga Mat",
    items: [
      "Our school offers mats; however, if you are used to your own, bring one from home",
      "We provide you all the course material",
    ],
  },
  {
    title: "Toiletries",
    items: [
      "Carry essentials like deodorants, mosquito repellents and sanitary towels; these can all be bought from a nearby shop locally",
      "Things like soap or shampoo you can carry with you, or buy here from the nearby shop",
    ],
  },
  {
    title: "Medicines",
    items: [
      "Yoga schools usually offer sattvic vegetarian meals. If you are not used to a completely vegetarian diet, we recommend carrying your supplements or multivitamins",
      "In addition, carry your supply of prescription medicines, medicines for allergies, flu, muscle pains or even eye drops for dryness",
    ],
  },
];

const excursionNote = (n: number) =>
  `There will be ${n} ${n === 1 ? "excursion" : "excursions"} in the course and we will take you to any of the places mentioned above.`;

const additionalClassesFull = ["Sound Healing", "Acro Yoga", "Iyengar Class", "Ayurvedic Class", "Kirtan Session"];
const additionalClassesNote = "All these additional classes are not part of the course but are included additionally.";

/* ---------------------------- Syllabi ----------------------------- */

const hathaFirstWeek = [
  "Pawanmuktasana series A",
  "Surya Namaskar (Hatha)",
  "Virabhadrasana A & B",
  "Utthita Trikonasana",
  "Parsvakonasana",
  "Parivritta Parsvakonasana",
  "Parsvottanasana",
];

const hathaSittingFirst = [
  "Bharadvajasana",
  "Merudanda Vakrasana",
  "Ardha Matsyendrasana",
  "Ardha Ustrasana",
  "Bhujangasana",
  "Ardha Shalabhasana",
  "Paschimottanasana",
  "Janu Sirsasana",
  "Purvottanasana",
  "Pawanmuktasana series B",
  "Pawanmuktasana C / A",
  "Surya Namaskar B",
  "Trikonasana",
  "Parsvakonasana",
  "Virabhadrasana A",
  "Virabhadrasana B",
  "Ardha Chandrasana",
  "Virabhadrasana",
  "Natarajasana",
  "Vrikshasana",
];

const hathaMarichyasana = ["Marichyasana A", "Marichyasana B", "Marichyasana C"];
const hathaBackBends = ["Ustrasana", "Rajakapotasana", "Dhanurasana", "Chakrasana", "Setu Bandhasana"];
const hathaForwardFolds = [
  "Paschimottanasana",
  "Janu Sirsasana",
  "Triang Mukhaikapada Paschimottanasana",
  "Gatyamal Paschimottanasana",
  "Purvottanasana",
];

const syllabus200: SyllabusSection[] = [
  {
    title: "Ashtanga Yoga Postures",
    intro:
      "The Ashtanga yoga primary series sequence was created by K. Pattabhi Jois. In the 200 hour yoga TTC we teach our students the basics of Ashtanga yoga and guide them through the complete Ashtanga yoga series systematically, according to the Ashtanga yoga tradition, which includes:",
    items: [
      "1st week - Introduction to Ashtanga yoga followed by Sun Salutation A & B",
      "2nd week - Standing sequence postures & use of yoga props",
      "3rd week - Seated sequence postures & finishing postures",
      "4th week - Mysore style & teaching practice",
    ],
  },
  {
    title: "Hatha Yoga & Vinyasa Flow",
    items: [],
    groups: [
      { title: "1st Week", items: hathaFirstWeek },
      { title: "Sitting Postures", items: hathaSittingFirst },
      {
        title: "2nd Week",
        items: [
          "Pawanmuktasana C / A",
          "Surya Namaskar B",
          "Trikonasana",
          "Parsvakonasana",
          "Virabhadrasana A",
          "Virabhadrasana B",
          "Ardha Chandrasana",
          "Virabhadrasana C",
          "Utthita Hasta Padangusthasana A / B",
          "Vrikshasana",
          "Garudasana",
        ],
      },
      { title: "Sitting Postures", items: hathaMarichyasana },
      { title: "Back Bending Postures", items: hathaBackBends },
      { title: "Forward Fold", items: [...hathaForwardFolds, "Inversions", "Sarvangasana", "Core exercises"] },
      {
        title: "3rd Week",
        items: [
          "Sun Salutation A / B / C (Hatha yoga)",
          "Sequencing",
          "Virabhadrasana A & B",
          "Trikonasana",
          "Parivrtta Trikonasana",
          "Parsvakonasana",
          "Parivritta Parsvakonasana",
          "Arm balancing",
          "Bakasana",
          "Mayurasana",
          "Eka Pada Bakasana",
          "Parsva Bakasana",
          "Dwi Hasta Bhujasana",
          "Hamsasana",
          "Vasisthasana",
          "Vrischikasana",
          "Koundinyasana",
          "Astavakrasana",
          "Inversions",
          "Sarvangasana",
          "Sirsasana",
          "Halasana",
          "Karnapidasana",
          "Matsyasana",
          "Savasana",
          "Teaching methodology",
        ],
      },
    ],
  },
  {
    title: "Yoga Philosophy",
    items: [
      "Introduction to Yoga Philosophy",
      "Its philosophy and evolution",
      "Introduction to the Yoga Sutras of Patanjali",
      "Nadis (Ida, Pingala & Sushumna)",
      "Chakras, the energy channels",
      "Explanation of Hatha yoga limbs (Shatkarma, Asana, Pranayama etc.)",
      "Introduction to Yoga Philosophy (Yog Darshan)",
      "Eight limbs of Ashtanga Yoga",
      "Pancha Vayus",
      "Panchakoshas",
      "Sattva, Rajas & Tamas (Triguna)",
      "4 padas of the Yoga Sutras",
      "3 Ages",
      "Lives of yogis (inspiring stories)",
      "Introduction to the Vedas",
      "Questions & Answers",
    ],
  },
  {
    title: "Anatomy and Physiology",
    items: [
      "Body Movement & Planes",
      "Joints and How to Protect Them",
      "Anatomy and Physiology of Muscles",
      "Anatomy and Physiology of Ankle",
      "Anatomy and Physiology of Knee",
      "Anatomy and Physiology of Hip",
      "Anatomy and Physiology of Spine",
      "Anatomy and Physiology of Shoulder",
      "Breathing mechanism in Yoga",
      "Workshop on different Asanas",
      "Physiology of Muscles",
      "Short introduction to Mudras & Bandhas",
      "Food & Digestive System",
      "Introduction to Respiratory System",
      "Introduction to Nervous System",
    ],
  },
  {
    title: "Pranayama - Breathing Practices",
    items: [
      "Introduction to Pranayama",
      "Introduction to Shatkarma",
      "Benefits of Pranayama",
      "Introduction to meditative poses",
      "Introduction to mudras",
      "General guidelines",
      "Clavicular Breathing",
      "Thoracic Breathing",
      "Diaphragmatic Breathing",
      "Yogic Breathing",
      "Ujjayi",
      "Bhastrika",
      "Kapalbhati",
      "Nadi Shodhana",
      "Bhramari",
      "Surya Bhedi",
      "Chandra Bhedi",
      "Sheetali",
      "Sheetkari",
    ],
  },
  {
    title: "Shatkarma - Yogic Cleansing Practices",
    items: ["Rubber neti", "Eye cleansing", "Kapalbhati - cleansing the lungs", "Kunjal - stomach cleansing"],
  },
  {
    title: "Bandhas",
    items: ["Mula Bandha", "Uddiyana Bandha", "Jalandhara Bandha", "Maha Bandha"],
  },
  {
    title: "Mudras",
    items: ["Jnana mudra", "Chin mudra", "Shanmukhi", "Bhairava mudra", "Shambhavi mudra", "Nasikagra / Pranav"],
  },
  {
    title: "Asana Alignment & Adjustment",
    items: [
      "Fundamentals of body alignment",
      "What is the need for alignment",
      "Standing poses",
      "Seated postures",
      "Backward extension postures",
      "Forward extension postures",
      "Twisting postures",
      "Inverted postures",
      "How to do a pose",
      "What is the alignment of a pose",
      "Common mistakes",
      "Precautions",
      "Contraindications",
      "Benefits",
      "Modification",
      "Verbal adjustments",
      "Hands-on adjustments",
    ],
  },
  {
    title: "Meditation",
    items: [
      "Introduction to Meditation",
      "Why Meditation?",
      "Obstacles in Meditation",
      "Role of concentration in Meditation",
      "Tips for developing concentration",
      "Meditation on Body and Breath",
      "Different types of meditation techniques",
      "Om / Mantra Meditation",
      "Antar and Bahir",
      "Trataka",
      "Osho Dynamic Meditation",
      "Tips for Silence Meditation Practice",
      "Japa Meditation",
      "Ajapa Japa",
      "Antar Mouna",
      "Nada Brahma Meditation",
    ],
  },
  {
    title: "Recitation of Sacred Sound",
    items: [
      "Om Asato Maa Sadgamaya (Mantra from Upanishad)",
      "Tvameva Mata Cha Pita Tvameva (Sloka on gods)",
      "Vande Gurunam Charanaravinde (Ashtanga opening mantra)",
      "Guru Brahma Guru Vishnu Gurudevo Maheshwara (Guru stotram)",
      "Swasti Prajabhyah (Ashtanga closing mantra)",
      "Om Tryambakam Yajamahe (Mantra on Lord Shiva)",
      "Om Sahana Vavatu (Mantra from Upanishad)",
      "Yogena Cittasya (Sloka on sage Patanjali)",
      "Hare Rama, Hare Krishna (Maha mantra)",
    ],
  },
  {
    title: "Teaching Methodology",
    items: [
      "How to sequence a class",
      "How to work with breathing and posture to create an appropriate sequence",
      "How to adjust",
      "How to work with different levels of students",
      "How to cue / instruct at different levels",
      "Building positive & conscious communication, friendship and trust",
      "Time management",
      "Qualities of a teacher",
      "Principles of demonstration and observation",
      "Assisting",
      "Correcting",
      "Use of voice in class",
      "Mental & emotional preparation for teaching",
      "Class preparation",
      "Step-by-step class structure planning",
    ],
  },
  {
    title: "Evaluation",
    intro: "Evaluation is based on:",
    items: ["Written Test", "Asana Practical Test", "Attendance", "Performance", "Behaviour"],
  },
];

const syllabus300: SyllabusSection[] = [
  {
    title: "Ashtanga Yoga Postures",
    intro:
      "For the first two weeks the Ashtanga primary series (Yoga Chikitsa) will be practiced, led by a teacher, and Mysore style will be practiced by students to improve their self practice. For the remaining two weeks the Ashtanga Intermediate series (Nadi Shodhana) will be explained and practiced; as per the level of students, postures will be practiced with appropriate modification.",
    items: [],
  },
  {
    title: "Mastering Vinyasa Flow",
    items: [
      "On your feet Yogasanas",
      "Seated Vinyasa sequences",
      "Seated posterior stretch sequences",
      "On one leg Yogasanas",
      "The supine sequence",
      "The bow pose sequence",
      "The triangle pose sequence",
      "The inverted posture sequence",
      "Meditative pose sequence",
      "Vishesha Vinyasa Krama",
    ],
  },
  {
    title: "Yoga Philosophy",
    intro:
      "Yoga philosophy is one of the six major orthodox schools of Hinduism. Ancient, medieval and most modern literature often refers to the Yoga school of Hinduism simply as Yoga. It is closely related to the Samkhya school of Hinduism. The Yoga Sutras of Patanjali is a key text of the Yoga school of Hinduism.",
    items: ["Chapter 1", "Chapter 2"],
  },
  {
    title: "Anatomy and Physiology",
    items: [
      "Introduction to applied yoga anatomy",
      "Anatomical explanation of Asana",
      "Importance of movements",
      "Yogic journey to travel Yoga",
      "Introduction to skeletal system",
      "Yogic exploration of bones and joints",
      "Understanding joint mobility",
      "Restriction in mobility",
      "Compression",
      "Introduction to muscular system",
      "Contraction",
      "Tension, tightness, strength and weakness of a muscle",
      "Understanding flexibility & strength",
      "Muscle relaxation technique",
      "Co-activation of muscles & Bandhas",
      "Kulpha, Janu, Kati, Amsa, Mani Bandhas",
      "Musculoskeletal system",
      "Neuromuscular system",
      "Anatomical exploration of an exercise or posture",
      "Yogic approach to breathing and circulation",
      "Diet for a yogic body",
    ],
  },
  {
    title: "Pranayama - Breathing Practices",
    items: [
      "Introduction to Pranayama",
      "The pranic body",
      "Annamaya Kosha",
      "Manomaya Kosha",
      "Pranamaya Kosha",
      "Vijnanamaya Kosha",
      "Anandamaya Kosha",
      "Pancha Prana",
      "Natural breathing",
      "Yogic breathing",
      "Nadi Shodhana",
      "Traditional Pranayama",
      "Different techniques of breathing",
      "Sheetali Pranayama",
      "Sheetkari Pranayama",
      "Bhramari Pranayama",
      "Ujjayi Pranayama",
      "Bhastrika Pranayama",
      "Kapalbhati Pranayama",
      "Surya Bheda Pranayama with ratio",
      "Chandra Bhedana Pranayama",
    ],
  },
  {
    title: "Shatkarma - Yogic Cleansing Practices",
    items: [
      "Introduction to Shatkarma",
      "Jalaneti (nasal cleansing with salty water)",
      "Rubber neti (nasal cleansing with a rubber string)",
      "Agnisar Kriya",
      "Nauli Kriya",
      "Kapalbhati cleansing",
      "Kunjal (stomach cleansing)",
      "Shankha Prakshalana (digestive tract cleansing)",
    ],
  },
  {
    title: "Bandhas",
    items: [
      "Introduction to bandha & co-activation",
      "Jalandhara Bandha",
      "Moola Bandha",
      "Uddiyana Bandha",
      "Maha Bandha",
      "Kulpha Bandha",
      "Janu Bandha",
      "Kati Bandha",
      "Kurpara Bandha",
      "Mani Bandha",
      "Amsa Bandha",
    ],
  },
  {
    title: "Mudras",
    items: [
      "Introduction to Mudras",
      "Jnana mudra",
      "Chin mudra",
      "Yoga mudra",
      "Bhairava mudra",
      "Nasikagra mudra",
      "Shambhavi mudra",
      "Pranav mudra",
      "Vishnu mudra",
      "Pancha Prana mudra",
      "Pancha Tattva mudra",
    ],
  },
  {
    title: "Asana Alignment & Adjustment",
    items: [
      "Jalaneti",
      "Fundamentals of body alignment",
      "Ashtanga intermediate series postures alignment",
      "Standing poses",
      "Seated postures",
      "Backward extension postures",
      "Forward extension postures",
      "Twisting postures",
      "Inverted postures",
      "How to do a pose",
      "What is the alignment of a pose",
      "Common mistakes",
      "Precautions",
      "Contraindications",
      "Benefits",
      "Modification",
      "Adjustments",
    ],
  },
  {
    title: "Meditation",
    items: [
      "Why Meditation?",
      "Meditation and brain waves",
      "Meditation and its effect on stress management",
      "Obstacles in Meditation",
      "Role of concentration in Meditation",
      "Tips for developing concentration",
      "Meditation on Body and Breath",
      "Different meditation techniques",
      "Om / Mantra Meditation",
      "Antar and Bahir Dhyana",
      "Trataka",
      "Dynamic Meditation",
      "Tips for Silence Meditation",
      "Japa Meditation",
      "Ajapa Japa",
      "Antar Mouna",
      "Nada Meditation",
    ],
  },
  {
    title: "Recitation of Sacred Sound",
    items: [
      "Om Asato Maa Sadgamaya (Mantra from Upanishad)",
      "Tvameva Mata Cha Pita Tvameva (Sloka on gods)",
      "Vande Gurunam Charanaravinde (Ashtanga opening mantra)",
      "Guru Brahma Guru Vishnu Gurudevo Maheshwara (Guru stotram)",
      "Swasti Prajabhyah (Ashtanga closing mantra)",
      "Om Tryambakam Yajamahe (Mantra on Lord Shiva)",
      "Om Sahana Vavatu (Mantra from Upanishad)",
      "Om Bhur Bhuva Swaha",
      "Yogena Cittasya (Sloka on sage Patanjali)",
      "Hare Rama, Hare Krishna (Maha mantra)",
    ],
  },
  syllabus200.find((s) => s.title === "Teaching Methodology")!,
  syllabus200.find((s) => s.title === "Evaluation")!,
];

const syllabus100: SyllabusSection[] = [
  {
    title: "Ashtanga Yoga Postures",
    items: [],
    groups: [
      { title: "1st Week", items: ["Introduction to Ashtanga yoga followed by Sun Salutation A & B"] },
      {
        title: "2nd Week",
        items: [
          "Standing sequence postures & use of yoga props",
          "Sun Salutation A",
          "Sun Salutation B",
          "Standing sequence postures",
        ],
      },
    ],
  },
  {
    title: "Hatha Yoga & Vinyasa Flow",
    items: [],
    groups: [
      { title: "1st Week", items: hathaFirstWeek },
      { title: "Sitting Postures I", items: hathaSittingFirst },
      { title: "Sitting Postures II", items: hathaMarichyasana },
      { title: "Back Bending Postures", items: hathaBackBends },
      { title: "Forward Fold", items: hathaForwardFolds },
      { title: "Inversions", items: ["Sarvangasana", "Core Exercises"] },
    ],
  },
  {
    title: "Yoga Philosophy",
    items: [
      "Introduction to yoga & yoga philosophy",
      "Its philosophy and evolution",
      "Introduction to Hatha yoga",
      "Nadis (Ida, Pingala & Sushumna)",
      "Chakras, the energy channels",
      "Explanation of Hatha yoga limbs (Shatkarma, Asana, Pranayama etc.)",
      "Introduction to Yoga Philosophy (Yog Darshan)",
      "Eight limbs of Ashtanga Yoga",
    ],
  },
  {
    title: "Anatomy and Physiology",
    items: [
      "Body Movement & Planes",
      "Joints and How to Protect Them in Asanas",
      "Anatomy and Physiology of Muscles",
      "Anatomy and Physiology of Ankle",
      "Anatomy and Physiology of Knee",
      "Anatomy and Physiology of Hip",
      "Anatomy and Physiology of Spine",
      "Workshop on different Asanas",
      "Physiology of Muscles",
      "Food & Digestive System",
    ],
  },
  {
    title: "Pranayama - Breathing Practices",
    items: [
      "Introduction to Pranayama",
      "Benefits of Pranayama",
      "General guidelines",
      "Clavicular Breathing",
      "Thoracic Breathing",
      "Diaphragmatic Breathing",
      "Yogic Breathing",
      "Ujjayi",
      "Bhastrika",
      "Kapalbhati",
      "Nadi Shodhana",
    ],
  },
  {
    title: "Shatkarma - Yogic Cleansing Practices",
    items: ["Jalaneti", "Eye cleansing", "Kapalbhati - cleansing the lungs"],
  },
  {
    title: "Recitation of Sacred Sound",
    items: [
      "Om Asato Maa Sadgamaya (Mantra from Upanishad)",
      "Tvameva Mata Cha Pita Tvameva (Sloka on gods)",
      "Guru Brahma Guru Vishnu Gurudevo Maheshwara (Guru stotram)",
      "Swasti Prajabhyah (Ashtanga closing mantra)",
    ],
  },
  {
    title: "Evaluation",
    intro: "Evaluation is based on:",
    items: ["Asana Practical Test", "Attendance", "Performance", "Behaviour"],
  },
];

const ayurvedaSection: SyllabusSection = {
  title: "Ayurveda",
  items: [
    "Introduction to Ayurveda",
    "Pillars of health",
    "The concept of 5 elements and gunas",
    "All about doshas - Vata, Pitta, Kapha",
    "What is my dosha? (body & mind constitution), guided self-assessment",
    "The concept of Agni - the foundation of health",
    "The concept of Ama - the main reason for disease",
    "The understanding of disease in Ayurveda, stages of disease, factors causing excess of dosha in the body & mind, signs of imbalances and treatments",
    "Vikriti - current imbalances (guided self-assessment)",
    "How to balance your dosha with diet, lifestyle, and treatments",
    "Practical class - Vasti oil treatment",
    "Daily support for health - Dinacharya & Ritucharya",
    "Practical class with Abhyanga self-massage and Marma face & head massage",
    "Food for Body & Mind - Ayurveda in the kitchen (6 tastes diet, Sattvic food, food combinations, lifestyle practices for healthy eating)",
    "Ayurvedic cooking practical class",
    "Ayurvedic view on Asana & Pranayama",
    "Home remedies & herbs for common imbalances",
  ],
};

/* ---------------------------- Schedules --------------------------- */

const schedule200: ScheduleItem[] = [
  { time: "05:00 AM", activity: "Morning Bell" },
  { time: "06:00 - 07:30 AM", activity: "Ashtanga Yoga" },
  { time: "07:45 - 08:30 AM", activity: "Pranayama" },
  { time: "08:30 - 10:00 AM", activity: "Breakfast" },
  { time: "10:00 - 11:00 AM", activity: "Self Study & Discussion" },
  { time: "11:00 - 12:30 PM", activity: "Anatomy & Alignment" },
  { time: "12:30 PM", activity: "Coconut Break" },
  { time: "12:45 - 01:45 PM", activity: "Philosophy" },
  { time: "01:45 - 02:45 PM", activity: "Lunch" },
  { time: "03:30 - 04:30 PM", activity: "Self Practice Time" },
  { time: "04:30 - 06:00 PM", activity: "Vinyasa Flow / Teaching Methodology" },
  { time: "06:15 - 07:00 PM", activity: "Meditation" },
  { time: "07:15 - 08:00 PM", activity: "Dinner" },
  { time: "10:00 PM", activity: "Lights Off" },
];

const schedule100: ScheduleItem[] = schedule200.map((s) =>
  s.activity === "Vinyasa Flow / Teaching Methodology" ? { ...s, activity: "Vinyasa Flow" } : s,
);

const schedule300: ScheduleItem[] = [
  { time: "05:00 AM", activity: "Morning Bell" },
  { time: "06:00 - 07:30 AM", activity: "Ashtanga Yoga" },
  { time: "07:30 - 08:15 AM", activity: "Pranayama" },
  { time: "08:30 - 09:30 AM", activity: "Breakfast" },
  { time: "10:00 - 11:00 AM", activity: "Teaching Methodology" },
  { time: "11:10 - 12:40 PM", activity: "Anatomy & Alignment" },
  { time: "12:40 PM", activity: "Coconut Break" },
  { time: "01:00 - 02:00 PM", activity: "Philosophy" },
  { time: "02:00 - 02:45 PM", activity: "Lunch" },
  { time: "03:30 - 04:30 PM", activity: "Self Practice Time" },
  { time: "04:30 - 06:00 PM", activity: "Vinyasa Flow" },
  { time: "06:15 - 07:00 PM", activity: "Meditation" },
  { time: "07:15 - 08:00 PM", activity: "Dinner" },
  { time: "10:00 PM", activity: "Lights Off" },
];

const scheduleAyurveda: ScheduleItem[] = [
  { time: "05:00 AM", activity: "Morning Bell" },
  { time: "06:30 - 08:00 AM", activity: "Hatha Yoga" },
  { time: "08:10 - 08:50 AM", activity: "Pranayama" },
  { time: "08:50 - 09:45 AM", activity: "Breakfast" },
  { time: "10:00 - 11:00 AM", activity: "Philosophy" },
  { time: "11:15 - 12:45 PM", activity: "Ayurveda (theory & practical)" },
  { time: "01:00 - 02:00 PM", activity: "Lunch" },
  { time: "02:00 - 04:00 PM", activity: "Self Practice & Study Time" },
  { time: "04:00 - 05:30 PM", activity: "Workshops" },
  { time: "05:45 - 06:30", activity: "Meditation" },
  { time: "06:30 - 08:00 PM", activity: "Dinner" },
  { time: "10:00 PM", activity: "Lights Off" },
];

/* ------------------------------ FAQs ------------------------------ */

const faqs200 = [
  {
    q: "What is the significance of a 200 hour yoga teacher training course in Bali?",
    a: "A 200 hour teacher training course is a foundational program certifying yoga instructors, imparting essential knowledge, skills, and ethics for teaching yoga.",
  },
  {
    q: "How long does it take to complete the 200 hour yoga TTC in Bali?",
    a: "The 200 hour teacher training course is a 21-day intensive program which covers all the subjects in detail.",
  },
  {
    q: "Can one start teaching after completing the 200 hour YTT in Bali?",
    a: "Of course, one can start teaching after completing the 200 hour YTTC. However, it is recommended to first practice on yourself and then start teaching.",
  },
  {
    q: "What subjects are covered in the 200 hour yoga course in Bali?",
    a: "Subjects covered are Pranayama, Vinyasa Flow, Ashtanga Vinyasa primary series, Anatomy, Alignment, Philosophy and Meditation.",
  },
  {
    q: "What preparation is required for a student to attend the 200 hour yoga certification in Bali?",
    a: "Ideally, an absolute beginner can do the 200 hour course to start the yogic journey. However, a couple of months of practice beforehand would be beneficial.",
  },
];

/* ----------------------------- Courses ---------------------------- */

export const courses: Course[] = [
  {
    slug: "100-hour-yoga-teacher-training-in-bali",
    hours: "100",
    title: "100 Hour Yoga Teacher Training in Bali",
    tagline: "An immersive introductory yoga teacher training course",
    metaTitle: "100 Hour Yoga Teacher Training in Bali 2026",
    metaDescription:
      "100 Hour Yoga Teacher Training in Bali from $999 USD. Yoga Alliance certified, 11 days, monthly intake. Learn to teach yoga with 2,000+ graduates at Bali Yogpeeth.",
    heroImage: "/images/courses/100-hour-yoga-teacher-training-bali-hero.jpg",
    details: commonDetails({
      duration: "11 Days",
      level: "Beginner",
      certification: "100 Hour",
      style: "Ashtanga, Vinyasa & Hatha",
      date: "1st to 11th of every month",
    }),
    priceFrom: { was: 1300, now: 999 },
    intro: [
      "An 11-day introduction to practical and theoretical yoga: asana, pranayama, meditation, anatomy, philosophy and alignment.",
      "Beginner-friendly training in Ashtanga and Hatha Vinyasa, with personal care for every student and a supportive community of yogis from around the globe.",
    ],
    highlights: [
      "Ashtanga, Hatha and Vinyasa foundations",
      "Pranayama and yogic cleansing",
      "Yoga anatomy and physiology basics",
      "Introduction to yoga philosophy",
      "Mantra chanting and meditation",
    ],
    fees: fees(1549, 1249, 1299, 999, 899),
    dates: [
      { range: "01 Nov - 11 Nov 2026", seats: "5 left" },
      { range: "01 Dec - 11 Dec 2026", seats: "7 left" },
      { range: "01 Jan - 11 Jan 2027", seats: "8 left" },
      { range: "01 Feb - 11 Feb 2027", seats: "9 left" },
      { range: "01 Mar - 11 Mar 2027", seats: "7 left" },
      { range: "01 Apr - 11 Apr 2027", seats: "10 left" },
      { range: "01 May - 11 May 2027", seats: "available" },
      { range: "01 Jun - 11 Jun 2027", seats: "available" },
      { range: "01 Jul - 11 Jul 2027", seats: "available" },
      { range: "01 Aug - 11 Aug 2027", seats: "available" },
      { range: "01 Sep - 11 Sep 2027", seats: "available" },
      { range: "01 Oct - 11 Oct 2027", seats: "available" },
    ],
    syllabus: syllabus100,
    syllabusNote:
      "The 100 hour TTC is more about exploring the basic yogic fundamentals; teaching methods are taught in the 3rd and 4th week, in the 2nd half of the 200 hour course.",
    additionalClasses: ["Sound Healing", "Kirtan Session"],
    schedule: schedule100,
    included: included("10 nights/11 days", 1),
    excluded,
    bring,
    excursionNote: excursionNote(1),
    faqs: [
      {
        q: "What is the duration of the 100 hour Yoga Teacher Training Course in Bali?",
        a: "The 100 hour Yoga Teacher Training Course is 11 days long.",
      },
      {
        q: "Is the yoga teacher training course certificate internationally valid?",
        a: "Yoga Alliance doesn't have a 100 hour RYT certification. However, once you are done with 100 hours, you can come back to finish your next 100 hours, which will make you eligible for the 200 hour RYT.",
      },
      { q: "Is this a beginner level yoga course?", a: "Yes, this is a beginner level course." },
      {
        q: "Does this yoga course cover pranayama and meditation?",
        a: "Yes, this course covers all the subjects related to yoga, including pranayama and meditation.",
      },
      {
        q: "Can I become a yoga teacher after this course?",
        a: "It is recommended to do at least 200 hours to become a yoga teacher.",
      },
    ],
    extraSections: [
      {
        title: "Path to 200 Hour RYT",
        items: [
          "Return later to complete your next 100 hours",
          "Together they make you eligible for the 200 hour RYT",
        ],
      },
    ],
  },
  {
    slug: "200-hour-yoga-teacher-training-in-bali",
    hours: "200",
    title: "200 Hour Yoga Teacher Training in Bali",
    tagline: "An exploratory beginner level yoga teacher training course",
    metaTitle: "200 Hour Yoga Teacher Training in Bali 2026",
    metaDescription:
      "200 Hour Yoga Teacher Training in Bali from $1,774 USD. Yoga Alliance certified, 21 days, monthly intake. Master asana, anatomy & philosophy at Bali Yogpeeth.",
    heroImage: "/images/courses/200-hour-yoga-teacher-training-bali-hero.jpg",
    details: commonDetails({
      duration: "21 Days",
      level: "Beginner to Intermediate",
      certification: "200 Hour RYT - Yoga Alliance",
      style: "Ashtanga, Vinyasa & Hatha",
      date: "1st to 21st of every month",
    }),
    priceFrom: { was: 2075, now: 1774 },
    intro: [
      "A transformational 21-day course with Yoga Alliance-certified faculty that prepares you to teach anywhere in the world with confidence.",
      "Ideal for dedicated practitioners, committed beginners and aspiring teachers seeking a globally recognized certification.",
    ],
    highlights: [
      "Ashtanga primary series, Hatha and Vinyasa",
      "Pranayama, bandhas and mudras",
      "Anatomy, alignment and adjustments",
      "Yoga philosophy and Patanjali's sutras",
      "Meditation and mantra chanting",
      "Teaching methodology and practice",
    ],
    fees: fees(2524, 2224, 2074, 1774, 1549),
    dates: [
      { range: "01 Nov - 21 Nov 2026", seats: "3 left" },
      { range: "01 Dec - 21 Dec 2026", seats: "6 left" },
      { range: "06 Jan - 26 Jan 2027", seats: "5 left" },
      { range: "01 Feb - 21 Feb 2027", seats: "7 left" },
      { range: "01 Mar - 21 Mar 2027", seats: "9 left" },
      { range: "01 Apr - 21 Apr 2027", seats: "8 left" },
      { range: "01 May - 21 May 2027", seats: "available" },
      { range: "06 Jun - 26 Jun 2027", seats: "available" },
      { range: "01 Jul - 21 Jul 2027", seats: "available" },
      { range: "01 Aug - 21 Aug 2027", seats: "available" },
      { range: "01 Sep - 21 Sep 2027", seats: "available" },
      { range: "01 Oct - 21 Oct 2027", seats: "available" },
    ],
    syllabus: syllabus200,
    syllabusNote: additionalClassesNote,
    additionalClasses: additionalClassesFull,
    schedule: schedule200,
    included: included("20 nights/21 days", 2),
    excluded,
    bring,
    excursionNote: excursionNote(2),
    faqs: faqs200,
  },
  {
    slug: "300-hour-yoga-teacher-training-in-bali",
    hours: "300",
    title: "300 Hour Yoga Teacher Training in Bali",
    tagline: "An intensive intermediate level yoga teacher training course",
    metaTitle: "300 Hour Yoga Teacher Training in Bali 2026",
    metaDescription:
      "300 Hour Advanced Yoga Teacher Training in Bali from $2,424 USD. Yoga Alliance certified, 25 days, monthly intake. Earn your RYT-500 with Bali Yogpeeth.",
    heroImage: "/images/courses/300-hour-yoga-teacher-training-bali-hero.jpg",
    details: commonDetails({
      duration: "25 Days",
      level: "Intermediate",
      certification: "300 Hour RYT - Yoga Alliance",
      style: "Ashtanga, Vinyasa & Hatha",
      date: "1st to 25th of every month",
    }),
    priceFrom: { was: 2725, now: 2424 },
    intro: [
      "A 25-day advanced program for certified 200-hour teachers ready to grow into confident, masterful instructors.",
      "Go deeper into individual anatomy, alignment and sequencing, along with pranayama, meditation and yoga philosophy.",
    ],
    highlights: [
      "Ashtanga Primary and Intermediate series",
      "Advanced Vinyasa flow sequences",
      "Applied anatomy and biomechanics",
      "Advanced pranayama, bandhas and kriyas",
      "Yoga Sutras, chapters 1 and 2",
      "In-depth teaching methodology",
    ],
    fees: fees(2974, 2674, 2724, 2424, 1849),
    dates: [
      { range: "01 Dec - 25 Dec 2026", seats: "4 left" },
      { range: "01 Feb - 25 Feb 2027", seats: "3 left" },
      { range: "01 Mar - 25 Mar 2027", seats: "9 left" },
      { range: "01 Apr - 25 Apr 2027", seats: "11 left" },
      { range: "01 Jul - 25 Jul 2027", seats: "available" },
      { range: "01 Aug - 25 Aug 2027", seats: "available" },
      { range: "01 Sep - 25 Sep 2027", seats: "available" },
      { range: "01 Oct - 25 Oct 2027", seats: "available" },
      { range: "01 Nov - 25 Nov 2027", seats: "available" },
      { range: "01 Jan - 25 Jan 2028", seats: "available" },
      { range: "01 Feb - 25 Feb 2028", seats: "available" },
      { range: "01 Mar - 25 Mar 2028", seats: "available" },
    ],
    syllabus: syllabus300,
    syllabusNote: additionalClassesNote,
    additionalClasses: additionalClassesFull,
    schedule: schedule300,
    included: included("24 nights/25 days", 2),
    excluded,
    bring,
    excursionNote: excursionNote(2),
    faqs: [
      {
        q: "Is the 300 hour teacher training course in Bali an advanced yoga course?",
        a: "Yes, the 300 hour YTTC is for advanced practitioners. It demands a certain level of physical and mental strength to understand and absorb the in-depth knowledge.",
      },
      {
        q: "What is the difference between the 200 and 300 hour yoga teacher training course?",
        a: "The 200 hour yoga TTC is beginner level, good for self practice or for someone just starting to teach. The 300 hour yoga TTC is advanced level, for those looking to deepen their practice and sharpen their teaching skills.",
      },
      {
        q: "Will I be able to teach once I complete the 300 hour yoga teacher training course in Bali?",
        a: "Yes, the 300 hour RYT is a very advanced level certificate which adds a lot of weight to your yogic profile.",
      },
      {
        q: "Are there any additional subjects in 300 hours compared to the 200 hour YTTC?",
        a: "Teaching methodology is an additional subject in the 300 hour course that will help you grow and progress in your teaching journey.",
      },
      {
        q: "What is a Registered Yoga Teacher?",
        a: "A Registered Yoga Teacher is a practitioner who has been certified for a minimum of 200 hours from a Yoga Alliance Registered Yoga School.",
      },
    ],
    extraSections: [
      {
        title: "Who It's For",
        items: [
          "Certified 200-hour yoga teachers",
          "Practitioners deepening anatomy, alignment and sequencing",
          "Enthusiasts exploring pranayama, meditation and philosophy",
        ],
      },
      {
        title: "Unique Workshops",
        items: ["Teaching energetics", "Yoga for emotional balance", "Sequencing for special populations"],
      },
    ],
  },
  {
    slug: "500-hour-yoga-teacher-training-in-bali",
    hours: "500",
    title: "500 Hour Yoga Teacher Training in Bali",
    tagline: "A comprehensive advanced level yoga teacher training course",
    metaTitle: "500 Hour Yoga Teacher Training in Bali 2026",
    metaDescription:
      "500 Hour Yoga Teacher Training in Bali from $4,199 USD. Yoga Alliance RYT-500, 46 days, monthly intake. Complete 200 & 300 hour pathway at Bali Yogpeeth.",
    heroImage: "/images/courses/500-hour-yoga-teacher-training-bali.jpg",
    details: commonDetails({
      duration: "46 Days",
      level: "Intermediate to Advanced",
      certification: "500 Hour RYT - Yoga Alliance",
      style: "Ashtanga, Vinyasa & Hatha",
      date: "1st of every month",
    }),
    priceFrom: { was: 4500, now: 4199 },
    intro: [
      "A 2-month program combining our 200-hour and 300-hour trainings, open to both beginner and advanced practitioners.",
      "Between the two phases you enjoy a complimentary 6-7 day break with free accommodation and meals.",
    ],
    highlights: [
      "Complete 200 + 300 hour pathway",
      "Ashtanga Primary and Intermediate series",
      "Advanced pranayama and meditation",
      "Detailed anatomy and alignment",
      "Ayurveda and sound healing classes",
      "Yoga Alliance RYT-500 certification",
    ],
    fees: fees(5199, 4899, 4499, 4199, 2849),
    dates: [
      { range: "01 November 2026", seats: "4 left" },
      { range: "01 January 2027", seats: "5 left" },
      { range: "01 February 2027", seats: "6 left" },
      { range: "01 March 2027", seats: "8 left" },
      { range: "01 April 2027", seats: "7 left" },
      { range: "01 June 2027", seats: "available" },
      { range: "01 July 2027", seats: "available" },
      { range: "01 August 2027", seats: "available" },
      { range: "01 September 2027", seats: "available" },
      { range: "01 October 2027", seats: "available" },
      { range: "01 November 2027", seats: "available" },
      { range: "01 December 2027", seats: "available" },
    ],
    syllabus: [
      ...syllabus200.map((s) => ({ ...s, phase: "200 Hour Yoga TTC Syllabus" })),
      ...syllabus300.map((s) => ({ ...s, phase: "300 Hour Yoga TTC Syllabus" })),
    ],
    syllabusNote: additionalClassesNote,
    additionalClasses: additionalClassesFull,
    schedule: schedule200,
    schedulePhases: [
      { title: "200 Hour Yoga TTC Schedule", items: schedule200 },
      { title: "300 Hour Yoga TTC Schedule", items: schedule300 },
    ],
    included: included("44 nights/45 days", 2),
    excluded,
    bring,
    excursionNote: excursionNote(2),
    faqs: [
      {
        q: "How do I get RYT 500?",
        a: "To complete RYT 500 one has to complete RYT 200 and RYT 300. It can be done back to back or with a gap in between.",
      },
      {
        q: "What is the difference between 200, 300 and 500 hour yoga teacher training?",
        a: "The 200 hr TTC is for beginner to intermediate practitioners, the 300 hr TTC is for intermediate to advanced practitioners, and the 500 hr combines both. With us it is a 46-day program: the first month is the 200 hr training and the second month is the 300 hr training.",
      },
      {
        q: "Is RYT 500 worth it?",
        a: "RYT 500 is the highest level of RYT certification and holds a lot of value with Yoga Alliance. So yes, it is totally worth it!",
      },
      {
        q: "What is the difference between YTT and RYT?",
        a: "YTT stands for Yoga Teacher Training, the program one attends to get certified, and RYT stands for Registered Yoga Teacher. Both are centrally regulated by Yoga Alliance USA.",
      },
      {
        q: "Can a beginner do the 500 hr YTT?",
        a: "Any level of practitioner who is very serious about a career in yoga can do it, though some background in yoga is an added advantage. A determined practitioner who makes full use of the course will benefit the most.",
      },
      {
        q: "Are the teachers well qualified?",
        a: "All teachers are qualified yogis; some hold PhD degrees in yoga sciences and some hold MA degrees.",
      },
      {
        q: "What is a 500 hour yoga teacher training in Bali?",
        a: "A 500-hour yoga teacher training is an advanced level course designed for certified yoga instructors who have already completed both a 200-hour and a 300-hour training. It offers an even deeper exploration of yoga philosophy, advanced techniques, and teaching methodologies.",
      },
      {
        q: "Why choose a 500 hour yoga TTC in Bali?",
        a: "Bali's serene and spiritually charged environment makes it an ideal destination for an intensive 500-hour training. It allows for profound growth in both personal practice and teaching skills.",
      },
      {
        q: "What subjects are covered in a 500 hour yoga teacher training course in Bali?",
        a: "A 500-hour program often covers in-depth yogic philosophy, refined alignment and adjustments, advanced sequencing, therapeutic applications, and advanced pranayama and meditation practices. It also offers opportunities to specialize in specific areas of interest.",
      },
      {
        q: "How long does a 500 hour yoga teacher training in Bali typically last?",
        a: "The duration can vary based on the curriculum and structure. It often spans around 6 to 8 weeks of immersive study.",
      },
      {
        q: "What are the prerequisites for enrolling in a 500-hour yoga teacher training in Bali?",
        a: "Typically, participants need to have completed both a 200-hour and a 300-hour yoga teacher training from recognized institutions. Some programs might have additional requirements, so it's important to check with the training center.",
      },
      {
        q: "Can I teach internationally after completing a 500-hour program in Bali?",
        a: "Yes, a 500-hour certification from a reputable yoga teacher training program in Bali holds international recognition. It showcases your commitment to advanced training and proficiency in a wide range of yogic practices.",
      },
      {
        q: "Are accommodations provided as part of the training package?",
        a: "Most training centres offering 500-hour programs in Bali include accommodation in their packages. You might also have the option to arrange your own accommodation.",
      },
      {
        q: "How do I choose the right 500-hour YTTC in Bali?",
        a: "Research extensively: look for renowned instructors, a comprehensive curriculum, reviews from past participants, and specialization areas that align with your interests. Also consider the center's location and the opportunities it offers for growth.",
      },
    ],
    extraSections: [
      {
        title: "Program Structure",
        items: [
          "Month 1: 200 Hour Yoga TTC",
          "Month 2: 300 Hour Yoga TTC",
          "Complimentary 6-7 day break in between",
          "Free accommodation and meals during the break",
        ],
      },
    ],
  },
  {
    slug: "200-hour-yoga-and-ayurveda-training-in-bali",
    hours: "200 + Ayurveda",
    title: "200 Hour Multistyle Yoga & Ayurveda Course",
    tagline: "Registered with Yoga Alliance USA",
    metaTitle: "200 Hour Multistyle Yoga TTC + Ayurveda Course",
    metaDescription: "200 Hour Multistyle Yoga TTC + Ayurveda Course",
    heroImage: "/images/courses/200-hour-yoga-and-ayurveda-training-in-bali.jpg",
    details: commonDetails({
      duration: "21 Days",
      level: "Beginner to Intermediate",
      certification: "200 Hour RYT - Yoga Alliance",
      style: "Multistyle Yoga & Ayurveda",
      date: "1st to 21st of every month",
    }),
    priceFrom: { was: 2075, now: 1774 },
    intro: [
      "Our 200 Hour Yoga Teacher Training + Ayurveda course brings together two sister sciences with shared Vedic roots.",
      "Ayurveda keeps you healthy through diet, lifestyle, manual treatments and herbs, while yoga helps you overcome your limitations and find inner balance.",
    ],
    highlights: [
      "Full 200-hour multistyle yoga TTC",
      "Doshas, Agni and Ama explained",
      "Guided dosha self-assessment",
      "Ayurvedic cooking practical class",
      "Abhyanga and Marma massage practice",
      "Home remedies and herbs",
    ],
    // The Ayurveda page only shows the "starting from" price; it has no room tiers.
    fees: [{ label: "Starting from", was: 2075, now: 1774 }],
    // The Ayurveda page lists no upcoming dates (only "1st to 21st of every month").
    dates: [],
    syllabus: [ayurvedaSection, ...syllabus200],
    syllabusNote: additionalClassesNote,
    additionalClasses: additionalClassesFull,
    schedule: scheduleAyurveda,
    included: included("20 nights/21 days", 2),
    excluded,
    bring,
    excursionNote: excursionNote(2),
    // The source page reuses the 200 hour FAQs verbatim.
    faqs: faqs200,
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}
