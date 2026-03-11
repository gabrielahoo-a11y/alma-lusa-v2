export function DashboardAvailability() {
    return (
        <div className="bg-[#18181A] border border-[rgba(255,255,255,0.04)] rounded-[16px] p-[32px] h-full flex flex-col hover:bg-[rgba(255,255,255,0.03)] transition-colors">
            <h3 className="text-[#8a817a] text-[10px] font-['SF_Pro',sans-serif] tracking-[1.5px] uppercase mb-[24px] md:mb-[32px]">Disponibilidade</h3>

            <div className="flex flex-col md:flex-row items-center justify-center gap-[24px] md:gap-[32px] flex-1">
                {/* Circle Chart Mock */}
                <div className="relative w-[120px] h-[120px] md:w-[130px] md:h-[130px] flex-shrink-0 flex items-center justify-center">
                    {/* Base Ring */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90 filter drop-shadow-[0_0_8px_rgba(34,197,94,0.3)]" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="12" fill="none" className="text-white/5" />
                        {/* Green (93%) */}
                        <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="12" fill="none"
                            strokeDasharray="263.89" strokeDashoffset={263.89 - (263.89 * 0.93)}
                            className="text-[#22c55e] transition-all duration-1000" />
                    </svg>
                    <span className="text-[24px] md:text-[28px] font-['Inter',sans-serif] font-bold text-white z-10">93%</span>
                </div>

                {/* Legend */}
                <div className="flex flex-col gap-[16px] w-full md:w-auto mt-4 md:mt-0">
                    <div className="flex items-center gap-[12px]">
                        <div className="w-[6px] h-[6px] rounded-full bg-[#22c55e]" />
                        <div className="flex flex-1 justify-between gap-[24px] items-center">
                            <span className="text-[#8a817a] text-[11px] font-['Inter',sans-serif] uppercase tracking-[0.5px]">Disponível</span>
                            <span className="text-white font-bold text-[12px] font-['Inter',sans-serif]">93%</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-[12px]">
                        <div className="w-[6px] h-[6px] rounded-full bg-[#ffab03]" />
                        <div className="flex flex-1 justify-between gap-[24px] items-center">
                            <span className="text-[#8a817a] text-[11px] font-['Inter',sans-serif] uppercase tracking-[0.5px]">Reservado</span>
                            <span className="text-white font-bold text-[12px] font-['Inter',sans-serif]">5%</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-[12px]">
                        <div className="w-[6px] h-[6px] rounded-full bg-[#ef4444]" />
                        <div className="flex flex-1 justify-between gap-[24px] items-center">
                            <span className="text-[#8a817a] text-[11px] font-['Inter',sans-serif] uppercase tracking-[0.5px]">Vendido</span>
                            <span className="text-white font-bold text-[12px] font-['Inter',sans-serif]">2%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
