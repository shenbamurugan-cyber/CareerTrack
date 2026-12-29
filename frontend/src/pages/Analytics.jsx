
import { useEffect, useState } from "react";
import Sidebar from "../Sidebar.jsx";

function Analytics() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/applications",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (!response.ok) throw new Error("Unable to load analytics");

        const data = await response.json();
        setApplications(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const total = applications.length;
  const interviews = applications.filter(a => a.status === "Interview").length;
  const selected = applications.filter(a => a.status === "Selected").length;
  const rejected = applications.filter(a => a.status === "Rejected").length;

  const rate = (count) =>
    total ? `${((count / total) * 100).toFixed(1)}%` : "0%";

  // Company-wise statistics
  const companyStats = Object.values(
    applications.reduce((groups, app) => {
      const name = app.company?.trim() || "Unknown Company";

      if (!groups[name]) {
        groups[name] = {
          name,
          total: 0,
          interviews: 0,
          selected: 0,
          rejected: 0,
        };
      }

      groups[name].total++;

      if (app.status === "Interview") groups[name].interviews++;
      if (app.status === "Selected") groups[name].selected++;
      if (app.status === "Rejected") groups[name].rejected++;

      return groups;
    }, {})
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <div className="pipeline-page">
          <div className="pipeline-heading">
            <h1>Career Analytics</h1>
            <p>Understand your job search performance.</p>
          </div>

          <div className="stats">
            {[
              { title: "Total Applications", count: total, icon: "📂" },
              { title: "Interview Rate", count: rate(interviews), icon: "🎯" },
              { title: "Selection Rate", count: rate(selected), icon: "🏆" },
              { title: "Rejection Rate", count: rate(rejected), icon: "📊" },
            ].map(item => (
              <div className="stat-card" key={item.title}>
                <span className="stat-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.count}</p>
              </div>
            ))}
          </div>

          <div className="section-heading" style={{ marginTop: 30 }}>
            <h2>Application Breakdown</h2>
            <p>Current application status distribution.</p>
          </div>

          <div className="chart-container">
            {["Applied", "Interview", "Selected", "Rejected"].map(status => {
              const count = applications.filter(
                a => a.status === status
              ).length;

              return (
                <div className="chart-row" key={status}>
                  <div className="chart-info">
                    <span>{status}</span>
                    <strong>{count}</strong>
                  </div>

                  <div className="chart-track">
                    <div
                      className={`chart-bar ${status.toLowerCase()}`}
                      style={{
                        width: total ? `${(count / total) * 100}%` : "0%",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Company Performance */}
          <div className="section-heading" style={{ marginTop: 35 }}>
            <h2>Company Performance</h2>
            <p>Track your application progress company-wise.</p>
          </div>

          <div className="company-performance">
            {companyStats.length === 0 ? (
              <p>No company data available.</p>
            ) : (
              <div className="company-table-wrapper">
                <table className="company-table">
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Applications</th>
                      <th>Interviews</th>
                      <th>Selected</th>
                      <th>Rejected</th>
                      <th>Selection Rate</th>
                    </tr>
                  </thead>

                  <tbody>
                    {companyStats.map(company => (
                      <tr key={company.name}>
                        <td><strong>{company.name}</strong></td>
                        <td>{company.total}</td>
                        <td>{company.interviews}</td>
                        <td>{company.selected}</td>
                        <td>{company.rejected}</td>
                        <td>
                          {((company.selected / company.total) * 100).toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}

export default Analytics;
