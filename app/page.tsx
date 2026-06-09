import ThreadCard from '../components/ThreadCard';

export default function HomePage() {
  const threads = [
    { title: "Welcome to Forum", author: "Admin", upvotes: 10 },
    { title: "First Discussion", author: "User1", upvotes: 5 }
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Discussion Threads</h1>
      {threads.map((t, i) => (
        <ThreadCard key={i} {...t} />
      ))}
    </div>
  );
}
