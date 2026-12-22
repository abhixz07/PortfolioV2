import { CheckCircle2 } from "lucide-react";
import type { Approach } from "@/app/portfolio-data";
import AccentTitle from "./AccentTitle";
import DetailMotion from "./DetailMotion";
import { GlassLink } from "./GlassTransition";
import SystemDesign from "./SystemDesign";

export default function ApproachPage({ approach }: { approach: Approach }) {
  return (
    <main className="reference-detail wrap pt-6 pb-16 sm:pt-9 sm:pb-20">
      <GlassLink data-back href="/#approach" className="mb-5 inline-flex min-h-11 items-center font-medium text-accent hover:underline">Back to portfolio</GlassLink>
      <header className="mb-6 max-w-[68ch]">
        <h1 className="text-[clamp(2rem,5.5vw,3.5rem)]"><AccentTitle text={approach.title} /></h1>
        <p className="mt-3 text-muted">{approach.intro}</p>
      </header>
      <dl className="grid gap-3 sm:grid-cols-2">
        {approach.cards.map(({ title, description }) => (
          <div key={title} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
            <dt className="font-display font-semibold">{title}</dt>
            <dd className="mt-2 text-muted">{description}</dd>
          </div>
        ))}
      </dl>
      <SystemDesign flow={approach.flow} />
      <section className="mt-9">
        <h2 className="mb-3.5 text-[1.375rem]">What I check</h2>
        <ul className="grid gap-2.5">
          {approach.checklist.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl border border-line bg-surface px-4 py-3.5">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" /> {item}
            </li>
          ))}
        </ul>
      </section>
      <DetailMotion />
    </main>
  );
}
