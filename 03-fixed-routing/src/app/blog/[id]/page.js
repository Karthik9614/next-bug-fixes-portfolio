export default function BlogPost({ params }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Post ID: {params.id}</h1>
      <p>This page works, but the link points to the wrong route.</p>
    </div>
  );
}
