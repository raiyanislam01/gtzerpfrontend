import type { ReactNode } from "react";
import { Package, X } from "lucide-react";
import { customerName, employeeName, money, productName, supplierName } from "./data-table";
import type { DemoRecord as Row, DemoRecords as Store } from "../../features/erp/erpSlice";

type DetailProps = { record: Row | null; tab: string; store: Store; onClose: () => void; renderAction: (record: Row) => ReactNode };
export function DetailDialog({ record, tab, store, onClose, renderAction }: DetailProps) {
  return (<>{record && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="modal detail-modal">
            <div className="modal-head">
              <div>
                <span className="eyebrow green">RECORD DETAILS</span>
                <h2>{record.id || record.name || record.code}</h2>
                <p>
                  {tab} ·{" "}
                  {record.date || record.start || "GreenTech Zone workspace"}
                </p>
              </div>
              <button className="icon-button" onClick={() => onClose()}>
                <X size={19} />
              </button>
            </div>
            <div className="detail-grid">
              {Object.entries(record)
                .filter(([k]) => !k.startsWith("password"))
                .map(([k, v]) => (
                  <div key={k}>
                    <small>{k.replace(/([A-Z])/g, " $1").toUpperCase()}</small>
                    <b>
                      {Array.isArray(v)
                        ? `${v.length} line items`
                        : typeof v === "object"
                          ? JSON.stringify(v)
                          : String(v ?? "—")}
                    </b>
                  </div>
                ))}
            </div>
            {record.lines && (
              <div className="linked-records">
                <h4>Linked product lines</h4>
                {record.lines.map((l: Row, i: number) => (
                  <p key={i}>
                    <Package size={15} />
                    {productName(store, l.productId)}{" "}
                    <span>
                      {l.qty} ×{" "}
                      {money(
                        l.price ||
                          store.products.find((p: Row) => p.id === l.productId)
                            ?.price ||
                          0,
                      )}
                    </span>
                  </p>
                ))}
              </div>
            )}
            <div className="modal-foot">
              <button className="secondary" onClick={() => onClose()}>
                Close
              </button>
              {renderAction(record)}
            </div>
          </div>
        </div>
      )}</>);
}
