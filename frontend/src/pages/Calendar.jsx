
import { useEffect, useState } from "react";
import Sidebar from "../Sidebar.jsx";

function Calendar() {
  const [interviews, setInterviews] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/interviews",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (!response.ok) throw new Error("Unable to load interviews");

        const data = await response.json();
        setInterviews(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchInterviews();
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const getInterviews = (day) =>
    interviews.filter((item) => {
      const date = new Date(item.date);
      return (
        date.getFullYear() === year &&
        date.getMonth() === month &&
        date.getDate() === day
      );
    });

  const selectedInterviews = selectedDate
    ? getInterviews(selectedDate)
    : [];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <div className="pipeline-page">
          <div className="pipeline-heading">
            <h1>Career Calendar</h1>
            <p>Track your interviews and career activities.</p>
          </div>

          <div className="calendar-box">
            <div className="calendar-toolbar">
              <h2>{monthName}</h2>

              <div>
                <button
                  onClick={() =>
                    setCurrentDate(new Date(year, month - 1, 1))
                  }
                >
                  ←
                </button>

                <button
                  onClick={() => setCurrentDate(new Date())}
                >
                  Today
                </button>

                <button
                  onClick={() =>
                    setCurrentDate(new Date(year, month + 1, 1))
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className="calendar-grid">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                (day) => (
                  <div className="calendar-day-name" key={day}>
                    {day}
                  </div>
                )
              )}

              {Array.from({ length: firstDay }).map((_, index) => (
                <div className="calendar-cell empty-cell" key={`empty-${index}`} />
              ))}

              {Array.from({ length: daysInMonth }, (_, index) => {
                const day = index + 1;
                const dayInterviews = getInterviews(day);

                return (
                  <button
                    key={day}
                    className={`calendar-cell ${
                      selectedDate === day ? "selected-day" : ""
                    }`}
                    onClick={() => setSelectedDate(day)}
                  >
                    <span>{day}</span>

                    {dayInterviews.length > 0 && (
                      <div className="calendar-event">
                        📅 {dayInterviews.length} Interview
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedDate && (
            <div className="calendar-details">
              <h2>
                {monthName} {selectedDate} – Events
              </h2>

              {selectedInterviews.length === 0 ? (
                <p>No interviews scheduled on this date.</p>
              ) : (
                selectedInterviews.map((item) => (
                  <div className="recent-item" key={item._id}>
                    <div className="recent-icon">📅</div>
                    <div className="recent-details">
                      <h3>{item.company} – {item.role}</h3>
                      <p>{item.round} · {item.time}</p>
                      {item.meetingLink && (
                        <a
                          href={item.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Join Meeting
                        </a>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Calendar;
