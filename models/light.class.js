class Light extends MovableObject {
    width = 500;
    y = 0;
    speed = 9;
    levelLength;

    constructor(imagePath, x, levelLength) {
        super().loadImage(imagePath);
        this.x = x;
        this.levelLength = levelLength;
    }

    updateMovement(deltaTime) {
        if (this.x <= -500){
            this.x = this.levelLength; 
        };
        this.moveLeft(deltaTime);
    }
}