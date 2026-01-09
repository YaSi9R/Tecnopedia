import TopBanner from "@/components/top-banner"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"

const medicines = [
  {
    id: 1,
    name: "Pharmeasy Coenzyme Q10 (CoQ10) 200mg with Piperine – 60 Capsules",
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    image: "/medicine-capsules-in-blister-pack.jpg",
    slug: "pharmeasy-coenzyme-q10-coq10-200mg-with-piperine-60-capsules",
  },
  {
    id: 2,
    name: "Vitamin D3 2000 IU Supplements – 120 Tablets",
    price: 599,
    originalPrice: 799,
    discount: 25,
    image: "/medicines-vitamin-d3-supplement.jpg",
    slug: "vitamin-d3-2000-iu-supplements",
  },
  {
    id: 3,
    name: "Omega 3 Fish Oil 1000mg – 90 Softgels",
    price: 899,
    originalPrice: 1199,
    discount: 25,
    image: "/omega-3-fish-oil-bottle.jpg",
    slug: "omega-3-fish-oil-1000mg",
  },
  {
    id: 4,
    name: "Multivitamin Daily Complex – 60 Tablets",
    price: 449,
    originalPrice: 599,
    discount: 25,
    image: "/multivitamin-bottle.png",
    slug: "multivitamin-daily-complex",
  },
  {
    id: 5,
    name: "Calcium + Vitamin D3 – 90 Tablets",
    price: 349,
    originalPrice: 449,
    discount: 22,
    image: "/calcium-vitamin-d-supplement.jpg",
    slug: "calcium-vitamin-d3",
  },
  {
    id: 6,
    name: "Biotin 10000mcg for Hair Growth – 60 Capsules",
    price: 549,
    originalPrice: 699,
    discount: 21,
    image: "/biotin-supplement-bottle.jpg",
    slug: "biotin-10000mcg-hair-growth",
  },
]

export default function MedicinesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBanner />
      <Header />
      <main className="flex-1">

        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 py-4">
          <nav className="text-sm text-[#2563eb]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-1 text-gray-500">/</span>
            <span className="text-gray-700">Medicines</span>
          </nav>
        </div>

        {/* Page Header */}
        <div className="max-w-7xl mx-auto px-4 pb-6">
          <h1 className="text-2xl font-bold text-gray-900">All Medicines & Supplements</h1>
          <p className="text-gray-600 mt-1">Browse our collection of quality healthcare products</p>
        </div>

        {/* Products  */}
        <div className="max-w-7xl mx-auto px-4 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {medicines.map((medicine) => (
              <Link
                key={medicine.id}
                href={medicine.id === 1 ? "/" : `/medicines/${medicine.slug}`}
                className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square bg-gray-50 relative overflow-hidden">
                  <img
                    src={medicine.image || "/placeholder.svg"}
                    alt={medicine.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                    {medicine.discount}% OFF
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-2 min-h-[40px]">{medicine.name}</h3>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-lg font-bold text-[#2563eb]">₹{medicine.price}</span>
                    <span className="text-sm text-gray-400 line-through">₹{medicine.originalPrice}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
