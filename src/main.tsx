import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

type Format = 'Cortometraje' | 'Película' | 'Serie' | 'Documental'
type Production = {
  id: string; title: string; format: Format; genre: string; origin: string
  description: string; image: string; author: string; status: 'En desarrollo' | 'Publicado'
  youtubeId?: string
  youtubeMetrics?: { likeCount?: string; viewCount?: string; updatedAt: string }
  publishedAt?: string
  recommended?: boolean
  weeklyPick?: { from: string; until: string }
}
const img = (name: string) => import.meta.env.BASE_URL + 'images/' + name
const productions: Production[] = [
  { id: 'dar-sin-esperar', title: 'Dar, sin esperar', format: 'Cortometraje', genre: 'Drama',
    origin: 'Inspirado en hechos reales', description: 'Un veterinario encuentra, en las historias de sus pacientes, recuerdos de quienes le enseñaron a comprender la vida.',
    image: img('dar-sin-esperar.jpg'), author: 'Franco Esquisino', status: 'En desarrollo' },
  { id: 'relacion', title: 'La relación más tóxica de mi vida', format: 'Cortometraje', genre: 'Drama',
    origin: 'Ficción', description: 'Una historia sobre el amor y las contradicciones que pueden esconderse en nuestras formas de querer.',
    image: img('relacion.jpg'), author: 'Franco Esquisino', status: 'En desarrollo' },
]
const formats = ['Todos', 'Cortometraje', 'Película', 'Serie', 'Documental'] as const
const genres = ['Drama','Comedia','Romance','Suspenso','Terror','Ciencia ficción','Fantasía','Otro']
type Draft = { title: string; format: Format; genre: string; idea: string }
const blank: Draft = {title:'',format:'Cortometraje',genre:'Drama',idea:''}
function readDraft(): Draft {
  try {
    const d = JSON.parse(localStorage.getItem('ysm-draft-v1') || 'null')
    if (d && typeof d.title === 'string' && typeof d.idea === 'string' && formats.slice(1).includes(d.format) && genres.includes(d.genre)) return d
  } catch { /* local storage may be unavailable */ }
  return blank
}
const formatCount = (value?: string) =>
  value !== undefined && /^\d+$/.test(value) ? new Intl.NumberFormat('es').format(BigInt(value)) : '—'
const formatLabel = (f: (typeof formats)[number]) =>
  f === 'Cortometraje' ? 'Cortos' : f === 'Película' ? 'Películas' : f === 'Serie' ? 'Series' : f === 'Documental' ? 'Documentales' : f
