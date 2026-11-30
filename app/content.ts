export const email = "together@elevenangles.com";
export const portfolioLink = `mailto:${email}?subject=Request%20for%20the%20TEAM%20Communications%20portfolio`;
export const contactPhone = { label: "+971 56 850 5477", number: "+971568505477" };
export const whatsappLink = `https://wa.me/${contactPhone.number.slice(1)}`;
export const heroImage = { name: "hero-kayak", alt: "Kayaker with a TEAM Communications paddle at sunset" };

type Project = {
  name: string;
  category: string;
  date: string;
  detail?: string;
  image?: { name: string; alt: string };
};

export const projects: Project[] = [
  { name: "DJ Siangyoo – Abu Dhabi", category: "Event activation", date: "September 2025", image: { name: "sunday", alt: "September 2025 Al Bateen event poster featuring DJ Siangyoo" } },
  { name: "Sky Dominique – Abu Dhabi", category: "Music", date: "November 2025", detail: "Presented by ECSC", image: { name: "takeover", alt: "Original November 2025 event poster showing the artist lineup" } },
  { name: "Commercial Photography", category: "Lifestyle", date: "Selected photography", image: { name: "commercial-lululemon", alt: "Red lululemon flags outside a glass-fronted venue" } },
  { name: "Multimedia Production", category: "Production", date: "Behind the scenes", image: { name: "production", alt: "Camera crew filming on location" } },
  { name: "Private Event Settings", category: "Private events", date: "Selected event photography", image: { name: "private", alt: "Outdoor table setting" } },
];
export const services = [
  { name: "Creative & Design", image: "design-golden-gate", detail: "Creative consultation and end-to-end visual development, from brand strategy and graphic design to multimedia assets." },
  { name: "Social Media Strategy & Management", image: "social", detail: "Platform-specific content, community engagement strategies and performance analytics." },
  { name: "Influencer, Talent & Model Agency", image: "about", detail: "Recruitment, management and activation of influencers, models and talent for brand campaigns." },
  { name: "Production & Promotions", image: "production", detail: "Full-scale video and photography production, with promotional content planned around your brief." },
  { name: "Public Relations & Brand Amplification", image: "pr", detail: "Strategic planning for media outreach, reputation management and brand positioning." },
  { name: "Event Activation", image: "private", detail: "Experiential marketing and on-ground brand engagement designed around how guests experience an event." },
];
export const partners = [
    ["burger-king", "Burger King"], ["wendys", "Wendy’s"], ["matcha", "The Matcha Tokyo"],
    ["one", "ONE Development"], ["tumbi", "Tumbi Hotels"], ["galleria", "The Galleria"],
    ["yas", "Yas Marina"], ["squatwolf", "SQUATWOLF"], ["wahda", "Al Wahda FC"],
    ["chevrolet", "Chevrolet"], ["head-shoulders", "Head & Shoulders"], ["jetour", "JETOUR"],
    ["lulu", "LuLu"], ["sanad", "Sanad"],
] as const;
export const talent = [
  "Celebrity", "Music Artist", "DJs", "Model", "Influencer & Content Creator",
  "Athlete", "Comedian", "Writer", "Director",
];
