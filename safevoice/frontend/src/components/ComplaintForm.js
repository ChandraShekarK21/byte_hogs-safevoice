import React, { useState } from "react";
import { submitComplaint } from "../services/api";

function ComplaintForm() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const [image, setImage] = useState(null);
  const [audio, setAudio] = useState(null);
  const [video, setVideo] = useState(null);

  const [accusedName, setAccusedName] = useState("");
  const [accusedId, setAccusedId] = useState("");

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("text", text);
      formData.append("accusedName", accusedName);
      formData.append("accusedId", accusedId);

      if (image) formData.append("image", image);
      if (audio) formData.append("audio", audio);
      if (video) formData.append("video", video);

      const res = await submitComplaint(formData);

      alert("Complaint submitted\nTracking ID: " + res.data.trackingId);

    } catch (err) {
      // 🔥 SHOW ERROR FROM BACKEND
      const msg =
        err.response?.data?.message ||
        "❌ Error submitting complaint";

      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h3>Submit Complaint</h3>

        <input
          placeholder="Accused Name"
          value={accusedName}
          onChange={(e) => setAccusedName(e.target.value)}
        />
        <input
          placeholder="Accused ID"
          value={accusedId}
          onChange={(e) => setAccusedId(e.target.value)}
        />

        <textarea
          placeholder="Describe your issue..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <h3>Evidences:</h3>

        <label>Upload Image</label>
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <label>Upload Audio</label>
        <input
          type="file"
          onChange={(e) => setAudio(e.target.files[0])}
        />

        <label>Upload Video</label>
        <input
          type="file"
          onChange={(e) => setVideo(e.target.files[0])}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{ background: "#2563eb", color: "white" }}
        >
          {loading ? "Analyzing..." : "Submit"}
        </button>
      </div>
    </div>
  );
}

export default ComplaintForm;