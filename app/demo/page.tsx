import type { Metadata } from "next";
import { NetGitV5Demo } from "@/components/NetGitV5Demo";

export const metadata: Metadata = {
  title: "NetGit v5.2.7 Interactive Simulation — Sample Workstation",
  description:
    "Interactive offline sample simulation of NetGit v5.2.7: explore all 4 scan categories (11 modules / 23 core checks), netdiscover topology mapping with This Device highlight, bilingual EN / മലയാളം AI Assistant, and Endpoint Security XML/HTML/PDF findings.",
};

export default function DemoPage() {
  return <NetGitV5Demo />;
}
