const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/**
 * Formata um valor monetário vindo da API (string decimal, ex.: "25.90") em BRL.
 * Apenas exibição: nenhum cálculo monetário é feito no front.
 */
export function formatCurrency(value: string | number | null | undefined): string {
    const amount = typeof value === 'number' ? value : Number(String(value ?? '').replace(',', '.'))
    return Number.isFinite(amount) ? brl.format(amount) : '—'
}
