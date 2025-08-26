import React, { useState } from "react";
import UrlForm from "./components/UrlForm";
import UrlList from "./components/UrlList";

export default function App() {
  const [urls, setUrls] = useState([]);

  const addShortUrl = (shortUrl) => {
    // ensure uniqueness
    if (urls.some((u) => u.code === shortUrl.code)) {
      alert("Shortcode already exists, try another one!");
      return;
    }
    setUrls([...urls, shortUrl]);
  };

  const handleClickLink = (short) => {
    // Check expiry
    if (new Date() > new Date(short.expiresAt)) {
      alert("This short URL has expired!");
      return;
    }
    // Redirect
    window.open(short.url, "_blank");
    // Update clicks
    setUrls(urls.map((u) =>
      u.id === short.id ? { ...u, clicks: u.clicks + 1 } : u
    ));
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-4">React URL Shortener</h1>
      <UrlForm onShorten={addShortUrl} />
      <UrlList urls={urls} onClickLink={handleClickLink} />
    </div>
  );
}