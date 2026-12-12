const cases = [
  {
    clue: "Murphy loves to share a snack. He said, “Find me where colorful fruit is piled high and neighbors trade recipes!”",
    destination: "Sunbeam Market",
    scene: "🍎",
    caption: "Stalls are full of fresh fruit and friendly chatter.",
    spots: [
      { icon: "🍎", text: "Fruit stand", key: "fruit" },
      { icon: "🌷", text: "Flower cart", key: "flowers" },
      { icon: "📮", text: "Post box", key: "post" }
    ],
    target: "fruit",
    choicePrompt: "A little kid dropped their basket. What would you do?",
    choices: [
      { icon: "🤝", text: "Help pick up the fruit together.", good: true },
      { icon: "🏃", text: "Race off before anyone notices.", good: false },
      { icon: "🍎", text: "Keep the fruit you found.", good: false }
    ],
    response: "You helped gather every apple. What a thoughtful teammate!"
  },
  {
    clue: "“I followed the sound of giggles and splashing!” Murphy wrote. “Look for the place with a big blue fountain.”",
    destination: "Rainbow Park",
    scene: "⛲",
    caption: "A bright fountain bubbles beside the playground.",
    spots: [
      { icon: "🛝", text: "Playground", key: "playground" },
      { icon: "⛲", text: "Fountain", key: "fountain" },
      { icon: "🌳", text: "Old oak tree", key: "oak" }
    ],
    target: "fountain",
    choicePrompt: "Two friends both want the same swing. How can you help?",
    choices: [
      { icon: "⏳", text: "Suggest they take turns and cheer each other on.", good: true },
      { icon: "🙈", text: "Pretend you didn't see them.", good: false },
      { icon: "📣", text: "Tell them to argue louder.", good: false }
    ],
    response: "Taking turns means everyone gets a chance to play. Great thinking!"
  },
  {
    clue: "“My last stop is somewhere cozy, with a blanket spread out under a tree. Bring a story to share!”",
    destination: "Clover Cove",
    scene: "🧺",
    caption: "A shady picnic spot waits beside the sparkling water.",
    spots: [
      { icon: "🛶", text: "Little dock", key: "dock" },
      { icon: "🧺", text: "Picnic blanket", key: "picnic" },
      { icon: "🪁", text: "Kite hill", key: "kite" }
    ],
    target: "picnic",
    choicePrompt: "Murphy has one storybook and lots of friends. What's a caring idea?",
    choices: [
      { icon: "📖", text: "Read the story aloud so everyone can enjoy it.", good: true },
      { icon: "🔒", text: "Hide it so nobody else can read it.", good: false },
      { icon: "👋", text: "Leave without saying hello.", good: false }
    ],
    response: "Everyone gathered close for story time. Sharing made the moment brighter!"
  }
];

const destinations = [
  { name: "Sunbeam Market", detail: "A bustling little town", icon: "🍊" },
  { name: "Rainbow Park", detail: "Playtime under the sun", icon: "🎈" },
  { name: "Clover Cove", detail: "A peaceful seaside spot", icon: "⛵" },
  { name: "Cloudtop Library", detail: "A cozy corner of stories", icon: "📚" }
];

const welcome = document.querySelector("#welcome");
const play = document.querySelector("#play");
const ending = document.querySelector("#ending");
const clueText = document.querySelector("#clue-text");
const caseKicker = document.querySelector("#case-kicker");
const stepTitle = document.querySelector("#step-title");
const progressLabel = document.querySelector("#progress-label");
const progressFill = document.querySelector("#progress-fill");
const destinationList = document.querySelector("#destination-list");
const mapFeedback = document.querySelector("#map-feedback");
const mapPanel = document.querySelector("#map-panel");
const searchPanel = document.querySelector("#search-panel");
const choicePanel = document.querySelector("#choice-panel");
const searchHeading = document.querySelector("#search-heading");
const searchSubheading = document.querySelector("#search-subheading");
const sceneArt = document.querySelector("#scene-art");
const spotList = document.querySelector("#spot-list");
const searchFeedback = document.querySelector("#search-feedback");
const choicePrompt = document.querySelector("#choice-prompt");
const choiceList = document.querySelector("#choice-list");
const choiceFeedback = document.querySelector("#choice-feedback");

let caseIndex = 0;
let wrongGuesses = 0;

