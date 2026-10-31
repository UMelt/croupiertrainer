
canvas = document.getElementById("betsCanvas");
background = document.getElementById("canvasBackground")
ctx = canvas.getContext('2d');


// ----- Globals -----
const ROWS = 5;
const COLS = 3;
const CHIP_RADIUS = 45;
const GAP = CHIP_RADIUS * 0.5;
const PADDING = CHIP_RADIUS * 1;

const gridW = COLS * (CHIP_RADIUS * 2) + (COLS - 1) * GAP;
const gridH = ROWS * (CHIP_RADIUS * 2) + (ROWS - 1) * GAP;

canvas.width = gridW + PADDING * 2;
canvas.height = gridH + PADDING * 1.75;

background.style.width = canvas.width + 'px';
background.style.height = canvas.height + 'px';
background.style.margin = '0 auto';

canvas.style.display = 'block';

const startX = PADDING + CHIP_RADIUS;
const startY = PADDING + CHIP_RADIUS * 0.25;



// ----- Chip Initialisation -----
class Chip {

    // const chip = {
    //     x: 200,
    //     y: 200,
    //     radius: 50,
    //     colour: 'teal'
    // };

    constructor(x, y, radius, colour, value) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.colour = colour;
        this.value = value;
    }

    draw(ctx) {
        if (this.value != 0){
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.colour
            ctx.fill()

            // ctx.fillStyle = 'white';
            // ctx.font = `bold ${this.radius}px Arial`;
            // ctx.textAlign = 'center';
            // ctx.textBaseline = 'middle';
            // ctx.fillText(this.value, this.x, this.y);
        }
    }
}

function createChips(){
    let chips = [];
    let patterni = 0
    for (let row = 0; row < ROWS; row++) {
        if (row === 1) {
            continue;
        }
        for (let col = 0; col < COLS; col++) {
            const x = startX + col * (CHIP_RADIUS * 2 + GAP);
            const y = startY + row * (CHIP_RADIUS * 2 + GAP);
            chips.push(new Chip(x, y, CHIP_RADIUS, 'grey', currentPattern.slots[patterni]));
            patterni++;
        }
    }
    return chips
}


// ----- Chip Value / Pattern -----
const odds = [5, 11, 5, 8, 17, 8, 17, 35, 17, 8, 17, 8]

