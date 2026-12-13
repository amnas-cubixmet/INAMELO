'use client';

import { useState } from 'react';
import { coreStories } from '../lib/curriculum/blueprint.mjs';
import { programmeDays, eligibleWords } from '../lib/curriculum/programme.mjs';
import { shortWords } from '../lib/curriculum/sounds.mjs';
import { objects, pointingSentence } from '../lib/foundation/lessons.mjs';
import { FoundationPicture } from './FoundationPicture';
import { Speech } from './Speech';
import { Trace } from './Trace';

export function PanelArt({row,col}:{row:number;col:number}) {
  return <span className="panel-art" role="img" aria-label={coreStories[row].lines[col]}
    style={{backgroundPosition:(col*100/3)+'% '+(row*100/3)+'%'}}/>;
}

export function CoreReader() {
  const [row,setRow]=useState(0);
  const [col,setCol]=useState(0);
  const [order,setOrder]=useState<number[]>([]);
  const story=coreStories[row];
  return <section>
    <label className="field">Illustrated listening story<select value={row} onChange={e=>{setRow(+e.target.value);setCol(0);setOrder([])}}>
      {coreStories.map((s,i)=><option key={s.title} value={i}>{s.title}</option>)}
    </select></label>
    <PanelArt row={row} col={col}/>
    <p>{story.lines[col]}</p>
    <Speech kind="story" text={story.lines[col]} recordingOnly label="Hear this scene"/>
    <div className="actions">{story.lines.map((line,i)=><button key={line} aria-pressed={i===col} onClick={()=>setCol(i)}>Scene {i+1}</button>)}</div>
    <details key={row}><summary>Explore words and retell</summary>
      {['book pencil','mango shop','rain umbrella','mat ball'][row].split(' ').map(word=><Speech key={word} text={word} recordingOnly/>)}
      {story.questions.map(([q,a])=><div key={q}><p>{q}</p><Speech kind="instruction" text={q} recordingOnly/><details><summary>Compare after answering</summary>{a}</details></div>)}
      <p>Choose the pictures in order. Tell your own ending.</p>
      <div className="studio-grid">{[2,0,3,1].map(i=><button key={i} disabled={order.includes(i)} onClick={()=>setOrder([...order,i])}><PanelArt row={row} col={i}/>{order.includes(i)&&order.indexOf(i)+1}</button>)}</div>
      <p role="status">{order.length===4&&(order.join('')==='0123'?'In story order.':'Think about what happened first and try again.')}</p>
      <button onClick={()=>setOrder([])}>Start again</button>
    </details>
  </section>;
}

export function Room({plural}:{plural:boolean}){
  const [right,switchSide]=useState(false);
  const [slots,change]=useState([{index:0,count:1,end:false},{index:1,count:plural?2:1,end:true},{index:2,count:1,end:true}]);
  const [active,select]=useState(0);
  const {index,count,end}=slots[active];
  const [show,reveal]=useState(false);
  const sentence=pointingSentence(objects[index],count>1,end!==right);
  function patch(data:Partial<typeof slots[number]>) {
    change(slots.map((slot,i)=>i===active?{...slot,...data}:slot));reveal(false);
  }
  return <>
    <div className="actions">{slots.map((s,i)=><button key={i} aria-pressed={active===i} onClick={()=>{select(i);reveal(false)}}>Spot {i+1}</button>)}</div>
    <label className="field">Object<select value={index} onChange={e=>patch({index:+e.target.value})}>{objects.map(([name],i)=><option key={name} value={i}>{name}</option>)}</select></label>
    {plural&&<label className="field">How many?<select value={count} onChange={e=>patch({count:+e.target.value})}>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select></label>}
    <div className="room"><b style={{gridColumn:right?2:1}}>Speaker</b>
      {[false,true].map(side=><div key={String(side)} style={{gridColumn:side?2:1,gridRow:2}}>{right===side?'Near':'Far'}
        {slots.map((s,i)=>s.end===side&&<button key={i} aria-label={'Select spot '+(i+1)} aria-pressed={i===active} onClick={()=>{select(i);reveal(false)}}>
          {Array.from({length:s.count},(_,j)=><FoundationPicture word={objects[s.index][0]} key={j}/>)}</button>)}</div>)}
    </div>
    <div className="actions"><button onClick={()=>patch({end:!end})}>Move {right===end?'far':'near'}</button>
      <button onClick={()=>{switchSide(!right);reveal(false)}}>Switch speaker</button>
      <button onClick={()=>reveal(!show)}>{show?'Hide sentence':'Check my sentence'}</button></div>
    {show&&<><p>{sentence}</p><Speech kind="sentence" text={sentence} recordingOnly/></>}
  </>;
}

