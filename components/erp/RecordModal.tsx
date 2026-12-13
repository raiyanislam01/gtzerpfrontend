import type { Dispatch, FormEvent, SetStateAction } from "react";
import { CalendarDays, Check, ChevronDown, ChevronRight, Package, Plus, X } from "lucide-react";
import { customerName, employeeName, money, productName, supplierName } from "./data-table";
import type { DemoRecord as Row, DemoRecords as Store } from "../../features/erp/erpSlice";

type FormProps = { open: boolean; tab: string; fields: Record<string, any[]>; dataCount: number; store: Store; form: Record<string,string>; setForm: Dispatch<SetStateAction<Record<string,string>>>; lineItems: Row[]; setLineItems: Dispatch<SetStateAction<Row[]>>; onSubmit: (event: FormEvent) => void; onClose: () => void };
export function RecordModal({ open, tab, fields, dataCount, store, form, setForm, lineItems, setLineItems, onSubmit, onClose }: FormProps) {
  return (<>{open && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <form className="modal" onSubmit={onSubmit}>
            <div className="modal-head">
              <div>
                <span className="eyebrow green">NEW RECORD</span>
                <h2>Create {tab.replace(/s$/i, "")}</h2>
                <p>
                  Fields marked <b>*</b> are required.
                </p>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => onClose()}
              >
                <X size={19} />
              </button>
            </div>
            {[
              "Sales Orders",
              "Sample Requests",
              "Sales Returns",
              "Purchase Orders",
              "Vouchers",
              "Leave",
            ].includes(tab) && (
              <div className="number-preview">
                <span>DOCUMENT NUMBER</span>
                <b>
                  {tab === "Sales Orders"
                    ? "SO"
                    : tab === "Sample Requests"
                      ? "SR"
                      : tab === "Sales Returns"
                        ? "RET"
                        : tab === "Purchase Orders"
                          ? "PO"
                          : tab === "Vouchers"
                            ? "JV"
                            : "LV"}
                  -2026-
                  {String(dataCount + 101).padStart(4, "0")}
                </b>
                <small>Generated automatically</small>
              </div>
            )}
            {[
              "Sales Orders",
              "Sample Requests",
              "Sales Returns",
              "Purchase Orders",
            ].includes(tab) && (
              <div className="line-items">
                <div className="line-items-head">
                  <b>
                    Product lines <span>*</span>
                  </b>
                  <span>
                    {["Sales Orders", "Purchase Orders"].includes(tab)
                      ? "Line total"
                      : "Qty"}
                  </span>
                </div>
                {lineItems.map((line, i) => (
                  <div className="line-entry" key={i}>
                    <select
                      required
                      aria-label="Product"
                      value={line.productId || ""}
                      onChange={(e) => {
                        const p = store.products.find(
                          (x: Row) => x.id === e.target.value,
                        );
                        setLineItems(
                          lineItems.map((x, j) =>
                            j === i
                              ? {
                                  ...x,
                                  productId: e.target.value,
                                  price: p?.price || 0,
                                }
                              : x,
                          ),
                        );
                      }}
                    >
                      <option value="">Select product</option>
                      {store.products.map((p: Row) => (
                        <option value={p.id} key={p.id}>
                          {p.name} · {p.sku}
                        </option>
                      ))}
                    </select>
                    <input
                      required
                      aria-label="Quantity"
                      type="number"
                      min="1"
                      placeholder="Qty"
                      value={line.qty || ""}
                      onChange={(e) =>
                        setLineItems(
                          lineItems.map((x, j) =>
                            j === i ? { ...x, qty: e.target.value } : x,
                          ),
                        )
                      }
                    />
                    {["Sales Orders", "Purchase Orders"].includes(tab) && (
                      <input
                        required
                        aria-label="Unit price"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Unit price"
                        value={line.price ?? ""}
                        onChange={(e) =>
                          setLineItems(
                            lineItems.map((x, j) =>
                              j === i ? { ...x, price: e.target.value } : x,
                            ),
                          )
                        }
                      />
                    )}
                    <button
                      type="button"
                      className="remove-line"
                      aria-label="Remove line"
                      disabled={lineItems.length === 1}
                      onClick={() =>
                        setLineItems(lineItems.filter((_, j) => j !== i))
                      }
                    >
                      <X size={14} />
                    </button>
                    {["Sales Orders", "Purchase Orders"].includes(tab) && (
                      <small className="line-total">
                        {money(Number(line.qty || 0) * Number(line.price || 0))}
                      </small>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  className="add-line"
                  onClick={() => setLineItems([...lineItems, {}])}
                >
                  <Plus size={13} /> Add product line
                </button>
                {["Sales Orders", "Purchase Orders"].includes(tab) && (
                  <div className="line-grand-total">
                    Total{" "}
                    <b>
                      {money(
                        lineItems.reduce(
                          (a, l) =>
                            a + Number(l.qty || 0) * Number(l.price || 0),
                          0,
                        ),
                      )}
                    </b>
                  </div>
                )}
              </div>
            )}
            {tab === "Sales Orders" && form.payment && (
              <section className="payment-tracking">
                <div className="payment-tracking-heading">
                  <div><b>Payment tracking</b><small>Record where the payment went and keep its supporting reference.</small></div>
                  <span>{form.payment}</span>
                </div>
                {form.payment === "Bank transfer" && (
                  <label>Receiving bank account <span className="required">*</span>
                    <select required value={form.paymentBankAccount || ""} onChange={(e) => setForm({ ...form, paymentBankAccount: e.target.value })}>
                      <option value="">Select bank account</option>
                      {(store.settings?.bankAccounts || []).map((account: Row) => <option value={account.id} key={account.id}>{account.name}</option>)}
                    </select>
                  </label>
                )}
                {form.payment === "Mobile banking" && (
                  <div className="payment-fields">
                    <label>Mobile banking number <span className="required">*</span><input required type="tel" inputMode="tel" placeholder="e.g. +1 415 555 0123" value={form.mobileNumber || ""} onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })} /></label>
                    <label>Transaction reference<input placeholder="Optional transaction ID" value={form.paymentReference || ""} onChange={(e) => setForm({ ...form, paymentReference: e.target.value })} /></label>
                  </div>
                )}
                {form.payment === "Cash" && (
                  <label>Payment slip, voucher, or receipt <span className="required">*</span><input required type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => setForm({ ...form, paymentProofFilename: e.target.files?.[0]?.name || "" })} /><small className="field-help">Selected document: {form.paymentProofFilename || "No document selected"}</small></label>
                )}
                {form.payment === "Card" && (
                  <label>Card transaction reference <span className="required">*</span><input required placeholder="Enter the processor reference" value={form.paymentReference || ""} onChange={(e) => setForm({ ...form, paymentReference: e.target.value })} /></label>
                )}
              </section>
            )}
            <div className="form-grid">
              {(
                fields[tab] || [
                  { label: "Name", key: "name", required: true },
                  { label: "Code", key: "code" },
                  {
                    label: "Description",
                    key: "description",
                    type: "textarea",
                  },
                ]
              ).map((f) => (
                <label
                  key={f.key}
                  className={f.type === "textarea" ? "span-2" : ""}
                >
                  {f.label}
                  {f.required && <span className="required"> *</span>}
                  {f.options ? (
                    <select
                      required={f.required}
                      value={form[f.key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [f.key]: e.target.value })
                      }
                    >
                      <option value="">Select {f.label.toLowerCase()}</option>
                      {f.options.map((o: string) => (
                        <option key={o} value={o}>
                          {o.startsWith("acc-")
                            ? store.accounts.find((a: Row) => a.id === o)?.name
                            : o.startsWith("sup-")
                              ? supplierName(store, o)
                              : o.includes("-")
                                ? customerName(store, o) !== o
                                  ? customerName(store, o)
                                  : productName(store, o) !== o
                                    ? productName(store, o)
                                    : employeeName(store, o) !== o
                                      ? employeeName(store, o)
                                      : o
                                : o}
                        </option>
                      ))}
                    </select>
                  ) : f.type === "textarea" ? (
                    <textarea
                      rows={3}
                      value={form[f.key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [f.key]: e.target.value })
                      }
                    />
                  ) : (
                    <input
                      type={f.type || "text"}
                      min={f.type === "number" ? 0 : undefined}
                      required={f.required}
                      value={form[f.key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [f.key]: e.target.value })
                      }
                    />
                  )}
                </label>
              ))}
            </div>
            <div className="modal-foot">
              <button
                type="button"
                className="secondary"
                onClick={() => onClose()}
              >
                Cancel
              </button>
              <button className="primary">
                <Check size={16} /> Save{" "}
                {tab === `Attendance` ? "attendance" : "record"}
              </button>
            </div>
          </form>
        </div>
      )}</>);
}
