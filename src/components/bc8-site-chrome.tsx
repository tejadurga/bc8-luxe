import { Link } from "@tanstack/react-router";
import { ChevronDown, Instagram, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";

import logoAsset from "@/assets/bc8-logo.webp.asset.json";
import { Button } from "@/components/ui/button";
import { courses } from "@/lib/bc8-content";

const instagramUrl = "https://www.instagram.com/bc8salonandacademy";
const whatsappUrl = "https://wa.me/919666037224";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-ink text-cream">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="BC8 home">
          <img src={logoAsset.url} alt="BC8 Salon and Academy" className="size-14 shrink-0 rounded-full bg-cream object-contain p-0.5 ring-1 ring-gold/60" width={56} height={56} />
          <span className="hidden truncate text-[10px] font-medium uppercase tracking-[0.24em] text-cream/70 sm:block">Salon &amp; Academy</span>
        </Link>
        <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-cream/70 lg:flex" aria-label="Main navigation">
          <Link to="/" className="hover:text-gold">Home</Link>
          <a href="/#salon-services" className="hover:text-gold">Salon Services</a>
          <div className="group relative py-7">
            <Link to="/courses" className="flex items-center gap-1.5 hover:text-gold">
              Courses <ChevronDown className="size-3 transition-transform group-hover:rotate-180" aria-hidden="true" />
            </Link>
            <div className="invisible absolute left-0 top-full w-56 border border-gold/20 bg-ink p-3 opacity-0 shadow-luxe transition-all group-hover:visible group-hover:opacity-100">
              {courses.map((course) => (
                <Link key={course.slug} to="/courses/$slug" params={{ slug: course.slug }} className="block px-3 py-2 normal-case tracking-normal text-cream/70 hover:bg-cream/5 hover:text-gold">{course.name}</Link>
              ))}
            </div>
          </div>
          <a href="/#about" className="hover:text-gold">About</a>
          <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="BC8 on Instagram" className="text-cream/70 transition-colors hover:text-gold"><Instagram className="size-4" /></a>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="gold" size="luxe" className="h-10 px-4 text-[10px] sm:h-12 sm:px-6 sm:text-xs"><a href="/#contact">Book an Appointment</a></Button>
          <Button variant="ghost" size="icon" className="text-cream hover:bg-cream/10 hover:text-gold lg:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {menuOpen && (
        <nav className="border-t border-gold/15 px-5 py-5 text-sm uppercase tracking-[0.15em] lg:hidden" aria-label="Mobile navigation">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block border-b border-cream/10 py-3 text-cream/75">Home</Link>
          <a href="/#salon-services" onClick={() => setMenuOpen(false)} className="block border-b border-cream/10 py-3 text-cream/75">Salon Services</a>
          <Link to="/courses" onClick={() => setMenuOpen(false)} className="block border-b border-cream/10 py-3 text-cream/75">Courses</Link>
          <a href="/#about" onClick={() => setMenuOpen(false)} className="block border-b border-cream/10 py-3 text-cream/75">About</a>
          <a href="/#contact" onClick={() => setMenuOpen(false)} className="block border-b border-cream/10 py-3 text-cream/75">Book / Contact</a>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <>
      <footer className="bg-ink py-14 text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-4">
          <div className="md:col-span-2"><img src={logoAsset.url} alt="BC8 Salon and Academy" className="h-24 w-24 rounded-full bg-cream object-contain p-1 ring-1 ring-gold/60 shadow-luxe" width={96} height={96} /><p className="mt-4 max-w-sm text-sm leading-6 text-cream/50">Salon services and professional beauty training in Kukatpally, Hyderabad.</p><a href={instagramUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-gold transition-colors hover:text-cream"><Instagram className="size-4" /> Follow @bc8salonandacademy</a></div>
          <div><h3 className="text-[11px] uppercase tracking-[0.2em] text-gold">Quick links</h3><div className="mt-4 space-y-2 text-sm text-cream/60"><Link className="block hover:text-gold" to="/">Home</Link><a className="block hover:text-gold" href="/#salon-services">Salon Services</a><Link className="block hover:text-gold" to="/courses">Academy Courses</Link><a className="block hover:text-gold" href="/#about">About</a><a className="block hover:text-gold" href="/#contact">Contact</a><a className="block hover:text-gold" href="/#reviews">Reviews</a></div></div>
          <div><h3 className="text-[11px] uppercase tracking-[0.2em] text-gold">Courses</h3><div className="mt-4 grid grid-cols-2 gap-2 text-xs text-cream/60">{courses.map((course) => <Link key={course.slug} to="/courses/$slug" params={{ slug: course.slug }} className="hover:text-gold">{course.name}</Link>)}</div></div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-cream/10 px-5 pt-6 text-[10px] uppercase tracking-[0.16em] text-cream/35 sm:flex-row sm:justify-between sm:px-8"><span>© 2026 BC8 Salon &amp; Academy</span><span>Kukatpally · Hyderabad</span></div>
      </footer>
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2"><Button asChild variant="ink" size="float" className="border border-gold/40" title="Call BC8"><a href="tel:9666037224" aria-label="Call BC8"><Phone /></a></Button><Button asChild variant="gold" size="float" title="WhatsApp BC8"><a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp BC8"><MessageCircle /></a></Button><Button asChild variant="ink" size="float" className="border border-gold/40" title="Instagram"><a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="BC8 on Instagram"><Instagram /></a></Button></div>
    </>
  );
}
