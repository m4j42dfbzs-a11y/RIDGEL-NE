import * as THREE from 'three';

export function setupCamera(camera) {
    camera.position.set(0, 1.35, 0.25);
    camera.rotation.set(0, 0, 0);
    camera.fov = 85;
    camera.updateProjectionMatrix();
}

export function updateCamera(camera, bike, speed, steering) {
    camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        steering * 0.18,
        0.05
    );

    camera.rotation.z = THREE.MathUtils.lerp(
        camera.rotation.z,
        -steering * 0.08,
        0.08
    );

    camera.rotation.x = THREE.MathUtils.lerp(
        camera.rotation.x,
        -speed * 0.015,
        0.05
    );
}
