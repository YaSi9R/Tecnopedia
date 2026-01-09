import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"

function FloatingIcons() {
  return (
    <>

      <div className="absolute left-8 top-8 animate-float">
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" className="text-red-500">
          <path
            d="M12 8C12 8 8 12 8 20C8 28 12 32 12 32"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M20 8C20 8 24 12 24 20C24 28 20 32 20 32"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M12 32C12 32 12 36 16 36C20 36 20 32 20 32"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M16 36V42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="16" cy="44" r="2" fill="currentColor" />
          <circle cx="36" cy="28" r="6" stroke="currentColor" strokeWidth="2.5" fill="none" />
          <path
            d="M24 24C28 24 30 26 30 28C30 30 32 32 36 32"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="36" cy="28" r="2" fill="currentColor" />
        </svg>
      </div>


      <div className="absolute right-8 bottom-24 animate-float-reverse">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-red-500">
          <path
            d="M24 42C24 42 8 32 8 20C8 14 12 8 18 8C21 8 24 10 24 10C24 10 27 8 30 8C36 8 40 14 40 20C40 32 24 42 24 42Z"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 24H18L20 20L24 28L28 22L30 24H34"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>


      <div className="absolute left-[650px] bottom-32 animate-float ">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-red-500">
          <path
            d="M24 42C24 42 8 32 8 20C8 14 12 8 18 8C21 8 24 10 24 10C24 10 27 8 30 8C36 8 40 14 40 20C40 32 24 42 24 42Z"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 24H18L20 20L24 28L28 22L30 24H34"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#1e2a4a] text-white relative overflow-hidden">
      <FloatingIcons />
      <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div>
            <Link href="/" className="flex items-center gap-2 ">
              <div className="relative ">
                <img
                  src="/carepido_logo_oglymp (1).webp"   
                  alt="Carepido logo"
                  width={132}
                  height={132}
                  className="rounded-sm"
                />
              </div>

            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing trusted healthcare services with compassion, innovation, and excellence for every patient.
            </p>
            {/* Decorative heart icon */}
            <div className="mt-4">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 28C16 28 4 20 4 12C4 8 7 4 12 4C14.5 4 16 6 16 6C16 6 17.5 4 20 4C25 4 28 8 28 12C28 20 16 28 16 28Z"
                  stroke="#ef4444"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-gray-400 hover:text-white text-sm">
                Home
              </Link>
              <Link href="/about" className="text-gray-400 hover:text-white text-sm">
                About Us
              </Link>
              <Link href="/doctors" className="text-gray-400 hover:text-white text-sm">
                Doctors
              </Link>
              <Link href="/services" className="text-gray-400 hover:text-white text-sm">
                Services
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white text-sm">
                Contact
              </Link>
            </nav>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <nav className="flex flex-col gap-2">
              <Link href="#" className="text-gray-400 hover:text-white text-sm">
                Cardiology
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm">
                Orthopedics
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm">
                Neurology
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm">
                Dental Care
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white text-sm">
                Nutrition
              </Link>
            </nav>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">New Delhi, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <span className="text-gray-400 text-sm">support@hospamedical.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
