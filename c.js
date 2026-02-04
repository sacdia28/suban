// =======================
// Click & Double Click
// =======================
const clickBtn = document.getElementById("clickBtn");
const dblClickBtn = document.getElementById("dblClickBtn");
const clickOutput = document.getElementById("clickOutput");

clickBtn.addEventListener("click", () => {
  clickOutput.textContent = "Button clicked!";
  clickBtn.style.background = "#0d7f73";
  console.log("click");
});

dblClickBtn.addEventListener("dblclick", () => {
  clickOutput.textContent = "Button double-clicked!";
  dblClickBtn.textContent = "Wow!";
  console.log("dblclick");
});

// =======================
// Hover Events
// =======================
const hoverBox = document.getElementById("hoverBox");
const hoverOutput = document.getElementById("hoverOutput");

hoverBox.addEventListener("mouseover", () => {
  hoverBox.style.background = "#38ef7d";
  hoverBox.textContent = "Hovering!";
});

hoverBox.addEventListener("mouseout", () => {
  hoverBox.style.background = "#ffcccc";
  hoverBox.textContent = "Hover over me!";
});

hoverBox.addEventListener("mouseenter", () => {
  hoverOutput.textContent = "Mouse entered!";
});

hoverBox.addEventListener("mouseleave", () => {
  hoverOutput.textContent = "Mouse left!";
});

// =======================
// Focus & Blur
// =======================
const focusInput = document.getElementById("focusInput");
const focusOutput = document.getElementById("focusOutput");

focusInput.addEventListener("focus", () => {
  focusOutput.textContent = "Input focused";
  focusInput.style.border = "2px solid #11998e";
});

focusInput.addEventListener("blur", () => {
  focusOutput.textContent = "Input blurred";
  focusInput.style.border = "1px solid #ccc";
  console.log("Value:", focusInput.value);
});

// =======================
// Input & Change
// =======================
const liveInput = document.getElementById("liveInput");
const selectInput = document.getElementById("selectInput");
const inputOutput = document.getElementById("inputOutput");

liveInput.addEventListener("input", () => {
  inputOutput.textContent = "Typing: " + liveInput.value;
});

liveInput.addEventListener("keyup", () => {
  inputOutput.textContent =
    "Typing: " + liveInput.value + " | Characters: " + liveInput.value.length;
});

selectInput.addEventListener("change", () => {
  inputOutput.textContent = "Selected: " + selectInput.value;
  alert("You selected: " + selectInput.value);
});

// =======================
// Keyboard Event
// =======================
const keyInput = document.getElementById("keyInput");
const keyOutput = document.getElementById("keyOutput");

keyInput.addEventListener("keydown", (e) => {
  keyOutput.textContent = "Key pressed: " + e.key;

  if (e.key === "Enter") {
    keyOutput.textContent = "Enter pressed!";
  }

  if (e.key === "Backspace") {
    keyOutput.textContent = "";
  }
});

// =======================
// Scroll Event
// =======================
const scrollCard = document.querySelector(".card[style]");
const scrollContent = document.getElementById("scrollContent");
const scrollOutput = document.getElementById("scrollOutput");

scrollCard.addEventListener("scroll", () => {
  scrollOutput.textContent = "Scroll position: " + scrollCard.scrollTop;

  if (scrollCard.scrollTop > 100) {
    scrollContent.style.background =
      "linear-gradient(to bottom, #38ef7d, #11998e)";
  }

  if (
    scrollCard.scrollTop + scrollCard.clientHeight >=
    scrollCard.scrollHeight
  ) {
    scrollOutput.textContent = "Scrolled to bottom!";
  }
});

// =======================
// Context Menu
// =======================
const contextBox = document.getElementById("contextBox");
const contextOutput = document.getElementById("contextOutput");

contextBox.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  contextOutput.textContent = "Right click detected!";
  contextBox.style.background = "yellow";
});

// =======================
// Event Delegation
// =======================
const delegationList = document.getElementById("delegationList");
const delegationOutput = document.getElementById("delegationOutput");

delegationList.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    delegationOutput.textContent =
      "Clicked: " + e.target.textContent;
  }
});

delegationList.addEventListener("mouseover", (e) => {
  if (e.target.tagName === "LI") {
    e.target.style.background = "#e0f7fa";
  }
});

delegationList.addEventListener("mouseout", (e) => {
  if (e.target.tagName === "LI") {
    e.target.style.background = "";
  }
});

delegationList.addEventListener("dblclick", (e) => {
  if (e.target.tagName === "LI") {
    e.target.remove();
  }
});