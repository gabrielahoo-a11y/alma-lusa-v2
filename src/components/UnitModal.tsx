import { useEffect, useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Home, Maximize, Compass, Eye, Landmark, Calendar, Shield, Square, Copy, AlertTriangle } from "lucide-react"
import { generateVibecodeUnits } from "@/data/vibecodeData"

interface UnitModalProps {
    isOpen: boolean
    onClose: () => void
    unitId: string | null
}

const TOUR_URLS = {
    LIMPO: { default: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-limpo" },
    URBAN: {
        BASIC: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-urban-basic",
        ESSENTIAL: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-slim-essential-1",
        DESIGN: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-urban-design",
    },
    ECO: {
        BASIC: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-eco-basic",
        ESSENTIAL: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-eco-essential",
        DESIGN: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-eco-design",
    },
    SLIM: {
        BASIC: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-slim-basic",
        ESSENTIAL: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-slim-essential",
        DESIGN: "https://meutour360.com/tour-360/sepag-ekos-jardins-jurere-slim-design",
    },
}

type CategoryType = "URBAN" | "ECO" | "SLIM" | "LIMPO";
type LevelType = "BASIC" | "ESSENTIAL" | "DESIGN";

const unformatBRPenny = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 2 }).format(val)
}

export default function UnitModal({ isOpen, onClose, unitId }: UnitModalProps) {
    const [category, setCategory] = useState<CategoryType>("URBAN")
    const [level, setLevel] = useState<LevelType>("ESSENTIAL")

    const units = useMemo(() => generateVibecodeUnits(), [])
    const unitData = useMemo(() => units.find(u => u.id === unitId), [units, unitId])

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "unset"
        }
        return () => {
            document.body.style.overflow = "unset"
        }
    }, [isOpen])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && isOpen) onClose()
        }
        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    }, [isOpen, onClose])

    if (!unitData) {
        return null;
    }

    const currentTourUrl = category === "LIMPO" ? TOUR_URLS.LIMPO.default : TOUR_URLS[category][level];

    // Payment math based on mock ratios
    const totalPrice = unitData.price;
    const entradaPrice = totalPrice * 0.28;
    const parcelasPrice = (totalPrice * 0.42) / 42;
    const reforcosPrice = (totalPrice * 0.30) / 7; // Assuming 7 reinforce payments
    const m2Price = totalPrice / unitData.area;

    const isAvailable = unitData.status === "available"

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Dark Overlay Background */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
                    >
                        {/* Modal Container */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-[1200px] max-h-[95vh] h-full md:h-auto bg-[#121212] rounded-[24px] overflow-hidden flex flex-col pointer-events-auto relative shadow-2xl border border-white/5"
                        >
                            {/* Close Button Inside Modal */}
                            <button
                                onClick={onClose}
                                className="absolute top-[24px] right-[24px] text-zinc-500 hover:text-white transition-colors z-50 p-2"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {/* Main Content Layout */}
                            <div className="flex flex-col lg:flex-row h-full overflow-y-auto lg:overflow-hidden p-[32px] gap-[32px]">

                                {/* ---------------- LEFT COLUMN (Data & Pricing) ---------------- */}
                                <div className="w-full lg:w-[350px] shrink-0 flex flex-col gap-[20px] overflow-y-auto pr-2 custom-scrollbar">

                                    {/* Unit Header Info */}
                                    <div className="bg-[#171717] border border-white/10 rounded-[14px] p-[24px] relative">

                                        <div className="flex items-center gap-3 mb-[12px]">
                                            <h2 className={isAvailable ? "text-[#f08c2d] text-[32px] font-bold leading-none font-sans" : "text-zinc-500 text-[32px] font-bold leading-none font-sans"}>
                                                {unitData.id}
                                            </h2>
                                            {isAvailable ? (
                                                <div className="w-[10px] h-[10px] rounded-full bg-[#00c853] shadow-[0_0_8px_#00c853]" />
                                            ) : (
                                                <div className="w-[10px] h-[10px] rounded-full bg-red-500 shadow-[0_0_8px_rgb(239,68,68)]" />
                                            )}
                                        </div>

                                        <p className="text-[#9ca3af] text-[12px] font-normal tracking-[1.2px] uppercase mb-[16px] font-sans">
                                            {unitData.floor} • {isAvailable ? "Disponível" : unitData.status === "reserved" ? "Reserva" : "Vendido"}
                                        </p>

                                        <div className="border border-[rgba(197,164,99,0.5)] rounded-[4px] px-[10px] py-[4px] inline-flex items-center gap-[6px] mb-[24px]">
                                            <Home className="w-3 h-3 text-[#c5a463]" />
                                            <span className="text-[#c5a463] text-[9px] font-bold uppercase tracking-wider">{unitData.type}</span>
                                        </div>

                                        <div className="border-t border-white/10 pt-[20px] flex flex-col gap-[16px]">

                                            <div className="flex items-center gap-[12px]">
                                                <div className="bg-[#2b2b2b] p-[8px] rounded-[4px] text-zinc-400">
                                                    <Maximize className="w-[14px] h-[14px]" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[#6b7280] text-[9px] uppercase font-sans">Área Privativa</span>
                                                    <span className="text-white text-[15px] font-bold font-sans">{unitData.area} m²</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-[12px]">
                                                <div className="bg-[#2b2b2b] p-[8px] rounded-[4px] text-zinc-400">
                                                    <Compass className="w-[14px] h-[14px]" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[#6b7280] text-[9px] uppercase font-sans">Orientação</span>
                                                    <span className="text-white text-[13px] font-bold font-sans">{unitData.orientation}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-[12px]">
                                                <div className="bg-[#2b2b2b] p-[8px] rounded-[4px] text-zinc-400">
                                                    <Eye className="w-[14px] h-[14px]" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[#6b7280] text-[9px] uppercase font-sans">Garagem</span>
                                                    <span className="text-white text-[15px] font-bold font-sans">{unitData.parking}</span>
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                    {/* Payment Flow Section */}
                                    <div className="flex flex-col gap-[14px] opacity-100">
                                        <h3 className="text-[#6b7280] text-[9px] font-bold uppercase tracking-[1px] px-[6px] mb-[4px]">
                                            FLUXO DE PAGAMENTO
                                        </h3>

                                        {/* Total Imovel Card */}
                                        <div className="rounded-[14px] p-[20px] border border-[rgba(240,140,45,0.2)]" style={isAvailable ? { backgroundImage: "linear-gradient(195.022deg, rgb(182, 91, 29) 2.8559%, rgb(121, 53, 26) 97.825%)" } : { backgroundImage: "linear-gradient(195deg, #3f3f46, #18181b)" }}>
                                            <span className="text-white/80 text-[9px] font-bold uppercase block mb-[8px]">Valor Total do Imóvel</span>
                                            <div className="flex items-baseline gap-[4px] text-white">
                                                <span className="text-[20px] font-bold">{isAvailable ? "R$" : ""}</span>
                                                <span className="text-[28px] font-bold tracking-tight">{isAvailable ? unformatBRPenny(totalPrice).replace("R$", "").trim() : "INDISPONÍVEL"}</span>
                                            </div>
                                        </div>

                                        {isAvailable && (
                                            <>
                                                {/* Payment Rows */}
                                                <div className="flex flex-col gap-[8px]">
                                                    <div className="bg-[rgba(23,23,23,0.3)] border border-white/5 p-[14px] rounded-[10px] flex items-center justify-between">
                                                        <div className="flex items-center gap-[12px]">
                                                            <div className="bg-emerald-900/30 p-[8px] rounded-[8px] text-emerald-500">
                                                                <Landmark className="w-[16px] h-[16px]" />
                                                            </div>
                                                            <div>
                                                                <h4 className="text-white text-[12px] font-bold">Entrada</h4>
                                                                <p className="text-[#6b7280] text-[9px]">Na assinatura do contrato</p>
                                                            </div>
                                                        </div>
                                                        <span className="text-white text-[13px] font-bold">{unformatBRPenny(entradaPrice)}</span>
                                                    </div>

                                                    <div className="bg-[rgba(23,23,23,0.3)] border border-white/5 p-[14px] rounded-[10px] flex items-center justify-between">
                                                        <div className="flex items-center gap-[12px]">
                                                            <div className="bg-blue-900/30 p-[8px] rounded-[8px] text-blue-500">
                                                                <Calendar className="w-[16px] h-[16px]" />
                                                            </div>
                                                            <div>
                                                                <h4 className="text-white text-[12px] font-bold">42 parcelas mensais</h4>
                                                                <p className="text-[#6b7280] text-[9px]">Durante a obra</p>
                                                            </div>
                                                        </div>
                                                        <span className="text-white text-[13px] font-bold">{unformatBRPenny(parcelasPrice)}</span>
                                                    </div>

                                                    <div className="bg-[rgba(23,23,23,0.3)] border border-white/5 p-[14px] rounded-[10px] flex items-center justify-between">
                                                        <div className="flex items-center gap-[12px]">
                                                            <div className="bg-amber-900/30 p-[8px] rounded-[8px] text-amber-500">
                                                                <Shield className="w-[16px] h-[16px]" />
                                                            </div>
                                                            <div>
                                                                <h4 className="text-white text-[12px] font-bold">Reforços semestrais</h4>
                                                                <p className="text-[#6b7280] text-[9px]">A cada 6 meses</p>
                                                            </div>
                                                        </div>
                                                        <span className="text-white text-[13px] font-bold">{unformatBRPenny(reforcosPrice)}</span>
                                                    </div>

                                                    <div className="bg-[rgba(23,23,23,0.3)] border border-white/5 p-[14px] rounded-[10px] flex items-center justify-between gap-2 overflow-hidden">
                                                        <div className="flex items-center gap-[12px] shrink-0">
                                                            <div className="bg-indigo-900/30 p-[8px] rounded-[8px] text-indigo-500">
                                                                <Square className="w-[16px] h-[16px]" />
                                                            </div>
                                                            <div>
                                                                <h4 className="text-white text-[12px] font-bold">Valor do m²</h4>
                                                                <p className="text-[#6b7280] text-[9px]">Preço por metro quadrado</p>
                                                            </div>
                                                        </div>
                                                        <span className="text-white text-[13px] font-bold">{unformatBRPenny(m2Price)}</span>
                                                    </div>
                                                </div>

                                                {/* Notice */}
                                                <div className="flex items-center justify-center gap-2 mt-[8px]">
                                                    <AlertTriangle className="w-[10px] h-[10px] text-yellow-500" />
                                                    <span className="text-[#6b7280] text-[9px]">Valores atualizados conforme índice CUB/SC</span>
                                                </div>

                                                {/* Action Button */}
                                                <button className="mt-[12px] w-full py-[14px] rounded-[10px] flex items-center justify-center gap-[8px] transition-transform hover:scale-[1.02] active:scale-95 shadow-lg relative overflow-hidden group" style={{ backgroundImage: "linear-gradient(30.744deg, rgb(199, 179, 3) 79.185%, rgb(235, 156, 71) 91.682%)" }}>
                                                    <Copy className="w-[14px] h-[14px] text-black" />
                                                    <span className="text-black text-[12px] font-bold tracking-wide">Copiar Fluxo</span>
                                                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </button>
                                            </>
                                        )}

                                    </div>
                                </div>


                                {/* ---------------- RIGHT COLUMN (Tour 360 & Planta) ---------------- */}
                                <div className="flex-1 flex flex-col min-h-0 relative">

                                    <h1 className="text-[26px] font-bold text-white mb-[24px]">Tour 360 por estilo</h1>

                                    {/* Selectors */}
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-[24px] mb-[24px]">

                                        {/* Categories */}
                                        <div className="flex flex-col gap-[8px]">
                                            <span className="text-[#6b7280] text-[9px] font-bold tracking-[1px] uppercase">Categorias</span>
                                            <div className="flex items-center gap-[8px]">
                                                {(["URBAN", "ECO", "SLIM", "LIMPO"] as CategoryType[]).map((cat) => (
                                                    <button
                                                        key={cat}
                                                        onClick={() => setCategory(cat)}
                                                        className={`px-[16px] py-[6px] rounded-full text-[10px] font-bold tracking-[0.5px] uppercase transition-all duration-300 border ${category === cat
                                                            ? "text-white border-transparent shadow-lg"
                                                            : "text-zinc-400 border-white/20 hover:border-white/40 hover:text-white"
                                                            }`}
                                                        style={category === cat ? { backgroundImage: "linear-gradient(200.186deg, rgb(182, 91, 29) 2.8559%, rgb(121, 53, 26) 97.825%)" } : {}}
                                                    >
                                                        {cat}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Divider */}
                                        {category !== "LIMPO" && (
                                            <div className="hidden sm:block w-px h-[24px] bg-white/10" />
                                        )}

                                        {/* Levels */}
                                        <AnimatePresence>
                                            {category !== "LIMPO" && (
                                                <motion.div
                                                    initial={{ opacity: 0, width: 0 }}
                                                    animate={{ opacity: 1, width: "auto" }}
                                                    exit={{ opacity: 0, width: 0 }}
                                                    className="flex flex-col gap-[8px] overflow-hidden whitespace-nowrap"
                                                >
                                                    <span className="text-[#6b7280] text-[9px] font-bold tracking-[1px] uppercase">Níveis</span>
                                                    <div className="flex items-center gap-[8px]">
                                                        {(["BASIC", "ESSENTIAL", "DESIGN"] as LevelType[]).map((lvl) => (
                                                            <button
                                                                key={lvl}
                                                                onClick={() => setLevel(lvl)}
                                                                className={`px-[16px] py-[6px] rounded-full text-[10px] font-bold tracking-[0.5px] uppercase transition-all duration-300 border ${level === lvl
                                                                    ? "text-white border-transparent shadow-lg"
                                                                    : "text-zinc-400 border-white/20 hover:border-white/40 hover:text-white"
                                                                    }`}
                                                                style={level === lvl ? { backgroundImage: "linear-gradient(195.975deg, rgb(182, 91, 29) 2.8559%, rgb(121, 53, 26) 97.825%)" } : {}}
                                                            >
                                                                {lvl}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                    </div>

                                    {/* Iframe Tour Wrapper */}
                                    <div className="flex-1 w-full bg-zinc-900 rounded-[12px] overflow-hidden relative border border-white/10 min-h-[300px] shadow-lg">
                                        <motion.div
                                            key={currentTourUrl}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.5 }}
                                            className="absolute inset-0 w-full h-full"
                                        >
                                            <iframe
                                                src={currentTourUrl}
                                                className="w-full h-full border-none pointer-events-auto"
                                                allowFullScreen
                                                loading="lazy"
                                                title={`Tour 360 ${category} ${category !== "LIMPO" ? level : ""}`}
                                            />
                                        </motion.div>
                                    </div>

                                    {/* Planta Humanizada */}
                                    <div className="mt-[24px]">
                                        <h3 className="text-[#9ca3af] text-[12px] font-normal tracking-[1.2px] uppercase mb-[12px]">
                                            Planta Humanizada
                                        </h3>
                                        <div className="w-full h-[220px] bg-zinc-900 rounded-[12px] overflow-hidden relative border border-white/10">
                                            <img
                                                src="/assets/unit.png"
                                                alt="Planta Humanizada"
                                                className="w-full h-full object-cover object-center opacity-80 mix-blend-screen"
                                            />
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </motion.div >
                    </motion.div >
                </>
            )}
        </AnimatePresence >
    )
}
