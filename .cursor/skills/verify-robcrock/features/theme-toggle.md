# Theme toggle

Theme toggle switches the site between the light theme and the dark theme.

## Sub-features

- `theme-light` shows the light theme when the page opens.
- `theme-dark` switches to the dark theme from the toggle.
- `theme-return` switches back to light from dark.

## How to get to it (user POV)

- Open any page.
- Activate the button named Toggle theme in the header.

## Driving it with verify-robcrock

Preconditions:

- `doctor` prints `"ok": true`.
- The page shows a button named Toggle theme.
- The theme is not forced, so that button can change the html class.

- **Record light.** Run `node .cursor/skills/verify-robcrock/verify-robcrock.mjs screenshot / --theme light --out .cursor/skills/verify-robcrock/artifacts/theme/light.png`. The JSON `theme.theme` is `light` and `theme.via` is `already`. The PNG is the light page.
- **Switch to dark.** Run `node .cursor/skills/verify-robcrock/verify-robcrock.mjs toggle-theme --route /`. The JSON `before` and `after` values differ, and `after` is `dark`.
- **Capture dark.** Run `node .cursor/skills/verify-robcrock/verify-robcrock.mjs screenshot / --theme dark --out .cursor/skills/verify-robcrock/artifacts/theme/dark.png`. The JSON `theme.theme` is `dark` and `theme.via` is `toggle`.
- **Unmet precondition.** The button is not on the page. `toggle-theme`, `screenshot --theme dark`, and `snapshot --theme dark` exit 1 and name the missing button. That failure is the result. Do not mark the feature passed.

## Gotchas

- `ThemeSwitcher` from `src/shared/theme/theme-switcher.tsx` renders once, in `src/shared/layout/header.tsx`. It sits outside `motion.header`, so it stays on screen and clickable on `/` while the hero hides the header bar. Its accessible name is Toggle theme, from `aria-label`.
- `ThemeProvider` sets `defaultTheme` to `system` and forces no theme. A click on the button changes the html class between `light` and `dark`. The button stores that explicit choice in localStorage, so a reload keeps it.
- With no stored choice, the page follows the browser color scheme. The CLI browser uses the Playwright default, which is light, so every command opens on light.
- Dark CSS under the `.dark` class is present in `src/app/globals.css`. Adding that class from the browser console is not the reader path. The CLI refuses to do it.
- `screenshot --theme light` passes because the page is already light. That does not prove the toggle.
- `screenshot --theme dark` clicks Toggle theme and then captures the page. The pointer can remain on the button, so the button shows its accent hover. The page theme is still the proof.
- `theme-return` is a second click on the same page. Each CLI command opens a new browser, so these steps do not show the return to light.
