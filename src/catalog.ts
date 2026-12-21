export const formats = ['Todos', 'Cortometraje', 'Película', 'Serie', 'Documental'] as const
export type Format = Exclude<typeof formats[number], 'Todos'>
export type Scope = typeof formats[number]
export const genres = ['Drama','Comedia','Romance','Suspenso','Terror','Ciencia ficción','Fantasía','Otro'] as const
export type Production = {
  id: string; title: string; format: Format; genre: string; origin: string
  description: string; image: string; author: string; creatorId: string; imageCredit: string
  status: 'En desarrollo' | 'Publicado'
  youtubeId?: string
  youtubeMetrics?: { likeCount?: string; viewCount?: string; updatedAt: string }
  publishedAt?: string; recommended?: boolean; weeklyPick?: { from: string; until: string }
}
export const formatLabel = (f: Scope) => ({Todos:'Todos',Cortometraje:'Cortos',Película:'Películas',Serie:'Series',Documental:'Documentales'})[f]
export const videoUrl = (p: Production) => published(p) ? `https://www.youtube.com/watch?v=${p.youtubeId}` : null
export const published = (p: Production) => p.status === 'Publicado' && /^[A-Za-z0-9_-]{11}$/.test(p.youtubeId ?? '')
export const storyHref = (id: string) => `#obra/${encodeURIComponent(id)}`
export function storyIdFromHash(hash: string): string | null {
  if (!hash.startsWith('#obra/')) return null
  try { return decodeURIComponent(hash.slice(6)) } catch { return '' }
}
export const countValue = (value?: string) => value !== undefined && /^\d+$/.test(value) ? BigInt(value) : null
export const formatCount = (value?: string) => {
  const n = countValue(value)
  return n === null ? '—' : new Intl.NumberFormat('es').format(n)
}
export const likes = (p: Production) => countValue(p.youtubeMetrics?.likeCount)
export const canRank = (items: Production[]) => new Set(items.filter(published).map(p=>p.creatorId)).size <= 1
export function compareLikes(a: Production,b: Production) {
  const x = likes(a), y = likes(b)
  if (x === null && y !== null) return 1
  if (x !== null && y === null) return -1
  if (x !== null && y !== null && x !== y) return x > y ? -1 : 1
  return a.title.localeCompare(b.title,'es') || a.id.localeCompare(b.id)
}
export function ranking(items: Production[], scope: Scope) {
  const allowRanking = canRank(items)
  const rows = items.filter(p => published(p) && (scope==='Todos'||p.format===scope))
    .sort(allowRanking ? compareLikes : (a,b)=>a.title.localeCompare(b.title,'es'))
  let rank: number | null = null
  let previous: bigint | null = null
  return {allowRanking, rows:rows.map((production,index)=>{
    const n=likes(production)
    if (!allowRanking || n === null) return {production,position:null}
    if (previous !== n) rank = index+1
    previous=n
    return {production,position:rank}
  })}
}
const normalize = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLocaleLowerCase('es')
export function filterCatalog(items: Production[], scope: Scope, genre: string, query: string, sort: 'editorial'|'recent'|'title') {
  const terms=normalize(query.trim()).split(/\s+/).filter(Boolean)
  const rows=items.filter(p => (scope==='Todos'||p.format===scope) && (genre==='Todos'||p.genre===genre) && terms.every(term=>normalize([p.title,p.author,p.genre,p.format,p.description].join(' ')).includes(term)))
  if(sort==='title') rows.sort((a,b)=>a.title.localeCompare(b.title,'es'))
  if(sort==='recent') rows.sort((a,b)=>(Date.parse(b.publishedAt??'')||0)-(Date.parse(a.publishedAt??'')||0))
  return rows
}
export type Shelf = { id: string; title: string; items: Production[] }
export function discoveryShelves(items: Production[], now: number): Shelf[] {
  const releases=items.filter(p => published(p) && (!p.publishedAt || Date.parse(p.publishedAt)<=now))
  const newest=releases.filter(p=>p.publishedAt && Date.parse(p.publishedAt)>=now-30*86400000).sort((a,b)=>Date.parse(b.publishedAt!)-Date.parse(a.publishedAt!))
  const shelves: Shelf[]=[
    {id:'estrenos',title:'Nuevos estrenos',items:newest.slice(0,10)},
    {id:'semana',title:'Selección de la semana',items:releases.filter(p=>p.weeklyPick&&Date.parse(p.weeklyPick.from)<=now&&now<Date.parse(p.weeklyPick.until)).slice(0,10)},
    {id:'recomendadas',title:'Recomendaciones del equipo',items:releases.filter(p=>p.recommended).slice(0,10)},
  ]
  if(canRank(releases)) for(const f of formats.slice(1)) {
    const rows=releases.filter(p=>p.format===f&&likes(p)!==null).sort(compareLikes)
    if(rows.length>=2) shelves.push({id:`top-${f.toLowerCase()}`,title:`${rows.length>=10?'Top 10':'Más queridos'} · ${formatLabel(f)}`,items:rows.slice(0,10)})
  }
  return shelves.filter(s=>s.items.length>0)
}
