"use client";
import { BookOpen, Boxes, ChevronDown, ChevronRight, CircleHelp, LayoutDashboard, LogOut, Settings, ShoppingCart, Sparkles, Users, Wallet, X } from "lucide-react";
import { nav } from "../erp/data-table";
import type { DemoUser } from "../../features/erp/erpSlice";

type User = Exclude<DemoUser, null>;
type Props = { page: string; lowStockCount: number; user: User; mobileNav: boolean; onNavigate: (page: string) => void; onClose: () => void; onLogout: () => void };
export function Sidebar({ page, lowStockCount, user, mobileNav, onNavigate, onClose, onLogout }: Props) {
  return (<><aside className={`sidebar ${mobileNav ? "show" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Sparkles size={19} />
          </div>
          <div>
            greentech<span>zone</span>
            <small>ERP WORKSPACE</small>
          </div>
          <button
            className="close-nav icon-button"
            onClick={() => onClose()}
          >
            <X size={17} />
          </button>
        </div>
        <div className="org-switch">
          <div className="org-icon">G</div>
          <div>
            <b>GreenTech Zone</b>
            <small>Operations workspace</small>
          </div>
          <ChevronDown size={15} />
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav>
          {nav.map((n) => (
            <button
              key={n.label}
              onClick={() => onNavigate(n.label)}
              className={`nav-item ${page === n.label ? "active" : ""}`}
            >
              <n.icon size={18} />
              <span>{n.label}</span>
              {n.label === "Inventory" && lowStockCount > 0 && (
                <i>{lowStockCount}</i>
              )}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={17} />
            </div>
            <div>
              <b>Need a hand?</b>
              <small>Visit the help center</small>
            </div>
            <ChevronRight size={15} />
          </div>
          <div className="user-card">
            <div className="avatar">
              {user.name
                .split(" ")
                .map((x: string) => x[0])
                .join("")}
            </div>
            <div className="user-copy">
              <b>{user.name}</b>
              <small>{user.role}</small>
            </div>
            <button
              title="Log out"
              className="icon-button"
              onClick={() => {
                onLogout();
              }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
{mobileNav && <button className="scrim" onClick={onClose} aria-label="Close navigation" />}</>);
}
