"use client";

import { useState, useEffect } from "react";
import { getLeadsByStage } from "@/lib/data";
import { Lead, STAGE_ORDER, type PipelineStage } from "@/lib/types";

const STAGE_CONFIG: Record<PipelineStage, { color: string; bg: string; dot: string }> = {
  "Qualified Questionnaire": { color: "#3182CE", bg: "rgba(49,130,206,0.08)", dot: "#3182CE" },
  "Scheduled Final":         { color: "#00BFB3", bg: "rgba(0,191,179,0.08)", dot: "#00BFB3" },
  "Showed":                  { color: "#38A169", bg: "rgba(56,161,105,0.08)", dot: "#38A169" },
  "No Showed":               { color: "#E53E3E", bg: "rgba(229,62,62,0.08)", dot: "#E53E3E" },
  "Rescheduled":             { color: "#DD6B20", bg: "rgba(221,107,32,0.08)", dot: "#DD6B20" },
  "Not Interested":          { color: "#8AA0B0", bg: "rgba(138,160,176,0.08)", dot: "#8AA0B0" },
  "Hired":                   { color: "#008C87", bg: "rgba(0,140,135,0.08)", dot: "#008C87" },
};

function DetailPanel({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const sc = STAGE_CONFIG[lead.pipelineStage];
  const initials = lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(26,43,60,0.3)", backdropFilter: "blur(2px)", zIndex: 50 }} />
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "420px", background: "#fff", borderLeft: "1px solid #D0DCE8", boxShadow: "-4px 0 24px rgba(0,0,0,0.1)", zIndex: 51, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ padding: "24px", borderBottom: "3px solid #00BFB3", background: "#F4F7FA" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "rgba(0,191,179,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: 700, color: "#00BFB3" }}>
                {initials}
              </div>
              <div>
                <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: 700, color: "#1A2B3C" }}>{lead.name}</h2>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "6px", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700, background: sc.bg, color: sc.color, border: `1px solid ${sc.color}40` }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: sc.dot }} />
                  {lead.pipelineStage}
                </span>
              </div>
            </div>
            <button onClick={onClose} style={{ width: "32px", height: "32px", borderRadius: "8px", border: "1px solid #D0DCE8", background: "#fff", cursor: "pointer", fontSize: "16px", color: "#4A6070", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          </div>
        </div>

        {/* Contact Info */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #EEF2F5" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "#8AA0B0", textTransform: "uppercase", marginBottom: "12px" }}>Contact Info</p>
          {[
            { label: "Phone", value: lead.phone },
            { label: "Email", value: lead.email },
            { label: "State/Province", value: lead.state },
            { label: "Assigned To", value: lead.assignedTo },
            { label: "Source", value: lead.source },
            { label: "Created", value: lead.createdDate },
            { label: "Booking Date", value: lead.bookingDate },
            { label: "Finals Scheduled", value: lead.finalScheduled },
            { label: "Hired Date", value: lead.hiredDate },
          ].filter(r => r.value).map((row) => (
            <div key={row.label} style={{ display: "flex", gap: "12px", marginBottom: "8px" }}>
              <span style={{ fontSize: "12px", color: "#8AA0B0", fontWeight: 500, width: "110px", flexShrink: 0 }}>{row.label}</span>
              <span style={{ fontSize: "13px", color: "#1A2B3C" }}>{row.value}</span>
            </div>
          ))}
        </div>

        {/* Notes */}
        {lead.notes && (
          <div style={{ padding: "20px 24px", borderBottom: "1px solid #EEF2F5" }}>
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "#8AA0B0", textTransform: "uppercase", marginBottom: "10px" }}>Notes</p>
            <p style={{ fontSize: "13px", color: "#1A2B3C", lineHeight: 1.6, background: "#F4F7FA", borderRadius: "8px", padding: "12px", whiteSpace: "pre-wrap" }}>{lead.notes}</p>
          </div>
        )}

        {/* Final Outcome */}
        {lead.finalOutcome && (
          <div style={{ padding: "20px 24px", borderBottom: "1px solid #EEF2F5" }}>
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "#8AA0B0", textTransform: "uppercase", marginBottom: "10px" }}>Final Outcome</p>
            <p style={{ fontSize: "13px", color: "#1A2B3C", lineHeight: 1.6, background: "#F4F7FA", borderRadius: "8px", padding: "12px" }}>{lead.finalOutcome}</p>
          </div>
        )}

        {/* Questionnaire Responses */}
        <div style={{ padding: "20px 24px" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "#8AA0B0", textTransform: "uppercase", marginBottom: "12px" }}>Questionnaire Responses</p>
          {[
            { label: "Watched Overview?", value: lead.watchedOverview },
            { label: "Looking For in Career", value: lead.lookingForInCareer },
            { label: "Most Exciting About Position", value: lead.excitesAboutPosition },
            { label: "Hear More About", value: lead.hearMoreAbout },
            { label: "Anything Else", value: lead.anythingElse },
            { label: "Best Interview Time", value: lead.bestInterviewTime },
          ].filter(r => r.value).map((row) => (
            <div key={row.label} style={{ marginBottom: "12px" }}>
              <p style={{ fontSize: "10px", fontWeight: 700, color: "#8AA0B0", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "4px" }}>{row.label}</p>
              <p style={{ fontSize: "13px", color: "#1A2B3C", lineHeight: 1.5, background: "#F4F7FA", borderRadius: "8px", padding: "10px 12px" }}>{row.value}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const emptyByStage: Record<PipelineStage, Lead[]> = {
  "Qualified Questionnaire": [],
  "Scheduled Final": [],
  "Showed": [],
  "No Showed": [],
  "Rescheduled": [],
  "Not Interested": [],
  "Hired": [],
};

export default function KanbanPage() {
  const [byStage, setByStage] = useState<Record<PipelineStage, Lead[]>>(emptyByStage);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    getLeadsByStage().then((data) => {
      setByStage(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "calc(100vh - 100px)", color: "#8AA0B0", fontSize: "14px" }}>
        Loading pipeline...
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 100px)" }}>
      <div style={{ marginBottom: "16px", flexShrink: 0 }}>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "22px", fontWeight: 700, color: "#1A2B3C" }}>Pipeline Board</h2>
        <p style={{ fontSize: "13px", color: "#4A6070", marginTop: "4px" }}>Visual pipeline overview</p>
      </div>

      <div style={{ flex: 1, overflowX: "auto", overflowY: "hidden", display: "flex", gap: "14px", paddingBottom: "12px", alignItems: "flex-start" }}>
        {STAGE_ORDER.map((stage) => {
          const leads = byStage[stage];
          const sc = STAGE_CONFIG[stage];
          return (
            <div key={stage} style={{ flexShrink: 0, width: "270px", display: "flex", flexDirection: "column", maxHeight: "100%" }}>
              {/* Column Header */}
              <div style={{ background: "#fff", borderRadius: "10px", padding: "10px 14px", marginBottom: "8px", borderBottom: `2px solid ${sc.color}`, display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", flexShrink: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: sc.dot }} />
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#1A2B3C" }}>{stage}</span>
                </div>
                <span style={{ fontSize: "11px", fontWeight: 700, padding: "2px 8px", borderRadius: "12px", background: sc.bg, color: sc.color }}>
                  {leads.length}
                </span>
              </div>

              {/* Cards */}
              <div style={{ overflowY: "auto", display: "flex", flexDirection: "column", gap: "8px", flex: 1, paddingRight: "2px" }}>
                {leads.map((lead) => {
                  const initials = lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
                  return (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      style={{ background: "#fff", borderRadius: "10px", padding: "12px 14px", cursor: "pointer", border: "1px solid #D0DCE8", boxShadow: "0 1px 3px rgba(0,0,0,0.04)", transition: "box-shadow 0.15s, border-color 0.15s" }}
                      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,191,179,0.15)"; e.currentTarget.style.borderColor = sc.color; }}
                      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = "#D0DCE8"; }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                        <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: sc.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 700, color: sc.color, flexShrink: 0 }}>
                          {initials}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <p style={{ fontSize: "13px", fontWeight: 600, color: "#1A2B3C", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{lead.name}</p>
                          <p style={{ fontSize: "11px", color: "#8AA0B0" }}>{lead.assignedTo}</p>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "10px", fontSize: "11px", color: "#8AA0B0" }}>
                        {lead.state && <span style={{ padding: "2px 8px", borderRadius: "6px", background: "#EEF2F5", color: "#4A6070", fontWeight: 600 }}>{lead.state}</span>}
                        {lead.phone && <span>···{lead.phone.slice(-4)}</span>}
                      </div>
                      {lead.notes && (
                        <p style={{ fontSize: "11px", color: "#8AA0B0", marginTop: "8px", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, lineHeight: 1.5 }}>
                          {lead.notes}
                        </p>
                      )}
                      {lead.finalScheduled && (
                        <div style={{ marginTop: "8px", fontSize: "10px", fontWeight: 700, color: "#00BFB3", background: "rgba(0,191,179,0.08)", padding: "3px 8px", borderRadius: "6px", display: "inline-block" }}>
                          📅 {lead.finalScheduled}
                        </div>
                      )}
                    </div>
                  );
                })}
                {leads.length === 0 && (
                  <div style={{ padding: "32px 16px", textAlign: "center", color: "#B8CAD8", fontSize: "12px", border: "1.5px dashed #D0DCE8", borderRadius: "10px" }}>
                    No entries
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedLead && <DetailPanel lead={selectedLead} onClose={() => setSelectedLead(null)} />}
    </div>
  );
}
