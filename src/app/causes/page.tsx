"use client";
import Link from "next/link";

const causes = [
  {
    title: "Disaster Relief",
    img: "https://picsum.photos/id/1062/600/400",
    desc: "Providing emergency assistance and relief supplies during natural disasters.",
  },
  {
    title: "Hunger & Food Aid",
    img: "https://picsum.photos/id/1069/600/400",
    desc: "Delivering meals and nutrition programs to fight global hunger.",
  },
  {
    title: "Education Support",
    img: "https://picsum.photos/id/1074/600/400",
    desc: "Building schools and supporting children’s education in underdeveloped regions.",
  },
];

export default function CausesPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h2 className="text-4xl font-bold text-center text-red-600 mb-10">
        🌟 Our Causes
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {causes.map((cause, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={cause.img}
              alt={cause.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-2xl font-semibold text-red-600">
                {cause.title}
              </h3>
              <p className="text-gray-600 mt-2">{cause.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <Link
          href="/"
          className="px-6 py-3 bg-red-600 text-white font-semibold rounded-2xl shadow-md hover:bg-red-700 transition"
        >
          ⬅️ Back to Home
        </Link>
      </div>
    </main>
  );
}
