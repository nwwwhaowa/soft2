import { useState } from "react";
import { SceneCanvas } from "@/components/console/scene-canvas";
import { Button, Field, Panel, Status, fieldClass } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { nudgeZoom, presetAbs, resetCamera, resetMapView, topCamera, type MapProvider } from "@/lib/sim";

const PROVIDERS: { id: MapProvider; label: string }[] = [
  { id: "baidu", label: "百度" },
  { id: "amap", label: "高德" },
  { id: "google", label: "谷歌" },
];

export function SceneView() {
  const snap = useSnap();
  const setMapProvider = useConsole((s) => s.setMapProvider);
  const commitAbs = useConsole((s) => s.commitAbs);
  const clearAbs = useConsole((s) => s.clearAbs);
  const [tab, setTab] = useState<"world" | "map">("world");
  const [form, setForm] = useState(presetAbs());
  const [msg, setMsg] = useState<string | null>(null);

  return (
    <div className="flex h-full min-h-96 flex-col gap-3 p-3 md:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold">轨迹、环境与商业地图</h2>
          <p className="text-sm text-muted">旋转和缩放只改观察，不改标定、坐标或数据尺度。</p>
        </div>
        <div className="flex gap-2">
          <Button intent={tab === "world" ? "primary" : "line"} onClick={() => setTab("world")}>
            三维场景
          </Button>
          <Button intent={tab === "map" ? "primary" : "line"} onClick={() => setTab("map")}>
            商业地图
          </Button>
        </div>
      </div>
      <div className="relative min-h-80 flex-1 overflow-hidden rounded-lg border border-line bg-bg">
        <SceneCanvas mode={tab} className="absolute inset-0 h-full w-full touch-none" />
        <div className="pointer-events-none absolute left-3 top-3 max-w-[16rem] rounded-sm bg-bg/85 px-2 py-1 text-xs text-muted">
          {tab === "world"
            ? "局部轨迹。拖拽旋转，滚轮缩放。"
            : snap.abs
              ? "已初始化，可按绝对位置阅读地图轨迹。"
              : "初始化前只能看相对运动，不能当成绝对位置。"}
        </div>
        <div className="pointer-events-none absolute bottom-3 right-3 rounded-sm bg-bg/85 px-2 py-1 font-mono text-xs text-fg">
          点 {snap.cloudCount} · 轨迹 {snap.trajCount}
        </div>
      </div>
      {tab === "world" ? (
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => nudgeZoom(1.12)}>放大</Button>
          <Button onClick={() => nudgeZoom(0.9)}>缩小</Button>
          <Button onClick={topCamera}>俯视</Button>
          <Button onClick={resetCamera}>复位视角</Button>
          <Status tone="off">实线融合 · 虚线基准</Status>
        </div>
      ) : (
        <div className="grid gap-3 lg:grid-cols-2">
          <Panel title="地图服务" kicker="示意底图，不访问外网">
            <div className="mb-3 flex flex-wrap gap-2">
              {PROVIDERS.map((p) => (
                <Button key={p.id} intent={snap.mapProvider === p.id ? "primary" : "line"} onClick={() => setMapProvider(p.id)}>
                  {p.label}
                </Button>
              ))}
              <Button onClick={resetMapView}>复位地图</Button>
            </div>
            <p className="text-sm text-muted">
              密钥和可用区域按交付环境配置。这里用服务风格画任务区，底图能出现不代表定位已经验证。未做
              BD-09 / GCJ-02 转换，实装应换成交付方案里的坐标关系。
            </p>
            <p className="mt-2 text-sm text-fg">
              服务状态：{snap.mapOnline ? "示意访问正常" : "不可达"}
            </p>
          </Panel>
          <Panel title="绝对位置初始化">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="纬度 °" hint="在前">
                <input className={fieldClass} type="number" step="0.0001" value={form.lat} onChange={(e) => setForm({ ...form, lat: Number(e.target.value) })} />
              </Field>
              <Field label="经度 °" hint="在后">
                <input className={fieldClass} type="number" step="0.0001" value={form.lon} onChange={(e) => setForm({ ...form, lon: Number(e.target.value) })} />
              </Field>
              <Field label="高程 m">
                <input className={fieldClass} type="number" step="0.1" value={form.alt} onChange={(e) => setForm({ ...form, alt: Number(e.target.value) })} />
              </Field>
              <Field label="局部 +Y 相对真北 °" hint="0 表示与地图北一致">
                <input className={fieldClass} type="number" step="1" value={form.headingDeg} onChange={(e) => setForm({ ...form, headingDeg: Number(e.target.value) })} />
              </Field>
            </div>
            {msg ? <p className="mt-2 text-sm text-accent">{msg}</p> : null}
            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                intent="primary"
                onClick={() => {
                  const err = commitAbs(form);
                  setMsg(err ?? "初始化已写入。请沿明确方向走一段，核对地图轨迹方向。");
                }}
              >
                写入初始化
              </Button>
              <Button
                onClick={() => {
                  setForm(presetAbs());
                  setMsg(null);
                }}
              >
                填入院区示意坐标
              </Button>
              <Button onClick={clearAbs}>清除初始化</Button>
            </div>
          </Panel>
        </div>
      )}
    </div>
  );
}
