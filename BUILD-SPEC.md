# Portfolio v2 — Build Spec

Branch: `redesign-v2`. **Never touch `main`** — it serves the live site Hrushik has already
sent to recruiters. No pushes to main, no GitHub Pages settings changes, no force-push.
**No Claude attribution** in any commit message, PR body, README or code comment.

Reference material already prepared in this branch:
- `reference/old-site.html` — the entire current site with base64 images stripped (68 KB).
  **Read this for all copy, numbers, dates and links.** Do not read `index.html` (1.3 MB).
- `_assets_extracted/photo-1..5.jpg` — the five hero photos pulled out of the base64.

---

## 0. Toolchain

Node was installed via nvm (no Homebrew on this Mac): **node v26.15.0, npm 11.21.3**.
nvm is not on PATH by default and shell state does not persist between tool calls, so
**prefix every node/npm/astro command** with:

```
export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"
```

Scaffold with `npm create astro@latest -- --template minimal --no-install --no-git`
into a temp dir, then move files in, so Astro does not try to re-init git on this branch.

## 1. The thesis

Hrushik's own hero line is already the strongest organizing idea he has:

> "systems that get checked against something real: a circuit simulator, labeled video,
> or a held-out A/B replay."

Every project he has owns a ground truth. The RF model is checked against a circuit
simulator. The drone CV work against human-annotated video. nextplay against a locked
holdout A/B replay. CaseTune against whether the quote is literally on the page it cites.

**So the site's spine is: Claim → How measured → Result.** Every metric anywhere on this
site carries a `how measured` line directly beneath it. That single habit is the whole
brand and it is what no other portfolio in his cohort does.

Tagline candidates (pick one, keep it everywhere): *"Models that get checked."* /
*"Claim, then proof."*

## 2. What the reference portfolios actually are

Both friends' sites are forks of well-known open-source templates:
- Dishant → `saadpasta/developerFolio` (single scroll, section cards, Lottie, dark toggle)
- Manan → `ashutosh1919/masterPortfolio` (hash-router multi-page, SVG skill illustrations)

Neither has a single per-project case study page. What reads as "well organized" is the
template's clean section taxonomy and consistent card design. We keep that legibility and
add real case studies, which puts this site strictly above both. **Do not copy their code,
markup, color schemes or component names.** They are reference for *information hierarchy*
only.

What to borrow (ideas, not code): a clear fixed nav with few items; one consistent card
shape reused everywhere; dark/light toggle; an availability indicator; separating
publications from projects; an experience accordion so seven roles stay scannable.

## 3. Architecture

Astro 5, static output, content collections, MDX for case studies. No React — the few
interactive bits (reading-mode toggle, accordions, theme toggle, diagram hovers) are
plain `<script>` in Astro components. Target: no framework JS shipped, < 30 KB JS total.

```
src/
  content/
    projects/        one .mdx per case study (7)
    experience/      one .mdx per role (7) — rendered inline on home, not standalone pages
    papers/          one .mdx per publication (5)
  layouts/
    Base.astro       nav, footer, theme toggle, SEO
    CaseStudy.astro  the case-study shell (see §6)
  components/
    MetricCard.astro      value + label + REQUIRED `measured` slot
    AtAGlance.astro       problem / built / changed, 3 cols
    ReadingMode.astro     Brief | Full toggle
    Timeline.astro        experience accordion
    PaperCard.astro
    ProjectCard.astro     featured + compact variants
  pages/
    index.astro
    projects/index.astro
    projects/[...slug].astro
    about.astro
  styles/
    tokens.css    design tokens + domain themes
    base.css
public/
  img/             photo-1..5.jpg move here
  resume.pdf       NEEDED FROM HRUSHIK
```

Deployment: GitHub Actions building to Pages, but **the workflow must stay disabled or
branch-scoped until merge day.** Do not enable a workflow that could publish over main.

## 4. Visual system — adaptive domain theming

This is Hrushik's explicit request: the page should *feel* like the kind of work it
describes, so a reader senses the domain before reading a word.

