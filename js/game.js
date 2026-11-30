let world;
let keyboard = new Keyboard();
let gameController;

function init() {
    let canvas = document.getElementById("game-canvas");
    // gameController = new GameController(canvas);
    world = new World(canvas, keyboard);

}

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        keyboard.LEFT = true;
    }
    if (event.key === "ArrowRight") {
        keyboard.RIGHT = true;
    }
    if (event.key === "ArrowUp") {
        keyboard.UP = true;
    }
    if (event.key === "ArrowDown") {
        keyboard.DOWN = true;
    }
    
    if (event.key === "d") {
        keyboard.D = true;
    }

    if (event.key === " ") {
        keyboard.SPACE = true;
    }
})

document.addEventListener("keyup", (event) => {
    if (event.key === "ArrowLeft") {
        keyboard.LEFT = false;
    }
    if (event.key === "ArrowRight") {
        keyboard.RIGHT = false;
    }
    if (event.key === "ArrowUp") {
        keyboard.UP = false;
    }
    if (event.key === "ArrowDown") {
        keyboard.DOWN = false;
    }

    if (event.key === "d") {
        keyboard.D = false;
    }

    if (event.key === " ") {
        keyboard.SPACE = false;
    }
})

