class MovableObject extends DrawableObject {

    speed = 0.15;
    otherDirection = false;
    speedY = 0;
    acceleration = 1.3;
    energy = 100;

    lastHit = 0;

    offset = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    };


    animationTimer = 0;
    animationInterval = 0.125;

    currentAnimation = null;



    updateAnimation(deltaTime) {

    }


    receiveDMG() {
        this.energy -= 5;
        if (this.energy < 0) {
            this.energy = 0;
        } else {
            this.lastHit = new Date().getTime();
        }
    }


    isDead() {
        return this.energy == 0;
    }


    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit;
        timepassed = timepassed / 1000;
        return timepassed < 0.8;
    }


    applyGravity() { // use for throwing pots?
        setInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }

        }, 1000 / 30)
    }

    isAboveGround() {
        if (this instanceof ThrowableObject) {
            return this.y < 480
        } else {
            return this.y < 170;

        }
    }





    moveRight(deltaTime) {
        this.x += deltaTime * this.speed;
    }


    moveLeft(deltaTime) {
        this.x -= deltaTime * this.speed;
    }

    moveUp(deltaTime) {
        this.y -= deltaTime * this.speed;
    }

    moveDown(deltaTime) {
        this.y += deltaTime * this.speed;
    }

    playAnimation(imageList, deltaTime, loop = true) {
        if (this.currentAnimation !== imageList) {
            this.switchAnimation(imageList);
            return;
        }

        this.animationTimer += deltaTime;

        const framesPassed = Math.floor(this.animationTimer / this.animationInterval);
        if (framesPassed === 0) return;

        this.advanceAnimation(framesPassed, loop);
    }

    switchAnimation(imageList) {
        this.currentAnimation = imageList;
        this.resetAnimation();
        this.img = this.imageCache[imageList[0]];
    }

    advanceAnimation(framesPassed, loop) {
        this.updateCurrentImage(framesPassed, loop);

        const path = this.currentAnimation[this.currentImage];
        this.img = this.imageCache[path];
        this.animationTimer %= this.animationInterval;
    }


    updateCurrentImage(framesPassed, loop) {
        if (loop) {
            this.currentImage = (this.currentImage + framesPassed) % this.currentAnimation.length;
        } else {
            this.currentImage = Math.min((this.currentImage + framesPassed), this.currentAnimation.length - 1);
        }
    }

    isAnimationFinished() {
        return Boolean(this.currentAnimation) && this.currentImage === this.currentAnimation.length -1;
    }


    resetAnimation() {
        this.animationTimer = 0;
        this.currentImage = 0;
    }


    jump() {
        this.speedY = 15;
    }


    isColliding(movableObject) {
        return this.x + this.width - this.offset.right > movableObject.x + movableObject.offset.left && // Checks this right side with movable object left side
            this.y + this.height - this.offset.bottom > movableObject.y + movableObject.offset.top && // Checks this 
            this.x + this.offset.left < movableObject.x + movableObject.width - movableObject.offset.right && // Checks 
            this.y + this.offset.top < movableObject.y + movableObject.height - movableObject.offset.bottom; // Checks 
    }

}