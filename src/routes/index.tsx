import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BriefcaseBusiness, GraduationCap, Instagram, Sparkles, Star, Users } from "lucide-react";

import academyImage from "@/assets/bc8-academy.jpg";
import galleryImage from "@/assets/bc8-gallery.jpg";
import heroImage from "@/assets/bc8-hero.jpg";
import hairCourseImage from "@/assets/course-hairstyling.jpg";
import makeupCourseImage from "@/assets/course-makeup.jpg";
import { SiteFooter, SiteHeader } from "@/components/bc8-site-chrome";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { courses } from "@/lib/bc8-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BC8 Salon & Academy | Best Makeup Academy in Hyderabad" },
      { name: "description", content: "Explore professional makeup and beauty training, bridal services, and salon appointments at BC8 Salon & Academy in Kukatpally, Hyderabad." },
      { property: "og:title", content: "BC8 Salon & Academy | Best Makeup Academy in Hyderabad" },
      { property: "og:description", content: "Professional makeup and beauty training, bridal services, and salon appointments in Kukatpally, Hyderabad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const careerFeatures = [
  { title: "Basic to Advanced Makeup Training", detail: "Develop your makeup skills step by step, from the fundamentals to advanced applications.", icon: GraduationCap },
  { title: "Practical Learning Experience", detail: "Understand products, tools, and application techniques through hands-on practice.", icon: Sparkles },
  { title: "Professional Guidance", detail: "Receive guidance during practice and learn where your technique can improve.", icon: Users },
  { title: "Certification Support", detail: "Contact our team to understand applicable certification and course completion requirements.", icon: Award },
  { title: "Career and Job Assistance", detail: "Explore career opportunities and possible pathways in the beauty industry.", icon: BriefcaseBusiness },
  { title: "Skill Development", detail: "Work on creativity, patience, attention to detail, and professional confidence.", icon: Star },
];

const whyChoose = [
  { title: "Certified Trainers", detail: "learn from industry experts with real-world knowledge and teaching experience", icon: Award },
  { title: "Hands-On Practical Training", detail: "practice on models with professional tools and real products from day one", icon: Sparkles },
  { title: "Internationally Recognized Certifications", detail: "ISO and BC8 certifications accepted worldwide, opening doors in India and abroad", icon: GraduationCap },
];

const reviews = [
  { name: "Pranavi", quote: "Review available on Google." },
  { name: "Vijay", quote: "Review available on Google." },
  { name: "Lovely Smiley714", quote: "Review available on Google." },
];

const faqItems = [
  { question: "Which is the best makeup academy in Hyderabad?", answer: "BC8 Salon & Academy offers makeup and hair dressing training for aspiring beauty professionals in Hyderabad. Students can develop their skills through practical learning, professional guidance and structured training." },
  { question: "What is included in a bridal makeup course in Hyderabad?", answer: "A bridal makeup course can cover skin preparation, foundation application, eye makeup, contouring, highlighting, lip makeup and bridal finishing techniques. Practical sessions help students understand different bridal makeup requirements." },
  { question: "Can beginners join a makeup training institute in Hyderabad?", answer: "Yes. Beginners interested in makeup artistry can explore suitable training programmes. Learning basic techniques first can help them gradually develop advanced makeup skills." },
  { question: "How long does it take to learn professional makeup?", answer: "The duration depends on the selected course, training schedule and learning level. Contact BC8 Salon & Academy for details about available batches and course duration." },
  { question: "Does BC8 Salon & Academy offer bridal makeup training?", answer: "BC8 Salon & Academy offers makeup training for aspiring beauty professionals. Contact the academy to confirm the available bridal makeup modules and course details." },
  { question: "Will I receive a certificate after completing the course?", answer: "BC8 Salon & Academy provides certification support. Contact the academy to understand the certification type, eligibility and course completion requirements." },
  { question: "Can I become a freelance makeup artist after training?", answer: "Yes. After developing suitable makeup skills and gaining practical experience, you can explore freelance makeup opportunities. Building a portfolio and providing quality services can help you grow professionally." },
  { question: "Does BC8 Salon & Academy offer hair dressing courses?", answer: "Yes. BC8 Salon & Academy offers hair dressing training alongside makeup courses. Contact the academy to learn about available programmes and training details." },
  { question: "What should I consider before joining a makeup institute?", answer: "Consider the course syllabus, practical training, faculty guidance, duration, fees, certification and career assistance. Comparing these details can help you select a suitable academy." },
  { question: "How can I enrol at BC8 Salon & Academy?", answer: "You can contact BC8 Salon & Academy through phone or WhatsApp. Our team can guide you regarding available courses, fees, batches and admission procedures." },
];

