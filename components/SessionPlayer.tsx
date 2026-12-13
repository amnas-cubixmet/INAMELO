'use client';

import { useState,useEffect } from 'react';
import { programmeDays,observationLevels,eligibleWords } from '../lib/curriculum/programme.mjs';
import { sessionTasks } from '../lib/curriculum/tasks.mjs';
import { shortWords } from '../lib/curriculum/sounds.mjs';
import { objects,pointingSentence } from '../lib/foundation/lessons.mjs';
import { CoreReader,CreativeStudio,PanelArt } from './CreativeStudio';
import { ObjectStage } from './FoundationLessons';
import { FoundationPicture } from './FoundationPicture';
import { Trace } from './Trace';
import { Speech } from './Speech';
import { stopSpeech } from '../lib/audio';

type Day=typeof programmeDays[number];
type Task={id:string;prompt:string;hint:string;audio?:string;word?:string;options?:string[];pictures?:boolean;answer?:string;target?:string;picture?:string;count?:number;far?:boolean;move?:boolean;draw?:boolean;repeat?:boolean};
export type Evidence={id:string;block:string;skill:string;response:string;level:string;support:string;plays:number;time:string;target:string;version:number;next:string;note:string;attempt:number};
export type Setup={route:number;taught:string;goals:string;tutor:string;history:Evidence[]};
type Props={day:Day;block:number;item:number;minutes:number[];setup:Setup;save:(s:Partial<Setup>)=>void;go:(block:number,item?:number)=>void; commit?:(evidence:Evidence)=>Promise<void>};

function Clock({minutes, paused}:{minutes:number;paused:boolean}){
 const [seconds,tick]=useState(minutes*60);
 const [running,set]=useState(false);
 useEffect(()=>{
   if(paused||!running||seconds===0)return;
   const timer=setTimeout(()=>tick(t=>t-1),1000);
   return ()=>clearTimeout(timer);
 },[running,seconds,paused]);
 return <button hidden={paused} disabled={!seconds} onClick={()=>set(!running)}>{running?'Pause':'Start'} timer · {Math.floor(seconds/60)}m {seconds%60}s</button>
}

