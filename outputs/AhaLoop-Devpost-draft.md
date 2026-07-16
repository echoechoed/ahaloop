# AhaLoop — Devpost submission draft

Status: **Not ready to submit** — repository URL, public YouTube demo, `/feedback` Session ID, and live GPT-5.6 verification are still required.

## Project name

AhaLoop

## Tagline

Turn the first crack in a student's reasoning into an experiment they can touch.

## Category

Education

## Short pitch

AhaLoop is an anti-answer learning tool that analyzes a student's typed or handwritten solution to find the earliest unsupported reasoning step—not merely the incorrect final answer. It asks the learner to predict what should happen, turns the hidden misconception into a safe interactive counterexample, and uses a fresh transfer question to check whether the insight was actually learned.

## Inspiration

AI tutors are excellent at producing answers and explanations, but a polished explanation does not guarantee that a student's mental model has changed. A learner who made one hidden assumption often receives a wall of correct text without ever seeing the exact moment their reasoning diverged. We wanted to make the student's own attempt—not the model's answer—the center of the learning experience.

## What it does

A student pastes a problem and their reasoning or uploads a photograph of handwritten work. AhaLoop identifies the earliest unsupported inference, states the hidden belief behind it, and asks the student to make a prediction before revealing an explanation. It then renders a structured counterexample lab that the learner can manipulate and finishes with a transfer question on a new problem.

The demo begins with `x² = x`. A student divides both sides by `x` and concludes that `x = 1`. AhaLoop spots that dividing by an unknown silently assumes it is non-zero, then lets the learner observe that both `x = 0` and `x = 1` satisfy the original equation. A follow-up problem checks whether they now factor before dividing.

## How we built it

The MVP uses a dependency-free Node.js server and a responsive HTML/CSS/JavaScript interface. The server sends the original problem, typed reasoning, and optional image to the OpenAI Responses API using GPT-5.6. GPT-5.6 returns a strict structured diagnosis containing:

- the earliest reasoning break;
- a misconception hypothesis;
- a prediction question;
- five to nine counterexample observations; and
- a transfer question.

The browser never executes model-generated code. It renders the returned observations through a fixed interaction system, allowing generated learning experiments without arbitrary-code risk. A curated offline demo keeps the core experience testable when an API key is unavailable.

## How we used Codex

Codex was used throughout the build: interpreting the hackathon requirements, narrowing the product concept, designing the learning loop, implementing the interface and Node server, creating the structured GPT-5.6 schema, reviewing safety tradeoffs, and testing the complete flow on desktop and mobile layouts.

One important design decision emerged during the Codex review. The first prototype considered letting the model generate formulas for the interactive lab. We replaced that approach with structured observation cases, preserving flexible counterexamples while preventing the browser from evaluating model-generated code. Codex also helped establish a reproducible demo mode and a dated Git history for the submission.

## Challenges

The hardest product question was how to make an AI diagnosis actionable without turning the experience into another chat window. We needed a representation that was general enough for GPT-5.6 to generate useful counterexamples but constrained enough to render safely and reliably. The structured observation lab became that boundary.

Another challenge was respecting productive struggle. AhaLoop deliberately asks for a prediction before revealing the explanation and keeps the final answer secondary to the reasoning process.

## Accomplishments

- A complete attempt → diagnosis → prediction → experiment → transfer loop.
- Multimodal support for typed and handwritten reasoning.
- A visually coherent, responsive product rather than a prompt-only proof of concept.
- Safe interactive counterexamples without executing generated code.
- A dependency-free local setup and curated fallback demo.

## What we learned

The most useful unit of tutoring is often not an explanation but a falsifiable belief. Once a student's hidden assumption becomes something they can predict and test, the correction becomes memorable. We also learned that structured model output can support rich generative interfaces without giving the model control of executable frontend behavior.

## What's next

Next steps include teacher-facing misconception summaries, support for more counterexample visualizations, accessibility improvements, and an evaluation set comparing first-break diagnoses against human tutor annotations.

## Built with

- Codex
- GPT-5.6
- OpenAI Responses API
- Node.js
- HTML
- CSS
- JavaScript

## Required custom answers

- **Submitter Type:** awaiting confirmation
- **Country of Residence:** awaiting confirmation
- **Category:** Education
- **Code repository URL:** missing
- **Judge test URL/instructions:** optional; public deployment recommended
- **/feedback Session ID:** missing
- **Plugin/developer-tool instructions:** not applicable

## Required media

- **Public YouTube video under three minutes:** missing
- The narration must explain what was built, how Codex was used, and how GPT-5.6 was used.

## Submission readiness audit

- [x] Official Devpost Hackathons plugin installed and authenticated
- [x] Registered for OpenAI Build Week
- [x] Education category selected conceptually
- [x] Working local MVP and curated demo
- [x] Responsive browser flow tested
- [x] README with setup and AI-usage explanation
- [x] Dated Git repository initialized
- [ ] Live GPT-5.6 API response tested
- [ ] Public or judge-accessible GitHub repository
- [ ] Relevant license if repository is public
- [ ] Public YouTube demo under three minutes
- [ ] `/feedback` Session ID
- [ ] Final user review and approval
