import "./../styles/sidebar.css";

function Sidebar() {
  function scrollToSection(id) {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>DRCC</h2>
        <p>Mission Console</p>
      </div>

      <nav className="sidebar-nav">
        <button
          type="button"
          className="nav-item active"
          onClick={() => scrollToSection("operations")}
        >
          Operations
        </button>

        <button
          type="button"
          className="nav-item"
          onClick={() => scrollToSection("upload")}
        >
          Upload
        </button>

        <button
          type="button"
          className="nav-item"
          onClick={() => scrollToSection("analytics")}
        >
          Analytics
        </button>

        <button
          type="button"
          className="nav-item"
          onClick={() => scrollToSection("reports")}
        >
          Reports
        </button>

        <button
          type="button"
          className="nav-item"
          onClick={() => alert("Settings module coming soon.")}
        >
          Settings
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;

