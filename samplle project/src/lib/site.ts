export const site = {
  name: "Pacific Green Landscaping",
  shortName: "Pacific Green",
  tagline: "Design · Build · Maintain",
  description:
    "Pacific Green Landscaping designs, builds, and maintains stunning outdoor spaces across British Columbia — with craftsmanship you can trust.",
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
  hero: "/images/hero.jpg",
  garden: "/images/garden.jpg",
  driveway: "/images/driveway.jpg",
  lawn: "/images/lawn.jpg",
  retaining: "/images/retaining.jpg",
  turf: "/images/turf.jpg",
  topsoil: "/images/topsoil.jpg",
  fence: "/images/fence.jpg",
  concrete: "/images/concrete.jpg",
  gravel: "/images/gravel.jpg",
  patio: "/images/patio.jpg",
  about: "/images/about.jpg",
  contact: "/images/contact.jpg",
  modernYard: "/images/modern-yard.jpg",
  backyard: "/images/backyard.jpg",
  entry: "/images/entry.jpg",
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
    title: "Fair Pricing",
    body: "Quality hardscaping and landscaping at competitive, transparent rates.",
  },
  {
    title: "Expert Team",
    body: "Skilled hands dedicated to crafting outdoor spaces that last.",
  },
  {
    title: "Custom Solutions",
    body: "Designs that elevate beauty while protecting your property investment.",
  },
  {
    title: "Client First",
    body: "Personalized attention from first conversation to final walkthrough.",
  },
] as const;

export const whyUs = [
  {
    title: "Expertise & Experience",
    body: "Years of industry experience bring knowledge, creativity, and precision to every project.",
  },
  {
    title: "Customized Solutions",
    body: "We tailor each outdoor space to your vision, lifestyle, and property.",
  },
  {
    title: "Sustainable Practices",
    body: "Eco-conscious methods and materials that look beautiful and respect the land.",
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
    slug: "paver-stone-driveways",
    title: "Paver Stone Driveways",
    summary:
      "Durable, elegant driveways designed for longevity and curb appeal.",
    description:
      "Enhance your entrance with a precision-installed paver stone driveway. We focus on proper base preparation, drainage, and pattern layout so your driveway stays beautiful through every B.C. season.",
    image: images.driveway,
    points: [
      "Custom patterns and colour blends",
      "Proper base and drainage installation",
      "Long-lasting curb appeal",
    ],
  },
  {
    slug: "sod-installation",
    title: "Sod Installation",
    summary:
      "Instant transformation with lush, healthy sod installed the right way.",
    description:
      "Turn bare soil into a vibrant lawn quickly. Our sod installation includes grading, soil prep, and careful laying so your new grass establishes evenly and looks full from day one.",
    image: images.lawn,
    points: [
      "Premium turf varieties",
      "Soil preparation and grading",
      "Fast, clean installation",
    ],
  },
  {
    slug: "retaining-walls",
    title: "Retaining Walls",
    summary:
      "Structural walls that add stability, definition, and refined style.",
    description:
      "Whether you need to manage a slope or create layered garden rooms, our retaining walls combine engineered strength with clean design that fits your landscape.",
    image: images.retaining,
    points: [
      "Block, stone, and timber options",
      "Slope and drainage solutions",
      "Functional outdoor structure",
    ],
  },
  {
    slug: "turf-installation",
    title: "Turf Installation",
    summary:
      "Low-maintenance evergreen lawns that stay green year-round.",
    description:
      "Artificial turf is ideal for busy households and high-traffic yards. We install high-quality turf with proper drainage and a natural finish that looks soft and realistic.",
    image: images.turf,
    points: [
      "Pet- and family-friendly options",
      "Excellent drainage systems",
      "Year-round green with less upkeep",
    ],
  },
  {
    slug: "topsoil",
    title: "Topsoil",
    summary:
      "Nutrient-rich soil delivery and placement for healthier gardens and lawns.",
    description:
      "Give plants and turf the foundation they need. We supply and place quality topsoil suited to lawns, beds, and new planting areas across your property.",
    image: images.topsoil,
    points: [
      "Screened, quality topsoil",
      "Delivery and placement",
      "Ideal for lawns and garden beds",
    ],
  },
  {
    slug: "fences",
    title: "Fences",
    summary:
      "Privacy, security, and style with expertly crafted fencing.",
    description:
      "From classic wood privacy fences to durable metal and low-maintenance vinyl, we build fencing that defines your property and complements your landscape design.",
    image: images.fence,
    points: [
      "Wood, metal, and vinyl options",
      "Gates and custom details",
      "Privacy and boundary solutions",
    ],
  },
  {
    slug: "concrete-slabs",
    title: "Concrete Slabs",
    summary:
      "Strong foundations for patios, walkways, and outdoor living spaces.",
    description:
      "Precision-poured concrete slabs create durable surfaces for patios, sheds, walkways, and more — finished cleanly and built to handle daily use.",
    image: images.concrete,
    points: [
      "Patios, pads, and walkways",
      "Accurate forming and finishing",
      "Durable all-season performance",
    ],
  },
  {
    slug: "gravel",
    title: "Gravel",
    summary:
      "Reliable gravel delivery and installation for driveways and pathways.",
    description:
      "We provide fast gravel delivery and professional installation for well-drained driveways, pathways, and landscaping surfaces that hold up under weather and traffic.",
    image: images.gravel,
    points: [
      "Driveways and pathways",
      "Delivery and professional install",
      "Durable, well-drained surfaces",
    ],
  },
];

export const projects = [
  {
    title: "Modern Front Yard Refresh",
    location: "Surrey, B.C.",
    category: "Residential",
    image: images.modernYard,
  },
  {
    title: "Paver Driveway & Entry",
    location: "Burnaby, B.C.",
    category: "Hardscape",
    image: images.driveway,
  },
  {
    title: "Backyard Lawn Transformation",
    location: "Coquitlam, B.C.",
    category: "Sod & Turf",
    image: images.lawn,
  },
  {
    title: "Retaining Wall Garden Rooms",
    location: "North Vancouver, B.C.",
    category: "Structure",
    image: images.garden,
  },
  {
    title: "Privacy Fence & Gate",
    location: "Langley, B.C.",
    category: "Fencing",
    image: images.fence,
  },
  {
    title: "Patio Slab & Outdoor Living",
    location: "New Westminster, B.C.",
    category: "Concrete",
    image: images.patio,
  },
];

export const testimonials = [
  {
    name: "Hassan Massri",
    role: "Homeowner, Surrey",
    quote:
      "I couldn’t be more pleased with the landscaping service we received. From start to finish, professionalism and attention to detail were exceptional. The result is a beautiful, low-maintenance lawn that looks fantastic all year round.",
  },
  {
    name: "Maya Chen",
    role: "Homeowner, Burnaby",
    quote:
      "Pacific Green transformed our front yard into something we are proud of. Clear communication, fair pricing, and clean workmanship every day on site.",
  },
  {
    name: "Hasan",
    role: "Homeowner, Surrey",
    quote:
      "His work is good and professional, and the price is reasonable.",
  },
];

export const serviceOptions = services.map((s) => s.title);
