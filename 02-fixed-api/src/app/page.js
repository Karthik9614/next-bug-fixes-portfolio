"use client";

import { useEffect, useState } from "react";

export default function ApiTest() {
  const [data, setData] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1"
        );

        if (!res.ok) {
          throw new Error("API responded with an error");
        }

        const result = await res.json();
        setData(result.title || "No title in response");
      } catch (err) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <p className="p-4">Loading...</p>;
  if (error) return <p className="p-4 text-red-600">Error: {error}</p>;

  return (
    <div className="p-4">
      <h1 className="font-bold mb-2">Post title:</h1>
      <p>{data}</p>
    </div>
  );
}
