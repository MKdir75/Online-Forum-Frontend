"use client";
import { useState } from "react";

export default function UpvoteButton() {
  const [count, setCount] = useState(0);

  return (
    <button className="bg-gray-200 p-2 rounded" onClick={() => setCount(count + 1)}>
      👍 {count}
    </button>
  );
}
