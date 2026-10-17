// Content that is identical across all five course pages on baliyogpeeth.com
// (100, 200, 300, 500 and 200 + Ayurveda). Verified by diffing the scraped pages.
// The only per-course difference in these sections is the excursion count,
// which lives on Course.excursionNote.

export const accommodationIntro =
  "Experience ultimate relaxation and nourishment at our yoga school Bali Yogpeeth, where serene accommodations and healthy, delicious food create the perfect environment for renewal. Unwind in our tranquil haven with luxurious amenities and soothing surroundings designed to offer peace and comfort.";

export const accommodationFeatures: string[] = [
  "24/7 Hot, Cold Running Water",
  "Single and Double Sharing Rooms",
  "Shuttle Service for Pickup Only",
  "Rooms with Attached Bathroom",
  "Nature & Eco Friendly Ambience",
  "Spacious and Ventilated Yoga Hall",
  "Free Wi-Fi 24/7",
  "Breakfast, Lunch & Dinner",
];

export const foodIntro =
  "Our carefully curated menu of wholesome, organic dishes nourishes both body and soul. Savor fresh, nutrient-rich meals that delight your taste buds and support your well-being, making your stay a holistic journey of rejuvenation and self-care.";

export const roomGalleries: { title: string; images: string[] }[] = [
  {
    title: "Private Room",
    images: [
      "/images/accommodation/private-room-01.jpg",
      "/images/accommodation/private-room-02.jpg",
      "/images/accommodation/private-room-03.jpg",
      "/images/accommodation/private-room-04.jpg",
    ],
  },
  {
    title: "Shared Room",
    images: [
      "/images/accommodation/shared-room-01.jpg",
      "/images/accommodation/shared-room-02.jpg",
      "/images/accommodation/shared-room-03.jpg",
      "/images/accommodation/shared-room-04.jpg",
    ],
  },
  {
    title: "Premises of School",
    images: [
      "/images/accommodation/surroundings-01.jpg",
      "/images/accommodation/surroundings-02.jpg",
      "/images/accommodation/surroundings-03.jpg",
      "/images/accommodation/swimming-pool-01.jpg",
    ],
  },
  {
    title: "Nutritious Food for Yogi",
    images: [
      "/images/food/food-bali-001.jpg",
      "/images/food/food-bali-002.jpg",
      "/images/food/food-bali-003.jpg",
      "/images/food/food-bali-004.jpg",
      "/images/food/food-bali-005.jpg",
      "/images/food/food-bali-006.jpg",
      "/images/food/food-bali-007.jpg",
      "/images/food/food-bali-008.jpg",
    ],
  },
];

export const excursionsIntro =
  "Yoga activities in Bali are an effective way to release stress and tension from your body. The scenic beauty of Bali, with waterfalls, greenery, majestic hills, shining beaches and crystal clear streams, makes it a perfect destination for learning and practicing yoga and meditation.";

export const excursions: { title: string; image: string }[] = [
  { title: "Beach Excursion", image: "/images/excursions/beach-excursion-in-bali.jpg" },
  { title: "Balinese Temple Visit", image: "/images/excursions/balinese-temple-in-bali.jpg" },
  { title: "Waterfall Excursion", image: "/images/excursions/waterfall-excursion-in-bali.jpg" },
  { title: "Nature Walk", image: "/images/excursions/nature-walk-in-bali.jpg" },
];

export const programGallery: string[] = [
  // gallery-02 (waterfall) and gallery-03 (temple) are left out: the Excursions section right above shows the same scenes.
  "/images/gallery/gallery-01.jpg",
  "/images/gallery/gallery-04.jpg",
  "/images/gallery/gallery-05.jpg",
  "/images/gallery/gallery-06.jpg",
  "/images/gallery/gallery-07.jpg",
  "/images/gallery/gallery-08.jpg",
];

export const scheduleNotes: string[] = [
  "This schedule is tentative and subject to change based on weather conditions and teacher availability.",
  "The subjects and course content will remain the same.",
];

export const codeOfConduct: string[] = [
  "Attending all classes is mandatory except for emergency cases.",
  "Uninformed leaves will affect the student's monthly performance.",
  "For good use of the course, the student will commit to dedicating at least two hours to daily study.",
  "The teaching materials are protected by copyright and should not be misused.",
  "Classes have their established start time that must be respected at all times.",
  "Smoking and alcohol are strictly prohibited in the school.",
  "Inform kitchen staff in advance if you don't need food to avoid wastage.",
  "Always maintain discipline and respect for teachers.",
  "Clear your books of account before departure from Bali Yogpeeth.",
  "Before departure, return your books, mats or any other school belongings.",
  "The accommodation provided is only for students.",
  "Relatives can be accommodated in another room at an additional cost.",
  "Students have to be present in all scheduled programs of Bali Yogpeeth.",
];

export const feeTerms: string[] = [
  "The advance booking amount is non-refundable and non-transferable to any other person. Cancellation due to any reason will not be accepted and the deposit paid will be forfeited.",
  "To change the course month, we will need 10 days advance notice to make the required adjustments depending upon the availability of seats.",
  "If the students cancel the course after joining, the course fees will not be refunded.",
];
