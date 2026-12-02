import { Button, Panel, Status } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { fmtClock, type StoredRun } from "@/lib/sim";

function download(run: StoredRun) {
  const blob = new Blob([JSON.stringify(run, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${run.taskId}-记录.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function ArchiveView() {
  const snap = useSnap();
  const runs = useConsole((s) => s.runs);
  const removeRun = useConsole((s) => s.removeRun);

  return (
    <div className="flex flex-col gap-4 p-3 md:p-5">
      <div>
        <h2 className="text-lg font-semibold">数据保存与运行资料</h2>
        <p className="max-w-2xl text-sm text-muted">
          合同要求同步存储特征、状态与行为、建模和融合轨迹。目录按“日期 + 任务编号”是管理建议，不是软件固定导出格式。截图不能代替数值和日志。
        </p>
      </div>
      <Panel
        kicker={`/data/pmem/${snap.taskId}/`}
        title="本次输出"
        action={
          <Status tone={snap.recording ? "ok" : snap.files.some((f) => f.state === "失败") ? "warn" : "off"}>
            {snap.recording ? "写入中" : snap.files.length ? snap.files[0]?.state ?? "空" : "未记录"}
          </Status>
        }
      >
        {snap.files.length === 0 ? (
          <p className="text-sm text-muted">还没有打开记录。原始传感器、配置和日志建议与结果一起留存。</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="text-xs text-muted">
                <tr>
                  <th className="py-2 font-medium">文件</th>
                  <th className="py-2 font-medium">字节</th>
                  <th className="py-2 font-medium">状态</th>
                  <th className="py-2 font-medium">校验示意</th>
                </tr>
              </thead>
              <tbody>
                {snap.files.map((f) => (
                  <tr key={f.name} className="border-t border-line">
                    <td className="py-2 font-mono text-xs">{f.name}</td>
                    <td className="py-2 font-mono text-xs">{f.bytes}</td>
                    <td className="py-2">{f.state}</td>
                    <td className="py-2 font-mono text-xs">{f.checksum || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {snap.recordSpan ? (
          <p className="mt-3 text-xs text-muted">
            覆盖任务时间 {fmtClock(snap.recordSpan[0])} – {fmtClock(snap.recordSpan[1])}。显示与保存应对应同一段。
          </p>
        ) : null}
        <p className="mt-2 text-xs text-muted">示意目录不会写到磁盘。导出的 JSON 才会下载。校验是 FNV 示意，不是签名。</p>
      </Panel>

      <Panel title="运行记录">
        {runs.length === 0 ? (
          <p className="text-sm text-muted">结束后会留下任务编号、时间、版本、设备、输出位置、异常和结束状态。</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {runs.map((run) => (
              <li key={run.id} className="rounded-md border border-line bg-surface-2 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-sm">{run.taskId}</p>
                    <p className="text-xs text-muted">
                      {run.mode === "offline" ? "离线" : "实时"} · {run.endState} · {run.duration.toFixed(1)} s · {run.devices || "无设备"}
                    </p>
                  </div>
                  <Status tone={run.endState === "正常结束" ? "ok" : "warn"}>{run.endState}</Status>
                </div>
                <p className="mt-2 text-xs text-muted">
                  {run.paramNote}
                  {run.anomalies.length ? ` · 异常 ${run.anomalies.length} 条` : " · 无异常注记"}
                  {run.rmse != null ? ` · 未对齐水平 RMSE ${run.rmse.toFixed(2)} m` : ""}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button onClick={() => download(run)}>导出 JSON</Button>
                  <Button intent="quiet" onClick={() => removeRun(run.id)}>
                    移除这条
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
