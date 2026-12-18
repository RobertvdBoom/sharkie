class JellyFish extends MovableObject {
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
        super().loadImage("assets/imgs/2.Enemy/2 Jelly fish/Regular damage/Yellow 1.png");
        this.x = 200 + Math.random() * 600;
        this.speed = 0.3 + Math.random() * 0.5;
        this.loadImages(this.IMAGES_IDLE);
        this.animate();
        this.invertMovement = false;
    }

    updateMovement(deltaTime) {
        this.moveLeft(deltaTime);
    }

    animate() {
        setInterval(() => {
            this.moveLeft();
        }, 1000 / 60);

        setInterval(() => {
            this.playAnimation(this.IMAGES_IDLE);
        }, 230);

        setInterval(() => {
            this.jellyFishRandomMovement();
        }, 1000 / 60);

    }

    jellyFishRandomMovement() {
        if (Math.floor(Math.random() * 300) + 1 === 25) {
            this.invertMovement = !this.invertMovement;
        }
        if (this.y <= 50) {
            this.invertMovement = true;
        }
        if (this.y >= 320) {
            this.invertMovement = false;
        }

        if (this.invertMovement === true) {
            this.y += 0.5;

        } else if (this.invertMovement === false) {
            this.y -= 0.5;
        }
    }
}