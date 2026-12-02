import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button, Panel, Status } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { engine, evaluate } from "@/lib/sim";

export function EvalView() {
  const snap = useSnap();
  const runs = useConsole((s) => s.runs);
  const selectedRunId = useConsole((s) => s.selectedRunId);
  const selectRun = useConsole((s) => s.selectRun);
  const align = useConsole((s) => s.align);
  const setAlign = useConsole((s) => s.setAlign);
  const loadOffline = useConsole((s) => s.loadOffline);
  const selected = runs.find((r) => r.id === selectedRunId) ?? null;
  const samples = selected ? selected.traj : engine.samples;
  const stats = evaluate(samples, align);
  const source = selected ? `记录 ${selected.taskId}` : "当前缓冲区";

  return (
    <div className="flex flex-col gap-4 p-3 md:p-5">
      <div>
        <h2 className="text-lg font-semibold">离线数据与基准评估</h2>
        <p className="max-w-2xl text-sm text-muted">
          位姿基准用来比较融合轨迹。评估前要能对齐时间和坐标，失锁与无效样本不能当真实参考。合同没有规定定位误差或识别准确率门槛，这里的数字只帮助检查，不作为验收结论。
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button intent={!selected ? "primary" : "line"} onClick={() => selectRun(null)}>
          当前缓冲区
        </Button>
        {runs.map((run) => (
          <Button key={run.id} intent={selected?.id === run.id ? "primary" : "line"} onClick={() => selectRun(run.id)}>
            {run.taskId}
          </Button>
        ))}
        <Button onClick={loadOffline}>加载样例包</Button>
        <Button intent={align ? "accent" : "line"} onClick={() => setAlign(!align)}>
          {align ? "已消除整体平移" : "不做对齐"}
        </Button>
      </div>
      {snap.mode === "offline" ? (
        <p className="text-sm text-muted">样例包 PEM-SAMPLE-01 正在回放。重新运行前，复位或结束记录，避免覆盖上一轮输出。</p>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="水平位置" className="lg:col-span-1" kicker={source}>
          {stats ? (
            <dl className="grid grid-cols-2 gap-3">
              <div>
                <dt className="text-xs text-muted">RMSE</dt>
                <dd className="font-mono text-lg">{stats.rmse.toFixed(2)} m</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">最大</dt>
                <dd className="font-mono text-lg">{stats.max.toFixed(2)} m</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">有效样本</dt>
                <dd className="font-mono text-lg">{stats.n}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">已排除</dt>
                <dd className="font-mono text-lg">{stats.dropped}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-muted">还没有可比较的融合结果和有效基准。先运行，或加载离线包。</p>
          )}
          <p className="mt-3 text-xs text-muted">
            时间最近邻，容差在采样间隔内。{align ? `已减去平均平移 ${stats ? stats.meanShift.toFixed(2) : "0"} m，结论里必须说明对齐方法。` : "未做刚体对齐，整体偏差仍留在误差里。"}
            轨迹比较不能单独证明三维模型的几何精度。
          </p>
        </Panel>
        <Panel title="误差随时间" className="lg:col-span-2">
          <div className="h-56">
            {stats ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.series}>
                  <CartesianGrid stroke="var(--color-line)" vertical={false} />
                  <XAxis dataKey="t" stroke="var(--color-muted)" tick={{ fill: "var(--color-muted)", fontSize: 11 }} />
                  <YAxis stroke="var(--color-muted)" tick={{ fill: "var(--color-muted)", fontSize: 11 }} width={40} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-surface)",
                      border: "1px solid var(--color-line)",
                      color: "var(--color-fg)",
                    }}
                  />
                  <Line type="monotone" dataKey="err" name="水平误差 m" stroke="var(--color-accent)" dot={false} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted">无曲线</div>
            )}
          </div>
        </Panel>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted">
        <Status tone={snap.sensors.find((s) => s.id === "pose")?.quality === "有效" ? "ok" : "warn"}>
          基准 {snap.sensors.find((s) => s.id === "pose")?.quality ?? "未接入"}
        </Status>
        环境重建需要另外的参考，不在这条曲线里。
      </div>
    </div>
  );
}
