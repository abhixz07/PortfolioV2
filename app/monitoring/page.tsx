import type { Metadata } from "next";
import { approaches } from "@/app/portfolio-data";
import { pageMetadata } from "@/app/seo";
import ApproachPage from "@/Components/ApproachPage";

const approach = approaches.monitoring;

export const metadata: Metadata = pageMetadata({ title: approach.title, description: approach.description, path: "/monitoring" });

export default function MonitoringPage() {
  return <ApproachPage approach={approach} />;
}
