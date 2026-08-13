export const site = {
  name: "Pacific Kitchen & Bath Renovation",
  shortName: "Pacific Kitchen & Bath",
  tagline: "Design · Renovate · Elevate",
  description:
    "Pacific Kitchen & Bath Renovation crafts refined kitchens and baths with meticulous detail — from concept through installation.",
  owner: "Sam",
  ownerTitle: "Owner",
  phone: "778-917-3309",
  phoneHref: "tel:7789173309",
  email: "info@pgllandscaping.ca",
  emailHref: "mailto:info@pgllandscaping.ca",
  website: "pgllandscaping.ca",
  websiteUrl: "https://pgllandscaping.ca",
  serviceArea: "Metro Vancouver & surrounding B.C.",
  years: "15+",
} as const;

export const images = {
  hero: "/images/countertops.jpg",
  kitchen: "/images/kitchen.jpg",
  bathroom: "/images/bathroom.jpg",
  cabinetry: "/images/cabinetry.jpg",
  countertops: "/images/countertops.jpg",
  tile: "/images/tile.jpg",
  fixtures: "/images/fixtures.jpg",
  about: "/images/about.jpg",
  contact: "/images/contact.jpg",
  project1: "/images/project-1.jpg",
  project2: "/images/project-2.jpg",
  project3: "/images/project-3.jpg",
  project4: "/images/project-4.jpg",
  project5: "/images/project-5.jpg",
  project6: "/images/project-6.jpg",
  logoMark: "/brand/logo-mark.png?v=3",
  logoFull: "/brand/logo-full.png",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export const highlights = [
  {
    title: "Refined Craft",
    body: "Precision millwork, clean lines, and finishes that feel intentional in every room.",
  },
  {
    title: "Clear Process",
    body: "Transparent timelines, thoughtful material guidance, and communication you can trust.",
  },
  {
    title: "Tailored Design",
    body: "Layouts and details shaped around how you cook, bathe, and live at home.",
  },
  {
    title: "Lasting Quality",
    body: "Durable materials and careful installation built for daily use and lasting beauty.",
  },
] as const;

export const whyUs = [
  {
    title: "Design with intent",
    body: "Every cabinet line, fixture, and surface is chosen to balance beauty with how you actually use the space.",
  },
  {
    title: "Build with care",
    body: "From demolition to final polish, our team protects your home and delivers meticulous workmanship.",
  },
  {
    title: "Elevate the everyday",
    body: "We create kitchens and baths that feel calm, luminous, and distinctly yours — not generic showrooms.",
  },
] as const;

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    summary:
      "Full kitchen renovations that blend function, light, and refined material choices.",
    description:
      "We reimagine your kitchen from layout through finish — optimizing flow, storage, and light while selecting cabinetry, surfaces, and appliances that suit your lifestyle and taste.",
    image: images.kitchen,
    points: [
      "Layout planning and space optimization",
      "Cabinetry, islands, and storage systems",
      "Appliance coordination and finishing details",
    ],
  },
  {
    slug: "bathroom-renovation",
    title: "Bathroom Renovation",
    summary:
      "Spa-calm baths with precise tile work, elegant fixtures, and lasting comfort.",
    description:
      "Transform cramped or dated bathrooms into serene retreats. We handle plumbing coordination, waterproofing, tile, vanities, and fixtures with a focus on clean lines and durable performance.",
    image: images.bathroom,
    points: [
      "Full gut renovations and refresh updates",
      "Shower systems, vanities, and lighting",
      "Waterproofing and moisture-smart detailing",
    ],
  },
  {
    slug: "custom-cabinetry",
    title: "Custom Cabinetry",
    summary:
      "Bespoke cabinets and millwork crafted for kitchens, baths, and storage zones.",
    description:
      "Custom cabinetry elevates both beauty and function. We design and install tailored millwork — from kitchen runs and islands to bathroom vanities and built-in storage.",
    image: images.cabinetry,
    points: [
      "Custom kitchen and bath millwork",
      "Hardware, finishes, and soft-close details",
      "Built-ins that maximize every inch",
    ],
  },
  {
    slug: "countertops-surfaces",
    title: "Countertops & Surfaces",
    summary:
      "Stone, quartz, and premium surfaces that anchor the room with quiet luxury.",
    description:
      "The right surface defines the room. We help you select and install countertops and feature surfaces that balance durability, maintenance, and a refined visual presence.",
    image: images.countertops,
    points: [
      "Quartz, marble, and natural stone options",
      "Precise templating and seamless installs",
      "Backsplashes and feature surfaces",
    ],
  },
  {
    slug: "tile-flooring",
    title: "Tile & Flooring",
    summary:
      "Patterned tile, clean grout lines, and flooring that grounds the renovation.",
    description:
      "From statement shower walls to quiet underfoot flooring, our tile and flooring work is exacting — aligned patterns, crisp edges, and finishes that hold up beautifully over time.",
    image: images.tile,
    points: [
      "Floor, wall, and shower tile installations",
      "Pattern layouts and feature walls",
      "Durable flooring for kitchens and baths",
    ],
  },
  {
    slug: "fixtures-lighting",
    title: "Fixtures & Lighting",
    summary:
      "Faucets, hardware, and layered lighting that complete the polished look.",
    description:
      "The finishing layer matters. We specify and install fixtures and lighting that elevate the space — brass, matte black, chrome, and warm layered illumination.",
    image: images.fixtures,
    points: [
      "Faucets, showers, and bath hardware",
      "Ambient, task, and accent lighting plans",
      "Cohesive finishes across the room",
    ],
  },
];

export const projects = [
  {
    title: "Calacatta Kitchen Suite",
    location: "West Vancouver, B.C.",
    category: "Kitchen",
    image: images.project1,
  },
  {
    title: "Spa Primary Bath",
    location: "Vancouver, B.C.",
    category: "Bathroom",
    image: images.project2,
  },
  {
    title: "Walnut Island Kitchen",
    location: "Burnaby, B.C.",
    category: "Kitchen",
    image: images.project3,
  },
  {
    title: "Marble Powder Room",
    location: "North Vancouver, B.C.",
    category: "Bathroom",
    image: images.project4,
  },
  {
    title: "Open Concept Remodel",
    location: "Surrey, B.C.",
    category: "Full Renovation",
    image: images.project5,
  },
  {
    title: "Brass & Stone Bath",
    location: "Coquitlam, B.C.",
    category: "Bathroom",
    image: images.project6,
  },
];

export const testimonials = [
  {
    name: "Elena Vasquez",
    role: "Homeowner, West Vancouver",
    quote:
      "Our kitchen feels completely transformed — luminous, calm, and built for how we actually cook. The team was precise from the first material meeting to the final walkthrough.",
  },
  {
    name: "James Okonkwo",
    role: "Homeowner, Vancouver",
    quote:
      "They turned a dated primary bath into a spa we use every day. Clean communication, beautiful tile work, and finishes that still look new months later.",
  },
  {
    name: "Priya Nair",
    role: "Homeowner, Burnaby",
    quote:
      "Pacific Kitchen & Bath delivered a renovation that feels custom without being flashy. Thoughtful cabinetry, perfect countertops, and a process we trusted.",
  },
];

export const serviceOptions = services.map((s) => s.title);