function showScreen(screen) {
  welcome.hidden = screen !== "welcome";
  play.hidden = screen !== "play";
  ending.hidden = screen !== "ending";
}

function updateProgress() {
  progressLabel.textContent = `${caseIndex} of ${cases.length} found`;
  progressFill.style.width = `${(caseIndex / cases.length) * 100}%`;
  caseKicker.textContent = caseIndex === cases.length
    ? "ALL CASES SOLVED"
    : `CASE ${caseIndex + 1} OF ${cases.length}`;
}

function startGame() {
  caseIndex = 0;
  showScreen("play");
  loadCase();
}

function loadCase() {
  const current = cases[caseIndex];
  wrongGuesses = 0;
  updateProgress();
  stepTitle.textContent = caseIndex === 0 ? "Your first clue" : "Your next clue";
  clueText.textContent = current.clue;
  mapPanel.hidden = false;
  searchPanel.hidden = true;
  choicePanel.hidden = true;
  mapFeedback.textContent = "";
  mapFeedback.classList.remove("is-wrong");
  destinationList.replaceChildren();

  destinations.forEach((place) => {
    const button = document.createElement("button");
    button.className = "destination";
    button.type = "button";
    button.innerHTML = `<span class="destination-emoji" aria-hidden="true">${place.icon}</span><span><strong>${place.name}</strong><small>${place.detail}</small></span>`;
    button.addEventListener("click", () => chooseDestination(place.name));
    destinationList.append(button);
  });
}

function chooseDestination(name) {
  const current = cases[caseIndex];
  if (name !== current.destination) {
    mapFeedback.textContent = `Not quite! ${name} is lovely, but look for the place that matches Murphy's clue.`;
    mapFeedback.classList.add("is-wrong");
    return;
  }
  mapFeedback.textContent = "";
  mapFeedback.classList.remove("is-wrong");
  stepTitle.textContent = "Explore the place";
  mapPanel.hidden = true;
  searchPanel.hidden = false;
  searchHeading.textContent = `You're at ${current.destination}!`;
  searchSubheading.textContent = current.caption;
  sceneArt.innerHTML = `<span class="scene-main">${current.scene}</span>`;
  searchFeedback.textContent = "";
  searchFeedback.classList.remove("is-wrong");
  spotList.replaceChildren();
  current.spots.forEach((spot) => {
    const button = document.createElement("button");
    button.className = "spot";
    button.type = "button";
    button.innerHTML = `<span aria-hidden="true">${spot.icon}</span>${spot.text}`;
    button.addEventListener("click", () => inspectSpot(spot.key));
    spotList.append(button);
  });
}

function inspectSpot(key) {
  const current = cases[caseIndex];
  if (key !== current.target) {
    wrongGuesses += 1;
    searchFeedback.textContent = wrongGuesses > 1
      ? "A good try! Look for the landmark Murphy mentioned in the clue."
      : "Not this spot, but keep exploring. Which place fits Murphy's words?";
    searchFeedback.classList.add("is-wrong");
    return;
  }
  searchPanel.hidden = true;
  choicePanel.hidden = false;
  stepTitle.textContent = "A caring choice";
  choicePrompt.textContent = current.choicePrompt;
  choiceFeedback.textContent = "";
  choiceFeedback.classList.remove("is-wrong");
  choiceList.replaceChildren();
  current.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.type = "button";
    button.innerHTML = `<span aria-hidden="true">${choice.icon}</span>${choice.text}`;
    button.addEventListener("click", () => makeChoice(choice.good));
    choiceList.append(button);
  });
}

function makeChoice(isKind) {
  if (!isKind) {
    choiceFeedback.textContent = "Think about sharing, helping, or taking turns. You can try another idea!";
    choiceFeedback.classList.add("is-wrong");
    return;
  }
  choiceFeedback.classList.remove("is-wrong");
  choiceFeedback.textContent = cases[caseIndex].response;
  choiceList.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  window.setTimeout(() => {
    caseIndex += 1;
    if (caseIndex === cases.length) {
      updateProgress();
      showScreen("ending");
      return;
    }
    loadCase();
  }, 1300);
}

document.querySelector("#start-game").addEventListener("click", startGame);
document.querySelector("#restart-game").addEventListener("click", startGame);
document.querySelector("#play-again").addEventListener("click", startGame);

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Offline support could not be enabled.", error);
    });
  });
}
