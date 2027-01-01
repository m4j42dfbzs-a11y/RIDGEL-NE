import * as THREE from 'three';

export function createWorld(scene) {

    // Arazi
    const groundGeometry = new THREE.PlaneGeometry(500, 600, 100, 100);

    const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0x526b38,
        roughness: 1
    });

    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.5, -200);
    ground.receiveShadow = true;
    scene.add(ground);

    // Dağ yolu
    const road = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 600),
        new THREE.MeshStandardMaterial({
            color: 0x66513e,
            roughness: 1
        })
    );

    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.02, -200);
    scene.add(road);

    // Dağlar
    const mountainMaterial = new THREE.MeshStandardMaterial({
        color: 0x52634b,
        roughness: 1
    });

    for (let i = 0; i < 18; i++) {
        const mountain = new THREE.Mesh(
            new THREE.ConeGeometry(
                15 + Math.random() * 15,
                35 + Math.random() * 35,
                7
            ),
            mountainMaterial
        );

        mountain.position.set(
            (Math.random() < 0.5 ? -1 : 1) *
            (35 + Math.random() * 45),
            12,
            -Math.random() * 450
        );

        mountain.receiveShadow = true;
        scene.add(mountain);
    }

    // Ağaçlar
    function createTree(x, z) {
        const tree = new THREE.Group();

        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.2, 0.4, 4, 8),
            new THREE.MeshStandardMaterial({ color: 0x604126 })
        );

        trunk.position.y = 2;
        tree.add(trunk);

        for (let i = 0; i < 3; i++) {
            const leaves = new THREE.Mesh(
                new THREE.ConeGeometry(2.2 - i * 0.3, 4, 8),
                new THREE.MeshStandardMaterial({
                    color: 0x164b24,
                    roughness: 1
                })
            );

            leaves.position.y = 4 + i * 1.5;
            tree.add(leaves);
        }

        tree.position.set(x, 0, z);
        scene.add(tree);
    }

    for (let i = 0; i < 180; i++) {
        const z = -Math.random() * 500;

        createTree(-9 - Math.random() * 35, z);
        createTree(9 + Math.random() * 35, z);
    }

    // Kayalar
    for (let i = 0; i < 80; i++) {
        const rock = new THREE.Mesh(
            new THREE.DodecahedronGeometry(
                0.5 + Math.random() * 1.5,
                1
            ),
            new THREE.MeshStandardMaterial({
                color: 0x77766f,
                roughness: 1
            })
        );

        rock.position.set(
            (Math.random() < 0.5 ? -1 : 1) *
            (7 + Math.random() * 20),
            0.5,
            -Math.random() * 500
        );

        rock.rotation.set(Math.random(), Math.random(), Math.random());
        scene.add(rock);
    }

    return { ground, road };
}
