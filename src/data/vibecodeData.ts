import { z } from "zod";

export const UnitStatusSchema = z.enum(["available", "reserved", "sold"]);
export type UnitStatus = z.infer<typeof UnitStatusSchema>;

export interface IVibecodeUnit {
    id: string;
    name: string;
    type: string;
    floor: string;
    area: number;
    price: number;
    status: UnitStatus;
    orientation: string;
    parking: string;
}

// Deterministic mock generation based on the extracted vibecode logic
export function generateVibecodeUnits(): IVibecodeUnit[] {
    const units: IVibecodeUnit[] = [];

    // 1. Boutique 01 (Commercial)
    units.push({
        id: "L01",
        name: "Boutique 01",
        type: "Comércio",
        floor: "Térreo",
        area: 112.5,
        price: 1250000.0,
        status: "available",
        orientation: "Frente Rua",
        parking: "Rotativo",
    });

    // 2. 35 Studios (Floors 1-5, 7 per floor)
    for (let floor = 1; floor <= 5; floor++) {
        for (let unit = 1; unit <= 7; unit++) {
            const id = `${floor}0${unit}`;
            const area = 32 + (unit * 1.5) % 6; // Mock distribution
            const isSold = (floor + unit) % 5 === 0;
            const isReserved = (floor + unit) % 7 === 0;

            units.push({
                id,
                name: `Studio ${id}`,
                type: "Studio",
                floor: `${floor}º Pavimento`,
                area: Number(area.toFixed(2)),
                price: 365000.0 + (floor * 5000) + (area * 1000), // Mock pricing
                status: isSold ? "sold" : isReserved ? "reserved" : "available",
                orientation: unit % 2 === 0 ? "Norte" : "Sul",
                parking: "Sem vaga",
            });
        }
    }

    // 3. 22 Duplex Lofts (Floors 6-7, 11 per floor)
    for (let floor = 6; floor <= 7; floor++) {
        for (let unit = 1; unit <= 11; unit++) {
            const unitNum = unit < 10 ? `0${unit}` : `${unit}`;
            const id = `${floor}${unitNum}`;
            const area = 58 + (unit * 2.5) % 10;
            const isSold = (floor * unit) % 8 === 0;
            const isReserved = (floor * unit) % 11 === 0;

            units.push({
                id,
                name: `Loft Duplex ${id}`,
                type: "Loft Duplex",
                floor: `${floor}º Pavimento`,
                area: Number(area.toFixed(2)),
                price: 828000.0 + (floor * 15000) + (area * 2000),
                status: isSold ? "sold" : isReserved ? "reserved" : "available",
                orientation: unit % 3 === 0 ? "Leste" : "Sul",
                parking: "1 vaga",
            });
        }
    }

    // 4. 1 Penthouse (Rooftop)
    units.push({
        id: "COB1",
        name: "Penthouse 801",
        type: "Cobertura",
        floor: "Rooftop",
        area: 145.0,
        price: 1850000.0,
        status: "available",
        orientation: "360º",
        parking: "2 vagas",
    });

    return units;
}
