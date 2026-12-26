class World {
    character = new Character();
    level;
    canvas;
    ctx;
    keyboard;
    camera_x = 0;
    enemies;
    collectibles;
    lights;

    statusBars = [
        new StatusBar("health"),
        new StatusBar("coin"),
        new StatusBar("poison"),
    ]

    throwableObjects = [];


    constructor(canvas, keyboard, selectedLevel) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.level = createLevel(selectedLevel);
        this.initializeLevelObjects();
        this.setWorld();
    }

    initializeLevelObjects() {
        this.enemies = [...this.level.enemies];
        this.collectibles = [...this.level.collectibles];
        this.lights = [...this.level.lights];
    }

    getUpdatableObjects() {
        return [this.character, ...this.enemies, ...this.throwableObjects, ...this.lights];
    }

    setWorld() {
        this.character.world = this;
    }

    update(deltaTime) {
        this.checkCollisions();
        this.checkThrowableObject();
    }

    updateMovements(deltaTime) {
        const updatableObjects = this.getUpdatableObjects();
        updatableObjects.forEach(object => {
            object.updateMovement(deltaTime);
        });
    }

    updateAnimations(deltaTime) {
        const updatableObjects = this.getUpdatableObjects();
        updatableObjects.forEach(object => {
            object.updateAnimation(deltaTime);
        });
    }

    checkThrowableObject() {
        if (this.keyboard.D) {
            let bottle = new ThrowableObject(this.character.x, this.character.y);
            this.throwableObjects.push(bottle);
        }
    }

    checkCollisions() {
        this.enemies.forEach((enemy) => {
            if (this.character.isColliding(enemy)) {
                this.character.receiveDMG();
                this.statusBars[0].setPercentage(this.character.currentHealth);
            };
        });
    }

    drawWorldObjects() {
        this.addObjectsToMap(this.level.backgroundObjects);
        this.addObjectsToMap(this.level.lights);
        this.addObjectsToMap(this.enemies);
        this.addObjectsToMap(this.throwableObjects);
        this.addObjectsToMap(this.collectibles);
    }

    drawFixedObjects() {
        this.addObjectsToMap(this.statusBars);
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);

        this.drawWorldObjects();

        this.ctx.translate(-this.camera_x, 0);
        // SPACE FOR FIXED OBJECTS-----------------
        this.drawFixedObjects();

        this.ctx.translate(this.camera_x, 0);


        this.addToMap(this.character);

        this.ctx.translate(-this.camera_x, 0);
    }

    addObjectsToMap(obj) {
        obj.forEach(o => {
            this.addToMap(o);
        });
    }

    addToMap(movableObject) {
        if (movableObject.otherDirection) {
            this.flipImage(movableObject);
        }

        movableObject.draw(this.ctx);
        movableObject.drawFrame(this.ctx);
        movableObject.drawHitbox(this.ctx);

        if (movableObject.otherDirection) {
            this.flipImageBack(movableObject);
        }
    }

    flipImage(movableObject) {
        this.ctx.save();
        this.ctx.translate(movableObject.width, 0);
        this.ctx.scale(-1, 1);
        movableObject.x = movableObject.x * -1;
    }

    flipImageBack(movableObject) {
        movableObject.x = movableObject.x * -1;
        this.ctx.restore();
    }
}