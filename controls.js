export function setupControls() {
    const keys = {};

    window.addEventListener('keydown', e => {
        keys[e.key.toLowerCase()] = true;
    });

    window.addEventListener('keyup', e => {
        keys[e.key.toLowerCase()] = false;
    });

    function bind(id, key) {
        const button = document.getElementById(id);
        if (!button) return;

        button.addEventListener('pointerdown', e => {
            e.preventDefault();
            keys[key] = true;
            button.setPointerCapture(e.pointerId);
        });

        const release = () => {
            keys[key] = false;
        };

        button.addEventListener('pointerup', release);
        button.addEventListener('pointercancel', release);
        button.addEventListener('lostpointercapture', release);
    }

    bind('left', 'a');
    bind('right', 'd');
    bind('pedal', 'w');
    bind('brake', 's');

    return keys;
}
