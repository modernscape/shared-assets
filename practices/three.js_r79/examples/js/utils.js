// import { Line2 } from 'three/addons/lines/Line2.js';
// import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
// import { LineGeometry } from 'three/addons/lines/LineGeometry.js';

function imagePixel(path, w, h, ratio) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const width = w;
  const height = h;
  canvas.width = width;
  canvas.height = height;

  ctx.drawImage(path, 0, 0);
  const data = ctx.getImageData(0, 0, width, height).data;
  const position = [];
  const color = [];
  const alpha = [];

  for (let y = 0; y < height; y += ratio) {
    for (let x = 0; x < width; x += ratio) {
      const index = (y * width + x) * 4;
      const r = data[index] / 255;
      const g = data[index + 1] / 255;
      const b = data[index + 2] / 255;
      const a = data[index + 3] / 255;

      const pX = x - width / 2;
      const pY = -(y - height / 2);
      const pZ = 0;

      position.push(pX, pY, pZ);
      color.push(r, g, b);
      alpha.push(a);
    }
  }
  return { position, color, alpha };
}

// const getPositionsOnPath = (path) => {
//   console.log('getPositionsOnPath!');
// };

// vector3Array: [THREE.Vector3] to {}
const vec3toObj = (vector3Array) => {
  let result = [];
  for (let i = 0; i < vector3Array.length; i++) {
    const vector = vector3Array[i];
    const obj = { x: vector.x, y: vector.y, z: vector.z };
    result.push(obj);
  }
  return result;
};

// cameraの状態をローカルに保存
const saveCameraAttributeToLocal = (camera) => {
  localStorage.setItem('cameraPositionX', camera.position.x);
  localStorage.setItem('cameraPositionY', camera.position.y);
  localStorage.setItem('cameraPositionZ', camera.position.z);
  localStorage.setItem('cameraRotationX', camera.rotation._x);
  localStorage.setItem('cameraRotationY', camera.rotation._y);
  localStorage.setItem('cameraRotationZ', camera.rotation._z);
  console.log('saveCameraAttributeToLocal');
};

const loadCameraAttributeFromLocal = (camera) => {
  const x = localStorage.getItem('cameraPositionX');
  if (x == null) return;
  if (x == undefined) return;

  const y = localStorage.getItem('cameraPositionY');
  const z = localStorage.getItem('cameraPositionZ');
  const x_ = localStorage.getItem('cameraRotationX');
  const y_ = localStorage.getItem('cameraRotationY');
  const z_ = localStorage.getItem('cameraRotationZ');

  camera.position.set(x, y, z);
  camera.rotation.set(x_, y_, z_);
  console.log('loadCameraAttributeFromLocal');
};

// p: %
const lerp = (x, y, p) => {
  return x + (y - x) * p;
};

const drawLine = (point0, point1, scenes) => {
  // 1. 頂点情報の定義
  const points = [point0, point1];

  // 2. ジオメトリを作成
  const geometry = new THREE.BufferGeometry().setFromPoints(points);

  // 3. マテリアルを作成
  const material = new THREE.LineBasicMaterial({ color: 0xff0000 }); // 赤色

  // 4. Lineオブジェクトを作成
  const line = new THREE.Line(geometry, material);

  // console.log(stage.model);

  // 5. シーンに追加
  scene.add(line);
};

// wireframeをつくる
function makeLines(mesh, scene) {
  const positions = mesh.geometry.attributes.position.array;
  console.log(positions);

  const geometry = new LineGeometry();
  geometry.setPositions(positions);

  const material = new LineMaterial({
    color: 0xff0000,
    linewidth: 10, // 線の太さ
    resolution: new THREE.Vector2(window.innerWidth, window.innerHeight), // 解像度
    transparent: true,
    opacity: 0.5,
  });

  // Line2オブジェクトを作成
  const line = new Line2(geometry, material);
  scene.add(line);
}
