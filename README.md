# AhaLoop

**OpenAI Build Week 2026 · Education track**

[![License: MIT](https://img.shields.io/badge/License-MIT-1c5a40.svg)](LICENSE)

AhaLoop turns a student's earliest reasoning mistake into an interactive counterexample. Instead of giving away the final answer, it asks the learner to predict an outcome, lets them test the hidden belief, and checks transfer with a fresh problem.

## Why this is different

Most AI tutors optimize for producing explanations. AhaLoop optimizes for conceptual change: attempt → earliest break → prediction → counterexample → transfer. The student's own reasoning becomes the learning material.

## Run locally

Requirements: Node.js 20 or newer. No package installation is required.

```bash
npm run dev
```

Open `http://localhost:4173`. Without an API key, the curated algebra example runs in demo mode.

For live multimodal analysis:

```bash
OPENAI_API_KEY=your_key_here npm run dev
```

The default model is `gpt-5.6`; override it with `OPENAI_MODEL` if needed.

## How GPT-5.6 is used

The server sends the original problem, the student's typed reasoning, and optionally an image of handwritten work to the Responses API. GPT-5.6 returns a structured diagnosis containing the earliest unsupported inference, a misconception hypothesis, a prediction prompt, an interactive counterexample specification, and a transfer question.

## How Codex was used

Codex was used throughout product ideation, competition-requirement analysis, interaction design, implementation, prompt design, API integration, testing, and documentation. Keep the primary Codex build task and commit history as evidence for the submission.

## Current MVP scope

- Typed reasoning and image upload
- Earliest-break diagnosis
- Prediction-before-explanation interaction
- Safe, structured counterexample lab (the model returns observations, never executable code)
- Transfer question
- Offline demo fallback
- Responsive interface

## Submission reminder

The Devpost entry needs a public YouTube video under three minutes with narration, a testable repository, setup instructions, a project description, the Education category, and the `/feedback` session ID from the primary Codex build task.

## License

Released under the MIT License.
