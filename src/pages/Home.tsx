import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import NavBar from "@/components/NavBar"
import UnitCard from "@/components/UnitCard"
import UnitModal from "@/components/UnitModal"
import { generateVibecodeUnits } from "@/data/vibecodeData"

export default function Home() {
    const [selectedUnit, setSelectedUnit] = useState<string | null>(null)
    const [activeFilter, setActiveFilter] = useState<string>("Todos")

    const allUnits = useMemo(() => generateVibecodeUnits(), [])

    const filteredUnits = useMemo(() => {
        if (activeFilter === "Todos") return allUnits;
        if (activeFilter === "Duplex") return allUnits.filter(u => u.type.includes("Duplex"));
        return allUnits.filter(u => u.type === activeFilter);
    }, [allUnits, activeFilter])

    const getImageUrl = (type: string) => {
        // Fallback to local image to prevent broken external links
        if (type.includes("Studio")) return "/assets/unit.png";
        if (type.includes("Duplex")) return "/assets/unit.png";
        if (type.includes("Cobertura")) return "/assets/unit.png";
        return "/assets/unit.png";
    }

    const unformatBRPenny = (val: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val)
    }

    return (
        <div className="min-h-screen bg-[#181818]">
            <NavBar />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative w-full h-[946px] overflow-hidden bg-[#181818] flex items-start"
            >
                {/* Background Image and Overlays */}
                <div className="absolute inset-0 z-0">
                    <motion.img
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 10, ease: "easeOut" }}
                        src="/hero-bg.jpeg"
                        alt="Alma Lusa Exterior"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(219.293deg, rgba(0, 0, 0, 0) 26.089%, rgba(0, 0, 0, 0.6) 96.045%), linear-gradient(90deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%)" }} />
                    <div className="absolute inset-x-0 bottom-0 h-[371px] bg-gradient-to-t from-[#181818] to-transparent z-0" />
                </div>

                {/* Hero Content aligned to left 96px on desktop */}
                <div className="relative z-10 w-full max-w-[1440px] px-[24px] md:px-[96px] mx-auto flex flex-col items-start pt-[134px]">

                    {/* Badge Lançamento 2026 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="flex items-center gap-[8px] px-[12px] py-[8px] rounded-[153px] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)] mt-[134px]" style={{ backgroundImage: "linear-gradient(191.927deg, rgba(182, 91, 29, 0.2) 2.8559%, rgba(121, 53, 26, 0.2) 97.825%)" }}>
                        <div className="bg-white rounded-full size-[6px]" />
                        <span className="font-['SF_Pro',sans-serif] text-[10px] text-white/90 tracking-[1px] uppercase">Lançamento 2026</span>
                    </motion.div>

                    {/* Titles */}
                    <div className="relative mt-[24px] inline-flex flex-col">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="flex z-10"
                        >
                            <img src="/logo.svg" alt="Alma Lusa" className="w-[320px] md:w-[650px] lg:w-[900px] h-auto object-contain drop-shadow-2xl opacity-90" />
                        </motion.h1>

                        <div className="absolute -bottom-8 md:-bottom-12 right-0 flex items-center gap-3 md:gap-6 z-20">
                            {/* Livre Badge */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="bg-[#1a231e] border border-[#166534] rounded-[50px] px-[12px] md:px-[20px] py-[6px] md:py-[8px] flex items-center gap-1.5 md:gap-2 shadow-[0px_4px_15px_rgba(0,0,0,0.3)]"
                            >
                                <svg className="w-3 h-3 md:w-4 md:h-4 text-[#00E676]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                                <span className="text-[#00E676] font-['Inter',sans-serif] font-bold text-[11px] md:text-[14px] tracking-wide">
                                    {Math.round((51 / 58) * 100)}% livre
                                </span>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="font-['Lexend_Exa',sans-serif] font-semibold text-[22px] md:text-[36px] lg:text-[45px] text-[#FFAB03] uppercase pt-2 md:pt-4"
                            >
                                <span className="font-['Libre_Bodoni',serif] italic font-semibold">Residence</span>
                            </motion.h2>
                        </div>
                    </div>

                    {/* Subtitle description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="font-['Inter',sans-serif] font-light text-[14px] md:text-[16.9px] text-white leading-[1.5] max-w-[368px] mt-12 md:mt-[32px]"
                    >
                        Design biofílico e arquitetura portuguesa em perfeita simbiose no coração da cidade.
                    </motion.p>

                    {/* Numbers Pill Container */}
                    <div className="flex items-center mt-[32px] relative z-20">
                        {/* Numbers Pill */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="flex flex-row items-center justify-between w-[520px] rounded-[153px] px-[48px] py-[24px] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.5)] backdrop-blur-xl border border-[rgba(255,255,255,0.05)] bg-[rgba(32,18,11,0.7)] relative overflow-hidden"
                        >
                            <div className="flex flex-col items-center gap-[4px] relative z-10 font-['Inter',sans-serif]">
                                <span className="font-extrabold text-[36px] text-white leading-none tracking-tight">58</span>
                                <span className="text-[10px] uppercase text-[#a49a88] tracking-[1.5px] font-bold text-center mt-[4px]">Exclusivos</span>
                            </div>
                            <div className="w-[1px] h-[48px] bg-white/10 relative z-10" />
                            <div className="flex flex-col items-center gap-[4px] relative z-10 font-['Inter',sans-serif]">
                                <span className="font-extrabold text-[36px] text-[#FFAB03] leading-none tracking-tight">51</span>
                                <span className="text-[10px] uppercase text-[#a49a88] tracking-[1.5px] font-bold text-center mt-[4px]">Disponíveis</span>
                            </div>
                            <div className="w-[1px] h-[48px] bg-white/10 relative z-10" />
                            <div className="flex flex-col items-center gap-[4px] relative z-10 font-['Inter',sans-serif]">
                                <span className="font-extrabold text-[36px] text-white leading-none tracking-tight">7</span>
                                <span className="text-[10px] uppercase text-[#a49a88] tracking-[1.5px] font-bold text-center mt-[4px]">Pavimentos</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Units Listing */}
            <main className="container max-w-[1248px] mx-auto px-[24px] lg:px-0 py-[100px] lg:py-[130px]">
                <div className="mb-[36px] flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 pb-[17px] border-b border-white/5 relative">
                    {/* Blurred backdrop line on desktop */}
                    <div className="absolute inset-0 -z-10 backdrop-blur-[12px] hidden lg:block" />
                    <div className="flex flex-col gap-[4px]">
                        <h2 className="text-[24px] font-['Georgia',serif] text-white leading-[32px]">
                            Coleção de <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(35.9656deg, rgb(199, 179, 3) 79.185%, rgb(235, 156, 71) 91.682%)" }}>Unidades</span>
                        </h2>
                        <p className="font-['Inter',sans-serif] font-light text-[16.9px] text-white leading-[1.5]">Selecione a tipologia ideal para o seu perfil</p>
                    </div>

                    <div className="bg-[rgba(26,22,20,0.01)] rounded-[153px] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)] flex items-center gap-[8px] py-[11px] px-[24px] overflow-x-auto w-full lg:w-auto">
                        {["Todos", "Studio", "Duplex", "Cobertura", "Comércio"].map(filterTab => (
                            <button
                                key={filterTab}
                                onClick={() => setActiveFilter(filterTab)}
                                className={`rounded-[70px] px-[16px] py-[8px] text-[12px] font-bold tracking-[0.6px] uppercase whitespace-nowrap transition-colors ${activeFilter === filterTab ? "text-white font-['Inter']" : "text-[#8a817a] font-['SF_Pro']"}`}
                                style={activeFilter === filterTab ? { backgroundImage: "linear-gradient(202.613deg, rgb(182, 91, 29) 2.8559%, rgb(121, 53, 26) 97.825%)" } : {}}
                            >
                                {filterTab}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, staggerChildren: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[24px] justify-items-center w-full max-w-[1248px] mx-auto"
                >
                    {filteredUnits.map((u) => (
                        <UnitCard
                            key={u.id}
                            id={u.id}
                            title={u.name}
                            price={unformatBRPenny(u.price)}
                            area={u.area.toString() + " m²"}
                            bedrooms={u.type.includes("Duplex") ? 2 : u.type.includes("Cobertura") ? 3 : 1}
                            bathrooms={u.type.includes("Duplex") ? 2 : u.type.includes("Cobertura") ? 3 : 1}
                            imageUrl={getImageUrl(u.type)}
                            onSelect={setSelectedUnit}
                        />
                    ))}
                </motion.div>
            </main>

            {/* Modal Overlay Component */}
            <UnitModal
                isOpen={selectedUnit !== null}
                onClose={() => setSelectedUnit(null)}
                unitId={selectedUnit}
            />
        </div>
    )
}