const patterns = [
  // Lollipop
  { type: 'Lollipop', slots: [0,0,0,0,1,0,0,1,0,0,0,0] },
  { type: 'Lollipop', slots: [0,0,0,0,0,0,1,1,0,0,0,0] },
  { type: 'Lollipop', slots: [0,0,0,0,0,0,0,1,1,0,0,0] },
  { type: 'Lollipop', slots: [0,0,0,0,0,0,0,1,0,0,1,0] },
  // Bone
  { type: 'Bone', slots: [0,0,0,0,1,0,1,1,0,0,0,0] },
  { type: 'Bone', slots: [0,0,0,0,1,0,0,1,1,0,0,0] },
  { type: 'Bone', slots: [0,0,0,0,1,0,0,1,0,0,1,0] },
  { type: 'Bone', slots: [0,0,0,0,0,0,1,1,1,0,0,0] },
  // Tetris
  { type: 'Tetris', slots: [0,0,0,0,1,0,1,1,1,0,0,0] },
  { type: 'Tetris', slots: [0,0,0,0,1,0,0,1,1,0,1,0] },
  { type: 'Tetris', slots: [0,0,0,0,0,0,1,1,1,0,1,0] },
  { type: 'Tetris', slots: [0,0,0,0,1,0,1,1,0,0,1,0] },
  // Plus
  { type: 'Plus', slots: [0,0,0,0,1,0,1,1,1,0,1,0] },
  // Diagonal
  { type: 'Diagonal', slots: [0,0,0,1,0,0,0,1,0,0,0,0] },
  { type: 'Diagonal', slots: [0,0,0,0,0,1,0,1,0,0,0,0] },
  { type: 'Diagonal', slots: [0,0,0,0,0,0,0,1,0,1,0,0] },
  { type: 'Diagonal', slots: [0,0,0,0,0,0,0,1,0,0,0,1] },
  // Mickey Mouse
  { type: 'Mickey Mouse', slots: [0,0,0,1,0,1,0,1,0,0,0,0] },
  { type: 'Mickey Mouse', slots: [0,0,0,1,0,0,0,1,0,1,0,0] },
  { type: 'Mickey Mouse', slots: [0,0,0,0,0,0,0,1,0,1,0,1] },
  { type: 'Mickey Mouse', slots: [0,0,0,0,0,1,0,1,0,0,0,1] },
  { type: 'Mickey Mouse', slots: [0,0,0,0,1,0,1,0,1,0,0,0] },
  { type: 'Mickey Mouse', slots: [0,0,0,0,1,0,0,0,1,0,1,0] },
  { type: 'Mickey Mouse', slots: [0,0,0,0,0,0,1,0,1,0,1,0] },
  { type: 'Mickey Mouse', slots: [0,0,0,0,1,0,1,0,0,0,1,0] },
  // Claw
  { type: 'Claw', slots: [0,0,0,1,0,1,0,1,0,0,0,1] },
  { type: 'Claw', slots: [0,0,0,1,0,1,0,1,0,1,0,0] },
  { type: 'Claw', slots: [0,0,0,0,0,1,0,1,0,1,0,1] },
  { type: 'Claw', slots: [0,0,0,1,0,0,0,1,0,1,0,1] },
  // Five
  { type: 'Five', slots: [0,0,0,1,0,1,0,1,0,1,0,1] },
  // Corners
  { type: 'Corners', slots: [0,0,0,1,0,1,0,0,0,1,0,1] },
  // Domino
  { type: 'Domino', slots: [0,0,0,1,1,0,0,0,0,0,0,0] },
  { type: 'Domino', slots: [0,0,0,1,0,0,1,0,0,0,0,0] },
  { type: 'Domino', slots: [0,0,0,0,1,1,0,0,0,0,0,0] },
  { type: 'Domino', slots: [0,0,0,0,0,1,0,0,1,0,0,0] },
  { type: 'Domino', slots: [0,0,0,0,0,0,0,0,1,0,0,1] },
  { type: 'Domino', slots: [0,0,0,0,0,0,0,0,0,0,1,1] },
  { type: 'Domino', slots: [0,0,0,0,0,0,0,0,0,1,1,0] },
  { type: 'Domino', slots: [0,0,0,0,0,0,1,0,0,1,0,0] },
  // Triple
  { type: 'Triple', slots: [0,0,0,1,1,1,0,0,0,0,0,0] },
  { type: 'Triple', slots: [0,0,0,0,0,0,0,0,0,1,1,1] },
  { type: 'Triple', slots: [0,0,0,1,0,0,1,0,0,1,0,0] },
  { type: 'Triple', slots: [0,0,0,0,0,1,0,0,1,0,0,1] },
  // Ladder
  { type: 'Ladder', slots: [0,0,0,1,1,1,0,0,0,1,1,1] },
  { type: 'Ladder', slots: [0,0,0,1,0,1,1,0,1,1,0,1] },
  // Square
  { type: 'Square', slots: [0,0,0,1,1,1,1,0,1,1,1,1] },
  // Nine
  { type: 'Nine', slots: [0,0,0,1,1,1,1,1,1,1,1,1] },
  // Brick
  { type: 'Brick', slots: [0,0,0,1,1,1,1,1,1,0,0,0] },
  { type: 'Brick', slots: [0,0,0,0,0,0,1,1,1,1,1,1] },
  { type: 'Brick', slots: [0,0,0,1,1,0,1,1,0,1,1,0] },
  { type: 'Brick', slots: [0,0,0,0,1,1,0,1,1,0,1,1] },
  // Eyes
  { type: 'Eyes', slots: [0,0,0,0,1,0,0,0,1,0,0,0] },
  { type: 'Eyes', slots: [0,0,0,0,1,0,1,0,0,0,0,0] },
  { type: 'Eyes', slots: [0,0,0,0,0,0,1,0,0,0,1,0] },
  { type: 'Eyes', slots: [0,0,0,0,0,0,0,0,1,0,1,0] },
  // Diamond
  { type: 'Diamond', slots: [0,0,0,0,1,0,1,0,1,0,1,0] },
  // Edge
  { type: 'Edge', slots: [1,1,1,0,0,0,0,0,0,0,0,0] },
  // Full House
  { type: 'Full House', slots: [1,1,1,1,1,1,1,1,1,1,1,1] }
];
let currentPattern = []


function calculatePayout(pattern) {
    payout = 0
    for (let i=0; i < 12; i++){
        payout += (pattern[i] * odds[i])
    }
    return payout
}

function getRandomPattern() {
    num = Math.floor(Math.random() * patterns.length);
    currentPattern = patterns[num];
    return;
}



// ----- Page Logic -----

const answerInput = document.getElementById('answerInput');
const submitBtn = document.getElementById('submitBtn');
const timer = document.getElementById('timer');

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