The **homepage, /projects/ and /about/ are always calm light editorial** — maximum
skimmability for a director. Theming kicks in when you enter a case study. Each case
study's frontmatter carries `domain:`, which sets a `data-domain` attribute on the page
wrapper; `tokens.css` swaps custom properties. One stylesheet, no per-page CSS.

| domain | projects | treatment |
|---|---|---|
| `signal` | Qualcomm RF TCN, InferCert Agent | **Dark instrument panel.** Near-black `#0B0E12`, cyan `#22D3EE` + amber `#F59E0B`, mono headings, faint oscilloscope grid background, metric cards styled as readouts, waveform divider rules. |
| `vision` | STAR Lab drone CV, PrepPal | Dark-neutral, lime `#84CC16` accent, bounding-box corner brackets on figures, frame-strip dividers, timecode-style mono labels. |
| `language` | CaseTune, ClearCase, ScholarStack | **Light editorial paper.** Warm paper `#FBFAF8`, sienna `#B4532A` accent, serif headings, citation-style underlines, margin notes, document-edge motif. |
| `systems` | nextplay, LabMate | Light, indigo `#6366F1` accent, grid-paper background, step-function and sparkline dividers, chart-forward figures. |

Type: **Inter** (UI/body — replaces Outfit, far better at small sizes),
**Instrument Serif** (editorial case-study titles, `language` domain),
**JetBrains Mono** (every metric, readout and code — he already uses it; keep).
Drop Bebas Neue: it's a poster face and chokes on real headlines.

Light/dark toggle site-wide, persisted to localStorage, respecting
`prefers-color-scheme` on first visit. Honor `prefers-reduced-motion` everywhere.

## 5. Homepage

Recruiter test: a hiring manager must learn who he is, what he's good at, and that he's
credible, **without scrolling**. An engineer must be able to get deep in one click.

1. **Hero** — name; one-line role (`ML Engineer & Researcher`); the thesis sentence;
   availability chip (`Open to 2027 full-time — ML / Applied AI / Applied Science`);
   CTAs: `View work` · `Resume` · `Email`. One photo.
2. **Proof strip** — 5 publications · 4 hackathon awards · 7 internships · 2 research labs.
3. **What I do** — three pillars, each with two linked proof points. This is the
   "how I think" section and it must map to his real split:
   - **Model** — train models where there's a hard target: an RF waveform, labeled video, a source page.
   - **Ship** — retrieval → ranking → serving. ONNX in-browser, vLLM, FastAPI, Docker, a robot arm on a bench.
   - **Prove** — pre-registered protocols, locked holdout A/B replay, verifiable rewards, bootstrap CIs, ablations.
