import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { SiteFooter, SiteHeader } from "@/components/bc8-site-chrome";
import { Button } from "@/components/ui/button";
import { courses } from "@/lib/bc8-content";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Our Courses | BC8 Salon & Academy" },
      {
        name: "description",
        content:
          "Explore all 8 professional beauty courses at BC8 Salon & Academy — makeup, hairstyling, saree draping, flower art, nail extensions, mehendi, beauty, and salon management.",
      },
      { property: "og:title", content: "Our Courses | BC8 Salon & Academy" },
      {
        property: "og:description",
        content:
          "Explore all 8 professional beauty courses at BC8 Salon & Academy — makeup, hairstyling, saree draping, flower art, nail extensions, mehendi, beauty, and salon management.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  return (
    <main className="bg-cream text-ink">
      <SiteHeader />
      <section className="bg-ink py-20 text-cream sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">BC8 Salon & Academy</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">Our Courses</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-cream/70">
            Eight professional programs — from makeup and hairstyling to salon management — each designed to take you from beginner to career-ready.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <article key={course.slug} className="group flex flex-col border border-ink/10 bg-card shadow-luxe">
              <Link to="/courses/$slug" params={{ slug: course.slug }} className="relative block aspect-square overflow-hidden" aria-label={`View the ${course.name} course`}>
                <img
                  src={course.image}
                  alt={`${course.name} course at BC8 Salon and Academy`}
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  width={1024}
                  height={1024}
                  loading="lazy"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-serif text-3xl leading-snug">
                  <Link to="/courses/$slug" params={{ slug: course.slug }} className="transition-colors group-hover:text-clay">{course.name}</Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-7 text-ink/70">{course.teaser}</p>
                <Button asChild variant="ghost" className="mt-5 w-fit border border-gold/50 px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:bg-gold hover:text-ink">
                  <Link to="/courses/$slug" params={{ slug: course.slug }}>
                    Read more <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
