import React, { useState } from "react";
import { trackComplaint } from "../services/api";

function Track() {
  const [id, setId] = useState("");
  const [data, setData] = useState(null);

  const handleTrack = async () => {
    try {
      const res = await trackComplaint(id);
      setData(res.data);
    } catch {
      alert("Invalid Tracking ID");
      setData(null);
    }
  };

  const getColor = (sev) => {
    if (sev === "critical") return "red";
    if (sev === "medium") return "orange";
    return "green";
  };

  const getActionColor = (action) => {
    if (action === "escalate") return "red";
    if (action === "review") return "orange";
    return "green";
  };

  // 🔥 PROGRESS FLOW (TEXT)
  const getProgress = (status) => {
    return (
      <>
        ✔ Logged →{" "}
        {status !== "Logged" && "✔ Under Review → "}
        {(status.includes("Escalated") ||
          status.includes("Resolved")) && "✔ Escalated → "}
        {status.includes("Resolved") && "✔ Resolved"}
      </>
    );
  };

  // 🔥 PROGRESS BAR %
  const getProgressWidth = (status) => {
    if (status.includes("Resolved")) return "100%";
    if (status.includes("Escalated")) return "75%";
    if (status.includes("Review")) return "50%";
    return "25%";
  };

  return (
    <div className="container">

      {/* 🔹 TRACK INPUT */}
      <div className="card">
        <h2>Track Complaint</h2>

        <input
          placeholder="Enter Tracking ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <button
          onClick={handleTrack}
          style={{ background: "#2563eb", color: "white" }}
        >
          Track
        </button>
      </div>

      {/* 🔹 RESULT */}
      {data && (
        <div className="card">

          <h3>Complaint Status</h3>

          <p style={{ color: getColor(data.severity) }}>
            <b>Severity:</b> {data.severity}
          </p>

          <p><b>Status:</b> {data.status}</p>

          {/* 🔥 PROGRESS FLOW TEXT */}
          <div style={{ marginTop: "10px" }}>
            <b>Progress:</b>
            <p>{getProgress(data.status)}</p>
          </div>

          {/* 🔥 PROGRESS BAR */}
          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: getProgressWidth(data.status) }}
            ></div>
          </div>



          <p>
            ⏱ <b>Resolution Time:</b>{" "}
            {data.estimatedTime || "N/A"} days
          </p>

          <p>📎 <b>Evidence:</b> {data.evidenceQuality}</p>


          <p>
            <b>Submitted:</b>{" "}
            {new Date(data.createdAt).toLocaleString()}
          </p>

          <p>🔐 Anonymous</p>

          {/* 🔥 EVIDENCE DISPLAY */}
          {(data.image || data.audio || data.video) && (
            <div>
              <p>📎 Evidence</p>

              {data.image && (
                <img
                  src={`http://localhost:5000/${data.image}`}
                  width="200"
                  alt="proof"
                />
              )}

              {data.audio && (
                <audio controls>
                  <source src={`http://localhost:5000/${data.audio}`} />
                </audio>
              )}

              {data.video && (
                <video width="250" controls>
                  <source src={`http://localhost:5000/${data.video}`} />
                </video>
              )}
            </div>
          )}

          {data.verified && <p>✔ Verified by Admin</p>}
        </div>
      )}
    </div>
  );
}

export default Track;