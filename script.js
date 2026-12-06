import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const container = document.getElementById("scene-container");

// Сцена
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1e300b);

// Камера
const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  1000
);
camera.position.set(4, 2, 6);

// Рендерер
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Свет
const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

// Управление мышкой: вращение, приближение, перемещение
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// Пол
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ color: 0x334155 })
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// Загрузка машины
const loader = new GLTFLoader();

loader.load(
  "models/car.glb",

  function (gltf) {
    const car = gltf.scene;

    // Если машина слишком большая или маленькая — меняй scale
    car.scale.set(1, 1, 1);
    car.position.set(2, 2, 2);

    scene.add(car);
  },

  function (xhr) {
    console.log("Загрузка: " + (xhr.loaded / xhr.total * 100) + "%");
  },

  function (error) {
    console.error("Ошибка загрузки модели:", error);
  }
);

// Анимация
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();

// Адаптация под изменение размера окна
window.addEventListener("resize", () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});
