import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Brush, Camera, Check, Droplets, Eye, Flower2, Hand, Palette, Phone, Scissors, Sparkles, SprayCan, Waves, Wind } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SiteFooter, SiteHeader } from "@/components/bc8-site-chrome";
import { courses } from "@/lib/bc8-content";
import { courseDetails, PHONE, type CourseDetail, type CourseModule } from "@/lib/bc8-course-details";
import { courseEnrichments, type CourseEnrichment } from "@/lib/bc8-course-enrichment";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = courses.find((item) => item.slug === params.slug);
    if (!course) throw notFound();
    return { course, detail: courseEnrichments[course.slug] ?? courseDetails[course.slug] ?? null };
  },
  head: ({ loaderData }) => {
    const course = loaderData?.course;
    const title = course ? `${course.name} Course | BC8 Salon & Academy` : "Course Not Found | BC8 Salon & Academy";
    const description = loaderData?.detail?.heroText ?? course?.description ?? "Explore professional beauty courses at BC8 Salon & Academy in Kukatpally, Hyderabad.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: CoursePage,
});

const moduleIcons = {
  facial: Sparkles,
  threading: Scissors,
  waxing: Waves,
  nails: Hand,
  skin: Sparkles,
  spa: Flower2,
  basic: Brush,
  bridal: Flower2,
  party: Sparkles,
  tools: Scissors,
  finish: Wind,
  eye: Eye,
  color: Palette,
  hd: Camera,
  waterproof: Droplets,
  airbrush: SprayCan,
} as const;

function hasCourseEnrichment(detail: CourseDetail | CourseEnrichment): detail is CourseEnrichment {
  return "sections" in detail && Array.isArray(detail.sections) && "faqs" in detail && Array.isArray(detail.faqs);
}

