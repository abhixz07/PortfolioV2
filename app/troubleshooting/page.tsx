import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import DetailMotion from "@/Components/DetailMotion";
import { GlassLink } from "@/Components/GlassTransition";
import { incidents } from "@/app/portfolio-data";
import { Activity, Lightbulb, Lock, Unplug, Wrench } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Troubleshooting playbooks",
  description: "How to work through link flaps, packet loss and VPN tunnel failures.",
  path: "/troubleshooting",
});

const icons = { "link-flap": Unplug, "packet-loss": Activity, "tunnel-down": Lock } as const;

export default function TroubleshootingPage() {
  return (
    <main className="reference-detail wrap pt-6 pb-16 sm:pt-9 sm:pb-20">
      <GlassLink data-back href="/#troubleshooting" className="mb-5 inline-flex min-h-11 items-center gap-2 font-medium text-accent hover:underline">
        Back to portfolio
      </GlassLink>
      <header className="mb-8 max-w-[70ch]">
        <h1 className="text-[clamp(2rem,5.5vw,3.5rem)]">Troubleshooting <em className="accent-word">playbooks</em></h1>
        <p className="mt-3 text-muted">Three common network faults and the order I check things in.</p>
      </header>
      <div className="max-w-4xl space-y-5 sm:space-y-7">
        {incidents.map(({ id, title, symptom, checks, lesson }) => {
          const Icon = icons[id];
          return (
            <article key={id} aria-labelledby={id} className="rounded-2xl border border-line bg-surface p-4 shadow-sm transition-shadow hover:shadow-md sm:p-6">
              <h2 id={id} className="flex items-start gap-3 text-xl sm:text-2xl">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent sm:size-6" />
                {title}
              </h2>
              <p className="mt-3 text-muted">{symptom}</p>
              <div className="mt-5 rounded-xl border border-line border-l-4 border-l-accent bg-page p-3 sm:p-4">
                <h3 className="flex items-center gap-2 text-base">
                  <Wrench aria-hidden="true" className="size-4 text-accent" />
                  What I check
                </h3>
                <p className="mt-2">{checks}</p>
              </div>
              <div className="mt-4">
                <h3 className="flex items-center gap-2 text-base">
                  <Lightbulb aria-hidden="true" className="size-4 text-accent" />
                  Takeaway
                </h3>
                <p className="mt-2 text-muted">{lesson}</p>
              </div>
            </article>
          );
        })}
      </div>
      <DetailMotion />
    </main>
  );
}