export function CreativeStudio({day,taught,successes}:{day:number;taught:string;successes:string[]}){
  const [collection,set]=useState<string[]>([]);
  const [place,locate]=useState('At home');
  const [hello,greet]=useState('Hello!');
  const [name,rename]=useState('Anu');
  const [fruit,pick]=useState('mango');
  const [action,act]=useState('shows');
  const limit=day===4?4:day===8?2:3;
  const words=day===2?'sun moon soap mango mat sock dog ball book bag':day===4?'pen pin cup hat book apple ball bag cat mat': 'book cup mango pen pencil apple bag ball cat dog sun mat';
  const [chain,build]=useState<string[]>([]);
  const last=chain.at(-1);
  const next=eligibleWords(shortWords,taught,chain).filter(({word})=>!last||[...word].filter((c,i)=>c!==last[i]).length===1);
  const other=name==='Anu'?'Ravi':'Anu';
  return <section className="studio">
    <h3>Make it your own</h3><p>{programmeDays[day-1].creative}</p>
    {day===5||day===6?<Room plural={day===6}/>:day===3?<>
      <p>Change one sound each time. Choose taught mappings in Tutor setup first.</p>
      <div className="actions">{chain.map(word=><div className="tile" key={word}><FoundationPicture word={word}/><b>{[...word].join(' · ')}</b><Speech text={word} recordingOnly/></div>)}</div>
      {chain.length<3&&<div className="actions">{next.map(({word})=><button key={word} onClick={()=>build([...chain,word])}>{word}</button>)}</div>}
      <button onClick={()=>build([])}>Reset chain</button><label className="field">Make a sentence<input maxLength={100}/></label>
    </>:day===7||day===9?<>
      <div className="programme-options">
        <label className="field">Place<select value={place} onChange={e=>locate(e.target.value)}><option>At home</option><option>At the shop</option><option>At school</option></select></label>
        <label className="field">First speaker<select value={name} onChange={e=>rename(e.target.value)}><option>Anu</option><option>Ravi</option><option>Diya</option></select></label>
        <label className="field">Greeting<select value={hello} onChange={e=>greet(e.target.value)}><option>Hello!</option><option>Hi!</option><option>Good morning!</option></select></label>
        <label className="field">Ask for<select value={fruit} onChange={e=>pick(e.target.value)}><option>mango</option><option>book</option><option>pencil</option><option>ball</option></select></label>
        {day===9&&<label className="field">Action<select onChange={e=>act(e.target.value)}><option>shows</option><option>finds</option><option>holds</option></select></label>}
      </div>
      <h4>{place}</h4>
      {day===7?<><p>{name} — {hello}</p><Speech kind="dialogue" text={hello} recordingOnly/><p>{other} — Hi! What would you like?</p><p>{name} — A {fruit}, please.</p><p>{other} — Here you are.</p><p>Swap roles and change the request.</p></>:
        <div className="studio-grid">{[name+' says “'+hello+'”',other+' '+action+' a '+fruit+'.',name+' brings a bag.',other+' puts the '+fruit+' in the bag.'].map((line,i)=><label key={i} className="field"><FoundationPicture word={['hand',fruit,'bag',fruit][i]}/>{line}<input aria-label={'My line '+(i+1)} maxLength={100}/></label>)}</div>}
    </>:day===10?<><p>Pick up to three examples from your observations.</p>{successes.map(id=><label key={id}><input type="checkbox" checked={collection.includes(id)} disabled={!collection.includes(id)&&collection.length===3} onChange={e=>set(e.target.checked?[...collection,id]:collection.filter(x=>x!==id))}/>{id} </label>)}<label className="field">My next goal<input maxLength={120}/></label><Trace letter=""/></>:<>
      <label className="field">My title<input maxLength={60}/></label>
      <div className="actions">{words.split(' ').map(word=><button key={word} disabled={collection.length>=limit||collection.includes(word)} onClick={()=>set([...collection,word])}>{word}</button>)}</div>
      <div className="studio-grid">{collection.map(word=><div key={word}><FoundationPicture word={word}/><Speech text={word} recordingOnly/>
        {day===2||day===4?<label className="field">Sound basket<select><option>Choose</option><option>First sound group</option><option>Second sound group</option><option>Different</option></select></label>:<label className="field">My label<input maxLength={70}/></label>}
        {day===8&&<Trace letter=""/>}<button onClick={()=>set(collection.filter(x=>x!==word))}>Remove {word}</button></div>)}</div>
    </>}
    <p>Use fictional examples. Drawings stay on this page until you leave.</p>
    <button onClick={()=>window.print()}>Print fictional worksheet</button>
  </section>
}
