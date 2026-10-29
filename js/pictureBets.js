
canvas = document.getElementById("betsCanvas");
background = document.getElementById("canvasBackground")
ctx = canvas.getContext('2d');


// initial variables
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

const odds = [5, 11, 5, 8, 17, 8, 17, 35, 17, 8, 17, 8]

const patterns = [
    // Lollipop
  [0,0,0,0,1,0,0,1,0,0,0,0],
  [0,0,0,0,0,0,1,1,0,0,0,0],
  [0,0,0,0,0,0,0,1,1,0,0,0],
  [0,0,0,0,0,0,0,1,0,0,1,0],
    // Bone
  [0,0,0,0,1,0,1,1,0,0,0,0],
  [0,0,0,0,1,0,0,1,1,0,0,0],
  [0,0,0,0,1,0,0,1,0,0,1,0],
  [0,0,0,0,0,0,1,1,1,0,0,0],
    // Tetris
  [0,0,0,0,1,0,1,1,1,0,0,0],
  [0,0,0,0,1,0,0,1,1,0,1,0],
  [0,0,0,0,0,0,1,1,1,0,1,0],
  [0,0,0,0,1,0,1,1,0,0,1,0],
    // Plus
  [0,0,0,0,1,0,1,1,1,0,1,0],
    // Diagonal
  [0,0,0,1,0,0,0,1,0,0,0,0],
  [0,0,0,0,0,1,0,1,0,0,0,0],
  [0,0,0,0,0,0,0,1,0,1,0,0],
  [0,0,0,0,0,0,0,1,0,0,0,1],
    // Mickey Mouse
  [0,0,0,1,0,1,0,1,0,0,0,0],
  [0,0,0,1,0,0,0,1,0,1,0,0],
  [0,0,0,0,0,0,0,1,0,1,0,1],
  [0,0,0,0,0,1,0,1,0,0,0,1],
    // Claw
  [0,0,0,1,0,1,0,1,0,0,0,1],
  [0,0,0,1,0,1,0,1,0,1,0,0],
  [0,0,0,0,0,1,0,1,0,1,0,1],
  [0,0,0,1,0,0,0,1,0,1,0,1],
    // Five
  [0,0,0,1,0,1,0,1,0,1,0,1],
    // Corners
  [0,0,0,1,0,1,0,0,0,1,0,1],
    // Domino
  [0,0,0,1,1,0,0,0,0,0,0,0],
  [0,0,0,1,0,0,1,0,0,0,0,0],
  [0,0,0,0,1,1,0,0,0,0,0,0],
  [0,0,0,0,0,1,0,0,1,0,0,0],
  [0,0,0,0,0,0,0,0,1,0,0,1],
  [0,0,0,0,0,0,0,0,0,0,1,1],
  [0,0,0,0,0,0,0,0,0,1,1,0],
  [0,0,0,0,0,0,1,0,0,1,0,0],
    // Triple
  [0,0,0,1,1,1,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,1,1,1],
  [0,0,0,1,0,0,1,0,0,1,0,0],
  [0,0,0,0,0,1,0,0,1,0,0,1],
    // Ladder
  [0,0,0,1,1,1,0,0,0,1,1,1],
  [0,0,0,1,0,1,1,0,1,1,0,1],
    // Square
  [0,0,0,1,1,1,1,0,1,1,1,1],
    // Nine
  [0,0,0,1,1,1,1,1,1,1,1,1],
    // Brick
  [0,0,0,1,1,1,1,1,1,0,0,0],
  [0,0,0,0,0,0,1,1,1,1,1,1],
  [0,0,0,1,1,0,1,1,0,1,1,0],
  [0,0,0,0,1,1,0,1,1,0,1,1],
    // Eyes
  [0,0,0,0,1,0,0,0,1,0,0,0],
  [0,0,0,0,1,0,1,0,0,0,0,0],
  [0,0,0,0,0,0,1,0,0,0,1,0],
  [0,0,0,0,0,0,0,0,1,0,1,0],
    // Mickey Mouse
  [0,0,0,0,1,0,1,0,1,0,0,0],
  [0,0,0,0,1,0,0,0,1,0,1,0],
  [0,0,0,0,0,0,1,0,1,0,1,0],
  [0,0,0,0,1,0,1,0,0,0,1,0],
    // Diamond
  [0,0,0,0,1,0,1,0,1,0,1,0],
    // Edge
  [1,1,1,0,0,0,0,0,0,0,0,0],
    // Full House
  [1,1,1,1,1,1,1,1,1,1,1,1]
];
let currentPattern = []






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
            chips.push(new Chip(x, y, CHIP_RADIUS, 'grey', currentPattern[patterni]));
            patterni++;
        }
    }
    return chips
}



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




const answerInput = document.getElementById('answerInput');
const submitBtn = document.getElementById('submitBtn');
const feedback = document.getElementById('feedback');

function submitAnswer() {
    const userAnswer = parseInt(answerInput.value);

    if (isNaN(userAnswer)) {
        feedback.textContent = 'Please enter a number.';
        return;
    }
    if (userAnswer === calculatePayout(currentPattern)) {
        stopTimer()
        feedback.innerHTML = 'Correct!'
        setTimeout(() => {
            answerInput.value = '';
            feedback.innerHTML = '';
            render()
        }, 1000)
    } else {
        feedback.innerHTML = 'Wrong!'
        setTimeout(() => {
            answerInput.value = '';
            feedback.innerHTML = '';
        }, 1000)
    }
}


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




// timer functions

let startTime = null;
let timerInterval = null;

function startTimer() {
    resetTimer()
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function resetTimer() {
    stopTimer();
    document.getElementById('timer').textContent = '0s';
}

function updateTimer() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    
    if (elapsed < 60) {
        document.getElementById('timer').textContent = `${elapsed}s`;
    } else {
        const mins = Math.floor(elapsed / 60);
        const secs = elapsed % 60;
        document.getElementById('timer').textContent = `${mins}m ${secs}s`;
    }
}






function resizeCanvas() {
    canvas.width = window.innerWidth * 0.5;
    canvas.height = window.innerHeight * 0.8;
    render();
}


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





// final functions

render();
resizeCanvas(); 

// setTimeout(() => {
//     chip.x = 400
//     chip.colour = 'red'
//     render()
// }, 5000)