export type SensorId = "camera" | "radar" | "imu" | "pose";
export type ModuleId = "feature" | "state" | "behavior" | "model" | "fusion";
export type FaultKey = "radarCut" | "timeJump" | "badUnit" | "diskFull" | "mapOffline";
export type MapProvider = "baidu" | "amap" | "google";

export interface Params {
  camOffsetMs: number;
  radarOffsetMs: number;
  imuOffsetMs: number;
  poseOffsetMs: number;
  syncTolMs: number;
  mountYawDeg: number;
  cameraHz: number;
}

export interface AbsInit {
  lat: number;
  lon: number;
  alt: number;
  headingDeg: number;
}

export interface Sample {
  t: number;
  x: number;
  y: number;
  fx: number;
  fy: number;
  fv: boolean;
  rx: number;
  ry: number;
  rv: boolean;
  speed: number;
  behavior: string;
}

export interface TrailPt {
  x: number;
  y: number;
  z: number;
  valid: boolean;
}

export interface CloudPt {
  x: number;
  y: number;
  z: number;
}

export interface RunFile {
  name: string;
  bytes: number;
  state: "写入中" | "已关闭" | "失败";
  checksum: string;
}

export interface StoredRun {
  id: string;
  taskId: string;
  mode: string;
  started: string;
  ended: string;
  duration: number;
  version: string;
  devices: string;
  output: string;
  paramNote: string;
  anomalies: string[];
  endState: string;
  rmse: number | null;
  validRef: number;
  samplesN: number;
  files: RunFile[];
  traj: Sample[];
}

export interface SensorSnap {
  id: SensorId;
  connected: boolean;
  fresh: boolean;
  age: number;
  quality: string;
  stamp: number;
  summary: string;
  parsed: boolean;
  timeOk: boolean;
  rows: { label: string; value: string }[];
}

export interface ModuleSnap {
  id: ModuleId;
  enabled: boolean;
  live: boolean;
  age: number;
  blocked: string | null;
  summary: string;
  rows: { label: string; value: string }[];
}

export interface Snap {
  streamT: number;
  missionT: number;
  duration: number;
  running: boolean;
  finished: boolean;
  recording: boolean;
  mode: "live" | "offline";
  rate: number;
  taskId: string;
  behavior: string;
  speed: number;
  headingDeg: number;
  pos: { x: number; y: number; z: number };
  initOk: boolean;
  initHold: number;
  syncSpreadMs: number;
  syncOk: boolean;
  sensors: SensorSnap[];
  modules: ModuleSnap[];
  tops: number;
  memGb: number;
  cloudCount: number;
  trajCount: number;
  sampleCount: number;
  files: RunFile[];
  recordSpan: [number, number] | null;
  anomaly: string | null;
  lastEvent: string;
  abs: AbsInit | null;
  mapProvider: MapProvider;
  mapOnline: boolean;
  reconnectGap: boolean;
  featureN: number;
  pulseOk: boolean;
}

export const SENSOR_META: Record<
  SensorId,
  { name: string; iface: string; endpoint: string; code: string; topic: string }
> = {
  camera: {
    name: "视觉相机",
    iface: "网口",
    endpoint: "192.168.10.64:5000",
    code: "CAM-01",
    topic: "/cam/image",
  },
  radar: {
    name: "激光矢量测速雷达",
    iface: "RS422",
    endpoint: "/dev/ttyS1 · 921600",
    code: "LVR-02",
    topic: "/radar/vel",
  },
  imu: {
    name: "惯性设备",
    iface: "USB",
    endpoint: "/dev/ttyUSB0",
    code: "IMU-03",
    topic: "/imu/data",
  },
  pose: {
    name: "位姿基准",
    iface: "网口",
    endpoint: "192.168.10.70:5555",
    code: "REF-04",
    topic: "/ref/pose",
  },
};

export const MODULE_META: Record<ModuleId, { name: string; needs: string; thread: string }> = {
  feature: { name: "运动与环境特征提取", needs: "视觉相机", thread: "th-feature" },
  state: { name: "运动状态估计", needs: "惯性设备", thread: "th-state" },
  behavior: { name: "行为识别", needs: "状态估计", thread: "th-behavior" },
  model: { name: "运动与环境建模", needs: "视觉与状态", thread: "th-model" },
  fusion: { name: "融合定位", needs: "惯性，以及雷达或视觉", thread: "th-fusion" },
};

export const SENSOR_IDS: SensorId[] = ["camera", "radar", "imu", "pose"];
export const MODULE_IDS: ModuleId[] = ["feature", "state", "behavior", "model", "fusion"];

export const BEHAVIOR_CODE: Record<string, string> = {
  静止: "STILL",
  直行: "WALK",
  转向: "TURN",
  加速: "ACC",
  减速: "DEC",
};

export function defaultParams(): Params {
  return {
    camOffsetMs: 0,
    radarOffsetMs: 8,
    imuOffsetMs: -4,
    poseOffsetMs: 2,
    syncTolMs: 40,
    mountYawDeg: 0,
    cameraHz: 20,
  };
}

