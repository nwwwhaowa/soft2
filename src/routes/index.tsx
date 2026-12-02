import { createFileRoute } from "@tanstack/react-router";
import { ConsoleApp } from "@/components/console/shell";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <ConsoleApp />;
}
