import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("./public", import.meta.url));
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || "127.0.0.1";
const MODEL = process.env.OPENAI_MODEL || "gpt-5.6";

const demoDiagnosis = {
  source: "demo",
  topic: "Algebra · solving equations",
  summary: "You used a legal-looking operation that quietly removed one possible solution.",
  firstBreak: {
    step: 1,
    quote: "Divide both sides by x, giving x = 1.",
    title: "Dividing by an unknown can erase the zero case",
    explanation: "Dividing by x assumes x is not zero. But zero satisfies the original equation, so this step discards a valid solution before it can be checked.",
    confidence: 0.97
  },
  misconception: {
    label: "Hidden non-zero assumption",
    belief: "I can divide both sides by the same expression without checking whether it could be zero."
  },
  prediction: {
    question: "Before revealing the graph: how many values make x² and x equal between −2 and 2?",
    options: ["Only one", "Two values", "Every value"],
    correctIndex: 1,
    feedback: "There are two intersections: x = 0 and x = 1. Dividing by x kept 1 but made 0 disappear."
  },
  lab: {
    title: "Drag x and watch the missing solution reappear",
    variable: "x",
    leftLabel: "x²",
    rightLabel: "x",
    cases: [
      { variableValue: "−2", leftValue: "4", rightValue: "−2", matches: false, note: "The two sides do not match here." },
      { variableValue: "−1", leftValue: "1", rightValue: "−1", matches: false, note: "The two sides do not match here." },
      { variableValue: "0", leftValue: "0", rightValue: "0", matches: true, note: "Zero is the solution that division by x erased." },
      { variableValue: "0.5", leftValue: "0.25", rightValue: "0.5", matches: false, note: "The two sides do not match here." },
      { variableValue: "1", leftValue: "1", rightValue: "1", matches: true, note: "One is the solution your method preserved." },
      { variableValue: "2", leftValue: "4", rightValue: "2", matches: false, note: "The two sides do not match here." }
    ],
    insight: "A safer move is x² − x = 0 → x(x − 1) = 0, which preserves both branches."
  },
  transfer: {
    question: "Solve x² = 3x without losing a solution. Which answer is complete?",
    options: ["x = 3", "x = 0 or x = 3", "x = 0"],
    correctIndex: 1,
    explanation: "Factor first: x(x − 3) = 0, so either factor can be zero."
  }
};

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["topic", "summary", "firstBreak", "misconception", "prediction", "lab", "transfer"],
  properties: {
    topic: { type: "string" },
    summary: { type: "string" },
    firstBreak: {
      type: "object", additionalProperties: false,
      required: ["step", "quote", "title", "explanation", "confidence"],
      properties: {
        step: { type: "integer" }, quote: { type: "string" }, title: { type: "string" },
        explanation: { type: "string" }, confidence: { type: "number" }
      }
    },
    misconception: {
      type: "object", additionalProperties: false, required: ["label", "belief"],
      properties: { label: { type: "string" }, belief: { type: "string" } }
    },
    prediction: {
      type: "object", additionalProperties: false,
      required: ["question", "options", "correctIndex", "feedback"],
      properties: {
        question: { type: "string" }, options: { type: "array", minItems: 3, maxItems: 3, items: { type: "string" } },
        correctIndex: { type: "integer", minimum: 0, maximum: 2 }, feedback: { type: "string" }
      }
    },
    lab: {
      type: "object", additionalProperties: false,
      required: ["title", "variable", "leftLabel", "rightLabel", "cases", "insight"],
      properties: {
        title: { type: "string" }, variable: { type: "string" }, leftLabel: { type: "string" },
        rightLabel: { type: "string" },
        cases: {
          type: "array", minItems: 5, maxItems: 9, items: {
            type: "object", additionalProperties: false,
            required: ["variableValue", "leftValue", "rightValue", "matches", "note"],
            properties: {
              variableValue: { type: "string" }, leftValue: { type: "string" }, rightValue: { type: "string" },
              matches: { type: "boolean" }, note: { type: "string" }
            }
          }
        },
        insight: { type: "string" }
      }
    },
    transfer: {
      type: "object", additionalProperties: false,
      required: ["question", "options", "correctIndex", "explanation"],
      properties: {
        question: { type: "string" }, options: { type: "array", minItems: 3, maxItems: 3, items: { type: "string" } },
        correctIndex: { type: "integer", minimum: 0, maximum: 2 }, explanation: { type: "string" }
      }
    }
  }
};

