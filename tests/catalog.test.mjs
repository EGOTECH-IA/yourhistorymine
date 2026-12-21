import {test} from 'node:test'
import assert from 'node:assert/strict'
import {ranking,filterCatalog,discoveryShelves,storyHref,storyIdFromHash,formatCount,published,videoUrl} from '../src/catalog.ts'
const now=Date.parse('2026-12-21T12:00Z')
function p(id, props={}) {return {id,title:id,creatorId:'one',author:'Autor',format:'Cortometraje',genre:'Drama',origin:'Ficción',description:'Una historia',image:'',imageCredit:'',status:'Publicado',youtubeId:'abcdefghijk',youtubeMetrics:{likeCount:'10',viewCount:'500',updatedAt:'2026-12-21'},publishedAt:'2026-12-20',...props}}
test('ranking sorts raw likes, leaves missing unranked, and respects ties',()=>{
  const rows=ranking([p('b'),p('a'),p('c',{youtubeMetrics:{likeCount:'15'}}),p('d',{youtubeMetrics:undefined})],'Todos').rows
  assert.deepEqual(rows.map(x=>[x.production.id,x.position]),[['c',1],['a',2],['b',2],['d',null]])
})
test('format filters, unpublished works excluded and cross-owner ranking off',()=>{
  const works=[p('a'),p('b',{format:'Película'}),p('c',{status:'En desarrollo'})]
  assert.deepEqual(ranking(works,'Película').rows.map(x=>x.production.id),['b'])
  assert.equal(ranking([...works,p('d',{creatorId:'two',author:'Autor'})],'Todos').allowRanking,false)
})
test('accent-insensitive multiword search and combined filters',()=>{
  const works=[p('a',{title:'La relación más tóxica'}),p('b',{genre:'Comedia'})]
  assert.deepEqual(filterCatalog(works,'Todos','Drama','relacion toxica','editorial').map(x=>x.id),['a'])
})
test('no invented shelves, weekly picks expire and unpublished works remain excluded',()=>{
  assert.deepEqual(discoveryShelves([p('a',{status:'En desarrollo'})],now),[])
  const shelves=discoveryShelves([p('a',{weeklyPick:{from:'2026-12-20',until:'2026-12-22'}}),p('b',{recommended:true,weeklyPick:{from:'2026-12-01',until:'2026-12-20'}}),p('c',{publishedAt:'2026-12-30',recommended:true})],now)
  assert.deepEqual(shelves.find(s=>s.id==='semana').items.map(x=>x.id),['a'])
  assert.deepEqual(shelves.find(s=>s.id==='recomendadas').items.map(x=>x.id),['b'])
})
test('shareable hash route, invalid hashes and YouTube IDs',()=>{
  assert.equal(storyIdFromHash(storyHref('mi historia')),'mi historia')
  assert.equal(storyIdFromHash('#obra/%'),'')
  assert.equal(storyIdFromHash('#historias'),null)
  assert.equal(published(p('a',{youtubeId:'bad'})),false)
  assert.equal(videoUrl(p('a',{status:'En desarrollo'})),null)
  assert.equal(videoUrl(p('a')),'https://www.youtube.com/watch?v=abcdefghijk')
  assert.equal(formatCount(undefined),'—');assert.equal(formatCount('0'),'0')
})
