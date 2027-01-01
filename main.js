import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 30, 180);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x526b36, 2));

const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(30, 60, 20);
sun.castShadow = true;
scene.add(sun);

// Arazi
const groundGeometry = new THREE.PlaneGeometry(300, 500, 100, 100);
const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0x426b32,
    roughness: 1
});

const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.z = -100;
ground.receiveShadow = true;
scene.add(ground);

// Yol
const road = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 500),
    new THREE.MeshStandardMaterial({ color: 0x66513a })
);
road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.03, -100);
scene.add(road);

// Ağaçlar
function createTree(x, z) {
    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.35, 3),
        new THREE.MeshStandardMaterial({ color: 0x654321 })
    );
    trunk.position.set(x, 1.5, z);
    scene.add(trunk);

    const leaves = new THREE.Mesh(
        new THREE.ConeGeometry(2, 5, 8),
        new THREE.MeshStandardMaterial({ color: 0x164d20 })
    );
    leaves.position.set(x, 5, z);
    scene.add(leaves);
}

for (let i = 0; i < 100; i++) {
    const z = -Math.random() * 300;
    createTree(-10 - Math.random() * 30, z);
    createTree(10 + Math.random() * 30, z);
}

// Bisikletin gidonu
const handlebar = new THREE.Group();

const bar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 1.5, 16),
    new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.7 })
);
bar.rotation.z = Math.PI / 2;
bar.position.y = -0.45;
handlebar.add(bar);

camera.add(handlebar);
scene.add(camera);

camera.position.set(0, 1.5, 4);

// Kontroller
let speed = 0;
let steering = 0;

const keys = {};

window.addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

function buttonControl(id, key) {
    const button = document.getElementById(id);

    button.addEventListener('pointerdown', e => {
        e.preventDefault();
        keys[key] = true;
    });

    button.addEventListener('pointerup', () => keys[key] = false);
    button.addEventListener('pointerleave', () => keys[key] = false);
    button.addEventListener('pointercancel', () => keys[key] = false);
}

buttonControl('left', 'a');
buttonControl('right', 'd');
buttonControl('pedal', 'w');
buttonControl('brake', 's');

// Oyun döngüsü
function animate() {
    requestAnimationFrame(animate);

    if (keys['w']) speed += 0.012;
    if (keys['s']) speed -= 0.025;

    speed *= 0.995;
    speed = THREE.MathUtils.clamp(speed, 0, 1.5);

    if (keys['a']) steering = 0.04;
    else if (keys['d']) steering = -0.04;
    else steering *= 0.9;

    camera.position.x += steering * (speed + 0.2);
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -5, 5);

    camera.rotation.z = -steering * 2;
    camera.position.z -= speed;

    document.getElementById('speed').textContent =
        Math.round(speed * 55) + ' KM/H';

    document.getElementById('loading').style.display = 'none';

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
