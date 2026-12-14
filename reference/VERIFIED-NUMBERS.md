# Verified numbers — single source of truth

Priority: **resume (`public/resume.pdf`) and GitHub READMEs win over the old site.**
Every number below was read from Hrushik's own repos on 2026-12-14. Do not invent, round
or restate any figure that is not here. Every metric published on the site must carry the
"how measured" line given here.

---

## CaseTune — the "conflict" was not a conflict

The old site said 0.547 → 0.847. The resume says 0.552 → 0.860. **Both are correct.**
They are two different evaluation sets, and saying so is the most on-brand thing on the
whole site.

**Set A — full unseen-templates test set** (the headline)
- Qwen3-4B, 3 examples, untrained: **0.547**
- Qwen3-1.7B + SFT: **0.837**
- Qwen3-1.7B + SFT + GRPO: **0.847**
- Qwen3-4B + SFT + GRPO: 0.835
- *how measured:* grounded field F1 on document templates never seen in training. A fact
  counts only if the value is right AND its quote, found on the cited source, states it.

**Set B — 12 unseen cases, 216 sources** (the subset where hosted models could be scored
at all, because they run on free quotas)
- Qwen3-4B untrained: **0.552**
- Qwen3-1.7B + SFT: 0.850 (+0.298, CI [+0.274, +0.324])
- Qwen3-1.7B + SFT + GRPO: **0.860** (+0.308, CI [+0.284, +0.331])
- Qwen3.8-27B hosted, 3 examples: 0.950 (+0.398)
- *how measured:* same metric, restricted to the 12 cases every system including the
  hosted baseline could be run on.

**Use Set B's 0.552 → 0.860 as the headline** (it matches the resume) and show Set A in
the results table. Label both sets explicitly.

**Honest findings — publish these, they read as seniority:**
- GRPO added only **+0.010** over SFT (0.847 vs 0.837).
- The grounding reward **made no measurable difference**: the run without it scored 0.848.
- Still **0.10 short** of the hosted 27B model.
- Weak spot: **52% recall on money fields**, and GRPO did not close it.
- 99.7% of SFT outputs are valid JSON; on case sources every quote is on the source cited.