export function validateParams(p: Params): string | null {
  if (!Number.isFinite(p.cameraHz) || p.cameraHz < 1 || p.cameraHz > 30) {
    return "相机频率应在 1–30 Hz。";
  }
  if (!Number.isFinite(p.syncTolMs) || p.syncTolMs < 5 || p.syncTolMs > 200) {
    return "关联容许差应在 5–200 ms。";
  }
  const offsets = [p.camOffsetMs, p.radarOffsetMs, p.imuOffsetMs, p.poseOffsetMs];
  if (offsets.some((n) => !Number.isFinite(n) || n < -500 || n > 500)) {
    return "时间补偿应在 ±500 ms 内。";
  }
  if (!Number.isFinite(p.mountYawDeg) || p.mountYawDeg < -180 || p.mountYawDeg > 180) {
    return "安装航向角应在 ±180°。";
  }
  return null;
}

export function presetAbs(): AbsInit {
  return { lat: 39.9865, lon: 116.3278, alt: 48, headingDeg: 0 };
}

export function localToTrue(x: number, y: number, headingDeg: number) {
  const h = (headingDeg * Math.PI) / 180;
  const c = Math.cos(h);
  const s = Math.sin(h);
  return { e: x * c + y * s, n: -x * s + y * c };
}

export function trueToGeo(e: number, n: number, lat0: number, lon0: number) {
  const lat = lat0 + n / 110540;
  const lon = lon0 + e / (111320 * Math.cos((lat0 * Math.PI) / 180));
  return { lat, lon };
}

interface Waypoint {
  x: number;
  y: number;
  speed: number;
  dwell: number;
}

const WAYPOINTS: Waypoint[] = [
  { x: 2, y: 2, speed: 1.22, dwell: 3.5 },
  { x: 2, y: 24, speed: 1.02, dwell: 0.25 },
  { x: 12, y: 28, speed: 1.18, dwell: 0 },
  { x: 26, y: 26, speed: 0.88, dwell: 0.45 },
  { x: 30, y: 14, speed: 1.26, dwell: 0 },
  { x: 28, y: 3, speed: 0.7, dwell: 0.9 },
  { x: 14, y: 1, speed: 1.08, dwell: 0 },
  { x: 2, y: 2, speed: 0, dwell: 2.4 },
];

interface Seg {
  kind: "dwell" | "move";
  t0: number;
  t1: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  speed: number;
  heading: number;
}

function compilePath(wps: Waypoint[]) {
  const segs: Seg[] = [];
  let t = 0;
  let heading = 0;
  for (let i = 0; i < wps.length; i++) {
    const w = wps[i]!;
    if (w.dwell > 0) {
      segs.push({
        kind: "dwell",
        t0: t,
        t1: t + w.dwell,
        x0: w.x,
        y0: w.y,
        x1: w.x,
        y1: w.y,
        speed: 0,
        heading,
      });
      t += w.dwell;
    }
    const n = wps[i + 1];
    if (!n) break;
    const dx = n.x - w.x;
    const dy = n.y - w.y;
    const dist = Math.hypot(dx, dy);
    const speed = Math.max(0.25, w.speed || 1);
    heading = Math.atan2(dx, dy);
    const dur = dist / speed;
    segs.push({
      kind: "move",
      t0: t,
      t1: t + dur,
      x0: w.x,
      y0: w.y,
      x1: n.x,
      y1: n.y,
      speed,
      heading,
    });
    t += dur;
  }
  return { segs, duration: t };
}

const PATH = compilePath(WAYPOINTS);

function poseAt(t: number) {
  const clamped = Math.max(0, Math.min(t, PATH.duration));
  let seg = PATH.segs[PATH.segs.length - 1]!;
  for (const s of PATH.segs) {
    if (clamped <= s.t1 + 1e-9) {
      seg = s;
      break;
    }
  }
  const u = seg.t1 === seg.t0 ? 1 : (clamped - seg.t0) / (seg.t1 - seg.t0);
  return {
    x: seg.x0 + (seg.x1 - seg.x0) * u,
    y: seg.y0 + (seg.y1 - seg.y0) * u,
    heading: seg.heading,
    speed: seg.kind === "dwell" ? 0 : seg.speed,
  };
}

export function plannedRoute(step = 0.45) {
  const pts: { x: number; y: number }[] = [];
  for (let t = 0; t <= PATH.duration; t += step) {
    const p = poseAt(t);
    pts.push({ x: p.x, y: p.y });
  }
  const end = poseAt(PATH.duration);
  pts.push({ x: end.x, y: end.y });
  return pts;
}

export const BUILDINGS: { name: string; min: [number, number]; max: [number, number]; h: number }[] = [
  { name: "实验楼", min: [-8, 6], max: [-1.5, 20], h: 11 },
  { name: "门厅", min: [8, 32], max: [22, 38], h: 6 },
  { name: "配楼", min: [34, 2], max: [42, 24], h: 14 },
];

