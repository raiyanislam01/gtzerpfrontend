import React from "react";
import { BookOpen, Boxes, LayoutDashboard, Settings, ShoppingCart, Users, Wallet } from "lucide-react";
import type { DemoRecord as Row, DemoRecords as Store } from "../../features/erp/erpSlice";

export const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Sales", icon: ShoppingCart },
  { label: "Inventory", icon: Boxes },
  { label: "Full Accounting", icon: BookOpen },
  { label: "Simple Accounting", icon: Wallet },
  { label: "Human Resources", icon: Users },
  { label: "Settings", icon: Settings },
];
export const sections: Record<string, string[]> = {
  Sales: [
    "Sales Orders",
    "Sample Requests",
    "Sales Returns",
    "Purchase Orders",
  ],
  Inventory: ["Product Catalog", "Stock Movements", "Opening Stock"],
  "Full Accounting": ["Chart of Accounts", "Vouchers", "Accounting Setup"],
  "Simple Accounting": ["Income", "Expenses", "Summary"],
  "Human Resources": ["Employees", "Attendance", "Leave"],
  Settings: [
    "Users & Roles",
    "Customers",
    "Suppliers",
    "Products",
    "Units",
    "Payment Types",
    "Financial Years",
    "Accounting Setup",
    "Expense/Income Categories",
    "Departments",
    "Attendance Statuses",
    "Leave Types",
  ],
};
export const collection: Record<string, string> = {
  "Sales Orders": "salesOrders",
  "Sample Requests": "sampleRequests",
  "Sales Returns": "salesReturns",
  "Purchase Orders": "purchaseOrders",
  "Product Catalog": "products",
  "Stock Movements": "movements",
  "Opening Stock": "products",
  "Chart of Accounts": "accounts",
  Vouchers: "vouchers",
  "Accounting Setup": "accounts",
  Income: "simpleTransactions",
  Expenses: "simpleTransactions",
  Summary: "simpleTransactions",
  Employees: "employees",
  Attendance: "attendance",
  Leave: "leaveRequests",
  "Users & Roles": "users",
  Customers: "customers",
  Suppliers: "suppliers",
  Products: "products",
  Units: "units",
  "Payment Types": "paymentTypes",
  "Financial Years": "financialYears",
  "Expense/Income Categories": "categories",
  Departments: "departments",
  "Attendance Statuses": "attendanceStatuses",
  "Leave Types": "leaveTypes",
};
export const fields: Record<
  string,
  {
    label: string;
    key: string;
    type?: string;
    options?: string[];
    required?: boolean;
  }[]
