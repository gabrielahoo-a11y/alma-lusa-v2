import { Eye, Calendar, Wallet } from "lucide-react"

export function SimuladorLeftColumn() {
    return (
        <div className="flex flex-col gap-6 w-full max-w-[389px]">
            {/* Unit Selected Card */}
            <div className="bg-[rgba(26,22,20,0.01)] backdrop-blur-[24px] border border-[rgba(255,255,255,0.05)] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] rounded-[20px] p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <span className="text-[10px] font-bold tracking-widest text-[#8a817a] uppercase block mb-1">
                            Unidade Selecionada
                        </span>
                        <h3 className="text-2xl font-bold text-white">Studio 101</h3>
                    </div>
                    <span className="text-[10px] font-bold tracking-widest text-[#22c55e] bg-[#22c55e]/10 px-2 py-1 rounded uppercase">
                        Disponível
                    </span>
                </div>

                <div className="mb-6">
                    <span className="text-sm text-[#8a817a] block mb-1">Valor de Tabela</span>
                    <span className="text-xl font-bold text-white">R$ 365.000,00</span>
                </div>

                <button className="w-full flex items-center justify-center gap-2 border border-white/10 rounded-xl py-3 hover:bg-white/5 transition-colors">
                    <Eye className="w-4 h-4 text-[#8a817a]" />
                    <span className="text-[10px] font-bold text-[#8a817a] tracking-wide uppercase">Ver Detalhes da Planta</span>
                </button>
            </div>

            {/* Term Selector Card */}
            <div className="bg-[rgba(26,22,20,0.01)] backdrop-blur-[24px] border border-[rgba(255,255,255,0.05)] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] rounded-t-[20px] p-6">
                <div className="flex items-center gap-2 mb-8">
                    <Calendar className="w-5 h-5 text-[#8a817a]" />
                    <h4 className="text-base font-bold text-white">Prazo para Quitação</h4>
                </div>

                <div className="flex justify-between items-end mb-6">
                    <span className="text-sm text-[#8a817a]">Tempo Total</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-white">48</span>
                        <span className="text-xs text-[#8a817a] uppercase">meses</span>
                    </div>
                </div>

                {/* Custom Slider Mock */}
                <div className="relative mb-8">
                    <div className="absolute inset-x-0 h-1 bg-white/10 rounded-full top-1/2 -translate-y-1/2 -mt-[2px]"></div>
                    <div className="absolute left-[30%] right-[30%] h-1 bg-[#b04b28] rounded-full top-1/2 -translate-y-1/2 -mt-[2px]"></div>
                    <div className="absolute left-[30%] w-4 h-4 bg-[#b04b28] border-2 border-white rounded-full top-1/2 -translate-y-1/2 -ml-2 -mt-[2px]"></div>
                </div>

                <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-[#8a817a] hover:text-white transition-colors">Curto</button>
                    <button className="flex-1 py-2 rounded-full bg-gradient-to-bl from-[#b65b1d] to-[#79351a] text-xs font-bold text-white shadow-lg shadow-[#b04b28]/20">Padrão</button>
                    <button className="flex-1 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-[#8a817a] hover:text-white transition-colors">Longo</button>
                </div>
            </div>

            {/* Monthly Highlight Box */}
            <div className="bg-gradient-to-bl from-[#b65b1d] to-[#79351a] rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-white/80">Parcelas Mensais</span>
                    <Wallet className="w-5 h-5 text-white/80" />
                </div>

                <div>
                    <h5 className="text-4xl font-black text-white mb-1">R$ 4.964,06</h5>
                    <span className="text-sm text-white/70">por 48 parcelas fixas</span>
                </div>

                <div className="pt-4 border-t border-white/20 mt-2">
                    <p className="text-[10px] text-white/80 leading-relaxed">
                        *Simulação sujeita a aprovação de crédito e índices de correção (INCC).
                    </p>
                </div>
            </div>
        </div>
    )
}