export const TREES: { x: number; y: number; r: number }[] = [
  { x: 12, y: 14, r: 1.5 },
  { x: 18, y: 16, r: 1.3 },
  { x: 15, y: 22, r: 1.7 },
  { x: 22, y: 10, r: 1.2 },
  { x: 8, y: 8, r: 1.1 },
];

function buildEnv() {
  const pts: CloudPt[] = [];
  for (const b of BUILDINGS) {
    const [x0, y0] = b.min;
    const [x1, y1] = b.max;
    for (let z = 0.4; z <= b.h; z += 1.1) {
      for (let x = x0; x <= x1; x += 1.3) {
        pts.push({ x, y: y0, z }, { x, y: y1, z });
      }
      for (let y = y0; y <= y1; y += 1.3) {
        pts.push({ x: x0, y, z }, { x: x1, y, z });
      }
    }
  }
  for (const tree of TREES) {
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2;
      pts.push({
        x: tree.x + Math.cos(a) * tree.r,
        y: tree.y + Math.sin(a) * tree.r,
        z: 1.4 + (k % 4) * 0.45,
      });
    }
  }
  return pts;
}

export const ENV_POINTS = buildEnv();

function angDiff(a: number, b: number) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fnv(name: string, bytes: number) {
  let h = 2166136261;
  const s = `${name}:${bytes}`;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0");
}

const FILE_DEFS: { name: string; perSec: number }[] = [
  { name: "features.jsonl", perSec: 4200 },
  { name: "state_behavior.jsonl", perSec: 1800 },
  { name: "model.bin", perSec: 8600 },
  { name: "fusion_traj.csv", perSec: 2400 },
  { name: "pose_ref.csv", perSec: 1600 },
  { name: "run_log.txt", perSec: 360 },
  { name: "config_effective.json", perSec: 0 },
];

export interface LogEvent {
  t: number;
  msg: string;
  level: "info" | "warn";
}

export const cameraView = {
  yaw: -0.62,
  pitch: 0.98,
  zoom: 460,
  follow: true,
};

export const mapView = { x: 16, y: 14, k: 1.65, follow: true };

export function resetCamera() {
  cameraView.yaw = -0.62;
  cameraView.pitch = 0.98;
  cameraView.zoom = 460;
  cameraView.follow = true;
}

export function topCamera() {
  cameraView.yaw = 0.15;
  cameraView.pitch = 1.38;
  cameraView.zoom = 560;
  cameraView.follow = false;
}

export function nudgeZoom(factor: number) {
  cameraView.zoom = clamp(cameraView.zoom * factor, 180, 1400);
}

export function resetMapView() {
  mapView.x = 16;
  mapView.y = 14;
  mapView.k = 1.65;
  mapView.follow = true;
}

export function evaluate(samples: Sample[], align: boolean) {
  const pairs = samples.filter((s) => s.fv && s.rv);
  if (pairs.length < 3) return null;
  let mx = 0;
  let my = 0;
  if (align) {
    for (const s of pairs) {
      mx += s.fx - s.rx;
      my += s.fy - s.ry;
    }
    mx /= pairs.length;
    my /= pairs.length;
  }
  let se = 0;
  let max = 0;
  const series: { t: number; err: number }[] = [];
  const step = Math.max(1, Math.floor(pairs.length / 180));
  pairs.forEach((s, i) => {
    const e = Math.hypot(s.fx - s.rx - mx, s.fy - s.ry - my);
    se += e * e;
    if (e > max) max = e;
    if (i % step === 0) series.push({ t: Number(s.t.toFixed(1)), err: Number(e.toFixed(3)) });
  });
  return {
    rmse: Math.sqrt(se / pairs.length),
    max,
    n: pairs.length,
    dropped: samples.length - pairs.length,
    series,
    meanShift: Math.hypot(mx, my),
  };
}

export class Engine {
  streamT = 0;
  missionT = 0;
  running = false;
  finished = false;
  recording = false;
  mode: "live" | "offline" = "live";
  rate = 1;
  taskId = "TASK-014";
  connected: Record<SensorId, boolean> = { camera: false, radar: false, imu: false, pose: false };
  modules: Record<ModuleId, boolean> = {
    feature: true,
    state: true,
    behavior: true,
    model: true,
    fusion: true,
  };
  params: Params = defaultParams();
  faults: Record<FaultKey, boolean> = {
    radarCut: false,
    timeJump: false,
    badUnit: false,
    diskFull: false,
    mapOffline: false,
  };
  abs: AbsInit | null = null;
  mapProvider: MapProvider = "amap";
  mapOnline = true;
  initOk = false;
  initHold = 0;
  heading = 0;
  speedLp = 0;
  prevLp = 0;
  behavior = "—";
  featureN = 0;
  camSeq = 0;
  camAcc = 0;
  camStamp = 0;
  stamps: Record<SensorId, number> = { camera: 0, radar: 0, imu: 0, pose: 0 };
  moduleAt: Record<ModuleId, number> = { feature: -99, state: -99, behavior: -99, model: -99, fusion: -99 };
  fusionBias = { x: 0, y: 0 };
  reconnectUntil = 0;
  samples: Sample[] = [];
  fusion: TrailPt[] = [];
  refTrail: TrailPt[] = [];
  cloud: CloudPt[] = [];
  voxel = new Set<string>();
  files: RunFile[] = [];
  recordT0 = 0;
  events: LogEvent[] = [];
  sampleAcc = 0;
  trailAcc = 0;
  modelAcc = 0;
  anomalies: string[] = [];
  rng = mulberry32(7);
  lastBehavior = "";
  loggedFinish = false;
  ped = { x: 2, y: 2, z: 0, speed: 0, ax: 0, ay: 0, az: 9.81, gz: 0 };
  sealed = true;
  radarCache = 0;
  bodyHeading = 0;

