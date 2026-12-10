import { createFileRoute, Outlet } from "@tanstack/react-router";

import { ErpShell } from "@/components/billing/erp-shell";

export const Route = createFileRoute("/billing")({
  component: BillingLayout,
});

function BillingLayout() {
  return <ErpShell><Outlet /></ErpShell>;
}
