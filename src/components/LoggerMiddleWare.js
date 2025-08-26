// src/components/LoggerMiddleware.js
export const logEvent = (message, data = null) => {
  const timestamp = new Date().toISOString();
  const log = { timestamp, message, data };
  localStorage.setItem("logs", JSON.stringify([
    ...(JSON.parse(localStorage.getItem("logs")) || []),
    log
  ]));
};