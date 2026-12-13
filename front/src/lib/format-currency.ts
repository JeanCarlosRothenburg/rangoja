const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatCurrency(centavos: number): string {
    return brl.format(centavos / 100)
}
