import type { Metadata } from "next";
import { approaches } from "@/app/portfolio-data";
import { pageMetadata } from "@/app/seo";
import ApproachPage from "@/Components/ApproachPage";

const approach = approaches.networking;

export const metadata: Metadata = pageMetadata({ title: approach.title, description: approach.description, path: "/networking" });

export default function NetworkingPage() {
  return <ApproachPage approach={approach} />;
}