const published = (p: Production) => p.status === 'Publicado' && Boolean(p.youtubeId)
const likes = (p: Production) => {
  const value = p.youtubeMetrics?.likeCount
  return value !== undefined && /^\d+$/.test(value) ? BigInt(value) : null
}
const compareLikes = (a: Production,b: Production) => {
  const x = likes(a), y = likes(b)
  if (x === null && y !== null) return 1
  if (x !== null && y === null) return -1
  if (x !== null && y !== null && x !== y) return x > y ? -1 : 1
  return a.title.localeCompare(b.title,'es')
}
function ProductionCard({ production: p, onSelect }: { production: Production; onSelect: (p: Production) => void }) {
  return <button className="card" onClick={()=>onSelect(p)}><div className="card-img"><img src={p.image} alt="" loading="lazy"/><span className="tag">{p.status}</span><span className="arrow" aria-hidden="true">↗</span></div><div className="card-info"><p>{p.format} · {p.genre}</p><h3>{p.title}</h3><span>{p.author}</span></div></button>
}
function Discovery({items,onSelect}: {items: Production[]; onSelect: (p: Production) => void}) {
  const releases = items.filter(published)
  const now = Date.now()
  const newest = releases.filter(p => p.publishedAt && Date.parse(p.publishedAt) <= now && Date.parse(p.publishedAt) >= now-30*86400000).sort((a,b)=>Date.parse(b.publishedAt!)-Date.parse(a.publishedAt!))
  const sections: { title: string; items: Production[]; id: string }[] = [
    {title:'Nuevos estrenos',id:'estrenos',items:newest.slice(0,10)},
    {title:'Selección de la semana',id:'semana',items:releases.filter(p=>p.weeklyPick && Date.parse(p.weeklyPick.from)<=now && now<Date.parse(p.weeklyPick.until)).slice(0,10)},
    {title:'Recomendaciones del equipo',id:'recomendadas',items:releases.filter(p=>p.recommended).slice(0,10)},
  ]
  // The pilot has only one creator. Do not rank multiple creators without validation.
  if(new Set(releases.map(p=>p.author)).size<=1) {
    for (const f of formats.slice(1)) {
      const ranked = releases.filter(p=>p.format===f && likes(p)!==null).sort(compareLikes)
      if(ranked.length>=2) sections.push({title:`${ranked.length>=10?'Top 10': 'Más queridos'} · ${formatLabel(f)}`,id:`top-${f.toLowerCase()}`,items:ranked.slice(0,10)})
    }
  }
  const visible = sections.filter(s=>s.items.length)
  if(!visible.length) return null
  return <div className="section discovery">{visible.map(s=><section key={s.id} aria-labelledby={s.id} className="discovery-row"><h2 id={s.id}>{s.title}<span>.</span></h2><div className="discovery-cards">{s.items.map(p=><ProductionCard key={p.id} production={p} onSelect={onSelect}/>)}</div></section>)}</div>
}
function AudienceTable({ items }: { items: Production[] }) {
  const [scope,setScope] = useState<(typeof formats)[number]>('Todos')
  const available = items.filter(published)
  const allowRanking = new Set(available.map(p=>p.author)).size<=1
  const rows = available.filter(p=>scope==='Todos'||p.format===scope)
    .sort(allowRanking?compareLikes:(a,b)=>a.title.localeCompare(b.title,'es'))
  return <section id="clasificacion" className="section audience" aria-labelledby="audience-title">
    <div className="section-heading"><div><h2 id="audience-title">Las más queridas<span>.</span></h2></div><p>{allowRanking?'Ordenadas por Me gusta en YouTube.':'Contadores individuales de YouTube.'}<br/>Solo producciones estrenadas.</p></div>
    <div className="tabs ranking-tabs" aria-label="Clasificación por formato">{formats.map(f=><button type="button" key={f} className={scope===f?'active':''} aria-pressed={scope===f} onClick={()=>setScope(f)}>{f==='Todos'?'General':formatLabel(f)}</button>)}</div>
    <div className="audience-scroll" tabIndex={0} role="region" aria-label="Tabla de producciones">
      <table className="audience-table">
        <caption className="sr-only">Producciones por Me gusta de YouTube</caption>
        <thead><tr><th scope="col">Pos.</th><th scope="col">Producción</th><th scope="col">Formato / género</th><th scope="col" aria-sort={allowRanking?'descending':undefined}>Me gusta</th><th scope="col">Reproducciones</th><th scope="col">Plataforma</th></tr></thead>
        <tbody>
          {rows.map(p => <tr key={p.id}>
            <td>{!allowRanking || likes(p) === null ? '—' : rows.findIndex(q => likes(q) === likes(p)) + 1}</td>
            <th scope="row"><a href={'https://www.youtube.com/watch?v='+encodeURIComponent(p.youtubeId!)} target="_blank" rel="noreferrer">{p.title} ↗</a><span>{p.author}</span></th>
            <td>{p.format} · {p.genre}</td><td>{formatCount(p.youtubeMetrics?.likeCount)}</td><td>{formatCount(p.youtubeMetrics?.viewCount)}</td><td>YouTube{p.youtubeMetrics?.updatedAt && <span className="metric-date">Consulta: {p.youtubeMetrics.updatedAt}</span>}</td>
          </tr>)}
          {!rows.length && <tr><td className="audience-empty" colSpan={6}>{scope==='Todos'?'Todavía no hay estrenos publicados.':'Todavía no hay estrenos de este formato.'} Las métricas aparecerán cuando esté disponible la integración con YouTube.</td></tr>}
        </tbody>
      </table>
    </div>
    <p className="small">Fuente prevista: YouTube. No se muestran comentarios ni votos negativos.</p>
  </section>
}
function App() {
  const [format,setFormat] = useState<(typeof formats)[number]>('Todos')
  const [genre,setGenre] = useState('Todos')
  const [query,setQuery] = useState('')
  const [selected,setSelected] = useState<Production|null>(null)
  const [draft,setDraft] = useState<Draft>(readDraft)
  const [message,setMessage] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if(selected && dialog.current && !dialog.current.open) dialog.current.showModal()
  },[selected])
  const filtered = productions.filter(p => (format==='Todos'||p.format===format) && (genre==='Todos'||p.genre===genre) &&
    (p.title+' '+p.author).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
  function saveDraft(e: React.FormEvent) {
    e.preventDefault()
    if (!draft.title.trim() || !draft.idea.trim()) { setMessage('Escribí un título y una idea.'); return }
    try { localStorage.setItem('ysm-draft-v1',JSON.stringify(draft)); setMessage('Borrador guardado en este navegador. No se envió ni se publicó.') }
    catch { setMessage('No se pudo guardar en este navegador.') }
  }
  return <>
    <a className="skip" href="#main">Saltar al contenido</a>
    <header className="header"><div className="nav-inner">
      <a className="brand" href="#inicio" aria-label="Your Story, Mine, inicio">your story<span>,</span> mine<span>.</span></a>
      <nav aria-label="Principal"><a href="#historias">Historias</a><a href="#clasificacion">Clasificación</a><a href="#comunidad">Comunidad</a></nav>
      <a className="button outline nav-cta" href="#crear">Contá tu historia <span aria-hidden="true">↗</span></a>
    </div></header>
    <main id="main">
      <section id="inicio" className="hero" aria-labelledby="hero-title">
        <img className="hero-image" src={productions[0].image} alt="" fetchPriority="high"/>
        <div className="hero-shade"/>
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="kicker"><span className="dot"/> Cine independiente · En desarrollo</p>
            <h1 id="hero-title">Dar,<br/><em>sin esperar.</em></h1>
            <p className="hero-meta">Cortometraje <span>·</span> Drama <span>·</span> Franco Esquisino</p>
            <p className="hero-description">{productions[0].description}</p>
            <button className="button primary" onClick={()=>setSelected(productions[0])}>Conocé la historia <span aria-hidden="true">↗</span></button>
            <a className="text-link" href="#historias">Explorar producciones ↓</a>
          </div>
          <div className="hero-credit">Imagen conceptual · Markus Laanisto / Unsplash</div>
        </div>
      </section>
      <Discovery items={productions} onSelect={setSelected} />
      <section id="historias" className="section catalog">
        <div className="section-heading"><div><p className="kicker">Historias originales</p><h2>{productions.some(published)?'Catálogo':'En desarrollo'}<span>.</span></h2></div><p>Producciones de la comunidad.</p></div>
        <div className="filters">
          <div className="tabs" aria-label="Filtrar por formato">{formats.map(f=><button key={f} type="button" className={format===f?'active':''} aria-pressed={format===f} onClick={()=>setFormat(f)}>{f==='Todos'?'Todos':f==='Cortometraje'?'Cortos':f==='Película'?'Películas':f==='Documental'?'Documentales':f}</button>)}</div>
          <div className="search"><label className="sr-only" htmlFor="genre">Género</label><select id="genre" value={genre} onChange={e=>setGenre(e.target.value)}><option value="Todos">Todos los géneros</option>{genres.map(g=><option key={g}>{g}</option>)}</select><label className="sr-only" htmlFor="search">Buscar historias</label><input id="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar historias…" type="search"/></div>
        </div>
        <div className="cards" aria-live="polite">
          {filtered.map(p=><ProductionCard key={p.id} production={p} onSelect={setSelected}/>)}
          {!filtered.length && <div className="empty"><p>No hay historias con estos filtros todavía.</p><button className="text-link" onClick={()=>{setFormat('Todos');setGenre('Todos');setQuery('')}}>Ver todas las historias</button></div>}
        </div>
      </section>
      <AudienceTable items={productions} />
      <section id="comunidad" className="community">
        <div className="section community-inner"><div><p className="kicker">Tu historia, la mía</p><h2>El cine empieza<br/>con <em>una historia.</em></h2><p>No hace falta tener un estudio de cine para imaginar una película. Queremos que cada persona pueda contar la suya y conservar la autoría de lo que crea.</p></div>
          <div className="steps"><div><h3>Imaginá.</h3><p>Una idea, un recuerdo o un universo que todavía no existe.</p></div><div><h3>Creá.</h3><p>Producción audiovisual con EGOPRODUCER.</p></div><div><h3>Compartí.</h3><p>Tu canal de YouTube, tu obra y tus ingresos. La comunidad descubre historias seleccionadas por el equipo.</p></div></div></div>
      </section>
      <section id="crear" className="section create"><div><p className="kicker">Espacio creativo</p><h2>¿Qué historia<br/>querés contar?</h2><p>La primera versión permite preparar un borrador local. Las cuentas, la producción y la publicación estarán disponibles en próximas etapas.</p><p className="small">No incluyas datos privados: este borrador se guarda únicamente en tu navegador.</p></div>
        <form className="draft" onSubmit={saveDraft}>
          <label>Título<input value={draft.title} maxLength={100} onChange={e=>setDraft({...draft,title:e.target.value})} required placeholder="El título de tu historia"/></label>
          <div className="form-row"><label>Formato<select value={draft.format} onChange={e=>setDraft({...draft,format:e.target.value as Format})}>{formats.slice(1).map(f=><option key={f}>{f}</option>)}</select></label><label>Género<select value={draft.genre} onChange={e=>setDraft({...draft,genre:e.target.value})}>{genres.map(g=><option key={g}>{g}</option>)}</select></label></div>
          <label>Tu idea<textarea rows={4} value={draft.idea} onChange={e=>setDraft({...draft,idea:e.target.value})} required maxLength={3000} placeholder="¿Qué te gustaría llevar a la pantalla?"/></label>
          <div className="form-actions"><button className="button primary" type="submit">Guardar borrador</button><button type="button" className="text-link" onClick={()=>{setDraft(blank);try{localStorage.removeItem('ysm-draft-v1');setMessage('Borrador eliminado.')}catch{setMessage('No se pudo eliminar el borrador guardado.')}}}>Limpiar</button></div>
          <p role="status" className="small">{message}</p>
        </form></section>
    </main>
    <footer><div className="footer-inner"><div><a className="brand" href="#inicio">your story<span>,</span> mine<span>.</span></a><p>Tu historia, la mía.</p></div><div>Producción audiovisual con EGOPRODUCER.<br/><a href="https://egotech.es" target="_blank" rel="noreferrer">Un proyecto de EGOTECH ↗</a></div><a href="#inicio">Volver arriba ↑</a></div></footer>
    <dialog ref={dialog} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      {selected && <div className="detail"><button className="close" onClick={()=>dialog.current?.close()} aria-label="Cerrar detalles">×</button><img src={selected.image} alt="" /><div className="detail-text"><p className="kicker">{selected.status} · {selected.format}</p><h2>{selected.title}</h2><p className="hero-meta">{selected.genre} · {selected.origin}</p><p>{selected.description}</p><p>Historia de {selected.author}.</p>{selected.youtubeId && selected.status==='Publicado' ? <a className="button primary" href={'https://www.youtube.com/watch?v='+encodeURIComponent(selected.youtubeId)} target="_blank" rel="noreferrer">Ver en YouTube ↗</a> : <p className="small">Todavía no hay una versión publicada. La imagen es conceptual, no un fotograma de la obra.</p>}</div></div>}
    </dialog>
  </>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
