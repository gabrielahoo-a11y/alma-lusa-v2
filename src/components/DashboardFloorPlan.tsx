import { useState, useMemo } from "react"
import { cn } from "@/lib/utils"
import UnitModal from "@/components/UnitModal"
import { generateVibecodeUnits, type UnitStatus } from "@/data/vibecodeData"

function StatusBadge({ status }: { status: UnitStatus }) {
    if (status === "available") {
        return (
            <div className="bg-[rgba(34,197,94,0.1)] px-[8px] py-[2px] rounded-[4px] flex items-center justify-center">
                <span className="font-['Inter',sans-serif] font-bold text-[10px] text-[#22c55e] tracking-[-0.5px] uppercase leading-[15px]">Livre</span>
            </div>
        )
    }
    if (status === "reserved") {
        return (
            <div className="bg-[rgba(245,158,11,0.1)] px-[8px] py-[2px] rounded-[4px] flex items-center justify-center">
                <span className="font-['Inter',sans-serif] font-bold text-[10px] text-[#f59e0b] tracking-[-0.5px] uppercase leading-[15px]">Reserva</span>
            </div>
        )
    }
    return (
        <div className="bg-[rgba(239,68,68,0.1)] px-[8px] py-[2px] rounded-[4px] flex items-center justify-center">
            <span className="font-['Inter',sans-serif] font-bold text-[10px] text-[#ef4444] tracking-[-0.5px] uppercase leading-[15px]">Vendido</span>
        </div>
    )
}

function StatusIndicator({ status }: { status: UnitStatus }) {
    const color = {
        available: "bg-[#22c55e]",
        reserved: "bg-[#f59e0b]",
        sold: "bg-[#ef4444]"
    }[status]

    return <div className={cn("h-[4px] w-full rounded-[9999px] shrink-0", color)} />
}