  constructor() {
    const p = poseAt(0);
    this.ped.x = p.x;
    this.ped.y = p.y;
    this.heading = p.heading;
  }

  log(msg: string, level: "info" | "warn" = "info") {
    this.events.unshift({ t: this.streamT, msg, level });
    if (this.events.length > 80) this.events.pop();
    if (level === "warn" && !this.anomalies.includes(msg)) this.anomalies.push(msg);
  }

  anyConnected() {
    return SENSOR_IDS.some((id) => this.connected[id]);
  }

  offsetOf(id: SensorId) {
    const p = this.params;
    const base =
      id === "camera"
        ? p.camOffsetMs
        : id === "radar"
          ? p.radarOffsetMs
          : id === "imu"
            ? p.imuOffsetMs
            : p.poseOffsetMs;
    const jump = id === "camera" && this.faults.timeJump ? 2500 : 0;
    return (base + jump) / 1000;
  }

  sensorFresh(id: SensorId) {
    if (!this.connected[id]) return false;
    if (id === "radar" && this.faults.radarCut) return false;
    return this.streamT - this.stamps[id] < 0.45;
  }

  step(dtIn: number) {
    const scale = this.mode === "offline" ? this.rate : 1;
    const dt = clamp(dtIn, 0, 0.05) * scale;
    if (dt <= 0) return;
    if (!this.anyConnected() && this.mode !== "offline") return;

    this.streamT += dt;
    if (this.running && !this.finished) this.missionT += dt;
    if (this.missionT >= PATH.duration) {
      this.missionT = PATH.duration;
      if (!this.loggedFinish) {
        this.loggedFinish = true;
        this.finished = true;
        this.running = false;
        this.log("计划运动结束，行人保持静止");
      }
    }

    const truth = poseAt(this.missionT);
    const targetSpeed = this.running || this.finished ? truth.speed : 0;
    this.speedLp += (targetSpeed - this.speedLp) * Math.min(1, dt / 0.28);
    const accel = clamp((this.speedLp - this.prevLp) / Math.max(dt, 1e-3), -2.5, 2.5);
    this.prevLp = this.speedLp;
    const herr = angDiff(truth.heading, this.heading);
    const yawRate = clamp(herr / 0.4, -1.55, 1.55);
    this.heading += yawRate * dt;
    const bob = this.speedLp > 0.2 ? Math.sin(this.missionT * Math.PI * 3.4) * 0.02 : 0;
    this.ped = {
      x: truth.x,
      y: truth.y,
      z: bob,
      speed: this.speedLp,
      ax: accel + (this.rng() - 0.5) * 0.04,
      ay: this.speedLp * yawRate + (this.rng() - 0.5) * 0.03,
      az: 9.806 + (this.rng() - 0.5) * 0.02,
      gz: yawRate + (this.rng() - 0.5) * 0.01,
    };

    let behavior = "静止";
    if (Math.abs(yawRate) > 0.42 && this.speedLp > 0.15) behavior = "转向";
    else if (this.speedLp < 0.12) behavior = "静止";
    else if (accel > 0.35) behavior = "加速";
    else if (accel < -0.35) behavior = "减速";
    else behavior = "直行";
    this.behavior = behavior;
    if (behavior !== this.lastBehavior && (this.running || this.finished)) {
      this.lastBehavior = behavior;
      this.log(`行为输出 ${behavior}（${BEHAVIOR_CODE[behavior]}）`);
    }

    const bodyHeading = this.heading + (this.params.mountYawDeg * Math.PI) / 180;
    this.bodyHeading = bodyHeading;
    const silentRadar = this.faults.radarCut;
    if (this.connected.radar && !silentRadar) this.radarCache = this.speedLp;
    for (const id of SENSOR_IDS) {
      if (!this.connected[id]) continue;
      if (id === "radar" && silentRadar) continue;
      if (id === "camera") {
        this.camAcc += dt;
        const period = 1 / clamp(this.params.cameraHz, 1, 30);
        if (this.camAcc >= period) {
          this.camAcc = 0;
          this.camSeq += 1;
          this.camStamp = this.streamT;
          this.stamps.camera = this.streamT;
        }
      } else {
        this.stamps[id] = this.streamT;
      }
    }

    const fresh = {
      camera: this.sensorFresh("camera"),
      imu: this.sensorFresh("imu"),
      radar: this.sensorFresh("radar") && !this.faults.badUnit,
      pose: this.sensorFresh("pose"),
    };

    if (fresh.camera && fresh.imu && fresh.radar && fresh.pose && this.speedLp < 0.12) {
      this.initHold += dt;
    } else if (!this.initOk) {
      this.initHold = 0;
    }
    if (!this.initOk && this.initHold >= 2) {
      this.initOk = true;
      this.log("静置初始化完成");
    }

    const inFov = (p: CloudPt) => {
      const dx = p.x - truth.x;
      const dy = p.y - truth.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 1.2 || dist > 15) return false;
      const bearing = Math.atan2(dx, dy);
      return Math.abs(angDiff(bearing, this.bodyHeading)) < 0.95;
    };
    let visible = 0;
    if (fresh.camera) {
      for (const p of ENV_POINTS) if (inFov(p)) visible += 1;
    }
    this.featureN = fresh.camera && this.modules.feature ? visible : 0;

