const $ = (selector) => document.querySelector(selector);

const problem = $("#problem");
const reasoning = $("#reasoning");
const analyzeButton = $("#analyze-button");
const imageInput = $("#image-input");
const imagePreview = $("#image-preview");
const uploadZone = $("#upload-zone");
let imageData = null;
let diagnosis = null;

const example = {
  problem: "Solve x² = x. Find every real solution.",
  reasoning: "1. Divide both sides by x, giving x = 1.\n2. Therefore the only solution is x = 1."
};

async function checkMode() {
  try {
    const status = await fetch("/api/health").then((response) => response.json());
    const indicator = $("#mode-indicator");
    indicator.textContent = status.mode === "live" ? `Optional API · ${status.model}` : "Web demo · no API key";
    indicator.classList.toggle("live", status.mode === "live");
  } catch {
    $("#mode-indicator").textContent = "Offline";
  }
}

function loadExample() {
  problem.value = example.problem;
  reasoning.value = example.reasoning;
  problem.focus();
}

function readImage(file) {
  if (!file) return;
  if (file.size > 6_000_000) return alert("Please use an image smaller than 6 MB.");
  const reader = new FileReader();
  reader.onload = () => {
    imageData = reader.result;
    imagePreview.src = imageData;
    imagePreview.style.display = "block";
  };
  reader.readAsDataURL(file);
}

function renderChoices(container, item, feedback, onAnswer) {
  container.innerHTML = "";
  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.textContent = option;
    button.addEventListener("click", () => {
      [...container.children].forEach((child, childIndex) => {
        child.disabled = true;
        if (childIndex === item.correctIndex) child.classList.add("correct");
      });
      if (index !== item.correctIndex) button.classList.add("wrong");
      feedback.textContent = item.feedback || item.explanation;
      feedback.classList.remove("hidden");
      onAnswer?.(index === item.correctIndex);
    });
    container.appendChild(button);
  });
}

function updateLab() {
  const lab = diagnosis.lab;
  const index = Number($("#lab-slider").value);
  const observation = lab.cases[index];
  $("#slider-output").textContent = observation.variableValue;
  $("#left-value").textContent = observation.leftValue;
  $("#right-value").textContent = observation.rightValue;
  $("#equal-sign").textContent = observation.matches ? "=" : "≠";
  $("#match-fill").style.width = observation.matches ? "100%" : "18%";
  $("#match-fill").style.background = observation.matches ? "#1c5a40" : "#d78c60";
  $("#match-copy").textContent = observation.note;
}

function renderResults(data) {
  diagnosis = data;
  $("#result-topic").textContent = data.topic;
  $("#ai-badge").textContent = data.source === "demo" ? "Curated demo" : "Analyzed by GPT-5.6";
  $("#confidence").textContent = `${Math.round(data.firstBreak.confidence * 100)}% confidence`;
  $("#break-quote").textContent = `Step ${data.firstBreak.step}: “${data.firstBreak.quote}”`;
  $("#break-title").textContent = data.firstBreak.title;
  $("#break-explanation").textContent = data.firstBreak.explanation;
  $("#hidden-belief").textContent = data.misconception.belief;
  $("#prediction-question").textContent = data.prediction.question;
  renderChoices($("#prediction-options"), data.prediction, $("#prediction-feedback"), () => {
    $("#lab-card").classList.remove("locked");
    $("#lock-label").textContent = "Unlocked";
  });

  const lab = data.lab;
  $("#lab-title").textContent = lab.title;
  $("#slider-label").textContent = lab.variable;
  $("#left-label").textContent = lab.leftLabel;
  $("#right-label").textContent = lab.rightLabel;
  $("#lab-insight").textContent = lab.insight;
  const slider = $("#lab-slider");
  Object.assign(slider, { min: 0, max: lab.cases.length - 1, step: 1, value: Math.floor((lab.cases.length - 1) / 2) });
  slider.oninput = updateLab;
  updateLab();

  $("#transfer-question").textContent = data.transfer.question;
  renderChoices($("#transfer-options"), data.transfer, $("#transfer-feedback"));
  $("#prediction-feedback").classList.add("hidden");
  $("#transfer-feedback").classList.add("hidden");
  $("#lab-card").classList.add("locked");
  $("#lock-label").textContent = "Answer the prediction to unlock";
  $("#results").classList.remove("hidden");
  setTimeout(() => $("#results").scrollIntoView({ behavior: "smooth", block: "start" }), 100);
}

async function analyze() {
  if (!problem.value.trim()) return problem.focus();
  if (!reasoning.value.trim() && !imageData) return reasoning.focus();
  analyzeButton.disabled = true;
  analyzeButton.querySelector("span").textContent = "Tracing your reasoning…";
  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ problem: problem.value, reasoning: reasoning.value, image: imageData })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Analysis failed");
    renderResults(data);
  } catch (error) {
    alert(error.message);
  } finally {
    analyzeButton.disabled = false;
    analyzeButton.querySelector("span").textContent = "Find the first crack";
  }
}

$("#load-example").addEventListener("click", loadExample);
analyzeButton.addEventListener("click", analyze);
imageInput.addEventListener("change", () => readImage(imageInput.files[0]));
["dragenter", "dragover"].forEach((eventName) => uploadZone.addEventListener(eventName, (event) => { event.preventDefault(); uploadZone.classList.add("drag"); }));
["dragleave", "drop"].forEach((eventName) => uploadZone.addEventListener(eventName, (event) => { event.preventDefault(); uploadZone.classList.remove("drag"); }));
uploadZone.addEventListener("drop", (event) => readImage(event.dataTransfer.files[0]));

checkMode();
