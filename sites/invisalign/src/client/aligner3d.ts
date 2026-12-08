/**
 * Alinhador Invisalign em 3D, conduzido pela rolagem.
 * Carregado sob demanda (import dinâmico) quando o palco [data-module] se
 * aproxima da tela. O modelo vem de scripts/3d/aligner.py (Blender).
 *
 * Linha do tempo (p = progresso da rolagem pelas etapas, 0..1; p < 0 = hero):
 *   hero      alinhador encaixado nos dentes alinhados, girando devagar
 *   0.00-0.16 o alinhador se solta e os dentes voltam ao desalinhamento
 *   0.24-0.46 varredura do escaneamento 3D
 *   0.48-0.80 os dentes se alinham, etapa por etapa (contador de alinhadores)
 *   0.82-0.96 o alinhador encaixa de novo: sorriso alinhado
 */
import {
  AdditiveBlending,
  Box3,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  type Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Desalinhamento de cada dente (mm e radianos): giro no próprio eixo, deslocamento vestibular, extrusão e inclinação. */
const CROWDING: Record<string, [rot: number, out: number, up: number, tip: number]> = {
  R1: [0.34, 1.3, -0.5, 0.06],
  L1: [-0.2, -0.7, 0.2, -0.05],
  R2: [-0.42, -1.9, 0.4, -0.1],
  L2: [0.48, 1.7, -0.3, 0.12],
  R3: [0.24, 2.1, 1.9, 0.14],
  L3: [-0.3, 1.4, 1.1, -0.12],
  R4: [0.3, -0.9, 0.3, 0.05],
  L4: [-0.34, 0.7, -0.2, -0.06],
  R5: [-0.16, 0.5, 0.2, 0.04],
  L5: [0.18, -0.4, 0.1, -0.04],
  R6: [0.1, -0.3, 0, 0.03],
  L6: [-0.12, 0.3, 0, -0.03],
  R7: [0.08, 0.2, 0, 0.02],
  L7: [-0.08, -0.2, 0, -0.02],
};

interface Tooth {
  node: Object3D;
  pos: Vector3;
  quat: Quaternion;
  labial: Vector3;
  c: [number, number, number, number];
}

export async function mount(stage: HTMLElement): Promise<void> {
  const root = stage.closest<HTMLElement>("[data-clear]") ?? stage;
  const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));
  const track = root.querySelector<HTMLElement>("[data-steps]");
  const counter = root.querySelector<HTMLElement>("[data-aligner-count]");
  const capture = new URLSearchParams(location.search).has("capture");
  // Movimento reduzido: sem giro automático nem parallax; a cena salta de pose em pose, por etapa.
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvas = document.createElement("canvas");
  canvas.className = "clear-canvas";
  canvas.setAttribute("aria-hidden", "true");
  stage.prepend(canvas);

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: capture });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, matchMedia("(pointer: coarse)").matches ? 1.5 : 1.75));
  renderer.toneMapping = NeutralToneMapping;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new PerspectiveCamera(28, 1, 0.1, 100);
  const key = new DirectionalLight(0xffffff, 1.5);
  key.position.set(3, 5, 6);
  const rim = new DirectionalLight(0x6fdbe4, 2.4);
  rim.position.set(-6, -2, -3);
  const lilac = new DirectionalLight(0xc9c3f2, 1.6);
  lilac.position.set(6, -3, -1);
  scene.add(key, rim, lilac);

  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(stage.dataset.model ?? "");
  const model = gltf.scene;

  const enamel = new MeshPhysicalMaterial({ color: 0xf4f0e8, roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.28, sheen: 0.25, sheenColor: new Color(0xffffff) });
  // Plástico transparente: translúcido + verniz + iridescência (sem passe de transmissão, mais leve).
  const tray = new MeshPhysicalMaterial({
    color: 0xdff8fb,
    roughness: 0.14,
    metalness: 0,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: DoubleSide,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    iridescence: 0.9,
    iridescenceIOR: 1.3,
    iridescenceThicknessMinimum: 160,
    iridescenceThicknessMaximum: 620,
    specularIntensity: 1,
    envMapIntensity: 2.4,
  });

  const found = model.getObjectByName("aligner");
  if (!found) throw new Error("aligner node missing");
  const aligner: Object3D = found;
  aligner.traverse((o) => {
    if ((o as Mesh).isMesh) (o as Mesh).material = tray;
  });

  const teeth: Tooth[] = [];
  model.traverse((o) => {
    const m = /^tooth_([RL]\d)$/.exec(o.name);
    if (!m) return;
    o.traverse((c) => {
      if ((c as Mesh).isMesh) (c as Mesh).material = enamel;
    });
    teeth.push({
      node: o,
      pos: o.position.clone(),
      quat: o.quaternion.clone(),
      labial: new Vector3(0, 0, 1).applyQuaternion(o.quaternion).setY(0).normalize(),
      c: CROWDING[m[1]!] ?? [0, 0, 0, 0],
    });
  });
  const alignerPos = aligner.position.clone();
  const alignerQuat = aligner.quaternion.clone();

  // Centraliza e normaliza o modelo (unidades do Blender: mm).
  // Enquadra pelos dentes (o alinhador acompanha o mesmo volume).
  const box = new Box3();
  for (const tooth of teeth) box.expandByObject(tooth.node);
  const size = box.getSize(new Vector3());
  model.position.sub(box.getCenter(new Vector3()));
  const scaler = new Group();
  scaler.scale.setScalar(3.4 / Math.max(size.x, size.z));
  scaler.add(model);
  const pivot = new Group();
  pivot.add(scaler);
  scene.add(pivot);

  // Varredura do escaneamento: faixa luminosa que atravessa o arco.
  const glow = document.createElement("canvas");
  glow.width = 256;
  glow.height = 4;
  const g = glow.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, "rgba(111,219,228,0)");
  grad.addColorStop(0.47, "rgba(111,219,228,0.55)");
  grad.addColorStop(0.5, "rgba(230,255,255,1)");
  grad.addColorStop(0.53, "rgba(111,219,228,0.55)");
  grad.addColorStop(1, "rgba(111,219,228,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 4);
  const scanMat = new MeshBasicMaterial({ map: new CanvasTexture(glow), transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0 });
  const scan = new Mesh(new PlaneGeometry(0.9, 3.6), scanMat);
  scan.position.z = 1.6;
  scene.add(scan);

  /* ---------- estado ---------- */
  const tmpQ = new Quaternion();
  const axisY = new Vector3(0, 1, 0);
  const axisX = new Vector3(1, 0, 0);
  const cur = { lift: 0, crowd: 0, rx: -0.5, ry: 0, scan: 0, scanX: -2.4, px: 0, py: 0 };
  const ptr = { x: 0, y: 0 };
  let visible = false;
  let raf = 0;
  let last = performance.now();
  let activeStep = -1;

  function progress(): number {
    if (capture) return -1;
    const el = track ?? root;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    return (vh * 0.55 - r.top) / Math.max(1, r.height - vh * 0.35);
  }

  /** Movimento reduzido: cada etapa vira uma pose fixa. */
  const STILL_POSES = [0.14, 0.36, 0.66, 1];
  function quantize(p: number): number {
    if (p < 0) return -1;
    const q = clamp01(p);
    return STILL_POSES[q < 0.22 ? 0 : q < 0.47 ? 1 : q < 0.81 ? 2 : 3]!;
  }

  function apply(time: number, raw: number): void {
    const p = still ? quantize(raw) : raw;
    const idle = still ? 0 : Math.sin(time / 2600) * 0.28;
    const hero = p < 0;
    const q = clamp01(p);
    const align = smooth(0.48, 0.8, q);
    const targets = {
      lift: hero ? 0 : smooth(0, 0.16, q) * (1 - smooth(0.82, 0.96, q)),
      crowd: hero ? 0 : smooth(0.06, 0.2, q) * (1 - align),
      rx: hero ? -0.5 : lerp(lerp(-0.5, -1.0, smooth(0.16, 0.3, q)), -0.15, smooth(0.62, 0.95, q)),
      ry: hero ? idle - 0.35 : lerp(-0.55, 0.55, q),
      scan: hero ? 0 : smooth(0.22, 0.27, q) * (1 - smooth(0.42, 0.47, q)),
      scanX: hero ? -2.4 : lerp(-2.4, 2.4, smooth(0.24, 0.46, q)),
      px: still ? 0 : ptr.x * 0.12,
      py: still ? 0 : ptr.y * 0.08,
    };
    const dt = Math.min(0.1, (time - last) / 1000);
    last = time;
    const k = capture || still ? 1 : 1 - Math.exp(-dt * 5);
    for (const key of Object.keys(targets) as (keyof typeof cur)[]) cur[key] += (targets[key] - cur[key]) * k;

    for (const t of teeth) {
      const [rot, out, up, tip] = t.c;
      const m = cur.crowd;
      t.node.position.copy(t.pos).addScaledVector(t.labial, out * m);
      t.node.position.y += up * m;
      t.node.quaternion.copy(t.quat).multiply(tmpQ.setFromAxisAngle(axisY, rot * m)).multiply(tmpQ.setFromAxisAngle(axisX, tip * m));
    }
    aligner.position.copy(alignerPos);
    aligner.position.y -= 16 * cur.lift;
    aligner.position.z += 7 * cur.lift;
    aligner.quaternion.copy(alignerQuat).premultiply(tmpQ.setFromAxisAngle(axisX, -0.35 * cur.lift));

    pivot.rotation.set(cur.rx + cur.py, cur.ry + cur.px, 0);
    scanMat.opacity = cur.scan;
    scan.position.x = cur.scanX;

    if (counter) counter.textContent = String(1 + Math.round(19 * align)).padStart(2, "0");
    const idx = hero ? -1 : q < 0.22 ? 0 : q < 0.47 ? 1 : q < 0.81 ? 2 : 3;
    if (idx !== activeStep) {
      activeStep = idx;
      steps.forEach((s, i) => s.classList.toggle("is-active", i === Math.max(0, idx)));
    }
  }

  function resize(): void {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, 0, camera.aspect < 1 ? 9.5 / Math.max(0.62, camera.aspect) : 9.5);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }

  let lastPose = NaN;
  function frame(now: number): void {
    const p = progress();
    // Em movimento reduzido só redesenha quando a etapa muda.
    if (!still || quantize(p) !== lastPose) {
      lastPose = quantize(p);
      apply(now, p);
      renderer.render(scene, camera);
    }
    if (visible && !capture) raf = requestAnimationFrame(frame);
  }

  new ResizeObserver(() => {
    resize();
    if (!visible) renderer.render(scene, camera);
  }).observe(stage);
  resize();

  new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible && !capture) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }).observe(stage);

  window.addEventListener(
    "pointermove",
    (e) => {
      ptr.x = (e.clientX / window.innerWidth) * 2 - 1;
      ptr.y = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );

  // primeiro quadro pronto: troca o pôster pelo canvas
  apply(performance.now(), progress());
  renderer.render(scene, camera);
  root.classList.add("is-live");
  if (capture) document.title = "ready";
}
