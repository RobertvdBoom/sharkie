class GameController {

    world;
    oldTimestamp = null;
    frameId = null;
    gameState = "start";

    constructor(world) {
        this.world = world;
    }

    start() {
        if (this.gameState !== "start") return;
        this.gameState = "running";
        this.requestNextFrame();
    }

    stop() {
        cancelAnimationFrame(this.frameId);
        this.oldTimestamp = null;
        this.world.menu();
    }

    // pause() {

    // }

    // resume() {

    // }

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
        this.frameId = requestAnimationFrame((timestamp) => {
            if (this.gameState === "running") {
                this.gameLoop(timestamp);
            }
        });
    }
}