export function setupControls() {
    const keys = {};

    window.addEventListener('keydown', e => {
        keys[e.key.toLowerCase()] = true;
    });

    window.addEventListener('keyup', e => {
        keys[e.key.toLowerCase()] = false;
    });

    function bindButton(id, key) {
        const button = document.getElementById(id);

        if (!button) return;

        button.addEventListener('pointerdown', e => {
            e.preventDefault();
            keys[key] = true;
            button.setPointerCapture(e.pointerId);
        });

        const release = () => keys[key] = false;

        button.addEventListener('pointerup', release);
        button.addEventListener('pointercancel', release);
        button.addEventListener('lostpointercapture', release);
    }

    bindButton('left', 'a');
    bindButton('right', 'd');
    bindButton('pedal', 'w');
    bindButton('brake', 's');

    return keys;
}