const makeupTopics = [
  { title: "Understanding Makeup Products", detail: "Learn about different makeup products, their uses and applications." },
  { title: "Skin Preparation", detail: "Understand the importance of preparing skin before applying makeup." },
  { title: "Foundation Application", detail: "Learn about foundation selection, blending and base preparation." },
  { title: "Concealer Techniques", detail: "Understand how to apply concealer for a smoother makeup finish." },
  { title: "Eye Makeup", detail: "Explore different eye makeup styles and application techniques." },
  { title: "Eyebrow Grooming", detail: "Understand eyebrow shaping and defining techniques." },
  { title: "Contouring and Highlighting", detail: "Learn how to enhance facial features using makeup." },
  { title: "Lip Makeup", detail: "Understand lip preparation, colour selection and application." },
  { title: "Makeup Finishing", detail: "Learn how to create a balanced and polished overall appearance." },
];

const bridalTopics = [
  "Understand different bridal makeup requirements",
  "Prepare the skin before makeup application",
  "Select suitable foundation and base products",
  "Learn traditional bridal makeup techniques",
  "Create different eye makeup looks",
  "Understand contouring and highlighting",
  "Practise eyebrow and lip makeup",
  "Learn blending and finishing techniques",
  "Understand how to create a balanced bridal appearance",
];

const hairTopics = [
  "Basic hair care and maintenance",
  "Hair preparation techniques",
  "Professional hairstyling methods",
  "Different hair styling tools",
  "Hair sectioning and handling",
  "Styling for different occasions",
  "Basic to advanced hairstyling techniques",
];

const suitableLearners = [
  "Beginners who want to learn professional makeup",
  "Students interested in the beauty and fashion industry",
  "Individuals planning to become bridal makeup artists",
  "Salon professionals looking to improve their makeup skills",
  "Aspiring freelance makeup artists",
  "Individuals planning to start their own beauty business",
  "People interested in professional hair and makeup techniques",
];

const careerPaths = [
  "Professional Makeup Artist",
  "Bridal Makeup Artist",
  "Freelance Makeup Artist",
  "Salon Makeup Professional",
  "Makeup Business Owner",
  "Fashion and Photography Makeup Artist",
];

const learningJourney = [
  { title: "Choose the Right Makeup Academy", detail: "Research academies and compare training, practical sessions, course details, and certification information." },
  { title: "Learn the Fundamentals", detail: "Start with makeup products, skin preparation, and basic application techniques." },
  { title: "Practise Different Makeup Looks", detail: "Regular practice helps improve application and prepares you for different occasions." },
  { title: "Develop Your Portfolio", detail: "Capture quality photographs of practice sessions and completed looks." },
  { title: "Improve Your Professional Skills", detail: "Build communication, time management, and client-understanding skills alongside technical knowledge." },
  { title: "Explore Career Opportunities", detail: "As your skills grow, explore salons, bridal studios, freelance services, and other beauty-industry opportunities." },
];

