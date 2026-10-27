
canvas = document.getElementById("betsCanvas");
background = document.getElementById("canvasBackground")
ctx = canvas.getContext('2d');


// initial variables
const ROWS = 5;
const COLS = 3;
const CHIP_RADIUS = 50;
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

let pattern1 = [0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0]
let pattern2 = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]


const chips = [];

const startX = PADDING + CHIP_RADIUS;
const startY = PADDING + CHIP_RADIUS;

let patterni = 0

for (let row = 0; row < ROWS; row++) {
    if (row === 1) {
        continue;
    }
    for (let col = 0; col < COLS; col++) {
        const x = startX + col * (CHIP_RADIUS * 2 + GAP);
        const y = startY + row * (CHIP_RADIUS * 2 + GAP);
        chips.push(new Chip(x, y, CHIP_RADIUS, 'grey', pattern2[patterni]));
        patterni++;
    }
}
console.log(calculatePayout(pattern2))



function calculatePayout(pattern) {
    payout = 0
    for (let i=0; i < chips.length; i++){
        payout += pattern[i] * odds[i]
    }
    return payout
}





function resizeCanvas() {
    canvas.width = window.innerWidth * 0.5;
    canvas.height = window.innerHeight * 0.8;
    render();
}


function render(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    chips.forEach(chip => chip.draw(ctx));
}


// event listeners
window.addEventListener('resize', resizeCanvas);






// final functions

render();
resizeCanvas(); 

// setTimeout(() => {
//     chip.x = 400
//     chip.colour = 'red'
//     render()
// }, 5000)