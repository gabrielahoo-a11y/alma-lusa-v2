

interface UnitCardProps {
    id: string
    title: string
    price: string
    area: string
    bedrooms: number
    bathrooms: number
    imageUrl: string
    onSelect: (id: string) => void
}

export default function UnitCard({ id, title, price, area, bedrooms, bathrooms, imageUrl, onSelect }: UnitCardProps) {
    return (
        <button
            onClick={() => onSelect(id)}
            className="bg-[rgba(26,22,20,0.01)] backdrop-blur-[24px] flex flex-col gap-[18px] items-center pt-[10px] relative rounded-[20px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-full md:w-[284px] border border-white/5 mx-auto group text-left hover:bg-[rgba(26,22,20,0.4)] transition-colors overflow-hidden"
        >
            <div className="h-[142.918px] relative rounded-[12px] shrink-0 w-[calc(100%-20px)] mx-[10px]">
                <div className="absolute inset-0 overflow-hidden rounded-[12px]">
                    <img alt={title} className="absolute object-cover size-full group-hover:scale-105 transition-transform duration-500" src={imageUrl} />
                </div>
            </div>

            <div className="relative shrink-0 w-full px-[24px]">
                <div className="flex justify-between items-start mb-[5.5px]">
                    <h3 className="font-['Libre_Bodoni',serif] text-[20px] text-white tracking-[0.5px] leading-[28px]">{title}</h3>
                </div>

                {/* Badges */}
                <div className="flex gap-[8px] items-center">
                    <span className="font-['Inter',sans-serif] text-[12px] text-[#8a817a] lowercase pb-[1.5px]">{bedrooms > 1 ? `${bedrooms} Quartos` : 'Studio'}</span>
                    <div className="flex gap-[4px] items-center bg-[#1a1614] rounded-[31px] px-[8px] py-[4px] border border-[#2a2522]">
                        <div className="bg-[#22c55e] rounded-full size-[4px]" />
                        <span className="font-['Inter',sans-serif] text-[10px] text-[#8a817a] uppercase tracking-[0.5px]">Disponível</span>
                    </div>
                </div>

                {/* Details Grid */}
                <div className="flex flex-row justify-between mt-[16px] py-[12px] border-t border-white/10 w-full">
                    <div className="flex flex-col gap-[2px]">
                        <span className="font-['Inter',sans-serif] font-bold text-[14px] text-[#e8e2d9]">{area}</span>
                        <span className="font-['Inter',sans-serif] text-[10.5px] text-[#8a817a] uppercase">Área</span>
                    </div>
                    <div className="flex flex-col gap-[2px]">
                        <span className="font-['Inter',sans-serif] font-bold text-[14px] text-[#e8e2d9]">{bedrooms}</span>
                        <span className="font-['Inter',sans-serif] text-[10.5px] text-[#8a817a] uppercase">Dorm</span>
                    </div>
                    <div className="flex flex-col gap-[2px]">
                        <span className="font-['Inter',sans-serif] font-bold text-[14px] text-[#e8e2d9]">{bathrooms}</span>
                        <span className="font-['Inter',sans-serif] text-[10.5px] text-[#8a817a] uppercase">Banh</span>
                    </div>
                </div>
            </div>

            <div className="w-full flex items-center justify-between pb-[17px] pt-[18px] px-[24px] border-t border-white/10 mt-auto bg-[rgba(26,22,20,0.4)]">
                <div className="flex flex-col gap-[2px]">
                    <span className="font-['SF_Pro',sans-serif] text-[10px] text-[#8a817a] uppercase tracking-[0.5px]">Investimento</span>
                    <span className="font-['Inter',sans-serif] font-semibold text-[14.5px] text-[#ffab03] leading-[22px]">{price}</span>
                </div>
                <div className="bg-[#1a1614] rounded-full p-[8px] border border-white/5 flex items-center justify-center shrink-0 group-hover:bg-[#ffab03] transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </div>
            </div>
        </button>
    )
}
