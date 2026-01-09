import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TopBanner() {
  return (
    <div className="bg-[#1e2a4a] text-white py-2.5 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <p className="text-sm">
          Learn what to expect when visiting the Emergency Department{" "}
          <a href="#" className="font-medium hover:underline">
            Learn More →
          </a>
        </p>
        <Button size="sm" className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs gap-1.5 hidden sm:flex">
          <Calendar className="h-3.5 w-3.5" />
          Request Appointment
        </Button>
      </div>
    </div>
  )
}
