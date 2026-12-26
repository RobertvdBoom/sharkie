class LivingEntity extends MovableObject {
    maxHealth;
    currentHealth;

    constructor(maxHealth) {
        super();
        this.maxHealth = maxHealth;
        this.currentHealth = maxHealth;
    }
}