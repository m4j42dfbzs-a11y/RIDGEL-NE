import * as THREE from 'three';

export function createTree(scene, x, z, scale = 1) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.35, 4, 12),
        new THREE.MeshStandardMaterial({
            color: 0x593820,
            roughness: 1
        })
    );

    trunk.position.y = 2;
    tree.add(trunk);

    const leafMaterial = new THREE.MeshStandardMaterial({
        color: 0x174b25,
        roughness: 1
    });

    for (let i = 0; i < 4; i++) {
        const leaves = new THREE.Mesh(
            new THREE.ConeGeometry(2.5 - i * 0.35, 4, 12),
            leafMaterial
        );

        leaves.position.y = 4 + i * 1.5;
        leaves.castShadow = true;
        tree.add(leaves);
    }

    tree.position.set(x, 0, z);
    tree.scale.setScalar(scale);

    scene.add(tree);

    return tree;
}
