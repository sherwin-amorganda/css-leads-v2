export type PipelineStage =
  | "Qualified Questionnaire"
  | "Scheduled Final"
  | "Showed"
  | "No Showed"
  | "Rescheduled"
  | "Not Interested"
  | "Hired";

export interface Lead {
  id: string;
  createdDate: string;
  name: string;
  phone: string;
  email: string;
  state: string;
  city: string;
  finalScheduled: string;
  pipelineStage: PipelineStage;
  source: string;
  assignedTo: string;
  finalOutcome: string;
  hiredDate: string;
  notes: string;
  bookingDate: string;
  watchedOverview: string;
  lookingForInCareer: string;
  excitesAboutPosition: string;
  hearMoreAbout: string;
  anythingElse: string;
  bestInterviewTime: string;
  [key: string]: string;
}

export const STAGE_ORDER: PipelineStage[] = [
  "Qualified Questionnaire",
  "Scheduled Final",
  "Showed",
  "No Showed",
  "Rescheduled",
  "Not Interested",
  "Hired",
];

export const STAGE_COLORS: Record<PipelineStage, string> = {
  "Qualified Questionnaire": "bg-blue-100 text-blue-800 border-blue-200",
  "Scheduled Final": "bg-purple-100 text-purple-800 border-purple-200",
  "Showed": "bg-green-100 text-green-800 border-green-200",
  "No Showed": "bg-red-100 text-red-800 border-red-200",
  "Rescheduled": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Not Interested": "bg-gray-100 text-gray-800 border-gray-200",
  "Hired": "bg-emerald-100 text-emerald-800 border-emerald-200",
};

export const STAGE_DOT_COLORS: Record<PipelineStage, string> = {
  "Qualified Questionnaire": "bg-blue-500",
  "Scheduled Final": "bg-purple-500",
  "Showed": "bg-green-500",
  "No Showed": "bg-red-500",
  "Rescheduled": "bg-yellow-500",
  "Not Interested": "bg-gray-500",
  "Hired": "bg-emerald-500",
};
