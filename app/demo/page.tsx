import type { Metadata } from "next";
import { NetGitV5Demo } from "@/components/NetGitV5Demo";

export const metadata: Metadata = {
  title: "NetGit v5.2.1 Interactive Demo — Sample Workstation Simulation",
  description:
    "Interactive Matte Charcoal & Electric Violet preview of NetGit: select IT Support, Network Engineer, or Security Audit profiles and inspect simulated Layer 1–7 telemetry, circular progress ring, and Violet Bot AI root-cause summary.",
};

export default function DemoPage() {
  return <NetGitV5Demo />;
}
