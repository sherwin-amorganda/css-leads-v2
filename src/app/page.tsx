import { getStats, getLeads } from "@/lib/data";
import { STAGE_ORDER } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  UserCheck,
  UserX,
  CalendarCheck,
  TrendingUp,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const STAGE_BAR_COLORS: Record<string, string> = {
  "Qualified Questionnaire": "from-indigo-500 to-indigo-400",
  "Scheduled Final": "from-violet-500 to-violet-400",
  Showed: "from-emerald-500 to-emerald-400",
  "No Showed": "from-rose-500 to-rose-400",
  Rescheduled: "from-amber-500 to-amber-400",
  "Not Interested": "from-slate-400 to-slate-300",
  Hired: "from-teal-500 to-teal-400",
};

export default function DashboardPage() {
  const stats = getStats();
  const leads = getLeads();

  const recentLeads = [...leads]
    .sort(
      (a, b) =>
        new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()
    )
    .slice(0, 7);

  const kpis = [
    {
      label: "Questionnaires",
      value: stats.total,
      icon: Users,
      gradient: "from-indigo-500 to-blue-500",
      lightBg: "bg-indigo-50",
      lightText: "text-indigo-600",
      trend: "+12",
      up: true,
    },
    {
      label: "Hired",
      value: stats.hired,
      icon: UserCheck,
      gradient: "from-emerald-500 to-teal-500",
      lightBg: "bg-emerald-50",
      lightText: "text-emerald-600",
      trend: "+3",
      up: true,
    },
    {
      label: "Conversion",
      value: `${stats.conversionRate}%`,
      icon: TrendingUp,
      gradient: "from-violet-500 to-purple-500",
      lightBg: "bg-violet-50",
      lightText: "text-violet-600",
      trend: "+2.1%",
      up: true,
    },
    {
      label: "No Shows",
      value: stats.noShowed,
      icon: UserX,
      gradient: "from-rose-500 to-pink-500",
      lightBg: "bg-rose-50",
      lightText: "text-rose-600",
      trend: "-2",
      up: false,
    },
    {
      label: "Scheduled",
      value: stats.scheduled,
      icon: CalendarCheck,
      gradient: "from-amber-500 to-orange-500",
      lightBg: "bg-amber-50",
      lightText: "text-amber-600",
      trend: "+5",
      up: true,
    },
    {
      label: "Not Interested",
      value: stats.notInterested,
      icon: XCircle,
      gradient: "from-slate-500 to-gray-500",
      lightBg: "bg-slate-50",
      lightText: "text-slate-600",
      trend: "+1",
      up: true,
    },
  ];

  const stageCounts = STAGE_ORDER.map((stage) => ({
    stage,
    count: stats.byStage[stage].length,
  }));
  const maxCount = Math.max(...stageCounts.map((s) => s.count), 1);
  const totalForPercent = leads.length;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[26px] font-bold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Recruiting pipeline overview
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {kpis.map((kpi) => (
          <Card
            key={kpi.label}
            className="group relative overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${kpi.gradient} opacity-[0.03] group-hover:opacity-[0.06] transition-opacity`} />
            <CardContent className="pt-5 pb-4 px-5 relative">
              <div className="flex items-center justify-between mb-4">
                <div className={`h-10 w-10 rounded-xl ${kpi.lightBg} flex items-center justify-center`}>
                  <kpi.icon className={`h-5 w-5 ${kpi.lightText}`} />
                </div>
                <div className={`flex items-center gap-0.5 text-[11px] font-medium ${kpi.up ? "text-emerald-600" : "text-rose-600"}`}>
                  {kpi.up ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {kpi.trend}
                </div>
              </div>
              <div className="text-[28px] font-bold tracking-tight leading-none">
                {kpi.value}
              </div>
              <div className="text-[11px] text-muted-foreground mt-1.5 font-medium">
                {kpi.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Pipeline Chart */}
        <Card className="lg:col-span-3 border-0 shadow-sm">
          <CardHeader className="pb-2 pt-6 px-6">
            <CardTitle className="text-[15px] font-semibold">
              Pipeline Distribution
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Breakdown by current stage
            </p>
          </CardHeader>
          <CardContent className="px-6 pb-6">
            <div className="space-y-4 mt-2">
              {stageCounts.map(({ stage, count }) => {
                const pct = ((count / totalForPercent) * 100).toFixed(0);
                return (
                  <div key={stage}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[13px] font-medium text-foreground">
                        {stage}
                      </span>
                      <span className="text-[12px] text-muted-foreground font-medium tabular-nums">
                        {count}{" "}
                        <span className="text-muted-foreground/60">
                          ({pct}%)
                        </span>
                      </span>
                    </div>
                    <div className="h-2.5 bg-muted/60 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${STAGE_BAR_COLORS[stage]} transition-all duration-500`}
                        style={{
                          width: `${Math.max(
                            (count / maxCount) * 100,
                            4
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Questionnaires */}
        <Card className="lg:col-span-2 border-0 shadow-sm">
          <CardHeader className="pb-2 pt-6 px-6">
            <CardTitle className="text-[15px] font-semibold">
              Recent Questionnaires
            </CardTitle>
            <p className="text-xs text-muted-foreground">Latest submissions</p>
          </CardHeader>
          <CardContent className="px-6 pb-6">
            <div className="space-y-1 mt-1">
              {recentLeads.map((lead) => {
                const stageColor = STAGE_BAR_COLORS[lead.pipelineStage] || "from-gray-400 to-gray-300";
                return (
                  <div
                    key={lead.id}
                    className="flex items-center justify-between py-2.5 group hover:bg-muted/30 -mx-2 px-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-[11px] font-bold text-indigo-700 shrink-0">
                        {lead.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium truncate text-foreground">
                          {lead.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {lead.state} &middot; {lead.assignedTo}
                        </p>
                      </div>
                    </div>
                    <div className={`px-2.5 py-1 rounded-md text-[10px] font-semibold bg-gradient-to-r ${stageColor} text-white shrink-0`}>
                      {lead.pipelineStage}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Province Breakdown */}
      <Card className="mt-6 border-0 shadow-sm">
        <CardHeader className="pb-2 pt-6 px-6">
          <CardTitle className="text-[15px] font-semibold">
            By Province
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Geographic distribution
          </p>
        </CardHeader>
        <CardContent className="px-6 pb-6">
          <div className="flex flex-wrap gap-3 mt-1">
            {Object.entries(stats.stateBreakdown)
              .sort((a, b) => b[1] - a[1])
              .map(([state, count]) => (
                <div
                  key={state}
                  className="flex items-center gap-3 bg-white border border-border/60 rounded-xl px-5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-sm transition-shadow"
                >
                  <span className="text-[13px] font-semibold text-foreground">
                    {state}
                  </span>
                  <span className="text-[22px] font-bold text-indigo-600 tabular-nums leading-none">
                    {count}
                  </span>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
