# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2026-12-14

### Fixed

- Cloudflare Workers deployment: added `wrangler.jsonc` with `assets.directory: "./dist"` and `404-page` not-found handling. Wrangler no longer runs its Astro auto-config during CI, so `npx wrangler deploy` uploads the built site successfully.
- Added `.wrangler/` to `.gitignore` to keep local Wrangler state out of version control.

[1.0.1]: https://github.com/arkaceananda/portfolio/releases/tag/v1.0.1

## [1.0.0] - 2026-12-14

### Added

- Claude-inspired light theme: cream canvas, ink text, coral primary CTAs, and dark navy surfaces. The existing dark theme is unchanged.
- Floating theme toggle (top-right FAB), removed from the desktop navbar and mobile dock.
- Newsreader display serif and JetBrains Mono, replacing Fraunces and DM Mono.
- Project mockup cards with platform-specific chrome (browser, terminal, phone, window) and an intentional placeholder until assets are supplied.
- Hero card parallax via CSS scroll-driven animations, with `prefers-reduced-motion` support.

### Changed

- Redesigned project cards: shorter mockup, larger serif title, tighter spacing, compact tech stack, feature highlight, and direct CTA row. Per-project accent colors no longer drive card styling.
- GitHub CTA card is now permanently locked: blurred background with a sharp lock icon and label that stays readable when active.
- About is merged into the hero as a single terminal session (`whoami` then `cat about.txt`); time is set once on load in `HH:MM` format with one blinking cursor.
- Terminal is scrollable with a scroll-state shadow affordance and uniform monospace typography.
- 96px section rhythm, 1200px max-width, editorial hero typography; nav and dock reduced to four items with About and FAQ kept in the footer.
- Desktop nav, mobile dock, sections, and 404 page updated to the new font tokens.

### Removed

- Standalone About section and its `scroll-reveal` CSS; the temporary `Reveal` island and unused font packages.
- `level` from the about profile, its type, and the terminal output.

[1.0.0]: https://github.com/arkaceananda/portfolio/releases/tag/v1.0.0

## [0.13.1] - 2026-11-30

### Changed

- Avatar LCP now uses responsive `srcset` (560w/1120w) with `sizes`, explicit dimensions, and `fetchpriority="high"`.
- Hobby photos recompressed to 480px/q60 (500 KB → 344 KB) with explicit dimensions, lazy loading, async decoding, and `fetchpriority="low"`.
- Hobby gallery renders a single image set per viewport: BounceCards only on desktop, native swipe strip on mobile, avoiding duplicate image downloads.

[0.13.1]: https://github.com/arkaceananda/portfolio/releases/tag/v0.13.1

## [0.13.0] - 2026-11-29

### Added

- Hobby gallery section with BounceCards on desktop and a swipeable native image strip on mobile.
- Ten hobby photos converted to WebP (~500 KB total) in `public/hobby/`.
- Hobby entry in desktop navigation and mobile dock.

### Changed

- Removed "Back to top" from the mobile dock (the floating bubble button remains).
- Replaced LinkedIn with Medium in social links and structured data (`sameAs`).

