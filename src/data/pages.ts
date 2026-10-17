export type FormField = {
  name: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "hidden";
  label: string;
  placeholder?: string;
  required: boolean;
  options?: { value: string; label: string }[];
};

const opt = (value: string, label: string = value) => ({ value, label });

const accImg = (name: string) => `/images/accommodation/${name}`;

export const about = {
  metaTitle: "About Our School",
  metaDescription: "About Our School",
  eyebrow: "The Global Movement in Yoga Teaching",
  title: "Namaste and welcome to our yoga school",
  highlights: [
    { value: "300+", label: "Happy Students" },
    { value: "5+", label: "Years of Excellence" },
  ],
  intro: [
    "Our Yoga Teacher Training in Bali combines the serene beauty of Bali with the profound wisdom of yoga. Led by experienced, passionate teachers, our programs blend theory, practice and experiential learning that integrates body, mind and spirit.",
    "On the 'Island of the Gods', training is enriched by cultural excursions, workshops, temple visits and a supportive community of like-minded seekers.",
  ] as string[],
  points: [
    { title: "Our Mission", desc: "Uphold the traditional teachings of yoga and produce skilled, compassionate teachers who embody them with integrity." },
    { title: "Community & Collaboration", desc: "Foster a community where students share experiences and support each other's growth and development." },
    { title: "Knowledge, Skills & Ethics", desc: "Equip aspiring yoga teachers with the necessary knowledge, skills and ethics." },
    { title: "Awakening & Service", desc: "Facilitate spiritual awakening, instill the values of service towards others and spread the benefits of yoga." },
    { title: "Our Vision", desc: "Awaken students' inner consciousness, guide them towards self-realization and create a ripple effect of spiritual growth, harmony and peace." },
    { title: "Holistic Development", desc: "Nurture physical, mental, emotional and spiritual well-being through the practice of yoga." },
    { title: "Preserving Tradition", desc: "Preserve and pass on the traditional teachings and wisdom of yoga, ensuring authenticity and integrity for future generations." },
  ] as { title: string; desc: string }[],
  images: ["/images/about/about-001.jpg", "/images/about/about-002.jpg"] as string[],
  cta: {
    title: "Book Your Spot for a Unique Experience",
    text: "Immerse yourself in the serenity of our studio. Reserve your spot in our in-person classes and rediscover the joy of practicing with like-minded individuals.",
    phone: "+91-7217499133",
    buttonLabel: "Get in Touch with us",
    buttonHref: "/contact",
  },
};

export const accommodation = {
  metaTitle: "Accommodation & Food",
  metaDescription: "Accommodation & Food",
  title: "Accommodation for Yogi",
  intro:
    "Serene accommodations and healthy, delicious food at Bali Yogpeeth create the perfect environment for renewal, with tranquil spaces and soothing surroundings designed for peace and comfort.",
  featuresHeading: "Here Is List Of Facilities Provided For:",
  features: [
    "24/7 Hot, Cold Running Water",
    "Single and Double Sharing Rooms",
    "Shuttle Service for Pickup Only",
    "Rooms with Attached Bathroom",
    "Nature & Eco Friendly Ambience",
    "Spacious and Ventilated Yoga Hall",
    "Free Wi-Fi 24/7",
    "Breakfast, Lunch & Dinner",
  ] as string[],
  galleries: [
    {
      title: "Private Room",
      images: [
        "private-room-01.jpg",
        "private-room-02.jpg",
        "private-room-03.jpg",
        "private-room-04.jpg",
        "private-room-05.jpg",
        "private-room-06.jpg",
        "private-room-07.jpg",
        "reception-01.jpg",
      ].map(accImg),
    },
    {
      title: "Shared Room",
      images: ["shared-room-01.jpg", "shared-room-02.jpg", "shared-room-03.jpg", "shared-room-04.jpg"].map(accImg),
    },
    {
      title: "Premises of School",
      images: [
        "surroundings-01.jpg",
        "surroundings-02.jpg",
        "surroundings-03.jpg",
        "swimming-pool-01.jpg",
        "swimming-pool-02.jpg",
        "reception-01.jpg",
      ].map(accImg),
    },
  ] as { title: string; images: string[] }[],
  foodTitle: "Nutritious Food for Yogi",
  food: "Our curated menu of wholesome, organic dishes nourishes body and soul, with fresh, nutrient-rich meals that support your well-being.",
  foodImages: Array.from({ length: 8 }, (_, i) => `/images/food/food-bali-${String(i + 1).padStart(3, "0")}.jpg`) as string[],
};

