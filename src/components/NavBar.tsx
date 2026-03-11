import { Link, useLocation } from "react-router-dom"

export default function NavBar() {
    const location = useLocation()

    return (
        <header className="absolute top-0 w-full z-50 pointer-events-none">
            <div className="relative w-full max-w-[1440px] mx-auto min-h-[134px]">
                {/* Logo Area */}
                <div className="absolute left-[24px] md:left-[96px] top-[24px] md:top-[40px] w-[150px] pointer-events-auto">
                    <Link to="/" className="flex items-center">
                        <img src="/logo.svg" alt="Alma Lusa" className="w-full h-auto object-contain" />
                    </Link>
                </div>

                {/* Profile Pill */}
                <div className="absolute right-[24px] md:right-[96px] lg:right-[calc(50%-600px)] top-[24px] bg-[rgba(26,22,20,0.6)] backdrop-blur-md flex items-center pl-[24px] pr-[10px] py-[8px] rounded-[153px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] pointer-events-auto z-50">
                    <div className="flex gap-[12px] items-center pl-[16px] relative">
                        <div className="flex flex-col items-end w-[84px]">
                            <span className="font-['SF_Pro',sans-serif] font-bold text-[12px] text-white">João Corretor</span>
                            <div className="flex gap-[4px] items-center">
                                <div className="bg-[#22c55e] rounded-full size-[6px]" />
                                <span className="font-['SF_Pro',sans-serif] font-normal text-[#22c55e] text-[9px]">Online</span>
                            </div>
                        </div>
                        <div className="border border-[rgba(255,255,255,0.1)] rounded-full size-[36px] bg-[#2a2522] flex items-center justify-center overflow-hidden" >
                            {/* Avatar placeholder */}
                            <div className="text-xs text-white/50">JC</div>
                        </div>
                    </div>
                </div>

                {/* Main Navigation Pill (Floating on all pages fixed at bottom) */}
                <div
                    className="fixed bottom-[40px] left-1/2 -translate-x-1/2 hidden md:flex items-center z-[100] pointer-events-auto transition-all duration-500"
                >

                    {/* Navigation Pill */}
                    <div className="bg-[rgba(26,22,20,0.6)] border border-[rgba(255,255,255,0.08)] backdrop-blur-xl flex items-center p-[6px] rounded-[153px] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.3)] gap-[4px]">
                        <Link to="/" className={`flex items-center gap-[6px] px-[16px] py-[10px] ${location.pathname === '/' ? 'rounded-[70px] bg-[#B65B1D] shadow-lg' : 'rounded-[70px] hover:bg-white/5 transition-colors'}`}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><path d="M9 22v-4h6v4"></path><path d="M8 6h.01"></path><path d="M16 6h.01"></path><path d="M12 6h.01"></path><path d="M12 10h.01"></path><path d="M12 14h.01"></path><path d="M16 10h.01"></path><path d="M16 14h.01"></path><path d="M8 10h.01"></path><path d="M8 14h.01"></path></svg>
                            <span className="font-['SF_Pro',sans-serif] font-bold text-[11px] tracking-[0.8px] text-white uppercase">Unidades</span>
                        </Link>
                        <Link to="/dashboard" className={`flex items-center gap-[6px] px-[16px] py-[10px] ${location.pathname === '/dashboard' ? 'rounded-[70px] bg-[#B65B1D] shadow-lg' : 'rounded-[70px] text-white/50 hover:text-white hover:bg-white/5 transition-colors'}`}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-current"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>
                            <span className="font-['SF_Pro',sans-serif] font-bold text-[11px] tracking-[0.8px] text-current uppercase">Dash</span>
                        </Link>
                        <Link to="/simulador" className={`flex items-center gap-[6px] px-[16px] py-[10px] ${location.pathname === '/simulador' ? 'rounded-[70px] bg-[#B65B1D] shadow-lg' : 'rounded-[70px] text-white/50 hover:text-white hover:bg-white/5 transition-colors'}`}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-current"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="14.01"></line><line x1="16" y1="10" x2="16" y2="10.01"></line><line x1="16" y1="18" x2="16" y2="18.01"></line><line x1="12" y1="14" x2="12" y2="14.01"></line><line x1="12" y1="18" x2="12" y2="18.01"></line><line x1="12" y1="10" x2="12" y2="10.01"></line><line x1="8" y1="14" x2="8" y2="14.01"></line><line x1="8" y1="18" x2="8" y2="18.01"></line><line x1="8" y1="10" x2="8" y2="10.01"></line></svg>
                            <span className="font-['SF_Pro',sans-serif] font-bold text-[11px] tracking-[0.8px] text-current uppercase">Simulador</span>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}