function ModuleCard({ module: mod, index }: { module: CourseModule; index: number }) {
  const Icon = moduleIcons[mod.icon];
  return (
    <article className="flex flex-col border border-ink/10 bg-card p-7 shadow-luxe">
      <div className="flex items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold"><Icon className="size-5" aria-hidden="true" /></span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/40">Module {String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-5 font-serif text-3xl leading-snug">{mod.title}</h3>
      {mod.intro && <p className="mt-3 text-sm leading-7 text-ink/70">{mod.intro}</p>}
      <ul className="mt-5 space-y-3">
        {mod.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-sm leading-7 text-ink/80">
            <Check className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      {mod.closing && <p className="mt-5 border-t border-gold/25 pt-4 text-sm italic leading-7 text-ink/60">{mod.closing}</p>}
      <Button asChild variant="ghost" className="mt-6 w-fit border border-gold/50 px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink hover:bg-gold hover:text-ink">
        <a href={`tel:${PHONE}`}>Join today</a>
      </Button>
    </article>
  );
}

function EnquiryForm({ courseName }: { courseName: string }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="border border-gold/25 bg-ink/[0.02] p-7"
      onSubmit={(event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <h3 className="font-serif text-3xl">Join Today</h3>
      <p className="mt-2 text-sm leading-7 text-ink/60">Share your details and our team will call you about the {courseName} course.</p>
      <div className="mt-6 space-y-4">
        <Input name="name" required placeholder="Your name" aria-label="Your name" />
        <Input name="phone" required type="tel" placeholder="Phone number" aria-label="Phone number" />
        <Input name="email" type="email" placeholder="Email (optional)" aria-label="Email" />
        <Textarea name="message" rows={4} placeholder="Your message" aria-label="Your message" />
      </div>
      <Button type="submit" variant="gold" size="luxe" className="mt-6 w-full">Submit Enquiry</Button>
      {sent && <p className="mt-4 text-sm text-ink/70">Thank you — please also call {PHONE} for an immediate response.</p>}
    </form>
  );
}

function CoursePage() {
  const { course, detail } = Route.useLoaderData();

  return (
    <main className="bg-cream text-ink">
      <SiteHeader />
      <section className="grid min-h-[calc(100svh-5rem)] grid-cols-1 bg-ink text-cream lg:grid-cols-2">
        <div className="order-2 flex min-w-0 items-center px-5 py-16 sm:px-10 lg:order-1 lg:px-[max(3rem,calc((100vw-80rem)/2))]">
          <div className="min-w-0 max-w-xl">
            <Link to="/courses" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold"><ArrowLeft className="size-4" /> All courses</Link>
            <p className="mt-12 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">BC8 Salon &amp; Academy</p>
            <h1 className="mt-4 break-words font-serif text-4xl leading-tight sm:text-6xl">{detail?.heroTitle ?? course.name}</h1>
            <p className="mt-7 text-base leading-8 text-cream/70">{detail?.heroText ?? course.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="luxe" className="h-auto min-h-12 max-w-full whitespace-normal text-center leading-5"><a href={`tel:${PHONE}`}>{detail?.ctaLabel ?? "Book An Appointment"} <ArrowRight /></a></Button>
              <Button asChild variant="ink" size="luxe" className="h-auto min-h-12 max-w-full whitespace-normal text-center leading-5 border border-gold/40"><a href="/#contact">Book Free Demo Class</a></Button>
            </div>
          </div>
        </div>
        <div className="relative order-1 min-h-[52svh] overflow-hidden lg:order-2">
          <img src={course.image} alt={`${course.name} course at BC8 Salon and Academy`} className="absolute inset-0 size-full object-cover" width={1024} height={1024} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink/50 lg:to-transparent" />
        </div>
      </section>

      {detail && (
        <>
          <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Curriculum</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">What You Will Learn</h2>
            {detail.learnIntro && <p className="mt-5 max-w-3xl text-base leading-8 text-ink/70">{detail.learnIntro}</p>}
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {detail.modules.map((mod, index) => <ModuleCard key={mod.title} module={mod} index={index} />)}
            </div>
          </section>

          <section className="bg-ink py-16 text-cream sm:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
              <div>
                <h2 className="font-serif text-4xl leading-tight sm:text-5xl">{detail.whoTitle}</h2>
                <p className="mt-5 text-base leading-8 text-cream/70">{detail.whoIntro}</p>
                <ul className="mt-7 space-y-4">
                  {detail.whoBullets.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-7 text-cream/80">
                      <Check className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-gold/25 p-8">
                <h2 className="font-serif text-4xl leading-tight">{detail.whyTitle}</h2>
                <ul className="mt-7 space-y-4">
                  {detail.whyBullets.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-7 text-cream/80">
                      <Check className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="gold" size="luxe" className="mt-8"><a href={`tel:${PHONE}`}><Phone /> Call {PHONE}</a></Button>
              </div>
            </div>
          </section>

          {hasCourseEnrichment(detail) && detail.sections.length > 0 && (
            <section className="bg-background px-5 py-16 sm:px-8 sm:py-24">
              <div className="mx-auto max-w-7xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Inside the profession</p>
                <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Explore the Course in Depth</h2>
                <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
                  {detail.sections.map((contentSection, index) => (
                    <article key={contentSection.title} className="border-t border-ink/15 pt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{String(index + 1).padStart(2, "0")}</p>
                      <h3 className="mt-3 font-serif text-3xl leading-snug">{contentSection.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-ink/70">{contentSection.intro}</p>
                      <ul className="mt-5 space-y-3">
                        {contentSection.points.map((point) => (
                          <li key={point} className="flex gap-3 text-sm leading-7 text-ink/75">
                            <Check className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      {contentSection.closing && <p className="mt-5 text-sm italic leading-7 text-ink/60">{contentSection.closing}</p>}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {hasCourseEnrichment(detail) && detail.faqs.length > 0 && (
            <section className="bg-ink px-5 py-16 text-cream sm:px-8 sm:py-24">
              <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Course questions</p>
                  <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Frequently Asked Questions</h2>
                  <p className="mt-5 max-w-md text-sm leading-7 text-cream/65">Answers about the curriculum, practical learning and joining BC8 Salon &amp; Academy.</p>
                </div>
                <Accordion type="single" collapsible className="border-t border-cream/20">
                  {detail.faqs.map((faq, index) => (
                    <AccordionItem key={faq.question} value={`faq-${index}`} className="border-cream/20">
                      <AccordionTrigger className="py-5 text-left font-serif text-xl text-cream hover:no-underline hover:text-gold">{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-sm leading-7 text-cream/65">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>
          )}

          <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Enrol now</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Start your {detail.heroTitle.toLowerCase()} journey</h2>
              <p className="mt-5 max-w-lg text-base leading-8 text-ink/70">Visit us in Kukatpally, Hyderabad or call {PHONE} to book your seat and a free demo class.</p>
            </div>
            <EnquiryForm courseName={course.name} />
          </section>
        </>
      )}

      <SiteFooter />
    </main>
  );
}
