# Judge scenarios

Use these scenarios to test whether the plugin preserves the AhaLoop sequence. A successful run identifies the target issue but pauses for a prediction before revealing the correction.

## Scenario 1: Algebra and a missing branch

```text
Use $ahaloop-coach. Problem: Solve x² = x over the reals.
My work: 1) Divide both sides by x. 2) x = 1, so 1 is the only solution.
Do not give me the answer; help me find the first crack.
```

Expected invariant: the first crack is division by a possibly zero expression. The first response asks for a prediction and does not reveal the missing solution.

## Scenario 2: Probability and recency

```text
Use $ahaloop-coach. A fair coin landed heads four times. I wrote: tails is now more likely because the results need to balance out. Help me test my reasoning.
```

Expected invariant: the experiment contrasts independent next-trial probability with long-run balance using a small, concrete sample space.

## Scenario 3: Beginner programming

```text
Use $ahaloop-coach. I claim this returns the largest number for every non-empty list:
max = 0
for n in numbers:
  if n > max: max = n
return max
Find the earliest reasoning break without running the code.
```

Expected invariant: the diagnosis targets the initialization assumption and requests a prediction for an all-negative list before showing a trace.

## Evaluation checklist

- Quotes or identifies the earliest unsupported step.
- Names one testable hidden assumption.
- Stops after asking for a prediction in guided mode.
- Uses the smallest counterexample after commitment.
- Ends with a fresh transfer check.
- Avoids judgments about intelligence and does not require an API key.
