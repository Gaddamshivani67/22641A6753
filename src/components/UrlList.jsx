import React from "react";
import { logEvent } from "./LoggerMiddleWare";

export default function UrlList({ urls, onClickLink }) {
  const handleClick = (short) => {
    logEvent("URL accessed", short);
    onClickLink(short);
  };

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold">Shortened URLs</h2>
      <ul className="mt-2 space-y-2">
        {urls.map((u) => (
          <li key={u.id} className="p-3 border rounded shadow bg-white">
            <p><strong>Original:</strong> {u.url}</p>
            <p>
              <strong>Short:</strong>{" "}
              <a
                href="#"
                className="text-blue-600 underline"
                onClick={() => handleClick(u)}
              >
                {window.location.origin}/{u.code}
              </a>
            </p>
            <p><strong>Clicks:</strong> {u.clicks}</p>
            <p><strong>Expires At:</strong> {u.expiresAt.toString()}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}