import TopBanner from "@/components/top-banner"
import Header from "@/components/header"
import Breadcrumb from "@/components/breadcrumb"
import ProductSection from "@/components/product-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopBanner />
      <Header />
      <main className="flex-1">
        <Breadcrumb />
        <ProductSection />
      </main>
      <Footer />
    </div>
  )
}
