import * as THREE from 'three';
import { createBike } from './bike.js';
import { setupControls } from './controls.js';
import { createPhysics, updatePhysics } from './physics.js';
import { createWorld } from './world.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bbbd0);
scene.fog = new THREE.Fog(0x9bbbd0, 30, 220);

const camera = new THREE.PerspectiveCamera(
    85, innerWidth / innerHeight, 0.1, 1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x536044, 2));

const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(20, 40, -20);
scene.add(sun);

createWorld(scene);

const bikeParts = createBike(scene);
const bike = bikeParts.bike;

const keys = setupControls();
const physics = createPhysics();

camera.position.set(0, 1.35, 0);
camera.rotation.order = 'YXZ';

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const dt = Math.min(clock.getDelta(), 0.04);

    updatePhysics(physics, keys, dt);

    const speed = physics.speed;
    const steering = physics.steering;

    // Bisikletin ilerlemesi
    bike.position.z -= speed * dt;

    // Bisikletin dönüşü
    bike.position.x -= steering * speed * dt * 0.35;
    bike.position.x = THREE.MathUtils.clamp(bike.position.x, -4, 4);
    bike.rotation.z = steering * 0.12;

    // Kamera bisikletin üzerinde
    camera.position.set(
        bike.position.x,
        1.35 + bike.position.y,
        bike.position.z
    );

    camera.rotation.y = -steering * 0.025;
    camera.rotation.z = steering * 0.05;

    // Tekerlek animasyonu
    bikeParts.frontWheel.rotation.x -= speed * dt * 2;
    bikeParts.rearWheel.rotation.x -= speed * dt * 2;

    document.getElementById('speed').textContent =
        Math.round(speed * 3.6) + ' KM/H';

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
});
