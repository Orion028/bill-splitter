"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";

export default function ApiStatus() {
  const [message, setMessage] = useState("Contacting the API…");

  useEffect(() => {
    apiFetch("/api/health")
      .then((data) => setMessage(`API says: ${data.status} (${data.time})`))
      .catch((err) => setMessage(`Could not reach the API: ${err.message}`));
  }, []);

  return <p role="status">{message}</p>;
}
