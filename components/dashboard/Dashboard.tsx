import { Activity, ArrowDownRight, ArrowUpRight, ChevronDown, ChevronRight, MoreHorizontal, Package, ShoppingBag, TrendingUp, Users } from "lucide-react";
import { currentStock, customerName, money } from "../erp/data-table";
import type { DemoRecord as Row, DemoRecords as Store } from "../../features/erp/erpSlice";
type Props = { store: Store; apiData?: Record<string, any> | null; totalRevenue: number; orders: Row[]; products: Row[]; lowStock: Row[]; onNavigate: (page: string) => void; onSelectOrder: (record: Row) => void; onToast: (message: string) => void };
export function Dashboard({ store, apiData, totalRevenue, orders, products, lowStock, onNavigate, onSelectOrder, onToast }: Props) {
  const dashboardOrders: Row[] = apiData?.recentSales || orders;
  const dashboardLowStock: Row[] = apiData?.lowStock || lowStock;
  const chart: Row[] = apiData?.revenueByMonth?.length ? apiData.revenueByMonth.map((item: Row) => ({ month: item._id, revenue: Number(item.revenue || 0) / 10 })) : store.chart;
  return (<>
              <div className="stat-grid">
                {[
                  {
                    label: "Total revenue",
                    value: money(totalRevenue),
                    delta: "12.8%",
                    icon: ArrowUpRight,
                    tone: "green",
                    note: "vs. previous month",
                  },
                  {
                    label: "Sales orders",
                    value: (apiData?.salesOrderCount ?? (orders.length + 124)).toLocaleString(),
                    delta: "8.2%",
                    icon: ShoppingBag,
                    tone: "blue",
                    note: "this month",
                  },
                  {
                    label: "Products",
                    value: products.length.toString(),
                    delta: "Active catalog",
                    icon: Package,
                    tone: "purple",
                    note: "across 6 categories",
                  },
                  {
                    label: "Low stock",
                    value: String(apiData?.lowStockCount ?? lowStock.length),
                    delta: "Needs attention",
                    icon: ArrowDownRight,
                    tone: "orange",
                    note: "below reorder level",
                  },
                ].map((c) => (
                  <div className="stat-card" key={c.label}>
                    <div className="stat-top">
                      <span>{c.label}</span>
                      <div className={`stat-icon ${c.tone}`}>
                        <c.icon size={17} />
                      </div>
                    </div>
                    <div className="stat-value">{c.value}</div>
                    <div className="stat-note">
                      <span className={c.tone + "-text"}>{c.delta}</span>{" "}
                      {c.note}
                    </div>
                  </div>
                ))}
              </div>
              <div className="overview-grid">
                <section className="panel revenue-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Revenue overview</h3>
                      <p>Monthly sales performance</p>
                    </div>
                    <button className="select-button">
                      Last 6 months <ChevronDown size={14} />
                    </button>
                  </div>
                  <div className="chart-total">
                    <strong>{money(totalRevenue)}</strong>
                    <span>
                      <TrendingUp size={14} /> 14.6%
                    </span>
                    <small>Revenue this month</small>
                  </div>
                  <div className="chart">
                    <div className="chart-y">
                      <span>$400k</span>
                      <span>$300k</span>
                      <span>$200k</span>
                      <span>$100k</span>
                      <span>$0</span>
                    </div>
                    <div className="chart-main">
                      <div className="grid-lines">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="bars">
                        {(chart as Row[]).map((x, i) => (
                          <div className="bar-wrap" key={x.month}>
                            <div
                              className={`bar ${i === 5 ? "current" : ""}`}
                              style={{ height: `${x.revenue / 4}%` }}
                              title={money(x.revenue * 10)}
                            >
                              <span>{money(x.revenue * 10)}</span>
                            </div>
                            <small>{x.month}</small>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
                <section className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent activity</h3>
                      <p>Latest updates across your workspace</p>
                    </div>
                    <button
                      className="more-btn"
                      onClick={() => onNavigate("Sales")}
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </div>
                  <div className="activity-list">
                    {(store.activity || []).map((a: Row, i: number) => (
                      <div className="activity-item" key={a.id}>
                        <div className={`activity-icon ai-${i}`}>
                          <Activity size={15} />
                        </div>
                        <div>
                          <b>{a.title}</b>
                          <p>{a.detail}</p>
                          <small>
                            {a.time} <span>· {a.module}</span>
                          </small>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    className="text-link"
                    onClick={() =>
                      onToast("You’re viewing all recent activity")
                    }
                  >
                    View all activity <ChevronRight size={15} />
                  </button>
                </section>
                <section className="panel sales-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent sales</h3>
                      <p>Your latest customer orders</p>
                    </div>
                    <button
                      className="text-link"
                      onClick={() => onNavigate("Sales")}
                    >
                      View all <ChevronRight size={15} />
                    </button>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>DOCUMENT</th>
                        <th>CUSTOMER</th>
                        <th>DATE</th>
                        <th>AMOUNT</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboardOrders.slice(0, 4).map((o: Row) => (
                        <tr key={o.id} onClick={() => onSelectOrder(o)}>
                          <td className="code">{o.id}</td>
                          <td>{o.customer || customerName(store, o.customerId)}</td>
                          <td>{o.date}</td>
                          <td>
                            <b>{money(o.total ?? o.amount)}</b>
                          </td>
                          <td>
                            <span className={`badge ${o.status.toLowerCase()}`}>
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
                <section className="panel low-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Stock needs attention</h3>
                      <p>{apiData?.lowStockCount ?? lowStock.length} products below reorder level</p>
                    </div>
                    <button
                      className="text-link"
                      onClick={() => onNavigate("Inventory")}
                    >
                      Inventory <ChevronRight size={15} />
                    </button>
                  </div>
                  <div className="stock-list">
                    {dashboardLowStock.slice(0, 4).map((p: Row) => (
                      <div className="stock-row" key={p.id}>
                        <div className="product-mark">
                          <Package size={17} />
                        </div>
                        <div className="stock-product">
                          <b>{p.name}</b>
                          <small>{p.sku}</small>
                        </div>
                        <span className="stock-qty">
                          {p.currentQuantity ?? currentStock(store, p.id)} <small>{p.unit}</small>
                        </span>
                        <span className="reorder">Reorder at {p.reorder}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
              <div className="bottom-strip">
                <div>
                  <span className="strip-icon">
                    <Users size={17} />
                  </span>
                  <div>
                    <b>Attendance today</b>
                    <small>Team overview · Nov 28</small>
                  </div>
                </div>
                {["Present", "Absent", "Late", "On Leave"].map((s) => (
                  <div className="att-stat" key={s}>
                    <strong>
                      {apiData?.attendance ? Number(apiData.attendance[({ Present: "present", Absent: "absent", Late: "late", "On Leave": "onLeave" } as Record<string, string>)[s]] || 0) :
                        (store.attendance || []).filter(
                          (x: Row) => x.date === "2026-11-28" && x.status === s,
                        ).length
                      }
                    </strong>
                    <small>{s}</small>
                  </div>
                ))}
              </div>
            </>);
}
