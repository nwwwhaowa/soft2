import { useState } from "react";
import { Button, Field, Panel, fieldClass } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { nudgeZoom, presetAbs, resetCamera, resetMapView, topCamera, type MapProvider } from "@/lib/sim";

const PROVIDERS: { id: MapProvider; label: string }[] = [
  { id: "baidu", label: "百度地图" },
  { id: "amap", label: "高德地图" },
  { id: "google", label: "谷歌地图" },
];

export function SceneView() {
  const snap = useSnap();
  const base = useConsole((s) => s.base);
  const setBase = useConsole((s) => s.setBase);
  const setMapProvider = useConsole((s) => s.setMapProvider);
  const commitAbs = useConsole((s) => s.commitAbs);
  const clearAbs = useConsole((s) => s.clearAbs);
  const [form, setForm] = useState(presetAbs());
  const [msg, setMsg] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-3 px-3 pb-4">
      <div className="flex flex-wrap gap-2">
        <Button intent={base === "map" ? "primary" : "line"} onClick={() => setBase("map")}>
          地图
        </Button>
        <Button intent={base === "world" ? "primary" : "line"} onClick={() => setBase("world")}>
          三维
        </Button>
        {base === "world" ? (
          <>
            <Button onClick={() => nudgeZoom(1.12)}>放大</Button>
            <Button onClick={() => nudgeZoom(0.9)}>缩小</Button>
            <Button onClick={topCamera}>俯视</Button>
            <Button onClick={resetCamera}>复位</Button>
          </>
        ) : (
          <Button onClick={resetMapView}>回到当前位置</Button>
        )}
      </div>
      <p className="text-sm text-muted">
        拖拽移动或旋转，滚轮缩放。视角变化不改标定和外参。重建点 {snap.cloudCount}，轨迹点 {snap.trajCount}。
      </p>
      <Panel title="地图服务">
        <div className="mb-3 flex flex-wrap gap-2">
          {PROVIDERS.map((p) => (
            <Button key={p.id} intent={snap.mapProvider === p.id ? "primary" : "line"} onClick={() => setMapProvider(p.id)}>
              {p.label}
            </Button>
          ))}
        </div>
        <p className="text-sm text-fg">服务状态：{snap.mapOnline ? "可访问" : "不可达"}</p>
        <p className="mt-2 text-xs text-muted">局部坐标不会直接当作经纬度。完成初始化后，轨迹按设定航向放到地图上。</p>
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
          <Field label="航向 °" hint="局部北相对真北">
            <input className={fieldClass} type="number" step="1" value={form.headingDeg} onChange={(e) => setForm({ ...form, headingDeg: Number(e.target.value) })} />
          </Field>
        </div>
        {msg ? <p className="mt-2 text-sm text-accent">{msg}</p> : null}
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            intent="primary"
            onClick={() => {
              const err = commitAbs(form);
              setMsg(err ?? "已写入。沿明确方向走一段，核对轨迹是否与实际一致。");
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
            填入园区坐标
          </Button>
          <Button onClick={clearAbs}>清除</Button>
        </div>
      </Panel>
    </div>
  );
}
