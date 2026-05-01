import type { Metadata } from "next";
import ResumePortal from "@/components/ResumePortal";

export const metadata: Metadata = {
  title: "Resume | Shikshit Gupta",
  description: "Interactive resume portal for Shikshit Gupta, Senior AI Engineer.",
};

export default function ResumePage() {
  return <ResumePortal />;
}