    const mark = (id: ModuleId, ok: boolean) => {
      if (ok) this.moduleAt[id] = this.streamT;
    };
    mark("feature", this.modules.feature && fresh.camera);
    mark("state", this.modules.state && fresh.imu);
    mark("behavior", this.modules.behavior && fresh.imu && this.modules.state);
    mark("model", this.modules.model && fresh.camera && fresh.imu && this.modules.state);
    mark("fusion", this.modules.fusion && fresh.imu && (fresh.radar || fresh.camera) && this.modules.state);

    if (silentRadar && this.running) {
      this.fusionBias.x += 0.32 * dt;
      this.fusionBias.y += 0.12 * dt * Math.sin(this.streamT);
    }

    const refUnlock = this.missionT > 10 && this.missionT % 18 < 1.7;
    const fusionLive = this.moduleAt.fusion > this.streamT - 0.01;
    const fusionValid = fusionLive && this.streamT > this.reconnectUntil;
    const fx = truth.x + this.fusionBias.x + (this.rng() - 0.5) * (fresh.radar ? 0.06 : 0.16);
    const fy = truth.y + this.fusionBias.y + (this.rng() - 0.5) * (fresh.radar ? 0.06 : 0.16);
    const rx = truth.x + (this.rng() - 0.5) * 0.08;
    const ry = truth.y + (this.rng() - 0.5) * 0.08;

    this.trailAcc += dt;
    if (this.trailAcc >= 0.1 && this.running) {
      this.trailAcc = 0;
      this.fusion.push({ x: fx, y: fy, z: 0, valid: fusionValid && this.running });
      this.refTrail.push({
        x: rx,
        y: ry,
        z: 0,
        valid: fresh.pose && !refUnlock && this.running,
      });
      if (this.fusion.length > 4000) this.fusion.splice(0, this.fusion.length - 4000);
      if (this.refTrail.length > 4000) this.refTrail.splice(0, this.refTrail.length - 4000);
    }

    this.modelAcc += dt;
    if (this.modelAcc >= 0.18 && this.modules.model && fresh.camera && this.running) {
      this.modelAcc = 0;
      let added = 0;
      for (const p of ENV_POINTS) {
        if (added > 6) break;
        if (!inFov(p)) continue;
        if (this.rng() > 0.35) continue;
        const x = p.x + (this.rng() - 0.5) * 0.12;
        const y = p.y + (this.rng() - 0.5) * 0.12;
        const z = p.z + (this.rng() - 0.5) * 0.08;
        const key = `${Math.round(x * 2)}_${Math.round(y * 2)}_${Math.round(z * 2)}`;
        if (this.voxel.has(key)) continue;
        this.voxel.add(key);
        this.cloud.push({ x, y, z });
        added += 1;
        if (this.cloud.length >= 1600) break;
      }
    }

    this.sampleAcc += dt;
    if (this.sampleAcc >= 0.2 && this.running) {
      this.sampleAcc = 0;
      this.samples.push({
        t: this.missionT,
        x: truth.x,
        y: truth.y,
        fx,
        fy,
        fv: fusionValid && this.running,
        rx,
        ry,
        rv: fresh.pose && !refUnlock && this.running,
        speed: this.speedLp,
        behavior,
      });
      if (this.samples.length > 4000) this.samples.splice(0, this.samples.length - 4000);
    }