[0.13.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.13.0

## [0.12.0] - 2026-11-28

### Added

- About section with a short narrative bio and factual panel (data placeholders in `src/data/about.ts`).
- FAQ section at the bottom before Contact, using native `<details>` toggles; all items can be open at once.
- GitHub CTA card as the last carousel item, with a blurred lock treatment and a direct link to the GitHub profile.
- About and FAQ entries in desktop navigation and the mobile dock.

### Changed

- Projects icon now uses stacked folders; tooltips added via `title` attributes across navigation.
- Tighter spacing for mobile footer and dock.
- Carousel navigation is bounded at both ends, so the last GitHub card is reachable.
- Bio and FAQ copy written in Indonesian without naming a specific second language.

[0.12.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.12.0

## [0.11.2] - 2026-11-28

### Changed

- Added cache-busted asset URLs (`avatar-v2.webp`, `favicon-v2.png`, `favicon-v2.ico`, `og-image-v2.png`) and updated all references in the intro card, favicons, Open Graph, Twitter cards, and structured data.

[0.11.2]: https://github.com/arkaceananda/portfolio/releases/tag/v0.11.2

## [0.11.1] - 2026-11-27

### Changed

- Replaced the profile photo with `avatar.webp` (1200x1600, 180 KB); regenerated favicon and Open Graph image from it.
- Adjusted intro card framing so the subject sits further right, removed the redundant handle, and changed the status to "Junior Developer".
- Projects section description now covers mobile, web, and CLI work instead of Android only.

[0.11.1]: https://github.com/arkaceananda/portfolio/releases/tag/v0.11.1

## [0.11.0] - 2026-11-27

### Added

- `web` platform value for browser-based projects.
- Real project data: SIJAR (Android), BurjoOrder (web), and deepClean (CLI), replacing the sample projects.

### Changed

- Project modal shows a wider text column and a smaller preview; the preview area is omitted entirely when no media is available.
- Project descriptions are condensed into short overviews; full details remain in each project's GitHub README.

[0.11.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.11.0

## [0.10.3] - 2026-11-27

### Changed

- Rewrote `README.md`: project overview, features, tech stack, current structure, commands, project authoring guide, deployment, and versioning.

[0.10.3]: https://github.com/arkaceananda/portfolio/releases/tag/v0.10.3

## [0.10.2] - 2026-11-27

### Added

- Structured data (JSON-LD) with `Person` and `ProfilePage` schema: name, job title, URL, image, and `sameAs` links to GitHub and email.

[0.10.2]: https://github.com/arkaceananda/portfolio/releases/tag/v0.10.2

## [0.10.1] - 2026-11-27

### Changed

- Profile photo is loaded eagerly with `fetchpriority="high"` so it is discoverable as the LCP image.
- Theme toggle and mobile dock hydrate on idle instead of page load, keeping React/client runtime off the critical path.

[0.10.1]: https://github.com/arkaceananda/portfolio/releases/tag/v0.10.1

## [0.10.0] - 2026-11-27

### Added

- Non-mobile project support: `platform` field (mobile/desktop/cli), optional `previewImage`, `binaryUrl` and `binaryLabel`.
- Adaptive project preview: phone mockup for mobile videos, plain video/image for other platforms, placeholder when absent.
- APK and binary download buttons appear only when their URLs are set.

### Changed

- Project cards show an optional preview image and platform label.

### Fixed

- Hero no longer overflows horizontally on mobile: grid children use `min-w-0` so long terminal prompts can shrink.
- Terminal content wraps inside `<pre>` (`white-space: pre-wrap`), removing the inner horizontal scrollbar and clipped clock text.

[0.10.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.10.0

## [0.9.0] - 2026-11-27

### Added

- ProfileCard intro card (name, role, handle, status, Contact button) with tilt disabled.
- LightRays hero background with theme-aware grey rays.
- Theme toggle in the mobile dock.
- Security headers via `public/_headers`.

### Changed

- Replaced the WebGL Lanyard/FlipCard/Dither stack with lightweight CSS-based components.
- Replaced IconCloud with OrbitImages and FlickeringGrid with LightRays.
- Hero content is vertically centered and scrollable on mobile.

### Fixed

- Removed unused files and duplicate dependencies (`three`, `@types/three`, `framer-motion`).
- ESLint flat config uses `defineConfig`.

[0.9.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.9.0

## [0.7.0] - 2026-11-27

### Added

- Meta SEO lengkap: canonical, Open Graph, dan Twitter card di `BaseLayout.astro`.
- `og-image.png` (1200x630) dari foto Tsaritsa untuk preview WhatsApp/LinkedIn.
- Favicon custom (PNG + ICO) dari foto Tsaritsa.
- `sitemap.xml` otomatis via `@astrojs/sitemap`.
- Halaman 404.
- ESLint flat config + Prettier config dan script `bun run lint` / `bun run format`.

### Changed

- `site` di `astro.config.mjs` menggunakan domain final `https://arkaaceananda.my.id`.
- `.gitignore` diperluas untuk file environment dan log.

[0.7.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.7.0

## [0.6.0] - 2026-11-27

### Added

- Real Tsaritsa photo with a pre-computed dithered variant for the lanyard card back face.

### Changed

- Renamed `FooterTerminal` to `HeroTerminal` (the terminal lives in the hero).
- Terminal font enlarged to 18px with looser line height; lanyard hangs lower.
- Lanyard rendering optimized: antialias off, pixel ratio 1, fewer band samples and smaller card textures.

[0.6.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.6.0

## [0.5.0] - 2026-11-26

### Added

- Assembled `index.astro` with all sections and hydration directives.
- React Bits FlipCard and Lanyard components (lazy-loaded, `three`-based) with a toggleable intro card: plain photo on the front, dithered photo on the back, anchored right and draggable across the hero.
- Three-preview project carousel with blurred neighbors, keyboard/swipe navigation, and infinite looping.
- `BackToTop` floating bubble button (static Astro + vanilla script).
- Linux and GitHub tech icons; removed placeholder icons.

### Changed

- Hero shows the `whoami` terminal and an sr-only name heading; smooth anchor scrolling added with reduced-motion fallback.
- Tech stack uses OrbitImages with larger, theme-aware items.
- Terminal text stays at the top; mobile lanyard is sized larger and rendered above the intro.
- `dark:` variants mapped to `[data-theme="dark"]`; whoami text is green; social cards use a white surface with a GitHub icon.
- Lanyard render loop idles when still and caps pixel ratio at 1.5.

### Fixed

- Navigation menu no longer includes "Back to top" on desktop.

[0.5.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.5.0

## [0.4.1] - 2026-11-26

### Added

- Three sample projects with tech icons and a local demo video.

### Fixed

- Replaced the missing sample video URL with a local demo video.

[0.4.1]: https://github.com/arkaceananda/portfolio/releases/tag/v0.4.1

## [0.4.0] - 2026-11-26

### Added

- React Bits components via `shadcn add`: Dither, OrbitImages, and the Android phone mockup, with TypeScript declarations for the generated `.jsx` files.

[0.4.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.4.0

## [0.3.0] - 2026-11-26

[0.3.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.3.0

## [0.2.0] - 2026-11-26

### Added

- Eight React islands: `ThemeToggle` (controlled `AnimatedThemeToggler` with `data-theme` + `localStorage`), `Typewriter`, `HoverButton`, `HeroBackground` (`FlickeringGrid`, `aria-hidden`, reduced-motion aware), `TechStackSection` (`IconCloud`), `MobileDock` (`Dock` with icons and tooltips), `FooterTerminal` (`Terminal` with ticking clock), and `ProjectShowcase` (carousel, cards, modal, phone mockup).
- `useTypewriter` and `useReveal` hooks.

[0.2.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.2.0

## [0.1.0] - 2026-11-26

### Added

- Astro project with Bun and TypeScript strict, initialized from the Empty template.
- React (`@astrojs/react`) and Tailwind v4 (`@tailwindcss/vite`) integrations.
- shadcn CLI setup (`components.json`) with path alias `@/*` to `./src/*`.
- Seven Magic UI components copied via `shadcn add`: icon-cloud, terminal, animated-theme-toggler, flickering-grid, interactive-hover-button, dock, and shimmer-button.
- `BaseLayout.astro` with inline theme script (`data-theme` + `localStorage`, no flash, default dark), self-hosted fonts (Fraunces, Inter, DM Mono), and SEO meta tags.
- Shared types (`SocialLink`, `TechSkill`, `NavItem`, `Project`) and data files (`skills.ts`, `social.ts`, `navigation.ts`).
- Projects content collection with Zod schema in `src/content.config.ts`.
- Static Astro components: `Section`, `SectionHeader`, `NavBar`, `HeroSection`, `ContactSection`, and `Footer`.

### Changed

- Excluded `.vscode/` from version control.
- Pinned TypeScript 5 for `astro check` compatibility.

### Fixed

- Installed missing `@types/react`, `@types/react-dom`, and `class-variance-authority`.
- Expanded `cn()` utility to accept class-value objects (clsx-like behavior).
- Added `cursorBlink` and `fade-up` keyframes with `prefers-reduced-motion` handling.

[0.1.0]: https://github.com/arkaceananda/portfolio/releases/tag/v0.1.0
