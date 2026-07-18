import { useEffect, useState } from "react";
import "./../styles/header.css";

function Header() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function updateTime() {
      const now = new Date();

      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }) + " IST"
      );
    }

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="header-title">
        <h1>Disaster Response Command Center</h1>
        <p>Emergency Monitoring and Decision Support</p>
      </div>

      <div className="header-actions">

        <div className="system-status">
          <span className="status-dot"></span>
          <span>ONLINE</span>
        </div>

        <div className="time-box">
          {time}
        </div>

        <div className="version-box">
          v1.0
        </div>

      </div>
    </header>
  );
}

export default Header;