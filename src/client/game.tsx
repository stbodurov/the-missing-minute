import './index.css';
import { createRoot } from 'react-dom/client';
import { navigateTo } from '@devvit/web/client';
import { useEffect, useState } from 'react';
import type { Today,Outcome } from '../shared/case-types';

const fetchCase=async()=>{const r=await fetch('/api/case');if(!r.ok)throw Error();return await r.json() as Today;};
export function App(){
 const [game,setGame]=useState<Today|null>(null);
 const [read,setRead]=useState<number[]>([]),[picked,setPicked]=useState<number|null>(null);
 const [cross,setCross]=useState<number[]>([]),[hint,setHint]=useState(false);
 const [saving,setSaving]=useState(false),[copied,setCopied]=useState(false),[error,setError]=useState('');
 const [sort,setSort]=useState<'statement'|'evidence'>('statement');
 useEffect(()=>{void fetchCase().then(setGame).catch(()=>setError('Could not open the case.'));},[]);
 const retry=()=>{setError('');void fetchCase().then(setGame).catch(()=>setError('Could not open the case.'));};
 const verdict=async()=>{
  if(!game||picked===null||saving)return;
  setSaving(true);setError('');
  try{const resp=await fetch('/api/verdict',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({day:game.day,pick:picked})});
   if(!resp.ok)throw Error();const result=await resp.json() as Outcome;setGame({...game,result});
  }catch{setError('Could not file your verdict. Try again.');}finally{setSaving(false);}
 };
 const file=game?.file, result=game?.result,saved=result?.pick===result?.answer;
 const social=`The Missing Minute #${file?.id} · ${game?.day}\n${saved?'Case solved':'Case closed'} · no spoilers`;
 const tally=result?.distribution?.reduce((a,n)=>a+n,0)??0;
 const clueOrder=file?.sources.map((_,n)=>n)??[];
 if(sort==='evidence')clueOrder.reverse();
 const revealed=result?file?.sources.length??0:read.length;
 return <main className="case">
  <header><div className="logo"><span className="mark" aria-hidden="true">◷</span><span>THE MISSING MINUTE</span></div><span className="utc">{game?.day??'UTC'}</span></header>
  {!file&&<section aria-live="polite"><p>{error||'Opening the case file…'}</p>{error&&<button className="minor" onClick={retry}>Try again</button>}</section>}
  {file&&<>
   <section className="brief"><p className="eyebrow">CASE FILE {String(file.id).padStart(2,'0')}</p><h1>{file.title}</h1><p>{file.brief}</p></section>
   <section className="evidence">
    <div className="row"><h2>Evidence</h2><span>{revealed}/{file.sources.length} opened</span></div>
    {clueOrder.map(n=>{const c=file.sources[n]!;const open=read.includes(n)||!!result;
     return <div className="clue" key={n}>
      <button type="button" aria-expanded={open} aria-controls={'clue-'+n} onClick={()=>setRead(open?read.filter(x=>x!==n):[...read,n])}>
       <span className="label">{String(n+1).padStart(2,'0')}</span><span className="who">{c.name}<small>{c.kind}</small></span><span aria-hidden="true">{open?'−':'+'}</span>
      </button>
      {open&&<p id={'clue-'+n}>{c.fact}</p>}
     </div>;
    })}
    {result&&<button className="plain" onClick={()=>setSort(sort==='statement'?'evidence':'statement')}>Reverse evidence order</button>}
   </section>
   {!result?<section className="decision">
    <div className="row"><h2>What time was it?</h2><button className="plain" aria-expanded={hint} onClick={()=>setHint(!hint)}>Hint</button></div>
    {hint&&<p className="hint">{file.hint}</p>}
    <div className="choices" role="group" aria-label="Possible times">{file.options.map((time,n)=> <div className={'choice'+(cross.includes(n)?' crossed':'')} key={time}>
     <button type="button" className="time" aria-pressed={picked===n} disabled={cross.includes(n)||saving} onClick={()=>setPicked(n)}>{time}</button>
     <button type="button" className="cross" disabled={saving} aria-label={cross.includes(n)?'Restore '+time:'Rule out '+time} aria-pressed={cross.includes(n)} onClick={()=>{if(cross.includes(n))setCross(cross.filter(i=>i!==n));else{setCross([...cross,n]);if(picked===n)setPicked(null);}}}>{cross.includes(n)?'↶':'×'}</button>
    </div>)}</div>
    <button className="primary" disabled={picked===null||saving} onClick={()=>void verdict()}>{saving?'Filing…':'File my verdict'}</button>
    <p className="fine">The explanation appears as soon as you lock it in.</p>
   </section>:<section className="result" aria-live="polite">
    <div className="eyebrow">{saved?'CASE SOLVED':'CASE CLOSED'}</div>
    <h2>{file.options[result.answer]}</h2><p>{result.closing}</p>
    {!saved&&<p className="fine">Your verdict: {file.options[result.pick]}.</p>}
    {tally>0&&<p className="fine">{result.distribution?.[result.answer]??0} of {tally} {tally===1?'detective found':'detectives found'} the missing minute here.</p>}
    <button className="primary" onClick={()=>void navigator.clipboard.writeText(social).then(()=>setCopied(true)).catch(()=>setError('Could not copy. Select the score below instead.'))}>{copied?'Copied!':'Copy spoiler-free result'}</button>
    {error&&<p className="fine">{social}</p>}
    {game?.postId&&<button className="minor" onClick={()=>navigateTo('https://www.reddit.com/comments/'+game.postId!.replace(/^t3_/,''))}>Discuss on Reddit</button>}
    <p className="fine">New case at midnight UTC. Please mark spoilers in comments.</p>
   </section>}
   {error&&<p role="alert" className="hint">{error}</p>}
  </>}
 </main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
