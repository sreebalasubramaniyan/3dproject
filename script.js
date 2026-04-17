// Planet Data
const planetData = {
    sun: {
        name: 'The Sun',
        type: 'Star',
        color: 0xffaa00,
        emissive: 0xffdd44,
        distance: '0 km',
        diameter: '1.39M km',
        orbit: '-',
        moons: '-',
        description: 'The Sun is our star - a nearly perfect sphere of hot plasma that provides energy for life on Earth. It contains 99.86% of the total mass of the Solar System.'
    },
    mercury: {
        name: 'Mercury',
        type: 'Terrestrial Planet',
        color: 0x9a9a9a,
        distance: '57.9M km',
        diameter: '4,879 km',
        orbit: '88 days',
        moons: '0',
        description: 'The smallest planet in our Solar System and closest to the Sun. Despite being so close, Mercury is not the hottest planet. Its surface experiences extreme temperature variations from -180°C to 430°C.'
    },
    venus: {
        name: 'Venus',
        type: 'Terrestrial Planet',
        color: 0xe8c87a,
        distance: '108.2M km',
        diameter: '12,104 km',
        orbit: '225 days',
        moons: '0',
        description: 'Often called Earth\'s twin due to similar size. Venus is the hottest planet with surface temperatures reaching 465°C. It rotates backwards and has a thick toxic atmosphere of carbon dioxide.'
    },
    earth: {
        name: 'Earth',
        type: 'Terrestrial Planet',
        color: 0x4a90d9,
        distance: '149.6M km',
        diameter: '12,742 km',
        orbit: '365 days',
        moons: '1',
        description: 'Our home planet and the only known world with liquid water on its surface. Earth has a protective magnetic field that shields life from harmful solar radiation and supports a stunning diversity of life.'
    },
    mars: {
        name: 'Mars',
        type: 'Terrestrial Planet',
        color: 0xd95533,
        distance: '227.9M km',
        diameter: '6,779 km',
        orbit: '687 days',
        moons: '2',
        description: 'The Red Planet named for its iron oxide surface. Mars has the tallest volcano (Olympus Mons - 21km high) and the largest canyon system in the Solar System. Scientists are actively exploring it for signs of past life.'
    },
    jupiter: {
        name: 'Jupiter',
        type: 'Gas Giant',
        color: 0xd4a574,
        distance: '778.5M km',
        diameter: '139,820 km',
        orbit: '4,333 days',
        moons: '95',
        description: 'The largest planet in our Solar System with a mass 2.5 times all other planets combined. Jupiter\'s Great Red Spot is an anticyclonic storm that has raged for over 400 years. It acts as a cosmic vacuum cleaner, protecting Earth from asteroids.'
    },
    saturn: {
        name: 'Saturn',
        type: 'Gas Giant',
        color: 0xe8d5a3,
        distance: '1.43B km',
        diameter: '116,460 km',
        orbit: '10,759 days',
        moons: '146',
        description: 'Famous for its stunning ring system made of ice particles and rock. Saturn is the least dense planet and would float in water. Its moon Titan has a thick atmosphere and liquid methane lakes.'
    },
    uranus: {
        name: 'Uranus',
        type: 'Ice Giant',
        color: 0x7de3e3,
        distance: '2.87B km',
        diameter: '50,724 km',
        orbit: '30,687 days',
        moons: '27',
        description: 'An ice giant that rotates on its side with an axial tilt of 98°. This unusual tilt was likely caused by a collision with an Earth-sized object billions of years ago. It has faint rings and a blue-green color from methane.'
    },
};

// Scene Setup
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// Controls
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 10;
controls.maxDistance = 200;
controls.enablePan = true;
controls.maxPolarAngle = Math.PI * 0.85;

// Camera initial position
camera.position.set(30, 40, 120);
controls.target.set(0, 0, 0);

// Ambient light (dimmer for contrast)
const ambientLight = new THREE.AmbientLight(0x1a1a3a, 0.8);
scene.add(ambientLight);

