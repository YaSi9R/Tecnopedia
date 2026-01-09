"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, Leaf, FlaskConical, ShieldCheck, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const productImages = [
  "/medicine-capsules-in-blister-pack.jpg",
  "/red-grapes-antioxidant-fruit.jpg",
  "/coq10-supplement-bottle.jpg",
  "/heart-health-supplement.jpg",
]

export default function ProductSection() {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div>
          {/* Main Image */}
          <div className="border border-gray-200 rounded-lg p-4 mb-4 bg-white ">
            <div className="relative w-[500px] h-[400px]">
              <Image
                src={productImages[selectedImage] || "/placeholder.svg"}

                alt="Pharmeasy Coenzyme Q10 (CoQ10) 200mg with Piperine – 60 Capsules"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Thumbnail Images */}
          <div className="flex gap-3">
            {productImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={cn(
                  "relative w-16 h-16 border-2 rounded-lg overflow-hidden",
                  selectedImage === index ? "border-[#2563eb]" : "border-gray-200 hover:border-gray-300",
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

          {/* Trust Badges */}
          <div className="flex items-center  gap-8 mt-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-[#2563eb]" />
              </div>
              <span className="text-xs text-gray-600">Vegan Friendly</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                <FlaskConical className="w-6 h-6 text-[#2563eb]" />
              </div>
              <span className="text-xs text-gray-600">Lab Tested</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-[#2563eb]" />
              </div>
              <span className="text-xs text-gray-600">FDA Registered</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                <Truck className="w-6 h-6 text-[#2563eb]" />
              </div>
              <span className="text-xs text-gray-600">Fast Shipping</span>
            </div>
          </div>
        </div>

        {/* Right Side - Product Info */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Pharmeasy Coenzyme Q10 (CoQ10) 200mg with Piperine – 60 Capsules
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn("w-4 h-4", i < 4 ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200")}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">4.8 (342 Reviews)</span>
            <span className="text-sm text-gray-400">•</span>
            <span className="text-sm text-green-600 font-medium">In Stock</span>
          </div>

          {/* Price Box */}
          <div className="border-l-4 border-[#2563eb] bg-gray-50 p-4 rounded-r-lg mb-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl font-bold text-[#2563eb]">₹1499</span>
              <span className="text-lg text-gray-400 line-through">₹1999</span>
              <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">25% OFF</span>
            </div>
            <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white">Add to Cart</Button>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <h2 className="text-lg font-bold text-gray-900 mb-3">Product Description</h2>
        <p className="text-gray-600">Used to treat vitamin B12 deficiency and anemia.</p>
      </div>
    </div>
  )
}
