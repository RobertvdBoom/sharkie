class GameController {

    world;
    oldTimestamp = null;
    frameId = null;
    gameState = "menu";

    constructor(world) {
        this.world = world;
    }

    start() {
        if (this.gameState !== "menu") return;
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
        this.oldTimestamp = null;
        this.frameId = null;
    }

    resume() {
        if (this.gameState !== "paused") return;

        this.gameState = "running";
        this.requestNextFrame();
    }

    // restart() {

    // }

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