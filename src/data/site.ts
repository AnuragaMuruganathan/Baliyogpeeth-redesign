export type NavLink = { label: string; href: string; children?: { label: string; href: string }[] };
export type StatIcon = "google" | "graduate" | "masters" | "instagram" | "alliance" | "experience";

export const site = {
  name: "Bali Yogpeeth",
  tagline: "A Yoga Teacher Training Sanctuary for Seekers ready to transform and flourish into their best selves",
  email: "baliyogpeeth01@gmail.com",
  phone: "+91-7217499133",
  phoneHref: "tel:+917217499133",
  whatsappHref: "https://wa.me/917217499133",
  address: "Bali Yogpeeth - Jalan Pura Dalem, Satra, Kec, Kabupaten Klungkung, Bali 80761, Indonesia",
  mapHref: "https://maps.app.goo.gl/A25Mz6KYie1nJZqK6",
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.583273102137!2d115.28491577485272!3d-8.539774191503323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd21721b091fced%3A0x29f9293aef53983e!2sBali%20Yogpeeth%20-%20200%2C%20300%2C%20500%20Hour%20Yoga%20Teacher%20Training%20in%20Bali!5e0!3m2!1sen!2sin!4v1726732103702!5m2!1sen!2sin",
  logo: "/images/brand/bali-yogpeeth-logo.svg",
  logoWhite: "/images/brand/bali-yogpeeth-logo-w.svg",
  cta: { label: "Enroll now", href: "/book" },
  socials: [
    { label: "WhatsApp", href: "https://wa.me/917217499133" },
    { label: "Facebook", href: "https://facebook.com/baliyogpeeth" },
    { label: "Instagram", href: "https://instagram.com/baliyogpeeth" },
    { label: "X", href: "https://x.com/baliyogpeeth" },
    { label: "YouTube", href: "https://youtube.com/channel/UCCMuavW1X8sQ0p9jAsEwQWQ" },
  ] as { label: string; href: string }[],
  nav: [
    { label: "Home", href: "/" },
    {
      label: "About",
      href: "#",
      children: [
        { label: "Our School", href: "/about-yoga-school-in-bali" },
        { label: "Our Teachers", href: "/our-teachers" },
        { label: "Accommodation & Food", href: "/accommodation-and-food" },
      ],
    },
    {
      label: "Yoga Courses",
      href: "#",
      children: [
        { label: "100 Hour Yoga Teacher Training", href: "/100-hour-yoga-teacher-training-in-bali" },
        { label: "200 Hour Yoga Teacher Training", href: "/200-hour-yoga-teacher-training-in-bali" },
        { label: "300 Hour Yoga Teacher Training", href: "/300-hour-yoga-teacher-training-in-bali" },
        { label: "500 Hour Yoga Teacher Training", href: "/500-hour-yoga-teacher-training-in-bali" },
        { label: "200 Hour Yoga & Ayurveda Course", href: "/200-hour-yoga-and-ayurveda-training-in-bali" },
      ],
    },
    { label: "Payments", href: "/payment" },
    { label: "Blog", href: "/blog" },
    { label: "Contact us", href: "/contact" },
  ] as NavLink[],
  footerCourses: [
    { label: "100 Hour Yoga Teacher Training Course", level: "Beginner", href: "/100-hour-yoga-teacher-training-in-bali" },
    { label: "200 Hour Yoga Teacher Training Course", level: "Beginner to Intermediate", href: "/200-hour-yoga-teacher-training-in-bali" },
    { label: "300 Hour Yoga Teacher Training Course", level: "Intermediate", href: "/300-hour-yoga-teacher-training-in-bali" },
    { label: "500 Hour Yoga Teacher Training Course", level: "Advanced", href: "/500-hour-yoga-teacher-training-in-bali" },
    { label: "200 Hour Yoga & Ayurveda Course", level: "Beginner to Intermediate", href: "/200-hour-yoga-and-ayurveda-training-in-bali" },
  ] as { label: string; level: string; href: string }[],
  footerTags: [
    { label: "Our school", href: "/about-yoga-school-in-bali" },
    { label: "Teachers", href: "/our-teachers" },
    { label: "Accommodation", href: "/accommodation-and-food" },
    { label: "Payments", href: "/payment" },
    { label: "Apply now", href: "/book" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ] as { label: string; href: string }[],
  stats: [
    { value: "5.0/5.0", label: "Google Review Rating", icon: "google", href: "https://maps.app.goo.gl/A25Mz6KYie1nJZqK6" },
    { value: "2000+", label: "Graduated in 180 Countries", icon: "graduate", href: "https://www.youtube.com/@BaliYogpeeth" },
    { value: "50+", label: "Masters in Yoga", icon: "masters", href: "/our-teachers" },
    { value: "1000+", label: "Instagram Followers", icon: "instagram", href: "https://www.instagram.com/baliyogpeeth/" },
    { value: "RYS 200", label: "Yoga Alliance", icon: "alliance" },
    { value: "5+", label: "Years of Experience", icon: "experience" },
  ] as { value: string; label: string; icon: StatIcon; href?: string }[],
  googleRating: { rating: 5, reviewCount: "30+" },
  copyright: "Copyright 2026 - Bali Yogpeeth - All Rights Reserved",
};
