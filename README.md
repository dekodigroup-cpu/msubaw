# msubaw.com

An exact rebuild of the MSU Black Alumni Weekend site as it stood in December 2026, with richer scroll animation. Next.js 16, plain CSS, deployed on Vercel. Nothing loads from the old site or its host.

```bash
npm install
npm run dev
```

| Path | What it holds |
|---|---|
| `app/page.tsx` | Home page |
| `app/msu-black-alumni/` | 2024 gallery (800 photos, recap video) |
| `app/msu-baw-2022/` | 2022 gallery (309 photos, recap video) |
| `components/ContactForm.tsx` | Stay Connected form |
| `app/globals.css` | All styling, measured from the original. Motion is at the end |
| `lib/site.ts` | Menu, links and contact address |
| `lib/media.json` | Gallery order, sizes and crop positions |
| `public/media/<year>/` | `NNN.jpg` original photo, `NNN-t.webp` tile |
| `assets/originals/` | Untouched logo and banner files |

The 2026 gallery stays at gallery.dekodi.com and is only linked.

## Contact form

The Stay Connected form posts to [formsubmit.co](https://formsubmit.co). Messages go to demo@dekodi.io with a copy to MStateBAW@gmail.com. Both are set in `FORM` in `lib/site.ts`.

The main address must be activated once, from the email FormSubmit sends to it after the first submission. Until then visitors see an error with a link to email instead. Changing the main address means activating again.

## Differences from the original

- `/contact` was an error page with another company's logo. It now opens the Stay Connected form.
- The error page carries the Black Alumni logo.
- The tablet menu listed 2024 twice. The second item now goes to 2022.
- 2022 tile 297 was a broken image. It uses the surviving copy of the same photo.
