import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, Minus, Plus, Printer, Scissors, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";

import {
  ARTISTS, type CartLine, feeStatus, inr, type PayMode, receiptText, serviceCatalog,
  splitFee, type Student, totals, waLink,
} from "@/lib/bc8-billing";
import { courses } from "@/lib/bc8-content";

export const Route = createFileRoute("/billing/pos")({
  head: () => ({
    meta: [
      { title: "Salon POS | BC8 Salon & Academy" },
      { name: "description", content: "BC8 front-desk counter for salon bills and academy fee receipts." },
      { property: "og:title", content: "Salon POS | BC8 Salon & Academy" },
      { property: "og:description", content: "Salon POS and academy fee collection for BC8 Salon & Academy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  validateSearch: (s: Record<string, unknown>): { tab?: "salon" | "academy" } => s["tab"] === "academy" ? { tab: "academy" } : {},
  component: BillingPage,
});

type Bill = { no: string; date: string; name: string; phone: string; total: number; mode: PayMode; lines: CartLine[] };
type Receipt = { title: string; no: string; name: string; phone: string; rows: [string, string][]; summary: [string, string][]; total: number; mode: string };

function useStored<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(initial);
  useEffect(() => { const s = localStorage.getItem(key); if (s) setV(JSON.parse(s)); }, [key]);
  const set = (n: T) => { setV(n); localStorage.setItem(key, JSON.stringify(n)); };
  return [v, set] as const;
}

const today = () => new Date().toISOString().slice(0, 10);
const modes: PayMode[] = ["UPI", "Cash", "Card"];
const input = "w-full rounded-md border border-ink/15 bg-background px-3 py-2 text-sm outline-none focus:border-gold";

function BillingPage() {
  const search = Route.useSearch();
  const [tab, setTab] = useState<"salon" | "academy">(search.tab ?? "salon");
  useEffect(() => { setTab(search.tab ?? "salon"); }, [search.tab]);
  const [bills, setBills] = useStored<Bill[]>("bc8-bills", []);
  const [students, setStudents] = useStored<Student[]>("bc8-students", []);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const todaySales = bills.filter((b) => b.date === today()).reduce((s, b) => s + b.total, 0)
    + students.flatMap((s) => s.installments).filter((i) => i.paidOn === today()).reduce((s, i) => s + i.amount, 0);

  const issue = (r: Receipt) => {
    setReceipt(r);
    setTimeout(() => window.print(), 100);
    if (r.phone) window.open(waLink(r.phone, receiptText({ ...r, lines: r.rows.map(([a, b]) => `${a} — ${b}`) })), "_blank");
  };

  return (
    <div className="text-ink">
      <header className="no-print flex flex-wrap items-center gap-3 bg-ink px-4 py-3 text-cream">
        <Link to="/" className="font-serif text-xl">BC8 <span className="text-gold">Counter</span></Link>
        <div className="flex rounded-full bg-cream/10 p-1 text-sm">
          {([["salon", "Salon Bill", Scissors], ["academy", "Academy Fees", GraduationCap]] as const).map(([k, l, I]) => (
            <button key={k} onClick={() => setTab(k)} className={`flex items-center gap-2 rounded-full px-4 py-1.5 ${tab === k ? "bg-gold text-ink" : "text-cream/80"}`}>
              <I className="size-4" />{l}
            </button>
          ))}
        </div>
        <div className="ml-auto text-sm">Today: <b className="text-gold">{inr(todaySales)}</b></div>
      </header>
      <main className="no-print p-4">
        {tab === "salon" ? <SalonPos bills={bills} onSave={(b) => { setBills([b, ...bills]); issue({ title: "Bill", no: b.no, name: b.name, phone: b.phone, rows: b.lines.map((l) => [`${l.name} ×${l.qty} (${l.artist})`, inr(l.price * l.qty)]), summary: [], total: b.total, mode: b.mode }); }} onReceipt={issue} />
          : <AcademyFees students={students} setStudents={setStudents} onReceipt={issue} />}
      </main>
      {receipt && <PrintReceipt r={receipt} />}
    </div>
  );
}

function SalonPos({ bills, onSave }: { bills: Bill[]; onSave: (b: Bill) => void; onReceipt: (r: Receipt) => void }) {
  const cats = ["All", ...new Set(serviceCatalog.map((s) => s.category))];
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [lines, setLines] = useState<CartLine[]>([]);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [disc, setDisc] = useState(0);
  const [mode, setMode] = useState<PayMode>("UPI");
  const t = totals(lines, disc);
  const items = serviceCatalog.filter((s) => (cat === "All" || s.category === cat) && s.name.toLowerCase().includes(q.toLowerCase()));
  const past = useMemo(() => bills.filter((b) => phone.length >= 10 && b.phone === phone), [bills, phone]);
  useEffect(() => { if (past[0] && !name) setName(past[0].name); }, [past, name]);

  const add = (id: string, nm: string, price: number) => setLines((ls) => {
    const f = ls.find((l) => l.id === id);
    return f ? ls.map((l) => (l === f ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { id, name: nm, price, qty: 1, artist: "Front desk" }];
  });
  const upd = (id: string, p: Partial<CartLine>) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...p } : l)).filter((l) => l.qty > 0));
  const charge = () => {
    onSave({ no: "S" + String(bills.length + 1).padStart(4, "0"), date: today(), name: name || "Walk-in", phone, total: t.total, mode, lines });
    setLines([]); setPhone(""); setName(""); setDisc(0);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr_0.9fr]">
      <section className="rounded-xl bg-card p-4 shadow-sm">
        <input className={input} placeholder="Search services…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="my-3 flex flex-wrap gap-2">
          {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-3 py-1 text-xs ${cat === c ? "border-gold bg-gold text-ink" : "border-ink/15"}`}>{c}</button>)}
        </div>
        <div className="grid grid-cols-2 gap-2 xl:grid-cols-3">
          {items.map((s) => (
            <button key={s.id} onClick={() => add(s.id, s.name, s.price)} className="rounded-lg border border-ink/10 p-3 text-left transition hover:border-gold hover:bg-gold/10">
              <div className="text-sm font-medium">{s.name}</div>
              <div className="mt-1 text-xs text-ink/60">{inr(s.price)} · {s.minutes} min</div>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-card p-4 shadow-sm">
        <h2 className="font-serif text-2xl">Current bill</h2>
        {lines.length === 0 ? <p className="mt-6 text-sm text-ink/50">Tap a service to add it.</p> : (
          <ul className="mt-3 divide-y divide-ink/10">
            {lines.map((l) => (
              <li key={l.id} className="py-3">
                <div className="flex items-center justify-between text-sm"><span className="font-medium">{l.name}</span><span>{inr(l.price * l.qty)}</span></div>
                <div className="mt-2 flex items-center gap-2">
                  <select className="flex-1 rounded border border-ink/15 bg-background px-2 py-1 text-xs" value={l.artist} onChange={(e) => upd(l.id, { artist: e.target.value })} aria-label="Artist">
                    {ARTISTS.map((a) => <option key={a}>{a}</option>)}
                  </select>
                  <button aria-label="Less" onClick={() => upd(l.id, { qty: l.qty - 1 })} className="rounded border p-1"><Minus className="size-3" /></button>
                  <span className="w-5 text-center text-sm">{l.qty}</span>
                  <button aria-label="More" onClick={() => upd(l.id, { qty: l.qty + 1 })} className="rounded border p-1"><Plus className="size-3" /></button>
                  <button aria-label="Remove" onClick={() => upd(l.id, { qty: 0 })} className="p-1 text-clay"><Trash2 className="size-4" /></button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <CustomItem onAdd={(n, p) => add("c-" + Date.now(), n, p)} />
      </section>

      <section className="rounded-xl bg-ink p-4 text-cream shadow-sm">
        <h2 className="font-serif text-2xl">Customer & payment</h2>
        <div className="mt-3 space-y-2">
          <input className={input + " text-ink"} inputMode="numeric" placeholder="Phone (10 digits)" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} />
          <input className={input + " text-ink"} placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          {past.length > 0 && <p className="text-xs text-gold">Returning client · {past.length} visit(s) · last {inr(past[0]?.total ?? 0)}</p>}
        </div>
        <dl className="mt-4 space-y-1 text-sm">
          <Row k="Subtotal" v={inr(t.subtotal)} />
          <div className="flex items-center justify-between"><dt>Discount %</dt><input type="number" min={0} max={100} className="w-16 rounded bg-cream px-2 py-0.5 text-right text-ink" value={disc} onChange={(e) => setDisc(Number(e.target.value))} /></div>
          {t.discount > 0 && <Row k="Discount" v={"−" + inr(t.discount)} />}
          <Row k="GST (18%)" v={inr(t.gst)} />
          <div className="flex justify-between border-t border-cream/20 pt-2 font-serif text-2xl"><dt>Total</dt><dd className="text-gold">{inr(t.total)}</dd></div>
        </dl>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {modes.map((m) => <button key={m} onClick={() => setMode(m)} className={`rounded-md border py-2 text-sm ${mode === m ? "border-gold bg-gold text-ink" : "border-cream/30"}`}>{m}</button>)}
        </div>
        <button disabled={!lines.length} onClick={charge} className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-gold py-3 font-semibold text-ink disabled:opacity-40">
          <Printer className="size-4" /> Charge, Print & WhatsApp
        </button>
        {bills.length > 0 && (
          <div className="mt-5 text-xs text-cream/70">
            <p className="mb-1 uppercase tracking-widest text-gold">Recent bills</p>
            {bills.slice(0, 4).map((b) => <div key={b.no} className="flex justify-between"><span>{b.no} · {b.name}</span><span>{inr(b.total)}</span></div>)}
          </div>
        )}
      </section>
    </div>
  );
}

function CustomItem({ onAdd }: { onAdd: (n: string, p: number) => void }) {
  const [n, setN] = useState(""); const [p, setP] = useState("");
  return (
    <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (n && Number(p) > 0) { onAdd(n, Number(p)); setN(""); setP(""); } }}>
      <input className={input} placeholder="Custom item" value={n} onChange={(e) => setN(e.target.value)} />
      <input className={input + " w-24"} placeholder="₹" inputMode="numeric" value={p} onChange={(e) => setP(e.target.value.replace(/\D/g, ""))} />
      <button className="rounded-md border border-gold px-3 text-sm">Add</button>
    </form>
  );
}

const Row = ({ k, v }: { k: string; v: string }) => <div className="flex justify-between"><dt>{k}</dt><dd>{v}</dd></div>;

function AcademyFees({ students, setStudents, onReceipt }: { students: Student[]; setStudents: (s: Student[]) => void; onReceipt: (r: Receipt) => void }) {
  const [sel, setSel] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [form, setForm] = useState<{ name: string; phone: string; course: string; fee: string; parts: string }>({ name: "", phone: "", course: courses[0]?.name ?? "", fee: "", parts: "2" });
  const [mode, setMode] = useState<PayMode>("UPI");
  const cur = students.find((s) => s.id === sel) ?? null;
  const list = students.filter((s) => (s.name + s.phone).toLowerCase().includes(q.toLowerCase()));

  const enroll = (e: FormEvent) => {
    e.preventDefault();
    const fee = Number(form.fee);
    if (!form.name || !fee) return;
    const s: Student = { id: "BC8-" + String(students.length + 1).padStart(3, "0"), name: form.name, phone: form.phone, course: form.course, totalFee: fee, installments: splitFee(fee, Number(form.parts)) };
    setStudents([s, ...students]); setSel(s.id); setForm({ ...form, name: "", phone: "", fee: "" });
  };
  const collect = (s: Student, idx: number) => {
    const installment = s.installments[idx];
    if (!installment) return;
    const inst = s.installments.map((i, j) => (j === idx ? { ...i, paidOn: today(), mode } : i));
    const ns = { ...s, installments: inst };
    setStudents(students.map((x) => (x.id === s.id ? ns : x)));
    const st = feeStatus(ns);
    onReceipt({ title: "Fee Receipt", no: `${s.id}/${idx + 1}`, name: s.name, phone: s.phone, rows: [[`${s.course} — ${installment.label}`, inr(installment.amount)]], summary: [["Course fee", inr(s.totalFee)], ["Paid so far", inr(st.paid)], ["Balance", inr(st.balance)]], total: installment.amount, mode });
  };
  const remind = (s: Student) => window.open(waLink(s.phone, `Hi ${s.name}, a gentle reminder from BC8 Salon & Academy: your ${s.course} course balance is ${inr(feeStatus(s).balance)}. Call 9666037224 for any help.`), "_blank");

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
      <section className="space-y-4">
        <form onSubmit={enroll} className="space-y-2 rounded-xl bg-card p-4 shadow-sm">
          <h2 className="font-serif text-2xl">New admission</h2>
          <input className={input} placeholder="Student name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className={input} placeholder="Phone" inputMode="numeric" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} />
          <select className={input} value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} aria-label="Course">
            {courses.map((c) => <option key={c.slug}>{c.name}</option>)}
          </select>
          <div className="flex gap-2">
            <input className={input} placeholder="Total fee ₹" inputMode="numeric" value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value.replace(/\D/g, "") })} />
            <select className={input + " w-36"} value={form.parts} onChange={(e) => setForm({ ...form, parts: e.target.value })} aria-label="Instalments">
              {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} instalment{n > 1 ? "s" : ""}</option>)}
            </select>
          </div>
          <button className="w-full rounded-md bg-ink py-2 text-sm font-semibold text-cream">Enrol student</button>
        </form>
        <div className="rounded-xl bg-card p-4 shadow-sm">
          <input className={input} placeholder="Find student…" value={q} onChange={(e) => setQ(e.target.value)} />
          <ul className="mt-3 max-h-80 space-y-1 overflow-auto">
            {list.length === 0 && <li className="text-sm text-ink/50">No students yet.</li>}
            {list.map((s) => { const st = feeStatus(s); return (
              <li key={s.id}><button onClick={() => setSel(s.id)} className={`flex w-full justify-between rounded-md px-3 py-2 text-left text-sm ${sel === s.id ? "bg-gold/20" : "hover:bg-ink/5"}`}>
                <span><b>{s.name}</b><br /><span className="text-xs text-ink/60">{s.course}</span></span>
                <span className={st.balance ? "text-clay" : "text-ink/60"}>{st.balance ? inr(st.balance) + " due" : "Paid"}</span>
              </button></li>); })}
          </ul>
        </div>
      </section>

      <section className="rounded-xl bg-card p-5 shadow-sm">
        {!cur ? <p className="text-sm text-ink/50">Select or enrol a student to see their fee ledger.</p> : (() => { const st = feeStatus(cur); return (
          <>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div><p className="text-xs uppercase tracking-widest text-clay">{cur.id}</p><h2 className="font-serif text-3xl">{cur.name}</h2><p className="text-sm text-ink/60">{cur.course} · {cur.phone}</p></div>
              <div className="flex gap-2">{modes.map((m) => <button key={m} onClick={() => setMode(m)} className={`rounded-md border px-3 py-1 text-xs ${mode === m ? "border-gold bg-gold" : "border-ink/15"}`}>{m}</button>)}</div>
            </div>
            <div className="my-4 grid grid-cols-3 gap-2 text-center">
              {[["Course fee", cur.totalFee], ["Paid", st.paid], ["Balance", st.balance]].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-background p-3"><div className="text-xs text-ink/60">{k}</div><div className="font-serif text-2xl">{inr(v as number)}</div></div>
              ))}
            </div>
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs uppercase text-ink/50"><th className="py-2">Instalment</th><th>Amount</th><th>Status</th><th /></tr></thead>
              <tbody className="divide-y divide-ink/10">
                {cur.installments.map((i, idx) => (
                  <tr key={idx}><td className="py-3">{i.label}</td><td>{inr(i.amount)}</td>
                    <td>{i.paidOn ? <span className="text-ink/60">Paid {i.paidOn} · {i.mode}</span> : <span className="text-clay">Due</span>}</td>
                    <td className="text-right">{!i.paidOn && <button onClick={() => collect(cur, idx)} className="rounded-md bg-gold px-3 py-1.5 text-xs font-semibold text-ink">Collect & Print</button>}</td></tr>
                ))}
              </tbody>
            </table>
            {st.balance > 0 && cur.phone && <button onClick={() => remind(cur)} className="mt-4 rounded-md border border-ink/20 px-4 py-2 text-sm">Send WhatsApp balance reminder</button>}
          </>); })()}
      </section>
    </div>
  );
}

function PrintReceipt({ r }: { r: Receipt }) {
  return (
    <div className="print-only mx-auto w-[72mm] p-2 font-mono text-[11px] text-ink">
      <div className="text-center"><b className="text-sm">BC8 Salon & Academy</b><br />Kukatpally, Hyderabad · 9666037224</div>
      <hr className="my-2 border-dashed border-ink" />
      <div>{r.title}: {r.no}<br />{new Date().toLocaleString("en-IN")}<br />{r.name} {r.phone}</div>
      <hr className="my-2 border-dashed border-ink" />
      {r.rows.map(([a, b], i) => <div key={i} className="flex justify-between gap-2"><span>{a}</span><span>{b}</span></div>)}
      {r.summary.map(([a, b]) => <div key={a} className="flex justify-between"><span>{a}</span><span>{b}</span></div>)}
      <hr className="my-2 border-dashed border-ink" />
      <div className="flex justify-between font-bold"><span>TOTAL ({r.mode})</span><span>{inr(r.total)}</span></div>
      <p className="mt-2 text-center">Thank you!</p>
    </div>
  );
}
