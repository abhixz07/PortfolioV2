import type { Metadata } from "next";
import { approaches } from "@/app/portfolio-data";
import { pageMetadata } from "@/app/seo";
import ApproachPage from "@/Components/ApproachPage";

const approach = approaches.security;

export const metadata: Metadata = pageMetadata({ title: approach.title, description: approach.description, path: "/security" });

export default function SecurityPage() {
  return <ApproachPage approach={approach} />;
}
