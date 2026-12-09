import type { Metadata } from "next";
import { NetGitV5Demo } from "@/components/NetGitV5Demo";

export const metadata: Metadata = {
  title: "NetGit v5.0.0 Interactive Demo — Sample Workstation Simulation",
  description:
    "Interactive web preview of NetGit v5.0.0 white 3D glassmorphism UI: select IT Support, Network Engineer, or Security Audit profiles and inspect simulated Layer 1–7 telemetry and AI root-cause output.",
};

export default function DemoPage() {
  return <NetGitV5Demo />;
}
