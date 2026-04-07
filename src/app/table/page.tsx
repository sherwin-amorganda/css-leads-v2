"use client";

import { useState, useMemo, useRef } from "react";
import { getLeads } from "@/lib/data";
import { Lead, STAGE_ORDER, type PipelineStage } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LeadDetail } from "@/components/lead-detail";
import { Search, ArrowUpDown, Filter, FileText, CalendarClock, Pencil, Check, X } from "lucide-react";

type SortField = "name" | "createdDate" | "state" | "pipelineStage";

const STAGE_DROPDOWN_COLORS: Record<PipelineStage, { bg: string; text: string; dot: string }> = {
  "Qualified Questionnaire": { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500" },
  "Scheduled Final": { bg: "bg-violet-50", text: "text-violet-700", dot: "bg-violet-500" },
  Showed: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  "No Showed": { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500" },
  Rescheduled: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  "Not Interested": { bg: "bg-slate-100", text: "text-slate-600", dot: "bg-slate-400" },
  Hired: { bg: "bg-teal-50", text: "text-teal-700", dot: "bg-teal-500" },
};

export default function TablePage() {
  const allLeads = getLeads();
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("createdDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [leadStages, setLeadStages] = useState<Record<number, PipelineStage>>({});
  const [leadNotes, setLeadNotes] = useState<Record<number, string>>({});
  const [leadDates, setLeadDates] = useState<Record<number, string>>({});
  const [editingNote, setEditingNote] = useState<number | null>(null);
  const [editingDate, setEditingDate] = useState<number | null>(null);
  const [tempNote, setTempNote] = useState("");
  const [tempDate, setTempDate] = useState("");

  function getStage(lead: Lead): PipelineStage {
    return leadStages[lead.id] ?? lead.pipelineStage;
  }

  function getNotes(lead: Lead): string {
    return leadNotes[lead.id] ?? lead.notes;
  }

  function getDate(lead: Lead): string {
    return leadDates[lead.id] ?? lead.finalScheduled;
  }

  const filteredLeads = useMemo(() => {
    let leads = [...allLeads];

    if (search) {
      const q = search.toLowerCase();
      leads = leads.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.email.toLowerCase().includes(q) ||
          l.phone.includes(q) ||
          l.state.toLowerCase().includes(q)
      );
    }

    if (stageFilter !== "all") {
      leads = leads.filter((l) => getStage(l) === stageFilter);
    }

    leads.sort((a, b) => {
      let cmp = 0;
      if (sortField === "createdDate") {
        cmp =
          new Date(a.createdDate).getTime() -
          new Date(b.createdDate).getTime();
      } else if (sortField === "pipelineStage") {
        cmp =
          STAGE_ORDER.indexOf(getStage(a)) -
          STAGE_ORDER.indexOf(getStage(b));
      } else {
        cmp = (a[sortField] || "").localeCompare(b[sortField] || "");
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return leads;
  }, [allLeads, search, stageFilter, sortField, sortDir, leadStages]);

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[26px] font-bold tracking-tight text-foreground">
          Qualified Questionnaires
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {filteredLeads.length} of {allLeads.length} questionnaires
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative flex-1 min-w-[280px] max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
          <Input
            placeholder="Search name, email, phone, province..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-10 bg-white border-border/60 shadow-sm text-[13px] rounded-xl focus-visible:ring-primary/20"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground/50" />
          <Select value={stageFilter} onValueChange={(v) => setStageFilter(v ?? "all")}>
            <SelectTrigger className="w-[200px] h-10 bg-white border-border/60 shadow-sm text-[13px] rounded-xl">
              <SelectValue placeholder="All Stages" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="all" className="text-[13px]">All Stages</SelectItem>
              {STAGE_ORDER.map((stage) => {
                const colors = STAGE_DROPDOWN_COLORS[stage];
                return (
                  <SelectItem key={stage} value={stage} className="text-[13px]">
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${colors.dot}`} />
                      {stage}
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <Card className="border-0 shadow-sm overflow-hidden rounded-xl">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead
                  className="cursor-pointer hover:bg-muted/60 transition-colors text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/70 h-11"
                  onClick={() => toggleSort("name")}
                >
                  <div className="flex items-center gap-1.5">
                    Name
                    <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </div>
                </TableHead>
                <TableHead className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/70 h-11">
                  Phone
                </TableHead>
                <TableHead className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/70 h-11">
                  Email
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/60 transition-colors text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/70 h-11"
                  onClick={() => toggleSort("state")}
                >
                  <div className="flex items-center gap-1.5">
                    Province
                    <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </div>
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/60 transition-colors text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/70 h-11"
                  onClick={() => toggleSort("pipelineStage")}
                >
                  <div className="flex items-center gap-1.5">
                    Stage
                    <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </div>
                </TableHead>
                <TableHead className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/70 h-11">
                  Finals Scheduled Date
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/60 transition-colors text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/70 h-11"
                  onClick={() => toggleSort("createdDate")}
                >
                  <div className="flex items-center gap-1.5">
                    Created
                    <ArrowUpDown className="h-3 w-3 opacity-50" />
                  </div>
                </TableHead>
                <TableHead className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/70 h-11">
                  Notes
                </TableHead>
                <TableHead className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/70 h-11 text-center">
                  Data
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => {
                const stage = getStage(lead);
                const stageColors = STAGE_DROPDOWN_COLORS[stage];
                return (
                  <TableRow
                    key={lead.id}
                    className="group transition-colors border-b border-border/30"
                  >
                    <TableCell
                      className="font-medium cursor-pointer"
                      onClick={() => setSelectedLead(lead)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-[10px] font-bold text-indigo-700 shrink-0">
                          {lead.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>
                        <span className="text-[13px] font-semibold text-foreground group-hover:text-indigo-700 transition-colors">
                          {lead.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-[13px] text-muted-foreground font-mono text-[12px]">
                      {lead.phone}
                    </TableCell>
                    <TableCell className="text-[13px] text-muted-foreground max-w-[180px] truncate">
                      {lead.email}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-muted/60 text-[12px] font-medium text-foreground/80">
                        {lead.state}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={stage}
                        onValueChange={(v) => {
                          if (v) setLeadStages((prev) => ({ ...prev, [lead.id]: v as PipelineStage }));
                        }}
                      >
                        <SelectTrigger
                          className={`w-[175px] h-8 border-0 shadow-none ${stageColors.bg} ${stageColors.text} text-[11px] font-semibold rounded-lg gap-1.5 focus:ring-0 focus:ring-offset-0`}
                        >
                          <div className="flex items-center gap-1.5 flex-1">
                            <div className={`h-1.5 w-1.5 rounded-full ${stageColors.dot} shrink-0`} />
                            <SelectValue />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="rounded-xl">
                          {STAGE_ORDER.map((s) => {
                            const c = STAGE_DROPDOWN_COLORS[s];
                            return (
                              <SelectItem key={s} value={s} className="text-[12px]">
                                <div className="flex items-center gap-2">
                                  <div className={`h-2 w-2 rounded-full ${c.dot}`} />
                                  {s}
                                </div>
                              </SelectItem>
                            );
                          })}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    {/* Finals Scheduled Date - editable */}
                    <TableCell className="text-[12px]">
                      {editingDate === lead.id ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="datetime-local"
                            value={tempDate}
                            onChange={(e) => setTempDate(e.target.value)}
                            className="text-[12px] border border-indigo-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 w-[180px]"
                            autoFocus
                          />
                          <button
                            onClick={() => {
                              setLeadDates((prev) => ({ ...prev, [lead.id]: tempDate }));
                              setEditingDate(null);
                            }}
                            className="h-6 w-6 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100"
                          >
                            <Check className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => setEditingDate(null)}
                            className="h-6 w-6 rounded-md bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <div
                          className="flex items-center gap-1.5 cursor-pointer group/date hover:bg-violet-50 rounded-lg px-2 py-1.5 -mx-2 transition-colors"
                          onClick={() => {
                            setEditingDate(lead.id);
                            setTempDate(getDate(lead) || "");
                          }}
                        >
                          <CalendarClock className="h-3.5 w-3.5 text-muted-foreground/40 group-hover/date:text-violet-500" />
                          <span className={getDate(lead) ? "text-foreground" : "text-muted-foreground/30"}>
                            {getDate(lead) || "Set date..."}
                          </span>
                        </div>
                      )}
                    </TableCell>
                    {/* Created */}
                    <TableCell className="text-[12px] text-muted-foreground tabular-nums">
                      {lead.createdDate
                        ? new Date(lead.createdDate).toLocaleDateString(
                            "en-US",
                            { month: "short", day: "numeric", year: "numeric" }
                          )
                        : "—"}
                    </TableCell>
                    {/* Notes - editable */}
                    <TableCell className="text-[12px] max-w-[220px]">
                      {editingNote === lead.id ? (
                        <div className="flex items-center gap-1">
                          <textarea
                            value={tempNote}
                            onChange={(e) => setTempNote(e.target.value)}
                            className="text-[12px] border border-indigo-200 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 w-full min-h-[60px] resize-none"
                            autoFocus
                          />
                          <div className="flex flex-col gap-1">
                            <button
                              onClick={() => {
                                setLeadNotes((prev) => ({ ...prev, [lead.id]: tempNote }));
                                setEditingNote(null);
                              }}
                              className="h-6 w-6 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100"
                            >
                              <Check className="h-3 w-3" />
                            </button>
                            <button
                              onClick={() => setEditingNote(null)}
                              className="h-6 w-6 rounded-md bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div
                          className="flex items-start gap-1.5 cursor-pointer group/note hover:bg-indigo-50/50 rounded-lg px-2 py-1.5 -mx-2 transition-colors"
                          onClick={() => {
                            setEditingNote(lead.id);
                            setTempNote(getNotes(lead) || "");
                          }}
                        >
                          <Pencil className="h-3 w-3 text-muted-foreground/0 group-hover/note:text-indigo-400 mt-0.5 shrink-0 transition-colors" />
                          <span className={`truncate ${getNotes(lead) ? "text-muted-foreground" : "text-muted-foreground/30"}`}>
                            {getNotes(lead) || "Add note..."}
                          </span>
                        </div>
                      )}
                    </TableCell>
                    {/* Questionnaire Data Button */}
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2.5 rounded-lg text-[11px] font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 gap-1.5"
                        onClick={() => setSelectedLead(lead)}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
              {filteredLeads.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="text-center py-12 text-muted-foreground"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Search className="h-8 w-8 text-muted-foreground/30" />
                      <p className="text-sm">No questionnaires found</p>
                      <p className="text-xs text-muted-foreground/60">
                        Try adjusting your search or filter
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <LeadDetail
        lead={selectedLead}
        open={!!selectedLead}
        onOpenChange={(open) => !open && setSelectedLead(null)}
      />
    </div>
  );
}
