import { SceneCanvas } from "@/components/console/scene-canvas";
import { Button, Panel, Status } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { fmtClock } from "@/lib/sim";

const FLOW = ["接收与解析", "时间关联", "算法处理", "轨迹与环境", "显示和存储"];

export function Overview() {
  const snap = useSnap();
  const setView = useConsole((s) => s.setView);
  const connected = snap.sensors.filter((s) => s.connected).length;
  const stage =
    snap.files.some((f) => f.bytes > 0) || snap.recording
      ? 4
      : snap.trajCount > 8
        ? 3
        : snap.modules.some((m) => m.live)
          ? 2
          : snap.syncOk
            ? 1
            : connected
              ? 0
              : -1;

  const checks = [
    { ok: connected === 4 && snap.sensors.every((s) => s.fresh), label: "四路数据有效", view: "sensors" as const },
    { ok: snap.syncOk, label: "时间可关联", view: "sync" as const },
    { ok: snap.initOk, label: "静置初始化", view: "run" as const },
    { ok: snap.running || snap.sampleCount > 10, label: "运动过程有输出", view: "algo" as const },
    { ok: snap.recording || snap.files.some((f) => f.state === "已关闭" && f.bytes > 0), label: "结果已存储", view: "archive" as const },
    { ok: Boolean(snap.abs), label: "绝对位置已初始化", view: "scene" as const },
  ];

  return (
    <div className="flex flex-col gap-4 p-3 md:p-5">
      <p className="max-w-3xl text-sm text-muted">
        本示意台按使用说明复现操作流程和数据关系。传感器与算法输出由院区步道场景驱动，用于熟悉流程和验收演示，不代替
        Linux（ROS）实机进程，也不代表合同里的误差或时延合格线。
      </p>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="relative h-80 overflow-hidden rounded-lg border border-line bg-bg md:h-96">
            <SceneCanvas mode="world" interactive className="h-full w-full touch-none" />
            <div className="pointer-events-none absolute left-3 top-3 rounded-sm bg-bg/80 px-2 py-1 font-mono text-xs text-muted">
              局部 ENU · 拖拽旋转 · 滚轮缩放
            </div>
            <div className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-bg/80 px-2 py-1 font-mono text-xs text-fg">
              {fmtClock(snap.missionT)} · {snap.behavior} · {snap.speed.toFixed(2)} m/s
            </div>
          </div>
        </div>
        <Panel kicker="一次完整运行" title="当前还缺什么" className="lg:col-span-2">
          <ul className="flex flex-col gap-2">
            {checks.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => setView(item.view)}
                  className="flex min-h-11 w-full items-center justify-between gap-3 rounded-md border border-line bg-surface-2 px-3 text-left text-sm"
                >
                  <span>{item.label}</span>
                  <Status tone={item.ok ? "ok" : "off"}>{item.ok ? "已满足" : "未完成"}</Status>
                </button>
              </li>
            ))}
          </ul>
          <Button intent="primary" className="mt-4 w-full" onClick={() => setView(checks.find((c) => !c.ok)?.view ?? "scene")}>
            继续下一步
          </Button>
        </Panel>
      </div>

      <ol className="grid gap-2 sm:grid-cols-5">
        {FLOW.map((name, i) => (
          <li
            key={name}
            className={
              i === stage
                ? "rounded-md border border-primary bg-primary/10 px-3 py-2 text-sm text-fg"
                : "rounded-md border border-line bg-surface px-3 py-2 text-sm text-muted"
            }
          >
            <span className="font-mono text-xs">0{i + 1}</span>
            <p>{name}</p>
          </li>
        ))}
      </ol>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel kicker="平台约束" title="硬件需求是上限，不是合格阈值">
          <dl className="grid grid-cols-2 gap-3">
            <div>
              <dt className="text-xs text-muted">示意算力</dt>
              <dd className="font-mono text-lg text-fg">{snap.tops.toFixed(1)} / 21 TOPS</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">示意内存</dt>
              <dd className="font-mono text-lg text-fg">{snap.memGb.toFixed(1)} / 16 GB</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-muted">
            接口覆盖网口、RS422、USB 与脉冲。源码语言和注释率见正式验收材料，不在本操作台里检查。
          </p>
        </Panel>
        <Panel kicker="功能关系" title="不等于进程或 ROS 节点划分">
          <p className="text-sm text-muted">
            数据经接收、解析、时间关联后进入特征、状态、行为、建模和融合。位姿基准只用于评估。商业地图上的绝对轨迹要先完成位置初始化。
          </p>
          <p className="mt-3 font-mono text-xs text-fg">最近事件 · {snap.lastEvent}</p>
        </Panel>
      </div>

      <details className="rounded-lg border border-line bg-surface">
        <summary className="px-4 py-3 text-sm font-semibold">合同条款与本说明的对应</summary>
        <div className="overflow-x-auto px-4 pb-4">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="py-2 font-medium">合同依据</th>
                <th className="py-2 font-medium">在示意台中看</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["第一条 1 与第二条 1", "接入、同步、在线参数、异常与重连"],
                ["第一条 2", "五个处理模块并行，实时运行"],
                ["第一条 3", "显示、存储、位姿基准评估"],
                ["第一条 4", "旋转缩放、商业地图、绝对位置"],
                ["第一条 5 与第二条", "运行环境说明与资源上限"],
                ["第三条与第六条", "离线样例包；本台对应使用说明的操作对象"],
              ].map(([a, b]) => (
                <tr key={a} className="border-t border-line">
                  <td className="py-2 pr-4 text-fg">{a}</td>
                  <td className="py-2 text-muted">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
