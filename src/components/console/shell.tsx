import { useEffect } from "react";
import {
  Clock3,
  Cpu,
  HardDrive,
  LifeBuoy,
  LineChart,
  LocateFixed,
  Map as MapIcon,
  Navigation,
  Radio,
  X,
} from "lucide-react";
import { AlgoView } from "@/components/console/algo-view";
import { ArchiveView } from "@/components/console/archive-view";
import { EvalView } from "@/components/console/eval-view";
import { HelpView } from "@/components/console/help-view";
import { RunView } from "@/components/console/run-view";
import { SceneCanvas } from "@/components/console/scene-canvas";
import { SceneView } from "@/components/console/scene-view";
import { SensorsView } from "@/components/console/sensors-view";
import { SyncView } from "@/components/console/sync-view";
import { Button, Status } from "@/components/console/widgets";
import { useConsole, useSnap, type ViewId } from "@/lib/console-store";
import { engine, fmtClock, mapView, validateParams, type Params, type StoredRun } from "@/lib/sim";

const TOOLS: { id: ViewId; label: string; icon: typeof Radio }[] = [
  { id: "sensors", label: "设备", icon: Radio },
  { id: "sync", label: "同步", icon: Clock3 },
  { id: "run", label: "任务", icon: Navigation },
  { id: "algo", label: "算法", icon: Cpu },
  { id: "scene", label: "图层", icon: MapIcon },
  { id: "archive", label: "记录", icon: HardDrive },
  { id: "eval", label: "评估", icon: LineChart },
  { id: "help", label: "排查", icon: LifeBuoy },
];

const RUN_KEY = "pmem-demo-runs-v1";
const PARAM_KEY = "pmem-demo-params-v1";

