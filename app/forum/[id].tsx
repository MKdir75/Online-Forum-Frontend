"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";
import CommentBox from "../../components/CommentBox";

type Thread = {
  id: number;
  title: string;
  description: string;   
  author: string;
  upvotes: number;
};

export default function ThreadDetails({ params }: { params: { id: string } }) {
  const [thread, setThread] = useState<Thread | null>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadThread() {
      try {
        // Thread details
        const data = await apiFetch(`/forum/${params.id}`);
        setThread(data);

        // Comments for this thread
        const commentData = await apiFetch(`/comments/${params.id}`);
        setComments(commentData);
      } catch (err) {
        console.error(err);
        alert("Failed to load thread details!");
      } finally {
        setLoading(false);
      }
    }
    loadThread();
  }, [params.id]);

  if (loading) {
    return <p>Loading thread...</p>;
  }

  return (
    <div>
      {thread ? (
        <>
          <h1 className="text-2xl font-bold mb-2">{thread.title}</h1>
          <p className="mb-4">{thread.description}</p>
          <p className="text-gray-500">Posted by {thread.author}</p>
          <p className="text-sm text-gray-600">👍 {thread.upvotes}</p>

          <h2 className="text-xl font-semibold mt-6 mb-2">Comments</h2>
          {comments.length === 0 ? (
            <p>No comments yet...</p>
          ) : (
            comments.map((c, i) => (
              <div key={i} className="border p-2 mb-2 rounded">
                <p>{c.content}</p>
                <span className="text-sm text-gray-500">By {c.author}</span>
              </div>
            ))
          )}

          <CommentBox threadId={params.id} />
        </>
      ) : (
        <p>Thread not found.</p>
      )}
    </div>
  );
}
