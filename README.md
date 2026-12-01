# tarcad-energy-services

Overview:
Build a modern, corporate/technical website for Tarcad Energy Services, a Canadian-based drilling technology company. Tarcad delivers advanced, automated, data-driven well delivery for oil & gas and is transition-ready for geothermal. Use a dark industrial theme with Deep Energy Blue and High-Vis Yellow accents.

Design & Brand

Colors:

Deep Energy Blue #003B5C, High-Vis Yellow #FFD447, Graphite #2C2C2E, White Smoke #F5F7FA

Logo: hexagon with stylized drill spiral (use attached logo.svg; if missing, create a simple geometric mark matching palette).

Typography: Inter (headings), Roboto (body).

Style inspo: Nabors, Precision Drilling, Ensign Energy, Baker Hughes.

Motion: smooth, subtle transitions; professional, not flashy.

Hero

Cinematic video hero (Discovery-style).

Tagline: “Delivering Precision, Power, and Performance in Every Well.”

Subline: Advanced drilling for oil & gas — and transition-ready capabilities for geothermal energy.

CTA buttons: “Request a Quote”, “See our Technology”.

Video: expect hero.webm / hero.mp4 in /public. If not present, use a poster image and placeholder gradient.

Pages (10–12)

Home – Hero, KPI cards (–25% Cycle Time, +18% ROP, 0 Goal Incidents), 3 reasons section.

About – Global drilling technology company (Calgary HQ). Operates directly or via regional partnerships; Nigeria uses a JV model for local value creation (context only).

Services – Contract Drilling; Directional + MWD/LWD; MPD; Well Services & Completions; Rig Automation & Data Systems.

Geothermal – New page: apply oil & gas precision to geothermal; high-temp MWD (150–200°C), analytics, rig health, EGS readiness, repurposed rigs.

Technology & Innovation – Automation & robotics; real-time data & optimization; high-temp MWD; rig health monitoring; “Transition-Ready” callout.

Safety & ESG – HSE management, competency, environment, emissions awareness; learning loops and transparent reporting.

Case Studies – Capability-based, anonymized examples: HPHT optimization; horizontal efficiency (+~20% time savings); MPD in narrow windows; rig health program.

Partnerships & Regional Models – Direct or structured collaborations; JV in select markets; assurance focus (contract clarity, mobilization discipline, governance).

Careers – Talent development; roles (rig crews, DD engineers, HSE, field techs, data/automation).

Contact – Form (Name, Company, Email, Region, Project Type: Oil & Gas / Geothermal / Partnership); Email: info@tarcadenergy.com
; HQ: Calgary, Alberta, Canada.

Brand Guide (optional) – Palette swatches + logo usage.

Copy to use (public, non-confidential)

Home positioning: “Tarcad Energy Services is a Canadian-based drilling technology company delivering advanced, automated, and data-driven drilling solutions worldwide.”

Services one-liners and Technology pillars as above.

Geothermal: “Applying oil & gas drilling precision to geothermal development.” (Include bullets from the Geothermal section.)

Tech Stack

Next.js + Tailwind CSS, Vercel-ready.

Include vercel.json.

Components: Header, Footer, Section, KPI Cards, HeroVideo.

Dark theme with accessible contrast.

SEO: titles + meta per page (see below).

Assets (include these or placeholders)

/public/logo.svg (use provided; else generate a simple vector).

/public/hero.webm and /public/hero.mp4 (looped 8–10s; muted; autoplay; playsInline).

/public/hero-poster.svg fallback.

Optional gallery images in /public/gallery/* for Technology or Services cards (use tasteful drilling rig imagery; no people).

SEO snippets

Home: “Advanced drilling services powered by automation, analytics, and HSE — delivering faster wells with lower risk. Oil & gas and geothermal.”

Technology: “Automation, high-temp MWD, and rig health analytics that cut cycle time and increase ROP — transition-ready for geothermal.”

Geothermal: “Oil & gas drilling precision applied to geothermal — high-temperature tools, analytics, and safe, cost-efficient well delivery.”

Deliverables

Responsive multi-page site, fully styled, with hero video integration.

All pages populated with the above copy.

Vercel deploy config + README instructions.

Provide a static HTML preview file.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://tarcad-energy-services.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8f0faaa6-b14e-4881-b8e9-130130bfc7c9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
