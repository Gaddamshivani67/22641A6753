import React, { useState } from "react";
import { generateShortCode, isValidUrl } from "../utils/urlUtils";
import { logEvent } from "./LoggerMiddleWare";

export default function UrlForm({ onShorten }) {
  const [url, setUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [validity, setValidity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidUrl(url)) {
      alert("Invalid URL");
      logEvent("Invalid URL attempt", { url });
      return;
    }

    const code = customCode || generateShortCode();
    const expiry = validity ? parseInt(validity) : 30; // default 30 min

    const newShortUrl = {
      id: Date.now(),
      url,
      code,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + expiry * 60000),
      clicks: 0,
    };

    onShorten(newShortUrl);
    logEvent("URL shortened", newShortUrl);

    setUrl("");
    setCustomCode("");
    setValidity("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-3 bg-gray-100 rounded-xl shadow">
      <input
        type="text"
        placeholder="Enter long URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="p-2 border rounded"
      />
      <input
        type="text"
        placeholder="Custom short code (optional)"
        value={customCode}
        onChange={(e) => setCustomCode(e.target.value)}
        className="p-2 border rounded"
      />
      <input
        type="number"
        placeholder="Validity (minutes, default 30)"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
        className="p-2 border rounded"
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Shorten URL
      </button>
    </form>
  );
}