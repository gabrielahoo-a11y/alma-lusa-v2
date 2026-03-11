export interface SimulationParams {
    tabelaPrice: number
    meses: number
    sinalPercent: number
    baloesPercent: number // Optional yearly balloons
}

export interface SimulationResult {
    tabelaPrice: number
    sinalValue: number
    mensalValue: number
    baloesValue: number
    totalGeral: number
    meses: number
}

/**
 * Calculates the payment flow based on the table price and proposed terms.
 * Simplified for demonstration purposes based on the Figma design.
 */
export function calculateSimulation(params: SimulationParams): SimulationResult {
    const { tabelaPrice, meses, sinalPercent } = params

    // Ato (Sinal)
    const sinalValue = tabelaPrice * (sinalPercent / 100)

    // For the sake of the design mockup, we assume a simple distribution
    // 30 Dias (assume it's part of the down payment or a fixed second installment)
    // In the mockup: Tabela = 365.000, Sinal = 30.000, 30 Dias = 60.225. Saldo = 238.275
    // Total paid upfront = 90.225 (~24.7%)
    // Let's create a functional approximation

    const saldoDevedor = tabelaPrice - sinalValue

    // Here we would apply INCC or interest, but for the basic simulator
    // we divide the remaining balance by the number of months.
    // The mockup shows R$ 238.275 / 48 = R$ 4.964,06

    const mensalValue = saldoDevedor / meses

    return {
        tabelaPrice,
        sinalValue,
        mensalValue,
        baloesValue: 0,
        totalGeral: tabelaPrice, // Not adding interest in this basic version
        meses
    }
}

export const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value)
}
