import * as THREE from 'three';
import { createBike } from './bike.js';
import { setupCamera, updateCamera } from './camera.js';
import { setupControls } from './controls.js';
import { createPhysics, updatePhysics } from './physics.js';
import { createWorld } from './world.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 40, 300);

const camera = new THREE.PerspectiveCamera(
    85, window.innerWidth / window.innerHeight, 0.1, 1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x536b37, 2));

const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(30, 60, 20);
sun.castShadow = true;
scene.add(sun);

createWorld(scene);

const bikeParts = createBike(scene);
const bike = bikeParts.bike;

setupCamera(camera);

const keys = setupControls();
const physics = createPhysics();

const clock = new THREE.Clock();

let distance = 0;

function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.04);

    updatePhysics(physics, keys, delta);

    const speed = physics.speed;
    const steering = physics.steering;

    distance += speed * delta;

    bike.position.x += steering * speed * delta * 0.45;
    bike.position.x = THREE.MathUtils.clamp(bike.position.x, -4, 4);

    bike.position.z = 0;

    bike.rotation.z = -steering * 0.15;

    bikeParts.frontWheel.rotation.x -= speed * delta * 2;
    bikeParts.rearWheel.rotation.x -= speed * delta * 2;

    camera.position.x = bike.position.x;
    updateCamera(camera, bike, speed, steering);

    document.getElementById('speed').textContent =
        Math.round(speed * 3.6) + ' KM/H';

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
