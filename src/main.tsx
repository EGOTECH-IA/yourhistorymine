import { YearCounter } from './YearCounter'
import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { discoveryShelves, filterCatalog, formatCount, formatLabel, formats, genres, published, ranking, storyHref, storyIdFromHash, videoUrl } from './catalog'
import type { Format, Production, Scope } from './catalog'
import { productions } from './productions'
import './styles.css'

type Draft = { title: string; format: Format; genre: string; idea: string }
const blank: Draft = {title:'',format:'Cortometraje',genre:'Drama',idea:''}
function readDraft(): Draft {
  try {
    const d = JSON.parse(localStorage.getItem('ysm-draft-v1') || 'null')
    if (d && typeof d.title === 'string' && typeof d.idea === 'string' && formats.slice(1).includes(d.format) && genres.includes(d.genre)) return d
  } catch { /* local storage may be unavailable */ }
  return blank
}
function FormatTabs({value,onChange,label,all='Todos'}:{value:Scope;onChange:(value:Scope)=>void;label:string;all?:string}) {
  return <div className="tabs" role="group" aria-label={label}>{formats.map(f=><button key={f} type="button" className={value===f?'active':''} aria-pressed={value===f} onClick={()=>onChange(f)}>{f==='Todos'?all:formatLabel(f)}</button>)}</div>
}
function Header() {
  return <header className="header"><div className="nav-inner">
    <a className="brand" href="#inicio" aria-label="Your Story, Mine, inicio">your story<span>,</span> mine<span>.</span></a>
    <nav aria-label="Principal"><a href="#historias">Explorar</a><a href="#clasificacion">Clasificación</a><a href="#comunidad">Comunidad</a></nav>
    <a className="button outline nav-cta" href="#crear">Contá tu historia <span aria-hidden="true">↗</span></a>
  </div></header>
}
function Footer() {
  return <footer><div className="footer-inner"><div><a className="brand" href="#inicio">your story<span>,</span> mine<span>.</span></a><p>Tu historia, la mía.</p></div><div>Producción audiovisual con EGOPRODUCER.<br/><a href="https://egotech.es" target="_blank" rel="noreferrer">Un proyecto de EGOTECH ↗</a></div><a href="https://www.youtube.com/@yourstorymine_ok" target="_blank" rel="noreferrer">Nuestro canal de YouTube ↗</a><YearCounter/></div></footer>
}
function ProductionCard({production:p}:{production:Production}) {
  return <a className="card" href={storyHref(p.id)}><div className="card-img"><img src={p.image} alt="" loading="lazy"/><span className="tag">{p.status}</span><span className="arrow" aria-hidden="true">↗</span></div><div className="card-info"><p>{p.format} · {p.genre}</p><h3>{p.title}</h3><span>{p.author}</span><p className="card-description">{p.description}</p></div></a>
}
function Hero({production:p}:{production:Production}) {
  return <section id="inicio" className="hero" aria-labelledby="hero-title">
    <img className="hero-image" src={p.image} alt="" fetchPriority="high"/><div className="hero-shade"/>
    <div className="hero-inner"><div className="hero-copy">
      <p className="kicker"><span className="dot"/> {p.status==='Publicado'?'Producción destacada':'Próxima producción'}</p>
      <h1 id="hero-title">{p.id==='dar-sin-esperar'?<>Dar,<br/><em>sin esperar.</em></>:p.title}</h1>
      <p className="hero-meta">{p.format} <span>·</span> {p.genre} <span>·</span> {p.author}</p>
      <p className="hero-description">{p.description}</p>
      <div className="hero-actions"><a className="button primary" href={storyHref(p.id)}>{published(p)?'Ver ficha':'Conocé la historia'} <span aria-hidden="true">↗</span></a><a className="text-link" href="#historias">Explorar producciones ↓</a></div>
    </div><div className="hero-credit">Imagen conceptual · {p.imageCredit}</div></div>
  </section>
}
function Discovery({items}:{items:Production[]}) {
  const shelves=discoveryShelves(items,Date.now())
  if(!shelves.length) return null
  return <div className="section discovery">{shelves.map(s=><section key={s.id} aria-labelledby={s.id} className="discovery-row"><h2 id={s.id}>{s.title}<span>.</span></h2><div className="discovery-cards" tabIndex={0} role="region" aria-label={s.title}>{s.items.map(p=><ProductionCard key={p.id} production={p}/>)}</div></section>)}</div>
}
function Catalog({items}:{items:Production[]}) {
  const [scope,setScope]=useState<Scope>('Todos')
  const [genre,setGenre]=useState('Todos')
  const [query,setQuery]=useState('')
  const [sort,setSort]=useState<'editorial'|'recent'|'title'>('editorial')
  const rows=filterCatalog(items,scope,genre,query,sort)
  const clear=()=>{setScope('Todos');setGenre('Todos');setQuery('');setSort('editorial')}
  return <section id="historias" className="section catalog" aria-labelledby="catalog-title">
    <div className="section-heading"><div><h2 id="catalog-title">Explorá las historias<span>.</span></h2></div><p>{items.some(published)?'Encontrá tu próxima historia.':'Nuestras primeras producciones, en desarrollo.'}</p></div>
    <div className="catalog-toolbar"><FormatTabs value={scope} onChange={setScope} label="Formato del catálogo" />
      <div className="search"><label className="sr-only" htmlFor="search">Buscar historias</label><input id="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar historias…" type="search"/><label className="sr-only" htmlFor="genre">Género</label><select id="genre" value={genre} onChange={e=>setGenre(e.target.value)}><option value="Todos">Todos los géneros</option>{genres.map(g=><option key={g}>{g}</option>)}</select><label className="sr-only" htmlFor="sort">Orden</label><select id="sort" value={sort} onChange={e=>setSort(e.target.value as typeof sort)}><option value="editorial">Orden editorial</option><option value="recent">Más recientes</option><option value="title">Título A–Z</option></select></div>
    </div>
    <p className="results" role="status">{rows.length} {rows.length===1?'producción':'producciones'} {(scope!=='Todos'||genre!=='Todos'||query.trim())&&<button className="text-link" onClick={clear}>Limpiar filtros</button>}</p>
    <div className="cards" data-count={Math.min(rows.length,3)}>{rows.map(p=><ProductionCard key={p.id} production={p}/>)}{!rows.length&&<div className="empty"><p>No encontramos historias con estos filtros.</p><button className="button outline" onClick={clear}>Ver todas las historias</button></div>}</div>
  </section>
}
function AudienceTable({items}:{items:Production[]}) {
  const [scope,setScope]=useState<Scope>('Todos')
  const {rows,allowRanking}=ranking(items,scope)
  return <section id="clasificacion" className="section audience" aria-labelledby="audience-title">
    <div className="section-heading"><div><h2 id="audience-title">Las más queridas<span>.</span></h2></div><p>{allowRanking?'Ordenadas por Me gusta en YouTube.':'Contadores individuales de YouTube.'}<br/>Solo producciones estrenadas.</p></div>
    <div className="ranking-tabs"><FormatTabs value={scope} onChange={setScope} label="Clasificación por formato" all="General"/></div>
    {rows.length ? <div className="audience-scroll" tabIndex={0} role="region" aria-label="Tabla de producciones"><table className="audience-table"><caption className="sr-only">Producciones por Me gusta de YouTube</caption><thead><tr><th scope="col">Pos.</th><th scope="col">Producción</th><th scope="col">Formato / género</th><th scope="col" aria-sort={allowRanking?'descending':undefined}>Me gusta</th><th scope="col">Reproducciones</th><th scope="col">Plataforma</th></tr></thead><tbody>
      {rows.map(({production:p,position})=><tr key={p.id}><td>{position??'—'}</td><th scope="row"><a href={storyHref(p.id)}>{p.title} ↗</a><span>{p.author}</span></th><td>{p.format} · {p.genre}</td><td>{formatCount(p.youtubeMetrics?.likeCount)}</td><td>{formatCount(p.youtubeMetrics?.viewCount)}</td><td>YouTube{p.youtubeMetrics?.updatedAt&&<span className="metric-date">Consulta: {p.youtubeMetrics.updatedAt}</span>}</td></tr>)}
    </tbody></table></div>:<div className="ranking-empty"><p>{scope==='Todos'?'Todavía no hay estrenos publicados.':'Todavía no hay estrenos de este formato.'}</p><a className="text-link" href="#historias">Explorar producciones en desarrollo ↗</a></div>}
    <p className="small">{rows.length?'Fuente: YouTube.':'Fuente prevista: YouTube. La sincronización de métricas aún no está habilitada.'}</p>
  </section>
}
function StoryDetail({production:p}:{production:Production}) {
  const [copyState,setCopyState]=useState<'idle'|'copied'|'manual'>('idle')
  const link=videoUrl(p)
  const storyUrl=new URL(storyHref(p.id),window.location.href).href
  async function copyLink(){try{await navigator.clipboard.writeText(storyUrl);setCopyState('copied')}catch{setCopyState('manual')}}
  return <article className="story-page" aria-labelledby="story-title"><div className="story-hero"><img src={p.image} alt="" fetchPriority="high"/><div className="story-gradient"/><div className="section story-content"><a className="text-link story-back" href="#historias">← Volver al catálogo</a><div className="story-heading"><p className="kicker">{p.status} · {p.format}</p><h1 id="story-title">{p.title}<span>.</span></h1><p className="hero-meta">{p.genre} <span>·</span> {p.origin}</p></div></div></div>
    <div className="section story-details"><div><h2>Sinopsis<span>.</span></h2><p className="story-synopsis">{p.description}</p>{link?<a className="button primary" href={link} target="_blank" rel="noreferrer">Ver en YouTube ↗</a>:<p className="release-note">En desarrollo. Todavía no hay una película ni tráiler publicados.</p>}<div className="share-area"><button className="button outline" type="button" onClick={copyLink}>Copiar enlace ↗</button><span className="small" role="status">{copyState==='copied'?'Enlace copiado.':copyState==='manual'?'Copiá el enlace de abajo.':''}</span>{copyState==='manual'&&<input aria-label="Enlace de esta historia" readOnly value={storyUrl} onFocus={e=>e.currentTarget.select()}/>}</div></div>
    <aside className="story-facts" aria-label="Datos de la producción"><dl><div><dt>Creación</dt><dd>{p.author}</dd></div><div><dt>Formato</dt><dd>{p.format}</dd></div><div><dt>Género</dt><dd>{p.genre}</dd></div><div><dt>Estado</dt><dd>{p.status}</dd></div></dl><p className="small">Imagen conceptual: {p.imageCredit}. No es un fotograma de la obra.</p></aside></div>
    <section className="section related"><h2>Otras producciones<span>.</span></h2><div className="cards" data-count="1">{productions.filter(q=>q.id!==p.id).map(q=><ProductionCard key={q.id} production={q}/>)}</div></section>
  </article>
}
function Community() {
  return <section id="comunidad" className="community"><div className="section community-inner"><div><p className="kicker">Tu historia, la mía</p><h2>El cine empieza<br/>con <em>una historia.</em></h2><p>Un espacio para descubrir cine independiente. Las historias pertenecen a sus creadores, que conservan sus obras y los ingresos que YouTube les atribuya.</p></div><div className="steps"><div><h3>Imaginá.</h3><p>Una idea, un recuerdo o un universo que todavía no existe.</p></div><div><h3>Creá.</h3><p>Producción audiovisual con EGOPRODUCER.</p></div><div><h3>Compartí.</h3><p>Publicá en tu canal y elegí si querés colaborar. Nuestro equipo selecciona las historias del catálogo.</p></div></div></div></section>
}
function CreatorDraft() {
  const [draft,setDraft]=useState<Draft>(readDraft)
  const [message,setMessage]=useState('')
  function update(p:Partial<Draft>){setDraft(d=>({...d,...p}));setMessage('')}
  function saveDraft(e:React.FormEvent){e.preventDefault();if(!draft.title.trim()||!draft.idea.trim()){setMessage('Escribí un título y una idea.');return}try{localStorage.setItem('ysm-draft-v1',JSON.stringify(draft));setMessage('Borrador guardado en este navegador. No se envió ni se publicó.')}catch{setMessage('No se pudo guardar en este navegador.')}}
  return <section id="crear" className="section create"><div><h2>¿Qué historia<br/>querés contar?</h2><p>Prepará un borrador local. Las cuentas, la producción y la publicación estarán disponibles en próximas etapas.</p><p className="small">No incluyas datos privados: este borrador se guarda únicamente en tu navegador.</p></div><form className="draft" onSubmit={saveDraft}>
    <label>Título<input value={draft.title} maxLength={100} onChange={e=>update({title:e.target.value})} required placeholder="El título de tu historia"/></label><div className="form-row"><label>Formato<select value={draft.format} onChange={e=>update({format:e.target.value as Format})}>{formats.slice(1).map(f=><option key={f}>{f}</option>)}</select></label><label>Género<select value={draft.genre} onChange={e=>update({genre:e.target.value})}>{genres.map(g=><option key={g}>{g}</option>)}</select></label></div>
    <label>Tu idea<textarea rows={4} value={draft.idea} onChange={e=>update({idea:e.target.value})} required maxLength={3000} placeholder="¿Qué te gustaría llevar a la pantalla?"/></label><div className="form-actions"><button className="button primary" type="submit">Guardar borrador</button><button type="button" className="text-link" onClick={()=>{setDraft(blank);try{localStorage.removeItem('ysm-draft-v1');setMessage('Borrador eliminado.')}catch{setMessage('No se pudo eliminar el borrador guardado.')}}}>Limpiar</button></div><p role="status" className="small">{message}</p>
  </form></section>
}
function App() {
  const [hash,setHash]=useState(window.location.hash)
  useEffect(()=>{const onChange=()=>setHash(window.location.hash);window.addEventListener('hashchange',onChange);return()=>window.removeEventListener('hashchange',onChange)},[])
  const detailId=storyIdFromHash(hash)
  const detail=detailId!==null?productions.find(p=>p.id===detailId):undefined
  useEffect(()=>{document.title=detail?`${detail.title} — Your Story, Mine`:'Your Story, Mine — Tu historia, la mía';const frame=requestAnimationFrame(()=>{if(detailId!==null){window.scrollTo({top:0,behavior:'instant'});document.getElementById('main')?.focus({preventScroll:true})}else if(hash){const target=document.getElementById(hash.slice(1));target?.scrollIntoView({block:'start'})}});return()=>cancelAnimationFrame(frame)},[detail,detailId,hash])
  return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();const main=document.getElementById('main');main?.focus({preventScroll:true});main?.scrollIntoView({block:'start'})}}>Saltar al contenido</a><Header/><main id="main" tabIndex={-1}>{detail?<StoryDetail key={detail.id} production={detail}/>:detailId!==null?<div className="section not-found"><h1>No encontramos esa historia.</h1><a className="button primary" href="#historias">Volver al catálogo</a></div>:<><Hero production={productions[0]}/><Discovery items={productions}/><Catalog items={productions}/><AudienceTable items={productions}/><Community/><CreatorDraft/></>}</main><Footer/></>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