export const contact = {
  metaTitle: "Bali Yogpeeth",
  metaDescription: "Bali Yogpeeth",
  eyebrow: "Get in Touch",
  title: "Contact with us",
  intro: "We are always ready to assist you with any questions you may have, so feel free to contact us anytime.",
  cards: [
    { label: "Have a question?", value: "+91-7217499133", href: "tel:+917217499133" },
    { label: "Write Email", value: "baliyogpeeth01@gmail.com", href: "mailto:baliyogpeeth01@gmail.com" },
    {
      label: "Looking for our location?",
      value: "Bali Yogpeeth - Jalan Pura Dalem, Satra, Kec, Kabupaten Klungkung, Bali 80761, Indonesia",
      href: "https://maps.app.goo.gl/A25Mz6KYie1nJZqK6",
    },
  ],
  followLabel: "Follow us on:",
  formEyebrow: "Ask Your Question?",
  formTitle: "Let's Connect",
  submitLabel: "Send",
  // Original form: POST https://www.baliyogpeeth.com/contact (no fields marked required in HTML).
  fields: [
    { name: "_subject", type: "hidden", label: "Subject", required: false },
    { name: "name", type: "text", label: "Name", placeholder: "Your Name", required: false },
    { name: "email", type: "email", label: "E-mail", placeholder: "Your E-mail", required: false },
    { name: "phone", type: "tel", label: "Phone", placeholder: "Contact or WhatsApp Number", required: false },
    { name: "message", type: "textarea", label: "Message", placeholder: "What's on your mind?", required: false },
  ] as FormField[],
};

export const book = {
  metaTitle: "Bali Yogpeeth",
  metaDescription: "Bali Yogpeeth",
  title: "Book Your Spot",
  intro: "Reserve your place",
  submitLabel: "Send",
  // Original form: POST https://www.baliyogpeeth.com/book (no fields marked required in HTML).
  // course-date options on the live site are generated monthly (25 months starting from the current month).
  fields: [
    { name: "_subject", type: "hidden", label: "Subject", required: false },
    { name: "name", type: "text", label: "Name", placeholder: "Your Name", required: false },
    { name: "email", type: "email", label: "E-mail", placeholder: "Your E-mail", required: false },
    { name: "phone", type: "tel", label: "Phone", placeholder: "Contact or WhatsApp Number", required: false },
    { name: "country", type: "text", label: "Country", placeholder: "Country", required: false },
    {
      name: "gender",
      type: "select",
      label: "Gender",
      placeholder: "Choose Gender...",
      required: false,
      options: [opt("female", "Female"), opt("male", "Male"), opt("other", "Others")],
    },
    {
      name: "course",
      type: "select",
      label: "Course",
      placeholder: "Choose Course...",
      required: false,
      options: [
        opt("100 Hour Yoga Teacher Training"),
        opt("200 Hour Yoga Teacher Training"),
        opt("200 Hour Yin Yoga + Vinyasa Teacher Training"),
        opt("200 Hour Yoga & Ayurveda Course"),
        opt("300 Hour Yoga Teacher Training"),
        opt("500 Hour Yoga Teacher Training"),
        opt("5 Days Yoga Retreat"),
        opt("7 Days Yoga Retreat"),
      ],
    },
    {
      name: "course-date",
      type: "select",
      label: "Course Date",
      placeholder: "Choose Course Date...",
      required: false,
      options: [
        "October, 2026", "November, 2026", "December, 2026",
        "January, 2027", "February, 2027", "March, 2027", "April, 2027", "May, 2027", "June, 2027",
        "July, 2027", "August, 2027", "September, 2027", "October, 2027", "November, 2027", "December, 2027",
        "January, 2028", "February, 2028", "March, 2028", "April, 2028", "May, 2028", "June, 2028",
        "July, 2028", "August, 2028", "September, 2028", "October, 2028",
      ].map((d) => opt(d)),
    },
    {
      name: "accommodation",
      type: "select",
      label: "Accommodation Type",
      placeholder: "Choose Accommodation Type...",
      required: false,
      options: [opt("Private"), opt("Shared"), opt("Without Accommodation")],
    },
    { name: "message", type: "textarea", label: "Message", placeholder: "What's on your mind?", required: false },
  ] as FormField[],
};

