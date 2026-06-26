import { afterItems, beforeItems } from "@/data/site";
import { SectionHeader } from "./SectionHeader";

function ListBlock({
  title,
  items,
  tone
}: {
  title: string;
  items: string[];
  tone: "before" | "after";
}) {
  const isAfter = tone === "after";

  return (
    <div className={`rounded-lg p-7 ${isAfter ? "bg-white text-easy-ink" : "bg-easy-deep text-white"}`}>
      <h3 className="text-2xl font-black">{title}</h3>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-base font-semibold leading-7">
            <span
              className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                isAfter ? "bg-easy-blue text-white" : "bg-white/[0.12] text-slate-200"
              }`}
            >
              {isAfter ? "+" : "-"}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TransformationSection() {
  return (
    <section id="transformacao" className="bg-slate-100 py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Transformação"
          title="Do improviso ao controle"
          text="O objetivo não é apenas instalar um sistema. É criar uma operação que mostre a realidade do negócio antes que o problema cresça."
          align="center"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <ListBlock title="Antes" items={beforeItems} tone="before" />
          <ListBlock title="Depois" items={afterItems} tone="after" />
        </div>
      </div>
    </section>
  );
}
