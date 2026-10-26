/* script.js - picture bet practice (slots are display-only, presets feed the board)
   Patched to add two new modes:
     - 'randomSingle' : every chip in a preset displays the same random denomination 1..5
     - 'trueRandom'   : every chip in a preset displays its own random denomination 1..5
   The presets' last value (index 15) is the base total for denomination 1. We compute
   per-slot base contributions (baseValues) so that trueRandom can correctly compute
   the total when each chip has its own denomination.
*/

/* DOM refs */
const grid = document.getElementById('grid');
const feedback = document.getElementById('feedback');
const answerInput = document.getElementById('userAnswer');

/* Globals */
let mode = 1;                  // 1, 5, 'randomSingle', or 'trueRandom'
const numSlots = 15;
let slots = [];
let currentPreset = null;
let randomSingleValue = 1;

/* baseValues: per-slot base contribution (in £1 units) derived from the presets.
   These satisfy: for any preset, sum(baseValues[i] for i where preset[i]===1) === preset[15]
   (i.e. baseValues dot presetFlags = preset total at denomination 1)
*/
const baseValues = [5,11,5,17,35,17,8,17,8,17,35,17,8,17,8];

/* Your presets (each array has 16 values: first 15 are binary slot flags, index 15 = correct total in £1) */
const presets = [
  [0,0,0,0,0,0,0,1,0,0,1,0,0,0,0, 52],
  [0,0,0,0,0,0,0,0,0,1,1,0,0,0,0, 52],
  [0,0,0,0,0,0,0,0,0,0,1,1,0,0,0, 52],
  [0,0,0,0,0,0,0,0,0,0,1,0,0,1,0, 52],

  [0,0,0,0,0,0,0,1,0,1,1,0,0,0,0, 69],
  [0,0,0,0,0,0,0,1,0,0,1,1,0,0,0, 69],
  [0,0,0,0,0,0,0,1,0,0,1,0,0,1,0, 69],
  [0,0,0,0,0,0,0,0,0,1,1,1,0,0,0, 69],

  [0,0,0,0,0,0,0,1,0,1,1,1,0,0,0, 86],
  [0,0,0,0,0,0,0,1,0,0,1,1,0,1,0, 86],
  [0,0,0,0,0,0,0,0,0,1,1,1,0,1,0, 86],
  [0,0,0,0,0,0,0,1,0,1,1,0,0,1,0, 86],

  [0,0,0,0,0,0,0,1,0,1,1,1,0,1,0,103],

  [0,0,0,0,0,0,1,0,0,0,1,0,0,0,0, 43],
  [0,0,0,0,0,0,0,0,1,0,1,0,0,0,0, 43],
  [0,0,0,0,0,0,0,0,0,0,1,0,1,0,0, 43],
  [0,0,0,0,0,0,0,0,0,0,1,0,0,0,1, 43],

  [0,0,0,0,0,0,1,0,1,0,1,0,0,0,0, 51],

  [0,0,0,0,0,0,1,0,1,0,1,0,0,0,1, 59],

  [0,0,0,0,0,0,1,0,1,0,1,0,1,0,1, 67],

  [0,0,0,0,0,0,1,0,1,0,0,0,1,0,1, 32],

  [0,0,0,0,0,0,1,1,0,0,0,0,0,0,0, 25],
  [0,0,0,0,0,0,1,0,0,1,0,0,0,0,0, 25],
  [0,0,0,0,0,0,0,1,1,0,0,0,0,0,0, 25],
  [0,0,0,0,0,0,0,0,1,0,0,1,0,0,0, 25],
  [0,0,0,0,0,0,0,0,0,0,0,1,0,0,1, 25],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,1,1, 25],
  [0,0,0,0,0,0,0,0,0,0,0,0,1,1,0, 25],
  [0,0,0,0,0,0,0,0,0,1,0,0,1,0,0, 25],

  [0,0,0,0,0,0,1,1,1,0,0,0,0,0,0, 33],
  [0,0,0,0,0,0,0,0,0,0,0,0,1,1,1, 33],
  [0,0,0,0,0,0,1,0,0,1,0,0,1,0,0, 33],
  [0,0,0,0,0,0,0,0,1,0,0,1,0,0,1, 33],

  [0,0,0,0,0,0,1,1,1,0,0,0,1,1,1, 66],
  [0,0,0,0,0,0,1,0,1,1,0,1,1,0,1, 66],

  [0,0,0,0,0,0,1,1,1,1,0,1,1,1,1,100],

  [0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,135],

  [0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,102],
  [0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,102],

  [0,0,0,0,0,0,0,1,0,0,0,1,0,0,0, 34],
  [0,0,0,0,0,0,0,1,0,1,0,0,0,0,0, 34],
  [0,0,0,0,0,0,0,0,0,1,0,0,0,1,0, 34],
  [0,0,0,0,0,0,0,0,0,0,0,1,0,1,0, 34],

  [0,0,0,0,0,0,0,1,0,1,0,1,0,0,0, 51],
  [0,0,0,0,0,0,0,1,0,0,0,1,0,1,0, 51],
  [0,0,0,0,0,0,0,0,0,1,0,1,0,1,0, 51],
  [0,0,0,0,0,0,0,1,0,1,0,0,0,1,0, 51],

  [0,0,0,0,0,0,0,1,0,1,0,1,0,1,0, 68],

  [1,1,1,0,0,0,0,0,0,0,0,0,0,0,0, 21],
  [1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,156]
];

