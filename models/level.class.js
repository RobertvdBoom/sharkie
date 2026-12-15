class Level {
    enemies;
    lights;
    backgroundObjects;
    collectibles;
    level_end_x = 2200;

    constructor(enemies, lights, backgroundObjects, collectibles) {
        this.enemies = enemies;
        this.lights = lights;
        this.backgroundObjects = backgroundObjects;
        this.collectibles = collectibles;
    }
}