import { create } from "zustand";
import {
  defaultParams,
  engine,
  validateParams,
  type FaultKey,
  type MapProvider,
  type ModuleId,
  type Params,
  type SensorId,
  type StoredRun,
  type AbsInit,
} from "@/lib/sim";

export type ViewId =
  | "overview"
  | "sensors"
  | "sync"
  | "run"
  | "algo"
  | "scene"
  | "archive"
  | "eval"
  | "help";

interface ConsoleState {
  view: ViewId;
  base: "map" | "world";
  tick: number;
  runs: StoredRun[];
  hydrated: boolean;
  draft: Params;
  applied: Params;
  paramMsg: string | null;
  align: boolean;
  selectedRunId: string | null;
  setView: (view: ViewId) => void;
  setBase: (base: "map" | "world") => void;
  refresh: () => void;
  connect: (id: SensorId) => void;
  disconnect: (id: SensorId) => void;
  connectAll: () => void;
  toggleModule: (id: ModuleId) => void;
  startMotion: () => void;
  pauseMotion: () => void;
  startRecord: () => void;
  stopRecord: () => void;
  resetMission: () => void;
  loadOffline: () => void;
  leaveOffline: () => void;
  setRate: (rate: number) => void;
  setFault: (key: FaultKey, on: boolean) => void;
  clearFaults: () => void;
  setMapProvider: (p: MapProvider) => void;
  commitAbs: (abs: AbsInit) => string | null;
  clearAbs: () => void;
  setDraft: (patch: Partial<Params>) => void;
  applyParams: () => void;
  revertParams: () => void;
  setAlign: (on: boolean) => void;
  selectRun: (id: string | null) => void;
  removeRun: (id: string) => void;
  setTaskId: (id: string) => void;
}

function remember(run: StoredRun | null, runs: StoredRun[]) {
  if (!run) return runs;
  return [run, ...runs].slice(0, 8);
}

export const useConsole = create<ConsoleState>((set, get) => ({
  view: "overview",
  base: "map",
  tick: 0,
  runs: [],
  hydrated: false,
  draft: defaultParams(),
  applied: defaultParams(),
  paramMsg: null,
  align: false,
  selectedRunId: null,
  setView: (view) => set((s) => ({ view, tick: s.tick + 1 })),
  setBase: (base) => set((s) => ({ base, tick: s.tick + 1 })),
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
        tick: s.tick + 1,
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
      tick: s.tick + 1,
    }));
  },
  resetMission: () => {
    engine.resetMission();
    set((s) => ({ tick: s.tick + 1 }));
  },
  loadOffline: () => {
    engine.loadOffline();
    set((s) => ({ view: "run", tick: s.tick + 1 }));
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
    engine.log("地图服务已切换");
    set((s) => ({ tick: s.tick + 1 }));
  },
  commitAbs: (abs) => {
    if (abs.lat < -90 || abs.lat > 90 || abs.lon < -180 || abs.lon > 180) {
      return "经纬度超出范围。纬度在前，经度在后。";
    }
    if (abs.alt < -500 || abs.alt > 9000) return "高程超出可接受范围。";
    if (abs.headingDeg < 0 || abs.headingDeg > 360) return "初始航向应在 0–360°。";
    engine.abs = { ...abs };
    engine.log(
      `绝对位置已初始化 ${abs.lat.toFixed(5)}, ${abs.lon.toFixed(5)}，航向 ${abs.headingDeg.toFixed(1)}°`,
    );
    set((s) => ({ tick: s.tick + 1 }));
    return null;
  },
  clearAbs: () => {
    engine.abs = null;
    engine.log("已清除绝对位置初始化，轨迹回到局部解释");
    set((s) => ({ tick: s.tick + 1 }));
  },
  setDraft: (patch) => set((s) => ({ draft: { ...get().draft, ...patch }, paramMsg: null, tick: s.tick + 1 })),
  applyParams: () => {
    const draft = get().draft;
    const err = validateParams(draft);
    if (err) {
      set((s) => ({ paramMsg: err, tick: s.tick + 1 }));
      return;
    }
    engine.params = { ...draft };
    engine.log("参数已应用，并回读到生效值");
    set((s) => ({
      applied: { ...draft },
      paramMsg: "已回读生效值。输入框变化本身不代表设备已采用。",
      tick: s.tick + 1,
    }));
  },
  revertParams: () => {
    const applied = get().applied;
    engine.params = { ...applied };
    set((s) => ({ draft: { ...applied }, paramMsg: "已恢复到当前生效配置。", tick: s.tick + 1 }));
    engine.log("恢复原配置");
  },
  setAlign: (on) => set((s) => ({ align: on, tick: s.tick + 1 })),
  selectRun: (id) => set((s) => ({ selectedRunId: id, tick: s.tick + 1 })),
  removeRun: (id) =>
    set((s) => ({
      runs: get().runs.filter((r) => r.id !== id),
      selectedRunId: get().selectedRunId === id ? null : get().selectedRunId,
      tick: s.tick + 1,
    })),
  setTaskId: (id) => {
    engine.taskId = id;
    set((s) => ({ tick: s.tick + 1 }));
  },
}));

export function useSnap() {
  useConsole((s) => s.tick);
  return engine.snap();
}
