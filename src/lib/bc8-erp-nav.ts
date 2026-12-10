// Sidebar structure for the BC8 billing app. Inventory and Finance are intentionally excluded (client request).
export type NavIcon = "home" | "calendar" | "users" | "receipt" | "academy" | "scissors" | "box" | "user" | "crown" | "gift" | "megaphone" | "chart" | "settings";
export type NavGroup = { id: string; label: string; icon: NavIcon; children?: [label: string, section: string][] };

export const erpNav: NavGroup[] = [
  { id: "dashboard", label: "Dashboard", icon: "home" },
  { id: "appointments", label: "Appointments", icon: "calendar", children: [["Appointment Calendar", "appointments-calendar"], ["Appointment List", "appointments-list"], ["New Appointment", "appointments-new"], ["Walk-in / Queue", "appointments-walkin"]] },
  { id: "customers", label: "Customers", icon: "users", children: [["Customer List", "customers-list"], ["Customer Profile", "customers-profile"], ["Customer History", "customers-history"]] },
  { id: "pos", label: "Salon POS", icon: "receipt", children: [["New Bill", "pos"], ["Held Bills", "pos-held"], ["Completed Bills", "pos-completed"], ["Refunds", "pos-refunds"], ["Payment History", "pos-payments"]] },
  { id: "academy", label: "Academy Fees", icon: "academy", children: [["Student Fees", "pos?tab=academy"], ["Enrolments", "academy-enrolments"], ["Fee Reminders", "academy-reminders"]] },
  { id: "services", label: "Services", icon: "scissors", children: [["Service Master", "services-master"], ["Service Categories", "services-categories"], ["Service Pricing", "services-pricing"], ["Service Packages", "services-packages"]] },
  { id: "products", label: "Products", icon: "box", children: [["Product Master", "products-master"], ["Product Categories", "products-categories"], ["Brands", "products-brands"]] },
  { id: "staff", label: "Staff", icon: "user", children: [["Employee Master", "staff-master"], ["Attendance", "staff-attendance"], ["Shifts", "staff-shifts"], ["Stylist Performance", "staff-performance"], ["Commission", "staff-commission"]] },
  { id: "membership", label: "Membership", icon: "crown", children: [["Membership Plans", "membership-plans"], ["Customer Memberships", "membership-customers"], ["Membership Usage", "membership-usage"]] },
  { id: "packages", label: "Packages", icon: "gift", children: [["Package Master", "packages-master"], ["Customer Packages", "packages-customers"], ["Package Usage", "packages-usage"]] },
  { id: "marketing", label: "Marketing", icon: "megaphone", children: [["Coupons", "marketing-coupons"], ["Offers", "marketing-offers"], ["Loyalty Points", "marketing-loyalty"], ["Customer Campaigns", "marketing-campaigns"]] },
  { id: "reports", label: "Reports", icon: "chart", children: [["Sales Report", "reports-sales"], ["Service Report", "reports-services"], ["Product Sales", "reports-products"], ["Customer Report", "reports-customers"], ["Appointment Report", "reports-appointments"], ["Staff Report", "reports-staff"], ["Commission Report", "reports-commission"], ["Payment Report", "reports-payments"], ["Feedback Report", "reports-feedback"]] },
  { id: "admin", label: "Administration", icon: "settings", children: [["Users", "admin-users"], ["Roles", "admin-roles"], ["Branches", "admin-branches"], ["Tax Configuration", "admin-tax"], ["Payment Methods", "admin-payment-methods"], ["Application Settings", "admin-settings"]] },
];

export function findSection(section: string) {
  for (const g of erpNav) for (const [label, s] of g.children ?? []) if (s === section) return { group: g, label };
  return null;
}
