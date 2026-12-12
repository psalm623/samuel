export const site = "https://samuel-oluokun-site.vercel.app";

export const contact = {
  // Paste your Calendly or Cal.com link here to show the "Book a call" buttons.
  booking: "https://calendly.com/psalm623/30min",
  email: "psalm623@gmail.com",
  phone: "+234 703 914 4288",
  tel: "+2347039144288",
  whatsapp: "https://wa.me/2347039144288",
  linkedin: "https://linkedin.com/in/samuel-oluokun-012578414",
  portfolio: "https://psalm623.github.io",
};

export const services = [
  { n: "01", title: "UI/UX & Product Design", body: "User research, flows, wireframes and polished interfaces in Figma, with prototypes you can click through before a line of code is written.", tags: ["User flows", "Figma", "Design systems"] },
  { n: "02", title: "Web App Development", body: "Fast, accessible web applications built with React, TypeScript and solid back ends (Laravel, Express, PostgreSQL), from MVP to production.", tags: ["React", "Next.js", "Laravel"] },
  { n: "03", title: "Mobile App Development", body: "Cross-platform iOS and Android apps with React Native and Expo, including offline-first sync, push notifications and real-time features.", tags: ["React Native", "Expo", "Supabase"] },
  { n: "04", title: "School & Institutional Systems", body: "Portals for results, CBT, fees, transcripts, onboarding and voting, built from five years of shipping software inside a university.", tags: ["Multi-tenant", "Payments", "Reports"] },
  { n: "05", title: "UX Audits & Redesigns", body: "A clear-eyed review of your existing product: where users get stuck, what to fix first, and redesigned screens ready to build.", tags: ["Usability", "Accessibility", "Handoff"] },
  { n: "06", title: "Business Websites", body: "Modern, mobile-friendly websites that explain what you do and turn visitors into enquiries, with hosting and setup handled.", tags: ["Landing pages", "SEO", "Hosting"] },
];

export type Work = { slug?: string; name: string; kind: string; img: string; text: string; stats: string[]; link: string };

export const work: Work[] = [
  { name: "Transcript Management System", kind: "Bowen University · Web", img: "transcript-dashboard.png", text: "Guides students and admin teams through transcript requests end to end.", stats: ["5,957 users", "5,126 requests", "₦83.8M processed"], link: "https://mytranscript.bowen.edu.ng" },
  { slug: "akadah", name: "Akadah", kind: "School management SaaS", img: "akadah.jpg", text: "CBT, results, report cards, fees, boarding, payroll and parent portal for Nigerian secondary schools.", stats: ["9 user roles", "248 automated tests"], link: "https://psalm623.github.io/akadah-case-study/" },
  { slug: "safespace2speak", name: "safespace2speak", kind: "Mental-health platform", img: "safespace2speak.jpg", text: "Anonymous emotional support for Nigerian teens: mood check-ins, journal, peer rooms and counselling chat.", stats: ["Designed & built end to end"], link: "https://psalm623.github.io/safespace2speak-case-study/" },
  { slug: "godly-brains", name: "Godly Brains", kind: "Mobile app · iOS & Android", img: "godly-brains.jpg", text: "Offline-first reading community app with devotionals, forums, events and live audio rooms.", stats: ["100% offline reading"], link: "https://psalm623.github.io/godly-brains-case-study/" },
  { slug: "hr", name: "HR Onboarding System", kind: "UI/UX · 1,000+ staff", img: "hr-onboarding.png", text: "Sole designer on an eight-person team digitising staff onboarding for a university.", stats: ["1,000+ staff records"], link: "https://psalm623.github.io/hr-case-study/" },
  { slug: "unityforum", name: "UnityForum", kind: "Community platform", img: "unityforum-home.png", text: "Nigerian online forum with searchable categories, trending topics, Google sign-in and dark mode.", stats: ["Live"], link: "https://unityforum.com.ng" },
];
