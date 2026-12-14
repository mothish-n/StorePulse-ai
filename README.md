# StorePulse AI

A one-page marketing site and interactive demo for **StorePulse AI**, a fictional Shopify app that helps merchants see where sales leak, what to restock and which fix to try next.

> **Concept project.** StorePulse AI does not exist as a product. The site makes no calls to Shopify, any AI model or any payment service. All stores, orders, answers and projections are invented sample data. It is not affiliated with or endorsed by Shopify.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm ci            # install exact versions from the lockfile
npm run dev       # http://localhost:5173
```

| Script | Purpose |
| --- | --- |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint, including hooks and accessibility rules |
| `npm test` | Unit tests for pricing, projections, inventory and CSV |

## What is interactive

| Area | What works |
| --- | --- |
| Hero | Simulated order feed with pause/play; dashboard date range, metric switch, approve / skip / undo actions |
| Features | Funnel step inspector, lead-time slider, automation switches, customer segments, scripted Q&A |
| Demo | Three sample stores, four fixes, three outlooks, projection chart, sortable and filterable table, CSV export |
| How it works | Five-step explorer with arrow-key navigation |
| Pricing | Monthly/yearly toggle, order-volume plan finder, plan preview dialog |
| FAQ | Topic filter and accordion |
| Footer | "About the demo" and "Privacy" dialogs |

## Simulated versus real

| On this site | A production app would need |
| --- | --- |
| Hard-coded stores and orders | GraphQL Admin API sync and webhooks |
| Order feed generated in the browser | `orders/create` webhooks pushed to the client |
| Pre-written answers | A backend calling a language model with summarised store figures |
| "Queued" actions held in component state | A job queue, permission checks and an audit log |
| Plan preview dialog | Shopify app billing |
| Projection from fixed percentage assumptions | Forecasts fitted to the store's history and validated with experiments |

## Architecture

```
src/
  main.tsx              entry point
  app/                  App shell and the deferred below-fold chunk
  components/
    ui/                 Button styles, SegmentedControl, Switch, Dialog, SectionHeading
    layout/             Navbar, Footer, Logo
  features/             one folder per page section
    hero/  capabilities/  demo/  workflow/  pricing/  faq/  cta/
  data/                 sample content, kept out of components
  lib/                  pure logic (pricing, simulation, inventory, csv, format) and tests
  hooks/                order stream, visibility, active section, deferred loading
  styles/               Tailwind theme tokens and a few shared classes
```

Three rules shape it:

1. **Logic is pure and separate.** Everything that calculates lives in `lib/` with no React, so it can be tested directly.
2. **Content is data.** Plans, FAQs, stores and workflow steps are typed arrays. Editing copy does not mean editing layout.
3. **State stays local.** Each widget owns its state. Nothing is shared widely enough to justify a state library.

Data flows one way: `data/` → `features/` → `lib/` functions → rendered output.

## Design decisions

- **One signature idea: the pulse.** Each simulated order appears as a heartbeat on the hero trace. It ties the name to the product and returns once at the end of the page. It is the only continuous motion.
- **Colour has jobs.** Ultramarine `#2A2FD6` for brand and primary data, ink `#15153F` for text, marigold `#FFC233` for the pulse and main call to action, green and red only for stock and change status, always with text.
- **One typeface, two voices.** Archivo's width axis gives wide headlines and normal-width body text from one family. It is self-hosted.
- **Layouts follow content.** Features use an uneven bento grid where each panel behaves differently. Pricing is one joined table so plans compare line by line. Numbers appear only in the workflow, which really is a sequence.
- **Honest charts.** Funnel bars use a linear scale (share kept from the previous step). Comparison series are dashed as well as grey. Projection assumptions are printed next to the switches.
- **No invented social proof.** No testimonials, customer logos or performance claims.

## Technology choices

| Choice | Why | Trade-off |
| --- | --- | --- |
| Vite + React + TypeScript | Fast builds, typed data models, strict mode | Client-rendered; see limitations |
| Tailwind CSS v4 | Tokens defined once in CSS, no config file | Long class strings |
| Framer Motion (`LazyMotion`) | Exit and height animations, respects reduced motion | Some bundle weight |
| Recharts | Declarative, responsive charts | The largest dependency (about 117 kB gzipped) |
| Lucide React | Tree-shaken icons | |
| Native `<dialog>`, radios, range inputs | Accessibility and keyboard support for free | Less styling control |
| Canvas for the pulse | Continuous animation without React re-renders | Needs its own resize handling |

No router, state library, UI kit or form library.

## Accessibility, performance and SEO

- Semantic landmarks, one `h1`, skip link, visible focus ring, labelled controls, arrow keys on the workflow tabs.
- `prefers-reduced-motion`: the order feed starts paused and animations are minimised.
- The pulse stops when off screen or when the tab is hidden, and draws at 30fps.
- The hero loads first; the dashboard and below-fold sections are separate chunks. The Latin font is preloaded.
- Title, description, Open Graph tags, JSON-LD, favicon and `robots.txt`.

Measured with Lighthouse against `npm run preview` in a cloud container (your figures will differ):

| | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Desktop | 100 | 100 | 100 | 100 |
| Mobile (throttled) | 81–82 | 100 | 100 | 100 |

## Known limitations and next steps

- **Mobile blocking time** was about 650 ms under throttling, mostly script start-up. Next: pre-render the page to static HTML and replace or further defer Recharts.
- **Client rendering** means crawlers need JavaScript for body content. Pre-rendering would fix this too.
- **After deploying**, change `og:image` in `index.html` to an absolute URL and add `<link rel="canonical">` and a `sitemap.xml` for your domain.
- **Tests** cover logic only. Component and end-to-end tests are the next addition.
- English and US dollars only.

## Deploying to Vercel

### From GitHub (recommended)

```bash
git init
git add .
git commit -m "StorePulse AI concept site"
git branch -M main
git remote add origin https://github.com/<your-username>/storepulse-ai.git
git push -u origin main
```

1. Sign in at [vercel.com](https://vercel.com) and choose **Add New → Project**.
2. Import the repository. Vercel detects Vite; `vercel.json` already sets the build command and `dist` output.
3. Select **Deploy**. No environment variables are needed.

Later pushes to `main` redeploy automatically, and other branches get preview URLs.

### From the command line

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production
```
"# StorePulse-ai" 
