import { Share2, FileText, CheckCircle2, GitCommit } from "lucide-react"

export function SimuladorRightColumn() {
    return (
        <div className="bg-[rgba(26,22,20,0.01)] backdrop-blur-[24px] border border-[rgba(255,255,255,0.05)] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] rounded-[24px] p-10 flex-1 relative overflow-hidden">
            {/* Background Accent Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#b04b28]/10 blur-[50px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col gap-12 h-full">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-sm font-bold text-[#8a817a] tracking-[1.4px] uppercase mb-2">Proposta Comercial</h3>
                        <div className="text-5xl font-bold text-white tracking-[-1.2px]">R$ 365.000,00</div>
                    </div>
                    <div className="backdrop-blur-sm bg-black/20 border border-white/5 rounded-2xl p-4 flex flex-col items-end gap-1">
                        <span className="text-xs text-[#8a817a]">Status da Proposta</span>
                        <div className="flex items-center gap-2">
                            <span className="text-base font-bold text-white">Personalizada</span>
                            <CheckCircle2 className="w-4 h-4 text-[#22c55e]" />
                        </div>
                    </div>
                </div>

                {/* Payment Flow */}
                <div className="flex flex-col gap-6 flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <GitCommit className="w-5 h-5 text-[#b04b28]" />
                        <h4 className="text-base font-bold text-white">Fluxo de Pagamento</h4>
                    </div>

                    {/* Timeline Item 1 */}
                    <div className="flex gap-6 relative">
                        <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-bl from-[#b65b1d] to-[#79351a] flex items-center justify-center text-xs font-bold text-white z-10">01</div>
                            <div className="w-0.5 bg-[#b04b28]/20 absolute top-8 bottom-[-24px] left-[15px]" />
                        </div>
                        <div className="flex-1 flex justify-between items-start pb-8">
                            <div>
                                <h5 className="text-base font-bold text-white mb-1">Ato (Sinal)</h5>
                                <p className="text-sm text-[#8a817a]">Entrada imediata para reserva</p>
                            </div>
                            <div className="text-right">
                                <div className="text-xl font-black text-white mb-1">R$ 30.000,00</div>
                                <span className="inline-block bg-[#22c55e]/10 text-[#22c55e] text-[10px] font-bold px-2 py-0.5 rounded">RECOMENDADO</span>
                            </div>
                        </div>
                    </div>

                    {/* Timeline Item 2 */}
                    <div className="flex gap-6 relative">
                        <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs font-bold text-white z-10">02</div>
                            <div className="w-0.5 bg-[#b04b28]/20 absolute top-8 bottom-[-24px] left-[15px]" />
                        </div>
                        <div className="flex-1 flex justify-between items-start pb-8">
                            <div>
                                <h5 className="text-base font-bold text-white mb-1">30 Dias</h5>
                                <p className="text-sm text-[#8a817a]">Segunda parcela da entrada</p>
                            </div>
                            <div className="text-right">
                                <div className="text-xl font-black text-white mb-1">R$ 60.225,00</div>
                                <span className="inline-block bg-white/5 text-[#8a817a] text-[10px] font-bold px-2 py-0.5 rounded">AJUSTÁVEL</span>
                            </div>
                        </div>
                    </div>

                    {/* Timeline Item 3 */}
                    <div className="flex gap-6 relative">
                        <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs font-bold text-white z-10">03</div>
                        </div>
                        <div className="flex-1 flex justify-between items-start">
                            <div>
                                <h5 className="text-base font-bold text-white mb-1">Saldo Mensal</h5>
                                <p className="text-sm text-[#8a817a]">48 parcelas mensais</p>
                            </div>
                            <div className="text-right">
                                <div className="text-xl font-black text-white mb-1">R$ 238.275,00</div>
                                <span className="block text-[#b04b28] text-xs font-bold">R$ 4.964,06 / mês</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="pt-8 border-t border-white/10 flex gap-4 mt-auto">
                    <button className="flex-1 bg-white hover:bg-zinc-200 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-colors shadow-lg shadow-black/10">
                        <FileText className="w-5 h-5" />
                        GERAR CONTRATO PDF
                    </button>
                    <button className="flex-1 bg-black/40 border border-white/10 hover:bg-black/60 text-white/90 font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-colors">
                        <Share2 className="w-5 h-5" />
                        Enviar por WhatsApp
                    </button>
                </div>
            </div>
        </div>
    )
}