const salonServices = [
  { title: "Permanent Makeup (PMU)", detail: "Eyebrow microblading / microshading and lip colouring — long-lasting, smudge-proof results.", image: courses.find((course) => course.slug === "permanent-makeup")?.image ?? academyImage },
  { title: "BB Glow Skin Treatment", detail: "Instant brightening, even skin tone, smooth & radiant long-lasting glow.", image: courses.find((course) => course.slug === "beauty")?.image ?? academyImage },
  { title: "Tattoo", detail: "Custom, artistic & personalized tattoos with hygienic, safe procedures.", image: courses.find((course) => course.slug === "tattoo")?.image ?? academyImage },
  { title: "Men's Hairdressing", detail: "Hair cuts, fade cuts, beard styling, colouring and hair treatments (Spa, Keratin, Botox).", image: courses.find((course) => course.slug === "mens-hairdressing")?.image ?? academyImage },
  { title: "Bridal & Party Makeup", detail: "Makeup for weddings, celebrations, and special occasions.", image: makeupCourseImage },
  { title: "Hair Styling", detail: "Polished hairstyles for bridal, party, and event looks.", image: hairCourseImage },
  { title: "Saree Draping", detail: "Traditional and contemporary draping for your occasion.", image: courses.find((course) => course.slug === "saree-draping")?.image ?? academyImage },
  { title: "Nail Extensions", detail: "Nail extensions and designs for a finished look.", image: courses.find((course) => course.slug === "nail-extensions")?.image ?? academyImage },
  { title: "Mehendi", detail: "Decorative henna artistry for weddings and celebrations.", image: courses.find((course) => course.slug === "mehendi")?.image ?? academyImage },
  { title: "Skin & Spa Treatments", detail: "Beauty and skin services tailored to your needs.", image: courses.find((course) => course.slug === "beauty")?.image ?? academyImage },
];

const heroSlides = [
  { image: heroImage, position: "object-[center_22%]" },
  { image: makeupCourseImage, position: "object-center" },
  { image: academyImage, position: "object-center" },
  { image: hairCourseImage, position: "object-center" },
];

const galleryImages = [
  { image: galleryImage, alt: "Beauty work created at BC8 Salon & Academy" },
  { image: academyImage, alt: "A makeup training session at BC8 Academy" },
  ...courses.map((course) => ({ image: course.image, alt: `${course.name} work at BC8 Academy` })),
];

