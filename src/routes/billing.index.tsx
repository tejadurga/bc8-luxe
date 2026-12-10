import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CheckCircle2, Clock, GraduationCap, IndianRupee, Plus, RefreshCcw, UserPlus, Users, Wallet } from "lucide-react";
import { useState } from "react";

import { inr } from "@/lib/bc8-billing";

export const Route = createFileRoute("/billing/")({
  head: () => ({
    meta: [
      { title: "Dashboard | BC8 Studio" },
      { name: "description", content: "BC8 Salon & Academy front-desk dashboard: sales, appointments and fees." },
      { property: "og:title", content: "Dashboard | BC8 Studio" },
      { property: "og:description", content: "Daily overview for BC8 Salon & Academy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

// Sample figures until real bills are connected.
const kpis = [
  { label: "Today's Sales", value: inr(52450), note: "29 invoices today", icon: IndianRupee, hero: true },
  { label: "Today's Appointments", value: "38", note: "booked for today", icon: CalendarDays },
  { label: "Completed Services", value: "29", note: "appointments + walk-ins", icon: CheckCircle2 },
  { label: "Walk-ins", value: "12", note: "in queue today", icon: Users },
  { label: "New Customers", value: "8", note: "registered today", icon: UserPlus },
  { label: "Returning Customers", value: "21", note: "visited today", icon: RefreshCcw },
  { label: "Pending Payments", value: inr(4500), note: "outstanding balance", icon: Wallet },
  { label: "Academy Fees Due", value: inr(18000), note: "6 students this week", icon: GraduationCap },
];
const revenue = { Daily: [62, 48, 55, 58, 52, 45, 12, 40, 14, 26, 10, 60, 50, 52], Weekly: [310, 360, 290, 410, 380, 420, 395], Monthly: [1.2, 1.4, 1.1, 1.6, 1.8, 1.5] };
const categories = [["Bridal & Makeup", 32], ["Hair", 22], ["PMU & BB Glow", 16], ["Skin & Spa", 12], ["Nails & Mehendi", 10], ["Men's Grooming", 8]] as const;
const payments = [["UPI", 55], ["Cash", 25], ["Card", 16], ["Bank Transfer", 4]] as const;
const colors = ["var(--gold)", "var(--clay)", "var(--ink)", "oklch(0.6 0.08 160)", "oklch(0.62 0.1 20)", "oklch(0.55 0.06 250)"];
const topServices = [["Bridal HD Makeup", 96000, 8], ["Hair Spa", 52600, 35], ["Eyebrow Microblading", 45000, 5], ["Party Makeup", 38500, 11], ["Facial", 32400, 18], ["Fade Cut & Styling", 17500, 35]] as const;
const topStaff = [["Anusha", 18647, 103595], ["Ravi Kumar", 16545, 82725], ["Lakshmi", 14308, 71540], ["Priya", 12146, 60730]] as const;
const upcoming = [["Kiran Reddy", "1:05 PM", "Beard Styling", "Ravi Kumar", "In Service"], ["Sravani", "1:45 PM", "Hair Spa", "Lakshmi", "In Service"], ["Harika", "2:15 PM", "Party Makeup", "Anusha", "Waiting"], ["Priya Reddy", "2:50 PM", "Lip Blush (PMU)", "Priya", "Confirmed"], ["Siddharth", "3:25 PM", "Fade Cut", "Ravi Kumar", "Confirmed"]] as const;
const recent = [["BC8-2921", "Kiran Reddy", "Facial", 2124, "Paid"], ["BC8-2920", "Karthik", "Beard Styling", 354, "Paid"], ["BC8-2919", "Meghana", "Bridal HD Makeup", 14160, "Paid"], ["BC8-2918", "Sneha", "Hair Spa, Saree Draping", 2714, "Paid"], ["BC8-2917", "Divya (Student)", "Makeup Course – Inst. 2", 15000, "Partially Paid"], ["BC8-2916", "Tanvi", "BB Glow Treatment", 5310, "Paid"]] as const;

function Card({ title, extra, children }: { title: string; extra?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-ink/10 bg-card shadow-sm">
      <header className="flex items-center justify-between border-b border-ink/10 px-5 py-4"><h2 className="font-semibold">{title}</h2>{extra}</header>
      <div className="p-5">{children}</div>
    </section>
  );
}

function Donut({ data }: { data: readonly (readonly [string, number])[] }) {
  let acc = 0;
  const stops = data.map(([, v], i) => { const s = `${colors[i]} ${acc}% ${acc + v}%`; acc += v; return s; }).join(",");
  return (
    <div>
      <div className="mx-auto grid size-40 place-items-center rounded-full" style={{ background: `conic-gradient(${stops})` }}>
        <div className="grid size-24 place-items-center rounded-full bg-card text-center text-xs text-ink/55">Share<br />of total</div>
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
        {data.map(([l, v], i) => <li key={l} className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: colors[i] }} />{l} · {v}%</li>)}
      </ul>
    </div>
  );
}

const statusCls: Record<string, string> = { "In Service": "bg-gold/20 text-ink", Waiting: "bg-clay/15 text-clay", Confirmed: "bg-ink/10 text-ink", Paid: "bg-emerald-600/15 text-emerald-800", "Partially Paid": "bg-clay/15 text-clay" };

function Dashboard() {
  const [range, setRange] = useState<keyof typeof revenue>("Daily");
  const bars = revenue[range]; const max = Math.max(...bars);
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const date = new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="space-y-6 p-4 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl">{greet}, BC8 team</h1>
          <p className="mt-1 text-sm text-ink/60" suppressHydrationWarning>{date} · BC8 Kukatpally</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <Link to="/billing/pos" className="flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 font-medium text-cream"><Plus className="size-4" />New Bill</Link>
          <Link to="/billing/$section" params={{ section: "appointments-new" }} className="flex items-center gap-2 rounded-lg border border-ink/15 bg-card px-4 py-2.5"><CalendarDays className="size-4" />New Appointment</Link>
          <Link to="/billing/$section" params={{ section: "appointments-walkin" }} className="flex items-center gap-2 rounded-lg border border-ink/15 bg-card px-4 py-2.5"><Clock className="size-4" />Walk-in</Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {kpis.map(({ label, value, note, icon: I, hero }) => (
          <div key={label} className={`rounded-2xl border p-5 ${hero ? "border-ink bg-ink text-cream" : "border-ink/10 bg-card"}`}>
            <p className={`flex items-center gap-2 text-xs ${hero ? "text-cream/75" : "text-ink/60"}`}><I className="size-3.5" />{label}</p>
            <p className={`mt-3 font-serif text-3xl font-semibold ${hero ? "text-gold" : ""}`}>{value}</p>
            <p className={`mt-1 text-xs ${hero ? "text-cream/65" : "text-ink/55"}`}>{note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <Card title="Revenue" extra={
            <div className="flex rounded-lg border border-ink/10 p-0.5 text-xs">
              {(Object.keys(revenue) as (keyof typeof revenue)[]).map((r) => <button key={r} onClick={() => setRange(r)} className={`rounded-md px-3 py-1.5 ${range === r ? "bg-ink text-cream" : ""}`}>{r}</button>)}
            </div>}>
            <div className="flex h-56 items-end gap-2">
              {bars.map((b, i) => <div key={i} className="flex-1 rounded-t-md bg-gold transition-all" style={{ height: `${(b / max) * 100}%` }} title={String(b)} />)}
            </div>
            <p className="mt-3 text-xs text-ink/55">{range === "Daily" ? "Last 14 days" : range === "Weekly" ? "Last 7 weeks" : "Last 6 months"}</p>
          </Card>
        </div>
        <Card title="Top services" extra={<span className="text-xs text-ink/55">last 14 days</span>}>
          <ul className="space-y-3.5">
            {topServices.map(([n, amt, c]) => (
              <li key={n}>
                <div className="flex justify-between text-sm"><b className="font-medium">{n}</b><span className="text-ink/60">{inr(amt)} · {c}×</span></div>
                <div className="mt-1.5 h-1.5 rounded-full bg-ink/10"><div className="h-full rounded-full bg-clay" style={{ width: `${(amt / 96000) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <Card title="Service category revenue"><Donut data={categories} /></Card>
        <Card title="Payment methods"><Donut data={payments} /></Card>
        <Card title="Top staff" extra={<span className="text-xs text-clay">Commission</span>}>
          <ul className="space-y-4">
            {topStaff.map(([n, com, sales]) => (
              <li key={n} className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-gold/20 text-xs font-bold">{n.split(" ").map((w) => w[0]).join("")}</span>
                <div className="flex-1"><b className="text-sm font-medium">{n}</b><p className="text-xs text-ink/55">Sales {inr(sales)}</p></div>
                <b className="text-sm">{inr(com)}</b>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="Upcoming appointments" extra={<Link to="/billing/$section" params={{ section: "appointments-calendar" }} className="text-xs text-clay">Open calendar</Link>}>
        <Table head={["Customer", "Time", "Service", "Stylist", "Status"]} rows={upcoming.map((r) => [r[0], r[1], r[2], r[3], <Badge key="s" s={r[4]} />])} />
      </Card>
      <Card title="Recent transactions" extra={<Link to="/billing/$section" params={{ section: "pos-completed" }} className="text-xs text-clay">All invoices</Link>}>
        <Table head={["Invoice", "Customer", "Service", "Amount", "Payment"]} rows={recent.map((r) => [r[0], r[1], r[2], inr(r[3]), <Badge key="s" s={r[4]} />])} />
      </Card>
    </div>
  );
}

function Badge({ s }: { s: string }) { return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusCls[s]}`}>● {s}</span>; }

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="-m-5 overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm">
        <thead><tr className="text-left text-xs text-ink/55">{head.map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-ink/10">{r.map((c, j) => <td key={j} className={`px-5 py-3 ${j === 0 ? "font-semibold" : ""}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
