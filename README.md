# AhaLoop

**OpenAI Build Week 2026 · Education track**

[![License: MIT](https://img.shields.io/badge/License-MIT-1c5a40.svg)](LICENSE)

AhaLoop turns a student's earliest reasoning mistake into a prediction, a minimal counterexample, and a transfer check. It is an installable Codex education plugin powered directly by GPT-5.6, plus a responsive web prototype for showing the interaction design.

## Why this is different

Most AI tutors optimize for producing explanations. AhaLoop optimizes for conceptual change:

`attempt → earliest break → prediction → counterexample → transfer`

The student's own reasoning becomes the learning material. In guided mode, AhaLoop stops after each stage so the learner must commit before the explanation is revealed.

## Zero-API architecture

The primary submission is **AhaLoop Coach**, a local Codex plugin. It uses the active GPT-5.6 model inside Codex, so it needs no OpenAI API key, API balance, hosted backend, or external account. Granted Codex credits can power the experience directly.

The browser prototype remains dependency-free and runs a curated interaction locally. Its optional legacy Responses API adapter is not required to install, test, or judge the project.

## Install AhaLoop Coach

Requirements: a current Codex app or CLI with local plugin marketplace support.

Clone this repository, then run from the repository root:

```bash
codex plugin marketplace add ./marketplace
codex plugin add ahaloop-coach@personal
```

Start a new Codex task so the installed Skill is loaded, select **GPT-5.6**, and try:

```text
Use $ahaloop-coach. Problem: Solve x² = x over the reals.
My work: 1) Divide both sides by x. 2) x = 1, so 1 is the only solution.
Do not give me the answer; help me find the first crack.
```

The first reply should identify division by a possibly zero expression as the earliest unsupported step, ask for a prediction, and stop before revealing the missing branch.

More ready-to-run judge scenarios are in [`judge-scenarios.md`](marketplace/plugins/ahaloop-coach/skills/ahaloop-coach/references/judge-scenarios.md).

### Supported inputs

- Typed problems and step-by-step reasoning
- Attached photographs or screenshots of student work
- Mathematics, science, logic, probability, and beginner programming
- Guided learner mode, full walkthroughs, and teacher review

### Supported platforms

The plugin is instruction-only and has no OS-specific runtime. Its primary test surface is Codex with a configured local marketplace; no MCP server or third-party service is required.

## Run the web prototype

Requirements: Node.js 20 or newer. No package installation or API key is required.

```bash
npm run dev
```

Open `http://localhost:4173`, choose **Load example**, and complete the prediction before interacting with the counterexample lab.

An optional API adapter remains available for developers who already have Platform API access:

```bash
OPENAI_API_KEY=your_key_here npm run dev
```

This adapter is not part of the zero-cost judge path.

## How GPT-5.6 is used

In the primary experience, GPT-5.6 follows the bundled `ahaloop-coach` Skill to:

- reconstruct only the learner-visible steps;
- locate the earliest unsupported inference;
- turn the hidden assumption into a falsifiable prediction;
- choose the smallest domain-appropriate counterexample; and
- generate a fresh transfer check.

The Skill explicitly prevents answer dumping, invented image transcription, intelligence judgments, and execution of untrusted learner code.

## How Codex was used

Codex was used throughout requirements analysis, product ideation, interaction design, web implementation, the pedagogical state machine, plugin packaging, testing, documentation, Git history, and Devpost preparation. The project also pivoted from an API-dependent web app to a native Codex plugin after Codex verified that hackathon credits are Codex credits rather than Platform API credits.

## Repository map

```text
marketplace/
  .agents/plugins/marketplace.json         local marketplace entry
  plugins/ahaloop-coach/
    .codex-plugin/plugin.json              plugin manifest
    skills/ahaloop-coach/SKILL.md          four-stage tutoring workflow
    skills/ahaloop-coach/references/       protocol and judge scenarios
public/                                    responsive web prototype
server.mjs                                 dependency-free local server
scripts/check-plugin.mjs                   deterministic package smoke test
```

## Verify

```bash
npm run check
```

The check validates the server and browser JavaScript, plugin manifest linkage, marketplace entry, Skill frontmatter, and absence of scaffold placeholders.

## License

Released under the MIT License.