> = {
  "Sales Orders": [
    { label: "Order date", key: "date", type: "date", required: true },
    {
      label: "Customer",
      key: "customerId",
      options: ["cus-northstar", "cus-urban", "cus-harbor", "cus-mira"],
      required: true,
    },
    {
      label: "Payment type",
      key: "payment",
      options: ["Bank transfer", "Card", "Cash", "Mobile banking"],
    },
    { label: "Document remarks", key: "remarks", type: "textarea" },
  ],
  "Sample Requests": [
    { label: "Request date", key: "date", type: "date", required: true },
    {
      label: "Customer",
      key: "customerId",
      options: ["cus-northstar", "cus-urban", "cus-harbor", "cus-mira"],
      required: true,
    },
    { label: "Remarks", key: "remarks", type: "textarea" },
  ],
  "Sales Returns": [
    { label: "Return date", key: "date", type: "date", required: true },
    {
      label: "Customer",
      key: "customerId",
      options: ["cus-northstar", "cus-urban", "cus-harbor", "cus-mira"],
      required: true,
    },
    {
      label: "Original sale",
      key: "saleId",
      options: ["SO-2026-0128", "SO-2026-0127", "SO-2026-0126", "SO-2026-0125"],
    },
    { label: "Reason", key: "remarks", type: "textarea" },
  ],
  "Purchase Orders": [
    { label: "Order date", key: "date", type: "date", required: true },
    {
      label: "Supplier",
      key: "supplierId",
      options: ["sup-greenparts", "sup-sunworks", "sup-flowtech"],
      required: true,
    },
    {
      label: "Payment type",
      key: "payment",
      options: ["Bank transfer", "Card", "Cash"],
    },
    { label: "Document remarks", key: "remarks", type: "textarea" },
  ],
  "Product Catalog": [
    { label: "SKU", key: "sku", required: true },
    { label: "Product name", key: "name", required: true },
    {
      label: "Type",
      key: "type",
      options: ["Finished Good", "Raw Material", "Other"],
    },
    {
      label: "Category", // Prodcuct Category Options
      key: "category",
      options: [
        "Printed 3 Pcs",
        "Printed Sharee",
        "Printed Jursey",
        "Printed 2 Pcs",
        "Printed 1 Pcs",
        "Printed Burkha",
        "Print Paper",
        "Color",
        "Wastage Paper",
        "Wastage Cloth",
        "Wastage 3 Pcs",
        "Wastage 2 Pcs",
        "Wastage 1 Pcs",
        "Wastage Burkha",
        "Wastage Sharee",
        "Wastage Jursey",
        "Others",
      ],
    },
    { label: "Unit", key: "unit", options: ["pcs", "box", "set", "meter"] },
    { label: "Base price", key: "price", type: "number" },
    { label: "Reorder level", key: "reorder", type: "number" },
  ],
  "Opening Stock": [
    {
      label: "Product",
      key: "productId",
      options: [
        "prd-solar-light",
        "prd-irrigation",
        "prd-water-pump",
        "prd-grow-panel",
        "prd-sensor",
        "prd-battery",
      ],
      required: true,
    },
    { label: "Opening quantity", key: "qty", type: "number", required: true },
    { label: "Date", key: "date", type: "date", required: true },
    { label: "Remarks", key: "remarks" },
  ],
  "Stock Movements": [
    { label: "Date", key: "date", type: "date", required: true },
    {
      label: "Product",
      key: "productId",
      options: [
        "prd-solar-light",
        "prd-irrigation",
        "prd-water-pump",
        "prd-grow-panel",
        "prd-sensor",
        "prd-battery",
      ],
      required: true,
    },
    {
      label: "Movement type",
      key: "type",
      options: ["Stock In", "Stock Out", "Adjustment"],
    },
    { label: "Quantity", key: "qty", type: "number", required: true },
    {
      label: "Source",
      key: "source",
      options: [
        "Opening Stock",
        "Purchase Receipt",
        "Sale",
        "Sample",
        "Sales Return",
        "Manual Adjustment",
      ],
    },
    { label: "Source document", key: "sourceDocument" },
    { label: "Reason", key: "remarks" },
  ],
  "Chart of Accounts": [
    { label: "Account code", key: "code", required: true },
    { label: "Account name", key: "name", required: true },
    {
      label: "Ledger category",
      key: "category",
      options: ["Asset", "Liability", "Equity", "Income", "Expense"],
    },
    { label: "Ledger head", key: "head" },
  ],
  Vouchers: [
    { label: "Voucher date", key: "date", type: "date", required: true },
    {
      label: "Voucher type",
      key: "type",
      options: ["Journal", "Receipt", "Payment", "Debit", "Credit"],
    },
    { label: "Reference", key: "reference" },
    { label: "Narration", key: "narration", type: "textarea" },
    {
      label: "Debit account",
      key: "debitAccountId",
      options: [
        "acc-cash",
        "acc-ar",
        "acc-inventory",
        "acc-ap",
        "acc-capital",
        "acc-sales",
        "acc-rent",
        "acc-supplies",
      ],
      required: true,
    },
    {
      label: "Credit account",
      key: "creditAccountId",
      options: [
        "acc-cash",
        "acc-ar",
        "acc-inventory",
        "acc-ap",
        "acc-capital",
        "acc-sales",
        "acc-rent",
        "acc-supplies",
      ],
      required: true,
    },
    { label: "Amount", key: "amount", type: "number", required: true },
  ],
  Income: [
    { label: "Date", key: "date", type: "date", required: true },
    { label: "Amount", key: "amount", type: "number", required: true },
    {
      label: "Payment method",
      key: "payment",
      options: ["Bank transfer", "Card", "Cash", "Mobile banking"],
    },
    {
      label: "Purpose",
      key: "purpose",
      options: ["Product sales", "Service income", "Other income"],
    },
    { label: "Customer", key: "party" },
    { label: "Reference", key: "reference" },
    { label: "Remarks", key: "remarks", type: "textarea" },
  ],
  Expenses: [
    { label: "Date", key: "date", type: "date", required: true },
    { label: "Amount", key: "amount", type: "number", required: true },
    {
      label: "Payment method",
      key: "payment",
      options: ["Bank transfer", "Card", "Cash", "Mobile banking"],
    },
    {
      label: "Purpose",
      key: "purpose",
      options: [
        "Rent & utilities",
        "Inventory purchase",
        "Payroll",
        "Travel",
        "Office supplies",
      ],
    },
    { label: "Supplier", key: "party" },
    { label: "Reference", key: "reference" },
    { label: "Remarks", key: "remarks", type: "textarea" },
  ],
  Employees: [
    { label: "Full name", key: "name", required: true },
    { label: "Email", key: "email", type: "email" },
    { label: "Phone", key: "phone" },
    {
      label: "Department",
      key: "department",
      options: ["Operations", "Sales", "Finance", "Inventory"],
    },
    { label: "Job title", key: "title", required: true },
    { label: "Start date", key: "start", type: "date", required: true },
    {
      label: "Status",
      key: "status",
      options: ["Active", "On Leave", "Inactive"],
    },
  ],
  Attendance: [
    { label: "Attendance date", key: "date", type: "date", required: true },
    {
      label: "Employee",
      key: "employeeId",
      options: ["EMP-0024", "EMP-0025", "EMP-0026", "EMP-0027"],
      required: true,
    },
    {
      label: "Status",
      key: "status",
      options: ["Present", "Absent", "Late", "On Leave"],
    },
    { label: "Check-in", key: "in", type: "time" },
    { label: "Check-out", key: "out", type: "time" },
    { label: "Remarks", key: "remarks" },
  ],
  Leave: [
    {
      label: "Employee",
      key: "employeeId",
      options: ["EMP-0024", "EMP-0025", "EMP-0026", "EMP-0027"],
      required: true,
    },
    {
      label: "Leave type",
      key: "type",
      options: ["Annual leave", "Sick leave", "Personal leave", "Unpaid leave"],
    },
    { label: "Start date", key: "start", type: "date", required: true },
    { label: "End date", key: "end", type: "date", required: true },
    { label: "Reason", key: "reason", type: "textarea", required: true },
  ],
  Customers: [
    { label: "Name", key: "name", required: true },
    { label: "Contact person", key: "contact" },
    { label: "Email", key: "email", type: "email" },
    { label: "Phone", key: "phone" },
    { label: "Address", key: "address", type: "textarea" },
  ],
  Suppliers: [
    { label: "Name", key: "name", required: true },
    { label: "Contact person", key: "contact" },
    { label: "Email", key: "email", type: "email" },
    { label: "Phone", key: "phone" },
    { label: "Address", key: "address", type: "textarea" },
  ],
  "Users & Roles": [
    { label: "Name", key: "name", required: true },
    { label: "Email", key: "email", type: "email", required: true },
    { label: "Role", key: "role", options: ["Administrator", "Staff user"] },
    {
      label: "Demo password",
      key: "password",
      type: "password",
      required: true,
    },
  ],
};