function Activity({day,item,block,setup,save,go,tutor,commit}:Props&{tutor:boolean}){
 const seed=day.items[item];
 const task=sessionTasks.find(t=>t.id===seed.id) as Task;
 const [selected,choose]=useState<string[]>([]);
 const [response,write]=useState('');
 const [note,annotate]=useState('');
 const [next,plan]=useState('');
 const [help,assist]=useState('');
 const [hint,reveal]=useState(false);
 const [plays,hear]=useState(0);
 const [tried,finish]=useState(false);
 const [retry,again]=useState(false);
 const [moved,move]=useState(false);
 const [recorded,mark]=useState(false);
 const [saving,setSaving]=useState(false);
 const [saveError,setSaveError]=useState('');
 const [fresh,pick]=useState('');
 const previous=setup.history.filter(row=>row.id===seed.id);
 const candidates=eligibleWords(shortWords,setup.taught,['mat','sat','sit','tap',...setup.history.map(r=>r.target)]);
 const freshWord = candidates.some(entry => entry.word === fresh) ? fresh : candidates[0]?.word;
 const target: string = task.target === 'fresh' ? freshWord ?? '' : task.target ?? '';
 const ready=!task.target||!!target&&[...target.replaceAll(' ','')].every(c=>setup.taught.includes(c));
 const supported=!!(help||hint||retry||plays>1||previous.length);
 const count=task.id==='D06-P06'&&moved?1:task.count;
 const far=task.move?moved:task.id==='D06-P06'&&moved?false:!!task.far;
 const obj=objects.find(([word])=>word===task.picture);
 const complete=task.answer?selected.length===task.answer.split(' ').length:true;
 const correct=selected.join(' ')===task.answer;
 const story=task.id==='D09-P05';
 const input=task.audio||task.prompt;
 async function store(level:string){
   const row={id:task.id,version:1,block:day.blocks[block].id,skill:seed.skill,attempt:previous.length+1,
     response:response||selected.join(' '),target:target||task.picture||input,level,plays,
     support:[help,hint&&'Hint',retry&&'Retry',plays>1&&'Replay',previous.length>0&&'Repeat'].filter(Boolean).join(', '),
     time:new Date().toISOString(),note,next};
   setSaving(true);
   setSaveError('');
   try {
     if (commit) await commit(row);
     else save({history:[...setup.history,row]});
     mark(true);
   } catch {
     setSaveError('This observation could not be saved. Check your connection and retry.');
   } finally { setSaving(false); }
 }
 return <article className="session-task">
   <p className="step">{seed.id} · {seed.skill}</p>
   <h3>{task.prompt}</h3>
   {!ready?<p>Use an oral alternative. Select taught sound mappings in Tutor setup before a reading check.</p>:<>
     {target&&<p className="big-word">{target}</p>}
     {!target&&<Speech kind="instruction" text={input} label="Hear the task" recordingOnly onPlaying={()=>hear(n=>n+1)}/>}
     {task.word&&<Speech text={task.word} label="Hear the word" recordingOnly onPlaying={()=>hear(n=>n+1)}/>}
     {count&&obj?<><ObjectStage object={obj[0]} plural={obj[1]} count={count} far={far}/>
       {(task.move||task.id==='D06-P06')&&<button onClick={()=>move(!moved)}>{moved?'Reset scene':task.move?'Move far':'Show one near'}</button>}
       {tried&&<Speech kind="sentence" text={pointingSentence(obj,count>1,far)} recordingOnly onPlaying={()=>assist('Model')}/>}</>:
       task.picture&&<div className="task-picture" role="img" aria-label={task.picture}><FoundationPicture word={task.picture}/></div>}
     {task.draw&&<><Trace letter=""/><label className="field">Or type here<input maxLength={40} value={response} onChange={e=>write(e.target.value)}/></label></>}
     {task.audio&&<button disabled={tried} onClick={()=>assist('Text')}>Show text help</button>}
     {help==='Text'&&<p>{input}</p>}
     <div className="actions">{task.options?.map(option=><button key={option} aria-label={story?'Picture '+(task.options!.indexOf(option)+1):option}
       disabled={tried||complete||(!task.repeat&&selected.includes(option))||!!task.audio&&!plays&&!help}
       onClick={()=>choose([...selected,option])}>
       {story?<PanelArt row={0} col={Number(option)-1}/>:task.pictures?<FoundationPicture word={option}/>:option}
       {selected.includes(option)&&!task.repeat&&<small> · {selected.indexOf(option)+1}</small>}
     </button>)}</div>
     {!task.pictures&&!story&&<p aria-live="polite">{selected.join(' ')}</p>}
     <div className="actions">
       <button className="primary" disabled={!complete||tried||!!task.move&&!moved} onClick={()=>finish(true)}>{task.options?'Check answer':'I tried'}</button>
       <button disabled={tried} onClick={()=>reveal(true)}>Hint</button>
       <button onClick={()=>{choose([]);finish(false);again(true);mark(false);write('');move(false)}}>Try again</button>
     </div>
     {hint&&<p>{task.hint}</p>}
     <p role="status">{tried&&(task.options?(correct?'That matches.':'Try again. '+task.hint):'Tell your tutor how you worked it out.')}</p>
     {tried&&target&&target.split(' ').map(w=><Speech key={w} text={w} recordingOnly onPlaying={()=>assist('Model')}/>)}
   </>}
   {tutor&&<details><summary>Tutor observation{!commit && ' · fictional preview'}</summary>
     {task.target==='fresh'&&!tried&&<label className="field">Select an unpractised word<select value={target} onChange={e=>pick(e.target.value)}>{candidates.map(({word})=><option key={word}>{word}</option>)}</select></label>}
     <p>{seed.cue}</p>
     {tried&&<p>Example response · {target||seed.key}</p>}
     <p>{day.routes[setup.route]}</p>
     <label className="field">Response or first action<input maxLength={160} value={response} onChange={e=>write(e.target.value)}/></label>
     <label className="field">Support<select value={help} onChange={e=>assist(e.target.value)}><option value="">None</option>{['Gesture','Text','Model','Malayalam','Oral alternative'].map(s=><option key={s}>{s}</option>)}</select></label>
     <label className="field">Practice note<input value={note} maxLength={150} onChange={e=>annotate(e.target.value)}/></label>
     <label className="field">Next step<input value={next} maxLength={150} onChange={e=>plan(e.target.value)}/></label>
     <div className="actions">{observationLevels.map(level=><button key={level} disabled={saving||recorded||level==='Independent'&&(!ready||supported||!tried||!!task.answer&&!correct||!task.answer&&!response.trim())} onClick={()=>void store(level)}>{level}</button>)}</div>
     {recorded&&<p role="status">{commit ? 'Observation saved to the learner record.' : 'Observation saved in this browser.'}</p>}
     {saveError&&<p role="alert">{saveError}</p>}
     {previous.map(row=><p key={row.time}>{row.attempt} · {row.level} · {row.response} · {row.support} · {row.plays} plays · {row.note} · {row.next}</p>)}
   </details>}
   <div className="actions"><button disabled={!item} onClick={()=>go(day.items[item-1].block-1,item-1)}>Previous task</button>
   <button disabled={item===5} onClick={()=>go(day.items[item+1].block-1,item+1)}>Next task</button></div>
 </article>
}

