
canvas = document.getElementById("betsCanvas");
ctx = canvas.getContext('2d');


// initial variables

canvas.width = window.innerWidth * 0.2;
canvas.height = window.innerHeight * 0.5;

const ROWS = 5;
const COLS = 3;
const cellWidth = canvas.width / COLS;
const cellHeight = canvas.height / ROWS;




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
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.colour
        ctx.fill()
    }
}





const chips = [];

for (let row = 0; row < ROWS; row++) {
    if (row === 1){continue;}
    for (let col = 0; col < COLS; col++) {
        const x = col * cellWidth + cellWidth / 2;
        const y = row * cellHeight + cellHeight / 2;
        chips.push(new Chip(x, y, 40, 'grey', 1));
    }
};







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