function startGame() {
    startBtn.style.display = 'none';
    answerInput.style.display = 'block'
    stopBtn.style.display = 'inline-block';
    submitBtn.style.display = 'inline-block';
    timer.style.display = 'block'
    render();
}

function stopGame() {
    startBtn.style.display = 'block';
    stopBtn.style.display = 'none';
    submitBtn.style.display = 'none'
    answerInput.style.display = 'none'
    timer.style.display = 'none';
    answerInput.innerHTML = "";
    timer.innerHTML = "";
    stopTimer();
}



function submitAnswer() {
    const userAnswer = parseInt(answerInput.value);


    if (isNaN(userAnswer)) {
        timer.textContent = 'Please enter a number.';
        return;
    }
    if (userAnswer === calculatePayout(currentPattern.slots)) {
        const elapsed = stopTimer();
        setNewAverageTime(elapsed);
        setSlowest();

        timer.innerHTML = 'Correct!'
        setTimeout(() => {
            answerInput.value = '';
            timer.innerHTML = '';
            getRecent(elapsed);
            render()
        }, 1000)
    } else {
        clearInterval(timerInterval);
        timer.innerHTML = 'Wrong!';
        setTimeout(() => {
            answerInput.value = '';
            startTimer();
        }, 1000)
    }
}

function setNewAverageTime(elapsed) {
    const seconds = Math.round(elapsed / 100) / 10;
    const stats = JSON.parse(localStorage.getItem('stats')) || {};

    if (!stats[currentPattern.type]) {
        stats[currentPattern.type] = {averageTime: seconds, timesCompleted: 1}
    } else {
        currentAvgTime = stats[currentPattern.type].averageTime
        currentTimComp = stats[currentPattern.type].timesCompleted
        const newAverage = ((currentAvgTime * currentTimComp) + seconds) / (currentTimComp + 1);

        stats[currentPattern.type] = {averageTime: Math.round(newAverage * 10) / 10, timesCompleted: currentTimComp+1}
    }
    localStorage.setItem('stats', JSON.stringify(stats));
}

function getSlowest() {

    const stats = JSON.parse(localStorage.getItem('stats')) || {};

    const statsArray = Object.entries(stats);
    statsArray.sort(function(a, b) {
        return b[1].averageTime - a[1].averageTime;
    });

    return statsArray.slice(0, 3);
}

function setSlowest() {
    const slowestPanel = document.getElementById('slowestPanel');
    const slowest = getSlowest();
    slowestPanel.innerHTML = '';

    for (const [type, data] of slowest) {
        if (![type, data]) continue;
        const imageName = type.replace(/\s+/g, '');
        slowestPanel.innerHTML += `
            <div class="recentEntry">
                <img src="./img/${imageName}.png" alt="${type}" />
                <div class="recentInfo">
                    <p class="recentName">${type}</p>
                    <p class="recentTimes">Avg: ${data.averageTime}s</p>
                    <p class="recentAvg">Completed: ${data.timesCompleted}</p>
                </div>
            </div>
        `; 
    }
}

let recent = new Array(3)
function getRecent(elapsed) {
    // queue data structure, never actually coded one before.
    let entry = currentPattern;
    let stats = JSON.parse(localStorage.getItem("stats")) || {};
    let pData = stats[entry.type];
    // dont need a presence check for pdata coz its only ever being used after pdata has been used.
    let newData = {
        type: currentPattern.type,
        averageTime: pData.averageTime,
        timesCompleted: pData.timesCompleted,
        timeTaken: (Math.round(elapsed / 100) / 10)
    }

    function push(data) {
        recent[2] = recent[1];
        recent[1] = recent[0];
        recent[0] = data;
    }

    push(newData);
    setRecent();
}

function setRecent() {
    const recentPanel = document.getElementById('recentPanel');
    recentPanel.innerHTML = '';

    for (const entry of recent) {
        if (!entry) continue;
        const imageName = entry.type.replace(/\s+/g, '');
        recentPanel.innerHTML += `
            <div class="recentEntry">
                <img src="./img/${imageName}.png" alt="${entry.type}" />
                <div class="recentInfo">
                    <p class="recentName">${entry.type}</p>
                    <p class="recentTime">${entry.timeTaken}s</p>
                    <p class="recentAvg">Avg: ${entry.averageTime}s</p>
                </div>
            </div>
        `;
    }
}





// ----- Cosmetic Functions -----

