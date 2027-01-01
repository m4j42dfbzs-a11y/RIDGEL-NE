import * as THREE from 'three';

export function createPhysics() {
    return {
        speed: 0,
        steering: 0,
        verticalVelocity: 0,
        grounded: true,
        gravity: 18,
        acceleration: 7,
        braking: 14,
        maxSpeed: 35
    };
}

export function updatePhysics(physics, keys, delta) {
    if (keys.w) {
        physics.speed += physics.acceleration * delta;
    }

    if (keys.s) {
        physics.speed -= physics.braking * delta;
    }

    if (!keys.w && !keys.s) {
        physics.speed -= 2 * delta;
    }

    physics.speed = THREE.MathUtils.clamp(
        physics.speed,
        0,
        physics.maxSpeed
    );

    if (keys.a) {
        physics.steering = THREE.MathUtils.lerp(
            physics.steering, 1, delta * 5
        );
    } else if (keys.d) {
        physics.steering = THREE.MathUtils.lerp(
            physics.steering, -1, delta * 5
        );
    } else {
        physics.steering = THREE.MathUtils.lerp(
            physics.steering, 0, delta * 4
        );
    }

    return physics;
}
