export type IconKind = "sofa" | "bed" | "dining" | "wardrobe" | "office" | "custom";

export const categories: { name: string; blurb: string; icon: IconKind; image?: string }[] = [
  { name: "Sofas", image: "/images/products/l-shaped-sofa.jpg", blurb: "Sofa sets, L-shapes and recliners", icon: "sofa" },
  { name: "Beds", image: "/images/products/platform-bed.jpg", blurb: "Beds with storage and headboards", icon: "bed" },
  { name: "Dining Sets", image: "/images/products/solid-wood-dining-set.jpg", blurb: "Tables and chairs for every family size", icon: "dining" },
  { name: "Wardrobes", image: "/images/products/sliding-door-wardrobe.jpg", blurb: "Sliding and hinged wardrobes", icon: "wardrobe" },
  { name: "Office Furniture", image: "/images/products/executive-office-desk.jpg", blurb: "Desks, chairs and workstations", icon: "office" },
  { name: "Custom-Made", image: "/images/products/custom-sideboard.jpg", blurb: "Built to your size and design", icon: "custom" },
];
// To use a real photo: add  image: "/images/categories/sofas.jpg"  to an entry above.
