import type { Lead, PipelineStage } from "./types";

// Raw CSV data embedded as JSON (parsed from the CSV at build time)
import leadsJson from "@/data/leads.json";

function deriveStage(row: {
  finalScheduled: string;
  hiredDate: string;
  notes: string;
  finalOutcome: string;
}): PipelineStage {
  const notes = (row.notes || "").toLowerCase();
  const outcome = (row.finalOutcome || "").toLowerCase();
  const hiredDate = (row.hiredDate || "").trim();

  // Check Hired first (most definitive)
  if (hiredDate || notes.includes("hired") || outcome.includes("hired")) {
    return "Hired";
  }

  // Not Interested
  if (
    notes.includes("not interested") ||
    notes.includes("replacements") ||
    notes.includes("left interview") ||
    notes.includes("no longer interested") ||
    notes.includes("went o") // "went other job"
  ) {
    return "Not Interested";
  }

  // Rescheduled
  if (notes.includes("rebooked") || notes.includes("rescheduled")) {
    return "Rescheduled";
  }

  // No Showed
  if (notes.includes("no show") || notes.includes("no showed")) {
    return "No Showed";
  }

  // Showed (attended the final)
  if (
    outcome.includes("offer") ||
    outcome.includes("gonna offer") ||
    outcome.includes("not gunna") ||
    outcome.includes("will offer") ||
    outcome.includes("good")
  ) {
    return "Showed";
  }

  // Scheduled Final
  if ((row.finalScheduled || "").trim()) {
    return "Scheduled Final";
  }

  // Default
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
      wantNextStep:
        row[
          "Would you like to be considered for the next step, which is a one-on-one interview?"
        ] || "",
      whatStoodOut:
        row[
          "What stood out to you most regarding career opportunities?"
        ] || "",
      whyGoodFit:
        row["Why do you think you'd be a good fit for this role?"] || "",
      questions:
        row[
          "What questions or concerns do you have about this role?"
        ] || "",
      convictions:
        row[
          "Have you ever been convicted of the following? Please click all that apply."
        ] || "",
      equipment: row["I will be using a _____________"] || "",
      bookingDate: row["Booking date"] || "",
      hasLicense: row["Do you have a life insurance license?"] || "",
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
    Showed: [],
    "No Showed": [],
    Rescheduled: [],
    "Not Interested": [],
    Hired: [],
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
  const scheduled =
    byStage["Scheduled Final"].length + byStage["Rescheduled"].length;
  const conversionRate = total > 0 ? ((hired / total) * 100).toFixed(1) : "0";

  const stateBreakdown: Record<string, number> = {};
  for (const lead of leads) {
    const state = lead.state || "Unknown";
    stateBreakdown[state] = (stateBreakdown[state] || 0) + 1;
  }

  return {
    total,
    hired,
    noShowed,
    scheduled,
    conversionRate,
    notInterested: byStage["Not Interested"].length,
    showed: byStage["Showed"].length,
    qualified: byStage["Qualified Questionnaire"].length,
    stateBreakdown,
    byStage,
  };
}
