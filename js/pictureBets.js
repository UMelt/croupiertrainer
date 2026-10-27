
canvas = document.getElementById("betsCanvas");
background = document.getElementById("canvasBackground")
ctx = canvas.getContext('2d');


// initial variables
const ROWS = 5;
const COLS = 3;
const CHIP_RADIUS = 40;
const GAP = CHIP_RADIUS * 0.75;
const PADDING = CHIP_RADIUS * 2;

const gridW = COLS * (CHIP_RADIUS * 2) + (COLS - 1) * GAP;
const gridH = ROWS * (CHIP_RADIUS * 2) + (ROWS - 1) * GAP;

canvas.width = gridW + PADDING * 2;
canvas.height = gridH + PADDING * 2;

background.style.width = canvas.width + 'px';
background.style.height = canvas.height + 'px';
background.style.margin = '0 auto';

canvas.style.display = 'block';

const startX = PADDING + CHIP_RADIUS;
const startY = PADDING + CHIP_RADIUS;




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
  [0,0,0,0,1,0,0,1,0,0,0,0],
  [0,0,0,0,0,0,1,1,0,0,0,0],
  [0,0,0,0,0,0,0,1,1,0,0,0],
  [0,0,0,0,0,0,0,1,0,0,1,0],

  [0,0,0,0,1,0,1,1,0,0,0,0],
  [0,0,0,0,1,0,0,1,1,0,0,0],
  [0,0,0,0,1,0,0,1,0,0,1,0],
  [0,0,0,0,0,0,1,1,1,0,0,0],

  [0,0,0,0,1,0,1,1,1,0,0,0],
  [0,0,0,0,1,0,0,1,1,0,1,0],
  [0,0,0,0,0,0,1,1,1,0,1,0],
  [0,0,0,0,1,0,1,1,0,0,1,0],

  [0,0,0,0,1,0,1,1,1,0,1,0],

  [0,0,0,1,0,0,0,1,0,0,0,0],
  [0,0,0,0,0,1,0,1,0,0,0,0],
  [0,0,0,0,0,0,0,1,0,1,0,0],
  [0,0,0,0,0,0,0,1,0,0,0,1],

  [0,0,0,1,0,1,0,1,0,0,0,0],

  [0,0,0,1,0,1,0,1,0,0,0,1],

  [0,0,0,1,0,1,0,1,0,1,0,1],

  [0,0,0,1,0,1,0,0,0,1,0,1],

  [0,0,0,1,1,0,0,0,0,0,0,0],
  [0,0,0,1,0,0,1,0,0,0,0,0],
  [0,0,0,0,1,1,0,0,0,0,0,0],
  [0,0,0,0,0,1,0,0,1,0,0,0],
  [0,0,0,0,0,0,0,0,1,0,0,1],
  [0,0,0,0,0,0,0,0,0,0,1,1],
  [0,0,0,0,0,0,0,0,0,1,1,0],
  [0,0,0,0,0,0,1,0,0,1,0,0],

  [0,0,0,1,1,1,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,1,1,1],
  [0,0,0,1,0,0,1,0,0,1,0,0],
  [0,0,0,0,0,1,0,0,1,0,0,1],

  [0,0,0,1,1,1,0,0,0,1,1,1],
  [0,0,0,1,0,1,1,0,1,1,0,1],

  [0,0,0,1,1,1,1,0,1,1,1,1],

  [0,0,0,1,1,1,1,1,1,1,1,1],

  [0,0,0,1,1,1,1,1,1,0,0,0],
  [0,0,0,0,0,0,1,1,1,1,1,1],

  [0,0,0,0,1,0,0,0,1,0,0,0],
  [0,0,0,0,1,0,1,0,0,0,0,0],
  [0,0,0,0,0,0,1,0,0,0,1,0],
  [0,0,0,0,0,0,0,0,1,0,1,0],

  [0,0,0,0,1,0,1,0,1,0,0,0],
  [0,0,0,0,1,0,0,0,1,0,1,0],
  [0,0,0,0,0,0,1,0,1,0,1,0],
  [0,0,0,0,1,0,1,0,0,0,1,0],

  [0,0,0,0,1,0,1,0,1,0,1,0],

  [1,1,1,0,0,0,0,0,0,0,0,0],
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
    const LINE_COLOUR = 'black';
    const LINE_WIDTH = 4;
    const HALF_CELL = (CHIP_RADIUS * 2 + GAP) / 2;

    const leftX   = startX;
    const rightX  = startX + (COLS - 1) * (CHIP_RADIUS * 2 + GAP);
    const topY    = startY;
    const middleY = startY + 2 * (CHIP_RADIUS * 2 + GAP);
    const bottomY = startY + 4 * (CHIP_RADIUS * 2 + GAP);

    ctx.strokeStyle = LINE_COLOUR;
    ctx.lineWidth = LINE_WIDTH;

    // left ver
    ctx.beginPath();
    ctx.moveTo(leftX, topY - HALF_CELL);
    ctx.lineTo(leftX, bottomY + HALF_CELL);
    ctx.stroke();

    // right ver
    ctx.beginPath();
    ctx.moveTo(rightX, topY - HALF_CELL);
    ctx.lineTo(rightX, bottomY + HALF_CELL);
    ctx.stroke();

    // double line
    ctx.beginPath();
    ctx.moveTo(leftX - HALF_CELL, topY - DOUBLE_LINE_GAP / 2);
    ctx.lineTo(rightX + HALF_CELL, topY - DOUBLE_LINE_GAP / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(leftX - HALF_CELL, topY + DOUBLE_LINE_GAP / 2);
    ctx.lineTo(rightX + HALF_CELL, topY + DOUBLE_LINE_GAP / 2);
    ctx.stroke();

    // middle hor
    ctx.beginPath();
    ctx.moveTo(leftX - HALF_CELL, middleY);
    ctx.lineTo(rightX + HALF_CELL, middleY);
    ctx.stroke();

    // bottom hor
    ctx.beginPath();
    ctx.moveTo(leftX - HALF_CELL, bottomY);
    ctx.lineTo(rightX + HALF_CELL, bottomY);
    ctx.stroke();
}




function resizeCanvas() {
    canvas.width = window.innerWidth * 0.5;
    canvas.height = window.innerHeight * 0.8;
    render();
}


function render(){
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