    if (this.recording && !this.faults.diskFull) {
      for (let i = 0; i < this.files.length; i++) {
        const def = FILE_DEFS[i];
        const file = this.files[i];
        if (!def || !file || file.state !== "写入中") continue;
        if (def.perSec === 0) continue;
        file.bytes += Math.round(def.perSec * dt);
      }
    }
    if (this.reconnectUntil > 0 && this.streamT > this.reconnectUntil + 6) {
      this.reconnectUntil = 0;
    }
  }

  connect(id: SensorId) {
    if (this.mode === "offline") return;
    this.connected[id] = true;
    this.stamps[id] = this.streamT;
    this.log(`接入${SENSOR_META[id].name}（${SENSOR_META[id].iface}）`);
  }

  disconnect(id: SensorId) {
    if (this.mode === "offline") return;
    this.connected[id] = false;
    this.log(`断开${SENSOR_META[id].name}`, "warn");
  }

  connectAll() {
    for (const id of SENSOR_IDS) {
      if (!this.connected[id]) this.connect(id);
    }
  }

  startMotion() {
    if (this.finished) return;
    if (!this.anyConnected() && this.mode !== "offline") {
      this.log("没有传感器输入，拒绝开始运动", "warn");
      return;
    }
    this.running = true;
    this.log(this.mode === "offline" ? "离线回放继续" : "开始运动");
  }

  pauseMotion() {
    this.running = false;
    this.log("暂停运动");
  }

  startRecord() {
    if (this.faults.diskFull) {
      this.log("拒绝记录：输出位置不可写或空间不足", "warn");
      this.files = FILE_DEFS.map((f) => ({
        name: f.name,
        bytes: 0,
        state: "失败",
        checksum: fnv(f.name, 0),
      }));
      this.sealed = false;
      return;
    }
    this.recording = true;
    this.sealed = false;
    this.recordT0 = this.missionT;
    this.anomalies = [];
    this.files = FILE_DEFS.map((f) => ({
      name: f.name,
      bytes: f.perSec === 0 ? 980 : 0,
      state: "写入中",
      checksum: "",
    }));
    this.log("开始记录");
  }

  stopRecord(): StoredRun | null {
    if (this.sealed) return null;
    if (!this.recording && !this.files.some((f) => f.state === "失败" || f.state === "写入中")) return null;
    const failed = this.faults.diskFull;
    this.recording = false;
    this.files = this.files.map((f) => {
      const bytes = f.name === "config_effective.json" ? 980 : f.bytes;
      return {
        ...f,
        bytes,
        state: failed ? "失败" : "已关闭",
        checksum: failed ? "—" : fnv(f.name, bytes),
      };
    });
    const ev = evaluate(this.samples, false);
    const run: StoredRun = {
      id: `${this.taskId}-${Math.round(this.streamT * 10)}`,
      taskId: this.taskId,
      mode: this.mode,
      started: new Date().toISOString(),
      ended: new Date().toISOString(),
      duration: Math.max(0, this.missionT - this.recordT0),
      version: "V1.0",
      devices: SENSOR_IDS.filter((id) => this.connected[id])
        .map((id) => SENSOR_META[id].code)
        .join(", "),
      output: `/data/pmem/${this.taskId}/`,
      paramNote: `同步容许 ${this.params.syncTolMs} ms，安装航向 ${this.params.mountYawDeg}°`,
      anomalies: [...this.anomalies],
      endState: failed ? "保存失败" : "正常结束",
      rmse: ev ? ev.rmse : null,
      validRef: ev ? ev.n : 0,
      samplesN: this.samples.length,
      files: this.files.map((f) => ({ ...f })),
      traj: this.samples.filter((_, i) => i % 2 === 0).slice(-700),
    };
    this.log(failed ? "记录结束，文件未完整写入" : "记录已关闭，文件可读取", failed ? "warn" : "info");
    this.sealed = true;
    return run;
  }

  resetMission() {
    const keepConn = { ...this.connected };
    const params = this.params;
    const abs = this.abs;
    const provider = this.mapProvider;
    const online = this.mapOnline;
    const taskId = this.taskId;
    const mode = this.mode;
    const faults = { ...this.faults };
    const modules = { ...this.modules };
    Object.assign(this, new Engine());
    this.connected = keepConn;
    this.params = params;
    this.abs = abs;
    this.mapProvider = provider;
    this.mapOnline = online;
    this.taskId = taskId;
    this.mode = mode;
    this.faults = faults;
    this.modules = modules;
    this.log("任务已复位，输入链路保持");
  }

  loadOffline() {
    Object.assign(this, new Engine());
    this.mode = "offline";
    this.rate = 1;
    this.taskId = "PACKET-01";
    for (const id of SENSOR_IDS) this.connected[id] = true;
    this.running = true;
    this.log("已加载离线样例包，实时设备输入已隔离");
  }

  leaveOffline() {
    Object.assign(this, new Engine());
    this.log("已退出离线回放，回到实时接入");
  }

  setFault(key: FaultKey, on: boolean) {
    const was = this.faults[key];
    this.faults[key] = on;
    if (key === "radarCut" && was && !on) {
      this.reconnectUntil = this.streamT + 0.8;
      this.stamps.radar = this.streamT;
      this.log("雷达通信恢复。重连不等于轨迹已连续，间断段应分开保存", "warn");
    } else if (key === "radarCut" && on) {
      this.log("雷达连接仍在，但数据停止更新", "warn");
    } else if (key === "timeJump" && on) {
      this.log("相机时间发生跳变，不能与其他时钟直接比较", "warn");
    } else if (key === "badUnit" && on) {
      this.log("雷达速度数值异常，已标记无效，不作为零速度", "warn");
    } else if (key === "diskFull" && on) {
      this.log("输出目录空间不足", "warn");
      if (this.recording) {
        this.files = this.files.map((f) => ({ ...f, state: "失败" }));
      }
    } else if (key === "mapOffline" && on) {
      this.mapOnline = false;
      this.log("商业地图服务不可达", "warn");
    } else if (key === "mapOffline" && !on) {
      this.mapOnline = true;
      this.log("地图服务访问恢复");
    } else if (!on) {
      this.log("已清除一项注入异常");
    }
  }

  clearFaults() {
    (Object.keys(this.faults) as FaultKey[]).forEach((k) => {
      this.faults[k] = false;
    });
    this.mapOnline = true;
    this.log("已清除全部注入异常");
  }

  snap(): Snap {
    const stamps = SENSOR_IDS.filter((id) => this.sensorFresh(id)).map(
      (id) => this.stamps[id] + this.offsetOf(id),
    );
    const spread = stamps.length >= 2 ? (Math.max(...stamps) - Math.min(...stamps)) * 1000 : 0;
    const syncOk = stamps.length >= 2 && spread <= this.params.syncTolMs && !this.faults.timeJump;

    const radarSilent = this.faults.radarCut && this.connected.radar;
    const sensors: SensorSnap[] = SENSOR_IDS.map((id) => {
      const connected = this.connected[id];
      const fresh = this.sensorFresh(id);
      const age = connected ? Math.max(0, this.streamT - this.stamps[id]) : Infinity;
      let quality = "未接入";
      if (connected && id === "radar" && radarSilent) quality = "中断";
      else if (connected && id === "radar" && this.faults.badUnit) quality = "异常";
      else if (connected && id === "pose" && this.missionT > 10 && this.missionT % 18 < 1.7 && this.running)
        quality = "失锁";
      else if (connected && fresh) quality = "有效";
      else if (connected) quality = "无新数据";
      const timeOk = connected && fresh && !(id === "camera" && this.faults.timeJump);
      const parsed = connected && fresh && !(id === "radar" && this.faults.badUnit);
      const rows = this.sensorRows(id, quality);
      const summary =
        id === "camera"
          ? `帧 ${this.camSeq} · 特征 ${this.featureN}`
          : id === "radar"
            ? quality === "异常"
              ? "速度单位与协议不一致"
              : "体坐标系速度"
            : id === "imu"
              ? "比力含重力"
              : quality === "失锁"
                ? "基准失锁，评估时排除"
                : "位置与航向";
      return {
        id,
        connected,
        fresh,
        age: Number.isFinite(age) ? age : -1,
        quality,
        stamp: connected ? this.stamps[id] + this.offsetOf(id) : 0,
        summary,
        parsed,
        timeOk,
        rows,
      };
    });

    const modules: ModuleSnap[] = MODULE_IDS.map((id) => {
      const enabled = this.modules[id];
      const age = this.streamT - this.moduleAt[id];
      const live = enabled && age >= 0 && age < 0.45;
      const blocked = !enabled ? "模块未启用" : live ? null : this.blockReason(id);
      return {
        id,
        enabled,
        live,
        age: this.moduleAt[id] < 0 ? -1 : age,
        blocked,
        summary: this.moduleSummary(id, live),
        rows: this.moduleRows(id, live),
      };
    });

    const connN = SENSOR_IDS.filter((id) => this.connected[id]).length;
    const modN = modules.filter((m) => m.live).length;
    const tops = 1.15 + connN * 0.38 + modN * 0.7 + (this.recording ? 0.25 : 0);
    const memGb = 1.35 + connN * 0.24 + modN * 0.36 + (this.recording ? 0.45 : 0) + this.cloud.length / 4000;

    let anomaly: string | null = null;
    if (this.faults.diskFull) anomaly = "保存失败或结果缺项";
    else if (this.faults.timeJump) anomaly = "多源数据无法关联";
    else if (this.faults.badUnit) anomaly = "数据有值但明显异常";
    else if (this.faults.radarCut) anomaly = "设备连接但无数据";
    else if (!this.mapOnline) anomaly = "地图空白或轨迹偏移";
    else if (this.streamT < this.reconnectUntil + 6 && this.reconnectUntil > 0) anomaly = "重连后结果不连续";

    return {
      streamT: this.streamT,
      missionT: this.missionT,
      duration: PATH.duration,
      running: this.running,
      finished: this.finished,
      recording: this.recording,
      mode: this.mode,
      rate: this.rate,
      taskId: this.taskId,
      behavior: this.anyConnected() || this.mode === "offline" ? this.behavior : "—",
      speed: this.speedLp,
      headingDeg: (this.heading * 180) / Math.PI,
      pos: { x: this.ped.x, y: this.ped.y, z: this.ped.z },
      initOk: this.initOk,
      initHold: this.initHold,
      syncSpreadMs: spread,
      syncOk,
      sensors,
      modules,
      tops,
      memGb,
      cloudCount: this.cloud.length,
      trajCount: this.fusion.filter((p) => p.valid).length,
      sampleCount: this.samples.length,
      files: this.files.map((f) => ({
        ...f,
        checksum: f.state === "写入中" ? "写入中" : f.checksum,
      })),
      recordSpan: this.files.length ? [this.recordT0, this.missionT] : null,
      anomaly,
      lastEvent: this.events[0]?.msg ?? "尚无运行记录",
      abs: this.abs,
      mapProvider: this.mapProvider,
      mapOnline: this.mapOnline,
      reconnectGap: this.reconnectUntil > 0 && this.streamT < this.reconnectUntil + 6,
      featureN: this.featureN,
      pulseOk: !this.faults.timeJump,
    };
  }

  private sensorRows(id: SensorId, quality: string) {
    const p = this.ped;
    if (!this.connected[id]) return [{ label: "状态", value: "未接入" }];
    if (id === "camera") {
      return [
        { label: "分辨率", value: "1920×1080" },
        { label: "编码", value: "YUV422" },
        { label: "频率", value: `${this.params.cameraHz.toFixed(0)} Hz` },
        { label: "质量", value: quality },
      ];
    }
    if (id === "radar") {
      const mount = (this.params.mountYawDeg * Math.PI) / 180;
      const scale = this.faults.badUnit ? 100 : 1;
      const speed = this.faults.radarCut ? this.radarCache : p.speed;
      return [
        { label: "前向", value: `${(speed * Math.cos(mount) * scale).toFixed(2)} m/s` },
        { label: "右向", value: `${(speed * Math.sin(mount) * scale).toFixed(2)} m/s` },
        { label: "天向", value: `${(0).toFixed(2)} m/s` },
        { label: "质量", value: quality },
      ];
    }
    if (id === "imu") {
      return [
        { label: "ax", value: `${p.ax.toFixed(2)} m/s²` },
        { label: "ay", value: `${p.ay.toFixed(2)} m/s²` },
        { label: "az", value: `${p.az.toFixed(2)} m/s²` },
        { label: "gz", value: `${p.gz.toFixed(2)} rad/s` },
      ];
    }
    return [
      { label: "东", value: `${p.x.toFixed(2)} m` },
      { label: "北", value: `${p.y.toFixed(2)} m` },
      { label: "航向", value: `${((this.heading * 180) / Math.PI).toFixed(1)}°` },
      { label: "质量", value: quality },
    ];
  }

  private blockReason(id: ModuleId) {
    if (id === "feature" && !this.sensorFresh("camera")) return "缺少有效图像";
    if (id === "state" && !this.sensorFresh("imu")) return "缺少有效惯性";
    if (id === "behavior" && (!this.modules.state || !this.sensorFresh("imu"))) return "状态估计未就绪";
    if (id === "model" && (!this.sensorFresh("camera") || !this.modules.state)) return "建模输入不足";
    if (id === "fusion") return "融合输入或初始化不足";
    return "等待输入";
  }

  private moduleSummary(id: ModuleId, live: boolean) {
    if (!live) return "无更新";
    if (id === "feature") return `视场内结构特征 ${this.featureN}`;
    if (id === "state") return `速度 ${this.speedLp.toFixed(2)} m/s`;
    if (id === "behavior") return `${this.behavior} · ${BEHAVIOR_CODE[this.behavior] ?? ""}`;
    if (id === "model") return `重建点 ${this.cloud.length}`;
    return this.faults.badUnit ? "雷达已剔除，惯性推算" : "轨迹更新";
  }

  private moduleRows(id: ModuleId, live: boolean) {
    if (!live) return [{ label: "输出", value: "—" }];
    if (id === "feature") {
      return [
        { label: "特征数", value: String(this.featureN) },
        { label: "形式", value: "角点 / 结构点" },
      ];
    }
    if (id === "state") {
      return [
        { label: "速度", value: `${this.speedLp.toFixed(2)} m/s` },
        { label: "航向", value: `${((this.heading * 180) / Math.PI).toFixed(1)}°` },
      ];
    }
    if (id === "behavior") {
      return [
        { label: "类别", value: this.behavior },
        { label: "编码", value: BEHAVIOR_CODE[this.behavior] ?? "—" },
      ];
    }
    if (id === "model") {
      return [
        { label: "点数", value: String(this.cloud.length) },
        { label: "坐标", value: "局部 ENU" },
      ];
    }
    return [
      { label: "有效", value: this.streamT > this.reconnectUntil ? "是" : "重初始化" },
      { label: "平面", value: `${this.ped.x.toFixed(2)}, ${this.ped.y.toFixed(2)} m` },
    ];
  }
}

export const engine = new Engine();

export function fmtClock(s: number) {
  const sign = s < 0 ? "-" : "";
  const a = Math.abs(s);
  const m = Math.floor(a / 60);
  const sec = a - m * 60;
  const text = sec.toFixed(1).padStart(4, "0");
  return `${sign}${String(m).padStart(2, "0")}:${text}`;
}
