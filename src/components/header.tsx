"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/table", label: "Questionnaires" },
  { href: "/kanban", label: "Pipeline Board" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      {/* Top Header Bar */}
      <header style={{
        background: "#FFFFFF",
        borderBottom: "3px solid #00BFB3",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        padding: "16px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap" as const,
        gap: "16px",
      }}>
        {/* Logo + Title */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <img
            src="https://connectedstaffingsolutions.com/wp-content/uploads/2024/05/Connected_Logo_final_Logo_dark-300x91.png"
            alt="Connected Staffing Solutions"
            style={{ height: "36px", width: "auto" }}
          />
          <div style={{
            width: "1px",
            height: "32px",
            background: "#D0DCE8",
          }} />
          <div>
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "17px",
              fontWeight: 700,
              color: "#1A2B3C",
              letterSpacing: "-0.3px",
            }}>
              CSS Leads — Pipeline Manager
            </h1>
            <p style={{ fontSize: "12px", color: "#4A6070", marginTop: "2px" }}>
              Recruiting questionnaire tracker
            </p>
          </div>
        </div>

        {/* Stat Pills */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" as const }}>
          <span style={{
            padding: "6px 14px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: 700,
            background: "rgba(49,130,206,0.08)",
            color: "#3182CE",
            border: "1.5px solid rgba(49,130,206,0.25)",
          }}>
            CSS Leads
          </span>
          <span style={{
            padding: "6px 14px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: 700,
            background: "rgba(0,191,179,0.08)",
            color: "#00BFB3",
            border: "1.5px solid rgba(0,191,179,0.25)",
          }}>
            Hasan Ghazal
          </span>
        </div>
      </header>

      {/* Nav Tabs */}
      <nav style={{
        display: "flex",
        borderBottom: "1px solid #D0DCE8",
        padding: "0 32px",
        background: "#FFFFFF",
      }}>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                padding: "14px 20px",
                fontSize: "13px",
                fontWeight: 600,
                color: isActive ? "#00BFB3" : "#8AA0B0",
                borderBottom: isActive ? "2px solid #00BFB3" : "2px solid transparent",
                textDecoration: "none",
                transition: "all 0.2s",
                marginBottom: "-1px",
                letterSpacing: "0.3px",
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}