export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(n || 0));
export const customerName = (s: Store, id: string) =>
  s.customers?.find((x) => x.id === id)?.name || id || "—";
export const productName = (s: Store, id: string) =>
  s.products?.find((x) => x.id === id)?.name || id || "—";
export const supplierName = (s: Store, id: string) =>
  s.suppliers?.find((x) => x.id === id)?.name || id || "—";
export const employeeName = (s: Store, id: string) =>
  s.employees?.find((x) => x.id === id)?.name || id || "—";
export const currentStock = (s: Store, id: string) => {
  const p = s.products?.find((x) => x.id === id);
  if (!p) return 0;
  if (Number.isFinite(Number(p.currentQuantity))) return Number(p.currentQuantity);
  return (
    Number(p.openingQuantity ?? p.stock ?? 0) +
    (s.movements || [])
      .filter((m: Row) => m.productId === id && m.status !== "Draft")
      .reduce(
        (n: number, m: Row) =>
          n + (m.type === "Stock Out" ? -Number(m.qty) : Number(m.qty)),
        0,
      )
  );
};
const headers: Record<string, string[]> = {
  "Sales Orders": ["Document", "Customer", "Date", "Lines", "Amount", "Status"],
  "Sample Requests": ["Request", "Customer", "Date", "Items", "Status"],
  "Sales Returns": ["Return", "Customer", "Original sale", "Date", "Status"],
  "Purchase Orders": ["Document", "Supplier", "Date", "Amount", "Status"],
  "Product Catalog": [
    "SKU",
    "Product",
    "Type",
    "Category",
    "On hand",
    "Reorder at",
    "Base price",
    "Stock status",
  ],
  "Stock Movements": [
    "Movement",
    "Date",
    "Product",
    "Type",
    "Quantity",
    "Source",
    "Document",
  ],
  "Opening Stock": [
    "SKU",
    "Product",
    "Current quantity",
    "Reorder level",
    "Unit",
  ],
  "Chart of Accounts": [
    "Code",
    "Account name",
    "Category",
    "Ledger head",
    "Balance",
  ],
  Vouchers: [
    "Voucher",
    "Type",
    "Narration",
    "Date",
    "Debit",
    "Credit",
    "Status",
  ],
  Income: ["Transaction", "Date", "Purpose", "Party", "Payment", "Amount"],
  Expenses: ["Transaction", "Date", "Purpose", "Party", "Payment", "Amount"],
  Employees: [
    "Employee ID",
    "Employee",
    "Department",
    "Job title",
    "Start date",
    "Status",
  ],
  Attendance: [
    "Employee",
    "Department",
    "Status",
    "Check-in",
    "Check-out",
    "Remarks",
  ],
  Leave: ["Request", "Employee", "Leave type", "Dates", "Days", "Status"],
  "Users & Roles": ["Name", "Email", "Role", "Status"],
  Customers: ["Customer", "Contact", "Email", "Phone", "Status"],
  Suppliers: ["Supplier", "Contact", "Email", "Phone", "Status"],
  Products: ["SKU", "Product", "Category", "Unit", "Status"],
};
function rowCells(tab: string, r: Row, s: Store) {
  const status = (v: string) => (
    <span
      className={`badge ${String(v || "")
        .toLowerCase()
        .replaceAll(" ", "-")}`}
    >
      {v || "Active"}
    </span>
  );
  switch (tab) {
    case "Sales Orders":
      return [
        <b>{r.id}</b>,
        customerName(s, r.customerId),
        r.date,
        `${r.lines?.length || 0} items`,
        money(r.total),
        status(r.status),
      ];
    case "Sample Requests":
      return [
        <b>{r.id}</b>,
        customerName(s, r.customerId),
        r.date,
        `${r.lines?.length || 0} items`,
        status(r.status),
      ];
    case "Sales Returns":
      return [
        <b>{r.id}</b>,
        customerName(s, r.customerId),
        r.saleId,
        r.date,
        status(r.status),
      ];
    case "Purchase Orders":
      return [
        <b>{r.id}</b>,
        supplierName(s, r.supplierId),
        r.date,
        money(r.total),
        status(r.status),
      ];
    case "Product Catalog": { 
      const qty = currentStock(s, r.id);
      return [
        <span className="code">{r.sku}</span>,
        <b>{r.name}</b>,
        r.type,
        r.category,
        `${qty} ${r.unit}`,
        r.reorder,
        money(r.price),
        status(qty <= r.reorder ? "Low stock" : "In stock"),
      ]; // Product Catalog row cells include SKU, Product name, Type, Category, Current quantity with unit, Reorder level, Base price formatted as currency, and Stock status based on current quantity compared to reorder level.
    }
    case "Stock Movements":
      return [
        <b>{r.id}</b>,
        r.date,
        productName(s, r.productId),
        r.type,
        `${r.type === "Stock Out" ? "−" : "+"}${r.qty}`,
        r.source,
        r.sourceDocument || "—",
      ];
    case "Opening Stock":
      return [
        <span className="code">{r.sku}</span>,
        <b>{r.name}</b>,
        currentStock(s, r.id),
        r.reorder,
        r.unit,
      ];
    case "Chart of Accounts":
      return [
        <span className="code">{r.code}</span>,
        <b>{r.name}</b>,
        r.category,
        r.head,
        money(r.balance),
      ];
    case "Vouchers":
      return [
        <b>{r.id}</b>,
        r.type,
        r.narration,
        r.date,
        money(r.lines?.reduce((a: number, l: Row) => a + l.debit, 0)),
        money(r.lines?.reduce((a: number, l: Row) => a + l.credit, 0)),
        status(r.status),
      ];
    case "Income":
    case "Expenses":
      return [
        <b>{r.id}</b>,
        r.date,
        r.purpose,
        r.party || "—",
        r.payment,
        money(r.amount),
      ];
    case "Employees":
      return [
        <b>{r.id}</b>,
        <b>{r.name}</b>,
        r.department,
        r.title,
        r.start,
        status(r.status),
      ];
    case "Attendance": {
      const e = s.employees?.find((x) => x.id === r.employeeId);
      return [
        <b>{employeeName(s, r.employeeId)}</b>,
        e?.department,
        status(r.status),
        r.in || "—",
        r.out || "—",
        r.remarks || "—",
      ];
    }
    case "Leave":
      return [
        <b>{r.id}</b>,
        employeeName(s, r.employeeId),
        r.type,
        `${r.start} – ${r.end}`,
        r.days || 1,
        status(r.status),
      ];
    case "Users & Roles":
      return [
        <b>{r.name}</b>,
        r.email,
        r.role,
        status(r.active === false ? "Inactive" : "Active"),
      ];
    case "Customers":
    case "Suppliers":
      return [
        <b>{r.name}</b>,
        r.contact,
        r.email,
        r.phone,
        status(r.active === false ? "Inactive" : "Active"),
      ];
    case "Products":
      return [
        <span className="code">{r.sku}</span>,
        <b>{r.name}</b>,
        r.category,
        r.unit,
        status(r.active === false ? "Inactive" : "Active"),
      ];
    default:
      return [
        <b>{r.name || r.id || r.code}</b>,
        r.description || r.code || r.start || "Configured",
        status(r.active === false ? "Inactive" : "Active"),
      ];
  }
}

export function DataTable({
  rows,
  tab,
  store,
  onRow,
  renderAction,
}: {
  rows: Row[];
  tab: string;
  store: Store;
  onRow: (r: Row) => void;
  renderAction?: (r: Row) => React.ReactNode;
}) {
  const cols = headers[tab] || ["Name", "Description", "Status"];
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {cols.map((c) => (
              <th key={c}>{c.toUpperCase()}</th>
            ))}
            {renderAction && <th>QUICK ACTION</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id || i} onClick={() => onRow(r)}>
              {rowCells(tab, r, store).map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
              {renderAction && (
                <td onClick={(e) => e.stopPropagation()}>{renderAction(r)}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
