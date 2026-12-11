export const SITE_URL = "https://www.cornelianinteriors.com";

export const SEO_DEFAULTS = {
  siteName: "Cornelian Executive Interiors",
  title: "Interior Designers in Noida | Cornelian Executive Interiors",
  description: "Luxury interior designers in Noida & NCR. Turnkey interiors, bespoke furniture, modular kitchens & CHIITRA wall art. Book a free design consultation.",
  keywords: "Interior designers in Noida, Modular kitchen Noida, Custom furniture NCR, Luxury interiors India, Interior design Noida, Custom cabinets Noida",
  ogImage: `${SITE_URL}/og-image.jpg`,
  twitterHandle: "@world_cornelian",
} as const;

export const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Interior Designers in Noida | Cornelian Executive Interiors",
    description: "Luxury interior designers in Noida & NCR — turnkey interiors, bespoke furniture, modular kitchens & CHIITRA wall art. Book a free design consultation.",
  },
  "/projects": {
    title: "Our Projects | Interior Design Portfolio | Cornelian Interiors Noida",
    description: "Explore our portfolio of luxury residential and commercial interiors in Noida and Greater Noida. Interior design projects by Cornelian Executive Interiors.",
  },
  "/showcase": {
    title: "3D Walkthrough | Interior Design Showcase | Cornelian Interiors",
    description: "Take an immersive room-by-room 3D walkthrough of a signature Cornelian residence. Interior design & build in Noida, NCR by Cornelian Executive Interiors.",
  },
  "/services": {
    title: "Interior Design & Build Services | Noida | Cornelian Interiors",
    description: "Interior designing, construction, renovation, customized furniture, modular wardrobe & kitchen, home automation. Full-service interior design in Noida, NCR.",
  },
  "/about": {
    title: "About Us | Cornelian Executive Interiors | Noida",
    description: "Founded 2020 in Noida. Trust, transparency, quality. Luxury interior design & build. Classical beauty meets modern living.",
  },
  "/contact": {
    title: "Contact | Cornelian Executive Interiors | Noida",
    description: "Get in touch with Cornelian Executive Interiors, Noida. Phone, email, Instagram. Start your interior design project across Delhi NCR.",
  },
  "/blog": {
    title: "Interior Design Insights — Noida & NCR | Cornelian",
    description: "Specification-first interior design guides for Noida & NCR — water, power, air, materials, process and bespoke CHIITRA art. From real site experience.",
  },
  "/custom-order": {
    title: "Design Your Cabinet | Custom Furniture Order | Cornelian Interiors",
    description: "Hassle-free custom furniture. Console & modular cabinets. Your size, your style. Upload reference images. Doorstep delivery in NCR.",
  },
  "/faridabad": {
    title: "Interior Designers in Faridabad | Cornelian Executive Interiors",
    description:
      "Interior designers based in Faridabad, Haryana. Corporate fit outs, turnkey homes and bespoke furniture across Faridabad, Ballabgarh and NCR. Call +91 97201 30734.",
  },
  "/custom-furniture": {
    title: "Custom Furniture | Console & Cabinet | Cornelian Executive Interiors",
    description: "Bespoke console and modular cabinets. Your size, your style. Upload inspiration, choose dimensions and finish. Direct delivery in NCR.",
  },
  "/chiitra": {
    title: "CHIITRA by Cornelian | Bespoke Wall Art & Wall Painting",
    description: "Customizable luxury wall art and wall painting. Upload reference, choose size and frame. CHIITRA by Cornelian Executive Interiors.",
  },
};

export function getSeoForPath(pathname: string): { title: string; description: string } {
  const normalized = pathname.replace(/\/$/, "") || "/";
  const exact = ROUTE_SEO[normalized];
  if (exact) return exact;
  if (normalized.startsWith("/projects/")) return ROUTE_SEO["/projects"];
  if (normalized.startsWith("/blog/")) return ROUTE_SEO["/blog"];
  if (normalized.startsWith("/faridabad")) return ROUTE_SEO["/faridabad"];
  if (normalized.startsWith("/custom-furniture")) return ROUTE_SEO["/custom-furniture"];
  if (normalized.startsWith("/chiitra")) return ROUTE_SEO["/chiitra"];
  return { title: SEO_DEFAULTS.title, description: SEO_DEFAULTS.description };
}
