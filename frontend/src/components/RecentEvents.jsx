function RecentEvents({ result }) {
  if (!result) {
    return (
      <div>
        <h2>Recent Event</h2>
        <p>No uploads yet.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Latest Analysis</h2>

      <br />

      <p>
        <strong>Video:</strong>{" "}
        {result.video_name || result.source_name || "Unknown"}
      </p>

      <p>
        <strong>Risk:</strong>{" "}
        {result.risk?.risk_level || "--"}
      </p>

      <p>
        <strong>Frames:</strong>{" "}
        {result.statistics?.frames_analyzed || "--"}
      </p>

      <p>
        <strong>People:</strong>{" "}
        {result.statistics?.max_people || 0}
      </p>

      <p>
        <strong>Vehicles:</strong>{" "}
        {result.statistics?.max_vehicles || 0}
      </p>
    </div>
  );
}

export default RecentEvents;