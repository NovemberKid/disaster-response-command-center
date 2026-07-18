import { useState } from "react";
import api from "../services/api";
import "../styles/uploadPanel.css";

function UploadPanel({ setResult }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  async function uploadVideo() {
    if (!file) {
      alert("Please select a video.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Upload Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="upload-card">
      <h2>Upload Surveillance Video</h2>

      <div className="drop-zone">
        <input
          type="file"
          accept="video/*"
          id="video-upload"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <label htmlFor="video-upload">
          <div className="upload-icon">📹</div>

          <h3>
            {file ? file.name : "Choose a surveillance video"}
          </h3>

          <p>
            MP4, AVI, MOV supported
          </p>
        </label>
      </div>

      <button
        className="upload-btn"
        onClick={uploadVideo}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Start Analysis"}
      </button>
    </div>
  );
}

export default UploadPanel;