import { useState } from "react"
import NavBar from "@/components/NavBar"
import { ArrowLeft, Eye, Calendar, Wallet, Share2, FileText, CheckCircle2, GitCommit } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function Simulador() {
    const navigate = useNavigate()

    // Simulator State
    const [meses, setMeses] = useState<number>(48)
    const tabelaPrice = 365000;

    // Fixed mock values based on the specific diagram
    const ato = 30000;
    const trintaDias = 60225;
    const saldoTotal = 238275; // This leaves exactly 10% (36.500) for a "chaves" balloon assuming it's hidden or just 90% financed.

    // Dynamic calculation
    const parcelaMensal = saldoTotal / meses;

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)
    }

    return (
        <div className="bg-[#181818] overflow-hidden relative w-full h-full min-h-screen flex flex-col">
            <NavBar />

            {/* Background Gradients from Figma */}
            <div
                className="absolute bottom-0 right-0 h-[574px] w-[1425px] rounded-xl pointer-events-none"
                style={{ backgroundImage: "linear-gradient(158.063deg, rgba(182, 141, 64, 0) 0%, rgba(182, 141, 64, 0) 50%, rgba(182, 141, 64, 0.05) 100%)" }}
            />
            <div className="absolute top-0 left-0 w-full h-[545px] pointer-events-none overflow-hidden">
                <img
                    src="/hero-bg.jpeg"
                    alt=""
                    className="absolute max-w-none object-cover w-full h-[836px] -top-[110px] opacity-10"
                />
                <div className="absolute bottom-0 w-full h-[371px] bg-gradient-to-b from-transparent to-[#181818]" />
            </div>

            <main className="container mx-auto px-4 py-8 md:py-16 relative z-10 flex flex-col items-center mt-[120px] flex-1">
                {/* Header Section */}
                <div className="w-full max-w-[1248px] flex flex-col items-start gap-4 md:gap-8 mb-8 md:mb-12">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate(-1)}
                            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-white" />
                        </button>
                        <h1 className="text-[30px] font-light text-white tracking-[-0.75px]">Simulação Financeira</h1>
                    </div>
                    <p className="text-sm text-white/40 max-w-2xl font-normal leading-relaxed">
                        Personalize a proposta comercial para o seu cliente com precisão e elegância. Ajuste prazos e valores em tempo real.
                    </p>
                </div>

                {/* Content Section */}
                <div className="w-full max-w-[1248px] flex flex-col lg:flex-row gap-8 items-stretch justify-center h-full min-h-[704px] pb-32">

                    {/* Left Column (Config) */}
                    <div className="flex flex-col gap-6 w-full lg:max-w-[389px]">
                        {/* Unit Selected Card */}
                        <div className="bg-[#1a1614]/80 backdrop-blur-[24px] border border-[rgba(255,255,255,0.05)] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] rounded-[20px] p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="text-[10px] font-bold tracking-widest text-[#8a817a] uppercase block mb-1">
                                        Unidade Selecionada
                                    </span>
                                    <h3 className="text-2xl font-bold text-white">Studio 101</h3>
                                </div>
                                <span className="text-[10px] font-bold tracking-widest text-[#1a1614] bg-white/10 px-2 py-1 rounded uppercase">
                                    Disponível
                                </span>
                            </div>

                            <div className="mb-6">
                                <span className="text-sm text-[#8a817a] block mb-1">Valor de Tabela</span>
                                <span className="text-xl font-bold text-white">{formatCurrency(tabelaPrice)}</span>
                            </div>

                            <button className="w-full flex items-center justify-center gap-2 border border-white/10 rounded-xl py-3 hover:bg-white/5 transition-colors">
                                <Eye className="w-4 h-4 text-[#8a817a]" />
                                <span className="text-[10px] font-bold text-[#8a817a] tracking-wide uppercase">Ver Detalhes da Planta</span>
                            </button>
                        </div>

                        {/* Term Selector Card */}
                        <div className="bg-[#1a1614]/80 backdrop-blur-[24px] border border-[rgba(255,255,255,0.05)] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] rounded-[20px] p-6">
                            <div className="flex items-center gap-2 mb-8">
                                <Calendar className="w-5 h-5 text-white" />
                                <h4 className="text-base font-bold text-white">Prazo para Quitação</h4>
                            </div>

                            <div className="flex justify-between items-end mb-6">
                                <span className="text-sm text-[#8a817a]">Tempo Total</span>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-2xl font-black text-white">{meses}</span>
                                    <span className="text-xs text-[#8a817a] uppercase">meses</span>
                                </div>
                            </div>

                            {/* Custom Slider */}
                            <div className="relative mb-8 h-6 flex items-center">
                                <input
                                    type="range"
                                    min="12"
                                    max="72"
                                    step="12"
                                    value={meses}
                                    onChange={(e) => setMeses(Number(e.target.value))}
                                    className="w-full h-1 bg-white/10 appearance-none rounded-full outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-[#b04b28] cursor-pointer"
                                />
                                <div
                                    className="absolute left-0 h-1 bg-[#b04b28] rounded-l-full pointer-events-none"
                                    style={{ width: `${((meses - 12) / (72 - 12)) * 100}%` }}
                                />
                            </div>

                            <div className="flex gap-2">
                                <button onClick={() => setMeses(24)} className={`flex-1 py-2 rounded-full border text-xs font-bold transition-colors ${meses === 24 ? "bg-gradient-to-bl from-[#b65b1d] to-[#79351a] text-white border-transparent shadow-[0_4px_15px_-3px_rgba(176,75,40,0.5)]" : "bg-white/5 border-white/10 text-[#8a817a] hover:text-white"}`}>Curto</button>
                                <button onClick={() => setMeses(48)} className={`flex-1 py-2 rounded-full border text-xs font-bold transition-colors ${meses === 48 ? "bg-gradient-to-bl from-[#b65b1d] to-[#79351a] text-white border-transparent shadow-[0_4px_15px_-3px_rgba(176,75,40,0.5)]" : "bg-white/5 border-white/10 text-[#8a817a] hover:text-white"}`}>Padrão</button>
                                <button onClick={() => setMeses(72)} className={`flex-1 py-2 rounded-full border text-xs font-bold transition-colors ${meses === 72 ? "bg-gradient-to-bl from-[#b65b1d] to-[#79351a] text-white border-transparent shadow-[0_4px_15px_-3px_rgba(176,75,40,0.5)]" : "bg-white/5 border-white/10 text-[#8a817a] hover:text-white"}`}>Longo</button>
                            </div>
                        </div>

                        {/* Monthly Highlight Box */}
                        <div className="bg-gradient-to-br from-[#b65b1d] to-[#79351a] rounded-2xl p-6 flex flex-col gap-4 shadow-[0_10px_30px_-10px_rgba(176,75,40,0.4)]">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-white/90">Parcelas Mensais</span>
                                <Wallet className="w-5 h-5 text-white/90" />
                            </div>

                            <div>
                                <h5 className="text-4xl font-black text-white mb-1">{formatCurrency(parcelaMensal)}</h5>
                                <span className="text-sm text-white/80">por {meses} parcelas fixas</span>
                            </div>

                            <div className="pt-4 border-t border-white/20 mt-2">
                                <p className="text-[9px] text-white/70 leading-relaxed">
                                    *Simulação sujeita a aprovação de crédito e índices de correção (INCC).
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Proposal Display) */}
                    <div className="bg-[#1a1614]/80 backdrop-blur-[24px] border border-[rgba(255,255,255,0.05)] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] rounded-[24px] p-8 md:p-10 flex-1 relative overflow-hidden flex flex-col">
                        {/* Background Accent Glow */}
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#b04b28]/10 blur-[50px] rounded-full pointer-events-none" />

                        <div className="relative z-10 flex flex-col gap-12 h-full">
                            {/* Header */}
                            <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
                                <div>
                                    <h3 className="text-[11px] font-bold text-[#8a817a] tracking-[1.4px] uppercase mb-1">Proposta Comercial</h3>
                                    <div className="text-4xl md:text-[44px] font-black text-white tracking-[-1.2px]">{formatCurrency(tabelaPrice)}</div>
                                </div>
                                <div className="bg-black/40 border border-white/5 rounded-2xl px-4 py-3 flex flex-col items-center md:items-end gap-1">
                                    <span className="text-[10px] text-[#8a817a]">Status da Proposta</span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-bold text-white">Personalizada</span>
                                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e]" />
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
                                <div className="flex gap-4 md:gap-6 relative">
                                    <div className="flex flex-col items-center mt-1">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#b65b1d] to-[#79351a] flex items-center justify-center text-xs font-bold text-white z-10">01</div>
                                        <div className="w-[1px] bg-white/10 absolute top-9 bottom-[-24px] left-[15.5px]" />
                                    </div>
                                    <div className="flex-1 flex justify-between items-start pb-6 md:pb-8">
                                        <div>
                                            <h5 className="text-sm md:text-base font-bold text-white mb-1">Ato (Sinal)</h5>
                                            <p className="text-xs md:text-sm text-[#8a817a]">Entrada imediata para reserva</p>
                                        </div>
                                        <div className="text-right flex flex-col items-end">
                                            <div className="text-lg md:text-xl font-black text-white mb-1">{formatCurrency(ato)}</div>
                                            <span className="inline-block bg-[#22c55e]/10 text-[#22c55e] text-[9px] font-bold px-2 py-0.5 rounded tracking-wide">RECOMENDADO</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Timeline Item 2 */}
                                <div className="flex gap-4 md:gap-6 relative">
                                    <div className="flex flex-col items-center mt-1">
                                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-[#8a817a] z-10">02</div>
                                        <div className="w-[1px] bg-white/10 absolute top-9 bottom-[-24px] left-[15.5px]" />
                                    </div>
                                    <div className="flex-1 flex justify-between items-start pb-6 md:pb-8">
                                        <div>
                                            <h5 className="text-sm md:text-base font-bold text-white mb-1">30 Dias</h5>
                                            <p className="text-xs md:text-sm text-[#8a817a]">Segunda parcela da entrada</p>
                                        </div>
                                        <div className="text-right flex flex-col items-end">
                                            <div className="text-lg md:text-xl font-black text-white mb-1">{formatCurrency(trintaDias)}</div>
                                            <span className="inline-block bg-white/5 text-[#8a817a] text-[9px] font-bold px-2 py-0.5 rounded tracking-wide">AJUSTÁVEL</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Timeline Item 3 */}
                                <div className="flex gap-4 md:gap-6 relative">
                                    <div className="flex flex-col items-center mt-1">
                                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-[#8a817a] z-10">03</div>
                                    </div>
                                    <div className="flex-1 flex justify-between items-start">
                                        <div>
                                            <h5 className="text-sm md:text-base font-bold text-white mb-1">Saldo Mensal</h5>
                                            <p className="text-xs md:text-sm text-[#8a817a]">{meses} parcelas mensais</p>
                                        </div>
                                        <div className="text-right flex flex-col items-end">
                                            <div className="text-lg md:text-xl font-black text-white mb-1">{formatCurrency(saldoTotal)}</div>
                                            <span className="block text-[#b04b28] text-[11px] font-bold">{formatCurrency(parcelaMensal)} / mês</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row gap-4 mt-auto">
                                <button className="flex-1 bg-white hover:bg-zinc-200 text-black font-bold py-3.5 md:py-4 rounded-xl flex items-center justify-center gap-3 transition-colors shadow-lg shadow-black/10 text-xs md:text-sm tracking-wide">
                                    <FileText className="w-4 h-4 md:w-5 md:h-5" />
                                    GERAR CONTRATO PDF
                                </button>
                                <button className="flex-1 bg-[#12100f] border border-white/5 hover:bg-black text-white/90 font-bold py-3.5 md:py-4 rounded-xl flex items-center justify-center gap-3 transition-colors text-xs md:text-sm tracking-wide">
                                    <Share2 className="w-4 h-4 md:w-5 md:h-5" />
                                    Enviar por WhatsApp
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer from Figma */}
            <footer className="w-full border-t border-white/5 py-8 text-center bg-[#181818]/50 backdrop-blur-sm z-10 mt-auto">
                <p className="text-[#4b5563] text-[10px] uppercase tracking-[1px]">
                    © 2023 Alma Lusa Empreendimentos. Sistema de Inteligência de Mercado.
                </p>
            </footer>
        </div>
    )
}
