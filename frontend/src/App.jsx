import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import "./App.css";
import Pipeline from "./pages/Pipeline.jsx";
import Sidebar from "./Sidebar.jsx";
import Applications from "./pages/Applications.jsx";
import Interviews from "./pages/Interviews.jsx";
import Calendar from "./pages/Calendar.jsx";
import Analytics from "./pages/Analytics.jsx";
import Settings from "./pages/Settings.jsx";
import Tasks from "./pages/Tasks.jsx";

function Dashboard() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Applied");
  const [editingId, setEditingId] = useState(null);
  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
const [filterStatus, setFilterStatus] = useState("All");
const fetchApplications = async () => {
  try {
    const token = localStorage.getItem("token");

const response = await fetch("http://localhost:5000/api/applications", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
    const data = await response.json();
    setApplications(data);
  } catch (error) {
    console.log("Error fetching applications:", error);
  }
};

const deleteApplication = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this application?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/applications/${id}`,
      {
        method: "DELETE",
headers: {
  Authorization: `Bearer ${localStorage.getItem("token")}`,
},
      }
    );
    
    if (!response.ok) {
      throw new Error("Failed to delete application");
    }
  
    alert("Application deleted successfully!");
    fetchApplications();
  } catch (error) {
    alert(error.message);
  }
};
const editApplication = (app) => {
  setEditingId(app._id);
  setCompany(app.company);
  setRole(app.role);
  setLocation(app.location);
  setStatus(app.status);
};
const updateApplication = async () => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/applications/${editingId}`,
      {
        method: "PUT",
        headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
},
        body: JSON.stringify({
          company,
          role,
          location,
          status,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to update application");
    }

    alert("Application updated successfully!");

    setEditingId(null);
    setCompany("");
    setRole("");
    setLocation("");
    setStatus("Applied");

    fetchApplications();
  } catch (error) {
    alert(error.message);
  }
};


useEffect(() => {
  fetchApplications();
}, []);
const totalApplications = applications.length;

const interviewCount = applications.filter(
  (app) => app.status === "Interview"
).length;

const selectedCount = applications.filter(
  (app) => app.status === "Selected"
).length;

