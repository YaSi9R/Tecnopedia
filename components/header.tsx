"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const doctorSpecialties = [
  { name: "Gynecologist", href: "/doctors/gynecologist" },
  { name: "Orthopedics", href: "/doctors/orthopedics" },
  { name: "Cardiologist", href: "/doctors/cardiologist" },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [doctorsDropdownOpen, setDoctorsDropdownOpen] = useState(false)
  const [mobileDoctorsOpen, setMobileDoctorsOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative">
              <img
                src="/carepido_logo_oglymp (1).webp"   
                alt="Carepido logo"
                width={132}
                height={132}
              />
            </div>

          </Link>


          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-[#22c55e] font-medium">
              Home
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setDoctorsDropdownOpen(true)}
              onMouseLeave={() => setDoctorsDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 text-gray-700 hover:text-[#22c55e] font-medium">
                Doctors
                <ChevronDown className={`h-4 w-4 transition-transform ${doctorsDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {doctorsDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg border border-gray-100 py-2 min-w-[160px] z-50">
                  {doctorSpecialties.map((specialty) => (
                    <Link
                      key={specialty.name}
                      href={specialty.href}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#22c55e] font-medium"
                    >
                      {specialty.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/medicines" className="text-gray-700 hover:text-[#22c55e] font-medium">
              Medicines
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-[#22c55e] font-medium">
              About Us
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-[#22c55e] font-medium">
              Contact Us
            </Link>
          </nav>


          <div className="flex items-center gap-4">
            <button className="text-gray-600 hover:text-gray-900">
              <Search className="h-5 w-5" />
            </button>
            <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-6 hidden sm:inline-flex">Login</Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <Link href="/" className="text-gray-700 hover:text-[#22c55e] font-medium">
                Home
              </Link>
              <div>
                <button
                  onClick={() => setMobileDoctorsOpen(!mobileDoctorsOpen)}
                  className="flex items-center gap-1 text-gray-700 hover:text-[#22c55e] font-medium text-left w-full"
                >
                  Doctors
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileDoctorsOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileDoctorsOpen && (
                  <div className="ml-4 mt-2 flex flex-col gap-2">
                    {doctorSpecialties.map((specialty) => (
                      <Link
                        key={specialty.name}
                        href={specialty.href}
                        className="text-gray-600 hover:text-[#22c55e] font-medium"
                      >
                        {specialty.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link href="/medicines" className="text-gray-700 hover:text-[#22c55e] font-medium">
                Medicines
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-[#22c55e] font-medium">
                About Us
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-[#22c55e] font-medium">
                Contact Us
              </Link>
              <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white w-full sm:hidden">Login</Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
