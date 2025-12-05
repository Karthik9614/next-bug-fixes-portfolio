export default function Home() {
  return (
    <div className="min-h-screen p-6 bg-slate-100">
      <nav className="bg-blue-600 text-white p-4 rounded-xl shadow-md">
        <h1 className="text-lg font-semibold">Navbar</h1>
      </nav>

      <main className="mt-10">
        <h1 className="text-4xl md:text-6xl font-bold">Welcome</h1>
        <p className="mt-4 text-slate-700 max-w-xl">
          This is the fixed layout version. The navbar no longer overlaps the
          content and the button is aligned properly.
        </p>

        <button className="mt-6 px-6 py-3 rounded-xl bg-red-500 text-white font-medium shadow-md">
          Click Me
        </button>
      </main>
    </div>
  );
}
