# Premium Service Details Page

## Goal
Create a cinematic wedding photography details page that feels like a luxury editorial, while preserving U.B Capture’s existing logo, black/gold visual language, light/dark theme support, and 25px button radius.

## What will be built
- Add a dedicated `/services/$service` page, initially populated for Wedding Photography.
- Link the existing Wedding service cards and service-page calls to the new details page.
- Build a cinematic 3–5 image service slider with crossfades, restrained Ken Burns movement, auto-play, hover pause, manual controls, and gold progress markers.
- Add the editorial introduction, staggered copy reveals, service highlights, immersive image story, vertical experience timeline, asymmetric gallery, conversion section, and three related services.
- Add a desktop sticky sidebar with all requested service categories, active-service treatment, consultation action, and WhatsApp action.
- Convert the sidebar service list into a horizontal mobile menu and move consultation actions beneath the introduction on smaller screens.
- Keep all content readable in both themes, with cinematic sections remaining intentionally dark and theme-aware controls elsewhere.

## Interaction and responsive behavior
- Desktop uses an approximately 3:1 content/sidebar split with the sidebar fixed within the scrolling content area.
- Mobile uses a single-column flow, full-width slider, touch-friendly controls, and lower-intensity motion.
- Scroll effects use the existing reveal system plus focused image reveal, scale, and parallax treatments, all respecting reduced-motion preferences.
- WhatsApp opens with the requested prefilled consultation message using the existing configurable business number.

## Technical details
- Create the dynamic TanStack route with exact file-route naming and route-specific title, description, Open Graph, Twitter card, and canonical metadata.
- Add reusable service-detail data and UI components rather than duplicating the existing services page.
- Reuse bundled photography assets and the current semantic color tokens; add only role-based styling tokens/utilities where required.
- Preserve current navigation, footer, theme persistence, accessibility labels, keyboard behavior, image dimensions, and lazy loading.

## Validation
- Verify the new page at desktop and mobile sizes in both light and dark themes.
- Check slider controls, pause behavior, service navigation, WhatsApp link, sticky behavior, horizontal mobile menu, reduced-motion fallback, console errors, and the latest preview build result.
