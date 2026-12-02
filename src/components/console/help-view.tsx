import { Button, Status } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { engine, type FaultKey } from "@/lib/sim";

const ROWS: { phenomenon: string; check: string; action: string; fault?: FaultKey }[] = [
  {
    phenomenon: "软件无法启动",
    check: "系统与 ROS 版本、依赖、算法库和启动路径。",
    action: "保留第一条错误，按交付依赖清单修复。示意台本身不模拟启动失败。",
  },
  {
    phenomenon: "设备连接但无数据",
    check: "电源、线缆、地址、权限、端口和协议。",
    action: "恢复后确认时间持续更新。",
    fault: "radarCut",
  },
  {
    phenomenon: "数据有值但明显异常",
    check: "编码、单位、轴向、量程、外参和有效标记。",
    action: "对照协议逐字段核对，不要把无效值当零。",
    fault: "badUnit",
  },
  {
    phenomenon: "多源数据无法关联",
    check: "时钟来源、单位、偏移、脉冲同步和缺失区间。",
    action: "修正后重新初始化需要的模块。",
    fault: "timeJump",
  },
  {
    phenomenon: "算法没有输出",
    check: "必需输入、接口映射、初始化和参数。",
    action: "按算法页逐项停用或断开依赖，观察对应模块。",
  },
  {
    phenomenon: "轨迹跳变或方向异常",
    check: "时间中断、坐标轴、外参、初始化和质量。",
    action: "标记间断。不要只拧显示视角掩盖问题。",
    fault: "radarCut",
  },
  {
    phenomenon: "显示卡顿或结果滞后",
    check: "输入、处理、显示时间，以及资源和写入。",
    action: "先定位积压环节，再在允许范围内调负载。",
  },
  {
    phenomenon: "地图空白或轨迹偏移",
    check: "网络、服务、覆盖区、初值和坐标转换。",
    action: "底图和轨迹分开查。初始化后再核对起点和方向。",
    fault: "mapOffline",
  },
  {
    phenomenon: "保存失败或结果缺项",
    check: "空间、权限、记录对象和关闭过程。",
    action: "恢复可写条件后重新运行，保留失败日志。",
    fault: "diskFull",
  },
  {
    phenomenon: "重连后结果不连续",
    check: "新数据时间、算法状态和重初始化要求。",
    action: "分段保存。不要用最后一次有效位置填补中断。",
    fault: "radarCut",
  },
];

export function HelpView() {
  const snap = useSnap();
  const setFault = useConsole((s) => s.setFault);
  const clearFaults = useConsole((s) => s.clearFaults);
  const on = engine.faults;

  return (
    <div className="flex flex-col gap-4 p-3 md:p-5">
      <div>
        <h2 className="text-lg font-semibold">常见问题</h2>
        <p className="max-w-2xl text-sm text-muted">
          按连接与输入、时间与配置、算法、显示与存储的顺序排查。处理前记下现象、时间和版本，不要连续改多项参数又不留原配置。
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button intent="accent" onClick={() => setFault("radarCut", true)}>
          注入雷达中断
        </Button>
        <Button onClick={() => setFault("radarCut", false)} disabled={!on.radarCut}>
          重连雷达
        </Button>
        <Button onClick={() => setFault("timeJump", !on.timeJump)}>{on.timeJump ? "取消时间跳变" : "注入时间跳变"}</Button>
        <Button onClick={() => setFault("badUnit", !on.badUnit)}>{on.badUnit ? "恢复速度单位" : "注入单位错误"}</Button>
        <Button onClick={() => setFault("diskFull", !on.diskFull)}>{on.diskFull ? "恢复磁盘" : "注满磁盘"}</Button>
        <Button onClick={() => setFault("mapOffline", !on.mapOffline)}>{on.mapOffline ? "恢复地图服务" : "断开地图服务"}</Button>
        <Button intent="quiet" onClick={clearFaults}>
          清除注入
        </Button>
      </div>
      {snap.anomaly ? <Status tone="warn">当前现象：{snap.anomaly}</Status> : <Status tone="ok">当前没有注入异常</Status>}
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-surface text-muted">
            <tr>
              <th className="px-3 py-3 font-medium">现象</th>
              <th className="px-3 py-3 font-medium">优先检查</th>
              <th className="px-3 py-3 font-medium">处理与复核</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => {
              const hit = row.phenomenon === snap.anomaly;
              return (
                <tr key={row.phenomenon} className={hit ? "border-t border-line bg-accent/10" : "border-t border-line"}>
                  <td className="px-3 py-3 align-top text-fg">{row.phenomenon}</td>
                  <td className="px-3 py-3 align-top text-muted">{row.check}</td>
                  <td className="px-3 py-3 align-top text-muted">{row.action}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
