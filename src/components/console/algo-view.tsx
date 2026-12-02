import { Button, Panel, Rows, Status } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { MODULE_META, fmtClock } from "@/lib/sim";

export function AlgoView() {
  const snap = useSnap();
  const toggle = useConsole((s) => s.toggleModule);

  return (
    <div className="flex flex-col gap-4 p-3 md:p-5">
      <div>
        <h2 className="text-lg font-semibold">算法处理与结果检查</h2>
        <p className="max-w-2xl text-sm text-muted">
          多线程并行不等于没有数据依赖。行为类别只有静止、直行、转向、加速、减速，不要给未知编码另作解释。主界面还能点，不代表每个模块都在更新。
        </p>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {snap.modules.map((mod) => {
          const meta = MODULE_META[mod.id];
          return (
            <article key={mod.id} className="rounded-lg border border-line bg-surface p-4">
              <header className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-muted">{meta.thread}</p>
                  <h3 className="text-sm font-semibold">{meta.name}</h3>
                  <p className="text-xs text-muted">依赖 {meta.needs}</p>
                </div>
                <Status tone={mod.live ? "ok" : mod.enabled ? "warn" : "off"}>
                  {mod.live ? "更新中" : mod.enabled ? "无输出" : "未启用"}
                </Status>
              </header>
              <p className="mb-3 text-sm text-fg">{mod.blocked ?? mod.summary}</p>
              <Rows rows={mod.rows} />
              <p className="mt-2 font-mono text-xs text-muted">
                输出龄期 {mod.age < 0 ? "—" : `${mod.age.toFixed(2)} s`}
              </p>
              <Button className="mt-3" onClick={() => toggle(mod.id)}>
                {mod.enabled ? "停用该模块" : "启用该模块"}
              </Button>
            </article>
          );
        })}
      </div>
      <Panel title="没有输出时的顺序">
        <p className="text-sm text-muted">
          先看输入是否有效，再看时间、单位和坐标系，然后看初始化和参数。链路正确仍无输出时，应留下输入片段、版本、配置和日志。示意台把最近事件放在运行页，任务时间 {fmtClock(snap.streamT)}。
        </p>
      </Panel>
    </div>
  );
}
