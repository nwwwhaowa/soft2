import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Panel({
  kicker,
  title,
  action,
  children,
  className,
}: {
  kicker?: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-lg border border-line bg-surface", className)}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <div className="min-w-0">
          {kicker ? <p className="font-mono text-xs text-muted">{kicker}</p> : null}
          <h2 className="text-sm font-semibold text-fg">{title}</h2>
        </div>
        {action}
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}

const intents = {
  primary: "bg-primary text-on-primary hover:bg-primary/90",
  accent: "bg-accent text-on-primary hover:bg-accent/90",
  line: "border border-line bg-surface-2 text-fg hover:border-primary/60",
  ghost: "bg-transparent text-fg hover:bg-surface-2",
  quiet: "bg-transparent text-muted hover:text-fg",
} as const;

export function Button({
  intent = "line",
  className,
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { intent?: keyof typeof intents }) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-40",
        intents[intent],
        className,
      )}
      {...props}
    />
  );
}

export function Status({
  tone,
  children,
}: {
  tone: "ok" | "warn" | "off";
  children: ReactNode;
}) {
  const cls =
    tone === "ok"
      ? "bg-primary/15 text-primary"
      : tone === "warn"
        ? "bg-accent/15 text-accent"
        : "bg-surface-2 text-muted";
  return (
    <span className={cn("inline-flex min-h-6 items-center rounded-sm px-2 font-mono text-xs", cls)}>
      {children}
    </span>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-fg">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

export const fieldClass =
  "h-11 w-full rounded-md border border-line bg-bg px-3 text-sm text-fg";

export function Rows({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-3 gap-y-2">
      {rows.map((row) => (
        <div key={row.label} className="min-w-0">
          <dt className="text-xs text-muted">{row.label}</dt>
          <dd className="truncate font-mono text-sm text-fg">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
