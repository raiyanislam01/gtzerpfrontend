"use client";
import { Bell, ChevronDown, ChevronRight, Menu, Search } from "lucide-react";
import type { DemoUser } from "../../features/erp/erpSlice";

type User = Exclude<DemoUser, null>;
type Props = { page: string; tab: string; query: string; user: User; onMenu: () => void; onSearch: (value: string) => void; onNotification: () => void };
export function Topbar({ page, tab, query, user, onMenu, onSearch, onNotification }: Props) {
  return (<header className="topbar">
          <button
            className="menu-button icon-button"
            onClick={() => onMenu()}
          >
            <Menu size={20} />
          </button>
          <div className="breadcrumbs">
            Workspace <ChevronRight size={14} />
            <b>{page}</b>
            {tab && (
              <>
                <ChevronRight size={14} />
                <span>{tab}</span>
              </>
            )}
          </div>
          <div className="top-actions">
            <label className="global-search">
              <Search size={16} />
              <input
                placeholder="Search anything..."
                value={query}
                onChange={(e) => onSearch(e.target.value)}
              />
              <kbd>⌘ K</kbd>
            </label>
            <button
              className="icon-button notification"
              title="Notifications"
              onClick={() =>
                onNotification()
              }
            >
              <Bell size={18} />
              <i />
            </button>
            <div className="top-user">
              <div className="avatar small-avatar">
                {user.name
                  .split(" ")
                  .map((x: string) => x[0])
                  .join("")}
              </div>
              <div>
                <b>{user.name}</b>
                <small>{user.role}</small>
              </div>
              <ChevronDown size={14} />
            </div>
          </div>
        </header>);
}
