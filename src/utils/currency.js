const MAX_PRICE_CENTS = 999999999999n

export function parseBrlPrice(value) {
  if (typeof value !== 'string') return null
  let input = value.trim().replace(/^R\$\s*/i, '').replace(/\s/g, '')
  if (!input || input.startsWith('-') || input.startsWith('+')) return null

  if (input.includes(',') && input.includes('.')) {
    const decimalSeparator = input.lastIndexOf(',') > input.lastIndexOf('.') ? ',' : '.'
    const groupingSeparator = decimalSeparator === ',' ? '.' : ','
    const pieces = input.split(decimalSeparator)
    if (pieces.length !== 2 || !/^\d{1,2}$/.test(pieces[1])) return null
    const grouped = pieces[0]
    const groupingPattern = new RegExp(`^\\d{1,3}(?:\\${groupingSeparator}\\d{3})+$`)
    if (!groupingPattern.test(grouped)) return null
    input = grouped.split(groupingSeparator).join('') + '.' + pieces[1]
  } else if (input.includes(',') || input.includes('.')) {
    const separator = input.includes(',') ? ',' : '.'
    const pieces = input.split(separator)
    if (pieces.length !== 2) return null
    if (separator === '.' && pieces[1].length === 3 && pieces[0].length <= 3) {
      input = pieces.join('')
    } else {
      if (!/^\d{1,2}$/.test(pieces[1])) return null
      input = `${pieces[0]}.${pieces[1]}`
    }
  }

  if (!/^\d{1,10}(?:\.\d{1,2})?$/.test(input)) return null
  const [whole, fraction = ''] = input.split('.')
  const cents = BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'))
  if (cents > MAX_PRICE_CENTS) return null
  return cents
}

export function normalizeBrlPrice(value) {
  const cents = typeof value === 'bigint' ? value : parseBrlPrice(String(value ?? ''))
  if (cents === null || cents < 0n || cents > MAX_PRICE_CENTS) return null
  return `${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`
}

export function formatBrlPrice(value) {
  const cents = parseBrlPrice(String(value ?? ''))
  if (cents === null) return ''
  const reais = Number(cents) / 100
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(reais).replace(/[\u00a0\u202f]/g, ' ')
}
