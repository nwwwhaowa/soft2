import { Camera, Gauge, LocateFixed, Radio } from "lucide-react";
import { CameraFeed } from "@/components/console/scene-canvas";
import { Button, Panel, Rows, Status } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { SENSOR_META, fmtClock, type SensorId } from "@/lib/sim";

const ICONS = { camera: Camera, radar: Radio, imu: Gauge, pose: LocateFixed };

export function SensorsView() {
  const snap = useSnap();
  const connect = useConsole((s) => s.connect);
  const disconnect = useConsole((s) => s.disconnect);
  const connectAll = useConsole((s) => s.connectAll);
  const offline = snap.mode === "offline";

  return (
    <div className="flex flex-col gap-4 p-3 md:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">传感器连接与数据接入</h2>
          <p className="max-w-2xl text-sm text-muted">
            先单路核对标识、接口和解析，再联合接入。只有连接成功而没有新数据时，停在这一步，不要开始融合。
          </p>
        </div>
        <Button intent="primary" onClick={connectAll} disabled={offline}>
          接入四路
        </Button>
      </div>
      {offline ? (
        <p className="rounded-md border border-accent/40 bg-accent/10 px-3 py-2 text-sm text-accent">
          正在使用离线包。实时设备已隔离，避免与同类型离线输入混合。
        </p>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="relative h-52 overflow-hidden rounded-lg border border-line bg-bg lg:col-span-2">
          <CameraFeed />
        </div>
        <Panel kicker="发布" title="解析后的示意话题" className="lg:col-span-3">
          <ul className="flex flex-col gap-2">
            {snap.sensors.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 font-mono text-xs">
                <span className="text-fg">{SENSOR_META[s.id].topic}</span>
                <Status tone={s.fresh && s.parsed ? "ok" : s.connected ? "warn" : "off"}>
                  {s.fresh && s.parsed ? "在发布" : s.connected ? s.quality : "未接入"}
                </Status>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">话题名只说明发布关系。实装名称以交付接口为准，这里不对应具体 ROS 节点。</p>
        </Panel>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {snap.sensors.map((s) => {
          const meta = SENSOR_META[s.id];
          const Icon = ICONS[s.id as SensorId];
          const done = s.fresh && s.parsed && s.timeOk && s.quality === "有效";
          return (
            <article key={s.id} className="rounded-lg border border-line bg-surface p-4">
              <header className="mb-3 flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold">{meta.name}</h3>
                    <p className="font-mono text-xs text-muted">
                      {meta.code} · {meta.iface} · {meta.endpoint}
                    </p>
                  </div>
                </div>
                <Status tone={done ? "ok" : s.connected ? "warn" : "off"}>{s.quality}</Status>
              </header>
              <Rows rows={s.rows} />
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs">
                {[
                  ["有新数据", s.fresh],
                  ["解析正确", s.parsed],
                  ["时间可解释", s.timeOk],
                  ["质量有效", s.quality === "有效"],
                ].map(([label, ok]) => (
                  <li key={String(label)} className={ok ? "text-primary" : "text-muted"}>
                    {ok ? "通过" : "未通过"} · {label}
                  </li>
                ))}
              </ul>
              <p className="mt-2 font-mono text-xs text-muted">
                时间 {s.connected ? fmtClock(s.stamp) : "—"} · 龄期 {s.age < 0 ? "—" : `${s.age.toFixed(2)} s`}
              </p>
              <div className="mt-3 flex gap-2">
                <Button className="flex-1" onClick={() => connect(s.id)} disabled={offline || s.connected}>
                  接入
                </Button>
                <Button className="flex-1" onClick={() => disconnect(s.id)} disabled={offline || !s.connected}>
                  断开
                </Button>
              </div>
            </article>
          );
        })}
      </div>
      <Panel title="物理接口">
        <p className="text-sm text-muted">
          网口核对地址与端口，RS422 核对设备路径、波特率和帧格式，USB 核对枚举与权限，脉冲核对极性、频率和时间关联。下面数值是示意配置，实装换成交付记录里的实际值。
        </p>
        <p className="mt-2 text-sm text-muted">
          惯性静止时垂直轴应接近重力，不要要求三轴都为零。雷达的无效值不能当成零速度。位姿基准失锁要在评估里剔除。
        </p>
      </Panel>
    </div>
  );
}
