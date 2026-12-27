const formatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', year: 'numeric', month: 'numeric', day: 'numeric' })
export function day2027(now: Date): number | null {
  const parts = formatter.formatToParts(now)
  const value = (type: string) => Number(parts.find(p => p.type === type)?.value)
  if (value('year') !== 2027) return null
  return 1 + (Date.UTC(2027, value('month') - 1, value('day')) - Date.UTC(2027, 0, 1)) / 86400000
}
