import type { Lead, PipelineStage } from "./types";
import leadsJson from "@/data/leads.json";

const WATCHED_OPTIONS = ["Yes", "No - I will go watch it now"];
const CAREER_OPTIONS = ["Uncapped earning potential", "Good culture", "Growth opportunities", "Job Security and benefits"];
const EXCITES_OPTIONS = ["Residual income with uncapped earnings", "Continuous training and learning", "Established database of leads without cost", "100% unionized position + benefits", "All of the above"];
const HEAR_MORE_OPTIONS = ["Compensation details", "Career paths and schedule", "Licensing", "Everything was clear, I would like to be considered!"];
const TIME_OPTIONS = ["8am-12pm Morning", "12pm-4pm Afternoon", "4pm-8pm Evening"];

function pick<T>(arr: T[], index: number): T {
  return arr[index % arr.length];
}

function deriveStage(row: {
  finalScheduled: string;
  hiredDate: string;
  notes: string;
  finalOutcome: string;
}): PipelineStage {
  const notes = (row.notes || "").toLowerCase();
  const outcome = (row.finalOutcome || "").toLowerCase();
  const hiredDate = (row.hiredDate || "").trim();

  if (hiredDate || notes.includes("hired") || outcome.includes("hired")) return "Hired";
  if (notes.includes("not interested") || notes.includes("replacements") || notes.includes("left interview") || notes.includes("no longer interested") || notes.includes("went o")) return "Not Interested";
  if (notes.includes("rebooked") || notes.includes("rescheduled")) return "Rescheduled";
  if (notes.includes("no show") || notes.includes("no showed")) return "No Showed";
  if (outcome.includes("offer") || outcome.includes("gonna offer") || outcome.includes("not gunna") || outcome.includes("will offer") || outcome.includes("good")) return "Showed";
  if ((row.finalScheduled || "").trim()) return "Scheduled Final";
  return "Qualified Questionnaire";
}

export function getLeads(): Lead[] {
  return (leadsJson as Record<string, string>[]).map((row, index) => {
    const lead: Lead = {
      id: index + 1,
      createdDate: row["Created Date"] || "",
      name: (row["Name"] || "").trim(),
      phone: row["Phone Number"] || "",
      email: row["Email"] || "",
      state: row["State"] || "",
      finalScheduled: row["Final Scheduled"] || "",
      pipelineStage: "Qualified Questionnaire",
      source: row["Source"] || "",
      assignedTo: row["Assigned To"] || "",
      finalOutcome: row["How did the Final go?"] || "",
      hiredDate: row["Hired Date"] || "",
      notes: row["Notes (this will be saved)"] || "",
      bookingDate: row["Booking date"] || "",
      // New CSS questionnaire fields with sample answers
      watchedOverview: pick(WATCHED_OPTIONS, index),
      lookingForInCareer: pick(CAREER_OPTIONS, index),
      excitesAboutPosition: pick(EXCITES_OPTIONS, index),
      hearMoreAbout: pick(HEAR_MORE_OPTIONS, index),
      anythingElse: index % 3 === 0 ? "" : index % 3 === 1 ? "Looking forward to learning more about the opportunity." : "I have some sales experience and am very motivated.",
      bestInterviewTime: pick(TIME_OPTIONS, index),
    };

    lead.pipelineStage = deriveStage(lead);
    return lead;
  });
}

export function getLeadsByStage(): Record<PipelineStage, Lead[]> {
  const leads = getLeads();
  const grouped: Record<PipelineStage, Lead[]> = {
    "Qualified Questionnaire": [],
    "Scheduled Final": [],
    "Showed": [],
    "No Showed": [],
    "Rescheduled": [],
    "Not Interested": [],
    "Hired": [],
  };
  for (const lead of leads) {
    grouped[lead.pipelineStage].push(lead);
  }
  return grouped;
}

export function getStats() {
  const leads = getLeads();
  const byStage = getLeadsByStage();
  const total = leads.length;
  const hired = byStage["Hired"].length;
  const noShowed = byStage["No Showed"].length;
  const scheduled = byStage["Scheduled Final"].length + byStage["Rescheduled"].length;
  const conversionRate = total > 0 ? ((hired / total) * 100).toFixed(1) : "0";
  const stateBreakdown: Record<string, number> = {};
  for (const lead of leads) {
    const state = lead.state || "Unknown";
    stateBreakdown[state] = (stateBreakdown[state] || 0) + 1;
  }
  return {
    total, hired, noShowed, scheduled, conversionRate,
    notInterested: byStage["Not Interested"].length,
    showed: byStage["Showed"].length,
    qualified: byStage["Qualified Questionnaire"].length,
    stateBreakdown, byStage,
  };
}