"use client";

import { useState } from "react";
import { getLeadsByStage } from "@/lib/data";
import { Lead, STAGE_ORDER, type PipelineStage } from "@/lib/types";
import { LeadDetail } from "@/components/lead-detail";
import { Phone, MapPin, Calendar } from "lucide-react";

const COLUMN_COLORS: Record<PipelineStage, { header: string; dot: string; count: string; cardHover: string }> = {
  "Qualified Questionnaire": {
    header: "border-indigo-200",
    dot: "bg-indigo-500",
    count: "bg-indigo-100 text-indigo-700",
    cardHover: "hover:border-indigo-200",
  },
  "Scheduled Final": {
    header: "border-violet-200",
    dot: "bg-violet-500",
    count: "bg-violet-100 text-violet-700",
    cardHover: "hover:border-violet-200",
  },
  Showed: {
    header: "border-emerald-200",
    dot: "bg-emerald-500",
    count: "bg-emerald-100 text-emerald-700",
    cardHover: "hover:border-emerald-200",
  },
  "No Showed": {
    header: "border-rose-200",
    dot: "bg-rose-500",
    count: "bg-rose-100 text-rose-700",
    cardHover: "hover:border-rose-200",
  },
  Rescheduled: {
    header: "border-amber-200",
    dot: "bg-amber-500",
    count: "bg-amber-100 text-amber-700",
    cardHover: "hover:border-amber-200",
  },
  "Not Interested": {
    header: "border-slate-200",
    dot: "bg-slate-400",
    count: "bg-slate-100 text-slate-600",
    cardHover: "hover:border-slate-200",
  },
  Hired: {
    header: "border-teal-200",
    dot: "bg-teal-500",
    count: "bg-teal-100 text-teal-700",
    cardHover: "hover:border-teal-200",
  },
};

export default function KanbanPage() {
  const byStage = getLeadsByStage();
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-[26px] font-bold tracking-tight text-foreground">
          Pipeline Board
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Visual pipeline overview
        </p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-6 -mx-2 px-2">
        {STAGE_ORDER.map((stage) => {
          const leads = byStage[stage];
          const colors = COLUMN_COLORS[stage];
          return (
            <div
              key={stage}
              className="flex-shrink-0 w-[290px] flex flex-col"
            >
              {/* Column Header */}
              <div className={`flex items-center justify-between mb-3 px-3 py-2.5 bg-white rounded-xl border-b-2 ${colors.header} shadow-sm`}>
                <div className="flex items-center gap-2.5">
                  <div className={`h-2.5 w-2.5 rounded-full ${colors.dot}`} />
                  <h3 className="text-[13px] font-semibold text-foreground">{stage}</h3>
                </div>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${colors.count}`}>
                  {leads.length}
                </span>
              </div>

              {/* Column Body */}
              <div className="flex-1 space-y-2.5 min-h-[200px] py-1">
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    className={`bg-white rounded-xl p-3.5 cursor-pointer border border-border/40 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md ${colors.cardHover} transition-all duration-200 group`}
                    onClick={() => setSelectedLead(lead)}
                  >
                    {/* Name row */}
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-[11px] font-bold text-indigo-700 shrink-0">
                        {lead.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold leading-tight text-foreground group-hover:text-indigo-700 transition-colors truncate">
                          {lead.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground/60 font-medium">
                          {lead.assignedTo}
                        </p>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      {lead.state && (
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground/40" />
                          {lead.state}
                        </span>
                      )}
                      {lead.phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3 text-muted-foreground/40" />
                          {lead.phone.slice(-4)}
                        </span>
                      )}
                    </div>

                    {/* Notes preview */}
                    {lead.notes && (
                      <p className="text-[11px] text-muted-foreground/70 mt-2 line-clamp-2 leading-relaxed">
                        {lead.notes}
                      </p>
                    )}

                    {/* Scheduled badge */}
                    {lead.finalScheduled && (
                      <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-semibold text-violet-700 bg-violet-50 px-2 py-1 rounded-md w-fit">
                        <Calendar className="h-3 w-3" />
                        {lead.finalScheduled}
                      </div>
                    )}
                  </div>
                ))}

                {leads.length === 0 && (
                  <div className="flex items-center justify-center h-32 text-[13px] text-muted-foreground/40 bg-muted/20 rounded-xl border border-dashed border-border/40">
                    No entries
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <LeadDetail
        lead={selectedLead}
        open={!!selectedLead}
        onOpenChange={(open) => !open && setSelectedLead(null)}
      />
    </div>
  );
}
