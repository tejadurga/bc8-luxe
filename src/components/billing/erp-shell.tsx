import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell, BarChart3, Box, CalendarDays, ChevronDown, ChevronRight, Crown, Gift, GraduationCap, Home,
  Megaphone, Menu, Receipt, Scissors, Search, Settings, User, Users, X, ArrowLeft,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";

import logo from "@/assets/bc8-logo.webp.asset.json";
import { erpNav, findSection, type NavIcon } from "@/lib/bc8-erp-nav";

const icons: Record<NavIcon, typeof Home> = {
  home: Home, calendar: CalendarDays, users: Users, receipt: Receipt, academy: GraduationCap, scissors: Scissors,
  box: Box, user: User, crown: Crown, gift: Gift, megaphone: Megaphone, chart: BarChart3, settings: Settings,
};

function linkFor(section: string) {
  if (section === "pos") return { to: "/billing/pos" as const };
  if (section.startsWith("pos?")) return { to: "/billing/pos" as const, search: { tab: "academy" } };
  return { to: "/billing/$section" as const, params: { section } };
}

function currentSection(path: string) {
  if (path === "/billing" || path === "/billing/") return "dashboard";
  if (path.startsWith("/billing/pos")) return "pos";
  return path.replace("/billing/", "");
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const active = currentSection(path);
  const activeGroup = active === "dashboard" ? "dashboard" : (active === "pos" ? "pos" : findSection(active)?.group.id);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  useEffect(() => { if (activeGroup) setOpen((o) => ({ ...o, [activeGroup]: true })); }, [activeGroup]);

  return (
    <div className="flex h-full flex-col bg-ink text-cream">
      <div className="flex items-center gap-3 border-b border-cream/10 px-5 py-4">
        <img src={logo.url} alt="BC8 logo" className="size-11 rounded-full bg-cream ring-1 ring-gold/60" />
        <div>
          <p className="font-serif text-xl leading-none">BC8 <span className="text-gold">Studio</span></p>
          <p className="mt-1 text-[11px] text-cream/60">Salon & Academy Management</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 text-sm">
        {erpNav.map((g) => {
          const I = icons[g.icon];
          const isActive = activeGroup === g.id;
          if (!g.children) return (
            <Link key={g.id} to="/billing" onClick={onNavigate} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium ${isActive ? "bg-gold text-ink" : "text-cream/80 hover:bg-cream/10"}`}>
              <I className="size-[18px]" />{g.label}
            </Link>
          );
          const isOpen = !!open[g.id];
          return (
            <div key={g.id}>
              <button onClick={() => setOpen({ ...open, [g.id]: !isOpen })} aria-expanded={isOpen}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 font-medium ${isActive ? "bg-cream/10 text-gold" : "text-cream/80 hover:bg-cream/10"}`}>
                <I className="size-[18px]" /><span className="flex-1 text-left">{g.label}</span>
                {isOpen ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
              </button>
              {isOpen && (
                <div className="my-1 ml-5 space-y-0.5 border-l border-cream/15 pl-3">
                  {g.children.map(([label, s]) => {
                    const on = s === active || (s.startsWith("pos?") && false);
                    return (
                      <Link key={s} {...linkFor(s)} onClick={onNavigate}
                        className={`block rounded-md px-3 py-1.5 ${on ? "bg-gold/15 text-gold" : "text-cream/65 hover:text-cream"}`}>{label}</Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
      <div className="space-y-2 border-t border-cream/10 px-5 py-4 text-xs text-cream/60">
        <Link to="/" className="flex items-center gap-2 hover:text-gold"><ArrowLeft className="size-3.5" />Back to website</Link>
        <p className="flex items-center gap-2"><User className="size-3.5" />Front Desk · Manager</p>
      </div>
    </div>
  );
}

export function ErpShell({ children }: { children: ReactNode }) {
  const [mobile, setMobile] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const sec = currentSection(path);
  const crumb = sec === "dashboard" ? "Dashboard" : sec === "pos" ? "New Bill" : findSection(sec)?.label ?? "Page";

  return (
    <div className="flex min-h-screen w-full bg-background text-ink">
      <aside className="no-print sticky top-0 hidden h-screen w-64 shrink-0 lg:block"><Sidebar /></aside>
      {mobile && (
        <div className="no-print fixed inset-0 z-40 lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-ink/50" onClick={() => setMobile(false)} />
          <div className="relative h-full w-72"><Sidebar onNavigate={() => setMobile(false)} /></div>
          <button aria-label="Close menu" onClick={() => setMobile(false)} className="absolute left-72 top-3 ml-2 rounded-full bg-cream p-2"><X className="size-4" /></button>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex items-center gap-3 border-b border-ink/10 bg-card px-4 py-3 sm:px-6">
          <button aria-label="Open menu" onClick={() => setMobile(true)} className="rounded-md p-2 hover:bg-ink/5 lg:hidden"><Menu className="size-5" /></button>
          <p className="hidden text-sm text-ink/55 sm:block">BC8 Kukatpally <span className="mx-1.5">›</span><b className="text-ink">{crumb}</b></p>
          <label className="ml-auto flex max-w-md flex-1 items-center gap-2 rounded-lg border border-ink/10 bg-background px-3 py-2 text-sm">
            <Search className="size-4 text-ink/50" />
            <input placeholder="Search customers, invoices, students…" className="w-full bg-transparent outline-none" />
          </label>
          <select aria-label="Branch" className="hidden rounded-lg border border-ink/10 bg-background px-3 py-2 text-sm md:block">
            <option>BC8 Kukatpally</option>
          </select>
          <button aria-label="Notifications" className="relative rounded-lg border border-ink/10 p-2">
            <Bell className="size-4" /><span className="absolute -right-1.5 -top-1.5 rounded-full bg-clay px-1.5 text-[10px] font-bold text-cream">5</span>
          </button>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="grid size-9 place-items-center rounded-full bg-gold/20 text-xs font-bold text-ink">FD</span>
            <div className="text-xs leading-tight"><b>Front Desk</b><p className="text-ink/55">Manager</p></div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
