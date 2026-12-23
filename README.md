# Chemmal-Cubes

React, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Lenis, React Three Fiber, Motion (Framer Motion).

    npm install
    npm run dev        # local preview
    npm run build      # finished site in dist/

Upload the contents of `dist/` to any static host (Cloudflare Pages, Hostinger, Vercel). Build command `npm run build`, output folder `dist`.

## Before going live
1. `src/lib/site.ts`: set `whatsapp` (country code first, digits only). Until then visitors have to choose the chat themselves.
2. Replace the six sample projects with real ones.
3. The enquiry form prepares a message and the visitor sends it by WhatsApp or email. To receive enquiries silently, post the same text to a form service or your CRM inside `submit()` in `src/sections/Contact.tsx`.

## Where to put final assets
| What | Where | Notes |
|---|---|---|
| Company details | `src/lib/site.ts` | email, phone, address, services |
| Project photographs | `public/img/<name>.webp` (1536 px) and `<name>-s.webp` (768 px) | then edit `PROJECTS` in `src/lib/site.ts` |
| Before and after | pairs named in `RENOVATIONS`, plus `before.webp` and `after.webp` for the scroll scene | take both from the same tripod position |
| Interiors and construction cards | `INTERIORS`, `CONSTRUCTION`, `BUILD_STAGES` in `src/lib/site.ts` | each image is used once on the site |
| Brand videos (or Higgsfield clips) | `public/video/` | names are set in `VIDEO`; prompts in `VIDEO-PROMPTS.md` |
| Fly-through | `public/seq/d000-d096.webp`, mobile `m000-m048.webp` | from any video: `ffmpeg -i tour.mp4 -vf "fps=12,scale=1152:-1" d%03d.webp`, start at 000, then set `COUNT` in `src/lib/frames.ts`; also replace `public/img/poster.webp` and `poster-m.webp` with the opening film's first frame |
| 3D model | `src/components/Cubes3D.tsx` | swap `<Model/>` for a `.glb` loaded with three's `GLTFLoader` |
| Logo | `src/components/ui.tsx`, `public/logo.svg` | redrawn from the supplied image; replace with the original vector if you have it |

## Page structure
`Stage` (hero and about, one camera move), `Services`, `Estate`, `Rentals`, `Interiors`, `Renovation`, `Construction`, `Projects`, `Why`, `Contact`.
Design tokens are at the top of `src/styles.css`. Visitors who prefer reduced motion get a still version of every scene.
Phones get their own portrait fly-through with half the frames, pre-rendered views of the 3D model (`public/img/cube-0` to `cube-5`), a swipe row for projects and no pointer effects.

Keep `public/credits.txt`: some furniture models in the renders need attribution.
