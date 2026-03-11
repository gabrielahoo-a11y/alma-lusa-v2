export function DashboardMetrics() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] h-full">
            {/* Column 1: Estoque & VGV */}
            <div className="bg-[#1c1c1c]/90 backdrop-blur-xl border border-white/5 shadow-2xl rounded-[20px] p-[32px] flex flex-col justify-between hover:bg-[#1f1f1f] transition-colors">
                <div>
                    <h3 className="text-[#8a817a] text-[10px] font-['SF_Pro',sans-serif] tracking-[1.5px] uppercase mb-4">Estoque</h3>
                    <div className="text-[48px] font-['Inter',sans-serif] font-bold text-white leading-none mb-10">54</div>

                    <h3 className="text-[#8a817a] text-[10px] font-['SF_Pro',sans-serif] tracking-[1.5px] uppercase mb-4 mt-8">Valor Geral de Vendas (VGV)</h3>
                    <div className="text-[32px] font-['Inter',sans-serif] font-bold text-white mb-2 block leading-none">R$ 29 Milhões</div>
                </div>

                <div className="mt-8">
                    <div className="flex justify-between items-center text-[10px] font-semibold mb-3 uppercase font-['SF_Pro',sans-serif]">
                        <span className="text-[#8a817a] tracking-[1px]">Progresso de Vendas</span>
                        <span className="text-[#8a817a] tracking-[1px]">84% Concluído</span>
                    </div>
                    <div className="h-[6px] w-full bg-[#2a2522] rounded-full overflow-hidden">
                        <div className="h-full bg-[#22c55e] w-[84%] rounded-full shadow-[0_0_12px_rgba(34,197,94,0.4)]" />
                    </div>
                </div>
            </div>

            {/* Column 2: Stack of Ticket Medio and Preco M2 */}
            <div className="flex flex-col gap-[24px] h-full">
                {/* Ticket Medio */}
                <div className="bg-[#1c1c1c]/90 backdrop-blur-xl border border-white/5 shadow-2xl rounded-[20px] p-[32px] flex-1 flex flex-col justify-center hover:bg-[#1f1f1f] transition-colors">
                    <h3 className="text-[#8a817a] text-[10px] font-['SF_Pro',sans-serif] tracking-[1.5px] uppercase mb-4">Ticket Médio</h3>
                    <span className="text-[32px] font-['Inter',sans-serif] font-bold text-white leading-none">R$ 485k</span>
                </div>

                {/* Preco M2 */}
                <div className="bg-[#1c1c1c]/90 backdrop-blur-xl border border-white/5 shadow-2xl rounded-[20px] p-[32px] flex-1 flex flex-col justify-center hover:bg-[#1f1f1f] transition-colors">
                    <h3 className="text-[#8a817a] text-[10px] font-['SF_Pro',sans-serif] tracking-[1.5px] uppercase mb-4">Preço M²</h3>
                    <div className="flex items-end gap-3 left">
                        <span className="text-[32px] font-['Inter',sans-serif] font-bold text-white leading-none">R$ 17.300</span>
                        <span className="text-[10px] font-bold text-[#22c55e] mb-1 tracking-[1px]">+4.2% a.m</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
