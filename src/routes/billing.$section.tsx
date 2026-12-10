import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Construction } from "lucide-react";

import { findSection } from "@/lib/bc8-erp-nav";

export const Route = createFileRoute("/billing/$section")({
  loader: ({ params }) => {
    const found = findSection(params.section);
    if (!found) throw notFound();
    return { label: found.label, group: found.group.label };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.label ?? "Billing"} | BC8 Studio` },
      { name: "description", content: "BC8 Salon & Academy management screen." },
      { property: "og:title", content: `${loaderData?.label ?? "Billing"} | BC8 Studio` },
      { property: "og:description", content: "BC8 Salon & Academy management screen." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SectionPage,
  notFoundComponent: () => <div className="p-8">This screen does not exist. <Link to="/billing" className="text-clay underline">Go to dashboard</Link></div>,
});

function SectionPage() {
  const { label, group } = Route.useLoaderData();
  return (
    <div className="p-4 sm:p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-clay">{group}</p>
      <h1 className="mt-1 font-serif text-4xl">{label}</h1>
      <div className="mt-6 grid place-items-center rounded-2xl border border-dashed border-ink/20 bg-card px-6 py-20 text-center">
        <Construction className="size-8 text-gold" />
        <p className="mt-3 font-medium">This screen is coming next</p>
        <p className="mt-1 max-w-sm text-sm text-ink/60">The menu and layout are ready. We'll build the {label.toLowerCase()} details in the next step.</p>
      </div>
    </div>
  );
}