export const payment = {
  metaTitle: "Payment - Bali Yogpeeth",
  // No meta description on the live page; fallback below is derived from page copy.
  metaDescription:
    "Advance course fee of 270 USD (250 USD + 20 USD PayPal/bank charges) for 100/200/300/500 Hour Yoga TTC at Bali Yogpeeth. Balance payable on arrival.",
  eyebrow: "How to pay?",
  title: "Choose the most convenient payment method for yourself",
  intro:
    "An advanced course fee for all Yoga Teacher Training Course Fees in Ubud, Bali at Bali Yogpeeth is 270 USD (250 USD is advance course fees and 20 USD is paypal/bank charges) for 100/200/300/500 Yoga TTC. The balance of the course fees can be paid on arrival at the Bali Yogpeeth. Students can pay balance of their course fees by Bank Transfer/Cash/Card.",
  advance: {
    label: "International Students",
    title: "Advance Payment",
    amount: "$270 USD",
    breakdown: "250 USD + 20 USD",
    note: "(20 USD PayPal Charge)",
    buttonLabel: "PAY",
    refundLabel: "Click to Read Refund Policy",
    // The live page links to #refund-policy but no such anchor/content exists on the page.
    refundHref: "#refund-policy",
  },
  // PayPal button posts these hidden fields to https://www.paypal.com/cgi-bin/webscr
  paypalForm: {
    action: "https://www.paypal.com/cgi-bin/webscr",
    fields: {
      cmd: "_xclick",
      business: "lightinyogaom@gmail.com",
      lc: "EN_US",
      item_name: "Advance Course Fee",
      amount: "270",
      currency_code: "USD",
      return: "https://www.baliyogpeeth.com/payment",
    },
  },
  methods: [
    {
      name: "PayPal",
      details: [
        { label: "PayPal Account", value: "lightinyogaom@gmail.com" },
        { label: "Item", value: "Advance Course Fee" },
        { label: "Amount", value: "270 USD" },
      ],
    },
    {
      name: "Bank Details : Bali Yogpeeth",
      subtitle: "Bank details for direct Fund Transfer",
      details: [
        { label: "Bank Name", value: "IDBI BANK LTD" },
        { label: "Account Name", value: "Vinyasa Yoga Ashram" },
        { label: "Account Number", value: "1070102000010672" },
        { label: "IFSC Code", value: "IBKL0001070" },
        { label: "MICR Code", value: "249259102" },
        { label: "SWIFT Code", value: "IBKLINBB015" },
        { label: "Branch Code", value: "001070" },
        { label: "Branch Name", value: "Rishikesh" },
        { label: "District", value: "Dehradun" },
        { label: "State", value: "Uttarakhand" },
        { label: "Address", value: "82, Haridwar Road, Koyal Ghati, Rishikesh, Uttarakhand, India - 249201" },
      ],
    },
  ] as { name: string; subtitle?: string; details: { label: string; value: string }[] }[],
  ibanNote: {
    title: "IBAN Code",
    text: "Indian banks has IFSC code instead of IBAN code for international bank transfer in india while online bank transfer students can use IFSC for IBAN code for successful bank transfer. If require any assistance kindly contact us where are always available to assist you best.",
  },
  notes: [
    "Once you've paid the deposit, send us your payment receipt and we'll email your booking confirmation letter.",
    "The remaining course fee is paid on your arrival at the school.",
    "For any further questions or assistance, email us at - baliyogpeeth01@gmail.com",
  ] as string[],
};
