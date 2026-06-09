type ThreadProps = { 
  title: string; 
  author: string; 
  upvotes: number; 
};

export default function ThreadCard({ title, author, upvotes }: ThreadProps) {
  return (
    <div className="border p-4 rounded mb-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-gray-500">Posted by {author}</p>
      <p>👍 {upvotes}</p>
    </div>
  );
}
