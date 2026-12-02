import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Camera, i as Gauge, n as Radio, r as LocateFixed } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { a as CartesianGrid, i as Line, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as LineChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DGcj19lw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Panel({ kicker, title, action, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("rounded-lg border border-line bg-surface", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [kicker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs text-muted",
					children: kicker
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold text-fg",
					children: title
				})]
			}), action]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-4",
			children
		})]
	});
}
var intents = {
	primary: "bg-primary text-bg hover:bg-primary/90",
	accent: "bg-accent text-bg hover:bg-accent/90",
	line: "border border-line bg-surface-2 text-fg hover:border-primary/60",
	ghost: "bg-transparent text-fg hover:bg-surface-2",
	quiet: "bg-transparent text-muted hover:text-fg"
};
function Button({ intent = "line", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-40", intents[intent], className),
		...props
	});
}
function Status({ tone, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex min-h-6 items-center rounded-sm px-2 font-mono text-xs", tone === "ok" ? "bg-primary/15 text-primary" : tone === "warn" ? "bg-accent/15 text-accent" : "bg-surface-2 text-muted"),
		children
	});
}
function Field({ label, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mb-1 block text-sm text-fg",
				children: label
			}),
			children,
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-xs text-muted",
				children: hint
			}) : null
		]
	});
}
var fieldClass = "h-11 w-full rounded-md border border-line bg-bg px-3 text-sm text-fg";
function Rows({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "grid grid-cols-2 gap-x-3 gap-y-2",
		children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-xs text-muted",
				children: row.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: "truncate font-mono text-sm text-fg",
				children: row.value
			})]
		}, row.label))
	});
}
var SENSOR_META = {
	camera: {
		name: "视觉相机",
		iface: "网口",
		endpoint: "192.168.10.64:5000",
		code: "CAM-01",
		topic: "/cam/image"
	},
	radar: {
		name: "激光矢量测速雷达",
		iface: "RS422",
		endpoint: "/dev/ttyS1 · 921600",
		code: "LVR-02",
		topic: "/radar/vel"
	},
	imu: {
		name: "惯性设备",
		iface: "USB",
		endpoint: "/dev/ttyUSB0",
		code: "IMU-03",
		topic: "/imu/data"
	},
	pose: {
		name: "位姿基准",
		iface: "网口",
		endpoint: "192.168.10.70:5555",
		code: "REF-04",
		topic: "/ref/pose"
	}
};
var MODULE_META = {
	feature: {
		name: "运动与环境特征提取",
		needs: "视觉相机",
		thread: "th-feature"
	},
	state: {
		name: "运动状态估计",
		needs: "惯性设备",
		thread: "th-state"
	},
	behavior: {
		name: "行为识别",
		needs: "状态估计",
		thread: "th-behavior"
	},
	model: {
		name: "运动与环境建模",
		needs: "视觉与状态",
		thread: "th-model"
	},
	fusion: {
		name: "融合定位",
		needs: "惯性，以及雷达或视觉",
		thread: "th-fusion"
	}
};
var SENSOR_IDS = [
	"camera",
	"radar",
	"imu",
	"pose"
];
var MODULE_IDS = [
	"feature",
	"state",
	"behavior",
	"model",
	"fusion"
];
var BEHAVIOR_CODE = {
	静止: "STILL",
	直行: "WALK",
	转向: "TURN",
	加速: "ACC",
	减速: "DEC"
};
function defaultParams() {
	return {
		camOffsetMs: 0,
		radarOffsetMs: 8,
		imuOffsetMs: -4,
		poseOffsetMs: 2,
		syncTolMs: 40,
		mountYawDeg: 0,
		cameraHz: 20
	};
}
function validateParams(p) {
	if (!Number.isFinite(p.cameraHz) || p.cameraHz < 1 || p.cameraHz > 30) return "相机频率应在 1–30 Hz。合同未规定统一采样率，此范围来自交付配置。";
	if (!Number.isFinite(p.syncTolMs) || p.syncTolMs < 5 || p.syncTolMs > 200) return "关联容许差应在 5–200 ms。这不是合同合格阈值。";
	if ([
		p.camOffsetMs,
		p.radarOffsetMs,
		p.imuOffsetMs,
		p.poseOffsetMs
	].some((n) => !Number.isFinite(n) || n < -500 || n > 500)) return "时间补偿应在 ±500 ms 内。";
	if (!Number.isFinite(p.mountYawDeg) || p.mountYawDeg < -180 || p.mountYawDeg > 180) return "安装航向角应在 ±180°。";
	return null;
}
function presetAbs() {
	return {
		lat: 39.9865,
		lon: 116.3278,
		alt: 48,
		headingDeg: 0
	};
}
function localToTrue(x, y, headingDeg) {
	const h = headingDeg * Math.PI / 180;
	const c = Math.cos(h);
	const s = Math.sin(h);
	return {
		e: x * c + y * s,
		n: -x * s + y * c
	};
}
function trueToGeo(e, n, lat0, lon0) {
	return {
		lat: lat0 + n / 110540,
		lon: lon0 + e / (111320 * Math.cos(lat0 * Math.PI / 180))
	};
}
var WAYPOINTS = [
	{
		x: 2,
		y: 2,
		speed: 1.22,
		dwell: 3.5
	},
	{
		x: 2,
		y: 24,
		speed: 1.02,
		dwell: .25
	},
	{
		x: 12,
		y: 28,
		speed: 1.18,
		dwell: 0
	},
	{
		x: 26,
		y: 26,
		speed: .88,
		dwell: .45
	},
	{
		x: 30,
		y: 14,
		speed: 1.26,
		dwell: 0
	},
	{
		x: 28,
		y: 3,
		speed: .7,
		dwell: .9
	},
	{
		x: 14,
		y: 1,
		speed: 1.08,
		dwell: 0
	},
	{
		x: 2,
		y: 2,
		speed: 0,
		dwell: 2.4
	}
];
function compilePath(wps) {
	const segs = [];
	let t = 0;
	let heading = 0;
	for (let i = 0; i < wps.length; i++) {
		const w = wps[i];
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
				heading
			});
			t += w.dwell;
		}
		const n = wps[i + 1];
		if (!n) break;
		const dx = n.x - w.x;
		const dy = n.y - w.y;
		const dist = Math.hypot(dx, dy);
		const speed = Math.max(.25, w.speed || 1);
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
			heading
		});
		t += dur;
	}
	return {
		segs,
		duration: t
	};
}
var PATH = compilePath(WAYPOINTS);
function poseAt(t) {
	const clamped = Math.max(0, Math.min(t, PATH.duration));
	let seg = PATH.segs[PATH.segs.length - 1];
	for (const s of PATH.segs) if (clamped <= s.t1 + 1e-9) {
		seg = s;
		break;
	}
	const u = seg.t1 === seg.t0 ? 1 : (clamped - seg.t0) / (seg.t1 - seg.t0);
	return {
		x: seg.x0 + (seg.x1 - seg.x0) * u,
		y: seg.y0 + (seg.y1 - seg.y0) * u,
		heading: seg.heading,
		speed: seg.kind === "dwell" ? 0 : seg.speed
	};
}
var BUILDINGS = [
	{
		name: "实验楼",
		min: [-8, 6],
		max: [-1.5, 20],
		h: 11
	},
	{
		name: "门厅",
		min: [8, 32],
		max: [22, 38],
		h: 6
	},
	{
		name: "配楼",
		min: [34, 2],
		max: [42, 24],
		h: 14
	}
];
var TREES = [
	{
		x: 12,
		y: 14,
		r: 1.5
	},
	{
		x: 18,
		y: 16,
		r: 1.3
	},
	{
		x: 15,
		y: 22,
		r: 1.7
	},
	{
		x: 22,
		y: 10,
		r: 1.2
	},
	{
		x: 8,
		y: 8,
		r: 1.1
	}
];
function buildEnv() {
	const pts = [];
	for (const b of BUILDINGS) {
		const [x0, y0] = b.min;
		const [x1, y1] = b.max;
		for (let z = .4; z <= b.h; z += 1.1) {
			for (let x = x0; x <= x1; x += 1.3) pts.push({
				x,
				y: y0,
				z
			}, {
				x,
				y: y1,
				z
			});
			for (let y = y0; y <= y1; y += 1.3) pts.push({
				x: x0,
				y,
				z
			}, {
				x: x1,
				y,
				z
			});
		}
	}
	for (const tree of TREES) for (let k = 0; k < 18; k++) {
		const a = k / 18 * Math.PI * 2;
		pts.push({
			x: tree.x + Math.cos(a) * tree.r,
			y: tree.y + Math.sin(a) * tree.r,
			z: 1.4 + k % 4 * .45
		});
	}
	return pts;
}
var ENV_POINTS = buildEnv();
function angDiff(a, b) {
	let d = a - b;
	while (d > Math.PI) d -= Math.PI * 2;
	while (d < -Math.PI) d += Math.PI * 2;
	return d;
}
function clamp(n, a, b) {
	return Math.max(a, Math.min(b, n));
}
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a |= 0;
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function fnv(name, bytes) {
	let h = 2166136261;
	const s = `${name}:${bytes}`;
	for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
	return (h >>> 0).toString(16).padStart(8, "0");
}
var FILE_DEFS = [
	{
		name: "features.jsonl",
		perSec: 4200
	},
	{
		name: "state_behavior.jsonl",
		perSec: 1800
	},
	{
		name: "model.bin",
		perSec: 8600
	},
	{
		name: "fusion_traj.csv",
		perSec: 2400
	},
	{
		name: "pose_ref.csv",
		perSec: 1600
	},
	{
		name: "run_log.txt",
		perSec: 360
	},
	{
		name: "config_effective.json",
		perSec: 0
	}
];
var cameraView = {
	yaw: -.62,
	pitch: .98,
	zoom: 460,
	follow: true
};
var mapView = {
	x: 16,
	y: 14,
	k: 1
};
function resetCamera() {
	cameraView.yaw = -.62;
	cameraView.pitch = .98;
	cameraView.zoom = 460;
	cameraView.follow = true;
}
function topCamera() {
	cameraView.yaw = .15;
	cameraView.pitch = 1.38;
	cameraView.zoom = 560;
	cameraView.follow = false;
}
function nudgeZoom(factor) {
	cameraView.zoom = clamp(cameraView.zoom * factor, 180, 1400);
}
function resetMapView() {
	mapView.x = 16;
	mapView.y = 14;
	mapView.k = 1;
}
function evaluate(samples, align) {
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
	const series = [];
	const step = Math.max(1, Math.floor(pairs.length / 180));
	pairs.forEach((s, i) => {
		const e = Math.hypot(s.fx - s.rx - mx, s.fy - s.ry - my);
		se += e * e;
		if (e > max) max = e;
		if (i % step === 0) series.push({
			t: Number(s.t.toFixed(1)),
			err: Number(e.toFixed(3))
		});
	});
	return {
		rmse: Math.sqrt(se / pairs.length),
		max,
		n: pairs.length,
		dropped: samples.length - pairs.length,
		series,
		meanShift: Math.hypot(mx, my)
	};
}
var engine = new class Engine {
	streamT = 0;
	missionT = 0;
	running = false;
	finished = false;
	recording = false;
	mode = "live";
	rate = 1;
	taskId = "PEM-DEMO-07";
	connected = {
		camera: false,
		radar: false,
		imu: false,
		pose: false
	};
	modules = {
		feature: true,
		state: true,
		behavior: true,
		model: true,
		fusion: true
	};
	params = defaultParams();
	faults = {
		radarCut: false,
		timeJump: false,
		badUnit: false,
		diskFull: false,
		mapOffline: false
	};
	abs = null;
	mapProvider = "amap";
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
	stamps = {
		camera: 0,
		radar: 0,
		imu: 0,
		pose: 0
	};
	moduleAt = {
		feature: -99,
		state: -99,
		behavior: -99,
		model: -99,
		fusion: -99
	};
	fusionBias = {
		x: 0,
		y: 0
	};
	reconnectUntil = 0;
	samples = [];
	fusion = [];
	refTrail = [];
	cloud = [];
	voxel = /* @__PURE__ */ new Set();
	files = [];
	recordT0 = 0;
	events = [];
	sampleAcc = 0;
	trailAcc = 0;
	modelAcc = 0;
	anomalies = [];
	rng = mulberry32(7);
	lastBehavior = "";
	loggedFinish = false;
	ped = {
		x: 2,
		y: 2,
		z: 0,
		speed: 0,
		ax: 0,
		ay: 0,
		az: 9.81,
		gz: 0
	};
	sealed = true;
	radarCache = 0;
	bodyHeading = 0;
	constructor() {
		const p = poseAt(0);
		this.ped.x = p.x;
		this.ped.y = p.y;
		this.heading = p.heading;
	}
	log(msg, level = "info") {
		this.events.unshift({
			t: this.streamT,
			msg,
			level
		});
		if (this.events.length > 80) this.events.pop();
		if (level === "warn" && !this.anomalies.includes(msg)) this.anomalies.push(msg);
	}
	anyConnected() {
		return SENSOR_IDS.some((id) => this.connected[id]);
	}
	offsetOf(id) {
		const p = this.params;
		return ((id === "camera" ? p.camOffsetMs : id === "radar" ? p.radarOffsetMs : id === "imu" ? p.imuOffsetMs : p.poseOffsetMs) + (id === "camera" && this.faults.timeJump ? 2500 : 0)) / 1e3;
	}
	sensorFresh(id) {
		if (!this.connected[id]) return false;
		if (id === "radar" && this.faults.radarCut) return false;
		return this.streamT - this.stamps[id] < .45;
	}
	step(dtIn) {
		const scale = this.mode === "offline" ? this.rate : 1;
		const dt = clamp(dtIn, 0, .05) * scale;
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
		this.speedLp += (targetSpeed - this.speedLp) * Math.min(1, dt / .28);
		const accel = clamp((this.speedLp - this.prevLp) / Math.max(dt, .001), -2.5, 2.5);
		this.prevLp = this.speedLp;
		const yawRate = clamp(angDiff(truth.heading, this.heading) / .4, -1.55, 1.55);
		this.heading += yawRate * dt;
		const bob = this.speedLp > .2 ? Math.sin(this.missionT * Math.PI * 3.4) * .02 : 0;
		this.ped = {
			x: truth.x,
			y: truth.y,
			z: bob,
			speed: this.speedLp,
			ax: accel + (this.rng() - .5) * .04,
			ay: this.speedLp * yawRate + (this.rng() - .5) * .03,
			az: 9.806 + (this.rng() - .5) * .02,
			gz: yawRate + (this.rng() - .5) * .01
		};
		let behavior = "静止";
		if (Math.abs(yawRate) > .42 && this.speedLp > .15) behavior = "转向";
		else if (this.speedLp < .12) behavior = "静止";
		else if (accel > .35) behavior = "加速";
		else if (accel < -.35) behavior = "减速";
		else behavior = "直行";
		this.behavior = behavior;
		if (behavior !== this.lastBehavior && (this.running || this.finished)) {
			this.lastBehavior = behavior;
			this.log(`行为输出 ${behavior}（${BEHAVIOR_CODE[behavior]}）`);
		}
		const bodyHeading = this.heading + this.params.mountYawDeg * Math.PI / 180;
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
			} else this.stamps[id] = this.streamT;
		}
		const fresh = {
			camera: this.sensorFresh("camera"),
			imu: this.sensorFresh("imu"),
			radar: this.sensorFresh("radar") && !this.faults.badUnit,
			pose: this.sensorFresh("pose")
		};
		if (fresh.camera && fresh.imu && fresh.radar && fresh.pose && this.speedLp < .12) this.initHold += dt;
		else if (!this.initOk) this.initHold = 0;
		if (!this.initOk && this.initHold >= 2) {
			this.initOk = true;
			this.log("静置初始化完成");
		}
		const inFov = (p) => {
			const dx = p.x - truth.x;
			const dy = p.y - truth.y;
			const dist = Math.hypot(dx, dy);
			if (dist < 1.2 || dist > 15) return false;
			return Math.abs(angDiff(Math.atan2(dx, dy), this.bodyHeading)) < .95;
		};
		let visible = 0;
		if (fresh.camera) {
			for (const p of ENV_POINTS) if (inFov(p)) visible += 1;
		}
		this.featureN = fresh.camera && this.modules.feature ? visible : 0;
		const mark = (id, ok) => {
			if (ok) this.moduleAt[id] = this.streamT;
		};
		mark("feature", this.modules.feature && fresh.camera);
		mark("state", this.modules.state && fresh.imu);
		mark("behavior", this.modules.behavior && fresh.imu && this.modules.state);
		mark("model", this.modules.model && fresh.camera && fresh.imu && this.modules.state);
		mark("fusion", this.modules.fusion && fresh.imu && (fresh.radar || fresh.camera) && this.modules.state);
		if (silentRadar && this.running) {
			this.fusionBias.x += .32 * dt;
			this.fusionBias.y += .12 * dt * Math.sin(this.streamT);
		}
		const refUnlock = this.missionT > 10 && this.missionT % 18 < 1.7;
		const fusionValid = this.moduleAt.fusion > this.streamT - .01 && this.streamT > this.reconnectUntil;
		const fx = truth.x + this.fusionBias.x + (this.rng() - .5) * (fresh.radar ? .06 : .16);
		const fy = truth.y + this.fusionBias.y + (this.rng() - .5) * (fresh.radar ? .06 : .16);
		const rx = truth.x + (this.rng() - .5) * .08;
		const ry = truth.y + (this.rng() - .5) * .08;
		this.trailAcc += dt;
		if (this.trailAcc >= .1 && this.running) {
			this.trailAcc = 0;
			this.fusion.push({
				x: fx,
				y: fy,
				z: 0,
				valid: fusionValid && this.running
			});
			this.refTrail.push({
				x: rx,
				y: ry,
				z: 0,
				valid: fresh.pose && !refUnlock && this.running
			});
			if (this.fusion.length > 4e3) this.fusion.splice(0, this.fusion.length - 4e3);
			if (this.refTrail.length > 4e3) this.refTrail.splice(0, this.refTrail.length - 4e3);
		}
		this.modelAcc += dt;
		if (this.modelAcc >= .18 && this.modules.model && fresh.camera && this.running) {
			this.modelAcc = 0;
			let added = 0;
			for (const p of ENV_POINTS) {
				if (added > 6) break;
				if (!inFov(p)) continue;
				if (this.rng() > .35) continue;
				const x = p.x + (this.rng() - .5) * .12;
				const y = p.y + (this.rng() - .5) * .12;
				const z = p.z + (this.rng() - .5) * .08;
				const key = `${Math.round(x * 2)}_${Math.round(y * 2)}_${Math.round(z * 2)}`;
				if (this.voxel.has(key)) continue;
				this.voxel.add(key);
				this.cloud.push({
					x,
					y,
					z
				});
				added += 1;
				if (this.cloud.length >= 1600) break;
			}
		}
		this.sampleAcc += dt;
		if (this.sampleAcc >= .2 && this.running) {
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
				behavior
			});
			if (this.samples.length > 4e3) this.samples.splice(0, this.samples.length - 4e3);
		}
		if (this.recording && !this.faults.diskFull) for (let i = 0; i < this.files.length; i++) {
			const def = FILE_DEFS[i];
			const file = this.files[i];
			if (!def || !file || file.state !== "写入中") continue;
			if (def.perSec === 0) continue;
			file.bytes += Math.round(def.perSec * dt);
		}
		if (this.reconnectUntil > 0 && this.streamT > this.reconnectUntil + 6) this.reconnectUntil = 0;
	}
	connect(id) {
		if (this.mode === "offline") return;
		this.connected[id] = true;
		this.stamps[id] = this.streamT;
		this.log(`接入${SENSOR_META[id].name}（${SENSOR_META[id].iface}）`);
	}
	disconnect(id) {
		if (this.mode === "offline") return;
		this.connected[id] = false;
		this.log(`断开${SENSOR_META[id].name}`, "warn");
	}
	connectAll() {
		for (const id of SENSOR_IDS) if (!this.connected[id]) this.connect(id);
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
				checksum: fnv(f.name, 0)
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
			checksum: ""
		}));
		this.log("开始记录");
	}
	stopRecord() {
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
				checksum: failed ? "—" : fnv(f.name, bytes)
			};
		});
		const ev = evaluate(this.samples, false);
		const run = {
			id: `${this.taskId}-${Math.round(this.streamT * 10)}`,
			taskId: this.taskId,
			mode: this.mode,
			started: (/* @__PURE__ */ new Date()).toISOString(),
			ended: (/* @__PURE__ */ new Date()).toISOString(),
			duration: Math.max(0, this.missionT - this.recordT0),
			version: "示意 V1.0",
			devices: SENSOR_IDS.filter((id) => this.connected[id]).map((id) => SENSOR_META[id].code).join(", "),
			output: `/data/pmem/${this.taskId}/`,
			paramNote: `同步容许 ${this.params.syncTolMs} ms，安装航向 ${this.params.mountYawDeg}°`,
			anomalies: [...this.anomalies],
			endState: failed ? "保存失败" : "正常结束",
			rmse: ev ? ev.rmse : null,
			validRef: ev ? ev.n : 0,
			samplesN: this.samples.length,
			files: this.files.map((f) => ({ ...f })),
			traj: this.samples.filter((_, i) => i % 2 === 0).slice(-700)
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
		this.taskId = "PEM-SAMPLE-01";
		for (const id of SENSOR_IDS) this.connected[id] = true;
		this.running = true;
		this.log("已加载离线样例包，实时设备输入已隔离");
	}
	leaveOffline() {
		Object.assign(this, new Engine());
		this.log("已退出离线回放，回到实时接入");
	}
	setFault(key, on) {
		const was = this.faults[key];
		this.faults[key] = on;
		if (key === "radarCut" && was && !on) {
			this.reconnectUntil = this.streamT + .8;
			this.stamps.radar = this.streamT;
			this.log("雷达通信恢复。重连不等于轨迹已连续，间断段应分开保存", "warn");
		} else if (key === "radarCut" && on) this.log("雷达连接仍在，但数据停止更新", "warn");
		else if (key === "timeJump" && on) this.log("相机时间发生跳变，不能与其他时钟直接比较", "warn");
		else if (key === "badUnit" && on) this.log("雷达速度数值异常，已标记无效，不作为零速度", "warn");
		else if (key === "diskFull" && on) {
			this.log("输出目录空间不足", "warn");
			if (this.recording) this.files = this.files.map((f) => ({
				...f,
				state: "失败"
			}));
		} else if (key === "mapOffline" && on) {
			this.mapOnline = false;
			this.log("商业地图服务不可达", "warn");
		} else if (key === "mapOffline" && !on) {
			this.mapOnline = true;
			this.log("地图服务访问恢复");
		} else if (!on) this.log("已清除一项注入异常");
	}
	clearFaults() {
		Object.keys(this.faults).forEach((k) => {
			this.faults[k] = false;
		});
		this.mapOnline = true;
		this.log("已清除全部注入异常");
	}
	snap() {
		const stamps = SENSOR_IDS.filter((id) => this.sensorFresh(id)).map((id) => this.stamps[id] + this.offsetOf(id));
		const spread = stamps.length >= 2 ? (Math.max(...stamps) - Math.min(...stamps)) * 1e3 : 0;
		const syncOk = stamps.length >= 2 && spread <= this.params.syncTolMs && !this.faults.timeJump;
		const radarSilent = this.faults.radarCut && this.connected.radar;
		const sensors = SENSOR_IDS.map((id) => {
			const connected = this.connected[id];
			const fresh = this.sensorFresh(id);
			const age = connected ? Math.max(0, this.streamT - this.stamps[id]) : Infinity;
			let quality = "未接入";
			if (connected && id === "radar" && radarSilent) quality = "中断";
			else if (connected && id === "radar" && this.faults.badUnit) quality = "异常";
			else if (connected && id === "pose" && this.missionT > 10 && this.missionT % 18 < 1.7 && this.running) quality = "失锁";
			else if (connected && fresh) quality = "有效";
			else if (connected) quality = "无新数据";
			const timeOk = connected && fresh && !(id === "camera" && this.faults.timeJump);
			const parsed = connected && fresh && !(id === "radar" && this.faults.badUnit);
			const rows = this.sensorRows(id, quality);
			const summary = id === "camera" ? `帧 ${this.camSeq} · 特征 ${this.featureN}` : id === "radar" ? quality === "异常" ? "速度单位与协议不一致" : "体坐标系速度" : id === "imu" ? "比力含重力" : quality === "失锁" ? "基准失锁，评估时排除" : "位置与航向";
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
				rows
			};
		});
		const modules = MODULE_IDS.map((id) => {
			const enabled = this.modules[id];
			const age = this.streamT - this.moduleAt[id];
			const live = enabled && age >= 0 && age < .45;
			const blocked = !enabled ? "模块未启用" : live ? null : this.blockReason(id);
			return {
				id,
				enabled,
				live,
				age: this.moduleAt[id] < 0 ? -1 : age,
				blocked,
				summary: this.moduleSummary(id, live),
				rows: this.moduleRows(id, live)
			};
		});
		const connN = SENSOR_IDS.filter((id) => this.connected[id]).length;
		const modN = modules.filter((m) => m.live).length;
		const tops = 1.15 + connN * .38 + modN * .7 + (this.recording ? .25 : 0);
		const memGb = 1.35 + connN * .24 + modN * .36 + (this.recording ? .45 : 0) + this.cloud.length / 4e3;
		let anomaly = null;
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
			headingDeg: this.heading * 180 / Math.PI,
			pos: {
				x: this.ped.x,
				y: this.ped.y,
				z: this.ped.z
			},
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
				checksum: f.state === "写入中" ? "写入中" : f.checksum
			})),
			recordSpan: this.files.length ? [this.recordT0, this.missionT] : null,
			anomaly,
			lastEvent: this.events[0]?.msg ?? "尚无运行记录",
			abs: this.abs,
			mapProvider: this.mapProvider,
			mapOnline: this.mapOnline,
			reconnectGap: this.reconnectUntil > 0 && this.streamT < this.reconnectUntil + 6,
			featureN: this.featureN,
			pulseOk: !this.faults.timeJump
		};
	}
	sensorRows(id, quality) {
		const p = this.ped;
		if (!this.connected[id]) return [{
			label: "状态",
			value: "未接入"
		}];
		if (id === "camera") return [
			{
				label: "分辨率",
				value: "1920×1080"
			},
			{
				label: "编码",
				value: "YUV422 示意"
			},
			{
				label: "频率",
				value: `${this.params.cameraHz.toFixed(0)} Hz`
			},
			{
				label: "质量",
				value: quality
			}
		];
		if (id === "radar") {
			const mount = this.params.mountYawDeg * Math.PI / 180;
			const scale = this.faults.badUnit ? 100 : 1;
			const speed = this.faults.radarCut ? this.radarCache : p.speed;
			return [
				{
					label: "前向",
					value: `${(speed * Math.cos(mount) * scale).toFixed(2)} m/s`
				},
				{
					label: "右向",
					value: `${(speed * Math.sin(mount) * scale).toFixed(2)} m/s`
				},
				{
					label: "天向",
					value: `${0 .toFixed(2)} m/s`
				},
				{
					label: "质量",
					value: quality
				}
			];
		}
		if (id === "imu") return [
			{
				label: "ax",
				value: `${p.ax.toFixed(2)} m/s²`
			},
			{
				label: "ay",
				value: `${p.ay.toFixed(2)} m/s²`
			},
			{
				label: "az",
				value: `${p.az.toFixed(2)} m/s²`
			},
			{
				label: "gz",
				value: `${p.gz.toFixed(2)} rad/s`
			}
		];
		return [
			{
				label: "东",
				value: `${p.x.toFixed(2)} m`
			},
			{
				label: "北",
				value: `${p.y.toFixed(2)} m`
			},
			{
				label: "航向",
				value: `${(this.heading * 180 / Math.PI).toFixed(1)}°`
			},
			{
				label: "质量",
				value: quality
			}
		];
	}
	blockReason(id) {
		if (id === "feature" && !this.sensorFresh("camera")) return "缺少有效图像";
		if (id === "state" && !this.sensorFresh("imu")) return "缺少有效惯性";
		if (id === "behavior" && (!this.modules.state || !this.sensorFresh("imu"))) return "状态估计未就绪";
		if (id === "model" && (!this.sensorFresh("camera") || !this.modules.state)) return "建模输入不足";
		if (id === "fusion") return "融合输入或初始化不足";
		return "等待输入";
	}
	moduleSummary(id, live) {
		if (!live) return "无更新";
		if (id === "feature") return `视场内结构特征 ${this.featureN}`;
		if (id === "state") return `速度 ${this.speedLp.toFixed(2)} m/s`;
		if (id === "behavior") return `${this.behavior} · ${BEHAVIOR_CODE[this.behavior] ?? ""}`;
		if (id === "model") return `重建点 ${this.cloud.length}`;
		return this.faults.badUnit ? "雷达已剔除，惯性推算" : "轨迹更新";
	}
	moduleRows(id, live) {
		if (!live) return [{
			label: "输出",
			value: "—"
		}];
		if (id === "feature") return [{
			label: "特征数",
			value: String(this.featureN)
		}, {
			label: "形式",
			value: "角点 / 结构点"
		}];
		if (id === "state") return [{
			label: "速度",
			value: `${this.speedLp.toFixed(2)} m/s`
		}, {
			label: "航向",
			value: `${(this.heading * 180 / Math.PI).toFixed(1)}°`
		}];
		if (id === "behavior") return [{
			label: "类别",
			value: this.behavior
		}, {
			label: "编码",
			value: BEHAVIOR_CODE[this.behavior] ?? "—"
		}];
		if (id === "model") return [{
			label: "点数",
			value: String(this.cloud.length)
		}, {
			label: "坐标",
			value: "局部 ENU"
		}];
		return [{
			label: "有效",
			value: this.streamT > this.reconnectUntil ? "是" : "重初始化"
		}, {
			label: "平面",
			value: `${this.ped.x.toFixed(2)}, ${this.ped.y.toFixed(2)} m`
		}];
	}
}();
function fmtClock(s) {
	const sign = s < 0 ? "-" : "";
	const a = Math.abs(s);
	const m = Math.floor(a / 60);
	const text = (a - m * 60).toFixed(1).padStart(4, "0");
	return `${sign}${String(m).padStart(2, "0")}:${text}`;
}
function remember(run, runs) {
	if (!run) return runs;
	return [run, ...runs].slice(0, 8);
}
var useConsole = create((set, get) => ({
	view: "overview",
	tick: 0,
	runs: [],
	hydrated: false,
	draft: defaultParams(),
	applied: defaultParams(),
	paramMsg: null,
	align: false,
	selectedRunId: null,
	setView: (view) => set((s) => ({
		view,
		tick: s.tick + 1
	})),
	refresh: () => set((s) => ({ tick: s.tick + 1 })),
	connect: (id) => {
		engine.connect(id);
		set((s) => ({ tick: s.tick + 1 }));
	},
	disconnect: (id) => {
		engine.disconnect(id);
		set((s) => ({ tick: s.tick + 1 }));
	},
	connectAll: () => {
		engine.connectAll();
		set((s) => ({ tick: s.tick + 1 }));
	},
	toggleModule: (id) => {
		engine.modules[id] = !engine.modules[id];
		engine.log(`${engine.modules[id] ? "启用" : "停用"}模块`);
		set((s) => ({ tick: s.tick + 1 }));
	},
	startMotion: () => {
		engine.startMotion();
		set((s) => ({ tick: s.tick + 1 }));
	},
	pauseMotion: () => {
		engine.pauseMotion();
		set((s) => ({ tick: s.tick + 1 }));
	},
	startRecord: () => {
		engine.startRecord();
		if (!engine.recording) {
			const run = engine.stopRecord();
			set((s) => ({
				runs: remember(run, get().runs),
				selectedRunId: run?.id ?? get().selectedRunId,
				tick: s.tick + 1
			}));
			return;
		}
		set((s) => ({ tick: s.tick + 1 }));
	},
	stopRecord: () => {
		const run = engine.stopRecord();
		set((s) => ({
			runs: remember(run, get().runs),
			selectedRunId: run?.id ?? get().selectedRunId,
			tick: s.tick + 1
		}));
	},
	resetMission: () => {
		engine.resetMission();
		set((s) => ({ tick: s.tick + 1 }));
	},
	loadOffline: () => {
		engine.loadOffline();
		set((s) => ({
			view: "run",
			tick: s.tick + 1
		}));
	},
	leaveOffline: () => {
		engine.leaveOffline();
		set((s) => ({ tick: s.tick + 1 }));
	},
	setRate: (rate) => {
		engine.rate = rate;
		if (rate > 1) engine.log(`离线加速 ${rate}×。该表现不能当作实时采集性能`);
		set((s) => ({ tick: s.tick + 1 }));
	},
	setFault: (key, on) => {
		engine.setFault(key, on);
		set((s) => ({ tick: s.tick + 1 }));
	},
	clearFaults: () => {
		engine.clearFaults();
		set((s) => ({ tick: s.tick + 1 }));
	},
	setMapProvider: (p) => {
		engine.mapProvider = p;
		engine.log(`地图服务切换为示意底图`);
		set((s) => ({ tick: s.tick + 1 }));
	},
	commitAbs: (abs) => {
		if (abs.lat < -90 || abs.lat > 90 || abs.lon < -180 || abs.lon > 180) return "经纬度超出范围。纬度在前，经度在后。";
		if (abs.alt < -500 || abs.alt > 9e3) return "高程超出可接受范围。";
		if (abs.headingDeg < 0 || abs.headingDeg > 360) return "初始航向应在 0–360°。";
		engine.abs = { ...abs };
		engine.log(`绝对位置已初始化 ${abs.lat.toFixed(5)}, ${abs.lon.toFixed(5)}，航向 ${abs.headingDeg.toFixed(1)}°`);
		set((s) => ({ tick: s.tick + 1 }));
		return null;
	},
	clearAbs: () => {
		engine.abs = null;
		engine.log("已清除绝对位置初始化，轨迹回到局部解释");
		set((s) => ({ tick: s.tick + 1 }));
	},
	setDraft: (patch) => set((s) => ({
		draft: {
			...get().draft,
			...patch
		},
		paramMsg: null,
		tick: s.tick + 1
	})),
	applyParams: () => {
		const draft = get().draft;
		const err = validateParams(draft);
		if (err) {
			set((s) => ({
				paramMsg: err,
				tick: s.tick + 1
			}));
			return;
		}
		engine.params = { ...draft };
		engine.log("参数已应用，并回读到生效值");
		set((s) => ({
			applied: { ...draft },
			paramMsg: "已回读生效值。输入框变化本身不代表设备已采用。",
			tick: s.tick + 1
		}));
	},
	revertParams: () => {
		const applied = get().applied;
		engine.params = { ...applied };
		set((s) => ({
			draft: { ...applied },
			paramMsg: "已恢复到当前生效配置。",
			tick: s.tick + 1
		}));
		engine.log("恢复原配置");
	},
	setAlign: (on) => set((s) => ({
		align: on,
		tick: s.tick + 1
	})),
	selectRun: (id) => set((s) => ({
		selectedRunId: id,
		tick: s.tick + 1
	})),
	removeRun: (id) => set((s) => ({
		runs: get().runs.filter((r) => r.id !== id),
		selectedRunId: get().selectedRunId === id ? null : get().selectedRunId,
		tick: s.tick + 1
	})),
	setTaskId: (id) => {
		engine.taskId = id;
		set((s) => ({ tick: s.tick + 1 }));
	}
}));
function useSnap() {
	useConsole((s) => s.tick);
	return engine.snap();
}
function AlgoView() {
	const snap = useSnap();
	const toggle = useConsole((s) => s.toggleModule);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-3 md:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold",
				children: "算法处理与结果检查"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-muted",
				children: "多线程并行不等于没有数据依赖。行为类别只有静止、直行、转向、加速、减速，不要给未知编码另作解释。主界面还能点，不代表每个模块都在更新。"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 lg:grid-cols-2",
				children: snap.modules.map((mod) => {
					const meta = MODULE_META[mod.id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-lg border border-line bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "mb-3 flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xs text-muted",
										children: meta.thread
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-semibold",
										children: meta.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted",
										children: ["依赖 ", meta.needs]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
									tone: mod.live ? "ok" : mod.enabled ? "warn" : "off",
									children: mod.live ? "更新中" : mod.enabled ? "无输出" : "未启用"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-3 text-sm text-fg",
								children: mod.blocked ?? mod.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rows, { rows: mod.rows }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 font-mono text-xs text-muted",
								children: ["输出龄期 ", mod.age < 0 ? "—" : `${mod.age.toFixed(2)} s`]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-3",
								onClick: () => toggle(mod.id),
								children: mod.enabled ? "停用该模块" : "启用该模块"
							})
						]
					}, mod.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "没有输出时的顺序",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"先看输入是否有效，再看时间、单位和坐标系，然后看初始化和参数。链路正确仍无输出时，应留下输入片段、版本、配置和日志。示意台把最近事件放在运行页，任务时间 ",
						fmtClock(snap.streamT),
						"。"
					]
				})
			})
		]
	});
}
function download(run) {
	const blob = new Blob([JSON.stringify(run, null, 2)], { type: "application/json" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = `${run.taskId}-记录.json`;
	a.click();
	URL.revokeObjectURL(url);
}
function ArchiveView() {
	const snap = useSnap();
	const runs = useConsole((s) => s.runs);
	const removeRun = useConsole((s) => s.removeRun);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-3 md:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold",
				children: "数据保存与运行资料"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-muted",
				children: "合同要求同步存储特征、状态与行为、建模和融合轨迹。目录按“日期 + 任务编号”是管理建议，不是软件固定导出格式。截图不能代替数值和日志。"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				kicker: `/data/pmem/${snap.taskId}/`,
				title: "本次输出",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
					tone: snap.recording ? "ok" : snap.files.some((f) => f.state === "失败") ? "warn" : "off",
					children: snap.recording ? "写入中" : snap.files.length ? snap.files[0]?.state ?? "空" : "未记录"
				}),
				children: [
					snap.files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "还没有打开记录。原始传感器、配置和日志建议与结果一起留存。"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-[32rem] text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "text-xs text-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 font-medium",
										children: "文件"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 font-medium",
										children: "字节"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 font-medium",
										children: "状态"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 font-medium",
										children: "校验示意"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: snap.files.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-line",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 font-mono text-xs",
										children: f.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 font-mono text-xs",
										children: f.bytes
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2",
										children: f.state
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 font-mono text-xs",
										children: f.checksum || "—"
									})
								]
							}, f.name)) })]
						})
					}),
					snap.recordSpan ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs text-muted",
						children: [
							"覆盖任务时间 ",
							fmtClock(snap.recordSpan[0]),
							" – ",
							fmtClock(snap.recordSpan[1]),
							"。显示与保存应对应同一段。"
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted",
						children: "示意目录不会写到磁盘。导出的 JSON 才会下载。校验是 FNV 示意，不是签名。"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "运行记录",
				children: runs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "结束后会留下任务编号、时间、版本、设备、输出位置、异常和结束状态。"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-3",
					children: runs.map((run) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-md border border-line bg-surface-2 p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-sm",
									children: run.taskId
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted",
									children: [
										run.mode === "offline" ? "离线" : "实时",
										" · ",
										run.endState,
										" · ",
										run.duration.toFixed(1),
										" s · ",
										run.devices || "无设备"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
									tone: run.endState === "正常结束" ? "ok" : "warn",
									children: run.endState
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-xs text-muted",
								children: [
									run.paramNote,
									run.anomalies.length ? ` · 异常 ${run.anomalies.length} 条` : " · 无异常注记",
									run.rmse != null ? ` · 未对齐水平 RMSE ${run.rmse.toFixed(2)} m` : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => download(run),
									children: "导出 JSON"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									intent: "quiet",
									onClick: () => removeRun(run.id),
									children: "移除这条"
								})]
							})
						]
					}, run.id))
				})
			})
		]
	});
}
function EvalView() {
	const snap = useSnap();
	const runs = useConsole((s) => s.runs);
	const selectedRunId = useConsole((s) => s.selectedRunId);
	const selectRun = useConsole((s) => s.selectRun);
	const align = useConsole((s) => s.align);
	const setAlign = useConsole((s) => s.setAlign);
	const loadOffline = useConsole((s) => s.loadOffline);
	const selected = runs.find((r) => r.id === selectedRunId) ?? null;
	const stats = evaluate(selected ? selected.traj : engine.samples, align);
	const source = selected ? `记录 ${selected.taskId}` : "当前缓冲区";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-3 md:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold",
				children: "离线数据与基准评估"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-muted",
				children: "位姿基准用来比较融合轨迹。评估前要能对齐时间和坐标，失锁与无效样本不能当真实参考。合同没有规定定位误差或识别准确率门槛，这里的数字只帮助检查，不作为验收结论。"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						intent: !selected ? "primary" : "line",
						onClick: () => selectRun(null),
						children: "当前缓冲区"
					}),
					runs.map((run) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						intent: selected?.id === run.id ? "primary" : "line",
						onClick: () => selectRun(run.id),
						children: run.taskId
					}, run.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: loadOffline,
						children: "加载样例包"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						intent: align ? "accent" : "line",
						onClick: () => setAlign(!align),
						children: align ? "已消除整体平移" : "不做对齐"
					})
				]
			}),
			snap.mode === "offline" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "样例包 PEM-SAMPLE-01 正在回放。重新运行前，复位或结束记录，避免覆盖上一轮输出。"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "水平位置",
					className: "lg:col-span-1",
					kicker: source,
					children: [stats ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: "RMSE"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "font-mono text-lg",
								children: [stats.rmse.toFixed(2), " m"]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: "最大"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "font-mono text-lg",
								children: [stats.max.toFixed(2), " m"]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: "有效样本"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-mono text-lg",
								children: stats.n
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted",
								children: "已排除"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-mono text-lg",
								children: stats.dropped
							})] })
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "还没有可比较的融合结果和有效基准。先运行，或加载离线包。"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs text-muted",
						children: [
							"时间最近邻，容差在采样间隔内。",
							align ? `已减去平均平移 ${stats ? stats.meanShift.toFixed(2) : "0"} m，结论里必须说明对齐方法。` : "未做刚体对齐，整体偏差仍留在误差里。",
							"轨迹比较不能单独证明三维模型的几何精度。"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "误差随时间",
					className: "lg:col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-56",
						children: stats ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: stats.series,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										stroke: "var(--color-line)",
										vertical: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "t",
										stroke: "var(--color-muted)",
										tick: {
											fill: "var(--color-muted)",
											fontSize: 11
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										stroke: "var(--color-muted)",
										tick: {
											fill: "var(--color-muted)",
											fontSize: 11
										},
										width: 40
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
										background: "var(--color-surface)",
										border: "1px solid var(--color-line)",
										color: "var(--color-fg)"
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "err",
										name: "水平误差 m",
										stroke: "var(--color-accent)",
										dot: false,
										strokeWidth: 2
									})
								]
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-full items-center justify-center text-sm text-muted",
							children: "无曲线"
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Status, {
					tone: snap.sensors.find((s) => s.id === "pose")?.quality === "有效" ? "ok" : "warn",
					children: ["基准 ", snap.sensors.find((s) => s.id === "pose")?.quality ?? "未接入"]
				}), "环境重建需要另外的参考，不在这条曲线里。"]
			})
		]
	});
}
var ROWS = [
	{
		phenomenon: "软件无法启动",
		check: "系统与 ROS 版本、依赖、算法库和启动路径。",
		action: "保留第一条错误，按交付依赖清单修复。示意台本身不模拟启动失败。"
	},
	{
		phenomenon: "设备连接但无数据",
		check: "电源、线缆、地址、权限、端口和协议。",
		action: "恢复后确认时间持续更新。",
		fault: "radarCut"
	},
	{
		phenomenon: "数据有值但明显异常",
		check: "编码、单位、轴向、量程、外参和有效标记。",
		action: "对照协议逐字段核对，不要把无效值当零。",
		fault: "badUnit"
	},
	{
		phenomenon: "多源数据无法关联",
		check: "时钟来源、单位、偏移、脉冲同步和缺失区间。",
		action: "修正后重新初始化需要的模块。",
		fault: "timeJump"
	},
	{
		phenomenon: "算法没有输出",
		check: "必需输入、接口映射、初始化和参数。",
		action: "按算法页逐项停用或断开依赖，观察对应模块。"
	},
	{
		phenomenon: "轨迹跳变或方向异常",
		check: "时间中断、坐标轴、外参、初始化和质量。",
		action: "标记间断。不要只拧显示视角掩盖问题。",
		fault: "radarCut"
	},
	{
		phenomenon: "显示卡顿或结果滞后",
		check: "输入、处理、显示时间，以及资源和写入。",
		action: "先定位积压环节，再在允许范围内调负载。"
	},
	{
		phenomenon: "地图空白或轨迹偏移",
		check: "网络、服务、覆盖区、初值和坐标转换。",
		action: "底图和轨迹分开查。初始化后再核对起点和方向。",
		fault: "mapOffline"
	},
	{
		phenomenon: "保存失败或结果缺项",
		check: "空间、权限、记录对象和关闭过程。",
		action: "恢复可写条件后重新运行，保留失败日志。",
		fault: "diskFull"
	},
	{
		phenomenon: "重连后结果不连续",
		check: "新数据时间、算法状态和重初始化要求。",
		action: "分段保存。不要用最后一次有效位置填补中断。",
		fault: "radarCut"
	}
];
function HelpView() {
	const snap = useSnap();
	const setFault = useConsole((s) => s.setFault);
	const clearFaults = useConsole((s) => s.clearFaults);
	const on = engine.faults;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-3 md:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold",
				children: "常见问题"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-muted",
				children: "按连接与输入、时间与配置、算法、显示与存储的顺序排查。处理前记下现象、时间和版本，不要连续改多项参数又不留原配置。"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						intent: "accent",
						onClick: () => setFault("radarCut", true),
						children: "注入雷达中断"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setFault("radarCut", false),
						disabled: !on.radarCut,
						children: "重连雷达"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setFault("timeJump", !on.timeJump),
						children: on.timeJump ? "取消时间跳变" : "注入时间跳变"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setFault("badUnit", !on.badUnit),
						children: on.badUnit ? "恢复速度单位" : "注入单位错误"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setFault("diskFull", !on.diskFull),
						children: on.diskFull ? "恢复磁盘" : "注满磁盘"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setFault("mapOffline", !on.mapOffline),
						children: on.mapOffline ? "恢复地图服务" : "断开地图服务"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						intent: "quiet",
						onClick: clearFaults,
						children: "清除注入"
					})
				]
			}),
			snap.anomaly ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Status, {
				tone: "warn",
				children: ["当前现象：", snap.anomaly]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
				tone: "ok",
				children: "当前没有注入异常"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto rounded-lg border border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[40rem] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-surface text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "现象"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "优先检查"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "处理与复核"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: ROWS.map((row) => {
						const hit = row.phenomenon === snap.anomaly;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: hit ? "border-t border-line bg-accent/10" : "border-t border-line",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3 align-top text-fg",
									children: row.phenomenon
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3 align-top text-muted",
									children: row.check
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3 align-top text-muted",
									children: row.action
								})
							]
						}, row.phenomenon);
					}) })]
				})
			})
		]
	});
}
function cssVar(name) {
	return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
function project(x, y, z, ox, oy, w, h) {
	const dx = x - ox;
	const dy = y - oy;
	const c = Math.cos(cameraView.yaw);
	const s = Math.sin(cameraView.yaw);
	const xr = c * dx + s * dy;
	const yr = -s * dx + c * dy;
	const scale = cameraView.zoom / 42;
	const pitch = cameraView.pitch;
	return {
		x: w / 2 + xr * scale,
		y: h / 2 - yr * scale * Math.sin(pitch) - z * scale * Math.cos(pitch),
		depth: yr + z
	};
}
function fit(c) {
	const dpr = Math.min(2, window.devicePixelRatio || 1);
	const w = Math.max(1, c.clientWidth);
	const h = Math.max(1, c.clientHeight);
	const pw = Math.floor(w * dpr);
	const ph = Math.floor(h * dpr);
	if (c.width !== pw || c.height !== ph) {
		c.width = pw;
		c.height = ph;
	}
	const ctx = c.getContext("2d");
	if (!ctx) return null;
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	return {
		ctx,
		w,
		h
	};
}
function paintWorld(c) {
	const box = fit(c);
	if (!box) return;
	const { ctx, w, h } = box;
	const bg = cssVar("--color-bg") || "#101614";
	const fg = cssVar("--color-fg") || "#e7f0ea";
	const muted = cssVar("--color-muted") || "#93a399";
	const primary = cssVar("--color-primary") || "#2fbf86";
	const accent = cssVar("--color-accent") || "#d4924a";
	const line = cssVar("--color-line") || "#314038";
	ctx.clearRect(0, 0, w, h);
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, w, h);
	const ped = engine.ped;
	const ox = cameraView.follow ? ped.x : 16;
	const oy = cameraView.follow ? ped.y : 14;
	const P = (x, y, z) => project(x, y, z, ox, oy, w, h);
	ctx.strokeStyle = line;
	ctx.lineWidth = 1;
	ctx.beginPath();
	for (let g = -8; g <= 44; g += 4) {
		const a = P(g, -8, 0);
		const b = P(g, 40, 0);
		const c1 = P(-8, g, 0);
		const d = P(44, g, 0);
		ctx.moveTo(a.x, a.y);
		ctx.lineTo(b.x, b.y);
		ctx.moveTo(c1.x, c1.y);
		ctx.lineTo(d.x, d.y);
	}
	ctx.stroke();
	for (const b of BUILDINGS) {
		const [x0, y0] = b.min;
		const [x1, y1] = b.max;
		const gnd = [
			P(x0, y0, 0),
			P(x1, y0, 0),
			P(x1, y1, 0),
			P(x0, y1, 0)
		];
		const top = [
			P(x0, y0, b.h),
			P(x1, y0, b.h),
			P(x1, y1, b.h),
			P(x0, y1, b.h)
		];
		ctx.beginPath();
		gnd.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
		ctx.closePath();
		ctx.fillStyle = "rgba(47, 191, 134, 0.08)";
		ctx.fill();
		ctx.beginPath();
		top.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
		ctx.closePath();
		ctx.fillStyle = "rgba(47, 191, 134, 0.16)";
		ctx.fill();
		ctx.strokeStyle = muted;
		ctx.stroke();
		ctx.beginPath();
		for (let i = 0; i < 4; i++) {
			ctx.moveTo(gnd[i].x, gnd[i].y);
			ctx.lineTo(top[i].x, top[i].y);
		}
		ctx.stroke();
	}
	ctx.fillStyle = accent;
	for (const tree of TREES) {
		const p = P(tree.x, tree.y, 0);
		ctx.globalAlpha = .85;
		ctx.beginPath();
		ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
		ctx.fill();
		ctx.globalAlpha = 1;
	}
	ctx.fillStyle = primary;
	for (const p of engine.cloud) {
		const s = P(p.x, p.y, p.z);
		ctx.globalAlpha = .75;
		ctx.fillRect(s.x, s.y, 2, 2);
	}
	ctx.globalAlpha = 1;
	const strokeTrail = (pts, color, dash) => {
		ctx.strokeStyle = color;
		ctx.lineWidth = 2;
		ctx.setLineDash(dash);
		ctx.beginPath();
		let drawing = false;
		for (const p of pts) {
			if (!p.valid) {
				drawing = false;
				continue;
			}
			const s = P(p.x, p.y, p.z);
			if (!drawing) {
				ctx.moveTo(s.x, s.y);
				drawing = true;
			} else ctx.lineTo(s.x, s.y);
		}
		ctx.stroke();
		ctx.setLineDash([]);
	};
	strokeTrail(engine.refTrail, accent, [5, 4]);
	strokeTrail(engine.fusion, primary, []);
	const feet = P(ped.x, ped.y, 0);
	const nose = P(ped.x + Math.sin(engine.heading) * 1.6, ped.y + Math.cos(engine.heading) * 1.6, .2);
	ctx.strokeStyle = fg;
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(feet.x, feet.y);
	ctx.lineTo(nose.x, nose.y);
	ctx.stroke();
	ctx.fillStyle = fg;
	ctx.beginPath();
	ctx.arc(feet.x, feet.y, 4.5, 0, Math.PI * 2);
	ctx.fill();
	if (ENV_POINTS.length > 0 && engine.cloud.length === 0) {
		ctx.fillStyle = muted;
		ctx.globalAlpha = .25;
		for (let i = 0; i < ENV_POINTS.length; i += 6) {
			const p = ENV_POINTS[i];
			const s = P(p.x, p.y, p.z);
			ctx.fillRect(s.x, s.y, 1.5, 1.5);
		}
		ctx.globalAlpha = 1;
	}
}
var MAP_STYLE = {
	baidu: {
		land: "#e6e0d2",
		road: "#ffffff",
		park: "#c5ddb0",
		water: "#a9d4e4",
		ink: "#3c3428",
		block: "#ddd6c6"
	},
	amap: {
		land: "#efece3",
		road: "#ffffff",
		park: "#b7d7a4",
		water: "#b7def0",
		ink: "#2c3a34",
		block: "#f7f4ea"
	},
	google: {
		land: "#e4e2de",
		road: "#ffffff",
		park: "#bfe0b8",
		water: "#a9d4f5",
		ink: "#3a3a3a",
		block: "#f2f1ee"
	}
};
function paintMap(c) {
	const box = fit(c);
	if (!box) return;
	const { ctx, w, h } = box;
	const style = MAP_STYLE[engine.mapProvider];
	ctx.clearRect(0, 0, w, h);
	ctx.fillStyle = style.land;
	ctx.fillRect(0, 0, w, h);
	if (!engine.mapOnline) {
		ctx.fillStyle = cssVar("--color-bg") || "#101614";
		ctx.fillRect(0, 0, w, h);
		ctx.fillStyle = cssVar("--color-muted") || "#93a399";
		ctx.font = "14px sans-serif";
		ctx.textAlign = "center";
		ctx.fillText("底图未加载", w / 2, h / 2 - 8);
		ctx.font = "12px sans-serif";
		ctx.fillText("请检查服务配置与网络", w / 2, h / 2 + 14);
		return;
	}
	const k = 5.4 * mapView.k;
	const P = (e, n) => ({
		x: w / 2 + (e - mapView.x) * k,
		y: h / 2 - (n - mapView.y) * k
	});
	const poly = (pts, fill) => {
		ctx.beginPath();
		pts.forEach(([e, n], i) => {
			const p = P(e, n);
			if (i) ctx.lineTo(p.x, p.y);
			else ctx.moveTo(p.x, p.y);
		});
		ctx.closePath();
		ctx.fillStyle = fill;
		ctx.fill();
	};
	poly([
		[-40, -16],
		[70, -16],
		[70, -6],
		[-40, -6]
	], style.road);
	poly([
		[-20, -30],
		[-8, -30],
		[-8, 52],
		[-20, 52]
	], style.road);
	poly([
		[-2, -2],
		[33, -2],
		[33, 34],
		[-2, 34]
	], style.block);
	poly([
		[6, 8],
		[24, 8],
		[24, 24],
		[6, 24]
	], style.park);
	for (const b of BUILDINGS) poly([
		[b.min[0], b.min[1]],
		[b.max[0], b.min[1]],
		[b.max[0], b.max[1]],
		[b.min[0], b.max[1]]
	], style.ink);
	ctx.fillStyle = style.ink;
	ctx.font = "12px sans-serif";
	ctx.textAlign = "left";
	const road = P(8, -11);
	ctx.fillText("北四环西路（示意）", road.x, road.y);
	const yard = P(4, 30);
	ctx.fillText("园区步道", yard.x, yard.y);
	if (!engine.abs) {
		ctx.fillStyle = style.ink;
		ctx.textAlign = "center";
		ctx.font = "13px sans-serif";
		ctx.fillText("未做绝对位置初始化", w / 2, 28);
		ctx.font = "12px sans-serif";
		ctx.fillText("底图不能解释局部轨迹", w / 2, 48);
		return;
	}
	const heading = engine.abs.headingDeg;
	const drawPath = (pts, color, dash) => {
		ctx.strokeStyle = color;
		ctx.lineWidth = 2.5;
		ctx.setLineDash(dash);
		ctx.beginPath();
		let drawing = false;
		for (const p of pts) {
			if (!p.valid) {
				drawing = false;
				continue;
			}
			const t = localToTrue(p.x, p.y, heading);
			const s = P(t.e, t.n);
			if (!drawing) {
				ctx.moveTo(s.x, s.y);
				drawing = true;
			} else ctx.lineTo(s.x, s.y);
		}
		ctx.stroke();
		ctx.setLineDash([]);
	};
	drawPath(engine.refTrail, "#d4924a", [5, 4]);
	drawPath(engine.fusion, "#128a5b", []);
	const pedT = localToTrue(engine.ped.x, engine.ped.y, heading);
	const ped = P(pedT.e, pedT.n);
	ctx.fillStyle = "#102018";
	ctx.beginPath();
	ctx.arc(ped.x, ped.y, 5, 0, Math.PI * 2);
	ctx.fill();
	const geo = trueToGeo(pedT.e, pedT.n, engine.abs.lat, engine.abs.lon);
	ctx.fillStyle = style.ink;
	ctx.textAlign = "left";
	ctx.font = "12px sans-serif";
	ctx.fillText(`${geo.lat.toFixed(5)}, ${geo.lon.toFixed(5)}`, 12, h - 16);
}
function SceneCanvas({ mode, interactive = true, className }) {
	const ref = (0, import_react.useRef)(null);
	const drag = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const c = ref.current;
		if (!c) return;
		let alive = true;
		const frame = () => {
			if (!alive) return;
			if (mode === "world") paintWorld(c);
			else paintMap(c);
			requestAnimationFrame(frame);
		};
		const id = requestAnimationFrame(frame);
		return () => {
			alive = false;
			cancelAnimationFrame(id);
		};
	}, [mode]);
	(0, import_react.useEffect)(() => {
		const c = ref.current;
		if (!c || !interactive) return;
		const onWheel = (e) => {
			e.preventDefault();
			const factor = e.deltaY > 0 ? .92 : 1.08;
			if (mode === "world") cameraView.zoom = Math.max(160, Math.min(1500, cameraView.zoom * factor));
			else mapView.k = Math.max(.45, Math.min(3.2, mapView.k * factor));
		};
		c.addEventListener("wheel", onWheel, { passive: false });
		return () => c.removeEventListener("wheel", onWheel);
	}, [interactive, mode]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: className ?? "h-full w-full touch-none",
		onPointerDown: (e) => {
			if (!interactive) return;
			drag.current = {
				x: e.clientX,
				y: e.clientY
			};
			e.currentTarget.setPointerCapture(e.pointerId);
		},
		onPointerMove: (e) => {
			if (!drag.current || !interactive) return;
			const dx = e.clientX - drag.current.x;
			const dy = e.clientY - drag.current.y;
			drag.current = {
				x: e.clientX,
				y: e.clientY
			};
			if (mode === "world") {
				cameraView.yaw -= dx * .008;
				cameraView.pitch = Math.max(.35, Math.min(1.45, cameraView.pitch + dy * .006));
			} else {
				const k = 5.4 * mapView.k;
				mapView.x -= dx / k;
				mapView.y += dy / k;
			}
		},
		onPointerUp: () => {
			drag.current = null;
		},
		onPointerCancel: () => {
			drag.current = null;
		}
	});
}
function CameraFeed({ className }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const c = ref.current;
		if (!c) return;
		let alive = true;
		const frame = () => {
			if (!alive) return;
			paintCamera(c);
			requestAnimationFrame(frame);
		};
		const id = requestAnimationFrame(frame);
		return () => {
			alive = false;
			cancelAnimationFrame(id);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: className ?? "h-full w-full"
	});
}
function paintCamera(c) {
	const box = fit(c);
	if (!box) return;
	const { ctx, w, h } = box;
	const bg = cssVar("--color-bg") || "#101614";
	const primary = cssVar("--color-primary") || "#2fbf86";
	const muted = cssVar("--color-muted") || "#93a399";
	const fg = cssVar("--color-fg") || "#e7f0ea";
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, w, h);
	if (!engine.connected.camera) {
		ctx.fillStyle = muted;
		ctx.font = "13px sans-serif";
		ctx.textAlign = "center";
		ctx.fillText("相机未接入", w / 2, h / 2);
		return;
	}
	const grd = ctx.createLinearGradient(0, 0, 0, h);
	grd.addColorStop(0, "#1a2a24");
	grd.addColorStop(.55, "#24362e");
	grd.addColorStop(1, "#121916");
	ctx.fillStyle = grd;
	ctx.fillRect(0, 0, w, h);
	const heading = engine.bodyHeading;
	const eye = 1.45;
	const proj = (x, y, z) => {
		const dx = x - engine.ped.x;
		const dy = y - engine.ped.y;
		const fwd = dx * Math.sin(heading) + dy * Math.cos(heading);
		const right = dx * Math.cos(heading) - dy * Math.sin(heading);
		if (fwd < .35) return null;
		const f = Math.min(w, h) * .95;
		return {
			x: w / 2 + right / fwd * f,
			y: h * .62 - (z - eye) / fwd * f,
			fwd
		};
	};
	ctx.strokeStyle = "#314038";
	ctx.beginPath();
	for (let g = -4; g <= 40; g += 4) {
		const a = proj(g, -4, 0);
		const b = proj(g, 40, 0);
		if (a && b) {
			ctx.moveTo(a.x, a.y);
			ctx.lineTo(b.x, b.y);
		}
		const c1 = proj(-4, g, 0);
		const d = proj(40, g, 0);
		if (c1 && d) {
			ctx.moveTo(c1.x, c1.y);
			ctx.lineTo(d.x, d.y);
		}
	}
	ctx.stroke();
	ctx.strokeStyle = muted;
	ctx.lineWidth = 1.4;
	for (const b of BUILDINGS) {
		const [x0, y0] = b.min;
		const [x1, y1] = b.max;
		const corners = [
			[x0, y0],
			[x1, y0],
			[x1, y1],
			[x0, y1]
		];
		for (let i = 0; i < 4; i++) {
			const a = corners[i];
			const d = corners[(i + 1) % 4];
			const p0 = proj(a[0], a[1], 0);
			const p1 = proj(d[0], d[1], 0);
			const t0 = proj(a[0], a[1], b.h);
			const t1 = proj(d[0], d[1], b.h);
			ctx.beginPath();
			if (p0 && p1) {
				ctx.moveTo(p0.x, p0.y);
				ctx.lineTo(p1.x, p1.y);
			}
			if (t0 && t1) {
				ctx.moveTo(t0.x, t0.y);
				ctx.lineTo(t1.x, t1.y);
			}
			if (p0 && t0) {
				ctx.moveTo(p0.x, p0.y);
				ctx.lineTo(t0.x, t0.y);
			}
			ctx.stroke();
		}
	}
	ctx.strokeStyle = primary;
	let marks = 0;
	for (const p of ENV_POINTS) {
		if (marks > 80) break;
		const s = proj(p.x, p.y, p.z);
		if (!s || s.x < 0 || s.x > w || s.y < 0 || s.y > h) continue;
		if (s.fwd > 14) continue;
		ctx.beginPath();
		ctx.moveTo(s.x - 3, s.y);
		ctx.lineTo(s.x + 3, s.y);
		ctx.moveTo(s.x, s.y - 3);
		ctx.lineTo(s.x, s.y + 3);
		ctx.stroke();
		marks += 1;
	}
	ctx.fillStyle = fg;
	ctx.font = "12px sans-serif";
	ctx.textAlign = "left";
	ctx.fillText(`CAM-01  ${engine.camSeq.toString().padStart(6, "0")}  1920×1080`, 10, 18);
	ctx.fillStyle = muted;
	ctx.fillText(engine.connected.camera ? "示意帧 · 非真实曝光" : "未接入", 10, 36);
}
var FLOW = [
	"接收与解析",
	"时间关联",
	"算法处理",
	"轨迹与环境",
	"显示和存储"
];
function Overview() {
	const snap = useSnap();
	const setView = useConsole((s) => s.setView);
	const connected = snap.sensors.filter((s) => s.connected).length;
	const stage = snap.files.some((f) => f.bytes > 0) || snap.recording ? 4 : snap.trajCount > 8 ? 3 : snap.modules.some((m) => m.live) ? 2 : snap.syncOk ? 1 : connected ? 0 : -1;
	const checks = [
		{
			ok: connected === 4 && snap.sensors.every((s) => s.fresh),
			label: "四路数据有效",
			view: "sensors"
		},
		{
			ok: snap.syncOk,
			label: "时间可关联",
			view: "sync"
		},
		{
			ok: snap.initOk,
			label: "静置初始化",
			view: "run"
		},
		{
			ok: snap.running || snap.sampleCount > 10,
			label: "运动过程有输出",
			view: "algo"
		},
		{
			ok: snap.recording || snap.files.some((f) => f.state === "已关闭" && f.bytes > 0),
			label: "结果已存储",
			view: "archive"
		},
		{
			ok: Boolean(snap.abs),
			label: "绝对位置已初始化",
			view: "scene"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-3 md:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-3xl text-sm text-muted",
				children: "本示意台按使用说明复现操作流程和数据关系。传感器与算法输出由院区步道场景驱动，用于熟悉流程和验收演示，不代替 Linux（ROS）实机进程，也不代表合同里的误差或时延合格线。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-80 overflow-hidden rounded-lg border border-line bg-bg md:h-96",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneCanvas, {
								mode: "world",
								interactive: true,
								className: "h-full w-full touch-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pointer-events-none absolute left-3 top-3 rounded-sm bg-bg/80 px-2 py-1 font-mono text-xs text-muted",
								children: "局部 ENU · 拖拽旋转 · 滚轮缩放"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pointer-events-none absolute bottom-3 left-3 rounded-sm bg-bg/80 px-2 py-1 font-mono text-xs text-fg",
								children: [
									fmtClock(snap.missionT),
									" · ",
									snap.behavior,
									" · ",
									snap.speed.toFixed(2),
									" m/s"
								]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					kicker: "一次完整运行",
					title: "当前还缺什么",
					className: "lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-2",
						children: checks.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setView(item.view),
							className: "flex min-h-11 w-full items-center justify-between gap-3 rounded-md border border-line bg-surface-2 px-3 text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
								tone: item.ok ? "ok" : "off",
								children: item.ok ? "已满足" : "未完成"
							})]
						}) }, item.label))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						intent: "primary",
						className: "mt-4 w-full",
						onClick: () => setView(checks.find((c) => !c.ok)?.view ?? "scene"),
						children: "继续下一步"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "grid gap-2 sm:grid-cols-5",
				children: FLOW.map((name, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: i === stage ? "rounded-md border border-primary bg-primary/10 px-3 py-2 text-sm text-fg" : "rounded-md border border-line bg-surface px-3 py-2 text-sm text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-xs",
						children: ["0", i + 1]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: name })]
				}, name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					kicker: "平台约束",
					title: "硬件需求是上限，不是合格阈值",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted",
							children: "示意算力"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "font-mono text-lg text-fg",
							children: [snap.tops.toFixed(1), " / 21 TOPS"]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted",
							children: "示意内存"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "font-mono text-lg text-fg",
							children: [snap.memGb.toFixed(1), " / 16 GB"]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-muted",
						children: "接口覆盖网口、RS422、USB 与脉冲。源码语言和注释率见正式验收材料，不在本操作台里检查。"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					kicker: "功能关系",
					title: "不等于进程或 ROS 节点划分",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "数据经接收、解析、时间关联后进入特征、状态、行为、建模和融合。位姿基准只用于评估。商业地图上的绝对轨迹要先完成位置初始化。"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 font-mono text-xs text-fg",
						children: ["最近事件 · ", snap.lastEvent]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "rounded-lg border border-line bg-surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "px-4 py-3 text-sm font-semibold",
					children: "合同条款与本说明的对应"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto px-4 pb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[36rem] text-left text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "text-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 font-medium",
								children: "合同依据"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 font-medium",
								children: "在示意台中看"
							})] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: [
							["第一条 1 与第二条 1", "接入、同步、在线参数、异常与重连"],
							["第一条 2", "五个处理模块并行，实时运行"],
							["第一条 3", "显示、存储、位姿基准评估"],
							["第一条 4", "旋转缩放、商业地图、绝对位置"],
							["第一条 5 与第二条", "运行环境说明与资源上限"],
							["第三条与第六条", "离线样例包；本台对应使用说明的操作对象"]
						].map(([a, b]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 pr-4 text-fg",
								children: a
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 text-muted",
								children: b
							})]
						}, a)) })]
					})
				})]
			})
		]
	});
}
function RunView() {
	const snap = useSnap();
	const startMotion = useConsole((s) => s.startMotion);
	const pauseMotion = useConsole((s) => s.pauseMotion);
	const startRecord = useConsole((s) => s.startRecord);
	const stopRecord = useConsole((s) => s.stopRecord);
	const resetMission = useConsole((s) => s.resetMission);
	const loadOffline = useConsole((s) => s.loadOffline);
	const leaveOffline = useConsole((s) => s.leaveOffline);
	const setRate = useConsole((s) => s.setRate);
	const setTaskId = useConsole((s) => s.setTaskId);
	const connected = snap.sensors.filter((s) => s.connected).length;
	const closed = snap.files.some((f) => f.state === "已关闭" && f.bytes > 0);
	const steps = [
		{
			title: "准备任务",
			done: true,
			text: `编号 ${snap.taskId}。目的：院区步道上的轨迹、建模与可选地图显示。`
		},
		{
			title: "启动输入",
			done: connected === 4,
			text: "先保证输入链路，再启用依赖它的处理。"
		},
		{
			title: "检查质量",
			done: snap.sensors.every((s) => s.quality === "有效"),
			text: "输入不齐时，只按模块实际支持的方式运行。"
		},
		{
			title: "静置初始化",
			done: snap.initOk,
			text: "站立约 2 秒。脚本开头也包含静置段。"
		},
		{
			title: "记录与运动",
			done: snap.recording || snap.sampleCount > 5,
			text: "确认记录状态后再走。观察各结果是否持续更新。"
		},
		{
			title: "正常结束",
			done: closed && !snap.recording,
			text: "先停记录，确认文件可读，再停处理。异常退出要保留原文件。"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-3 md:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "实时运行与正常退出"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-2xl text-sm text-muted",
					children: "画面还在或轨迹很滑，不能证明当前结果有效。要同时看时间、质量和场景变化。"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Status, {
					tone: snap.running ? "ok" : snap.finished ? "warn" : "off",
					children: [
						snap.mode === "offline" ? "离线" : "实时",
						" · ",
						snap.running ? "运动中" : snap.finished ? "已走完" : "待命"
					]
				})]
			}),
			snap.mode === "offline" && snap.rate > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "rounded-md border border-accent/40 bg-accent/10 px-3 py-2 text-sm text-accent",
				children: [
					"当前 ",
					snap.rate,
					"× 加速回放，不能直接当成实时采集性能。"
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 lg:grid-cols-3",
				children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-lg border border-line bg-surface p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-semibold",
							children: [
								i + 1,
								". ",
								step.title
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
							tone: step.done ? "ok" : "off",
							children: step.done ? "完成" : "待做"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: step.text
					})]
				}, step.title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "任务控制",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex flex-wrap gap-3 font-mono text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["任务时间 ", fmtClock(snap.missionT)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"进度 ",
								Math.min(100, snap.missionT / snap.duration * 100).toFixed(0),
								"%"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["静置 ", snap.initOk ? "完成" : `${Math.min(2, snap.initHold).toFixed(1)} / 2.0 s`] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							snap.mode === "live" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								intent: "line",
								onClick: () => setTaskId(`PEM-${Date.now().toString(36).toUpperCase()}`),
								disabled: snap.running || snap.recording,
								children: "更换任务编号"
							}) : null,
							!snap.running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								intent: "primary",
								onClick: startMotion,
								disabled: snap.finished || connected === 0,
								children: "开始运动"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: pauseMotion,
								children: "暂停运动"
							}),
							!snap.recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								intent: "accent",
								onClick: startRecord,
								disabled: connected === 0 && snap.mode !== "offline",
								children: "开始记录"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								intent: "accent",
								onClick: stopRecord,
								children: "结束记录"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: resetMission,
								children: "复位任务"
							}),
							snap.mode === "live" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: loadOffline,
								children: "加载离线样例"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: leaveOffline,
								children: "退出离线"
							})
						]
					}),
					snap.mode === "offline" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							1,
							2,
							4
						].map((rate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							intent: snap.rate === rate ? "primary" : "line",
							onClick: () => setRate(rate),
							children: [rate, "×"]
						}, rate))
					}) : null,
					connected < 4 && snap.mode === "live" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "输入不齐。未接入的模块会显示输入不足，不要默认缺哪路都能融合。"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs text-muted",
						children: [
							"事件 ",
							engine.events.length,
							" 条。最新：",
							snap.lastEvent
						]
					})
				]
			})
		]
	});
}
var PROVIDERS = [
	{
		id: "baidu",
		label: "百度"
	},
	{
		id: "amap",
		label: "高德"
	},
	{
		id: "google",
		label: "谷歌"
	}
];
function SceneView() {
	const snap = useSnap();
	const setMapProvider = useConsole((s) => s.setMapProvider);
	const commitAbs = useConsole((s) => s.commitAbs);
	const clearAbs = useConsole((s) => s.clearAbs);
	const [tab, setTab] = (0, import_react.useState)("world");
	const [form, setForm] = (0, import_react.useState)(presetAbs());
	const [msg, setMsg] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-96 flex-col gap-3 p-3 md:p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "轨迹、环境与商业地图"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "旋转和缩放只改观察，不改标定、坐标或数据尺度。"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						intent: tab === "world" ? "primary" : "line",
						onClick: () => setTab("world"),
						children: "三维场景"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						intent: tab === "map" ? "primary" : "line",
						onClick: () => setTab("map"),
						children: "商业地图"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-80 flex-1 overflow-hidden rounded-lg border border-line bg-bg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneCanvas, {
						mode: tab,
						className: "absolute inset-0 h-full w-full touch-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute left-3 top-3 max-w-[16rem] rounded-sm bg-bg/85 px-2 py-1 text-xs text-muted",
						children: tab === "world" ? "局部轨迹。拖拽旋转，滚轮缩放。" : snap.abs ? "已初始化，可按绝对位置阅读地图轨迹。" : "初始化前只能看相对运动，不能当成绝对位置。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute bottom-3 right-3 rounded-sm bg-bg/85 px-2 py-1 font-mono text-xs text-fg",
						children: [
							"点 ",
							snap.cloudCount,
							" · 轨迹 ",
							snap.trajCount
						]
					})
				]
			}),
			tab === "world" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => nudgeZoom(1.12),
						children: "放大"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => nudgeZoom(.9),
						children: "缩小"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: topCamera,
						children: "俯视"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: resetCamera,
						children: "复位视角"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
						tone: "off",
						children: "实线融合 · 虚线基准"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "地图服务",
					kicker: "示意底图，不访问外网",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex flex-wrap gap-2",
							children: [PROVIDERS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								intent: snap.mapProvider === p.id ? "primary" : "line",
								onClick: () => setMapProvider(p.id),
								children: p.label
							}, p.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: resetMapView,
								children: "复位地图"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "密钥和可用区域按交付环境配置。这里用服务风格画任务区，底图能出现不代表定位已经验证。未做 BD-09 / GCJ-02 转换，实装应换成交付方案里的坐标关系。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-fg",
							children: ["服务状态：", snap.mapOnline ? "示意访问正常" : "不可达"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "绝对位置初始化",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "纬度 °",
									hint: "在前",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass,
										type: "number",
										step: "0.0001",
										value: form.lat,
										onChange: (e) => setForm({
											...form,
											lat: Number(e.target.value)
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "经度 °",
									hint: "在后",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass,
										type: "number",
										step: "0.0001",
										value: form.lon,
										onChange: (e) => setForm({
											...form,
											lon: Number(e.target.value)
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "高程 m",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass,
										type: "number",
										step: "0.1",
										value: form.alt,
										onChange: (e) => setForm({
											...form,
											alt: Number(e.target.value)
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "局部 +Y 相对真北 °",
									hint: "0 表示与地图北一致",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: fieldClass,
										type: "number",
										step: "1",
										value: form.headingDeg,
										onChange: (e) => setForm({
											...form,
											headingDeg: Number(e.target.value)
										})
									})
								})
							]
						}),
						msg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-accent",
							children: msg
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									intent: "primary",
									onClick: () => {
										const err = commitAbs(form);
										setMsg(err ?? "初始化已写入。请沿明确方向走一段，核对地图轨迹方向。");
									},
									children: "写入初始化"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => {
										setForm(presetAbs());
										setMsg(null);
									},
									children: "填入院区示意坐标"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: clearAbs,
									children: "清除初始化"
								})
							]
						})
					]
				})]
			})
		]
	});
}
var ICONS = {
	camera: Camera,
	radar: Radio,
	imu: Gauge,
	pose: LocateFixed
};
function SensorsView() {
	const snap = useSnap();
	const connect = useConsole((s) => s.connect);
	const disconnect = useConsole((s) => s.disconnect);
	const connectAll = useConsole((s) => s.connectAll);
	const offline = snap.mode === "offline";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-3 md:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "传感器连接与数据接入"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-2xl text-sm text-muted",
					children: "先单路核对标识、接口和解析，再联合接入。只有连接成功而没有新数据时，停在这一步，不要开始融合。"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					intent: "primary",
					onClick: connectAll,
					disabled: offline,
					children: "接入四路"
				})]
			}),
			offline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-md border border-accent/40 bg-accent/10 px-3 py-2 text-sm text-accent",
				children: "正在使用离线包。实时设备已隔离，避免与同类型离线输入混合。"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-52 overflow-hidden rounded-lg border border-line bg-bg lg:col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraFeed, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					kicker: "发布",
					title: "解析后的示意话题",
					className: "lg:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-2",
						children: snap.sensors.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 font-mono text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: SENSOR_META[s.id].topic
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
								tone: s.fresh && s.parsed ? "ok" : s.connected ? "warn" : "off",
								children: s.fresh && s.parsed ? "在发布" : s.connected ? s.quality : "未接入"
							})]
						}, s.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-muted",
						children: "话题名只说明发布关系。实装名称以交付接口为准，这里不对应具体 ROS 节点。"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: snap.sensors.map((s) => {
					const meta = SENSOR_META[s.id];
					const Icon = ICONS[s.id];
					const done = s.fresh && s.parsed && s.timeOk && s.quality === "有效";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-lg border border-line bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "mb-3 flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "size-5 text-primary",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-semibold",
										children: meta.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-xs text-muted",
										children: [
											meta.code,
											" · ",
											meta.iface,
											" · ",
											meta.endpoint
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
									tone: done ? "ok" : s.connected ? "warn" : "off",
									children: s.quality
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rows, { rows: s.rows }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 grid grid-cols-2 gap-2 text-xs",
								children: [
									["有新数据", s.fresh],
									["解析正确", s.parsed],
									["时间可解释", s.timeOk],
									["质量有效", s.quality === "有效"]
								].map(([label, ok]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: ok ? "text-primary" : "text-muted",
									children: [
										ok ? "通过" : "未通过",
										" · ",
										label
									]
								}, String(label)))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 font-mono text-xs text-muted",
								children: [
									"时间 ",
									s.connected ? fmtClock(s.stamp) : "—",
									" · 龄期 ",
									s.age < 0 ? "—" : `${s.age.toFixed(2)} s`
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "flex-1",
									onClick: () => connect(s.id),
									disabled: offline || s.connected,
									children: "接入"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "flex-1",
									onClick: () => disconnect(s.id),
									disabled: offline || !s.connected,
									children: "断开"
								})]
							})
						]
					}, s.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "物理接口",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "网口核对地址与端口，RS422 核对设备路径、波特率和帧格式，USB 核对枚举与权限，脉冲核对极性、频率和时间关联。下面数值是示意配置，实装换成交付记录里的实际值。"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "惯性静止时垂直轴应接近重力，不要要求三轴都为零。雷达的无效值不能当成零速度。位姿基准失锁要在评估里剔除。"
				})]
			})
		]
	});
}
var FIELDS = [
	{
		key: "camOffsetMs",
		label: "相机时间补偿 ms",
		hint: "相对系统时间",
		step: "1"
	},
	{
		key: "radarOffsetMs",
		label: "雷达时间补偿 ms",
		hint: "相对系统时间",
		step: "1"
	},
	{
		key: "imuOffsetMs",
		label: "惯导时间补偿 ms",
		hint: "相对系统时间",
		step: "1"
	},
	{
		key: "poseOffsetMs",
		label: "基准时间补偿 ms",
		hint: "相对系统时间",
		step: "1"
	},
	{
		key: "syncTolMs",
		label: "关联容许差 ms",
		hint: "交付配置，不是合同阈值",
		step: "1"
	},
	{
		key: "mountYawDeg",
		label: "安装航向角 °",
		hint: "传感器相对载体",
		step: "0.5"
	},
	{
		key: "cameraHz",
		label: "相机频率 Hz",
		hint: "不代表各传感器必须同频",
		step: "1"
	}
];
function SyncView() {
	const snap = useSnap();
	const draft = useConsole((s) => s.draft);
	const applied = useConsole((s) => s.applied);
	const paramMsg = useConsole((s) => s.paramMsg);
	const setDraft = useConsole((s) => s.setDraft);
	const applyParams = useConsole((s) => s.applyParams);
	const revertParams = useConsole((s) => s.revertParams);
	const dirty = JSON.stringify(draft) !== JSON.stringify(applied);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-3 md:p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-semibold",
			children: "时间同步与在线参数"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-2xl text-sm text-muted",
			children: "不同单位或不同时钟不能直接比较。合同没有规定统一采样频率或同步误差。界面同时刷新不能代替时间覆盖检查。"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				kicker: "多源时间",
				title: snap.syncOk ? "当前可关联" : "尚未对齐",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Status, {
					tone: snap.syncOk ? "ok" : snap.sensors.filter((s) => s.fresh).length < 2 ? "off" : "warn",
					children: [snap.syncSpreadMs.toFixed(0), " ms"]
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-3",
					children: snap.sensors.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 flex items-center justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: SENSOR_META[s.id].name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-muted",
							children: s.connected ? fmtClock(s.stamp) : "无时间"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 overflow-hidden rounded-sm bg-bg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: s.timeOk ? "h-full bg-primary" : "h-full bg-accent",
							style: { width: s.connected ? "100%" : "8%" }
						})
					})] }, s.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-muted",
					children: [
						"脉冲接口：1 Hz、上升沿，",
						snap.pulseOk ? "已与系统时间关联" : "时间关联失效",
						"。容许差当前生效值 ",
						applied.syncTolMs,
						" ms。"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				kicker: "在线修改",
				title: "先改一组，再回读生效值",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: FIELDS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: f.label,
							hint: `${f.hint} · 生效 ${String(applied[f.key])}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								type: "number",
								step: f.step,
								value: draft[f.key],
								onChange: (e) => setDraft({ [f.key]: Number(e.target.value) })
							})
						}, f.key))
					}),
					paramMsg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-accent",
						children: paramMsg
					}) : null,
					dirty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "输入已改，尚未生效。"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							intent: "primary",
							onClick: applyParams,
							disabled: !dirty,
							children: "应用并回读"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: revertParams,
							children: "恢复生效配置"
						})]
					})
				]
			})]
		})]
	});
}
var NAV = [
	{
		id: "overview",
		label: "总览"
	},
	{
		id: "sensors",
		label: "接入"
	},
	{
		id: "sync",
		label: "同步"
	},
	{
		id: "run",
		label: "运行"
	},
	{
		id: "algo",
		label: "算法"
	},
	{
		id: "scene",
		label: "场景"
	},
	{
		id: "archive",
		label: "存储"
	},
	{
		id: "eval",
		label: "评估"
	},
	{
		id: "help",
		label: "排查"
	}
];
var RUN_KEY = "pmem-demo-runs-v1";
var PARAM_KEY = "pmem-demo-params-v1";
function SimLoop() {
	const refresh = useConsole((s) => s.refresh);
	(0, import_react.useEffect)(() => {
		let last = performance.now();
		let acc = 0;
		let raf = 0;
		const loop = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			engine.step(dt);
			acc += dt;
			if (acc >= .12) {
				acc = 0;
				refresh();
			}
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [refresh]);
	return null;
}
function ConsoleApp() {
	const view = useConsole((s) => s.view);
	const setView = useConsole((s) => s.setView);
	const snap = useSnap();
	const connectAll = useConsole((s) => s.connectAll);
	const startMotion = useConsole((s) => s.startMotion);
	const startRecord = useConsole((s) => s.startRecord);
	const stopRecord = useConsole((s) => s.stopRecord);
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem(RUN_KEY);
			const runs = raw ? JSON.parse(raw) : [];
			const paramRaw = localStorage.getItem(PARAM_KEY);
			const parsed = paramRaw ? JSON.parse(paramRaw) : null;
			if (parsed && !validateParams(parsed)) {
				engine.params = parsed;
				useConsole.setState((s) => ({
					runs: Array.isArray(runs) ? runs.slice(0, 8) : [],
					hydrated: true,
					draft: parsed,
					applied: parsed,
					tick: s.tick + 1
				}));
			} else useConsole.setState((s) => ({
				runs: Array.isArray(runs) ? runs.slice(0, 8) : [],
				hydrated: true,
				tick: s.tick + 1
			}));
		} catch {
			useConsole.setState((s) => ({
				hydrated: true,
				tick: s.tick + 1
			}));
		}
	}, []);
	const runs = useConsole((s) => s.runs);
	const hydrated = useConsole((s) => s.hydrated);
	const applied = useConsole((s) => s.applied);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		localStorage.setItem(RUN_KEY, JSON.stringify(runs));
		localStorage.setItem(PARAM_KEY, JSON.stringify(applied));
	}, [
		runs,
		hydrated,
		applied
	]);
	const connected = snap.sensors.filter((s) => s.connected).length;
	let primary = {
		label: "接入四路",
		run: connectAll,
		disabled: snap.mode === "offline"
	};
	if (connected === 4 || snap.mode === "offline") {
		if (!snap.running && !snap.finished) primary = {
			label: "开始运动",
			run: startMotion,
			disabled: false
		};
		else if (snap.running && !snap.recording) primary = {
			label: "开始记录",
			run: startRecord,
			disabled: false
		};
		else if (snap.recording) primary = {
			label: "结束记录",
			run: stopRecord,
			disabled: false
		};
		else primary = {
			label: "查看场景",
			run: () => setView("scene"),
			disabled: false
		};
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimLoop, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-center gap-3 border-b border-line px-3 py-2 md:px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-primary",
						children: "空天信息创新研究院 · 东北大学 · 示意 V1.0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-sm font-semibold leading-snug md:text-base",
						children: "行人复杂运动与环境感知建模软件"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Status, {
						tone: snap.recording ? "ok" : snap.running ? "warn" : "off",
						children: [
							snap.taskId,
							" · ",
							snap.recording ? "记录中" : snap.running ? "运动中" : "待命"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						intent: "primary",
						onClick: primary.run,
						disabled: primary.disabled,
						children: primary.label
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden w-36 shrink-0 flex-col gap-1 border-r border-line p-2 md:flex",
					"aria-label": "功能",
					children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setView(item.id),
						"aria-current": view === item.id ? "page" : void 0,
						className: view === item.id ? "min-h-11 rounded-md border border-line bg-surface-2 px-3 text-left text-sm text-fg" : "min-h-11 rounded-md px-3 text-left text-sm text-muted hover:bg-surface hover:text-fg",
						children: item.label
					}, item.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 flex-1 overflow-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: view === "scene" ? "h-full" : void 0,
						children: [
							view === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, {}) : null,
							view === "sensors" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SensorsView, {}) : null,
							view === "sync" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SyncView, {}) : null,
							view === "run" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RunView, {}) : null,
							view === "algo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlgoView, {}) : null,
							view === "scene" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneView, {}) : null,
							view === "archive" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchiveView, {}) : null,
							view === "eval" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvalView, {}) : null,
							view === "help" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpView, {}) : null
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "flex max-w-full gap-x-4 gap-y-1 overflow-x-auto border-t border-line px-3 py-2 font-mono text-xs text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["时间 ", fmtClock(snap.missionT)] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["行为 ", snap.behavior] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"速度 ",
						snap.speed.toFixed(2),
						" m/s"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["同步 ", snap.syncOk ? `${snap.syncSpreadMs.toFixed(0)} ms` : "未对齐"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["融合 ", snap.modules.find((m) => m.id === "fusion")?.live ? "更新" : "无"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						snap.tops.toFixed(1),
						" TOPS · ",
						snap.memGb.toFixed(1),
						" GB"
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex max-w-full gap-2 overflow-x-auto border-t border-line p-2 md:hidden",
				"aria-label": "功能",
				children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setView(item.id),
					className: view === item.id ? "min-h-11 shrink-0 rounded-md bg-primary px-3 text-sm text-bg" : "min-h-11 shrink-0 rounded-md border border-line px-3 text-sm text-fg",
					children: item.label
				}, item.id))
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsoleApp, {});
}
//#endregion
export { Home as component };
