# AhaLoop — OpenAI Build Week competition plan

## Recommended track

**Education**

## One-line idea

Photograph or paste a student's attempted solution; AhaLoop finds the earliest reasoning break and turns the hidden misconception into a safe interactive counterexample before checking transfer on a new problem.

## Why this is a stronger hackathon project

- **Specific problem:** AI tutors often give polished answers without diagnosing how a learner's mental model went wrong.
- **Visible demo moment:** the missing solution reappears when the learner manipulates the counterexample lab.
- **Thoughtful GPT-5.6 use:** multimodal input, structured diagnostic reasoning, misconception inference, counterexample generation, and transfer-question generation.
- **Complete product loop:** attempt → diagnosis → prediction → experiment → transfer, rather than a chat box with a prompt.
- **Safe implementation:** GPT-5.6 returns structured observations; the browser never executes model-generated code.

## Ready-to-paste registration answer

**CATEGORY: Education**  
I will build AhaLoop, an AI learning tool that analyzes a student's typed or handwritten solution to identify the earliest reasoning mistake—not merely the wrong final answer—and turns the hidden misconception into an interactive counterexample. Built with Codex and GPT-5.6, it asks the learner to predict before revealing the explanation, then uses a fresh transfer question to verify that the concept was actually learned.

## MVP demo story

1. Load the problem “Solve x² = x” and the student's attempt that divides both sides by x.
2. AhaLoop identifies the first break: division by x silently assumes x is non-zero.
3. The learner predicts how many values satisfy the original equation.
4. The counterexample lab reveals that both x = 0 and x = 1 work, making the lost solution visible.
5. A transfer question asks the learner to solve x² = 3x without repeating the mistake.

## Three-minute video structure

- **0:00–0:20 — Problem:** AI is good at answering homework; learning depends on changing a mistaken mental model.
- **0:20–1:35 — Live product:** enter the example, show first-break diagnosis, make a prediction, manipulate the lab, answer the transfer question.
- **1:35–2:15 — GPT-5.6:** show image input and the structured output that creates diagnosis, counterexample observations, and transfer check.
- **2:15–2:40 — Codex:** briefly show the primary Codex build task and commit history; explain where it accelerated product design, implementation, and testing.
- **2:40–2:55 — Impact:** teachers see misconceptions; students receive help without answer dumping.
- **2:55–3:00 — End card:** AhaLoop — attempts deserve curiosity.

## Before submission

- Connect an OpenAI API key and test live GPT-5.6 output on at least 10 curated algebra attempts.
- Add graceful handling for a correct solution, unreadable image, and ambiguous reasoning.
- Deploy a public test instance or provide exact local setup instructions.
- Record a narrated public YouTube video under three minutes.
- Keep the repository README, sample problems, and setup instructions current.
- Include the primary Codex `/feedback` session ID and dated commit history.
- Submit before **July 21, 2026 at 5:00 PM PT**.

## Official references

- [OpenAI Build Week](https://openai.com/build-week/)
- [Devpost challenge requirements and judging criteria](https://openai.devpost.com/)
