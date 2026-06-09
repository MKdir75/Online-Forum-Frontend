"use client";
import { useState } from "react";
import { apiFetch } from "../lib/api";

type CommentBoxProps = {
  threadId: number | string;   
};

export default function CommentBox({ threadId }: CommentBoxProps) {
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setLoading(true);
    try {
      await apiFetch(`/comments/${threadId}`, {
        method: "POST",
        body: JSON.stringify({ 
            content: comment,
            user_id: 1   
        }),
      });
      setComment(""); // reset after submit
      alert("Comment submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to submit comment!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <textarea
        className="border p-2 w-full mb-2"
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white p-2 rounded"
        disabled={loading}
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