// Sun point light (strong)
const sunLight = new THREE.PointLight(0xffffee, 3, 600);
sunLight.position.set(0, 0, 0);
sunLight.castShadow = true;
scene.add(sunLight);

// Secondary light for visibility
const secondaryLight = new THREE.DirectionalLight(0xffffff, 0.3);
secondaryLight.position.set(50, 50, 50);
scene.add(secondaryLight);

// Background stars with better visuals
function createStars() {
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 3000;
    const posArray = new Float32Array(starsCount * 3);
    const colorArray = new Float32Array(starsCount * 3);
    const sizeArray = new Float32Array(starsCount);

    for (let i = 0; i < starsCount; i++) {
        posArray[i * 3] = (Math.random() - 0.5) * 1500;
        posArray[i * 3 + 1] = (Math.random() - 0.5) * 1500;
        posArray[i * 3 + 2] = (Math.random() - 0.5) * 1500;

        const colorChoice = Math.random();
        if (colorChoice < 0.6) {
            colorArray[i * 3] = 1;
            colorArray[i * 3 + 1] = 1;
            colorArray[i * 3 + 2] = 1;
        } else if (colorChoice < 0.8) {
            colorArray[i * 3] = 0.8;
            colorArray[i * 3 + 1] = 0.9;
            colorArray[i * 3 + 2] = 1;
        } else {
            colorArray[i * 3] = 1;
            colorArray[i * 3 + 1] = 0.95;
            colorArray[i * 3 + 2] = 0.8;
        }

        sizeArray[i] = Math.random() * 1.5 + 0.5;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
    starsGeometry.setAttribute('size', new THREE.BufferAttribute(sizeArray, 1));

    const starsMaterial = new THREE.PointsMaterial({
        size: 1,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        sizeAttenuation: true
    });

    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    const nebulaGeometry = new THREE.BufferGeometry();
    const nebulaCount = 500;
    const nebulaPosArray = new Float32Array(nebulaCount * 3);

    for (let i = 0; i < nebulaCount * 3; i++) {
        nebulaPosArray[i] = (Math.random() - 0.5) * 2000;
    }

    nebulaGeometry.setAttribute('position', new THREE.BufferAttribute(nebulaPosArray, 3));
    const nebulaMaterial = new THREE.PointsMaterial({
        size: 3,
        color: 0x4466aa,
        transparent: true,
        opacity: 0.15
    });

    const nebula = new THREE.Points(nebulaGeometry, nebulaMaterial);
    scene.add(nebula);

    return stars;
}

const stars = createStars();

// Create planet function with better materials
function createPlanet(data, size, hasRings = false, ringInner = 0, ringOuter = 0) {
    const group = new THREE.Group();

    const geometry = new THREE.SphereGeometry(size, 64, 64);
    const material = new THREE.MeshStandardMaterial({
        color: data.color,
        roughness: 0.5,
        metalness: 0.3,
        emissive: data.emissive || data.color,
        emissiveIntensity: 0.4
    });

    const planet = new THREE.Mesh(geometry, material);
    planet.castShadow = true;
    planet.receiveShadow = true;
    group.add(planet);

    const glowGeometry = new THREE.SphereGeometry(size * 1.1, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: data.color,
        transparent: true,
        opacity: 0.2,
        side: THREE.BackSide
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    group.add(glow);

    if (hasRings) {
        const ringGroup = new THREE.Group();

        const ringGeometry = new THREE.RingGeometry(ringInner, ringOuter, 128);
        const ringMaterial = new THREE.MeshBasicMaterial({
            color: 0xd4c4a0,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.9
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ringGroup.add(ring);

        const innerRingGeometry = new THREE.RingGeometry(ringInner * 0.8, ringInner * 0.95, 128);
        const innerRingMaterial = new THREE.MeshBasicMaterial({
            color: 0xe8dcc8,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.7
        });
        const innerRing = new THREE.Mesh(innerRingGeometry, innerRingMaterial);
        ringGroup.add(innerRing);

        const outerRingGeometry = new THREE.RingGeometry(ringOuter * 1.05, ringOuter * 1.3, 128);
        const outerRingMaterial = new THREE.MeshBasicMaterial({
            color: 0xc4b48c,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.4
        });
        const outerRing = new THREE.Mesh(outerRingGeometry, outerRingMaterial);
        ringGroup.add(outerRing);

        ringGroup.rotation.x = Math.PI / 2.2;
        group.add(ringGroup);
    }

    return { group, planet, data };
}

// Planet positions and sizes
const planetConfigs = [
    { key: 'sun', x: 0, y: 0, z: 0, size: 20, isSun: true },
    { key: 'mercury', x: 45, y: 0, z: 0, size: 2.2 },
    { key: 'venus', x: 70, y: 0, z: 0, size: 3.2 },
    { key: 'earth', x: 100, y: 0, z: 0, size: 3.5 },
    { key: 'mars', x: 130, y: 0, z: 0, size: 2.8, skipCreation: true },
    { key: 'jupiter', x: 190, y: 0, z: 0, size: 11, isGas: true, skipCreation: true },
    { key: 'saturn', x: 260, y: 0, z: 0, size: 9, hasRings: true, ringInner: 12, ringOuter: 22 },
    { key: 'uranus', x: 310, y: 0, z: 0, size: 6, isIce: true },
];

const planets = [];

// Create all planets
planetConfigs.forEach(config => {
    if (config.skipCreation) return;

    const data = planetData[config.key];
    const { group, planet } = createPlanet(
        data,
        config.size,
        config.hasRings,
        config.ringInner,
        config.ringOuter
    );

    group.position.set(config.x, config.y, config.z);

    if (config.isSun) {
        const sunMaterial = new THREE.MeshBasicMaterial({
            color: 0xffcc44,
            transparent: true,
            opacity: 1
        });
        planet.material = sunMaterial;

        // Subtle outer glow
        const glowGeometry = new THREE.SphereGeometry(config.size * 1.1, 32, 32);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0xffaa00,
            transparent: true,
            opacity: 0.2
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        group.add(glow);
    }

    scene.add(group);

    planets.push({
        group,
        planet,
        config,
        rotationSpeed: config.isSun ? 0.001 : (0.01 + Math.random() * 0.01),
        orbitSpeed: config.isSun ? 0 : (0.0001 + Math.random() * 0.0002),
        orbitAngle: Math.random() * Math.PI * 2
    });
});

// Create orbital path lines
function createOrbitPath(radius) {
    const segments = 128;
    const points = [];
    for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(
            Math.cos(angle) * radius,
            0,
            Math.sin(angle) * radius
        ));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.15
    });
    return new THREE.Line(geometry, material);
}

// Add orbit paths for each planet
planetConfigs.forEach(config => {
    if (config.isSun) return;
    const orbitPath = createOrbitPath(config.x);
    scene.add(orbitPath);
});

// Load GLB models
const gltfLoader = new THREE.GLTFLoader();

// Load Mars GLB model
gltfLoader.load(
    'models/planet_mars_-_nasa_mars_landing_2021.glb',
    function(gltf) {
        const marsModel = gltf.scene;
        marsModel.scale.set(0.8, 0.8, 0.8);
        marsModel.userData = {
            orbitSpeed: 0.0003,
            orbitAngle: Math.random() * Math.PI * 2,
            distanceFromSun: 105
        };
        scene.add(marsModel);
        window.marsModel = marsModel;
    },
    undefined,
    function(error) {
        console.error('Error loading Mars:', error);
    }
);

// Load Jupiter GLB model
gltfLoader.load(
    'models/jupiter_1_142984.glb',
    function(gltf) {
        const jupiterModel = gltf.scene;
        jupiterModel.scale.set(2, 2, 2);
        jupiterModel.userData = {
            orbitSpeed: 0.00008,
            orbitAngle: Math.random() * Math.PI * 2,
            distanceFromSun: 150
        };
        scene.add(jupiterModel);
        window.jupiterModel = jupiterModel;
    },
    undefined,
    function(error) {
        console.error('Error loading Jupiter:', error);
    }
);


// Camera animation
let cameraAngle = 0;
let autoRotate = true;
let scrollProgress = 0;

// Camera focus variables for smooth transitions
let targetCameraPosition = new THREE.Vector3();
let targetLookAt = new THREE.Vector3();
let isTransitioning = false;
let currentFocusedPlanet = null;

// Raycaster for interactions
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let hoveredPlanet = null;
let selectedPlanet = null;

// DOM elements
const panel = document.getElementById('planetPanel');
const tooltip = document.getElementById('tooltip');

// Focus on planet function (for navbar clicks)
function focusOnPlanet(planetKey) {
    const planet = planets.find(p => p.config.key === planetKey);
    if (!planet) return;

    document.querySelectorAll('.planet-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    const navItem = document.querySelector(`.planet-nav-item[data-planet="${planetKey}"]`);
    if (navItem) navItem.classList.add('active');

    const targetPos = new THREE.Vector3();
    planet.group.getWorldPosition(targetPos);

    // Get much closer to the planet
    const distance = planet.config.size * 2 + 5;
    targetCameraPosition.set(
        targetPos.x + distance * 0.7,
        targetPos.y + distance * 0.4,
        targetPos.z + distance
    );
    targetLookAt.copy(targetPos);

    isTransitioning = true;
    currentFocusedPlanet = planet;
    selectedPlanet = planet;

    // Reset hover state to stop tooltip following cursor
    if (hoveredPlanet && hoveredPlanet !== selectedPlanet) {
        hoveredPlanet.group.scale.set(1, 1, 1);
    }
    hoveredPlanet = null;
    tooltip.classList.remove('visible');
    document.body.style.cursor = 'default';

    showPanel(planetKey);

    setTimeout(() => {
        document.querySelectorAll('.planet-nav-item').forEach(item => {
            item.classList.remove('active');
        });
    }, 2000);
}

window.focusOnPlanet = focusOnPlanet;

// Update panel with planet data
function showPanel(key) {
    const data = planetData[key];
    document.getElementById('planetName').textContent = data.name;
    document.getElementById('planetType').textContent = data.type;
    document.getElementById('planetDistance').textContent = data.distance;
    document.getElementById('planetDiameter').textContent = data.diameter;
    document.getElementById('planetOrbit').textContent = data.orbit;
    document.getElementById('planetMoons').textContent = data.moons;
    document.getElementById('planetDesc').textContent = data.description;

    const icon = document.getElementById('panelIcon');
    icon.style.background = `#${data.color.toString(16).padStart(6, '0')}`;
    icon.style.color = `#${data.color.toString(16).padStart(6, '0')}`;

    panel.classList.add('active');
}

function closePanel() {
    panel.classList.remove('active');
    selectedPlanet = null;
    isTransitioning = false;
}

document.getElementById('closeBtn').addEventListener('click', closePanel);

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navRight = document.getElementById('navRight');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navRight.classList.toggle('active');
});

