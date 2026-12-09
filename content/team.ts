// Team members. The CMS (Content → Team) replaces this list once seeded.
export const TEAM: {
  name: string;
  role: string;
  category: "board" | "dev" | "marketing";
  image: string | null;
  showOnAbout: boolean;
  // Statement, then optional "- " lines shown as focus areas on the About page
  bio?: string;
}[] = [
  { name: "Kewal Mangukia", role: "CEO & Founder", category: "board", image: "/images/team/kewal.webp", showOnAbout: true,
    bio: "Kewal founded KeRaeva to make sure care is never delayed by staffing. As CEO, Kewal leads the company's strategy, its partnerships with healthcare organizations and its growth across Canada.\n- Company strategy and vision\n- Healthcare partnerships\n- Growth and fundraising" },
  { name: "Rutvij Patel", role: "CTO & Director", category: "board", image: "/images/team/rutvij-v3.webp", showOnAbout: true,
    bio: "As CTO, Rutvij leads KeRaeva's technology: the hiring and staffing platform, the AI interview and scorecard engine, and the Android and iOS apps. As a director, Rutvij also helps shape the company's product roadmap.\n- Platform and AI\n- Android and iOS apps\n- Security and data" },
  { name: "Yash Prajapati", role: "BDE", category: "marketing", image: null, showOnAbout: false },
  { name: "Kevin Parmar", role: "Lead Fullstack Developer", category: "dev", image: "/images/team/kevin.webp", showOnAbout: false },
  { name: "Vaibhav Rawal", role: "Lead AI Module Developer", category: "dev", image: "/images/team/vaibhav.webp", showOnAbout: false },
  { name: "Deep Desai", role: "Lead Backend Developer", category: "dev", image: null, showOnAbout: false },
  { name: "Sanket Patel", role: "Mobile App Developer", category: "dev", image: null, showOnAbout: false },
  { name: "Rahul Nishad", role: "Web Developer", category: "dev", image: null, showOnAbout: false },
  { name: "Srujan K", role: "Backend Developer", category: "dev", image: "/images/team/srujan.webp", showOnAbout: false },
  { name: "Hariprasad Thorve", role: "AI Module Developer", category: "dev", image: null, showOnAbout: false },
];
