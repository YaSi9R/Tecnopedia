import Link from "next/link"

interface BreadcrumbProps {
  items?: { label: string; href?: string }[]
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const defaultItems = [
    { label: "Home", href: "/" },
    { label: "Medicines", href: "/medicines" },
    { label: "Pharmeasy Coenzyme Q10 (CoQ10) 200mg with Piperine – 60 Capsules" },
  ]

  const breadcrumbItems = items || defaultItems

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <nav className="text-sm text-[#2563eb]">
        {breadcrumbItems.map((item, index) => (
          <span key={index}>
            {index > 0 && <span className="mx-1 text-gray-500">/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-700">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    </div>
  )
}
