import { useState } from "react";
import "../styles/dashboard.css";

import LiveMapPanel from "../components/LiveMapPanel";
import UploadPanel from "../components/UploadPanel";
import ChartPanel from "../components/ChartPanel";
import RecentEvents from "../components/RecentEvents";

function Dashboard() {
  const [result, setResult] = useState(null);

  const risk = result?.risk?.risk_level || "--";

  const riskClass =
    risk === "High"
      ? "risk-high"
      : risk === "Medium"
      ? "risk-medium"
      : risk === "Low"
      ? "risk-low"
      : "";

  return (
    <div className="dashboard">

      <div className="stats-row">

        <div className={`stat-box ${riskClass}`}>
          <div className="stat-top">
            <div className="stat-icon">⚠️</div>
            <h3>Risk Level</h3>
          </div>

          <span className="stat-value">
            {risk}
          </span>
        </div>

        <div className="stat-box">
          <div className="stat-top">
            <div className="stat-icon">🎞️</div>
            <h3>Frames Analyzed</h3>
          </div>

          <span className="stat-value">
            {result?.statistics?.frames_analyzed ?? "--"}
          </span>
        </div>

        <div className="stat-box">
          <div className="stat-top">
            <div className="stat-icon">👥</div>
            <h3>Max People</h3>
          </div>

          <span className="stat-value">
            {result?.statistics?.max_people ?? "--"}
          </span>
        </div>

        <div className="stat-box">
          <div className="stat-top">
            <div className="stat-icon">🚗</div>
            <h3>Max Vehicles</h3>
          </div>

          <span className="stat-value">
            {result?.statistics?.max_vehicles ?? "--"}
          </span>
        </div>

      </div>

      <div className="content-grid">

        <section className="panel map-panel">
          <LiveMapPanel />
        </section>

        <section className="panel ai-panel">
          <ChartPanel result={result} />
        </section>

        <section className="panel upload-panel">
          <UploadPanel setResult={setResult} />
        </section>

        <section className="panel events-panel">
          <RecentEvents result={result} />
        </section>

      </div>

    </div>
  );
}

export default Dashboard;