import { Button, Field, Panel, Status, fieldClass } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { SENSOR_META, fmtClock, type Params } from "@/lib/sim";

const FIELDS: { key: keyof Params; label: string; hint: string; step: string }[] = [
  { key: "camOffsetMs", label: "相机时间补偿 ms", hint: "相对系统时间", step: "1" },
  { key: "radarOffsetMs", label: "雷达时间补偿 ms", hint: "相对系统时间", step: "1" },
  { key: "imuOffsetMs", label: "惯导时间补偿 ms", hint: "相对系统时间", step: "1" },
  { key: "poseOffsetMs", label: "基准时间补偿 ms", hint: "相对系统时间", step: "1" },
  { key: "syncTolMs", label: "关联容许差 ms", hint: "交付配置，不是合同阈值", step: "1" },
  { key: "mountYawDeg", label: "安装航向角 °", hint: "传感器相对载体", step: "0.5" },
  { key: "cameraHz", label: "相机频率 Hz", hint: "不代表各传感器必须同频", step: "1" },
];

export function SyncView() {
  const snap = useSnap();
  const draft = useConsole((s) => s.draft);
  const applied = useConsole((s) => s.applied);
  const paramMsg = useConsole((s) => s.paramMsg);
  const setDraft = useConsole((s) => s.setDraft);
  const applyParams = useConsole((s) => s.applyParams);
  const revertParams = useConsole((s) => s.revertParams);
  const dirty = JSON.stringify(draft) !== JSON.stringify(applied);

  return (
    <div className="flex flex-col gap-4 p-3 md:p-5">
      <div>
        <h2 className="text-lg font-semibold">时间同步与在线参数</h2>
        <p className="max-w-2xl text-sm text-muted">
          不同单位或不同时钟不能直接比较。合同没有规定统一采样频率或同步误差。界面同时刷新不能代替时间覆盖检查。
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel
          kicker="多源时间"
          title={snap.syncOk ? "当前可关联" : "尚未对齐"}
          action={<Status tone={snap.syncOk ? "ok" : snap.sensors.filter((s) => s.fresh).length < 2 ? "off" : "warn"}>{snap.syncSpreadMs.toFixed(0)} ms</Status>}
        >
          <ul className="flex flex-col gap-3">
            {snap.sensors.map((s) => (
              <li key={s.id}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span>{SENSOR_META[s.id].name}</span>
                  <span className="font-mono text-xs text-muted">{s.connected ? fmtClock(s.stamp) : "无时间"}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-sm bg-bg">
                  <div
                    className={s.timeOk ? "h-full bg-primary" : "h-full bg-accent"}
                    style={{ width: s.connected ? "100%" : "8%" }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            脉冲接口：1 Hz、上升沿，{snap.pulseOk ? "已与系统时间关联" : "时间关联失效"}。容许差当前生效值 {applied.syncTolMs} ms。
          </p>
        </Panel>
        <Panel kicker="在线修改" title="先改一组，再回读生效值">
          <div className="grid gap-3 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <Field key={f.key} label={f.label} hint={`${f.hint} · 生效 ${String(applied[f.key])}`}>
                <input
                  className={fieldClass}
                  type="number"
                  step={f.step}
                  value={draft[f.key]}
                  onChange={(e) => setDraft({ [f.key]: Number(e.target.value) })}
                />
              </Field>
            ))}
          </div>
          {paramMsg ? <p className="mt-3 text-sm text-accent">{paramMsg}</p> : null}
          {dirty ? <p className="mt-2 text-sm text-muted">输入已改，尚未生效。</p> : null}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button intent="primary" onClick={applyParams} disabled={!dirty}>
              应用并回读
            </Button>
            <Button onClick={revertParams}>恢复生效配置</Button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
