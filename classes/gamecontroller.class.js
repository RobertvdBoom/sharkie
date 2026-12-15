class GameController {

    canvas;
    world = null;
    oldTimestamp = null;
    frameId = null;
    gameState = "menu";
    keyboard = new Keyboard();
    currentLevel = 1;

    constructor(canvas) {
        this.canvas = canvas;
        this.addTabStatusListener();
    }

    addTabStatusListener() {
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                this.pause();
            }
        });
    }






    start() {
        if (this.gameState !== "menu") return;

        this.world = new World(this.canvas, this.keyboard, this.currentLevel);
        this.gameState = "running";
        this.requestNextFrame();
    }










    stop() {
        if (this.gameState === "menu") return;

        this.gameState = "menu";
        this.stopGameLoop();
        this.world = null;
    }

    pause() {
        if (this.gameState !== "running") return;
        this.gameState = "paused";
        this.stopGameLoop();
    }

    stopGameLoop() {
        cancelAnimationFrame(this.frameId);
        this.keyboard.resetKeyboard();
        this.oldTimestamp = null;
        this.frameId = null;
    }

    resume() {
        if (this.gameState !== "paused") return;

        this.gameState = "running";
        this.requestNextFrame();
    }

    restart() {
        if (this.gameState === "running") return;
        this.stop();
        this.start();
    }

    gameLoop(timestamp) {
        if (this.oldTimestamp === null) {
            this.oldTimestamp = timestamp;
        }
        let deltaTime = (timestamp - this.oldTimestamp) / 1000;
        this.oldTimestamp = timestamp;
        this.world.update(deltaTime);
        this.world.draw();
        this.requestNextFrame();
    }

    requestNextFrame() {
        if (this.gameState !== "running") return;
        this.frameId = requestAnimationFrame((timestamp) => {
            this.gameLoop(timestamp);
        });
    }
}