import type { Category } from "@/lib/types";

export const siteConfig = {
  name: "Kiln & Hand",
  tagline: "Premium Pottery & Clay Tools for Makers",
  description:
    "Discover premium pottery tools, carving tools, cutting wires, trimming tools, wheel accessories, molds, texture stamps, and beginner kits. Free shipping on orders over $75.",
  url: "[PLACEHOLDER]",
  email: "[PLACEHOLDER]",
  phone: "[PLACEHOLDER]",
  address: {
    line1: "[PLACEHOLDER]",
    line2: "",
    city: "[PLACEHOLDER]",
    state: "[PLACEHOLDER]",
    zip: "[PLACEHOLDER]",
    country: "[PLACEHOLDER]",
  },
  company: {
    legalName: "[PLACEHOLDER]",
    state: "[PLACEHOLDER]",
  },
  shipping: {
    freeThreshold: 75,
    flatRate: 7.99,
    processingDays: "1-2 business days",
    deliveryDays: "3-7 business days",
  },
  returns: {
    windowDays: 7,
  },
  warranty: {
    electronics: "1 year",
    nonElectronics: "90 days",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
};

export const productCategories: Category[] = [
  {
    slug: "carving-tools",
    name: "Carving Tools",
    shortName: "Carving",
    description:
      "Precision carving and sculpting tools for detailed clay work. Shape, carve, and refine your pottery with professional-grade instruments.",
    icon: "Sparkles",
  },
  {
    slug: "cutting-wires",
    name: "Cutting Wires",
    shortName: "Wires",
    description:
      "Heavy-duty cutting wires and clay cutters for clean, precise cuts. Essential tools for every pottery studio.",
    icon: "Scissors",
  },
  {
    slug: "trimming-tools",
    name: "Trimming Tools",
    shortName: "Trimming",
    description:
      "Professional trimming and turning tools for perfect finishes. Shape foot rings, refine forms, and achieve clean lines.",
    icon: "Brush",
  },
  {
    slug: "wheel-accessories",
    name: "Wheel Accessories",
    shortName: "Wheel",
    description:
      "Enhance your throwing experience with bat systems, splash pans, and wheel attachments for pottery wheels.",
    icon: "Disc",
  },
  {
    slug: "molds",
    name: "Molds & Stamps",
    shortName: "Molds",
    description:
      "Drape molds, hump molds, and stamp sets for consistent forms and decorative textures in your ceramic work.",
    icon: "LayoutGrid",
  },
  {
    slug: "tool-storage",
    name: "Tool Storage",
    shortName: "Storage",
    description:
      "Organize and protect your pottery tools with specialized storage solutions, rolls, and organizers.",
    icon: "Briefcase",
  },
  {
    slug: "texture-stamps",
    name: "Texture Stamps",
    shortName: "Texture",
    description:
      "Create beautiful surface patterns with texture stamps, spheres, and rollers for unique clay decoration.",
    icon: "Stamp",
  },
  {
    slug: "beginner-kits",
    name: "Beginner Kits",
    shortName: "Kits",
    description:
      "Everything you need to start your pottery journey. Complete tool kits designed for beginners and students.",
    icon: "Package",
  },
];
