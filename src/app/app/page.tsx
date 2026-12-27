import type { Metadata } from "next";
import { KinigApp } from "@/components/AppShell";

export const metadata: Metadata = { title: "Kinig" };

export default function AppPage() {
  return <KinigApp />;
}
