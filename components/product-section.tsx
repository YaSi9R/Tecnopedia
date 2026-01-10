"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, Leaf, FlaskConical, ShieldCheck, Truck, Heart, Droplet, Zap, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const productImages = [
  "/medicine-capsules-in-blister-pack.jpg",
  "/red-grapes-antioxidant-fruit.jpg",
  "/coq10-supplement-bottle.jpg",
  "/heart-health-supplement.jpg",
]

const frequentlyBoughtItems = [
  {
    id: 1,
    name: "Pharmeasy Glutathione - Promotes Healthy Skin",
    price: "₹531.62",
    originalPrice: "₹1399",
    discount: "62%",
    image: "/medicines-vitamin-d3-supplement.jpg",
  },
  {
    id: 2,
    name: "Pharmeasy Fish Oil 1000mg Soft Gelatin 60 Capsules",
    price: "₹350.46",
    originalPrice: "₹649",
    discount: "46%",
    image: "/omega-3-fish-oil-bottle.jpg",
  },
  {
    id: 3,
    name: "Healthyhey Nutrition Berberis Berberine 95%",
    price: "₹968.49",
    originalPrice: "₹1899",
    discount: "49%",
    image: "/multivitamin-bottle.png",
  },
  {
    id: 4,
    name: "Everherb Flaxseed Omega 3 - Healthy Heart",
    price: "₹319.6",
    originalPrice: "₹799",
    discount: "60%",
    image: "/calcium-vitamin-d-supplement.jpg",
  },
]

const keyBenefits = [
  {
    icon: Heart,
    title: "Heart Support",
    description: "Supports healthy heart function and reduces oxidative stress",
  },
  {
    icon: Droplet,
    title: "Antioxidant Power",
    description: "Powerful antioxidants protect organs from damage",
  },
  {
    icon: Zap,
    title: "Energy Boost",
    description: "Improves cellular energy production and ATP levels",
  },
  {
    icon: Clock,
    title: "Anti-Aging",
    description: "Reduces effects of aging on the heart and cells",
  },
]

export default function ProductSection() {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="bg-white">
      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Product Images */}
          <div>
            {/* Main Image */}
            <div className="border border-gray-200 rounded-lg overflow-hidden bg-white mb-4 shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src={productImages[selectedImage] || "/placeholder.svg"}
                  alt="Pharmeasy Coenzyme Q10 (CoQ10) 200mg with Piperine – 60 Capsules"
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
            </div>

           <div className="flex flex-col items-start gap-4 w-full max-w-full overflow-hidden">

  {/* Thumbnail Images */}
  <div className="flex flex-wrap gap-2 max-w-full">
    {productImages.map((image, index) => (
      <button
        key={index}
        onClick={() => setSelectedImage(index)}
        className={cn(
          "relative w-16 h-16 sm:w-20 sm:h-20 border-2 rounded-lg overflow-hidden bg-white transition-all",
          selectedImage === index
            ? "border-[#2563eb] shadow-md"
            : "border-gray-200 hover:border-gray-300"
        )}
      >
        <Image
          src={image || "/placeholder.svg"}
          alt={`Product thumbnail ${index + 1}`}
          fill
          className="object-contain p-1"
        />
      </button>
    ))}
  </div>

  {/* Feature Badges */}
  <div className="flex  justify-center sm:justify-start gap-4 w-full px-0">

    {[
      { icon: Leaf, label: "Vegan Friendly" },
      { icon: FlaskConical, label: "Lab Tested" },
      { icon: ShieldCheck, label: "FDA Registered" },
      { icon: Truck, label: "Fast Shipping" },
    ].map((badge, idx) => (
      <div key={idx} className="flex flex-col items-center gap-1 w-20">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-md">
          <badge.icon className="w-6 h-6 text-white" />
        </div>
        <span className="text-xs text-gray-600 text-center font-medium break-words">
          {badge.label}
        </span>
      </div>
    ))}
  </div>
</div>

          </div>

          {/* Right Side - Product Info */}
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Pharmeasy Coenzyme Q10 (CoQ10) 200mg with Piperine – 60 Capsules
            </h1>

            <div className="flex items-center gap-3 mb-6 flex-wrap">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn("w-5 h-5", i < 4 ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200")}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">4.8</span>
              <span className="text-sm text-gray-500">(342 Reviews)</span>
              <span className="text-sm text-gray-400">•</span>
              <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                In Stock
              </span>
            </div>

            <div className="border-l-4 border-emerald-500 bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-6 rounded-r-lg mb-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl font-bold text-emerald-600">₹1499</span>
                <span className="text-xl text-gray-400 line-through">₹1999</span>
                <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">25% OFF</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">Inclusive of all taxes</p>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold h-12 rounded-lg transition-all">
                Add to Cart
              </Button>
            </div>

            <div className="flex gap-3 mb-6">
              <Button variant="outline" className="flex-1 border-emerald-200 hover:bg-emerald-50 bg-transparent">
                <Heart className="w-5 h-5 mr-2" />
                Add to Wishlist
              </Button>
              <Button variant="outline" className="flex-1 border-gray-200 hover:bg-gray-50 bg-transparent">
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyBenefits.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-lg shadow-sm border border-emerald-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Bought Together</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {frequentlyBoughtItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative aspect-square bg-gray-100">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                  {item.discount} OFF
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm mb-3 line-clamp-2">{item.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg font-bold text-emerald-600">{item.price}</span>
                  <span className="text-sm text-gray-400 line-through">{item.originalPrice}</span>
                </div>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-9 text-sm rounded">
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Description</h2>
          <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
            <p className="text-gray-700 leading-relaxed">
              Pharmeasy Coenzyme Q10 (CoQ10) 200mg with Piperine is a premium heart health supplement designed to
              support cardiovascular function and overall wellness. As our bodies age, CoQ10 levels naturally decline,
              which is why supplementation becomes important for maintaining optimal heart health.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Key Components:</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>✓ CoQ10 (200mg) - Powerful Antioxidant</li>
                  <li>✓ Piperine - Enhanced Absorption</li>
                  <li>✓ Supports Heart Health</li>
                  <li>✓ Improves Energy Production</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Usage & Dosage:</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>✓ Take 1 capsule daily with food</li>
                  <li>✓ Ideal for adults of all ages</li>
                  <li>✓ 60 capsules per bottle</li>
                  <li>✓ Non-returnable product</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
