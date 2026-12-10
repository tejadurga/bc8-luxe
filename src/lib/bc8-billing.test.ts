import { describe, expect, it } from "vitest";
import { feeStatus, splitFee, totals } from "./bc8-billing";

describe("billing rules", () => {
  it("applies discount before 18% GST", () => {
    expect(totals([{ id: "a", name: "x", price: 10000, qty: 1, artist: "" }], 10)).toEqual({ subtotal: 10000, discount: 1000, taxable: 9000, gst: 1620, total: 10620 });
  });
  it("splits course fee so instalments add up exactly", () => {
    const parts = splitFee(25000, 3);
    expect(parts.map((p) => p.amount)).toEqual([8333, 8333, 8334]);
  });
  it("balance is fee minus paid instalments", () => {
    const s = { id: "1", name: "a", phone: "", course: "Makeup", totalFee: 30000, installments: [{ label: "1", amount: 10000, paidOn: "x" }, { label: "2", amount: 20000 }] };
    expect(feeStatus(s)).toEqual({ paid: 10000, balance: 20000 });
  });
});
