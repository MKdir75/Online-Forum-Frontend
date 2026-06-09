"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiFetch } from "../../../lib/api";
import CommentBox from "../../../components/CommentBox";


export default function ThreadDetails() {
  const { id } = useParams();   
  const [thread, setThread] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function loadThread() {
      try {
        const data = await apiFetch(`/forum/${id}`);
        setThread(data);

        const commentData = await apiFetch(`/comments/${id}`);
        setComments(commentData);
      } catch (err) {
        console.error(err);
        alert("Failed to load thread details!");
      } finally {
        setLoading(false);
      }
    }
    loadThread();
  }, [id]);

  if (loading) return <p>Loading thread...</p>;

  return (
    <div>
      {thread ? (
        <>
          <h1>{thread.title}</h1>
          <p>{thread.description}</p>
          <CommentBox threadId={id as string} />
        </>
      ) : (
        <p>Thread not found.</p>
      )}
    </div>
  );
}
