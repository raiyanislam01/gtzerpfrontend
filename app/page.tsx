"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Providers } from "./providers";
import { replaceRecords, setCurrentUser, setHydrated, type DemoRecord as Row, type DemoRecords as Store, type DemoUser } from "../features/erp/erpSlice";
import type { AppDispatch, RootState } from "../features/erp/store";
import {
  Activity,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowLeftRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Boxes,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Clock3,
  FilePlus2,
  FileText,
  Filter,
  Grid2X2,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  X,
} from "lucide-react";

import { sections, collection, fields, money, customerName, productName, supplierName, employeeName, currentStock, DataTable } from "../components/erp/data-table";
import { Sidebar } from "../components/layout/Sidebar";
import { LoginPage } from "../components/auth/LoginPage";
import { RecordModal } from "../components/erp/RecordModal";
import { DetailDialog } from "../components/erp/DetailDialog";
import { Topbar } from "../components/layout/Topbar";
import { Dashboard } from "../components/dashboard/Dashboard";
import { api } from "../lib/api-client";

function ERPWorkspace() {
  const dispatch = useDispatch<AppDispatch>();
  const { records: store, user, hydrated: loaded } = useSelector((state: RootState) => state.erp);
  const setStore = (next: Store | ((previous: Store) => Store)) => dispatch(replaceRecords((typeof next === "function" ? next(store) : next) as Store));
  const setUser = (next: DemoUser) => dispatch(setCurrentUser(next));
  const setLoaded = (next: boolean) => dispatch(setHydrated(next));
  const [page, setPage] = useState("Overview"),
    [currentPage, setCurrentPage] = useState(1),
    [tab, setTab] = useState(""),
    [query, setQuery] = useState(""),
    [statusFilter, setStatusFilter] = useState("All statuses"),
    [dateFilter, setDateFilter] = useState("");
  const [modal, setModal] = useState(false),
    [detail, setDetail] = useState<Row | null>(null),
    [toast, setToast] = useState(""),
    [mobileNav, setMobileNav] = useState(false),
    [loginError, setLoginError] = useState("");
  const [form, setForm] = useState<Record<string, string>>({});
  const [lineItems, setLineItems] = useState<Row[]>([]);
  const [editingId, setEditingId] = useState("");
  const [apiMode, setApiMode] = useState(false);
  const [apiDashboard, setApiDashboard] = useState<Record<string, any> | null>(null);
  const [remoteRows, setRemoteRows] = useState<Row[]>([]);
  const [remoteTotal, setRemoteTotal] = useState(0);
  const [remoteHasMore, setRemoteHasMore] = useState(false);
  const [cursorHistory, setCursorHistory] = useState<(string | undefined)[]>([undefined]);
  const [dataBusy, setDataBusy] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);
  const refreshRef = useRef(0);
  useEffect(() => {
    let active = true;
    api.me().then(({ user: remoteUser }) => {
      if (!active) return;
      setUser({ id: remoteUser.sub, name: remoteUser.name, email: remoteUser.email, role: remoteUser.role });
      setApiMode(true);
    }).catch(() => {
      if (active) setLoaded(true);
    });
    return () => { active = false; };
  }, []);
  useEffect(() => { if (user) setLoaded(true); }, [user]);
  useEffect(() => {
    if (!apiMode) return;
    let active = true;
    const referenceKinds = ["customers", "suppliers", "products", "accounts", "employees", "users", "settings", "paymentTypes", "units", "financialYears", "categories", "departments", "attendanceStatuses", "leaveTypes"];
    Promise.all(referenceKinds.map(async (kind) => [kind, await api.listAll<Row>(kind)] as const))
      .then((entries) => { if (active) setStore((previous) => ({ ...previous, ...Object.fromEntries(entries) })); })
      .catch((error) => { if (active) setToast(error.message || "Could not load ERP setup data"); });
    api.dashboard().then(({ data }) => { if (active) setApiDashboard(data); }).catch((error) => { if (active) setToast(error.message); });
    return () => { active = false; };
  }, [apiMode]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(""), 3200);
      return () => clearTimeout(t);
    }
  }, [toast]);
  const setSection = (p: string) => {
    setPage(p);
    setTab(sections[p]?.[0] || "");
    setQuery("");
    setStatusFilter("All statuses");
    setMobileNav(false);
  };
  const dataKey = collection[tab] || "";
  useEffect(() => { setCursorHistory([undefined]); setCurrentPage(1); }, [dataKey, query, statusFilter, dateFilter, tab]);
  useEffect(() => {
    if (!apiMode || !dataKey || tab === "Opening Stock" || tab === "Accounting Setup" || tab === "Summary") return;
    let active = true;
    const requestId = ++refreshRef.current;
    setDataBusy(true);
    const cursor = cursorHistory[currentPage - 1];
    api.list<Row>(dataKey, { limit: 10, after: cursor, q: query.length >= 2 ? query : undefined, status: statusFilter === "All statuses" ? undefined : statusFilter, date: dateFilter || undefined, type: tab === "Income" ? "Income" : tab === "Expenses" ? "Expense" : undefined, includeTotal: currentPage === 1 ? "true" : undefined })
      .then(({ data, pagination }) => {
        if (!active || requestId !== refreshRef.current) return;
        setRemoteRows(data); setRemoteTotal(pagination.total ?? Math.max(remoteTotal, (currentPage - 1) * 10 + data.length));
        if (dataKey === "products") setStore((previous) => ({ ...previous, products: [...data, ...(previous.products || []).filter((row: Row) => !data.some((item) => item.id === row.id))] }));
        setRemoteHasMore(pagination.hasMore);
        if (pagination.nextCursor) setCursorHistory((old) => { if (old[currentPage] === pagination.nextCursor) return old; const next = [...old]; next[currentPage] = pagination.nextCursor || undefined; return next; });
      })
      .catch((error) => { if (active) setToast(error.message || "Could not load records from API"); })
      .finally(() => { if (active) setDataBusy(false); });
    return () => { active = false; };
  }, [apiMode, dataKey, query, statusFilter, dateFilter, currentPage, cursorHistory, tab, reloadToken]);
  const allRows: Row[] = useMemo(
    () =>
      dataKey
        ? (store[dataKey] || []).filter((r: Row) => {
            if (
              (tab === "Income" && r.type !== "Income") ||
              (tab === "Expenses" && r.type !== "Expense")
            )
              return false;
            const txt = Object.values(r).join(" ").toLowerCase();
            if (query && !txt.includes(query.toLowerCase())) return false;
            if (statusFilter !== "All statuses" && r.status !== statusFilter)
              return false;
            if (dateFilter && r.date !== dateFilter) return false;
            return true;
          })
        : [],
    [store, dataKey, tab, query, statusFilter, dateFilter],
  );
  const pageSize = 10;
  const pageCount = apiMode ? Math.max(1, Math.ceil(remoteTotal / pageSize)) : Math.max(1, Math.ceil(allRows.length / pageSize));
  const pageRows = apiMode ? remoteRows : allRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const customers = store.customers || [],
    products = store.products || [],
    orders = store.salesOrders || [];
  const totalRevenue = (store.simpleTransactions || [])
    .filter((r: Row) => r.type === "Income")
    .reduce((a: number, r: Row) => a + r.amount, 0);
  const totalExpenses = (store.simpleTransactions || [])
    .filter((r: Row) => r.type === "Expense")
    .reduce((a: number, r: Row) => a + r.amount, 0);
  const lowStock = products.filter(
    (p: Row) => currentStock(store, p.id) <= p.reorder,
  );
  const isAdmin = user?.role === "Administrator";
  function openCreate() {
    setEditingId("");
    setForm({ date: new Date().toISOString().slice(0, 10) });
    setLineItems([{}]);
    setModal(true);
  }
  async function createRecord(e: React.FormEvent) {
    e.preventDefault();
    const fs = fields[tab] || [];
    for (const f of fs.filter((x) => x.required)) {
      if (!form[f.key]?.trim()) {
        setToast(`${f.label} is required`);
        return;
      }
    }
    if (
      [
        "Sales Orders",
        "Sample Requests",
        "Sales Returns",
        "Purchase Orders",
      ].includes(tab)
    ) {
      if (
        !lineItems.length ||
        lineItems.some((l) => !l.productId || Number(l.qty) <= 0)
      ) {
        setToast("Add a product and a positive quantity to every line");
        return;
      }
      if (
        ["Sales Orders", "Purchase Orders"].includes(tab) &&
        lineItems.some((l) => Number(l.price) < 0 || l.price === "")
      ) {
        setToast("Line prices must be zero or greater");
        return;
      }
    }
    if (tab === "Vouchers" && Number(form.amount) <= 0) {
      setToast("Voucher amount must be positive");
      return;
    }
    if (tab === "Sales Orders") {
      if (form.payment === "Bank transfer" && !form.paymentBankAccount) {
        setToast("Select the bank account receiving this payment");
        return;
      }
      if (form.payment === "Mobile banking" && !form.mobileNumber?.trim()) {
        setToast("Enter the mobile banking number for this payment");
        return;
      }
      if (form.payment === "Cash" && !form.paymentProofFilename) {
        setToast("Attach a cash slip, receipt, or voucher");
        return;
      }
      if (form.payment === "Card" && !form.paymentReference?.trim()) {
        setToast("Enter the card payment reference");
        return;
      }
    }
    if (editingId) {
      if (apiMode) {
        try {
          const { data: updated } = await api.update<Row>(dataKey, editingId, { ...form, amount: Number(form.amount || 0) });
          setStore((x) => ({ ...x, [dataKey]: (x[dataKey] || []).map((r: Row) => r.id === editingId ? updated : r) }));
          setModal(false); setToast(`${editingId} updated`); setEditingId(""); setReloadToken((v) => v + 1); return;
        } catch (error) { setToast(error instanceof Error ? error.message : "Update failed"); return; }
      }
      setStore((x) => ({
        ...x,
        [dataKey]: (x[dataKey] || []).map((r: Row) =>
          r.id === editingId
            ? { ...r, ...form, amount: Number(form.amount || r.amount || 0) }
            : r,
        ),
      }));
      setModal(false);
      setToast(`${editingId} updated`);
      setEditingId("");
      return;
    }
    const key = dataKey;
    if (tab === "Opening Stock") {
      const p = products.find((x: Row) => x.id === form.productId);
      if (!p) {
        setToast("Select a product");
        return;
      }
      const qty = Number(form.qty);
      const movement = {
        id: apiMode ? `MV-${new Date().getFullYear()}-${globalThis.crypto?.randomUUID?.().slice(0, 8).toUpperCase() || Math.random().toString(36).slice(2, 10).toUpperCase()}` : `MV-2026-${String((store.movements || []).length + 183).padStart(4, "0")}`,
        date: form.date,
        productId: p.id,
        type: "Stock In",
        qty,
        source: "Opening Stock",
        sourceDocument: "Opening stock balance",
        remarks: form.remarks || "Opening balance setup",
        createdBy: user?.name,
        status: "Posted",
      };
      if (apiMode) {
        try {
          const created = await api.create<Row>("movements", movement);
          await api.action("movements", created.data.id, "post");
          setModal(false); setToast("Opening stock posted and movement recorded"); setReloadToken((v) => v + 1); return;
        } catch (error) { setToast(error instanceof Error ? error.message : "Could not post opening stock"); return; }
      }
      setStore((x) => ({
        ...x,
        movements: [movement, ...(x.movements || [])],
      }));
      setModal(false);
      setToast("Opening stock posted and movement recorded");
      return;
    }
    const prefix: Record<string, string> = {
      salesOrders: "SO",
      sampleRequests: "SR",
      salesReturns: "RET",
      purchaseOrders: "PO",
      movements: "MV",
      vouchers: "JV",
      simpleTransactions: "TR",
      employees: "EMP",
      leaveRequests: "LV",
    };
    const count = (store[key] || []).length + 1;
    const randomSuffix = globalThis.crypto?.randomUUID?.().slice(0, 8).toUpperCase() || Math.random().toString(36).slice(2, 10).toUpperCase();
    const id = apiMode
      ? `${prefix[key] || key.slice(0, 3).toUpperCase()}-${new Date().getFullYear()}-${randomSuffix}`
      : prefix[key]
        ? `${prefix[key]}-2026-${String(count + 100).padStart(4, "0")}`
        : `${key.slice(0, 3).toUpperCase()}-${String(count).padStart(4, "0")}`;
    const item: Row = {
      ...form,
      id,
      status: key === "attendance" ? form.status || "Present" : "Draft",
      active: true,
    };
    for (const f of fs)
      if (f.type === "number") item[f.key] = Number(form[f.key] || 0);
    if (key === "simpleTransactions")
      item.type = tab === "Income" ? "Income" : "Expense";
    if (
      [
        "salesOrders",
        "sampleRequests",
        "salesReturns",
        "purchaseOrders",
      ].includes(key)
    )
      item.lines = lineItems.map((l) => ({
        productId: l.productId,
        qty: Number(l.qty),
        price: Number(
          l.price ||
            products.find((p: Row) => p.id === l.productId)?.price ||
            0,
        ),
        remarks: l.remarks || "",
      }));
    if (key === "salesOrders" || key === "purchaseOrders")
      item.total = item.lines.reduce(
        (a: number, l: Row) => a + l.qty * l.price,
        0,
      );
    if (key === "vouchers")
      item.lines = [
        {
          accountId: form.debitAccountId,
          debit: Number(form.amount),
          credit: 0,
        },
        {
          accountId: form.creditAccountId,
          debit: 0,
          credit: Number(form.amount),
        },
      ];
    if (key === "employees")
      item.history = [
        {
          date: item.start,
          department: item.department,
          title: item.title,
          status: item.status,
          notes: "Joined GreenTech Zone",
        },
      ];
    if (key === "leaveRequests")
      item.days = Math.max(
        1,
        Math.round(
          (new Date(item.end).getTime() - new Date(item.start).getTime()) /
            86400000,
        ) + 1,
      );
    if (apiMode) {
      try {
        const { data: saved } = await api.create<Row>(key, item);
        setStore((x) => ({ ...x, [key]: [saved, ...(x[key] || []).filter((r: Row) => r.id !== saved.id)] }));
        setModal(false); setToast(`${saved.id} saved as a draft`); setReloadToken((v) => v + 1);
        api.dashboard().then(({ data }) => setApiDashboard(data)).catch(() => undefined);
        return;
      } catch (error) { setToast(error instanceof Error ? error.message : "Could not save record"); return; }
    }
    setStore((x) => ({ ...x, [key]: [item, ...(x[key] || [])] }));
    setModal(false);
    setToast(`${id} saved as a draft`);
  }
  async function updateStatus(r: Row, next: string) {
    if (
      !window.confirm(
        `${next} ${r.id}? This demo action updates linked records.`,
      )
    )
      return;
    if (apiMode) {
      const actionByStatus: Record<string, string> = { Posted: "post", Approved: dataKey === "sampleRequests" ? "approve" : "approve", Accepted: "accept", Submitted: "submit", Received: "receive", Rejected: "reject" };
      try {
        const action = actionByStatus[next];
        if (!action) throw new Error("This workflow action is not supported by the API");
        const { data: result } = await api.action<Row>(dataKey, r.id, action);
        setStore((x) => ({ ...x, [dataKey]: (x[dataKey] || []).map((row: Row) => row.id === r.id ? { ...row, ...result } : row) }));
        setToast(`${r.id} updated to ${next}`); setReloadToken((v) => v + 1);
        api.dashboard().then(({ data }) => setApiDashboard(data)).catch(() => undefined);
      } catch (error) { setToast(error instanceof Error ? error.message : "Workflow action failed"); }
      return;
    }
    const key = dataKey;
    let nextStore: Store = { ...store };
    if (key === "vouchers" && next === "Posted") {
      const voucher = (store.vouchers || []).find((x: Row) => x.id === r.id);
      const lines: Row[] = voucher?.lines || [];
      const debit = lines.reduce((n, l) => n + Number(l.debit || 0), 0),
        credit = lines.reduce((n, l) => n + Number(l.credit || 0), 0);
      if (
        lines.length < 2 ||
        lines.some(
          (l) => !l.accountId || Number(l.debit) > 0 === Number(l.credit) > 0,
        ) ||
        Math.abs(debit - credit) > 0.001
      ) {
        setToast(
          "Voucher cannot post: enter at least two valid, balanced debit and credit lines.",
        );
        return;
      }
      nextStore.accounts = store.accounts.map((a: Row) => {
        const amount = lines
          .filter((l) => l.accountId === a.id)
          .reduce(
            (n, l) =>
              n +
              (a.category === "Asset" || a.category === "Expense"
                ? Number(l.debit) - Number(l.credit)
                : Number(l.credit) - Number(l.debit)),
            0,
          );
        return { ...a, balance: Number(a.balance || 0) + amount };
      });
    }
    nextStore[key] = (store[key] || []).map((x: Row) =>
      x.id === r.id ? { ...x, status: next } : x,
    );
    let movementSequence = (store.movements || []).length + 182;
    const movement = (
      productId: string,
      qty: number,
      type: string,
      source: string,
      document: string,
    ) => ({
      id: `MV-2026-${String(++movementSequence).padStart(4, "0")}`,
      date: new Date().toISOString().slice(0, 10),
      productId,
      type,
      qty,
      source,
      sourceDocument: document,
      remarks: `${source} posted`,
      createdBy: user?.name,
      status: "Posted",
    });
    if (key === "salesOrders" && next === "Posted") {
      const fresh = (store.salesOrders || []).find((x: Row) => x.id === r.id);
      for (const line of fresh?.lines || []) {
        const p = nextStore.products.find((x: Row) => x.id === line.productId);
        if (p && currentStock(nextStore, p.id) < line.qty) {
          setToast(`Not enough stock for ${p.name}`);
          return;
        }
        (nextStore.movements as Row[]).unshift(
          movement(line.productId, line.qty, "Stock Out", "Sale", r.id),
        );
      }
      if (store.settings?.fullAccountingAutomation) {
        const voucher = {
          id: `JV-2026-${String((store.vouchers || []).length + 319).padStart(4, "0")}`,
          type: "Journal",
          date: new Date().toISOString().slice(0, 10),
          reference: r.id,
          narration: `Sales order ${r.id}`,
          status: "Posted",
          source: r.id,
          lines: [
            { accountId: "acc-ar", debit: r.total, credit: 0 },
            { accountId: "acc-sales", debit: 0, credit: r.total },
          ],
        };
        (nextStore.vouchers as Row[]).unshift(voucher);
        nextStore.salesOrders = nextStore.salesOrders.map((o: Row) =>
          o.id === r.id ? { ...o, voucherId: voucher.id } : o,
        );
      }
    }
    if (key === "sampleRequests" && next === "Approved") {
      const fresh = (store.sampleRequests || []).find(
        (x: Row) => x.id === r.id,
      );
      let cost = 0;
      for (const l of fresh?.lines || []) {
        const p = nextStore.products.find((x: Row) => x.id === l.productId);
        if (p && currentStock(nextStore, p.id) < l.qty) {
          setToast(`Not enough stock for ${p.name}`);
          return;
        }
        if (p) cost += p.price * l.qty;
        (nextStore.movements as Row[]).unshift(
          movement(l.productId, l.qty, "Stock Out", "Sample", r.id),
        );
      }
      if (store.settings?.sampleExpensePolicy && cost > 0) {
        const v = {
          id: `JV-2026-${String((store.vouchers || []).length + 319).padStart(4, "0")}`,
          type: "Journal",
          date: fresh?.date,
          reference: r.id,
          narration: `Sample expense ${r.id}`,
          status: "Posted",
          source: r.id,
          lines: [
            { accountId: "acc-supplies", debit: cost, credit: 0 },
            { accountId: "acc-inventory", debit: 0, credit: cost },
          ],
        };
        (nextStore.vouchers as Row[]).unshift(v);
      }
    }
    if (key === "salesReturns" && next === "Accepted") {
      const fresh = (store.salesReturns || []).find((x: Row) => x.id === r.id);
      let amount = 0;
      for (const l of fresh?.lines || []) {
        const p = nextStore.products.find((x: Row) => x.id === l.productId);
        if (p) amount += p.price * l.qty;
        (nextStore.movements as Row[]).unshift(
          movement(l.productId, l.qty, "Stock In", "Sales Return", r.id),
        );
      }
      if (store.settings?.fullAccountingAutomation && amount > 0) {
        const v = {
          id: `JV-2026-${String((store.vouchers || []).length + 319).padStart(4, "0")}`,
          type: "Journal",
          date: fresh?.date,
          reference: r.id,
          narration: `Sales return ${r.id}`,
          status: "Posted",
          source: r.id,
          lines: [
            { accountId: "acc-sales", debit: amount, credit: 0 },
            { accountId: "acc-ar", debit: 0, credit: amount },
          ],
        };
        (nextStore.vouchers as Row[]).unshift(v);
        nextStore.salesReturns = nextStore.salesReturns.map((o: Row) =>
          o.id === r.id ? { ...o, voucherId: v.id } : o,
        );
      }
    }
    if (key === "purchaseOrders" && next === "Received") {
      const fresh = (store.purchaseOrders || []).find(
        (x: Row) => x.id === r.id,
      );
      for (const l of fresh?.lines || []) {
        (nextStore.movements as Row[]).unshift(
          movement(l.productId, l.qty, "Stock In", "Purchase Receipt", r.id),
        );
      }
      if (
        store.settings?.fullAccountingAutomation &&
        store.settings?.purchaseReceiptVoucher &&
        fresh?.total > 0
      ) {
        const v = {
          id: `JV-2026-${String((store.vouchers || []).length + 319).padStart(4, "0")}`,
          type: "Journal",
          date: fresh.date,
          reference: r.id,
          narration: `Purchase receipt ${r.id}`,
          status: "Posted",
          source: r.id,
          lines: [
            { accountId: "acc-inventory", debit: fresh.total, credit: 0 },
            { accountId: "acc-ap", debit: 0, credit: fresh.total },
          ],
        };
        (nextStore.vouchers as Row[]).unshift(v);
      }
    }
    if (key === "movements" && next === "Posted") {
      const fresh = (store.movements || []).find((x: Row) => x.id === r.id);
      if (
        fresh?.type === "Stock Out" &&
        currentStock(store, fresh.productId) < Number(fresh.qty)
      ) {
        setToast(
          `This movement would make stock negative for ${productName(store, fresh.productId)}`,
        );
        return;
      }
    }
    setStore(nextStore);
    setToast(`${r.id} updated to ${next}`);
  }
  function showStatusActions(r: Row) {
    if (!isAdmin && ["vouchers", "accounts"].includes(dataKey)) return null;
    if (dataKey === "simpleTransactions")
      return (
        <span className="action-pair">
          <button
            className="mini-action"
            onClick={(e) => {
              e.stopPropagation();
              setEditingId(r.id);
              setForm(
                Object.fromEntries(
                  Object.entries(r).map(([k, v]) => [k, String(v ?? "")]),
                ),
              );
              setModal(true);
            }}
          >
            Edit
          </button>
          <button
            className="mini-action reject-action"
            onClick={(e) => {
              e.stopPropagation();
              if (window.confirm(`Delete ${r.id}? This cannot be undone.`)) {
                if (apiMode) {
                  void api.remove("simpleTransactions", r.id).then(() => {
                    setStore((x) => ({ ...x, simpleTransactions: x.simpleTransactions.filter((t: Row) => t.id !== r.id) }));
                    setToast(`${r.id} deleted`); setReloadToken((v) => v + 1);
                  }).catch((error) => setToast(error instanceof Error ? error.message : "Delete failed"));
                  return;
                }
                setStore((x) => ({
                  ...x,
                  simpleTransactions: x.simpleTransactions.filter(
                    (t: Row) => t.id !== r.id,
                  ),
                }));
                setToast(`${r.id} deleted`);
              }
            }}
          >
            Delete
          </button>
        </span>
      );
    if (dataKey === "leaveRequests" && r.status === "Pending")
      return (
        <span className="action-pair">
          <button
            className="mini-action"
            onClick={(e) => {
              e.stopPropagation();
              updateStatus(r, "Approved");
            }}
          >
            Approve
          </button>
          <button
            className="mini-action reject-action"
            onClick={(e) => {
              e.stopPropagation();
              updateStatus(r, "Rejected");
            }}
          >
            Reject
          </button>
        </span>
      );
    if (["Draft", "Submitted", "Pending"].includes(r.status)) {
      const next =
        dataKey === "sampleRequests"
          ? "Approved"
          : dataKey === "salesReturns"
            ? "Accepted"
            : dataKey === "purchaseOrders"
              ? r.status === "Submitted"
                ? "Received"
                : "Submitted"
              : r.status === "Pending"
                ? "Approved"
                : "Posted";
      const label =
        dataKey === "sampleRequests"
          ? "Approve"
          : dataKey === "salesReturns"
            ? "Accept"
            : dataKey === "purchaseOrders"
              ? r.status === "Submitted"
                ? "Receive goods"
                : "Submit order"
              : r.status === "Pending"
                ? "Review"
                : "Post";
      return (
        <button
          className="mini-action"
          onClick={(e) => {
            e.stopPropagation();
            updateStatus(r, next);
          }}
        >
          {label}
        </button>
      );
    }
    return null;
  }
  function titleFor(p: string) {
    return p === "Overview" ? "Good morning, Ayesha" : p;
  }
  if (!loaded) return <div className="loading">Preparing your workspace…</div>;
  if (!user) return <LoginPage
    onLogin={async (email, password) => {
      const { user: remoteUser } = await api.login(email, password);
      setUser({ id: remoteUser.sub, name: remoteUser.name, email: remoteUser.email, role: remoteUser.role });
      setApiMode(true);
    }}
    onRegister={async (name, email, password) => { await api.register(name, email, password); }}
    onForgotPassword={async (email) => (await api.forgotPassword(email)).resetToken}
  />;
  return (
    <div className="app-shell">
      <Sidebar page={page} lowStockCount={apiDashboard?.lowStockCount ?? lowStock.length} user={user} mobileNav={mobileNav} onNavigate={setSection} onClose={() => setMobileNav(false)} onLogout={async () => { try { await api.logout(); } finally { setUser(null); setApiMode(false); setApiDashboard(null); } }} />
      
      <div className="main-column">
        <Topbar page={page} tab={tab} query={query} user={user} onMenu={() => setMobileNav(true)} onSearch={setQuery} onNotification={() => setToast(`${lowStock.length} products need replenishment`)} />
        <main className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow green">
                {page === "Overview"
                ? new Date().toLocaleDateString("en", { weekday: "long", year: "numeric", month: "long", day: "numeric" }).toUpperCase()
                  : "GREEN TECH ZONE · WORKSPACE"}
              </div>
              <h1>{titleFor(page)}</h1>
              <p>
                {page === "Overview"
                  ? "Here’s what’s happening across your business today."
                  : `Keep your ${page.toLowerCase()} moving with a clear view of every record.`}
              </p>
            </div>
            {page !== "Overview" && (
              <div className="heading-actions">
                <button
                  className="secondary"
                  onClick={() => setToast("Report prepared for download")}
                >
                  {" "}
                  <FileText size={16} /> Export
                </button>
                {(page !== "Settings" || isAdmin) &&
                  tab !== "Summary" &&
                  tab !== "Accounting Setup" &&
                  (isAdmin ||
                    !["Vouchers", "Chart of Accounts"].includes(tab)) && (
                    <button className="primary" onClick={openCreate}>
                      <Plus size={17} />
                      {tab === "Attendance"
                        ? "Record attendance"
                        : tab === "Leave"
                          ? "New leave request"
                          : tab === "Vouchers"
                            ? "New voucher"
                            : `New ${tab.replace(/s$/i, "")}`}
                    </button>
                  )}
              </div>
            )}
          </div>
          {page === "Overview" ? <Dashboard store={store} apiData={apiDashboard} totalRevenue={apiDashboard?.revenue ?? totalRevenue} orders={orders} products={products} lowStock={lowStock} onNavigate={setSection} onSelectOrder={setDetail} onToast={setToast} /> : (
            <>
              {sections[page] && (
                <div className="tabs">
                  {sections[page].map((t) => (
                    <button
                      key={t}
                      className={tab === t ? "selected" : ""}
                      onClick={() => {
                        setTab(t);
                        setQuery("");
                        setStatusFilter("All statuses");
                      }}
                    >
                      {t}
                      {t === "Low Stock" && <i>{lowStock.length}</i>}
                    </button>
                  ))}
                </div>
              )}
              {!isAdmin && page === "Full Accounting" && (
                <div className="settings-tip">
                  <ShieldCheck size={17} />
                  <span>
                    Staff access is view-only for Chart of Accounts and
                    Vouchers. Administrators can create and post accounting
                    records.
                  </span>
                </div>
              )}
              {tab === "Summary" ? (
                <div className="summary-view">
                  <div className="stat-grid summary-cards">
                    <div className="stat-card">
                      <div className="stat-top">
                        <span>Total income</span>
                        <div className="stat-icon green">
                          <ArrowDownLeft size={17} />
                        </div>
                      </div>
                      <div className="stat-value">{money(totalRevenue)}</div>
                      <div className="stat-note green-text">
                        Income entries only
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-top">
                        <span>Total expenses</span>
                        <div className="stat-icon orange">
                          <ArrowUpRight size={17} />
                        </div>
                      </div>
                      <div className="stat-value">{money(totalExpenses)}</div>
                      <div className="stat-note orange-text">
                        Expense entries only
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-top">
                        <span>Net amount</span>
                        <div className="stat-icon blue">
                          <ArrowLeftRight size={17} />
                        </div>
                      </div>
                      <div className="stat-value">
                        {money(totalRevenue - totalExpenses)}
                      </div>
                      <div className="stat-note">
                        Simple Accounting · standalone
                      </div>
                    </div>
                  </div>
                  <div className="panel separation-note">
                    <ShieldCheck size={20} />
                    <div>
                      <b>Simple Accounting stays separate</b>
                      <p>
                        These totals are calculated from single-entry income and
                        expense records. They are not posted into Full
                        Accounting.
                      </p>
                    </div>
                  </div>
                  <section className="panel table-panel">
                    <div className="panel-heading">
                      <div>
                        <h3>All transactions</h3>
                        <p>Income and expenses in one view</p>
                      </div>
                    </div>
                    <DataTable
                      rows={pageRows}
                      tab="Income"
                      store={store}
                      onRow={setDetail}
                    />
                  </section>
                </div>
              ) : (
                <section className="panel table-panel">
                  <div className="list-toolbar">
                    <div className="list-title">
                      <h3>{tab}</h3>
                      <span>{apiMode ? remoteTotal : allRows.length} records</span>
                    </div>
                    <div className="filters">
                      <label className="table-search">
                        <Search size={15} />
                        <input
                          placeholder={`Search ${tab.toLowerCase()}...`}
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                        />
                      </label>
                      <label className="filter-select">
                        <Filter size={14} />
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                        >
                          <option>All statuses</option>
                          {[
                            ...new Set<string>(
                              (store[dataKey] || [])
                                .map((x: Row) => String(x.status || ""))
                                .filter(Boolean),
                            ),
                          ].map((x: string) => (
                            <option key={x}>{x}</option>
                          ))}
                        </select>
                        <ChevronDown size={13} />
                      </label>
                      <label className="date-filter">
                        <CalendarDays size={15} />
                        <input
                          type="date"
                          value={dateFilter}
                          onChange={(e) => setDateFilter(e.target.value)}
                        />
                      </label>
                    </div>
                  </div>
                  <DataTable
                    rows={pageRows}
                    tab={tab}
                    store={store}
                    onRow={setDetail}
                    renderAction={showStatusActions}
                  />
                  {dataBusy && <div className="empty-state">Loading records…</div>}
                  {!dataBusy && pageRows.length === 0 && (
                    <div className="empty-state">
                      <div>
                        <Search size={20} />
                      </div>
                      <b>No records found</b>
                      <p>Try adjusting your search or filters.</p>
                      <button
                        className="secondary"
                        onClick={() => {
                          setQuery("");
                          setStatusFilter("All statuses");
                          setDateFilter("");
                        }}
                      >
                        Clear filters
                      </button>
                    </div>
                  )}
                  <div className="table-footer">
                    <span>
                      Showing{" "}
                      <b>
                        {(apiMode ? remoteTotal : allRows.length) ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize + (apiMode ? 0 : 0), apiMode ? remoteTotal : allRows.length)}
                      </b>{" "}
                      of <b>{apiMode ? remoteTotal : allRows.length}</b> records
                    </span>
                    <div>
                      <button disabled={currentPage <= 1} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} aria-label="Previous page">
                        <ChevronLeft size={15} />
                      </button>
                      <button className="page-number" aria-label="Current page">{currentPage} / {pageCount}</button>
                      <button disabled={apiMode ? !remoteHasMore : currentPage >= pageCount} onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))} aria-label="Next page">
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </section>
              )}
              {page === "Settings" && (
                <div className="settings-tip">
                  <ShieldCheck size={17} />
                  <span>
                    {isAdmin
                      ? "Changes here are saved to the ERP API. Setup records can be edited by administrators only."
                      : "Settings are view-only for staff. Administrator access is required to create or edit setup records."}
                  </span>
                </div>
              )}
            </>
          )}
          <footer>
          GreenTech Zone ERP <span>·</span> API-connected workspace{" "}
          <span className="footer-right">Data is managed by the ERP API</span>
          </footer>
        </main>
      </div>
      <RecordModal open={modal} tab={tab} fields={fields} dataCount={(store[dataKey] || []).length} store={store} form={form} setForm={setForm} lineItems={lineItems} setLineItems={setLineItems} onSubmit={createRecord} onClose={() => setModal(false)} />
      <DetailDialog record={detail} tab={tab} store={store} onClose={() => setDetail(null)} renderAction={showStatusActions} />
      {toast && (
        <div className="toast">
          <div>
            <Check size={16} />
          </div>
          {toast}
          <button onClick={() => setToast("")}>
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return <Providers><ERPWorkspace /></Providers>;
}

