import { Button, Panel, Status } from "@/components/console/widgets";
import { useConsole, useSnap } from "@/lib/console-store";
import { engine, fmtClock } from "@/lib/sim";

export function RunView() {
  const snap = useSnap();
  const startMotion = useConsole((s) => s.startMotion);
  const pauseMotion = useConsole((s) => s.pauseMotion);
  const startRecord = useConsole((s) => s.startRecord);
  const stopRecord = useConsole((s) => s.stopRecord);
  const resetMission = useConsole((s) => s.resetMission);
  const loadOffline = useConsole((s) => s.loadOffline);
  const leaveOffline = useConsole((s) => s.leaveOffline);
  const setRate = useConsole((s) => s.setRate);
  const setTaskId = useConsole((s) => s.setTaskId);
  const connected = snap.sensors.filter((s) => s.connected).length;
  const closed = snap.files.some((f) => f.state === "已关闭" && f.bytes > 0);

  const steps = [
    { title: "准备任务", done: true, text: `编号 ${snap.taskId}。目的：院区步道上的轨迹、建模与可选地图显示。` },
    { title: "启动输入", done: connected === 4, text: "先保证输入链路，再启用依赖它的处理。" },
    { title: "检查质量", done: snap.sensors.every((s) => s.quality === "有效"), text: "输入不齐时，只按模块实际支持的方式运行。" },
    { title: "静置初始化", done: snap.initOk, text: "站立约 2 秒。脚本开头也包含静置段。" },
    { title: "记录与运动", done: snap.recording || snap.sampleCount > 5, text: "确认记录状态后再走。观察各结果是否持续更新。" },
    { title: "正常结束", done: closed && !snap.recording, text: "先停记录，确认文件可读，再停处理。异常退出要保留原文件。" },
  ];

  return (
    <div className="flex flex-col gap-4 p-3 md:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">实时运行与正常退出</h2>
          <p className="max-w-2xl text-sm text-muted">
            画面还在或轨迹很滑，不能证明当前结果有效。要同时看时间、质量和场景变化。
          </p>
        </div>
        <Status tone={snap.running ? "ok" : snap.finished ? "warn" : "off"}>
          {snap.mode === "offline" ? "离线" : "实时"} · {snap.running ? "运动中" : snap.finished ? "已走完" : "待命"}
        </Status>
      </div>

      {snap.mode === "offline" && snap.rate > 1 ? (
        <p className="rounded-md border border-accent/40 bg-accent/10 px-3 py-2 text-sm text-accent">
          当前 {snap.rate}× 加速回放，不能直接当成实时采集性能。
        </p>
      ) : null}

      <div className="grid gap-3 lg:grid-cols-3">
        {steps.map((step, i) => (
          <article key={step.title} className="rounded-lg border border-line bg-surface p-4">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-semibold">
                {i + 1}. {step.title}
              </h3>
              <Status tone={step.done ? "ok" : "off"}>{step.done ? "完成" : "待做"}</Status>
            </div>
            <p className="text-sm text-muted">{step.text}</p>
          </article>
        ))}
      </div>

      <Panel title="任务控制">
        <div className="mb-4 flex flex-wrap gap-3 font-mono text-sm">
          <span>任务时间 {fmtClock(snap.missionT)}</span>
          <span>进度 {Math.min(100, (snap.missionT / snap.duration) * 100).toFixed(0)}%</span>
          <span>静置 {snap.initOk ? "完成" : `${Math.min(2, snap.initHold).toFixed(1)} / 2.0 s`}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {snap.mode === "live" ? (
            <Button intent="line" onClick={() => setTaskId(`PEM-${Date.now().toString(36).toUpperCase()}`)} disabled={snap.running || snap.recording}>
              更换任务编号
            </Button>
          ) : null}
          {!snap.running ? (
            <Button intent="primary" onClick={startMotion} disabled={snap.finished || connected === 0}>
              开始运动
            </Button>
          ) : (
            <Button onClick={pauseMotion}>暂停运动</Button>
          )}
          {!snap.recording ? (
            <Button intent="accent" onClick={startRecord} disabled={connected === 0 && snap.mode !== "offline"}>
              开始记录
            </Button>
          ) : (
            <Button intent="accent" onClick={stopRecord}>
              结束记录
            </Button>
          )}
          <Button onClick={resetMission}>复位任务</Button>
          {snap.mode === "live" ? (
            <Button onClick={loadOffline}>加载离线样例</Button>
          ) : (
            <Button onClick={leaveOffline}>退出离线</Button>
          )}
        </div>
        {snap.mode === "offline" ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {[1, 2, 4].map((rate) => (
              <Button key={rate} intent={snap.rate === rate ? "primary" : "line"} onClick={() => setRate(rate)}>
                {rate}×
              </Button>
            ))}
          </div>
        ) : null}
        {connected < 4 && snap.mode === "live" ? (
          <p className="mt-3 text-sm text-muted">输入不齐。未接入的模块会显示输入不足，不要默认缺哪路都能融合。</p>
        ) : null}
        <p className="mt-3 text-xs text-muted">
          事件 {engine.events.length} 条。最新：{snap.lastEvent}
        </p>
      </Panel>
    </div>
  );
}
