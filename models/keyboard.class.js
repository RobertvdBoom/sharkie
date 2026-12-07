class Keyboard {
    LEFT = false;
    RIGHT = false;
    UP = false;
    DOWN = false;
    SPACE = false;
    ATTACK = false;
    D = false;

    resetKeyboard() {
        Object.keys(this).forEach(key => {
            this[key] = false;
        });
    }
}