import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function ChartPanel({ result }) {
  if (!result) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#9aa5b1",
        }}
      >
        Upload a video to view analytics.
      </div>
    );
  }

  const stats = result.statistics;
  const risk = result.risk;

  const chartData = Object.entries(stats.peak_objects).map(
    ([name, count]) => ({
      name,
      count,
    })
  );

  const riskColor =
    risk.risk_level === "High"
      ? "#ef4444"
      : risk.risk_level === "Medium"
      ? "#f59e0b"
      : "#22c55e";

  return (
    <div style={{ height: "100%" }}>
      <h2 style={{ marginBottom: "15px" }}>AI Detection Summary</h2>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "15px",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            background: riskColor,
            color: "white",
            padding: "6px 14px",
            borderRadius: "20px",
            fontWeight: 600,
          }}
        >
          {risk.risk_level} Risk
        </span>

        <span
          style={{
            background: "#1d2633",
            padding: "6px 14px",
            borderRadius: "20px",
          }}
        >
          Crowd : {risk.crowd_density}
        </span>

        <span
          style={{
            background: "#1d2633",
            padding: "6px 14px",
            borderRadius: "20px",
          }}
        >
          Traffic : {risk.traffic_level}
        </span>
      </div>

      <div style={{ height: 230 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid stroke="#2d3748" strokeDasharray="3 3" />

            <XAxis dataKey="name" stroke="#cbd5e1" />

            <YAxis stroke="#cbd5e1" />

            <Tooltip />

            <Bar
              dataKey="count"
              radius={[6, 6, 0, 0]}
              fill="#00d9ff"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ChartPanel;