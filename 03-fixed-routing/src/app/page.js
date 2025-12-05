import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Blog</h1>
      {/* FIXED: correct route /blog/1 */}
      <Link href="/blog/1" className="text-blue-600 underline">
        Open Post 1
      </Link>
    </main>
  );
}
