import React, { useState } from "react";
import axios from "axios";
import './App.css'
function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setShortCode("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/shorten/", {
        original_url: originalUrl,
      });

      setShortCode(response.data.short_code);
    } catch (err) {
      console.error(err);
      setError("Failed to shorten URL");
    }
  };

  return (
    <div style={{ padding: "50px", fontFamily: "Arial, sans-serif" }}>
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="url"
          placeholder="Enter long URL"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          required
          style={{ padding: "8px", width: "300px" }}
        />
        <button type="submit" style={{ marginLeft: "10px", padding: "8px" }}>
          Shorten
        </button>
      </form>

      {shortCode && (
        <p>
          Short URL:{" "}
          <a href={`http://127.0.0.1:8000/${shortCode}/`} target="_blank" rel="noopener noreferrer">
            {`http://127.0.0.1:8000/${shortCode}/`}
          </a>
        </p>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default App;
