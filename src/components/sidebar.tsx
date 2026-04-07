"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Table2,
  Columns3,
  Zap,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/table", label: "Questionnaires", icon: Table2 },
  { href: "/kanban", label: "Pipeline Board", icon: Columns3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 w-[260px] bg-sidebar text-sidebar-foreground flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="h-10 w-10 rounded-xl bg-sidebar-primary flex items-center justify-center shadow-lg shadow-sidebar-primary/30">
          <Zap className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-[15px] font-bold tracking-tight text-white">CSS Leads</h1>
          <p className="text-[11px] text-sidebar-foreground/50 font-medium">Pipeline Manager</p>
        </div>
      </div>

      {/* Section label */}
      <div className="px-6 pt-6 pb-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-sidebar-foreground/30">
          Navigation
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 group",
                isActive
                  ? "bg-sidebar-primary text-white shadow-md shadow-sidebar-primary/25"
                  : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <item.icon className={cn("h-[18px] w-[18px]", isActive ? "text-white" : "text-sidebar-foreground/40 group-hover:text-sidebar-foreground/70")} />
              <span className="flex-1">{item.label}</span>
              {isActive && <ChevronRight className="h-3.5 w-3.5 text-white/60" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-5 border-t border-sidebar-border mx-3 mb-2">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-md">
            HG
          </div>
          <div>
            <p className="text-[13px] font-semibold text-white">Hasan Ghazal</p>
            <p className="text-[11px] text-sidebar-foreground/40">Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