// Close menu when clicking a planet link
navRight.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navRight.classList.remove('active');
    });
});

// Close mobile menu when clicking on canvas
document.getElementById('canvas-container').addEventListener('click', () => {
    if (navRight.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navRight.classList.remove('active');
    }
});

// Mouse move handler
document.addEventListener('mousemove', (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    tooltip.style.left = (event.clientX + 15) + 'px';
    tooltip.style.top = (event.clientY - 10) + 'px';
});

// Touch handler for mobile
document.addEventListener('touchstart', (event) => {
    if (event.target.closest('.planet-panel') || event.target.closest('.nav')) return;
    if (event.target.closest('.menu-toggle')) return;

    const touch = event.touches[0];
    mouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(touch.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const clickTargets = planets.map(p => p.planet);
    const glbModels = ['marsModel', 'jupiterModel'];
    glbModels.forEach(modelName => {
        if (window[modelName]) {
            window[modelName].traverse(child => {
                if (child.isMesh) clickTargets.push(child);
            });
        }
    });
    const intersects = raycaster.intersectObjects(clickTargets);

    if (intersects.length > 0) {
        let clicked = planets.find(p => p.planet === intersects[0].object);

        if (!clicked) {
            for (const modelName of glbModels) {
                if (window[modelName]) {
                    let isMatch = false;
                    window[modelName].traverse(child => {
                        if (child === intersects[0].object) isMatch = true;
                    });
                    if (isMatch) {
                        const key = modelName.replace('Model', '');
                        const planetKey = key === 'saturn' ? 'saturn' : key;
                        const config = planetConfigs.find(c => c.key === planetKey);
                        clicked = { config: { key: planetKey, size: config ? config.size : 3 }, group: window[modelName] };
                        break;
                    }
                }
            }
        }

        if (clicked) {
            const targetPos = new THREE.Vector3();
            clicked.group.getWorldPosition(targetPos);

            const distance = clicked.config.size * 2 + 5;
            targetCameraPosition.set(
                targetPos.x + distance * 0.7,
                targetPos.y + distance * 0.4,
                targetPos.z + distance
            );
            targetLookAt.copy(targetPos);

            isTransitioning = true;
            selectedPlanet = clicked;
            currentFocusedPlanet = clicked;
            showPanel(clicked.config.key);

            // Close mobile menu if open
            if (navRight.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navRight.classList.remove('active');
            }
        }
    }
});

// Click handler
document.addEventListener('click', (event) => {
    if (event.target.closest('.planet-panel') || event.target.closest('.nav')) return;

    raycaster.setFromCamera(mouse, camera);

    const clickTargets = planets.map(p => p.planet);
    const glbModels = ['marsModel', 'jupiterModel'];
    glbModels.forEach(modelName => {
        if (window[modelName]) {
            window[modelName].traverse(child => {
                if (child.isMesh) clickTargets.push(child);
            });
        }
    });
    const intersects = raycaster.intersectObjects(clickTargets);

    if (intersects.length > 0) {
        let clicked = planets.find(p => p.planet === intersects[0].object);

        if (!clicked) {
            for (const modelName of glbModels) {
                if (window[modelName]) {
                    let isMatch = false;
                    window[modelName].traverse(child => {
                        if (child === intersects[0].object) isMatch = true;
                    });
                    if (isMatch) {
                        const key = modelName.replace('Model', '');
                        const planetKey = key === 'saturn' ? 'saturn' : key;
                        const config = planetConfigs.find(c => c.key === planetKey);
                        clicked = { config: { key: planetKey, size: config ? config.size : 3 }, group: window[modelName] };
                        break;
                    }
                }
            }
        }

        if (clicked) {
            const targetPos = new THREE.Vector3();
            clicked.group.getWorldPosition(targetPos);

            const distance = clicked.config.size * 8 + 20;
            targetCameraPosition.set(
                targetPos.x + distance * 0.7,
                targetPos.y + distance * 0.4,
                targetPos.z + distance
            );
            targetLookAt.copy(targetPos);

            isTransitioning = true;
            selectedPlanet = clicked;
            currentFocusedPlanet = clicked;
            showPanel(clicked.config.key);
        }
    }
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    const time = Date.now() * 0.001;

    if (isTransitioning) {
        camera.position.lerp(targetCameraPosition, 0.03);
        controls.target.lerp(targetLookAt, 0.03);
        if (camera.position.distanceTo(targetCameraPosition) < 0.5) {
            isTransitioning = false;
        }
    }

    // Rotate each planet on its own axis and orbit around the sun
    for (let i = 0; i < planets.length; i++) {
        const p = planets[i];
        const mesh = p.planet;
        const cfg = p.config;

        let speed = 0.01;
        if (cfg.isSun) {
            speed = 0.004;
        } else if (cfg.isIce) {
            speed = 0.02;
        } else if (cfg.isGas) {
            speed = 0.03;
        }

        mesh.rotation.y += speed;

        if (cfg.key === 'uranus') {
            mesh.rotation.x = Math.PI / 2;
        } else {
            mesh.rotation.x = 0.04;
        }

        if (cfg.hasRings && p.group.children[3]) {
            p.group.children[3].rotation.z += 0.002;
        }

        if (!cfg.isSun) {
            p.orbitAngle += p.orbitSpeed;
            const distanceFromSun = cfg.x;
            p.group.position.x = Math.cos(p.orbitAngle) * distanceFromSun;
            p.group.position.z = Math.sin(p.orbitAngle) * distanceFromSun;
        }
    }

    // Animate Mars GLB model
    if (window.marsModel) {
        const mars = window.marsModel;
        mars.userData.orbitAngle += mars.userData.orbitSpeed;
        mars.position.x = Math.cos(mars.userData.orbitAngle) * mars.userData.distanceFromSun;
        mars.position.z = Math.sin(mars.userData.orbitAngle) * mars.userData.distanceFromSun;
        mars.rotation.y += 0.015;
    }

    // Animate Jupiter GLB model
    if (window.jupiterModel) {
        const jupiter = window.jupiterModel;
        jupiter.userData.orbitAngle += jupiter.userData.orbitSpeed;
        jupiter.position.x = Math.cos(jupiter.userData.orbitAngle) * jupiter.userData.distanceFromSun;
        jupiter.position.z = Math.sin(jupiter.userData.orbitAngle) * jupiter.userData.distanceFromSun;
        jupiter.rotation.y += 0.02;
    }

    // Sun also rotates
    const sun = planets[0];
    if (sun && sun.planet) {
        sun.planet.rotation.y += 0.002;
        sun.planet.rotation.x = 0.01;

        // Subtle pulsing corona
        if (sun.group.children.length > 1) {
            const time = Date.now() * 0.0005;
            sun.group.children.forEach((child, idx) => {
                if (idx > 0) {
                    const pulse = 1 + Math.sin(time + idx * 0.3) * 0.05;
                    child.scale.setScalar(pulse);
                }
            });
        }
    }

    // Hover detection
    raycaster.setFromCamera(mouse, camera);

    const intersectTargets = planets.map(p => p.planet);
    const glbModels = ['marsModel', 'jupiterModel'];
    glbModels.forEach(modelName => {
        if (window[modelName]) {
            window[modelName].traverse(child => {
                if (child.isMesh) intersectTargets.push(child);
            });
        }
    });
    const intersects = raycaster.intersectObjects(intersectTargets);

    if (intersects.length > 0) {
        let hovered = planets.find(p => p.planet === intersects[0].object);

        if (!hovered) {
            for (const modelName of glbModels) {
                if (window[modelName]) {
                    let isMatch = false;
                    window[modelName].traverse(child => {
                        if (child === intersects[0].object) isMatch = true;
                    });
                    if (isMatch) {
                        const key = modelName.replace('Model', '');
                        hovered = { config: { key: key === 'saturn' ? 'saturn' : key }, group: window[modelName] };
                        break;
                    }
                }
            }
        }

        if (hovered && hovered !== hoveredPlanet) {
            if (hoveredPlanet && hoveredPlanet !== selectedPlanet) {
                hoveredPlanet.group.scale.set(1, 1, 1);
            }
            hoveredPlanet = hovered;
            document.body.style.cursor = 'pointer';
        }
        if (hovered && hovered !== selectedPlanet) {
            hovered.group.scale.set(1.15, 1.15, 1.15);
        }
    } else {
        if (hoveredPlanet && hoveredPlanet !== selectedPlanet) {
            hoveredPlanet.group.scale.set(1, 1, 1);
        }
        hoveredPlanet = null;
        document.body.style.cursor = 'default';
        tooltip.classList.remove('visible');
    }

    controls.update();
    renderer.render(scene, camera);
}

// Handle resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Hide loading screen after a delay
setTimeout(() => {
    document.getElementById('loading').classList.add('hidden');
}, 2000);

// Start animation
animate();
