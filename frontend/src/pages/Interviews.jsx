
import { useState, useEffect } from "react";
import Sidebar from "../Sidebar.jsx";

function Interviews() {
  const [interviews, setInterviews] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [round, setRound] = useState("Technical");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [meetingLink, setMeetingLink] = useState("");

  const fetchInterviews = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/interviews", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) {
        throw new Error("Unable to load interviews");
      }

      const data = await response.json();
      setInterviews(data);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/interviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          company,
          role,
          round,
          date,
          time,
          meetingLink,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add interview");
      }

      alert("Interview saved successfully!");

      setCompany("");
      setRole("");
      setRound("Technical");
      setDate("");
      setTime("");
      setMeetingLink("");

      await fetchInterviews();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <div className="pipeline-page">
          <div className="pipeline-heading">
            <h1>Interview Management</h1>
            <p>Schedule and manage your upcoming interviews.</p>
          </div>

          <form className="application-form" onSubmit={handleSubmit}>
            <input
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />

            <input
              placeholder="Job Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />

            <select value={round} onChange={(e) => setRound(e.target.value)}>
              <option>Technical</option>
              <option>HR</option>
              <option>Managerial</option>
              <option>Final Round</option>
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />

            <input
              type="url"
              placeholder="Meeting Link (optional)"
              value={meetingLink}
              onChange={(e) => setMeetingLink(e.target.value)}
            />

            <button type="submit">+ Add Interview</button>
          </form>

          <div className="section-heading" style={{ marginTop: 30 }}>
            <h2>Scheduled Interviews</h2>
          </div>

          <div className="recent-applications">
            {interviews.length === 0 ? (
              <p className="empty-message">No interviews scheduled yet.</p>
            ) : (
              interviews.map((item) => (
                <div className="recent-item" key={item._id}>
                  <div className="recent-icon">📅</div>

                  <div className="recent-details">
                    <h3>{item.company} - {item.role}</h3>
                    <p>
                      {item.round} · {new Date(item.date).toLocaleDateString()} · {item.time}
                    </p>

                    {item.meetingLink && (
                      <a href={item.meetingLink} target="_blank" rel="noreferrer">
                        Join Meeting
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Interviews;
