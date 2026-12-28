import React from "react";
import {
  Cloud,
  FileCheck2,
  Globe,
  Headset,
  LayoutGrid,
  Network,
  Server,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const iconMap = {
  globe: Globe,
  smartphone: Smartphone,
  "layout-grid": LayoutGrid,
  workflow: Workflow,
  network: Network,
  server: Server,
  "shield-check": ShieldCheck,
  cloud: Cloud,
  headset: Headset,
  "file-check": FileCheck2,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = iconMap[name];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