function sendJson(res, status, value) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(value));
}

async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 8_000_000) throw new Error("Request is too large.");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

function extractOutputText(response) {
  if (response.output_text) return response.output_text;
  for (const item of response.output || []) {
    for (const content of item.content || []) {
      if (content.type === "output_text" && content.text) return content.text;
    }
  }
  throw new Error("The model returned no text output.");
}

async function analyzeWithOpenAI({ problem, reasoning, image }) {
  const content = [{
    type: "input_text",
    text: `PROBLEM:\n${problem}\n\nSTUDENT REASONING:\n${reasoning || "The reasoning is provided in the attached image."}`
  }];
  if (image) content.push({ type: "input_image", image_url: image, detail: "high" });

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL,
      reasoning: { effort: "medium" },
      instructions: [
        "You are AhaLoop, an expert diagnostic tutor.",
        "Find the earliest reasoning step that makes an unjustified inference; do not merely mark the final answer wrong.",
        "Be encouraging, concise, and specific. Teach through prediction and a minimal counterexample before explanation.",
        "Build the lab as 5–9 safe observation cases ordered by the variable; include the minimal counterexample and do not return executable code or formulas.",
        "The three multiple-choice options must be plausible and have exactly one correct answer."
      ].join(" "),
      input: [{ role: "user", content }],
      text: { format: { type: "json_schema", name: "reasoning_diagnosis", strict: true, schema } },
      max_output_tokens: 2500
    })
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`OpenAI API ${response.status}: ${body.slice(0, 500)}`);
  }
  const data = await response.json();
  return { ...JSON.parse(extractOutputText(data)), source: "gpt-5.6" };
}

async function serveStatic(req, res) {
  const requested = new URL(req.url, `http://${req.headers.host}`).pathname;
  const relative = requested === "/" ? "index.html" : requested.slice(1);
  const safePath = normalize(relative).replace(/^(\.\.(\/|\\|$))+/, "");
  const path = join(ROOT, safePath);
  if (!path.startsWith(ROOT)) return sendJson(res, 403, { error: "Forbidden" });
  try {
    const body = await readFile(path);
    const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml" };
    res.writeHead(200, { "content-type": `${types[extname(path)] || "application/octet-stream"}; charset=utf-8` });
    res.end(body);
  } catch {
    sendJson(res, 404, { error: "Not found" });
  }
}

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/api/health") {
    return sendJson(res, 200, { ok: true, mode: process.env.OPENAI_API_KEY ? "live" : "demo", model: MODEL });
  }
  if (req.method === "POST" && req.url === "/api/analyze") {
    try {
      const input = await readJson(req);
      if (!input.problem?.trim()) return sendJson(res, 400, { error: "Add a problem first." });
      if (!input.reasoning?.trim() && !input.image) return sendJson(res, 400, { error: "Add the student's reasoning or a photo." });
      const diagnosis = process.env.OPENAI_API_KEY ? await analyzeWithOpenAI(input) : demoDiagnosis;
      return sendJson(res, 200, diagnosis);
    } catch (error) {
      console.error(error);
      return sendJson(res, 500, { error: "Analysis failed. Check the server log and API configuration." });
    }
  }
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });
  return serveStatic(req, res);
});

server.listen(PORT, HOST, () => {
  console.log(`AhaLoop is running at http://${HOST}:${PORT}`);
  console.log(process.env.OPENAI_API_KEY ? `Optional API mode · ${MODEL}` : "Web demo mode · install AhaLoop Coach for live GPT-5.6 without an API key");
});
