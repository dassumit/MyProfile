"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/report.json")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <section className="p-10">
      <h2 className="text-2xl">Dashboard</h2>
      <p>Status: {data.status}</p>
      <p>Failed: {data.failed}</p>
    </section>
  );
}