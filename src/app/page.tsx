import { getStats, getLeads } from "@/lib/data";
import { STAGE_ORDER } from "@/lib/types";

const STAGE_COLORS: Record<string, string> = {
  "Qualified Questionnaire": "#3182CE",
  "Scheduled Final": "#00BFB3",
  "Showed": "#38A169",
  "No Showed": "#E53E3E",
  "Rescheduled": "#DD6B20",
  "Not Interested": "#8AA0B0",
  "Hired": "#008C87",
};

export default async function DashboardPage() {
  const stats = await getStats();
  const leads = await getLeads();

  const recentLeads = [...leads]
    .sort((a, b) =>
      new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()
    )
    .slice(0, 8);

  const stageCounts = STAGE_ORDER.map((stage) => ({
    stage,
    count: stats.byStage[stage].length,
  }));
  const maxCount = Math.max(...stageCounts.map((s) => s.count), 1);

  const kpis = [
    { label: "Total Questionnaires", value: stats.total, color: "#3182CE", bg: "rgba(49,130,206,0.08)", border: "rgba(49,130,206,0.2)" },
    { label: "Hired", value: stats.hired, color: "#38A169", bg: "rgba(56,161,105,0.08)", border: "rgba(56,161,105,0.2)" },
    { label: "Conversion Rate", value: `${stats.conversionRate}%`, color: "#00BFB3", bg: "rgba(0,191,179,0.08)", border: "rgba(0,191,179,0.2)" },
    { label: "No Shows", value: stats.noShowed, color: "#E53E3E", bg: "rgba(229,62,62,0.08)", border: "rgba(229,62,62,0.2)" },
    { label: "Scheduled", value: stats.scheduled, color: "#DD6B20", bg: "rgba(221,107,32,0.08)", border: "rgba(221,107,32,0.2)" },
    { label: "Not Interested", value: stats.notInterested, color: "#8AA0B0", bg: "rgba(138,160,176,0.08)", border: "rgba(138,160,176,0.2)" },
  ];

  return (
    <div>
      {/* Page Title */}
      <div style={{ marginBottom: "24px" }}>
        <h2 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "22px",
          fontWeight: 700,
          color: "#1A2B3C",
        }}>
          Dashboard
        </h2>
        <p style={{ fontSize: "13px", color: "#4A6070", marginTop: "4px" }}>
          Recruiting pipeline overview
        </p>
      </div>

      {/* KPI Pills Row */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: "12px",
        marginBottom: "24px",
      }}>
        {kpis.map((kpi) => (
          <div key={kpi.label} style={{
            background: "#FFFFFF",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
            borderTop: `3px solid ${kpi.color}`,
          }}>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "32px",
              fontWeight: 700,
              color: kpi.color,
              lineHeight: 1,
            }}>
              {kpi.value}
            </div>
            <div style={{
              fontSize: "12px",
              color: "#4A6070",
              marginTop: "6px",
              fontWeight: 500,
            }}>
              {kpi.label}
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        marginBottom: "20px",
      }}>
        {/* Pipeline Distribution */}
        <div style={{
          background: "#FFFFFF",
          borderRadius: "12px",
          padding: "24px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "15px",
            fontWeight: 700,
            color: "#1A2B3C",
            marginBottom: "4px",
          }}>
            Pipeline Distribution
          </h3>
          <p style={{ fontSize: "12px", color: "#8AA0B0", marginBottom: "20px" }}>
            Breakdown by current stage
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {stageCounts.map(({ stage, count }) => {
              const pct = ((count / leads.length) * 100).toFixed(0);
              const color = STAGE_COLORS[stage] || "#8AA0B0";
              return (
                <div key={stage}>
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "6px",
                  }}>
                    <span style={{ fontSize: "13px", fontWeight: 500, color: "#1A2B3C" }}>
                      {stage}
                    </span>
                    <span style={{ fontSize: "12px", color: "#8AA0B0", fontWeight: 600 }}>
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div style={{
                    height: "8px",
                    background: "#EEF2F5",
                    borderRadius: "99px",
                    overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%",
                      width: `${Math.max((count / maxCount) * 100, 4)}%`,
                      background: color,
                      borderRadius: "99px",
                      transition: "width 0.5s ease",
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Questionnaires */}
        <div style={{
          background: "#FFFFFF",
          borderRadius: "12px",
          padding: "24px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "15px",
            fontWeight: 700,
            color: "#1A2B3C",
            marginBottom: "4px",
          }}>
            Recent Questionnaires
          </h3>
          <p style={{ fontSize: "12px", color: "#8AA0B0", marginBottom: "16px" }}>
            Latest submissions
          </p>
          <div>
            {recentLeads.map((lead) => {
              const color = STAGE_COLORS[lead.pipelineStage] || "#8AA0B0";
              const initials = lead.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
              return (
                <div key={lead.id} style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 0",
                  borderBottom: "1px solid #EEF2F5",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "8px",
                      background: "rgba(0,191,179,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#00BFB3",
                      flexShrink: 0,
                    }}>
                      {initials}
                    </div>
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "#1A2B3C" }}>
                        {lead.name}
                      </div>
                      <div style={{ fontSize: "11px", color: "#8AA0B0" }}>
                        {lead.state} · {lead.assignedTo}
                      </div>
                    </div>
                  </div>
                  <span style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: "20px",
                    background: `${color}15`,
                    color: color,
                    border: `1px solid ${color}40`,
                    whiteSpace: "nowrap" as const,
                  }}>
                    {lead.pipelineStage}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Province Breakdown */}
      <div style={{
        background: "#FFFFFF",
        borderRadius: "12px",
        padding: "24px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}>
        <h3 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "15px",
          fontWeight: 700,
          color: "#1A2B3C",
          marginBottom: "4px",
        }}>
          By State/Province
        </h3>
        <p style={{ fontSize: "12px", color: "#8AA0B0", marginBottom: "16px" }}>
          Geographic distribution
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {Object.entries(stats.stateBreakdown)
            .sort((a, b) => b[1] - a[1])
            .map(([state, count]) => (
              <div key={state} style={{
                background: "#F4F7FA",
                border: "1px solid #D0DCE8",
                borderRadius: "10px",
                padding: "12px 20px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "#4A6070" }}>
                  {state}
                </span>
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#00BFB3",
                  lineHeight: 1,
                }}>
                  {count}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}