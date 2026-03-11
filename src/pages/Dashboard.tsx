import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import NavBar from "@/components/NavBar"
import { DashboardMetrics } from "@/components/DashboardMetrics"
import { DashboardAvailability } from "@/components/DashboardAvailability"
import { DashboardFloorPlan } from "@/components/DashboardFloorPlan"

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-[#181818] overflow-clip relative">
            <NavBar />

            {/* Background Gradients from Figma */}
            <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2177px] w-[1518px] rounded-xl pointer-events-none"
                style={{ backgroundImage: "linear-gradient(124.899deg, rgba(182, 141, 64, 0) 0%, rgba(182, 141, 64, 0) 50%, rgba(182, 141, 64, 0.05) 100%)" }}
            />
            <div className="absolute top-0 left-0 w-full h-[545px] pointer-events-none overflow-hidden">
                <img
                    src="/hero-bg.jpeg"
                    alt=""
                    className="absolute max-w-none object-cover w-full h-[836px] -top-[109px] opacity-10"
                />
                <div className="absolute bottom-0 w-full h-[371px] bg-gradient-to-b from-transparent to-[#181818]" />
            </div>

            <main className="container max-w-[1440px] px-[24px] md:px-[64px] lg:px-[96px] mx-auto pt-[242px] pb-[64px] relative z-10 w-full">
                <div className="flex flex-wrap items-center justify-between w-full gap-[16px] mb-[32px] mt-2">
                    <div className="flex items-center gap-[16px]">
                        <Link to="/" className="w-[32px] h-[32px] rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-colors">
                            <ArrowLeft className="w-[16px] h-[16px] text-white/70" />
                        </Link>
                        <h1 className="font-['Inter',sans-serif] text-[28px] md:text-[32px] font-light text-white tracking-wide">Market Intelligence</h1>
                    </div>
                    <div className="flex items-center gap-[8px]">
                        <div className="w-[6px] h-[6px] rounded-full bg-[#ffab03]" />
                        <span className="text-[#a49a88] text-[10px] font-['SF_Pro',sans-serif] tracking-[1.5px] uppercase opacity-80">Live Data</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] mb-[40px]">
                    <div className="lg:col-span-2">
                        <DashboardMetrics />
                    </div>
                    <div className="lg:col-span-1">
                        <DashboardAvailability />
                    </div>
                </div>

                <DashboardFloorPlan />
            </main>
        </div>
    )
}
