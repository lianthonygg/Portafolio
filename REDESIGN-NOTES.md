# Portfolio redesign v2

## What changed
- Replaced the image-background landing page with a bilingual dark editorial portfolio.
- Added an EN/ES switch (English is the default).
- Added immersive motion using the already-installed Framer Motion dependency, with reduced-motion support.
- Added case-study routes for Ultra Technick, VitalCuba and Qvazo Market.
- Added project statuses that reflect the Fluqore project pages: Ultra Technick is live, VitalCuba is in closed testing, and Qvazo Market is in development.
- Removed unsupported vanity counters.
- Updated metadata and fixed the site to a dark visual system.

## Content source
Project descriptions, challenge/solution framing, listed features, project status and explicitly published technologies were adapted from:
- https://www.fluqore.com/proyectos/ultra-technick
- https://www.fluqore.com/proyectos/vitalcuba
- https://www.fluqore.com/proyectos/qvazo-market

No specific framework or infrastructure stack is claimed for Qvazo Market because its public case study does not publish those details.

## Before deploying
1. Run `pnpm install`.
2. Run `pnpm build` and resolve any environment-specific issues.
3. Confirm that the three external project preview images remain publicly accessible; they are loaded from Fluqore's public image endpoint.
4. Verify the NUXXO role wording and the exact dates before adding dates to the experience timeline.
5. Check mobile layouts and the external project links.
