import * as THREE from 'three';

export function createBike(scene) {
    const bike = new THREE.Group();

    const frameMaterial = new THREE.MeshStandardMaterial({
        color: 0xff3b16,
        metalness: 0.7,
        roughness: 0.3
    });

    const blackMaterial = new THREE.MeshStandardMaterial({
        color: 0x151515,
        roughness: 0.8
    });

    // Bisiklet gövdesi
    function tube(start, end, radius, material) {
        const direction = new THREE.Vector3().subVectors(end, start);
        const mesh = new THREE.Mesh(
            new THREE.CylinderGeometry(radius, radius, direction.length(), 12),
            material
        );

        mesh.position.copy(start).add(end).multiplyScalar(0.5);
        mesh.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            direction.normalize()
        );

        bike.add(mesh);
    }

    const rear = new THREE.Vector3(0, 0.55, 1);
    const front = new THREE.Vector3(0, 0.55, -1);
    const crank = new THREE.Vector3(0, 0.55, 0.35);
    const seat = new THREE.Vector3(0, 1.25, 0.15);
    const head = new THREE.Vector3(0, 1.15, -0.65);

    tube(rear, crank, 0.055, frameMaterial);
    tube(crank, seat, 0.055, frameMaterial);
    tube(seat, head, 0.055, frameMaterial);
    tube(head, crank, 0.055, frameMaterial);
    tube(rear, seat, 0.045, frameMaterial);
    tube(head, front, 0.065, blackMaterial);

    // Tekerlekler
    function createWheel(z) {
        const wheel = new THREE.Group();

        const tire = new THREE.Mesh(
            new THREE.TorusGeometry(0.55, 0.09, 12, 32),
            blackMaterial
        );

        tire.rotation.y = Math.PI / 2;
        wheel.add(tire);

        const hub = new THREE.Mesh(
            new THREE.CylinderGeometry(0.07, 0.07, 0.18, 16),
            new THREE.MeshStandardMaterial({
                color: 0xaaaaaa,
                metalness: 0.8
            })
        );

        hub.rotation.z = Math.PI / 2;
        wheel.add(hub);

        for (let i = 0; i < 12; i++) {
            const angle = i * Math.PI / 6;
            const spoke = new THREE.Mesh(
                new THREE.CylinderGeometry(0.008, 0.008, 0.53),
                new THREE.MeshStandardMaterial({ color: 0xcccccc })
            );

            spoke.position.set(
                0,
                Math.sin(angle) * 0.26,
                Math.cos(angle) * 0.26
            );

            spoke.rotation.x = -angle;
            wheel.add(spoke);
        }

        wheel.position.set(0, 0.55, z);
        bike.add(wheel);
        return wheel;
    }

    const rearWheel = createWheel(1);
    const frontWheel = createWheel(-1);

    // Sele
    const saddle = new THREE.Mesh(
        new THREE.BoxGeometry(0.25, 0.08, 0.42),
        blackMaterial
    );

    saddle.position.set(0, 1.35, 0.2);
    bike.add(saddle);

    scene.add(bike);

    return {
        bike,
        rearWheel,
        frontWheel
    };
}