function drawLines() {





    const DOUBLE_LINE_GAP = 8;
    const LINE_COLOUR = 'white';
    const LINE_WIDTH = 6;
    const HALF_CELL = (CHIP_RADIUS * 2 + GAP) / 2;

    const leftX   = startX;
    const rightX  = startX + (COLS - 1) * (CHIP_RADIUS * 2 + GAP);
    const topY    = startY;
    const middleY = startY + 2 * (CHIP_RADIUS * 2 + GAP);
    const bottomY = startY + 4 * (CHIP_RADIUS * 2 + GAP);

    ctx.strokeStyle = LINE_COLOUR;
    ctx.lineWidth = LINE_WIDTH;



    function drawNumbers() {
        const centerX = (leftX + rightX) / 2;
        const topZoneCenterY    = (topY + middleY) / 2;
        const bottomZoneCenterY = (middleY + bottomY) / 2;

        const numbers = [
            ['16', '#ff2222', topZoneCenterY],
            ['17', 'black',   bottomZoneCenterY],
        ];

        numbers.forEach(([label, colour, cy]) => {
        ctx.save();
        ctx.translate(centerX, cy);
        ctx.rotate(Math.PI / 2);
        ctx.font = `bold ${Math.round(CHIP_RADIUS * 2)}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // white outline first
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';
        ctx.strokeText(label, 0, 0);

        // colour fill on top
        ctx.fillStyle = colour;
        ctx.fillText(label, 0, 0);

        ctx.restore();
        });


    }

    drawNumbers()
    // left ver
    ctx.beginPath();
    ctx.moveTo(leftX, topY - DOUBLE_LINE_GAP);
    ctx.lineTo(leftX, bottomY + HALF_CELL + HALF_CELL);
    ctx.stroke();

    // right ver
    ctx.beginPath();
    ctx.moveTo(rightX, topY - DOUBLE_LINE_GAP);
    ctx.lineTo(rightX, bottomY + HALF_CELL + HALF_CELL);
    ctx.stroke();

    // double line
    ctx.beginPath();
    ctx.moveTo(leftX - HALF_CELL*2, topY - DOUBLE_LINE_GAP / 2);
    ctx.lineTo(rightX + HALF_CELL*2, topY - DOUBLE_LINE_GAP / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(leftX - HALF_CELL*2, topY + DOUBLE_LINE_GAP / 2);
    ctx.lineTo(rightX + HALF_CELL*2, topY + DOUBLE_LINE_GAP / 2);
    ctx.stroke();

    // middle hor
    ctx.beginPath();
    ctx.moveTo(leftX - HALF_CELL*2, middleY);
    ctx.lineTo(rightX + HALF_CELL*2, middleY);
    ctx.stroke();

    // bottom hor
    ctx.beginPath();
    ctx.moveTo(leftX - HALF_CELL*2, bottomY);
    ctx.lineTo(rightX + HALF_CELL*2, bottomY);
    ctx.stroke();
}
function resizeCanvas() {
    canvas.width = window.innerWidth * 0.5;
    canvas.height = window.innerHeight * 0.8;
}



// ----- Timer Functions -----

let startTime = null;
let timerInterval = null;
let pauseDisplay = false;

function startTimer() {
    clearInterval(timerInterval);
    startTime = Date.now();
    document.getElementById('timer').textContent = '0s';
    timerInterval = setInterval(() => {
        if (pauseDisplay) return;
            const elapsed = Math.floor((Date.now() - startTime) / 1000);
        if (elapsed < 60) {
            timer.textContent = `${elapsed}s`;
        } else {
            timer.textContent = `${Math.floor(elapsed / 60)}m ${elapsed % 60}s`;
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    return Date.now() - startTime;
}








// ----- Final RENDER Function -----
function render(){
    startTimer()
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    getRandomPattern()
    drawLines()
    console.log(calculatePayout(currentPattern))
    let chips = createChips()
    chips.forEach(chip => chip.draw(ctx));
}


// event listeners
window.addEventListener('resize', resizeCanvas);
submitBtn.addEventListener('click', submitAnswer);
answerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitAnswer();
});
document.getElementById('infoClose').addEventListener('click', () => {
  document.getElementById('infoOverlay').style.display = 'none';
});
document.getElementById('helpBtn').addEventListener('click', () => {
  document.getElementById('infoOverlay').style.display = 'flex';
});
startBtn.addEventListener('click', startGame);
stopBtn.addEventListener('click', stopGame);
document.addEventListener('keydown', (e) => {
  if (e.key === 's') startGame();
  if (e.key === 'Escape') stopGame();
});