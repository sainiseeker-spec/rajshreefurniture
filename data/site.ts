export const site = {
  name: "Rajshree Furniture",
  short: "RSF",
  tagline: "Furniture crafted for the way you live",
  description:
    "Rajshree Furniture, Sirsi Road, Panchyawala, Jaipur. Sofas, beds, dining sets, wardrobes, office furniture and custom-made pieces. Visit our showroom or WhatsApp us.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rajshree-furniture.vercel.app",
  phoneDisplay: "+91 95097 20794",
  phoneTel: "+919509720794",
  whatsapp: "919509720794",
  address: {
    street: "Sirsi Road, Panchyawala",
    city: "Jaipur",
    region: "Rajasthan",
    country: "IN",
    line: "Sirsi Road, Panchyawala, Jaipur, Rajasthan",
  },
  hours: {
    label: "9:00 AM – 8:00 PM",
    opens: "09:00",
    closes: "20:00",
    // Edit if the showroom is closed on any day.
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
  mapQuery: "Rajshree Furniture, Sirsi Road, Panchyawala, Jaipur",
  // Exact pin of the showroom on Google Maps
  geo: { lat: 26.922939, lng: 75.7203011 },
  mapShareLink: "https://maps.app.goo.gl/dbu9qEKZ6UqhZVj66",
  // Paste full profile URLs to show the icons in the footer. Leave "" to hide.
  social: { instagram: "", facebook: "", youtube: "" },
  about: [
    "Rajshree Furniture is a furniture showroom on Sirsi Road in Panchyawala, Jaipur. Come in, sit on the sofas, open the wardrobes and see the finish in person before you decide.",
    "Whether you are furnishing a whole home or replacing a single piece, we help you pick furniture that fits your space, your budget and your taste, and we can make it to your size when you need something special.",
  ],
};

export const waLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;

export const mapEmbedSrc = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`;
