import { useEffect, useRef } from "react";
import {
  BUILDINGS,
  ENV_POINTS,
  TREES,
  cameraView,
  engine,
  localToTrue,
  mapView,
  plannedRoute,
  trueToGeo,
} from "@/lib/sim";

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function project(x: number, y: number, z: number, ox: number, oy: number, w: number, h: number) {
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
    depth: yr + z,
  };
}

function fit(c: HTMLCanvasElement) {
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
  return { ctx, w, h };
}

function paintWorld(c: HTMLCanvasElement) {
  const box = fit(c);
  if (!box) return;
  const { ctx, w, h } = box;
  const bg = "#e4ebe6";
  const fg = "#1a2420";
  const muted = "#5c6c63";
  const primary = "#0c9b62";
  const accent = "#e07a2f";
  const line = "#c5d1c9";
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const ped = engine.ped;
  const ox = cameraView.follow ? ped.x : 16;
  const oy = cameraView.follow ? ped.y : 14;
  const P = (x: number, y: number, z: number) => project(x, y, z, ox, oy, w, h);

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
      P(x0, y1, 0),
    ];
    const top = [
      P(x0, y0, b.h),
      P(x1, y0, b.h),
      P(x1, y1, b.h),
      P(x0, y1, b.h),
    ];
    ctx.beginPath();
    gnd.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.closePath();
    ctx.fillStyle = "rgba(12, 155, 98, 0.16)";
    ctx.fill();
    ctx.beginPath();
    top.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.closePath();
    ctx.fillStyle = "rgba(12, 155, 98, 0.28)";
    ctx.fill();
    ctx.strokeStyle = muted;
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.moveTo(gnd[i]!.x, gnd[i]!.y);
      ctx.lineTo(top[i]!.x, top[i]!.y);
    }
    ctx.stroke();
  }

  ctx.fillStyle = accent;
  for (const tree of TREES) {
    const p = P(tree.x, tree.y, 0);
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = primary;
  for (const p of engine.cloud) {
    const s = P(p.x, p.y, p.z);
    ctx.globalAlpha = 0.75;
    ctx.fillRect(s.x, s.y, 2, 2);
  }
  ctx.globalAlpha = 1;

  const strokeTrail = (pts: { x: number; y: number; z: number; valid: boolean }[], color: string, dash: number[], width: number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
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
  const plan = plannedRoute();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 8;
  ctx.beginPath();
  plan.forEach((p, i) => {
    const s = P(p.x, p.y, 0.05);
    if (i) ctx.lineTo(s.x, s.y);
    else ctx.moveTo(s.x, s.y);
  });
  ctx.stroke();
  ctx.strokeStyle = primary;
  ctx.lineWidth = 4;
  ctx.stroke();
  strokeTrail(engine.refTrail, accent, [6, 5], 2);
  strokeTrail(engine.fusion, "#0a7d4e", [], 3);

  const feet = P(ped.x, ped.y, 0);
  const nose = P(ped.x + Math.sin(engine.heading) * 1.6, ped.y + Math.cos(engine.heading) * 1.6, 0.2);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(feet.x, feet.y);
  ctx.lineTo(nose.x, nose.y);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(feet.x, feet.y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = primary;
  ctx.beginPath();
  ctx.arc(feet.x, feet.y, 4, 0, Math.PI * 2);
  ctx.fill();

  if (ENV_POINTS.length > 0 && engine.cloud.length === 0) {
    ctx.fillStyle = muted;
    ctx.globalAlpha = 0.25;
    for (let i = 0; i < ENV_POINTS.length; i += 6) {
      const p = ENV_POINTS[i]!;
      const s = P(p.x, p.y, p.z);
      ctx.fillRect(s.x, s.y, 1.5, 1.5);
    }
    ctx.globalAlpha = 1;
  }
}

const MAP_STYLE = {
  baidu: { land: "#e6e0d2", road: "#ffffff", park: "#c5ddb0", water: "#a9d4e4", ink: "#3c3428", block: "#ddd6c6" },
  amap: { land: "#efece3", road: "#ffffff", park: "#b7d7a4", water: "#b7def0", ink: "#2c3a34", block: "#f7f4ea" },
  google: { land: "#e4e2de", road: "#ffffff", park: "#bfe0b8", water: "#a9d4f5", ink: "#3a3a3a", block: "#f2f1ee" },
} as const;

function paintMap(c: HTMLCanvasElement) {
  const box = fit(c);
  if (!box) return;
  const { ctx, w, h } = box;
  const style = MAP_STYLE[engine.mapProvider];
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = style.land;
  ctx.fillRect(0, 0, w, h);
  if (!engine.mapOnline) {
    ctx.fillStyle = "#e4ebe6";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#5c6c63";
    ctx.font = "14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("底图未加载", w / 2, h / 2 - 8);
    ctx.font = "12px sans-serif";
    ctx.fillText("请检查服务配置与网络", w / 2, h / 2 + 14);
    return;
  }

  const focus = localToTrue(engine.ped.x, engine.ped.y, engine.abs?.headingDeg ?? 0);
  const originX = mapView.follow ? focus.e : mapView.x;
  const originY = mapView.follow ? focus.n : mapView.y;
  const k = 6.2 * mapView.k;
  const P = (e: number, n: number) => ({
    x: w / 2 + (e - originX) * k,
    y: h / 2 - (n - originY) * k,
  });
  const poly = (pts: [number, number][], fill: string) => {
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

  poly(
    [
      [-40, -16],
      [70, -16],
      [70, -6],
      [-40, -6],
    ],
    style.road,
  );
  poly(
    [
      [-20, -30],
      [-8, -30],
      [-8, 52],
      [-20, 52],
    ],
    style.road,
  );
  poly(
    [
      [-2, -2],
      [33, -2],
      [33, 34],
      [-2, 34],
    ],
    style.block,
  );
  poly(
    [
      [6, 8],
      [24, 8],
      [24, 24],
      [6, 24],
    ],
    style.park,
  );
  for (const b of BUILDINGS) {
    poly(
      [
        [b.min[0], b.min[1]],
        [b.max[0], b.min[1]],
        [b.max[0], b.max[1]],
        [b.min[0], b.max[1]],
      ],
      "#d5ddd8",
    );
  }

  ctx.fillStyle = style.ink;
  ctx.font = "13px sans-serif";
  ctx.textAlign = "left";
  const road = P(8, -11);
  ctx.fillText("北四环西路", road.x, road.y);
  const yard = P(4, 31);
  ctx.fillText("园区步道", yard.x, yard.y);

  const heading = engine.abs?.headingDeg ?? 0;
  const screenOf = (x: number, y: number) => {
    const t = localToTrue(x, y, heading);
    return P(t.e, t.n);
  };
  const trace = (pts: { x: number; y: number }[], color: string, width: number) => {
    if (pts.length < 2) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    pts.forEach((p, i) => {
      const s = screenOf(p.x, p.y);
      if (i) ctx.lineTo(s.x, s.y);
      else ctx.moveTo(s.x, s.y);
    });
    ctx.stroke();
  };
  const plan = plannedRoute();
  const casing = Math.max(8, 11 * mapView.k);
  const core = Math.max(5, 7 * mapView.k);
  trace(plan, "#ffffff", casing);
  trace(plan, "#0c9b62", core);
  const walked = engine.fusion.filter((p) => p.valid);
  trace(walked, "#ffffff", casing);
  trace(walked, "#7d8f84", core);
  ctx.setLineDash([7, 6]);
  trace(
    engine.refTrail.filter((p) => p.valid),
    "#e07a2f",
    2.5,
  );
  ctx.setLineDash([]);

  const ped = screenOf(engine.ped.x, engine.ped.y);
  const trueH = engine.heading + (heading * Math.PI) / 180;
  ctx.save();
  ctx.translate(ped.x, ped.y);
  ctx.rotate(trueH);
  ctx.fillStyle = "#0c9b62";
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(8, 10);
  ctx.lineTo(0, 5);
  ctx.lineTo(-8, 10);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  if (engine.abs) {
    const geo = trueToGeo(focus.e, focus.n, engine.abs.lat, engine.abs.lon);
    ctx.fillStyle = style.ink;
    ctx.textAlign = "left";
    ctx.font = "12px sans-serif";
    ctx.fillText(`${geo.lat.toFixed(5)}, ${geo.lon.toFixed(5)}`, 16, h - 18);
  }
}

export function SceneCanvas({
  mode,
  interactive = true,
  className,
}: {
  mode: "world" | "map";
  interactive?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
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

  useEffect(() => {
    const c = ref.current;
    if (!c || !interactive) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 0.92 : 1.08;
      if (mode === "world") {
        cameraView.zoom = Math.max(160, Math.min(1500, cameraView.zoom * factor));
      } else {
        mapView.k = Math.max(0.45, Math.min(3.2, mapView.k * factor));
      }
    };
    c.addEventListener("wheel", onWheel, { passive: false });
    return () => c.removeEventListener("wheel", onWheel);
  }, [interactive, mode]);

  return (
    <canvas
      ref={ref}
      className={className ?? "h-full w-full touch-none"}
      onPointerDown={(e) => {
        if (!interactive) return;
        if (mode === "map" && mapView.follow) {
          const focus = localToTrue(engine.ped.x, engine.ped.y, engine.abs?.headingDeg ?? 0);
          mapView.x = focus.e;
          mapView.y = focus.n;
          mapView.follow = false;
        }
        drag.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current || !interactive) return;
        const dx = e.clientX - drag.current.x;
        const dy = e.clientY - drag.current.y;
        drag.current = { x: e.clientX, y: e.clientY };
        if (mode === "world") {
          cameraView.yaw -= dx * 0.008;
          cameraView.pitch = Math.max(0.35, Math.min(1.45, cameraView.pitch + dy * 0.006));
        } else {
          const k = 6.2 * mapView.k;
          mapView.x -= dx / k;
          mapView.y += dy / k;
        }
      }}
      onPointerUp={() => {
        drag.current = null;
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
    />
  );
}

export function CameraFeed({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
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
  return <canvas ref={ref} className={className ?? "h-full w-full"} />;
}

function paintCamera(c: HTMLCanvasElement) {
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
  grd.addColorStop(0.55, "#24362e");
  grd.addColorStop(1, "#121916");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, w, h);

  const heading = engine.bodyHeading;
  const eye = 1.45;
  const proj = (x: number, y: number, z: number) => {
    const dx = x - engine.ped.x;
    const dy = y - engine.ped.y;
    const fwd = dx * Math.sin(heading) + dy * Math.cos(heading);
    const right = dx * Math.cos(heading) - dy * Math.sin(heading);
    if (fwd < 0.35) return null;
    const f = Math.min(w, h) * 0.95;
    return { x: w / 2 + (right / fwd) * f, y: h * 0.62 - ((z - eye) / fwd) * f, fwd };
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
      [x0, y1],
    ] as const;
    for (let i = 0; i < 4; i++) {
      const a = corners[i]!;
      const d = corners[(i + 1) % 4]!;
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
  ctx.fillText(engine.connected.camera ? "CAM 实时" : "未接入", 10, 36);
}
