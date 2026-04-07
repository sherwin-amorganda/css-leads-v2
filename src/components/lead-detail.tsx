"use client";

import { Lead, STAGE_ORDER, type PipelineStage } from "@/lib/types";
import { Separator } from "@/components/ui/separator";
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
  Briefcase,
  MessageSquare,
  FileText,
  Shield,
  Monitor,
  X,
} from "lucide-react";

const STAGE_DETAIL_COLORS: Record<PipelineStage, { bg: string; text: string; dot: string }> = {
  "Qualified Questionnaire": { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500" },
  "Scheduled Final": { bg: "bg-violet-50", text: "text-violet-700", dot: "bg-violet-500" },
  Showed: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
  "No Showed": { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-500" },
  Rescheduled: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" },
  "Not Interested": { bg: "bg-slate-100", text: "text-slate-600", dot: "bg-slate-400" },
  Hired: { bg: "bg-teal-50", text: "text-teal-700", dot: "bg-teal-500" },
};

interface LeadDetailProps {
  lead: Lead | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-2.5">
      <div className="h-8 w-8 rounded-lg bg-muted/60 flex items-center justify-center shrink-0">
        <Icon className="h-3.5 w-3.5 text-muted-foreground/60" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-muted-foreground/60 font-medium uppercase tracking-wider">
          {label}
        </p>
        <p className="text-[13px] text-foreground mt-0.5">{value}</p>
      </div>
    </div>
  );
}

export function LeadDetail({ lead, open, onOpenChange }: LeadDetailProps) {
  if (!open || !lead) return null;

  const initials = lead.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const stageColors = STAGE_DETAIL_COLORS[lead.pipelineStage];

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/20 backdrop-blur-[2px] transition-opacity"
        onClick={() => onOpenChange(false)}
      />
      {/* Panel */}
      <div className="fixed inset-y-0 right-0 z-50 w-[440px] bg-popover shadow-2xl border-l border-border overflow-y-auto animate-in slide-in-from-right duration-300">
        {/* Close button */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 z-10 h-8 w-8 rounded-lg bg-muted/60 hover:bg-muted flex items-center justify-center transition-colors"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-br from-indigo-500/5 to-purple-500/5 px-6 pt-6 pb-5">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-lg font-bold text-indigo-700 shadow-sm">
              {initials}
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">
                {lead.name}
              </h2>
              <div className={`inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-1 rounded-lg ${stageColors.bg} ${stageColors.text} text-[11px] font-semibold`}>
                <div className={`h-1.5 w-1.5 rounded-full ${stageColors.dot}`} />
                {lead.pipelineStage}
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-5 space-y-0">
          <InfoRow icon={Phone} label="Phone" value={lead.phone} />
          <InfoRow icon={Mail} label="Email" value={lead.email} />
          <InfoRow icon={MapPin} label="Province" value={lead.state} />
          <InfoRow icon={User} label="Assigned To" value={lead.assignedTo} />
          <InfoRow icon={Briefcase} label="Source" value={lead.source} />
          <InfoRow icon={Calendar} label="Created" value={lead.createdDate} />
          <InfoRow
            icon={Calendar}
            label="Booking Date"
            value={lead.bookingDate}
          />
          <InfoRow
            icon={Calendar}
            label="Finals Scheduled Date"
            value={lead.finalScheduled}
          />
          <InfoRow
            icon={Calendar}
            label="Hired Date"
            value={lead.hiredDate}
          />
        </div>

        {lead.finalOutcome && (
          <>
            <Separator />
            <div className="px-6 py-4">
              <h3 className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/60 mb-2">
                Final Outcome
              </h3>
              <p className="text-[13px] text-foreground bg-muted/30 rounded-lg px-3 py-2.5">
                {lead.finalOutcome}
              </p>
            </div>
          </>
        )}

        {lead.notes && (
          <>
            <Separator />
            <div className="px-6 py-4">
              <h3 className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/60 mb-2 flex items-center gap-2">
                <MessageSquare className="h-3.5 w-3.5" />
                Notes
              </h3>
              <p className="text-[13px] text-foreground whitespace-pre-wrap bg-muted/30 rounded-lg px-3 py-2.5 leading-relaxed">
                {lead.notes}
              </p>
            </div>
          </>
        )}

        <Separator />
        <div className="px-6 py-5">
          <h3 className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground/60 mb-4 flex items-center gap-2">
            <FileText className="h-3.5 w-3.5" />
            Questionnaire Responses
          </h3>
          <div className="space-y-4">
            {lead.hasLicense && (
              <div className="bg-muted/30 rounded-lg px-3.5 py-3">
                <p className="text-[11px] text-muted-foreground/60 font-medium uppercase tracking-wider mb-1">
                  Insurance License
                </p>
                <p className="text-[13px] text-foreground">{lead.hasLicense}</p>
              </div>
            )}
            {lead.whatStoodOut && (
              <div className="bg-muted/30 rounded-lg px-3.5 py-3">
                <p className="text-[11px] text-muted-foreground/60 font-medium uppercase tracking-wider mb-1">
                  What stood out
                </p>
                <p className="text-[13px] text-foreground">
                  {lead.whatStoodOut}
                </p>
              </div>
            )}
            {lead.whyGoodFit && (
              <div className="bg-muted/30 rounded-lg px-3.5 py-3">
                <p className="text-[11px] text-muted-foreground/60 font-medium uppercase tracking-wider mb-1">
                  Why good fit
                </p>
                <p className="text-[13px] text-foreground">{lead.whyGoodFit}</p>
              </div>
            )}
            {lead.questions && (
              <div className="bg-muted/30 rounded-lg px-3.5 py-3">
                <p className="text-[11px] text-muted-foreground/60 font-medium uppercase tracking-wider mb-1">
                  Questions / Concerns
                </p>
                <p className="text-[13px] text-foreground whitespace-pre-wrap">
                  {lead.questions}
                </p>
              </div>
            )}
            {lead.equipment && (
              <div className="bg-muted/30 rounded-lg px-3.5 py-3">
                <p className="text-[11px] text-muted-foreground/60 font-medium uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Monitor className="h-3 w-3" />
                  Equipment
                </p>
                <p className="text-[13px] text-foreground">{lead.equipment}</p>
              </div>
            )}
            {lead.convictions && (
              <div className="bg-muted/30 rounded-lg px-3.5 py-3">
                <p className="text-[11px] text-muted-foreground/60 font-medium uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Shield className="h-3 w-3" />
                  Background Check
                </p>
                <p className="text-[13px] text-foreground">
                  {lead.convictions}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
