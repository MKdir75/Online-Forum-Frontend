"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";
import ThreadCard from "../../components/ThreadCard";

type Thread = {
  id: number;
  title: string;
  author: string;
  upvotes: number;
};

export default function ForumPage() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadThreads() {
      try {
        const data = await apiFetch("/forum/");
        setThreads(data);
      } catch (err) {
        console.error(err);
        alert("Failed to load forum threads!");
      } finally {
        setLoading(false);
      }
    }
    loadThreads();
  }, []);

  if (loading) {
    return <p>Loading threads...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Forum Threads</h1>
      {threads.length === 0 ? (
        <p>No threads yet...</p>
      ) : (
        threads.map((t) => (
          <ThreadCard
            key={t.id}
            title={t.title}
            author={t.author}
            upvotes={t.upvotes}
          />
        ))
      )}
    </div>
  );
}

