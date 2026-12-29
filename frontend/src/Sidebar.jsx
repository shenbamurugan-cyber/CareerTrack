
import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "▦" },
    { name: "Applications", path: "/applications", icon: "▤" },
    { name: "Application Pipeline", path: "/pipeline", icon: "▥" },
    { name: "Interviews", path: "/interviews", icon: "▣" },
    { name: "Calendar", path: "/calendar", icon: "▦" },
    { name: "Analytics", path: "/analytics", icon: "◷" },
    { name: "Task Manager", path: "/tasks", icon: "✓" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>CareerTrack</h2>
        <span>CAREER MANAGEMENT</span>
      </div>

      <p className="sidebar-label">WORKSPACE</p>

      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? "active" : ""}`
            }
          >
            {item.icon} {item.name}
          </NavLink>
        ))}
      </div>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="sidebar-item">
          ⚙ Settings
        </NavLink>
        <p>CareerTrack v1.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;
