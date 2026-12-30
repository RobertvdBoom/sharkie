class LivingEntity extends MovableObject {
    maxHealth;
    currentHealth;
    lastHit = 0;
    deathFloatSpeed = 10;

    constructor(maxHealth) {
        super();
        this.maxHealth = maxHealth;
        this.currentHealth = maxHealth;
    }

    receiveDMG(dmg) {
        if (this.isDead() || dmg <= 0) return;
        this.currentHealth = Math.max(0, this.currentHealth - dmg);
        this.lastHit = new Date().getTime();
    }


    isDead() {
        return this.currentHealth === 0;
    }


    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit;
        timepassed = timepassed / 1000;
        return timepassed < 0.8;
    }

    floatUpAfterDeath(deltaTime) {
        this.moveUp(deltaTime, this.deathFloatSpeed);
    }
}