export function SessionPlayer(props:Props){
 const {day,block,item,minutes,setup,save,go}=props;
 const current=day.blocks[block];
 const pause=block===3||block===5;
 const [rest,stop]=useState(false);
 const [tutor,show]=useState(true);
 const [letters, setLetters] = useState('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
 const [caseTarget, setCaseTarget] = useState('A');
 const [caseAttempt, setCaseAttempt] = useState('');
 function shuffleLetters() {
   const shuffled = [...letters];
   for (let i = shuffled.length - 1; i > 0; i--) {
     const other = Math.floor(Math.random() * (i + 1));
     [shuffled[i], shuffled[other]] = [shuffled[other], shuffled[i]];
   }
   setLetters(shuffled.join(''));
   setCaseTarget(shuffled[0]);
   setCaseAttempt('');
 }
 return <section className="mixed">
   <div className="actions"><button aria-pressed={tutor} onClick={()=>show(!tutor)}>{tutor?'Learner view':'Tutor view'}</button>
     <button onClick={()=>{if(!rest)stopSpeech();stop(!rest)}}>{rest?'Resume session':'Pause session'}</button>
     <Clock key={current.id+minutes[block]} minutes={minutes[block]} paused={rest}/></div>
   {rest&&<h3>Rest your eyes. Come back when ready.</h3>}
   <div hidden={rest} data-session-content>
   <nav aria-label="Session blocks" className="blocks">{day.blocks.map((b,i)=><button key={b.id} aria-pressed={i===block} onClick={()=>go(i)}>{i+1} · {minutes[i]} min</button>)}</nav>
   <h3>{current.id} · {current.title}</h3>
   {pause?<p>{current.cue} Take a screen break.</p>:<>
     {tutor&&<><p>{current.cue}</p><details><summary>Tutor setup</summary>
       <p>{day.materials}</p>
       <label className="field">Teaching route<select value={setup.route} onChange={e=>save({route:+e.target.value})}><option value="0">A · Oral and print foundations</option><option value="1">B · Blending and decoding</option><option value="2">C · Independent communication</option></select></label>
       <p>{day.routes[setup.route]}</p>
       <label className="field">Tutor display name<input maxLength={50} value={setup.tutor} onChange={e=>save({tutor:e.target.value})}/></label>
       <label className="field">Two or three observable goals<textarea maxLength={250} value={setup.goals} onChange={e=>save({goals:e.target.value})}/></label>
       <label className="field">Taught short vowel and consonant mappings (e.g. matsp)<input value={setup.taught} onChange={e=>save({taught:[...new Set(e.target.value.toLowerCase().replace(/[^a-z]/g,''))].join('')})}/></label>
       <p>Model isolated sounds live until approved. Stop or change the task if the learner is tired.</p>
     </details></>}
     {block===0&&<Speech kind="dialogue" text="Hello!" label="Hear a greeting" recordingOnly/>}
     {block===2&&<details><summary>Shuffle and match letters</summary>
       <div className="actions">
         <p>Find the small letter for <strong>{caseTarget}</strong>.</p>
         <Speech kind="letter-name" text={caseTarget} compact recordingOnly label="Hear the letter name"/>
         <button onClick={shuffleLetters}>New letter and shuffle A–Z</button>
       </div>
       <div className="actions" aria-label="Lowercase letter choices">
         {[...letters].map(letter => <button key={letter} onClick={() => setCaseAttempt(letter)}>{letter.toLowerCase()}</button>)}
       </div>
       <p role="status">{caseAttempt && (caseAttempt === caseTarget ? 'You matched it.' : 'Look at the letter shapes and try again.')}</p>
     </details>}
     {block===4&&day.day===9&&<CoreReader/>}
     {block===6&&<CreativeStudio key={day.day} day={day.day} taught={setup.taught} successes={[...new Set(setup.history.filter(r=>['Independent','With support'].includes(r.level)).map(r=>r.id))]}/>}
     {block===7&&tutor&&<p>{day.check}</p>}
     <label className="field">Activity pack<select value={item} onChange={e=>{const i=+e.target.value;go(i < 0 ? block : day.items[i].block - 1, i)}}>
       <option value={-1}>Choose a task</option>{day.items.map((t,i)=><option key={t.id} value={i}>{t.id} · {t.skill}</option>)}
     </select></label>
     {item>=0&&<div className={tutor?'':'learner-only'}><Activity tutor={tutor} key={day.items[item].id} {...props}/></div>}
   </>}
   <div className="actions"><button disabled={!block} onClick={()=>go(block-1)}>Previous block</button>
     <button className="primary" disabled={block===7} onClick={()=>go(block+1)}>{pause?'Resume after break':'Next block'}</button></div>
   </div>
 </section>
}
