
import { useState, useEffect } from "react";
import {
  DndContext,
  closestCorners,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import Sidebar from "../Sidebar.jsx";
const columns = ["Applied", "Interview", "Selected", "Rejected"];

function ApplicationCard({ app }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: app._id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="pipeline-card"
    >
      <h3>{app.company}</h3>
      <p>{app.role}</p>
      <span>📍 {app.location || "Location not specified"}</span>
    </div>
  );
}

function PipelineColumn({ title, applications }) {
  const { setNodeRef, isOver } = useDroppable({
    id: title,
  });

  return (
    <div
      ref={setNodeRef}
      className={`pipeline-column ${isOver ? "column-over" : ""}`}
    >
      <div className="pipeline-column-header">
        <h3>{title}</h3>
        <span>{applications.length}</span>
      </div>

      <div className="pipeline-cards">
        {applications.map((app) => (
          <ApplicationCard key={app._id} app={app} />
        ))}

        {applications.length === 0 && (
          <p className="pipeline-empty">Drop applications here</p>
        )}
      </div>
    </div>
  );
}

function Pipeline() {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/applications",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to load applications");
      }

      const data = await response.json();
      setApplications(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleDragEnd = async ({ active, over }) => {
    if (!over) return;

    const app = applications.find((item) => item._id === active.id);
    const newStatus = over.id;

    if (!app || !columns.includes(newStatus) || app.status === newStatus) {
      return;
    }

    const previousApplications = [...applications];

    setApplications((current) =>
      current.map((item) =>
        item._id === active.id
          ? { ...item, status: newStatus }
          : item
      )
    );

    try {
      const response = await fetch(
        `http://localhost:5000/api/applications/${active.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      if (!response.ok) {
        throw new Error("Status update failed");
      }
    } catch (error) {
      setApplications(previousApplications);
      alert(error.message);
    }
  };

 return (
  <div className="dashboard-layout">
    <Sidebar />
    <main className="dashboard-main">
      <div className="pipeline-page">
      <div className="pipeline-heading">
        <h1>Application Pipeline</h1>
        <p>Drag and drop your applications to update their progress.</p>
      </div>

      <DndContext
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
      >
        <div className="pipeline-board">
          {columns.map((column) => (
            <PipelineColumn
              key={column}
              title={column}
              applications={applications.filter(
                (app) => app.status === column
              )}
            />
          ))}
        </div>
      </DndContext>
      </div>
    </main>
  </div>
  );
}

export default Pipeline;
