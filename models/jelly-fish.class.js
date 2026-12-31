class JellyFish extends Enemy {
    height = 80;
    width = 65;
    x = 500;
    y = 320;
    invertMovement = false;
    offset = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    };
    currentImage = 0;
    verticalSpeed = 4;
    directionChangeTimer = 0;
    directionChangeInterval;
    animationInterval = 0.23;


    IMAGES_IDLE = [
        "assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Yellow 1.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Yellow 2.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Yellow 3.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Yellow 4.png"
    ];

    IMAGES_DEAD_YELLOW = [
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Yellow/y1.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Yellow/y2.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Yellow/y3.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Yellow/y4.png",
    ];

    IMAGES_IDLE_LILA = [
        "assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Lila 1.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Lila 2.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Lila 3.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Lila 4.png",
    ];

    IMAGES_DEAD_LILA = [
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Lila/L1.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Lila/L2.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Lila/L3.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Lila/L4.png",

    ];

    IMAGES_IDLE_GREEN = [
        "assets/imgs/2.Enemy/2 Jelly fish/Súper dangerous/Green 1.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Súper dangerous/Green 2.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Súper dangerous/Green 3.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Súper dangerous/Green 4.png",
    ];

    IMAGES_DEAD_GREEN = [
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/green/g1.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/green/g2.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/green/g3.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/green/g4.png",
    ];

    IMAGES_IDLE_PINK = [
        "assets/imgs/2.Enemy/2 Jelly fish/Súper dangerous/Pink 1.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Súper dangerous/Pink 2.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Súper dangerous/Pink 3.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Súper dangerous/Pink 4.png",
    ];

    IMAGES_DEAD_PINK = [
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Pink/P1.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Pink/P2.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Pink/P3.png",
        "assets/imgs/2.Enemy/2 Jelly fish/Dead/Pink/P4.png",
    ];

    constructor() {
        super(ENTITY_CONFIG.jellyFish.maxHealth);
        this.loadImage("assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Yellow 1.png");
        this.x = 200 + Math.random() * 600;
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_DEAD_YELLOW);
        this.speed = 25 + this.randomizedDirectionChangeInterval();
        this.directionChangeInterval = (Math.random() + 1) * 3;
    }

    updateDirectionChange(deltaTime) {
        this.directionChangeTimer += deltaTime;
        if (this.directionChangeTimer >= this.directionChangeInterval) {
            this.invertMovement = !this.invertMovement;
            this.directionChangeTimer -= this.directionChangeInterval;
            this.directionChangeInterval = this.randomizedDirectionChangeInterval();
        }
    }

    randomizedDirectionChangeInterval() {
        return (Math.random() + 1) * 3;
    }

    updateMovement(deltaTime) {
        if (this.isDead()) {
            this.floatUpAfterDeath(deltaTime);
            return;
        }
        this.moveLeft(deltaTime);
        this.jellyFishRandomMovement(deltaTime);
    }

    updateAnimation(deltaTime) {
        if (this.isDead()) {
            this.playAnimation(this.IMAGES_IDLE, deltaTime, false);
            return;
        }
        this.playAnimation(this.IMAGES_IDLE, deltaTime, true);
    }

    jellyFishRandomMovement(deltaTime) {
        this.updateDirectionChange(deltaTime);

        if (this.y <= 50 && !this.invertMovement) {
            this.invertMovement = true;
            this.resetDirectionChangeTimer();
        }

        if (this.y >= 320 && this.invertMovement) {
            this.invertMovement = false;
            this.resetDirectionChangeTimer();
        }

        if (this.invertMovement) {
            this.moveDown(deltaTime, this.verticalSpeed);
        } else {
            this.moveUp(deltaTime, this.verticalSpeed);
        }
    }

    resetDirectionChangeTimer() {
        this.directionChangeTimer = 0;
        this.directionChangeInterval = this.randomizedDirectionChangeInterval();
    }
}