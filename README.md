# Klaria Health

A modern, multi-specialty Ghanaian outpatient healthcare website, built around how people actually access care: calm, mobile-first, and intentionally clear.

**Original site:** [klaria-healthcare.vercel.app](https://klaria-healthcare.vercel.app)

**Built by:** [Essy Udeme](https://linkedin.com/in/essyudeme)

## What this is

Klaria is a fictional healthcare brand and portfolio case study. This branch aligns the original digital experience with the final market-entry strategy: the established Ghana network of three clinics in Accra and Kumasi, six outpatient practices, and employer and partner journeys. It does not represent a launched Nigerian clinic or a live medical service.

The original visual system remains: Next.js App Router, TypeScript, Tailwind CSS v4 and OKLCH tokens, Plus Jakarta Sans, Framer Motion and the responsive site shell. The original homepage hero, portrait cards, moving marquees, testimonial carousel and appointment-picker styling have been restored. Selected speciality, employer and journal photographs have been refreshed to reflect a varied patient population and realistic clinic interiors. Inner pages share the original palette, type, spacing and navigation, with clearer practice, clinic, enquiry and visit journeys.

## Why it exists

I wanted to prove out a stack and a workflow I could ship to real clients in the African tech and healthcare space. Sites that are fast on flaky networks, look premium on any mobile, and don't fall over the first time a non-technical admin tries to update them. Klaria is the proof.

Along the way, I treated it as a deep study: how a multi-specialty clinic site should _feel_, how to make booking friction disappear, where to put trust signals, when to use motion and when to leave it still, and how to give a static site real polish without losing performance.

## Pages

- `/` — Brand overview, access routes, clinical practices, specialist carousel, illustrative patient stories, journal, FAQ, visit planner
- `/about` — The Ghana brand story, milestones, practices and values
- `/services` — Six interactive practice panels; optionally select a practice with `?practice=fam`, `ped`, `car`, `dent`, `opt` or `phy`
- `/locations` — Three scenario clinics with location-specific visit links
- `/for-organisations` — Ghana corporate outpatient arrangements, proposed Klaria Care Programmes and exploratory provider partnerships, enquiry preview
- `/blog` — Searchable, filterable Klaria Journal using the same article data as the home page
- `/blog/[slug]` — Individual articles with related reading and proper 404 handling
- `/contact` — Visit preference planner. Service, location, date and time can be preselected using URL parameters.

## Honesty and demo behaviour

The brand history, clinic count and locations, practice names and payer categories come from the fictional client scenario. Patient stories, named specialist profiles, clinic street addresses and appointment inventory are fictional design content created for the brand concept; they must be verified or replaced before any launch as a medical service. The appointment planner uses deterministic sample availability; the original 4.8/5 rating and 1,200+ review count in the homepage review card are illustrative portfolio content, not verified reviews. The strategy establishes the three-clinic Ghana network but does not provide measured ratings or review counts. Appointment inventory is sample data. No real response promises or staff credentials are verified. Location links open the surrounding district, not an unverified clinic pin. Telephone links should only be added once published clinic numbers are supplied. Region-specific details are in `lib/clinic.ts`. The employer-funded hypertension programme is a proposal under exploration, not a currently available clinical service outside Ghana.

The forms do not request contact details or health information. Do not submit personal or medical details in the conversational receptionist; its live mode forwards eligible general questions and limited non-sensitive conversation context to Vercel AI Gateway. The appointment and organisation forms prepare an explicitly labelled local preview and allow copying preferences. There is no live booking, CRM, payment, email or WhatsApp integration. Those require verified clinic details, an authorised backend, appropriate patient privacy safeguards and operational approval before production use. Images are illustrative, not photographs of real Klaria practitioners or premises.

## Running locally

```bash
pnpm install
pnpm dev
```

Visit `http://localhost:3000`. Run `pnpm build` for a production build, `pnpm lint` for static analysis.

## Project structure

- `app/` — route pages and shared styles (OKLCH design tokens)
- `assets/` — original editorial imagery and portraits
- `components/site/` — reusable site shell, navigation, footer and appointment planner
- `components/ui/` — existing Radix-based primitives
- `lib/clinic.ts` — scenario facts and FAQs

## Credits

Design system and component patterns informed by shadcn/ui and the Radix UI primitive library. Original design, copy, structure, and engineering by [Essy Udeme](https://linkedin.com/in/essyudeme).

The clinic is fictional. The engineering is not.

### Virtual receptionist

The floating chat opens an accessible, browser-local conversation. The receptionist answers common service, location, coverage, visit-planning and partnership questions using `lib/clinic.ts` and `lib/receptionist.ts`. Clinic and practice selections carry into the existing appointment preference planner. The human-handoff card prepares an enquiry for the reception team and clearly states that live reception is not connected and the enquiry has not been sent. Ordinary replies show two seconds of preparation feedback; potentially urgent messages bypass the delay and point directly to local emergency services, including Ghana’s 112 emergency number.

Chat state stays in browser memory; eligible free-text, public-information enquiries and up to three recent eligible turns may be sent to the model through the server. The website does not log, save or send enquiries to a human team. Common protected content (urgent, clinical and personal-detail patterns) and explicit human handoffs use local replies; filtering cannot guarantee that every private disclosure is caught. The interface asks visitors not to share personal or medical information. No diagnosis, treatment, triage, prescriptions, verified fees, live opening hours, or live appointment inventory.

### Conversational mode (Vercel)

The server endpoint `/api/receptionist` uses Vercel AI Gateway with the free-tier-eligible `openai/gpt-oss-20b` model. It validates a bounded response and constructs navigation only from known links and IDs. The existing local engine handles structured shortcuts and emergency/privacy/handoff rules and is the fallback if live mode is disabled, credits run out, a request fails, or the output is invalid. No model credential is exposed to the browser. Before enabling, confirm the team's free credits, disable auto top-up, set a project-level AI Gateway budget ($1 monthly recommended for the portfolio), and set the server-side `KLARIA_LIVE_CHAT=true` environment variable for Production only. Deployment uses Vercel's project OIDC token. See [AI Gateway pricing](https://vercel.com/docs/ai-gateway/pricing). Without the opt-in, live requests are not made. There is a best-effort instance-level burst guard, not distributed rate limiting; the project budget is the account-wide project safeguard. Budget limits are soft (the request crossing the limit may finish). For real healthcare deployments, conduct privacy/security review, implement distributed rate limits, and verify operational contacts and all clinical/brand content.

The private static preview does not host the API and therefore always uses the local fallback. The public Vercel deployment hosts the server endpoint. Live access does not connect to real appointment inventory or a human receptionist.
