"use client";

import { useState, useMemo, useEffect } from "react";
import { getLeads } from "@/lib/data";
import { supabase } from "@/lib/supabase";
import { Lead, STAGE_ORDER, type PipelineStage } from "@/lib/types";

type SortField = "name" | "createdDate" | "state" | "pipelineStage";

const STAGE_COLORS: Record<PipelineStage, { color: string; bg: string }> = {
  "Qualified Questionnaire": { color: "#3182CE", bg: "rgba(49,130,206,0.08)" },
  "Scheduled Final":         { color: "#00BFB3", bg: "rgba(0,191,179,0.08)" },
  "Showed":                  { color: "#38A169", bg: "rgba(56,161,105,0.08)" },
  "No Showed":               { color: "#E53E3E", bg: "rgba(229,62,62,0.08)" },
  "Rescheduled":             { color: "#DD6B20", bg: "rgba(221,107,32,0.08)" },
  "Not Interested":          { color: "#8AA0B0", bg: "rgba(138,160,176,0.08)" },
  "Hired":                   { color: "#008C87", bg: "rgba(0,140,135,0.08)" },
};

function DetailPanel({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const sc = STAGE_COLORS[lead.pipelineStage];
  const initials = lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(26,43,60,0.3)", backdropFilter: "blur(2px)", zIndex: 50 }} />
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "420px", background: "#fff", borderLeft: "1px solid #D0DCE8", boxShadow: "-4px 0 24px rgba(0,0,0,0.1)", zIndex: 51, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "24px", borderBottom: "3px solid #00BFB3", background: "#F4F7FA", flexShrink: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "rgba(0,191,179,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: 700, color: "#00BFB3" }}>
                {initials}
              </div>
              <div>
                <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "17px", fontWeight: 700, color: "#1A2B3C" }}>{lead.name}</h2>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", marginTop: "6px", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700, background: sc.bg, color: sc.color, border: `1px solid ${sc.color}40` }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: sc.color }} />
                  {lead.pipelineStage}
                </span>
              </div>
            </div>
            <button onClick={onClose} style={{ width: "32px", height: "32px", borderRadius: "8px", border: "1px solid #D0DCE8", background: "#fff", cursor: "pointer", fontSize: "16px", color: "#4A6070", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          </div>
        </div>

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

        {lead.notes && (
          <div style={{ padding: "20px 24px", borderBottom: "1px solid #EEF2F5" }}>
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "#8AA0B0", textTransform: "uppercase", marginBottom: "10px" }}>Notes</p>
            <p style={{ fontSize: "13px", color: "#1A2B3C", lineHeight: 1.6, background: "#F4F7FA", borderRadius: "8px", padding: "12px", whiteSpace: "pre-wrap" }}>{lead.notes}</p>
          </div>
        )}

        {lead.finalOutcome && (
          <div style={{ padding: "20px 24px", borderBottom: "1px solid #EEF2F5" }}>
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", color: "#8AA0B0", textTransform: "uppercase", marginBottom: "10px" }}>Final Outcome</p>
            <p style={{ fontSize: "13px", color: "#1A2B3C", lineHeight: 1.6, background: "#F4F7FA", borderRadius: "8px", padding: "12px" }}>{lead.finalOutcome}</p>
          </div>
        )}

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

