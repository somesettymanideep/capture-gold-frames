# Light and dark theme toggle

## What will change
- Add a sun/moon toggle to the desktop and mobile header.
- Make the light theme the default for first-time visitors.
- Remember the visitor’s selected theme between page visits.
- Add a refined light palette while preserving the current black-and-gold dark theme.
- Keep image-led hero areas cinematic and readable in both themes.

## Technical details
- Define separate semantic color tokens for light and dark modes.
- Apply the selected theme to the document root after the page loads, avoiding hydration issues.
- Update header, footer, form, and floating controls to use theme-aware surfaces.
- Verify the site on desktop and mobile, including theme persistence and menu behavior.
