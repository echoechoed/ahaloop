# Diagnostic protocol

## Evidence standard

The first crack is the earliest step that is not licensed by the prior visible steps. It may be:

- an operation with an unstated precondition;
- a causal claim inferred from correlation;
- a probability update that ignores independence or base rates;
- a unit, sign, boundary, or zero case that disappeared;
- a code-state assumption that is false on one reachable input.

Do not diagnose a misconception from a wrong final answer alone. Use language such as “This step suggests…” when the evidence is incomplete.

## Minimal counterexamples

Choose the smallest observation that makes the competing beliefs predict different outcomes.

| Domain | Useful experiment |
| --- | --- |
| Algebra | zero, one, a sign change, a boundary value, or a second branch |
| Geometry | a deliberately non-standard diagram or extreme shape |
| Probability | a tiny enumerated sample space or repeated independent trials |
| Physics | dimensional check, limiting case, or hold-one-variable-constant comparison |
| Logic | one truth assignment that falsifies the implication |
| Programming | shortest input that reaches the missed state; trace variables without running untrusted code |

Avoid examples that introduce a second difficult concept. The learner should be able to attribute the surprise to one belief.

## Response shape

Use compact language suitable for a learner:

```text
AhaLoop · 1/4 — First crack

Your step: “…”
Hidden assumption: …

Prediction: …
Reply with …
```

After the learner commits:

```text
AhaLoop · 3/4 — Counterexample lab

You predicted: …
Test case: …
Observation: …

What does this show about the hidden assumption?
```

## Adaptation

- For younger learners, use concrete values and one question per response.
- For advanced learners, name the violated precondition after the prediction.
- For image input, cite a visible line, label, or diagram feature so the learner can locate the break.
- When no break is visible, say so and test robustness with a transfer question instead of inventing an error.
