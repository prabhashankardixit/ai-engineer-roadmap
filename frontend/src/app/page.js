"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:8001/chart/AAPL", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(json => setData(json));
  }, []);

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Secure Chart</h1>
      {data ? <pre>{JSON.stringify(data, null, 2)}</pre> : <p>Please log in first.</p>}
    </main>
  );
}
