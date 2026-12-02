import { useEffect } from "react";
import { AlgoView } from "@/components/console/algo-view";
import { ArchiveView } from "@/components/console/archive-view";
import { EvalView } from "@/components/console/eval-view";
import { HelpView } from "@/components/console/help-view";
import { Overview } from "@/components/console/overview";
import { RunView } from "@/components/console/run-view";
import { SceneView } from "@/components/console/scene-view";
import { SensorsView } from "@/components/console/sensors-view";
import { SyncView } from "@/components/console/sync-view";
import { Button, Status } from "@/components/console/widgets";
import { useConsole, useSnap, type ViewId } from "@/lib/console-store";
import { engine, fmtClock, validateParams, type Params, type StoredRun } from "@/lib/sim";

const NAV: { id: ViewId; label: string }[] = [
  { id: "overview", label: "总览" },
  { id: "sensors", label: "接入" },
  { id: "sync", label: "同步" },
  { id: "run", label: "运行" },
  { id: "algo", label: "算法" },
  { id: "scene", label: "场景" },
  { id: "archive", label: "存储" },
  { id: "eval", label: "评估" },
  { id: "help", label: "排查" },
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
  const snap = useSnap();
  const connectAll = useConsole((s) => s.connectAll);
  const startMotion = useConsole((s) => s.startMotion);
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
  let primary = { label: "接入四路", run: connectAll, disabled: snap.mode === "offline" };
  if (connected === 4 || snap.mode === "offline") {
    if (!snap.running && !snap.finished) primary = { label: "开始运动", run: startMotion, disabled: false };
    else if (snap.running && !snap.recording) primary = { label: "开始记录", run: startRecord, disabled: false };
    else if (snap.recording) primary = { label: "结束记录", run: stopRecord, disabled: false };
    else primary = { label: "查看场景", run: () => setView("scene"), disabled: false };
  }

  return (
    <div className="flex h-dvh flex-col bg-bg text-fg">
      <SimLoop />
      <header className="flex flex-wrap items-center gap-3 border-b border-line px-3 py-2 md:px-4">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs text-primary">空天信息创新研究院 · 东北大学 · 示意 V1.0</p>
          <h1 className="text-sm font-semibold leading-snug md:text-base">行人复杂运动与环境感知建模软件</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Status tone={snap.recording ? "ok" : snap.running ? "warn" : "off"}>
            {snap.taskId} · {snap.recording ? "记录中" : snap.running ? "运动中" : "待命"}
          </Status>
          <Button intent="primary" onClick={primary.run} disabled={primary.disabled}>
            {primary.label}
          </Button>
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <nav className="hidden w-36 shrink-0 flex-col gap-1 border-r border-line p-2 md:flex" aria-label="功能">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              aria-current={view === item.id ? "page" : undefined}
              className={
                view === item.id
                  ? "min-h-11 rounded-md border border-line bg-surface-2 px-3 text-left text-sm text-fg"
                  : "min-h-11 rounded-md px-3 text-left text-sm text-muted hover:bg-surface hover:text-fg"
              }
            >
              {item.label}
            </button>
          ))}
        </nav>
        <main className="min-w-0 flex-1 overflow-auto">
          <div className={view === "scene" ? "h-full" : undefined}>
            {view === "overview" ? <Overview /> : null}
            {view === "sensors" ? <SensorsView /> : null}
            {view === "sync" ? <SyncView /> : null}
            {view === "run" ? <RunView /> : null}
            {view === "algo" ? <AlgoView /> : null}
            {view === "scene" ? <SceneView /> : null}
            {view === "archive" ? <ArchiveView /> : null}
            {view === "eval" ? <EvalView /> : null}
            {view === "help" ? <HelpView /> : null}
          </div>
        </main>
      </div>
      <footer className="flex max-w-full gap-x-4 gap-y-1 overflow-x-auto border-t border-line px-3 py-2 font-mono text-xs text-muted">
        <span>时间 {fmtClock(snap.missionT)}</span>
        <span>行为 {snap.behavior}</span>
        <span>速度 {snap.speed.toFixed(2)} m/s</span>
        <span>同步 {snap.syncOk ? `${snap.syncSpreadMs.toFixed(0)} ms` : "未对齐"}</span>
        <span>融合 {snap.modules.find((m) => m.id === "fusion")?.live ? "更新" : "无"}</span>
        <span>
          {snap.tops.toFixed(1)} TOPS · {snap.memGb.toFixed(1)} GB
        </span>
      </footer>
      <nav className="flex max-w-full gap-2 overflow-x-auto border-t border-line p-2 md:hidden" aria-label="功能">
        {NAV.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setView(item.id)}
            className={
              view === item.id
                ? "min-h-11 shrink-0 rounded-md bg-primary px-3 text-sm text-bg"
                : "min-h-11 shrink-0 rounded-md border border-line px-3 text-sm text-fg"
            }
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