4. **Now** — three status lines (current roles, graduating Spring 2027, what he's building).
5. **Selected work** — 4 featured case-study cards with metric callouts, then 4 compact rows.
6. **Experience** — all 7 roles as a compact accordion timeline; each collapsed row shows
   org, title, dates and **one** headline metric.
7. **Research** — 5 papers, venue-forward.
8. **Recognition** — 4 awards.
9. **Teaching** — 4 lines (it's a real differentiator for research roles; keep it short).
10. **Contact.**

## 6. Case study template

Every case study page follows this exact order. Consistency is the point.

```
eyebrow         domain label, e.g. "Signal processing · Internship"
title
summary         one sentence: what it is, in plain language
meta            Role · Timeline · Stack (one line each)
links           [ Live ] [ Code ] [ Paper ]
─────────────────────────────────────────────
At a glance     The problem / What I built / What changed      (3 columns)
─────────────────────────────────────────────
Headline results   metric cards — EACH with a `measured:` line.
                   This is the signature move. A metric card without
                   a `measured` value must fail the build.
─────────────────────────────────────────────
Reading mode    [ Brief · 90 sec ]  [ Full story ]
─────────────────────────────────────────────
1. What it is
2. How it works            ← diagram
3. How I evaluated it      ← the differentiator; never skip
4. Results
5. What I'd do differently ← honesty reads as seniority
─────────────────────────────────────────────
Takeaway        one line
Next →          link to the next case study
```

Brief mode shows: summary, At a glance, Headline results, Takeaway. Full adds §1–5.
Implement as a CSS class on the wrapper, not by re-fetching.

## 7. Featured four (recommendation)

The friends' sites gave no guidance here, so this is chosen to cover all four role types
he's targeting:

1. **Qualcomm — neural RF power amplifier model** → deep learning + hardware + research
   credibility, and the strongest brand name. `signal`.
   *(Confirm with Hrushik what Qualcomm clears for publication before writing depth —
   the headline numbers are already public on his live site, so those are safe.)*
2. **nextplay — two-stage recommender** → applied scientist / recsys rigor / production
   serving. Best evaluation story on the site. `systems`.
3. **CaseTune + ClearCase — grounded legal AI** → applied AI, LLM fine-tuning, forward
   deployed. Keep as two pages but cross-link hard; CaseTune is the model, ClearCase is
   the product built on it. `language`.
4. **STAR Lab — drone traffic safety CV** → computer vision + real field data + a
   research-lead role. `vision`.

Compact: LabMate, InferCert Agent, ScholarStack, PrepPal.

## 8. Content rules

- Expand every acronym on first use. A director does not know what ACLR, EVM, GRPO,
  DCN-v2 or hit@10 mean. One short parenthetical each, then use freely.
- Keep every real number. The numbers are his best asset; the current site's copy is
  already strong and mostly transfers verbatim.
- No em dashes (standing preference — see git history).
- Active voice, past tense for finished work, present for ongoing roles.
- Every external claim links to its source: paper, repo, or live demo.

## 9. Build order

1. Scaffold Astro, tokens, Base layout, nav/footer, theme toggle.
2. Homepage with real content from `reference/old-site.html`.
3. CaseStudy layout + MetricCard with the enforced `measured` field.
4. The four featured case studies.
5. The three compact ones + /projects/ index.
6. /about/ (long bio, education, teaching, awards).
7. Accessibility and performance pass: skip-link, focus states, alt text, Lighthouse.
8. Local preview, then hand to Hrushik for review before any merge.

## 10. Open items needing Hrushik

RESOLVED: resume PDF is at public/resume.pdf. Qualcomm clearance given, see section 12.
Hosting decided, see section 13. Assets coming later, see section 14.
STILL OPEN: the two number conflicts in section 11, and whether to show a phone number.

---

## 11. Numbers: see reference/VERIFIED-NUMBERS.md

**Priority order: resume and GitHub READMEs beat the old site.** All verified figures,
with their measurement conditions, are in `reference/VERIFIED-NUMBERS.md`. Read that
file before writing any case study. The CaseTune "conflict" below turned out to be two
different evaluation sets, both real; nextplay had a genuine error on the old site.

## 11b. Original reconciliation notes

`public/resume.pdf` is in the repo. Read it. Where the resume and
`reference/old-site.html` disagree, **the resume wins**, except where flagged below as
unresolved. Do not silently average or pick one.

### Unresolved conflicts — ask Hrushik before publishing either number

| Claim | Old site | Resume |
|---|---|---|
| CaseTune grounded F1 | 0.547 → SFT 0.837 → GRPO **0.847** | 0.552 → **0.860**, +0.308, CI [0.284, 0.331] |
| Publication count | **5** | **6** |

These are the two that matter. A recruiter with the resume and the site open in two tabs
will see different numbers for the same experiment, which is the one thing that
undermines an evaluation-focused portfolio. Resolve before launch.

### Resolved — resume adds detail the site lacks

- **Qualcomm**: baselines are GRU, LSTM, 2D CNN, GMP (site said "Dilated GRU,
  Vector-Decomposed LSTM, 2D Conv, GMP"); model checked against **ADS reference data**;
  simulations replaced are **Keysight ADS**.
- **nextplay**: baselines are SASRec, **BPR and co-visitation** (site said SASRec + TIGER);
  stats are **CUPED and bootstrap**, p < 1e-8 (site said p = 1.8e-9, Δ = 0.0138). Use the
  resume framing, keep the site's exact p-value and delta as the precise figures.
- **CaseTune**: scorer validated against **65 human-labeled pairs, 84.6% agreement,
  kappa 0.69, vs 83.1% for an LLM judge**; served with vLLM on a **T4 at 2.56 req/s,
  ~$0.0007 per case**, 4-bit ran 2.6x slower. All new — this is the single best
  "how measured" material on the whole site. Feature it prominently.
- **ClearCase**: has matured past the hackathon. Now **7 read-only MCP tools, signed
  provider links, OpenTelemetry tracing, 105 pytest tests, GitHub Actions CI over 19 gold
  cases, stage and lien accuracy 67% → 100%**. The case study should tell both arcs:
  built in under 8 hours at the Swans Applied AI Hackathon (Law Di Gras 2026), then
  hardened into a tested system. That arc is itself a good story.
- **IIT Patna**: the summarizer is named **RCMS**; the six LLMs are GPT-4, Claude 3.5
  Sonnet, LLaMA 3 8B, Mistral 7B, Phi-3, Flan-T5; served via vLLM **and TensorRT-LLM**;
  datasets include **Hinglish**.
- **Hum1AI**: **saved analysts 8+ hours/week**; drift detection **caught 20+ data-quality
  issues and triggered 12 automated retraining cycles**; adds **Kubernetes** and
  **Nsight Systems** profiling.
- **Experience count**: the resume lists 4 roles, the site lists 7 (it adds STAR Lab,
  DICE Lab, MVP Lab, which the resume folds into the Education block). **The site keeps
  all 7** — that is the fuller, truer picture and supports the "7 internships" stat.
- **Contact**: phone (619) 602-6140 — ask before putting a phone number on a public page.

## 12. Qualcomm — what may be published

Hrushik has cleared general publication. The constraints he gave:

- **Do not name the specific circuit or device.** "A GaAs RF power amplifier" is fine.
  No part numbers, product names, or internal project names.
- **Do not publish proprietary data.** No real ADS measurement traces, no actual
  characterization datasets.
- Already-public metrics are safe (they are on the live site today): −42.69 dB NMSE,
  8,448 parameters, ~18 dB over Parallel Hammerstein, the four parameter-matched baselines.

**Therefore**: any AM-AM / AM-PM curve, ACLR spectrum or architecture figure on this site
must be **schematic and clearly illustrative** — drawn to show the shape of the problem,
not plotted from Qualcomm data. Label such figures "illustrative" in the caption. When in
doubt, use an architecture diagram (TCN dilated causal convolution stack, shared backbone
with per-condition heads) rather than a data plot. Architecture is his design; data is not.

## 13. Hosting — free forever, no custom domain

GitHub Pages only. No paid domain, no paid services, ever. Current live URL is
`hrushh22.github.io/Hrushik-Portfolio/`, a **project page**, so Astro must be configured:

```js
// astro.config.mjs
site: 'https://hrushh22.github.io',
base: '/Hrushik-Portfolio',
```

Every internal link and asset path must respect `base` or the site breaks on Pages while
working locally. Use Astro's `import.meta.env.BASE_URL`, never hardcoded leading slashes.

*Worth raising with Hrushik later, not now:* a repo named `hrushh22.github.io` serves at
`https://hrushh22.github.io` with no subpath, still free, and reads better on an
application. Creating it does not touch this repo or his live link.

## 14. Asset slots to leave open

Hrushik will supply screenshots, result plots, an annotated STAR Lab frame and hackathon
photos later. **Build the layouts with the image slots already in place**, using captioned
placeholder blocks sized to the final aspect ratio, so dropping files in later is a
one-line change and never a re-layout. Each slot gets a `TODO-ASSET:` comment naming
exactly what goes there.
