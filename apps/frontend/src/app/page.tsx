"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const [status, setStatus] = useState("проверка...");

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => res.json())
      .then((data: { status: string; database: string }) =>
        setStatus(`API: ${data.status}, база: ${data.database}`),
      )
      .catch(() => setStatus("API не отговаря"));
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Pantry Manager: {status}</h1>
    </main>
  );
}