/* Create the 15 slot elements and append them to the grid.
   These are the circular placeholders you see; they sit above the overlay lines. */
function createSlots() {
  // ensure no duplicates if the function gets called again
  slots.forEach(s => s.remove());
  slots = [];

  for (let i = 0; i < numSlots; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.dataset.index = i;
    // slots are display-only in practice mode (no click toggle)
    grid.appendChild(slot);
    slots.push(slot);
  }
}

/* Reset/clear the visual board */
function resetGrid() {
  slots.forEach(slot => {
    slot.classList.remove('chip');
    slot.textContent = '';
    delete slot.dataset.denom;
  });
  currentPreset = null;
}

/* Load a preset into the board (show chips according to the first 15 values) */
function loadPreset(preset) {
  resetGrid();
  if (!preset) return;

  // If randomSingle mode, pick one value between 1–5 for this preset
  if (mode === 'randomSingle') {
    randomSingleValue = Math.floor(Math.random() * 5) + 1;
  }

  for (let i = 0; i < numSlots; i++) {
    if (preset[i] === 1) {
      const s = slots[i];
      s.classList.add('chip');

      let denom;
      if (mode === 1) {
        denom = 1;
      } else if (mode === 5) {
        denom = 5;
      } else if (mode === 'randomSingle') {
        denom = randomSingleValue;
      } else if (mode === 'trueRandom') {
        denom = Math.floor(Math.random() * 5) + 1;
      } else {
        // fallback to 1
        denom = 1;
      }

      s.textContent = denom; // display denomination on chip
      s.dataset.denom = denom; // store denom for checking
    }
  }
  currentPreset = preset;
}

/* choose a random preset and load it */
function pickRandomPreset() {
  if (!presets.length) return;
  const idx = Math.floor(Math.random() * presets.length);
  loadPreset(presets[idx]);
}

/* start practice session (pick a preset and focus the input) */
function startPractice() {
  pickRandomPreset();
  feedback.textContent = '';
  answerInput.value = '';
  answerInput.focus();
}

/* set denomination mode (1, 5, 'randomSingle' or 'trueRandom') */
function setMode(m) {
  // accept both numbers and strings passed from the buttons
  mode = m;
  // if a preset is currently shown, re-render chip labels with the new mode value
  if (currentPreset) loadPreset(currentPreset);
}

/* Check the user's answer when Enter is pressed */
answerInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    checkAnswer();
  }
});

function checkAnswer() {
  if (!currentPreset) {
    feedback.textContent = "Press 'Start Practice' to load a preset.";
    return;
  }

  const userVal = parseInt(answerInput.value, 10);
  if (Number.isNaN(userVal)) {
    feedback.textContent = "Please enter a number.";
    answerInput.value = '';
    answerInput.focus();
    return;
  }

  // Compute correct total by summing baseValues * per-slot denomination for slots used in the preset
  let correctVal = 0;
  for (let i = 0; i < numSlots; i++) {
    if (currentPreset[i] === 1) {
      const denom = parseInt(slots[i].dataset.denom, 10) || 1;
      correctVal += baseValues[i] * denom;
    }
  }

  if (userVal === correctVal) {
    feedback.textContent = '✅ Correct!';
    // short delay then load another random preset
    setTimeout(() => {
      pickRandomPreset();
      feedback.textContent = '';
      answerInput.value = '';
      answerInput.focus();
    }, 700);
  } else {
    feedback.textContent = '❌ Incorrect — try again.';
    answerInput.value = '';
    answerInput.focus();
  }
}

/* initialize the app */
createSlots();
