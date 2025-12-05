import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Blog</h1>
      {/* WRONG URL: /blogs instead of /blog */}
      <Link href="/blogs/1" className="text-blue-600 underline">
        Open Post 1
      </Link>
    </main>
  );
}
