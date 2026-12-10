// Pure billing rules for the BC8 front-desk counter. Prices are sample values — edit freely.
export type ServiceItem = { id: string; name: string; category: string; price: number; minutes: number };
export type CartLine = { id: string; name: string; price: number; qty: number; artist: string };
export type PayMode = "UPI" | "Cash" | "Card";

export const GST_RATE = 0.18;
export const ARTISTS = ["Front desk", "Senior Artist", "Hair Stylist", "PMU Artist", "Nail Technician"];

export const serviceCatalog: ServiceItem[] = [
  { id: "bridal-hd", name: "Bridal HD Makeup", category: "Makeup", price: 12000, minutes: 120 },
  { id: "party-makeup", name: "Party Makeup", category: "Makeup", price: 3500, minutes: 60 },
  { id: "airbrush", name: "Airbrush Makeup", category: "Makeup", price: 15000, minutes: 120 },
  { id: "bridal-hair", name: "Bridal Hairstyle", category: "Hair", price: 3000, minutes: 60 },
  { id: "hair-spa", name: "Hair Spa", category: "Hair", price: 1500, minutes: 45 },
  { id: "saree-drape", name: "Saree Draping", category: "Hair", price: 800, minutes: 20 },
  { id: "microblading", name: "Eyebrow Microblading", category: "PMU", price: 9000, minutes: 120 },
  { id: "lip-blush", name: "Lip Blush (PMU)", category: "PMU", price: 8500, minutes: 90 },
  { id: "bb-glow", name: "BB Glow Treatment", category: "PMU", price: 4500, minutes: 60 },
  { id: "tattoo-small", name: "Tattoo (small)", category: "Tattoo", price: 2500, minutes: 60 },
  { id: "nail-ext", name: "Nail Extensions", category: "Nails & Mehendi", price: 2000, minutes: 90 },
  { id: "bridal-mehendi", name: "Bridal Mehendi", category: "Nails & Mehendi", price: 5000, minutes: 180 },
  { id: "facial", name: "Facial", category: "Skin & Spa", price: 1800, minutes: 60 },
  { id: "waxing", name: "Full Arms Waxing", category: "Skin & Spa", price: 600, minutes: 30 },
  { id: "fade-cut", name: "Fade Cut & Styling", category: "Men", price: 500, minutes: 40 },
  { id: "beard", name: "Beard Styling", category: "Men", price: 300, minutes: 20 },
];

export function totals(lines: CartLine[], discountPct: number) {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const pct = Math.min(Math.max(discountPct || 0, 0), 100);
  const discount = Math.round((subtotal * pct) / 100);
  const taxable = subtotal - discount;
  const gst = Math.round(taxable * GST_RATE);
  return { subtotal, discount, taxable, gst, total: taxable + gst };
}

export type Installment = { label: string; amount: number; paidOn?: string; mode?: PayMode };
export type Student = { id: string; name: string; phone: string; course: string; totalFee: number; installments: Installment[] };

export function feeStatus(s: Student) {
  const paid = s.installments.filter((i) => i.paidOn).reduce((a, i) => a + i.amount, 0);
  return { paid, balance: Math.max(s.totalFee - paid, 0) };
}

export function splitFee(totalFee: number, parts: number): Installment[] {
  const n = Math.max(1, Math.floor(parts));
  const base = Math.floor(totalFee / n);
  return Array.from({ length: n }, (_, i) => ({
    label: i === 0 ? "Admission / 1st instalment" : `Instalment ${i + 1}`,
    amount: i === n - 1 ? totalFee - base * (n - 1) : base,
  }));
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export function receiptText(o: { title: string; no: string; name: string; phone: string; lines: string[]; total: number; mode: string }) {
  return [`*BC8 Salon & Academy* — Kukatpally`, `${o.title} ${o.no}`, `${o.name} (${o.phone})`, "", ...o.lines, "", `*Total: ${inr(o.total)}* · Paid by ${o.mode}`, "Thank you! Call 9666037224"].join("\n");
}

export const waLink = (phone: string, text: string) => {
  const d = phone.replace(/\D/g, "");
  return `https://wa.me/${d.length === 10 ? "91" + d : d}?text=${encodeURIComponent(text)}`;
};
