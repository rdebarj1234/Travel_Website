import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-600 to-blue-800 flex items-center justify-center px-6">
      <div className="text-center text-white max-w-2xl">
        <h1 className="text-5xl font-bold mb-6">
          Discover Your Next Adventure
        </h1>

        <p className="text-lg mb-10 opacity-90">
          Explore beautiful destinations, plan your trips, and travel with
          confidence using our expert travel guides.
        </p>

        <Link
          href="/destinations"
          className="inline-block bg-white text-sky-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition"
        >
          Go to Destinations
        </Link>
      </div>
    </main>
  );
}