export default function TablePage() {
  const [allLeads, setAllLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("createdDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [leadStages, setLeadStages] = useState<Record<string, PipelineStage>>({});
  const [leadNotes, setLeadNotes] = useState<Record<string, string>>({});
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState("");
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  useEffect(() => {
    getLeads().then((leads) => {
      setAllLeads(leads);
      setLoading(false);
    });
  }, []);

  function getStage(lead: Lead): PipelineStage {
    return leadStages[lead.id] ?? lead.pipelineStage;
  }
  function getNotes(lead: Lead): string {
    return leadNotes[lead.id] ?? lead.notes;
  }

  const filteredLeads = useMemo(() => {
    let leads = [...allLeads];
    if (search) {
      const q = search.toLowerCase();
      leads = leads.filter(
        (l) => l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q) || l.phone.includes(q) || l.state.toLowerCase().includes(q)
      );
    }
    if (stageFilter !== "all") leads = leads.filter((l) => getStage(l) === stageFilter);
    leads.sort((a, b) => {
      let cmp = 0;
      if (sortField === "createdDate") cmp = new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime();
      else if (sortField === "pipelineStage") cmp = STAGE_ORDER.indexOf(getStage(a)) - STAGE_ORDER.indexOf(getStage(b));
      else cmp = (a[sortField] || "").localeCompare(b[sortField] || "");
      return sortDir === "asc" ? cmp : -cmp;
    });
    return leads;
  }, [allLeads, search, stageFilter, sortField, sortDir, leadStages]);

  function toggleSort(field: SortField) {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("asc"); }
  }

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return <span style={{ opacity: 0.4, marginLeft: "4px", fontSize: "10px" }}>↕</span>;
    return <span style={{ marginLeft: "4px", fontSize: "10px" }}>{sortDir === "asc" ? "↑" : "↓"}</span>;
  }

  const th: React.CSSProperties = {
    textAlign: "left",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1px",
    textTransform: "uppercase",
    color: "#fff",
    background: "#00BFB3",
    padding: "12px 14px",
    whiteSpace: "nowrap",
    cursor: "pointer",
    position: "sticky",
    top: 0,
    zIndex: 2,
  };

  const td: React.CSSProperties = {
    padding: "10px 14px",
    fontSize: "13px",
    color: "#1A2B3C",
    borderBottom: "1px solid #EEF2F5",
    whiteSpace: "nowrap",
  };

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "calc(100vh - 100px)", color: "#8AA0B0", fontSize: "14px" }}>
        Loading questionnaires...
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 100px)" }}>
      <div style={{ flexShrink: 0, marginBottom: "16px" }}>
        <div style={{ marginBottom: "16px" }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "22px", fontWeight: 700, color: "#1A2B3C" }}>
            Qualified Questionnaires
          </h2>
          <p style={{ fontSize: "13px", color: "#4A6070", marginTop: "4px" }}>
            {filteredLeads.length} of {allLeads.length} questionnaires
          </p>
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
          <input
            placeholder="Search name, email, phone, province..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: "260px", maxWidth: "420px", height: "38px", padding: "0 14px", border: "1.5px solid #D0DCE8", borderRadius: "8px", fontSize: "13px", fontFamily: "inherit", background: "#fff", color: "#1A2B3C", outline: "none" }}
          />
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            style={{ height: "38px", padding: "0 12px", border: "1.5px solid #D0DCE8", borderRadius: "8px", fontSize: "13px", fontFamily: "inherit", background: "#fff", color: "#1A2B3C", cursor: "pointer", outline: "none" }}
          >
            <option value="all">All Stages</option>
            {STAGE_ORDER.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto", background: "#fff", borderRadius: "12px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #D0DCE8", position: "relative" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "900px" }}>
          <thead>
            <tr>
              <th style={th} onClick={() => toggleSort("name")}>Name <SortIcon field="name" /></th>
              <th style={{ ...th, cursor: "default" }}>Phone</th>
              <th style={{ ...th, cursor: "default" }}>Email</th>
              <th style={th} onClick={() => toggleSort("state")}>State/Province <SortIcon field="state" /></th>
              <th style={th} onClick={() => toggleSort("pipelineStage")}>Stage <SortIcon field="pipelineStage" /></th>
              <th style={{ ...th, cursor: "default" }}>Finals Scheduled</th>
              <th style={th} onClick={() => toggleSort("createdDate")}>Created <SortIcon field="createdDate" /></th>
              <th style={{ ...th, cursor: "default" }}>Notes</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map((lead, i) => {
              const stage = getStage(lead);
              const sc = STAGE_COLORS[stage];
              const initials = lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
              const isEven = i % 2 === 0;
              const isHovered = hoveredRow === lead.id;

              return (
                <tr
                  key={lead.id}
                  style={{ background: isHovered ? "rgba(0,191,179,0.04)" : isEven ? "#fff" : "#FAFCFC", position: "relative" }}
                  onMouseEnter={() => setHoveredRow(lead.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  <td style={td}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }} onClick={() => setSelectedLead(lead)}>
                      <div style={{ width: "30px", height: "30px", borderRadius: "7px", background: "rgba(0,191,179,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 700, color: "#00BFB3", flexShrink: 0 }}>
                        {initials}
                      </div>
                      <span style={{ fontWeight: 600 }}>{lead.name}</span>
                    </div>
                  </td>
                  <td style={{ ...td, fontFamily: "monospace", fontSize: "12px", color: "#4A6070" }}>{lead.phone}</td>
                  <td style={{ ...td, color: "#4A6070", maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis" }}>{lead.email}</td>
                  <td style={td}>
                    <span style={{ padding: "2px 8px", borderRadius: "6px", background: "#EEF2F5", fontSize: "12px", fontWeight: 600, color: "#4A6070" }}>
                      {lead.state}
                    </span>
                  </td>
                  <td style={td}>
                    <select
                      value={stage}
                      onChange={(e) => { if (e.target.value) { const newStage = e.target.value as PipelineStage; setLeadStages((prev) => ({ ...prev, [lead.id]: newStage })); supabase.from('css_leads').update({ pipeline_stage: newStage }).eq('id', lead.id); } }}
                      style={{ fontSize: "11px", fontWeight: 700, padding: "4px 8px", borderRadius: "6px", border: `1px solid ${sc.color}40`, background: sc.bg, color: sc.color, cursor: "pointer", fontFamily: "inherit", outline: "none" }}
                    >
                      {STAGE_ORDER.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ ...td, color: "#4A6070", fontSize: "12px" }}>{lead.finalScheduled || "—"}</td>
                  <td style={{ ...td, color: "#8AA0B0", fontSize: "12px" }}>
                    {lead.createdDate ? new Date(lead.createdDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                  </td>
                  <td style={{ ...td, maxWidth: "220px" }}>
                    {editingNote === lead.id ? (
                      <div style={{ display: "flex", gap: "4px", alignItems: "flex-start" }}>
                        <textarea
                          value={tempNote}
                          onChange={(e) => setTempNote(e.target.value)}
                          style={{ fontSize: "12px", border: "1px solid #00BFB3", borderRadius: "6px", padding: "4px 8px", width: "140px", minHeight: "52px", resize: "none", fontFamily: "inherit", outline: "none" }}
                          autoFocus
                        />
                        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                          <button onClick={() => { setLeadNotes((p) => ({ ...p, [lead.id]: tempNote })); setEditingNote(null); supabase.from('css_leads').update({ notes: tempNote }).eq('id', lead.id); }} style={{ fontSize: "11px", padding: "3px 7px", borderRadius: "5px", border: "1px solid #38A169", background: "rgba(56,161,105,0.1)", color: "#38A169", cursor: "pointer", fontWeight: 700 }}>✓</button>
                          <button onClick={() => setEditingNote(null)} style={{ fontSize: "11px", padding: "3px 7px", borderRadius: "5px", border: "1px solid #E53E3E", background: "rgba(229,62,62,0.1)", color: "#E53E3E", cursor: "pointer", fontWeight: 700 }}>✕</button>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => { setEditingNote(lead.id); setTempNote(getNotes(lead) || ""); }}
                        style={{ fontSize: "12px", color: getNotes(lead) ? "#4A6070" : "#B8CAD8", cursor: "pointer", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                        title={getNotes(lead) || "Click to add note"}
                      >
                        {getNotes(lead) || "Add note..."}
                      </div>
                    )}
                  </td>
                  {isHovered && editingNote !== lead.id && (
                    <td style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", padding: 0, border: "none", background: "transparent", zIndex: 10 }}>
                      <button
                        onClick={() => setSelectedLead(lead)}
                        style={{ fontSize: "12px", fontWeight: 700, padding: "6px 16px", borderRadius: "6px", border: "none", background: "#1A2B3C", color: "#fff", cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 12px rgba(26,43,60,0.25)", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "6px" }}
                      >
                        ↗ Open details
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
            {filteredLeads.length === 0 && (
              <tr>
                <td colSpan={8} style={{ ...td, textAlign: "center", padding: "48px", color: "#8AA0B0" }}>No questionnaires found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedLead && <DetailPanel lead={selectedLead} onClose={() => setSelectedLead(null)} />}
    </div>
  );
}