**Scorer validation** (the best "how measured" material on the site):
- A person labeled **65** value pairs blind, sampled across similarity levels.
- Scorer agreed **84.6%** (Cohen's κ **0.69**); an LLM judge agreed 83.1% (κ 0.66).
- Conclusion: the cheap fuzzy-match rule is as reliable as an LLM judge.

**Serving** (vLLM 0.35.0, one Tesla T4, $0.35/GPU-hour assumed, 18 sources per case):
| | fp16 | 4-bit (bitsandbytes) |
|---|---|---|
| Grounded F1, test-large | 0.841 | 0.843 |
| Citation precision | 1.000 | 1.000 |
| Weights in GPU memory | 3.22 GiB | 1.33 GiB |
| Req/s @ 16 concurrent | **2.56** | 0.97 |
| p50 / p95 latency @ 16 | 6.1 / 11.6 s | 16.0 / 32.1 s |
| Cost per case | **$0.0007** | $0.0018 |

4-bit kept accuracy but ran **2.6x slower** at 16 concurrent. The reason is worth stating:
bitsandbytes stores weights in 4 bits but converts back to fp16 for every matrix multiply,
so the smaller weights bought memory, not speed.

---

## nextplay — correct a real error on the current site

**The old site conflates two separate experiments. Do not repeat this.**

- **Main experiment: Amazon Reviews 2023 *Video Games*.** Pre-registered three-window
  protocol: validation (hyperparameter selection) → test (system selection) → holdout
  (locked one-shot A/B replay). NDCG@10 with 95% bootstrap CIs.
- **Separate "Electronics scale track": 1,628,968 items**, BGE-small embeddings,
  HNSW recall@100 94%, ANN latency < 0.1 ms, ranker lift +94%.

The "1.6M items" and "<0.1 ms" figures belong to the **scale track**, not the headline
A/B result. Keep them, label them correctly.

**Holdout A/B replay** (SASRec = control, two-stage = treatment, **26,700 users**,
hit@10 primary). Locked against `evals/holdout.lock`, code commit `4241367`, 19 settings
files, no hyperparameter changes after the lock:

| Test | Δ hit@10 | 95% CI | p |
|---|---|---|---|
| Welch t-test | +0.0138 | [0.0093, 0.0183] | 1.8 × 10⁻⁹ |
| Bootstrap | +0.0138 | [0.0093, 0.0184] | < 10⁻⁴ |
| CUPED-adjusted Welch | +0.0138 | [0.0093, 0.0183] | 1.8 × 10⁻⁹ |

SRM p = 0.88 (no sample-ratio mismatch). All three agree: **+33% hit@10 over SASRec.**

Holdout NDCG@10: two-stage **0.0325** [0.0310, 0.0341] vs SASRec 0.0237 [0.0225, 0.0250].
Baselines: popularity, co-visitation, BPR, two-tower-only, SASRec. TIGER **pending** — do
not claim a TIGER result. Note honestly: two-stage ranks only the 200 retrieved candidates,
so targets outside them count as misses, and coverage@10 is low (1.39%) versus SASRec (15.11%).

---

## ClearCase — matured well past the hackathon

Built in under 8 hours at the Swans Applied AI Hackathon (Law Di Gras 2026), then hardened.
Tell both arcs; the arc itself is the story.

Reads one matter from Clio Manage **read-only**: ~200 records, 660 pages, mostly scans,
into a dashboard an attorney absorbs in ~90 seconds. Every number opens its exact source
page with the supporting text highlighted, including inside scans.

**Evaluation (19 gold cases, 105 pytest tests, GitHub Actions CI):**
- Explicitly stated planted issues found: **100% (28/28)**
- Unplanned findings: **0**
- Key facts extracted with an exact source quote: **94%**
- Stage accuracy **67% → 100%**; lien accuracy **67% → 100%** (rule fixes)
- OCR character error on office scans **2.2% → 0.1%** (a misbehaving line-angle classifier turned off)
- Retrieval: **94%** of paraphrased holdout questions, up from 88% with word overlap,
  while sending **26 items instead of 34**
- Hardest issue (a denied prior injury contradicted only by an old faxed record):
  found in 1 of 3 cases, 3 of 3 with perfect OCR

**Architecture:** 7 read-only MCP tools, Ed25519-signed provider links verified in the
provider's own browser, server-enforced allowlist, OpenTelemetry tracing, revocable
expiring links with an access log. Case X-Ray: evidence graph, contradiction inspector
(deterministic checks first, then one cached AI pass), evidence gap detector, injury map.
Assistants answer only from verified facts with numbered citations; uncited items dropped.

**Honest framing to preserve:** "ClearCase never decides which side is right." It
evaluates consistency and completeness within the file; it does not determine legal truth
or predict outcomes. Fee %, lien reductions and payment order are labeled assumptions.

---

## Qualcomm — from the resume (see BUILD-SPEC §12 for what may be shown)

- PyTorch behavioral model of a **GaAs RF power amplifier** (AM-AM/AM-PM distortion,
  memory effects), replacing **Keysight ADS** simulations that took minutes to hours with
  millisecond-scale inference, **checked against ADS reference data**.
- Dilated causal **TCN**, **−42.69 dB NMSE** at only **8,448 parameters**, **~18 dB**
  better than Parallel Hammerstein.
- Baselines, parameter-matched: **GRU, LSTM, 2D CNN, GMP**.
- Shared backbone + per-condition heads → sub-second calibration, zero-shot generalization,
  no retraining.

## IIT Patna — from the resume

- ROUGE-1 **+19%** on QMSum via a timeline knowledge graph (REBEL, Neo4j) over **1,800+**
  transcripts.
- **+21%** accuracy from Chain-of-Thought, benchmarking **six** LLMs: GPT-4,
  Claude 3.5 Sonnet, LLaMA 3 8B, Mistral 7B, Phi-3, Flan-T5. Served via vLLM and TensorRT-LLM.
- **RCMS**: BERT-encoder/GPT-2-decoder summarizer with cross-attention ablations, two novel
  multimodal datasets (**7,130** threads each, incl. **Hinglish**), **~6%** ROUGE gain.
  Published at **ICDAR 2025**.

## Hum1AI — from the resume

- LoRA fine-tuned Mistral 7B on 5K domain documents for dashboard function-calling within
  single-GPU limits, plus a RAG layer grounding answers in source facts. Saved analysts
  **8+ hours/week**.
- **99.5%** uptime; DVC, pytest, AWS Lambda, Kubernetes; K-S drift detection at **0.15**
  caught **20+** data-quality issues and triggered **12** automated retraining cycles.
- Real-time conversational 3D avatar (STT → LLM → lip-synced TTS) on NVIDIA A10G via
  SageMaker; Nsight Systems per-stage profiling; **40%** faster deployment with Docker CI/CD.

## Apps Magnet — from the resume

- Ad-processing latency **65%** down (2.3 s → 0.8 s) over **100K+** daily records, by
  isolating I/O-bound bottlenecks, parallelizing with ThreadPoolExecutor, adding Redis cache.
- Summary quality **+25% ROUGE** for **10K+** daily articles (sentence-transformers
  ranking, spaCy NER, EC2).

---

## Counts — resume wins

- **6** research publications (resume). The old site lists only **5**. **ASK HRUSHIK for
  the 6th title and link** before publishing the number 6.
- **4** hackathon results: 3x winner (Big Data San Diego Nov 2025, AWS AI Oct 2025,
  NASA SpaceApps Oct 2023) + Best Proposal, Qualcomm Snapdragon Multiverse Aug 2026.
- **7** roles on the site (resume lists 4 and folds STAR/DICE/MVP Lab into Education).

## Repos not currently on the site — ask whether to include

`food2recipe-vlm` (VLM performance for food recognition), `OfferLane`,
`Drone-Delivery-Routing` (hybrid optimization), `Timely-Insights` and
`Transcripts-to-Timelines` (both IITP research, likely the papers' code),
`ProAnalytics-Uplift`, `Personal-Finance-AI-Assistant`, `BotLand` (the Grenze paper's code).

`infercert-agent` has only a 5-line README, so its case study must come from Hrushik
directly or stay a compact card.