const rejectedCount = applications.filter(
  (app) => app.status === "Rejected"
).length;
const statusData = [
  { name: "Applied", count: applications.filter(a => a.status === "Applied").length },
  { name: "Interview", count: applications.filter(a => a.status === "Interview").length },
  { name: "Selected", count: applications.filter(a => a.status === "Selected").length },
  { name: "Rejected", count: applications.filter(a => a.status === "Rejected").length },
];
const filteredApplications = applications.filter((app) => {
  const matchesSearch =
    app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.role.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesStatus =
    filterStatus === "All" || app.status === filterStatus;

  return matchesSearch && matchesStatus;
});
  const handleSubmit = async (e) => {
    e.preventDefault();

    const application = {
      company,
      role,
      location,
      status,
    };

    try {
      const response = await fetch("http://localhost:5000/api/applications", {
        method: "POST",
        headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
},
        body: JSON.stringify(application),
      });

      if (!response.ok) {
        throw new Error("Failed to add application");
      }

      alert("Application added successfully!");
fetchApplications();
      setCompany("");
      setRole("");
      setLocation("");
      setStatus("Applied");
    } catch (error) {
      alert(error.message);
    }
  };

 return (
  <div className="dashboard-layout">
   <Sidebar />
    <div className="dashboard-main">
      <header className="topbar">
        <div>
          <h2>Dashboard</h2>
          <p>Track your job search journey.</p>
        </div>

        <button
          className="logout-button"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/login";
          }}
        >
          Logout ↗
        </button>
      </header>

      <main className="dashboard-content">
        <div className="welcome-section">
          <div>
            <h1>Welcome back! 👋</h1>
            <p>Here's an overview of your job search progress.</p>
          </div>
          <span className="date-label">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        <div className="stats">
          {[
            { title: "Total Applications", count: totalApplications, icon: "📂" },
            { title: "Interviews", count: interviewCount, icon: "🎯" },
            { title: "Selected", count: selectedCount, icon: "🏆" },
            { title: "Rejected", count: rejectedCount, icon: "📊" },
          ].map((item) => (
            <motion.div
              className="stat-card"
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
            >
              <span className="stat-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <motion.p
                key={item.count}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
              >
                {item.count}
              </motion.p>
            </motion.div>
          ))}
        </div>

        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Add Job Application</h2>
              <p>Keep track of your latest job opportunities.</p>
            </div>
          </div>

          <form
            className="application-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (editingId) {
                updateApplication();
              } else {
                handleSubmit(e);
              }
            }}
          >
            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Job Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>

            <button type="submit">
              {editingId ? "Update Application" : "+ Add Application"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setCompany("");
                  setRole("");
                  setLocation("");
                  setStatus("Applied");
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </section>
          <section className="dashboard-section">
  <div className="section-heading">
    <h2>Recent Applications</h2>
    <p>Your latest job application records.</p>
  </div>

  <div className="recent-applications">
    {applications
      .slice()
      .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
      .slice(0, 1)
      .map((app) => (
        <div className="recent-item" key={app._id}>
          <div className="recent-icon">💼</div>

          <div className="recent-details">
            <h3>{app.company}</h3>
            <p>{app.role} · {app.location || "Location not specified"}</p>
          </div>

          <span className={`status-badge ${app.status.toLowerCase()}`}>
            {app.status}
          </span>
        </div>
      ))}

    {applications.length === 0 && (
      <p className="empty-message">No recent applications.</p>
    )}
  </div>
</section>  
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <section className="dashboard-section">
  <div className="section-heading">
    <h2>Application Status Overview</h2>
    <p>Understand your job application progress.</p>
  </div>

  <div className="chart-container">
    {statusData.map((item) => (
      <div className="chart-row" key={item.name}>
        <div className="chart-info">
          <span>{item.name}</span>
          <strong>{item.count}</strong>
        </div>

        <div className="chart-track">
          <div
            className={`chart-bar ${item.name.toLowerCase()}`}
            style={{
              width: totalApplications
                ? `${(item.count / totalApplications) * 100}%`
                : "0%",
            }}
          />
        </div>
      </div>
    ))}
  </div>
</section>
              <h2>My Job Applications</h2>
              <p>Manage and monitor all your applications.</p>
            </div>
          </div>

          <div className="search-filter">
            <input
              type="text"
              placeholder="Search company or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Applied Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-message">
                      No job applications found.
                    </td>
                  </tr>
                ) : (
                  filteredApplications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.company}</td>
                      <td>{app.role}</td>
                      <td>{app.location}</td>
                      <td>
                        <span className={`status-badge ${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => editApplication(app)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => deleteApplication(app._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="footer">
          © 2026 CareerTrack | Built with React, Node.js and MongoDB
        </footer>
      </main>
    </div>
  </div>
); 
}
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
  path="/applications"
  element={
    <ProtectedRoute>
      <Applications />
    </ProtectedRoute>
  }
/>
<Route
  path="/interviews"
  element={
    <ProtectedRoute>
      <Interviews />
    </ProtectedRoute>
  }
/>
<Route
  path="/calendar"
  element={
    <ProtectedRoute>
      <Calendar />
    </ProtectedRoute>
  }
/>
<Route
  path="/analytics"
  element={
    <ProtectedRoute>
      <Analytics />
    </ProtectedRoute>
  }
/>
      <Route
  path="/pipeline"
  element={
    <ProtectedRoute>
      <Pipeline />
    </ProtectedRoute>
  }
/>
      <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/tasks"
  element={
    <ProtectedRoute>
      <Tasks />
    </ProtectedRoute>
  }
/>
<Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}

export default App; 
