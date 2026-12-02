# Project memory

## Product intent & audience

- Personal developer portfolio website for a software engineer.
- Audience: recruiters, hiring managers, peers.
- Beginner-friendly codebase the owner can easily edit with their own details.

## Brand personality & voice

- Professional, premium, minimal software-engineer portfolio — not a generic template.
- Confident but restrained; avoids clutter and excessive animation.

## Visual design & UX direction

- Dark theme: black/charcoal background with subtle glowing accent (green by default, changeable in theme settings).
- Modern typography, generous spacing.
- Smooth scrolling; gentle scroll-reveal animations on each section.
- Subtle hover effects on cards, links, buttons.
- Fully responsive (mobile hamburger menu, tablet, desktop).
- Layout patterns: sticky nav, hero with name/role/intro/buttons, categorized skills, project cards with GitHub + live-demo links, timeline-style experience, education, achievements & certifications, contact with email/GitHub/LinkedIn, footer with social links.
- Inline GitHub/LinkedIn SVG icons used because installed icon library version lacks brand icons.

## Decisions, constraints & rationale

- Stack: React (JavaScript), Tailwind CSS, Vite.
- Static-content site — no database; all editable content centralized in `src/data/portfolio.js` (clearly commented placeholders).
- Resume: place PDF at `public/resume.pdf`.
- Achievements and work experience kept as placeholders only — no invented facts.
- Accent color configurable in one theme location.
- Reusable section components with a shared scroll-reveal hook and section wrapper.

## Open questions & assumptions

- Accent color assumed green from initial build; owner may prefer another.
- Placeholder content is generic and must be replaced by the owner before deployment.
- No `.bolt/prompt` exists yet; no global user instructions to reference.