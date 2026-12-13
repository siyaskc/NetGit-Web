import type { Metadata } from "next";
import { NetGitV5Demo } from "@/components/NetGitV5Demo";

export const metadata: Metadata = {
  title: "NetGit v5.2.2 Interactive Demo — Sample Workstation Simulation",
  description:
    "Interactive offline sample simulation of NetGit v5.2.2: test Endpoint Security checks, network topology device classification, AI remediation guidance, and Layer 1–7 telemetry.",
};

export default function DemoPage() {
  return <NetGitV5Demo />;
}
