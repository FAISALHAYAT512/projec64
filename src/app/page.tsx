"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-red-600 via-pink-500 to-orange-500 text-white p-8">
      <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg text-center">
        🌍 Global Relief Organization
      </h1>
      <p className="text-lg max-w-2xl text-center mb-8">
        Working worldwide to provide humanitarian aid, fight hunger, promote
        education, and support disaster relief for a better tomorrow.
      </p>
      <Link
        href="/causes"
        className="px-6 py-3 bg-white text-red-600 font-semibold rounded-2xl shadow-lg hover:bg-gray-200 transition"
      >
        ❤️ Explore Our Causes
      </Link>
    </main>
  );
}
