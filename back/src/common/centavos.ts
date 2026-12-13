export type Centavos = number & {readonly __brand: 'Centavos'}

export function centavos(valor: string | number): Centavos {
    const c = Math.round(Number(String(valor).replace(',', '.')) * 100)
    if (!Number.isFinite(c) || c < 0) throw new Error('Valor inválido')
    return c as Centavos
}

export function somar(...valores: Centavos[]): Centavos {
    return valores.reduce((total, valor) => total + valor, 0) as Centavos
}

export function multiplicar(valor: Centavos, quantidade: number): Centavos {
    return Math.round(valor * quantidade) as Centavos
}

export function percentual(valor: Centavos, percentual: number): Centavos {
    return Math.round(valor * percentual / 100) as Centavos
}
