import { supabase } from "./supabase";
import type { Lead, PipelineStage } from "./types";

interface CssLeadRow {
  id: string;
  ghl_contact_id: string | null;
  first_name: string;
  last_name: string;
  phone: string | null;
  email: string | null;
  state: string | null;
  city: string | null;
  assigned_to: string | null;
  assigned_client_id: string | null;
  assignment_status: string | null;
  assigned_at: string | null;
  pipeline_stage: string | null;
  finals_scheduled: string | null;
  booking_date: string | null;
  notes: string | null;
  q_watched_overview: string | null;
  q_looking_for: string | null;
  q_excites_most: string | null;
  q_hear_more_about: string | null;
  q_anything_else: string | null;
  best_interview_time: string | null;
  unassigned_reason: string | null;
  created_at: string;
  updated_at: string;
}

const VALID_STAGES: PipelineStage[] = [
  "Qualified Questionnaire",
  "Scheduled Final",
  "Showed",
  "No Showed",
  "Rescheduled",
  "Not Interested",
  "Hired",
];

function mapRow(row: CssLeadRow): Lead {
  const rawStage = row.pipeline_stage || "";
  const pipelineStage: PipelineStage = VALID_STAGES.includes(rawStage as PipelineStage)
    ? (rawStage as PipelineStage)
    : "Qualified Questionnaire";

  return {
    id: row.id,
    name: [row.first_name, row.last_name].filter(Boolean).join(" "),
    phone: row.phone || "",
    email: row.email || "",
    state: row.state || "",
    city: row.city || "",
    createdDate: row.created_at || "",
    assignedTo: row.assigned_to || "",
    pipelineStage,
    finalScheduled: row.finals_scheduled || "",
    bookingDate: row.booking_date || "",
    notes: row.notes || "",
    watchedOverview: row.q_watched_overview || "",
    lookingForInCareer: row.q_looking_for || "",
    excitesAboutPosition: row.q_excites_most || "",
    hearMoreAbout: row.q_hear_more_about || "",
    anythingElse: row.q_anything_else || "",
    bestInterviewTime: row.best_interview_time || "",
    source: "",
    finalOutcome: "",
    hiredDate: "",
  };
}

export async function getLeads(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from("css_leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching leads:", error);
    return [];
  }

  return (data as CssLeadRow[] || []).map(mapRow);
}

export async function getLeadsByStage(): Promise<Record<PipelineStage, Lead[]>> {
  const leads = await getLeads();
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

export async function getStats() {
  const leads = await getLeads();
  const byStage = await getLeadsByStage();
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