function SimLoop() {
  const refresh = useConsole((s) => s.refresh);
  useEffect(() => {
    let last = performance.now();
    let acc = 0;
    let raf = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      engine.step(dt);
      acc += dt;
      if (acc >= 0.12) {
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

export function ConsoleApp() {
  const view = useConsole((s) => s.view);
  const setView = useConsole((s) => s.setView);
  const base = useConsole((s) => s.base);
  const setBase = useConsole((s) => s.setBase);
  const snap = useSnap();
  const connectAll = useConsole((s) => s.connectAll);
  const startMotion = useConsole((s) => s.startMotion);
  const pauseMotion = useConsole((s) => s.pauseMotion);
  const startRecord = useConsole((s) => s.startRecord);
  const stopRecord = useConsole((s) => s.stopRecord);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(RUN_KEY);
      const runs = raw ? (JSON.parse(raw) as StoredRun[]) : [];
      const paramRaw = localStorage.getItem(PARAM_KEY);
      const parsed = paramRaw ? (JSON.parse(paramRaw) as Params) : null;
      if (parsed && !validateParams(parsed)) {
        engine.params = parsed;
        useConsole.setState((s) => ({
          runs: Array.isArray(runs) ? runs.slice(0, 8) : [],
          hydrated: true,
          draft: parsed,
          applied: parsed,
          tick: s.tick + 1,
        }));
      } else {
        useConsole.setState((s) => ({
          runs: Array.isArray(runs) ? runs.slice(0, 8) : [],
          hydrated: true,
          tick: s.tick + 1,
        }));
      }
    } catch {
      useConsole.setState((s) => ({ hydrated: true, tick: s.tick + 1 }));
    }
  }, []);

  const runs = useConsole((s) => s.runs);
  const hydrated = useConsole((s) => s.hydrated);
  const applied = useConsole((s) => s.applied);
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(RUN_KEY, JSON.stringify(runs));
    localStorage.setItem(PARAM_KEY, JSON.stringify(applied));
  }, [runs, hydrated, applied]);

  const connected = snap.sensors.filter((s) => s.connected).length;
  const open = view !== "overview";
  const pct = Math.min(100, (snap.missionT / Math.max(snap.duration, 0.001)) * 100);
  const kmh = snap.speed * 3.6;
  let primary = { label: "接入设备", run: connectAll, disabled: snap.mode === "offline" };
  if (connected === 4 || snap.mode === "offline") {
    if (!snap.running && !snap.finished) primary = { label: "开始导航", run: startMotion, disabled: false };
    else if (snap.running && !snap.recording) primary = { label: "开始记录", run: startRecord, disabled: false };
    else if (snap.recording) primary = { label: "结束记录", run: stopRecord, disabled: false };
    else primary = { label: snap.running ? "暂停" : "已到达", run: pauseMotion, disabled: !snap.running };
  }

  const panel =
    view === "sensors" ? (
      <SensorsView />
    ) : view === "sync" ? (
      <SyncView />
    ) : view === "run" ? (
      <RunView />
    ) : view === "algo" ? (
      <AlgoView />
    ) : view === "scene" ? (
      <SceneView />
    ) : view === "archive" ? (
      <ArchiveView />
    ) : view === "eval" ? (
      <EvalView />
    ) : view === "help" ? (
      <HelpView />
    ) : null;

  return (
    <div className="relative h-dvh overflow-hidden bg-bg text-fg">
      <SimLoop />
      <SceneCanvas mode={base} className="absolute inset-0 h-full w-full touch-none" />

      <header className="nav-card absolute top-3 right-3 left-3 z-10 flex items-center gap-3 px-3 py-2 md:right-auto md:max-w-md">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">行人复杂运动与环境感知</p>
          <p className="font-mono text-xs text-muted">
            {snap.behavior === "—" ? "等待出发" : snap.behavior} · {fmtClock(snap.missionT)}
          </p>
        </div>
        <Status tone={snap.recording ? "ok" : snap.running ? "warn" : "off"}>
          {snap.recording ? "记录中" : snap.running ? "行进中" : "待命"}
        </Status>
      </header>

      <nav className="absolute top-20 right-3 left-3 z-10 flex gap-2 overflow-x-auto md:hidden" aria-label="功能">
        {TOOLS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setView(view === item.id ? "overview" : item.id)}
            className={
              view === item.id
                ? "min-h-11 shrink-0 rounded-full bg-primary px-3 text-sm text-on-primary"
                : "nav-card min-h-11 shrink-0 px-3 text-sm"
            }
          >
            {item.label}
          </button>
        ))}
      </nav>

      <nav className="absolute top-20 left-3 z-10 hidden flex-col gap-2 md:flex" aria-label="功能">
        {TOOLS.map((item) => {
          const Icon = item.icon;
          const on = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              title={item.label}
              onClick={() => setView(on ? "overview" : item.id)}
              className={
                on
                  ? "flex size-11 items-center justify-center rounded-full bg-primary text-on-primary"
                  : "nav-card flex size-11 items-center justify-center text-fg"
              }
            >
              <Icon className="size-5" aria-hidden="true" />
              <span className="sr-only">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {open ? (
        <aside className="nav-card absolute inset-x-3 top-36 bottom-3 z-20 overflow-auto md:inset-y-20 md:right-3 md:left-auto md:w-[26rem]">
          <div className="sticky top-0 z-10 flex items-center justify-between bg-surface px-3 py-2">
            <p className="text-sm font-semibold">{TOOLS.find((t) => t.id === view)?.label}</p>
            <button
              type="button"
              onClick={() => setView("overview")}
              className="flex size-11 items-center justify-center rounded-full text-fg hover:bg-surface-2"
              aria-label="关闭"
            >
              <X className="size-5" />
            </button>
          </div>
          {panel}
        </aside>
      ) : (
        <section className="nav-card absolute inset-x-3 bottom-3 z-10 p-4 md:left-20 md:w-96">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs text-muted">速度</p>
              <p className="font-mono text-4xl leading-none font-semibold">{kmh.toFixed(1)}</p>
              <p className="mt-1 text-xs text-muted">km/h · {snap.speed.toFixed(2)} m/s</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold">{snap.behavior === "—" ? "等待出发" : snap.behavior}</p>
              <p className="font-mono text-xs text-muted">
                剩余 {fmtClock(Math.max(0, snap.duration - snap.missionT))}
              </p>
              <p className="mt-1 text-xs text-muted">{snap.abs ? "绝对位置" : "局部坐标"} · {snap.taskId}</p>
            </div>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button intent="primary" onClick={primary.run} disabled={primary.disabled}>
              {primary.label}
            </Button>
            {snap.running ? <Button onClick={pauseMotion}>暂停</Button> : null}
            <Button intent={base === "map" ? "primary" : "line"} onClick={() => setBase("map")}>
              地图
            </Button>
            <Button intent={base === "world" ? "primary" : "line"} onClick={() => setBase("world")}>
              三维
            </Button>
          </div>
        </section>
      )}

      {!open ? (
        <button
          type="button"
          className="nav-card absolute right-3 bottom-52 z-10 flex size-11 items-center justify-center md:bottom-8"
          aria-label="回到当前位置"
          onClick={() => {
            mapView.follow = true;
          }}
        >
          <LocateFixed className="size-5 text-primary" />
        </button>
      ) : null}
    </div>
  );
}
