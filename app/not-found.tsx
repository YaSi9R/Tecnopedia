import Link from "next/link"
import TopBanner from "@/components/top-banner"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBanner />
      <Header />
      <main className="flex-1 flex items-center justify-center py-20">
        <div className="text-center px-4">
          
          <div className="relative mx-auto w-32 h-32 mb-8">
            <div className="absolute inset-0 animate-pulse-soft">
              <svg viewBox="0 0 128 128" fill="none" className="w-full h-full">
                <circle cx="64" cy="64" r="56" stroke="#e5e7eb" strokeWidth="4" fill="none" />
                <path d="M64 32V96M32 64H96" stroke="#22c55e" strokeWidth="8" strokeLinecap="round" />
              </svg>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl font-bold text-[#1e2a4a]">404</span>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-[#1e2a4a] mb-4">Page Not Found</h1>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved. Let us help you find your way
            back.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-[#2563eb] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#1d4ed8] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Go to Home
            </Link>
            <Link
              href="/medicines"
              className="inline-flex items-center justify-center gap-2 border border-[#2563eb] text-[#2563eb] px-6 py-3 rounded-lg font-medium hover:bg-[#2563eb]/5 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10.5 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H20a2 2 0 0 1 2 2v3" />
                <circle cx="17" cy="17" r="3" />
                <path d="m21 21-1.5-1.5" />
              </svg>
              Browse Medicines
            </Link>
          </div>

         
          <div className="relative mt-16 h-24">
            <div className="absolute left-1/4 animate-float">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-red-400 opacity-60">
                <rect x="4" y="12" width="24" height="8" rx="4" stroke="currentColor" strokeWidth="2" />
                <line x1="16" y1="12" x2="16" y2="20" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div className="absolute right-1/4 animate-float-reverse">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-green-500 opacity-60">
                <path
                  d="M16 28C16 28 6 22 6 14C6 10 9 6 13 6C15 6 16 7.5 16 7.5C16 7.5 17 6 19 6C23 6 26 10 26 14C26 22 16 28 16 28Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
