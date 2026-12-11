import type { IconKind } from "./categories";

export type Product = {
  name: string;
  category: string;
  icon: IconKind;
  description: string;
  image?: string; // e.g. "/images/products/modular-sofa-set.jpg"
  tag?: "New" | "Bestseller";
};

// Edit names and descriptions freely. To add a product, copy one block and
// upload its photo to public/images/products/. Add tag: "Bestseller" or "New" to show a badge.
export const products: Product[] = [
  { name: "Modular Sofa Set", category: "Sofas", icon: "sofa", description: "Cream and navy sofa with a chaise end and matching cushions.", image: "/images/products/modular-sofa-set.jpg" },
  { name: "L-Shaped Sofa", category: "Sofas", icon: "sofa", description: "Deep corner sofa with a chaise, ideal for family living rooms.", image: "/images/products/l-shaped-sofa.jpg" },
  { name: "Recliner Sofa", category: "Sofas", icon: "sofa", description: "Soft-touch recliner with a chaise and cup-holder console.", image: "/images/products/recliner-sofa.jpg" },
  { name: "Rattan Accent Chair", category: "Sofas", icon: "sofa", description: "Solid wood frame with a woven rattan back and soft cushion.", image: "/images/products/rattan-accent-chair.jpg" },
  { name: "Platform Bed", category: "Beds", icon: "bed", description: "Low, wide wooden platform bed with a clean, modern look.", image: "/images/products/platform-bed.jpg" },
  { name: "Storage Bed with Drawers", category: "Beds", icon: "bed", description: "Upholstered headboard with smooth pull-out drawers underneath.", image: "/images/products/storage-bed-with-drawers.jpg" },
  { name: "Storage Bed with Headboard Shelf", category: "Beds", icon: "bed", description: "Wooden bed with under-bed drawers and a built-in headboard shelf.", image: "/images/products/storage-bed-with-headboard.jpg" },
  { name: "Solid Wood Dining Set", category: "Dining Sets", icon: "dining", description: "Solid wood table with cushioned chairs, great for family meals.", image: "/images/products/solid-wood-dining-set.jpg" },
  { name: "Oval Dining Table Set", category: "Dining Sets", icon: "dining", description: "Oval walnut-finish table with comfortable upholstered chairs.", image: "/images/products/oval-dining-table-set.jpg" },
  { name: "Wardrobe with Vanity Mirror", category: "Wardrobes", icon: "wardrobe", description: "Tall wardrobe with drawers, lit shelves and a dressing mirror.", image: "/images/products/wardrobe-with-vanity-mirror.jpg" },
  { name: "Sliding Door Wardrobe", category: "Wardrobes", icon: "wardrobe", description: "Smooth sliding doors with open shelves and pull-out drawers.", image: "/images/products/sliding-door-wardrobe.jpg" },
  { name: "Sliding Wardrobe with Mirror", category: "Wardrobes", icon: "wardrobe", description: "Two-tone sliding wardrobe with loft storage and a lit mirror.", image: "/images/products/sliding-wardrobe-with-mirror.jpg" },
  { name: "Executive Office Desk", category: "Office Furniture", icon: "office", description: "Spacious executive desk with a side unit and fluted front panel.", image: "/images/products/executive-office-desk.jpg" },
  { name: "Executive Desk with Shelves", category: "Office Furniture", icon: "office", description: "Large office desk with lit front panel and matching storage wall.", image: "/images/products/executive-desk-with-shelves.jpg" },
  { name: "Custom Sideboard with Mirrors", category: "Custom-Made", icon: "custom", description: "Made-to-size wooden sideboard with storage and slim wall mirrors.", image: "/images/products/custom-sideboard.jpg" },
];
