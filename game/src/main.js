const state = {
  activeItem: null,
  lanternLit: false,
  doorOpen: false,
  signRead: false
};

const dialogue = document.querySelector("#dialogue");
const speaker = document.querySelector("#speaker");
const dialogueText = document.querySelector("#dialogueText");
const continueButton = document.querySelector("#continueButton");
const items = [...document.querySelectorAll(".item")];
const hotspots = [...document.querySelectorAll(".hotspot")];
const lantern = document.querySelector("#lantern");
const door = document.querySelector("#observatory");
const sign = document.querySelector("#pondSign");

let audioContext = null;

function showDialogue(name, text) {
  speaker.textContent = name;
  dialogueText.textContent = text;
  dialogue.classList.remove("hidden");
}

function hideDialogue() {
  dialogue.classList.add("hidden");
}

function tone(frequency, duration = 0.12) {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === "suspended") audioContext.resume();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.045, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function selectItem(itemName) {
  state.activeItem = state.activeItem === itemName ? null : itemName;
  items.forEach((item) => item.classList.toggle("active", item.dataset.item === state.activeItem));
  if (state.activeItem === "key") showDialogue("MIRA", "A small brass key. The observatory tooth is the only lock I can see.");
  if (state.activeItem === "vial") showDialogue("MIRA", "Moon dew, captured in Stillwater. It should wake old glass.");
}

items.forEach((item) => {
  item.addEventListener("click", () => selectItem(item.dataset.item));
});

continueButton.addEventListener("click", hideDialogue);

hotspots.forEach((hotspot) => {
  hotspot.addEventListener("click", () => {
    const target = hotspot.dataset.hotspot;

    if (target === "sign") {
      state.signRead = true;
      sign.setAttribute("opacity", ".78");
      showDialogue("POND NOTICE", "LIGHT THE LANTERN WITH MOON DEW. WHEN IT ANSWERS THE DOOR, UNLOCK THE FIRST STAR.");
      tone(220);
    }

    if (target === "lantern") {
      if (state.lanternLit) {
        showDialogue("MIRA", "The lantern is awake. Its pale beam reaches for the observatory.");
      } else if (state.activeItem === "vial") {
        state.lanternLit = true;
        lantern.querySelector("path:nth-of-type(2)").setAttribute("fill", "#ffe49a");
        lantern.querySelector("ellipse").setAttribute("fill", "#07131e");
        showDialogue("THE LANTERN", "A breath of blue fire wakes in the brass. The observatory door is listening.");
        tone(392, 0.28);
        state.activeItem = null;
        items.forEach((item) => item.classList.remove("active"));
      } else {
        showDialogue("MIRA", "It is cold and dark. It needs moon dew, not a brass key.");
      }
    }

    if (target === "door") {
      if (state.doorOpen) {
        showDialogue("SABLE", "Welcome back, Mira. The first star will rise in our hands.");
      } else if (!state.lanternLit) {
        showDialogue("MIRA", "The lock is warm, but the lantern has not answered it yet.");
      } else if (state.activeItem === "key") {
        state.doorOpen = true;
        door.querySelector("rect[width='120']").setAttribute("fill", "#d99f58");
        showDialogue("SABLE", "Mira! The harbor bell is safe again. You brought the first light home.");
        tone(523.25, 0.35);
        setTimeout(() => tone(659.25, 0.45), 180);
        state.activeItem = null;
        items.forEach((item) => item.classList.remove("active"));
      } else {
        showDialogue("MIRA", "The lock accepts a brass key. I am one step away.");
      }
    }
  });
});

document.querySelector("#soundButton").addEventListener("click", (event) => {
  event.currentTarget.textContent = event.currentTarget.textContent.includes("on")
    ? "♪ Sound"
    : "♪ Sound on";
  tone(330);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideDialogue();
  if (event.key === "1") selectItem("key");
  if (event.key === "2") selectItem("vial");
});