function Index() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [enquiryType, setEnquiryType] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="bg-cream text-ink">
      <SiteHeader />

      <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-end overflow-hidden bg-ink text-cream">
        <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt=""
              width={1408}
              height={1600}
              fetchPriority={index === 0 ? "high" : "auto"}
              className={`hero-slide absolute inset-0 size-full object-cover transition-opacity duration-1000 ease-in-out ${slide.position} ${activeHeroSlide === index ? "hero-image-drift opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/10 lg:bg-gradient-to-r lg:from-ink lg:via-ink/60 lg:to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20 lg:pb-24">
          <div className="max-w-3xl">
            <p className="rise mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Salon artistry · Professional academy</p>
            <h1 className="rise font-serif text-5xl leading-[0.95] [animation-delay:80ms] sm:text-7xl lg:text-8xl">Best Makeup Academy in Hyderabad <span className="italic text-gold">– BC8 Salon &amp; Academy</span></h1>
            <p className="rise mt-7 max-w-2xl text-sm leading-7 text-cream/75 [animation-delay:160ms] sm:text-base">Are you looking for the best makeup academy in Hyderabad to start your career in the beauty industry? BC8 Salon &amp; Academy offers professional beauty and makeup training for aspiring makeup artists. We focus on practical learning, professional techniques and skill development. Whether you are a beginner or want to improve your existing skills, our training programmes help you develop your creativity and confidence. Start your journey towards becoming a professional makeup artist with the right guidance and training at BC8 Salon &amp; Academy.</p>
            <p className="rise mt-4 font-serif text-2xl italic text-gold [animation-delay:200ms]">Build Your Beauty Career with Professional Training!</p>
            <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:240ms]"><Button asChild variant="gold" size="luxe"><a href="#contact" onClick={() => setEnquiryType("academy")}>Enquire Now <ArrowRight /></a></Button><Button asChild variant="editorial" size="luxe" className="border-cream/60 text-cream hover:bg-cream hover:text-ink"><a href="#courses">Explore Our Courses</a></Button><a href="#contact" onClick={() => setEnquiryType("salon")} className="inline-flex items-center gap-2 px-2 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-cream/80 transition-colors hover:text-gold">Book a Salon Service <ArrowRight className="size-4" /></a></div>
            <div className="rise mt-8 flex items-center gap-2 [animation-delay:320ms]" role="group" aria-label="Choose hero photo">
              {heroSlides.map((slide, index) => (
                <Button
                  key={slide.image}
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Show hero photo ${index + 1}`}
                  aria-pressed={activeHeroSlide === index}
                  onClick={() => setActiveHeroSlide(index)}
                  className="size-8 rounded-full p-0 hover:bg-cream/10"
                >
                  <span className={`size-2 rounded-full transition-colors ${activeHeroSlide === index ? "bg-gold" : "bg-cream/50"}`} />
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="salon-services" className="bg-background px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">For your special moments</p><h2 className="mt-3 font-serif text-4xl sm:text-6xl">Salon Services</h2></div><p className="max-w-lg text-sm leading-7 text-ink/65">From bridal makeovers to beauty and occasion styling, our salon team is here for your next special moment.</p></div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {salonServices.map((service, index) => <article key={service.title} className="group">
              <a href="#contact" onClick={() => setEnquiryType("salon")} className="block overflow-hidden bg-ink" aria-label={`Book ${service.title}`}>
                <div className="image-lift aspect-[4/3] overflow-hidden"><img src={service.image} alt={`${service.title} at BC8 Salon`} loading="lazy" width={1024} height={1024} className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></div>
              </a>
              <div className="mt-4 flex items-center justify-between border-b border-ink/15 pb-3"><span className="text-xs font-semibold text-gold">{String(index + 1).padStart(2, "0")}</span><span className="text-[10px] uppercase tracking-[0.16em] text-ink/45">Salon</span></div>
              <h3 className="mt-4 font-serif text-3xl">{service.title}</h3><p className="mt-2 text-sm leading-6 text-ink/65">{service.detail}</p>
              <a href="#contact" onClick={() => setEnquiryType("salon")} className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-clay transition-colors hover:text-gold">Book Service <ArrowRight className="size-4" /></a>
            </article>)}
          </div>
        </div>
      </section>

      <section id="courses" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">BC8 Academy</p><h2 className="mt-3 font-serif text-4xl sm:text-6xl">Professional Courses</h2></div><Button asChild variant="editorial" size="luxe"><a href="#contact" onClick={() => setEnquiryType("academy")}>Book a Free Demo Class <ArrowRight /></a></Button></div>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {courses.map((course, index) => (
              <article key={course.slug} className={`group ${index % 2 === 1 ? "lg:mt-10" : ""}`}>
                <Link to="/courses/$slug" params={{ slug: course.slug }} className="block overflow-hidden bg-ink" aria-label={`View ${course.name} course`}>
                  <div className="image-lift aspect-[4/5] overflow-hidden"><img src={course.image} alt={`${course.name} course at BC8 Academy`} loading="lazy" width={1024} height={1024} className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></div>
                </Link>
                <div className="mt-5 flex items-center justify-between border-b border-ink/15 pb-3"><span className="text-xs font-semibold text-gold">{String(index + 1).padStart(2, "0")}</span><span className="text-[10px] uppercase tracking-[0.16em] text-ink/45">Course</span></div>
                <h3 className="mt-4 font-serif text-3xl">{course.name}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/65">{course.description}</p>
                <Link to="/courses/$slug" params={{ slug: course.slug }} className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-clay transition-colors hover:text-gold">View Course <ArrowRight className="size-4" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="makeup-training" className="bg-background px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">Professional Makeup Courses in Hyderabad</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">What Will You Learn During Makeup Training?</h2>
            <p className="mt-6 text-sm leading-7 text-ink/65">Professional makeup training introduces students to different aspects of makeup application. The learning process can cover the following areas. With regular practice, students can improve their application techniques and develop their own creative approach.</p>
          </div>
          <div className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {makeupTopics.map((topic, index) => <article key={topic.title} className="border-t border-ink/15 py-6"><div className="flex items-baseline gap-4"><span className="text-xs font-semibold text-gold">{String(index + 1).padStart(2, "0")}</span><h3 className="font-serif text-2xl">{topic.title}</h3></div><p className="mt-3 pl-8 text-sm leading-6 text-ink/65">{topic.detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-cream sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <article>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Wedding artistry</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Bridal Makeup Course in Hyderabad</h2>
            <p className="mt-6 text-sm leading-7 text-cream/70">Bridal makeup is an important part of the wedding beauty industry. Every bride wants a makeup look that complements her outfit, skin tone and personal style. Professional bridal makeup artists need creativity, technical knowledge and attention to detail. At BC8 Salon &amp; Academy, students can develop their makeup knowledge through practical learning and professional guidance.</p>
            <h3 className="mt-9 font-serif text-2xl">What Does Bridal Makeup Training Cover?</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {bridalTopics.map((topic) => <li key={topic} className="flex gap-3 text-sm leading-6 text-cream/75"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />{topic}</li>)}
            </ul>
            <p className="mt-7 text-sm leading-7 text-cream/60">A bridal makeup artist considers the bride's preferences, outfit, occasion, lighting and photography. Regular practice can improve speed, precision and creativity, and help you explore bridal studios, salons, freelance makeup and wedding assignments.</p>
          </article>
          <article className="border-t border-cream/20 pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Hair artistry</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Hair Dressing Courses at BC8 Salon &amp; Academy</h2>
            <p className="mt-6 text-sm leading-7 text-cream/70">Makeup and hairstyling are closely connected in the professional beauty industry. A complete beauty look often requires suitable hairstyling along with makeup application. BC8 Salon &amp; Academy also provides hair dressing courses for individuals interested in professional hairstyling.</p>
            <h3 className="mt-9 font-serif text-2xl">What Can You Learn in Hair Dressing Training?</h3>
            <ul className="mt-5 space-y-3">
              {hairTopics.map((topic) => <li key={topic} className="flex gap-3 text-sm leading-6 text-cream/75"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />{topic}</li>)}
            </ul>
            <p className="mt-7 text-sm leading-7 text-cream/60">Learning makeup and hairstyling can help you explore a wider range of services in the beauty industry.</p>
            <Link to="/courses/$slug" params={{ slug: "hairstyling" }} className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold hover:text-cream">Explore Hairstyling <ArrowRight className="size-4" /></Link>
          </article>
        </div>
      </section>

      <section id="about" className="bg-ink py-20 text-cream sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6"><img src={academyImage} alt="Trainer teaching bridal makeup at BC8 Academy" loading="lazy" width={1600} height={1008} className="aspect-[4/3] size-full object-cover shadow-luxe" /></div>
          <div className="lg:col-span-5 lg:col-start-8"><p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Build your future</p><h2 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">Empowering Careers in Beauty &amp; Wellness</h2><p className="mt-6 text-sm leading-7 text-cream/65">The beauty industry offers opportunities in bridal makeup, fashion, photography, salons and independent beauty services. Professional knowledge and practical experience are important for building a career in this field. BC8 Salon &amp; Academy offers a learning environment for individuals interested in makeup artistry.</p></div>
        </div>
        <div className="mx-auto mt-16 grid max-w-7xl border-y border-cream/15 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {careerFeatures.map(({ title, detail, icon: Icon }, index) => <article key={title} className={`py-8 sm:p-8 ${index > 0 ? "border-t border-cream/15 sm:border-l sm:border-t-0" : ""}`}><Icon className="size-6 text-gold" /><h3 className="mt-7 font-serif text-2xl">{title}</h3><p className="mt-3 text-sm leading-6 text-cream/55">{detail}</p></article>)}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">The BC8 standard</p><h2 className="mt-3 font-serif text-5xl sm:text-6xl">Why Choose Us?</h2><p className="mt-6 max-w-md text-sm leading-7 text-ink/65">At BC8 Salon & Academy, we focus on more than just teaching — we prepare you to shine in the beauty and wellness industry.</p></div><div className="grid gap-4 md:grid-cols-3">{whyChoose.map(({ title, detail, icon: Icon }) => <article key={title} className="border border-ink/15 bg-background p-6 shadow-luxe"><Icon className="size-6 text-gold" /><h3 className="mt-10 font-serif text-2xl leading-tight">{title}</h3><p className="mt-4 text-sm leading-6 text-ink/60">{detail}</p></article>)}</div></div></div>
      </section>

      <section className="bg-background px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <article>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">For every stage</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Best Makeup Institute in Hyderabad for Beginners and Aspiring Professionals</h2>
            <p className="mt-5 text-sm leading-7 text-ink/65">You do not necessarily need previous professional experience to begin learning makeup techniques. BC8 Salon &amp; Academy welcomes individuals interested in developing professional beauty skills.</p>
            <h3 className="mt-8 font-serif text-2xl">Who Can Join?</h3>
            <ul className="mt-5 space-y-3">
              {suitableLearners.map((learner) => <li key={learner} className="flex gap-3 text-sm leading-6 text-ink/70"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />{learner}</li>)}
            </ul>
            <p className="mt-6 text-sm leading-7 text-ink/60">With consistent practice and proper guidance, you can gradually improve your skills and work towards your professional goals.</p>
          </article>
          <article className="border-t border-ink/15 pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">A creative profession</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Career Opportunities After Completing Makeup Training</h2>
            <p className="mt-5 text-sm leading-7 text-ink/65">Professional makeup skills can create opportunities across different segments of the beauty industry. Career development depends on your skills, practical experience, creativity and professional approach.</p>
            <ol className="mt-7 grid gap-x-8 sm:grid-cols-2">
              {careerPaths.map((path, index) => <li key={path} className="flex gap-4 border-t border-ink/15 py-5"><span className="text-xs font-semibold text-gold">{String(index + 1).padStart(2, "0")}</span><span className="font-serif text-xl">{path}</span></li>)}
            </ol>
          </article>
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="overflow-hidden bg-ink py-20 text-cream sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Beauty · Artistry · Learning</p><h2 id="gallery-heading" className="mt-3 font-serif text-4xl sm:text-6xl">Client Makeovers &amp; Student Artistry</h2></div><Button asChild variant="editorial" size="luxe" className="w-fit border-cream/50 text-cream hover:bg-cream hover:text-ink"><a href="https://www.instagram.com/bc8salonandacademy" target="_blank" rel="noreferrer">Follow us on Instagram <Instagram /></a></Button></div>
        </div>
        <div className="gallery-marquee mt-10 space-y-4 sm:mt-14 sm:space-y-6" aria-label="BC8 beauty and academy gallery">
          {[galleryImages, [...galleryImages].reverse()].map((row, rowIndex) => (
            <div key={rowIndex} className="gallery-window">
              <div className={`gallery-track ${rowIndex === 1 ? "gallery-track-reverse" : ""}`}>
                {[0, 1].map((copy) => (
                  <div key={copy} className="gallery-set" aria-hidden={copy === 1}>
                    {row.map((item, imageIndex) => (
                      <figure key={`${copy}-${imageIndex}`} className="gallery-frame">
                        <img src={item.image} alt={copy === 0 ? item.alt : ""} loading="lazy" width={1024} height={1024} />
                      </figure>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="reviews" className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">Google reviews</p><h2 className="mt-3 font-serif text-4xl sm:text-6xl">Loved by our clients &amp; students</h2></div><div className="flex items-center gap-3"><span className="font-serif text-4xl">4.7</span><div><div className="flex text-gold" aria-label="4.7 out of 5 stars">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="size-4 fill-current" />)}</div><p className="mt-1 text-xs text-ink/55">408 Google reviews</p></div></div></div>
          <Carousel opts={{ align: "start" }} className="px-0 sm:px-12"><CarouselContent>{reviews.map((review) => <CarouselItem key={review.name} className="md:basis-1/2 lg:basis-1/3"><article className="min-h-64 border border-ink/15 bg-background p-7"><div className="flex text-gold">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="size-4 fill-current" />)}</div><blockquote className="mt-8 font-serif text-2xl leading-relaxed">“{review.quote}”</blockquote><p className="mt-8 text-xs font-semibold uppercase tracking-[0.15em] text-clay">{review.name}</p></article></CarouselItem>)}</CarouselContent><CarouselPrevious className="left-0 border-ink/20 bg-cream text-ink" /><CarouselNext className="right-0 border-ink/20 bg-cream text-ink" /></Carousel>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-cream sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl"><p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Your next steps</p><h2 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">How to Start Your Journey as a Professional Makeup Artist?</h2><p className="mt-6 text-sm leading-7 text-cream/65">Becoming a professional makeup artist requires learning, practice and continuous improvement. A structured approach can make your learning journey easier.</p></div>
          <ol className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {learningJourney.map((step, index) => <li key={step.title} className="border-t border-cream/20 py-7"><span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Step {index + 1}</span><h3 className="mt-3 font-serif text-2xl">{step.title}</h3><p className="mt-3 text-sm leading-6 text-cream/60">{step.detail}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2"><div><p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">Need to know</p><h2 className="mt-3 font-serif text-4xl sm:text-6xl">Frequently Asked Questions About Makeup Courses in Hyderabad</h2><p className="mt-6 max-w-md text-sm leading-7 text-ink/60">Find answers about makeup training, bridal courses, certification and joining BC8 Salon &amp; Academy.</p></div><Accordion type="single" collapsible className="border-t border-ink/15">{faqItems.map((item, index) => <AccordionItem key={item.question} value={`item-${index}`} className="border-ink/15"><AccordionTrigger className="py-6 font-serif text-xl no-underline hover:no-underline">{item.question}</AccordionTrigger><AccordionContent className="text-sm leading-7 text-ink/60">{item.answer}</AccordionContent></AccordionItem>)}</Accordion></div>
      </section>

      <section id="contact" className="border-t border-ink/10 bg-cream py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div><p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-clay">Enquire</p><h2 className="mt-3 font-serif text-4xl sm:text-6xl">How can we help?</h2><form className="mt-8 space-y-5" onSubmit={(event) => { event.preventDefault(); const values = new FormData(event.currentTarget); const details = Array.from(values.entries()).filter(([key, value]) => key !== "enquiryType" && typeof value === "string" && value.trim()).map(([key, value]) => `${key}: ${value}`).join("\n"); const message = `${enquiryType === "salon" ? "Salon service enquiry" : "Academy course enquiry"}\n${details}`; window.open(`https://wa.me/919666037224?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer"); }}><label className="block text-xs font-medium">I am interested in<select name="enquiryType" required value={enquiryType} onChange={(event) => setEnquiryType(event.target.value)} className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-sm text-ink/70 outline-none focus:border-gold"><option value="" disabled>Select an enquiry type</option><option value="salon">Booking a Salon Service / Makeover</option><option value="academy">Enquiring about an Academy Course</option></select></label><div className="grid gap-5 sm:grid-cols-2"><label className="text-xs font-medium">Name<input name="Name" required className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-sm outline-none focus:border-gold" /></label><label className="text-xs font-medium">Phone<input name="Phone" required type="tel" className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-sm outline-none focus:border-gold" /></label></div>{enquiryType === "salon" ? <label className="block text-xs font-medium">Salon service<select name="Service" required defaultValue="" className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-sm text-ink/70 outline-none focus:border-gold"><option value="" disabled>Select a service</option>{salonServices.map((service) => <option key={service.title}>{service.title}</option>)}</select></label> : enquiryType === "academy" ? <label className="block text-xs font-medium">Course<select name="Course" required defaultValue="" className="mt-2 w-full border-b border-ink/25 bg-transparent py-3 text-sm text-ink/70 outline-none focus:border-gold"><option value="" disabled>Select a course</option>{courses.map((course) => <option key={course.slug}>{course.name}</option>)}</select></label> : null}<label className="block text-xs font-medium">Message<textarea name="Message" rows={3} className="mt-2 w-full resize-none border-b border-ink/25 bg-transparent py-3 text-sm outline-none focus:border-gold" /></label><Button type="submit" variant="ink" size="luxe">{enquiryType === "salon" ? "Send Appointment Enquiry" : enquiryType === "academy" ? "Send Course Enquiry" : "Continue on WhatsApp"} <ArrowRight /></Button></form></div>
          <div><iframe title="Map showing Kukatpally, Hyderabad" src="https://www.google.com/maps?q=Kukatpally%2C%20Hyderabad&output=embed" className="aspect-[4/3] w-full border-0 bg-muted" loading="lazy" /><dl className="mt-6 space-y-4 text-sm"><div className="grid grid-cols-[6rem_1fr] border-b border-ink/10 pb-3"><dt className="text-clay">Visit</dt><dd>Kukatpally, Hyderabad, India</dd></div><div className="grid grid-cols-[6rem_1fr] border-b border-ink/10 pb-3"><dt className="text-clay">Contact</dt><dd>Phone and email details available from the academy</dd></div><div className="grid grid-cols-[6rem_1fr] border-b border-ink/10 pb-3"><dt className="text-clay">Hours</dt><dd>Mon–Sun · 9:00 am–9:30 pm</dd></div></dl></div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