export function DashboardFloorPlan() {
    const [selectedUnit, setSelectedUnit] = useState<string | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [activeFilter, setActiveFilter] = useState<UnitStatus | 'all'>('all')

    const units = useMemo(() => generateVibecodeUnits(), [])

    // Filter units based on selection
    const filteredUnits = useMemo(() => {
        if (activeFilter === 'all') return units
        return units.filter(u => u.status === activeFilter)
    }, [units, activeFilter])

    // Group units by Floor
    const groupedByFloor = useMemo(() => {
        const groups: Record<string, typeof units> = {}
        const floorOrder = ["Rooftop", "7º Pavimento", "6º Pavimento", "5º Pavimento", "4º Pavimento", "3º Pavimento", "2º Pavimento", "1º Pavimento", "Térreo"]

        // Initialize ordered groups
        floorOrder.forEach(f => { groups[f] = [] })

        filteredUnits.forEach(unit => {
            if (!groups[unit.floor]) {
                groups[unit.floor] = []
            }
            groups[unit.floor].push(unit)
        })

        // Return only floors that have units
        return floorOrder
            .map(floorName => ({ floor: floorName, items: groups[floorName] }))
            .filter(group => group.items.length > 0)
    }, [filteredUnits])

    const handleOpenModal = (unitId: string) => {
        if (!unitId) return
        setSelectedUnit(unitId)
        setIsModalOpen(true)
    }

    const unformatBRPenny = (val: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val)
    }

    return (
        <>
            <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-[16px] p-[24px] md:p-[33px] w-full mx-auto flex flex-col gap-[40px]">
                {/* Header & Filters */}
                <div className="flex flex-col xl:flex-row justify-between xl:items-center w-full gap-6">
                    <div className="flex flex-col gap-[4px]">
                        <h3 className="font-['Inter',sans-serif] font-medium text-[18px] text-white leading-[28px]">Mapa de Disponibilidade por Andar</h3>
                        <p className="font-['Inter',sans-serif] font-normal text-[12px] text-[#9ca3af] leading-[16px]">Visão geral das unidades por pavimento e status atual</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => setActiveFilter('all')}
                            className={cn(
                                "border px-[16px] py-[8px] rounded-full text-[11px] font-['SF_Pro',sans-serif] tracking-[1px] uppercase transition-all",
                                activeFilter === 'all' ? "bg-white text-black border-white" : "bg-transparent text-white/70 border-white/20 hover:border-white/40"
                            )}>
                            Todas
                        </button>
                        <button
                            onClick={() => setActiveFilter('available')}
                            className={cn(
                                "flex items-center gap-2 border px-[16px] py-[8px] rounded-full text-[11px] font-['SF_Pro',sans-serif] tracking-[1px] uppercase transition-all",
                                activeFilter === 'available' ? "bg-[rgba(34,197,94,0.15)] text-[#22c55e] border-[#22c55e]" : "bg-[rgba(255,255,255,0.02)] text-white/50 border-white/10 hover:border-[#22c55e]/50"
                            )}>
                            <div className="w-[8px] h-[8px] rounded-full bg-[#22c55e]" /> Livre
                        </button>
                        <button
                            onClick={() => setActiveFilter('reserved')}
                            className={cn(
                                "flex items-center gap-2 border px-[16px] py-[8px] rounded-full text-[11px] font-['SF_Pro',sans-serif] tracking-[1px] uppercase transition-all",
                                activeFilter === 'reserved' ? "bg-[rgba(245,158,11,0.15)] text-[#f59e0b] border-[#f59e0b]" : "bg-[rgba(255,255,255,0.02)] text-white/50 border-white/10 hover:border-[#f59e0b]/50"
                            )}>
                            <div className="w-[8px] h-[8px] rounded-full bg-[#f59e0b]" /> Reservado
                        </button>
                        <button
                            onClick={() => setActiveFilter('sold')}
                            className={cn(
                                "flex items-center gap-2 border px-[16px] py-[8px] rounded-full text-[11px] font-['SF_Pro',sans-serif] tracking-[1px] uppercase transition-all",
                                activeFilter === 'sold' ? "bg-[rgba(239,68,68,0.15)] text-[#ef4444] border-[#ef4444]" : "bg-[rgba(255,255,255,0.02)] text-white/50 border-white/10 hover:border-[#ef4444]/50"
                            )}>
                            <div className="w-[8px] h-[8px] rounded-full bg-[#ef4444]" /> Vendido
                        </button>
                    </div>
                </div>

                {/* Floors */}
                <div className="bg-clip-padding flex flex-col gap-[48px] overflow-x-hidden w-full">
                    {groupedByFloor.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 opacity-50">
                            <p className="text-white font-['SF_Pro',sans-serif] text-sm tracking-[1px] uppercase">Nenhuma unidade encontrada para este filtro.</p>
                        </div>
                    ) : (groupedByFloor.map(({ floor, items }) => (
                        <div key={floor} className="flex flex-col gap-[24px] w-full">
                            {/* Floor Header */}
                            <div className="flex items-center w-full">
                                <div className="pr-[14px]">
                                    <h3 className="font-['Inter',sans-serif] font-bold text-[18px] text-white leading-[28px] whitespace-nowrap">{floor}</h3>
                                </div>
                                <div className="flex-1 pl-[16px]">
                                    <div className="h-[1px] bg-[#333] w-full" />
                                </div>
                                <div className="pl-[16px]">
                                    <span className="font-['Inter',sans-serif] font-normal text-[12px] text-[#6b7280] leading-[16px] whitespace-nowrap">{items.length} {items.length === 1 ? 'unidade' : 'unidades'}</span>
                                </div>
                            </div>

                            {/* Units Grid */}
                            <div className="flex gap-[16px] flex-nowrap overflow-x-auto pb-4 custom-scrollbar lg:flex-wrap lg:overflow-visible lg:pb-0">
                                {items.map((unit) => (
                                    <button
                                        key={unit.id}
                                        onClick={() => handleOpenModal(unit.id)}
                                        className={cn(
                                            "bg-[#1e1e1e] border border-[#333] rounded-[12px] p-[17px] flex flex-col justify-between shrink-0 h-[128px] w-[180px] hover:bg-[#252525] hover:border-white/20 hover:shadow-lg transition-all duration-300 text-left",
                                            unit.status === "sold" && "opacity-70 grayscale-[0.3]"
                                        )}
                                    >
                                        <div className="flex justify-between items-start w-full">
                                            <span className="font-['Inter',sans-serif] font-bold text-[18px] text-white leading-[28px]">{unit.id}</span>
                                            <StatusBadge status={unit.status} />
                                        </div>

                                        <div className="flex-1 flex flex-col justify-center">
                                            <div className="font-['Inter',sans-serif] font-normal text-[10px] text-[#6b7280] leading-[15px]">
                                                {unit.status === "sold" || unit.status === "reserved" ? (
                                                    <>
                                                        <p className="m-0 break-words opacity-80 uppercase tracking-[0.5px]">Indisponível</p>
                                                    </>
                                                ) : (
                                                    <>
                                                        <p className="m-0 uppercase tracking-[0.2px] text-[9px] mb-1">{unit.type}</p>
                                                        <div className="flex items-center gap-1.5"><p className="m-0 text-white/80">{unit.area}m²</p> <span className="text-[8px] opacity-40">•</span> <p className="m-0 text-white/80">{unformatBRPenny(unit.price)}</p></div>
                                                    </>
                                                )}
                                            </div>
                                        </div>

                                        <StatusIndicator status={unit.status} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )))}
                </div>
            </div>

            <UnitModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                unitId={selectedUnit}
            />
        </>
    )
}
