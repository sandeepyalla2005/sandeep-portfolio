# Sandeep Yalla — The Creative Intelligence

Handcrafted, light-theme editorial personal portfolio built with **React + Vite + TypeScript**, Tailwind CSS, Framer Motion, Three.js / React Three Fiber, Lenis, and Lucide React.

## Verified Assets Included

- `public/assets/Sandeep_Yalla_Resume.pdf` (copied from supplied workspace resume)
- `public/assets/parul-logo.png` (Parul University logo)
- `public/assets/projects/cloudweaver-*.png` (real Cloudweaver UI, diagram, Terraform, validation, and cost screenshots)
- `public/assets/projects/digital-twin-*.jpg` (real OpenCV Demo Mode room analysis & modern style preview)

## Editable Fields (`src/data/portfolioData.ts`)

- `SITE_META.profileImage`: add your real portrait photograph path (no AI portrait generated)
- `SOCIAL_LINKS`: add verified GitHub & LinkedIn URLs (`email` is pre-filled from resume)
- `PROJECTS`: add verified GitHub URLs, live demo URLs, and additional screenshots
- `CERTIFICATIONS`: add credential links or scanned certificate images
- `TESTIMONIALS`: add genuine endorsements to enable the interactive carousel
- `CONTACT_CONFIG.formEndpoint`: set a Formspree/API endpoint for direct form POST submission (defaults honestly to opening a pre-filled `mailto:` email)

## Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

Deploy directly to Vercel (`vercel.json` included).
