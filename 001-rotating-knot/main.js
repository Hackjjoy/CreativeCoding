import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- Renderer ---------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.appendChild(renderer.domElement);

// --- Scene & Camera ---------------------------------------------------------
const scene = new THREE.Scene();
scene.background = new THREE.Color('#0a0a0f');
scene.fog = new THREE.FogExp2('#0a0a0f', 0.06);

const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 1.5, 7);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 3;
controls.maxDistance = 20;

// --- Lights -----------------------------------------------------------------
scene.add(new THREE.AmbientLight('#404060', 1.2));

const keyLight = new THREE.DirectionalLight('#ffd9a0', 2.0);
keyLight.position.set(5, 6, 4);
scene.add(keyLight);

const rimLight = new THREE.PointLight('#5b8cff', 8, 30);
rimLight.position.set(-4, 2, -5);
scene.add(rimLight);

// --- Hero mesh: torus knot --------------------------------------------------
const geometry = new THREE.TorusKnotGeometry(1.4, 0.42, 220, 36);
const material = new THREE.MeshStandardMaterial({
  color: '#c0c4ff',
  roughness: 0.25,
  metalness: 0.9,
});
const knot = new THREE.Mesh(geometry, material);
scene.add(knot);

// --- Particle field ---------------------------------------------------------
const starCount = 600;
const positions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  positions[i * 3 + 0] = (Math.random() - 0.5) * 30;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const stars = new THREE.Points(
  starGeo,
  new THREE.PointsMaterial({ color: '#6a6a90', size: 0.06, sizeAttenuation: true })
);
scene.add(stars);

// --- Animation loop ---------------------------------------------------------
const clock = new THREE.Clock();

function animate() {
  const t = clock.getElapsedTime();

  knot.rotation.x = t * 0.3;
  knot.rotation.y = t * 0.45;

  // gentle hue shift over time
  material.color.setHSL((t * 0.03) % 1, 0.5, 0.75);

  stars.rotation.y = t * 0.02;

  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

// --- Resize -----------------------------------------------------------------
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
