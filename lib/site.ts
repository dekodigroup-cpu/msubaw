export const SITE_URL = "https://www.msubaw.com";
export const GALLERY_2026 = "https://gallery.dekodi.com/-baw2026/gallery";
export const FACEBOOK = "https://facebook.com/msubaw";
export const INSTAGRAM = "https://instagram.com/msublackalumni";
export const EMAIL = "MStateBAW@gmail.com";
/** Stay Connected form, delivered by formsubmit.co. `to` must be activated once from its inbox.
 *  `to` may also be the private alias FormSubmit sends after activation. */
export const FORM = { to: "demo@dekodi.io", cc: EMAIL };
export const NAV = [
  { label: "MSU BLACK ALUMNI", href: "/" },
  { label: "MSU BAW 2026", href: GALLERY_2026 },
  { label: "MSU BAW 2024", href: "/msu-black-alumni" },
  { label: "MSU BAW 2022", href: "/msu-baw-2022" },
];
const card = [{ url: "/media/site/social-card.jpg", width: 1200, height: 630, alt: "Mississippi State University Black Alumni Weekend" }];
export function meta(title: string, path: string, description?: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website" as const, url: path, title, description, images: card },
    twitter: { card: "summary" as const, title, description, images: card },
  };
}
