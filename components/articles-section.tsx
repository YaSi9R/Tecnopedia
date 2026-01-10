"use client"

import Image from "next/image"

const articles = [
  {
    id: 1,
    title: "Benefits of CoQ10 for Heart Health",
    image: "/coq10-capsules-closeup.jpg",
    date: "Jan 10, 2025",
  },
  {
    id: 2,
    title: "How to Choose the Right Supplement",
    image: "/heart-health-supplement.jpg",
    date: "Jan 8, 2025",
  },
  {
    id: 3,
    title: "Nutrition Tips for a Healthy Heart",
    image: "/multivitamin-supplement-bottle.jpg",
    date: "Jan 5, 2025",
  },
]

export default function ArticlesSection() {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Health & Wellness Articles</h2>
        <p className="text-gray-600 mb-8">Learn more about health, nutrition, and wellness</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="relative h-48 w-full bg-gray-200">
                <Image src={article.image || "/placeholder.svg"} alt={article.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-sm text-teal-600 font-medium mb-2">{article.date}</p>
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 hover:text-teal-600">
                  {article.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
