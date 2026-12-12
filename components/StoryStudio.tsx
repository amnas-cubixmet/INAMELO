'use client';

import { useState } from 'react';
import { appleStory, artwork, checkStoryMedia, storyWords } from '../lib/story/catalogue';
import { storySchema, type Story } from '../lib/story/schema';
import { StoryPlayer } from './StoryPlayer';

export function StoryStudio() {
  const [token, setToken] = useState('');
  const [draft, setDraft] = useState<Story>(appleStory);
  const [revision, setRevision] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [preview, setPreview] = useState<Story>();
  const authorized = revision !== undefined;

  async function request(method: 'GET' | 'PUT') {
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch('/api/admin/story', {
        method, headers: { Authorization: `Bearer ${token.trim()}`, 'Content-Type': 'application/json' },
        body: method === 'PUT' ? JSON.stringify({ revision, story: draft }) : undefined,
      });
      const body = await response.json();
      if (!response.ok) { setMessage(body.error); return; }
      setDraft(storySchema.parse(body.story));
      setRevision(body.revision);
      setPreview(undefined);
      setMessage(method === 'PUT' ? `Draft saved · revision ${body.revision}` : `Draft loaded · revision ${body.revision}`);
    } catch { setMessage('Could not access draft storage. Try again.'); }
    finally { setBusy(false); }
  }

  function editScene(position: number, change: Partial<Story['scenes'][number]>) {
    setDraft(current => ({ ...current, scenes: current.scenes.map((scene, index) => index === position ? { ...scene, ...change } : scene) }));
  }

  function editQuestion(position: number, change: Partial<Story['questions'][number]>) {
    setDraft(current => ({ ...current, questions: current.questions.map((item, index) => index === position ? { ...item, ...change } : item) }));
  }

  function moveScene(position: number, next: number) {
    setDraft(current => {
      const scenes = [...current.scenes];
      [scenes[position], scenes[next]] = [scenes[next], scenes[position]];
      return { ...current, scenes };
    });
  }

  function addScene() {
    setDraft(current => ({
      ...current,
      scenes: [...current.scenes, { id: `scene-${crypto.randomUUID().replaceAll('-', '')}`, title: '', narration: '', alt: '', malayalam: '', image: 'garden', words: ['garden'] }],
    }));
  }

  function openPreview() {
    const result = storySchema.safeParse(draft);
    if (!result.success || !checkStoryMedia(result.data)) {
      setMessage('Check required fields, distinct scene titles and registered artwork and words.');
      return;
    }
    setPreview(result.data);
    setMessage('Draft preview updated.');
  }

  return <>
    <section className="panel studio">
      <p>Edit the adult-review draft of Anu and the Apple. This workspace saves a private draft.</p>
      <form className="actions" onSubmit={event => { event.preventDefault(); void request('GET'); }}>
        <label className="field">Studio access token
          <input autoComplete="off" type="password" value={token} onChange={event => { setToken(event.target.value); setRevision(undefined); setPreview(undefined); }}/>
        </label>
        <button type="submit" disabled={!token.trim() || busy}>{authorized ? 'Reload saved draft' : 'Load draft'}</button>
      </form>
      <p role="status">{busy ? 'Working…' : message}</p>
      {authorized && <fieldset disabled={busy}>
        <legend>Story draft</legend>
        <label>Title<input value={draft.title} maxLength={240} onChange={event => setDraft({ ...draft, title: event.target.value })}/></label>
        <label>Learning objective<textarea maxLength={240} value={draft.objective} onChange={event => setDraft({ ...draft, objective: event.target.value })}/></label>
        <label>Retelling prompt<textarea maxLength={240} value={draft.retell} onChange={event => setDraft({ ...draft, retell: event.target.value })}/></label>
        {draft.scenes.map((scene, position) => <fieldset key={scene.id}>
          <legend>Scene {position + 1}</legend>
          <label>Scene title<input maxLength={240} value={scene.title} onChange={event => editScene(position, { title: event.target.value })}/></label>
          <label>English narration<textarea maxLength={240} value={scene.narration} onChange={event => editScene(position, { narration: event.target.value })}/></label>
          <label>Malayalam assistance<textarea lang="ml" maxLength={240} value={scene.malayalam} onChange={event => editScene(position, { malayalam: event.target.value })}/></label>
          <label>Illustration<select value={scene.image} onChange={event => editScene(position, { image: event.target.value })}>
            {Object.keys(artwork).map(image => <option key={image}>{image}</option>)}
          </select></label>
          <label>Illustration description<input maxLength={240} value={scene.alt} onChange={event => editScene(position, { alt: event.target.value })}/></label>
          <label>Target words<select multiple size={5} value={scene.words}
            onChange={event => editScene(position, { words: Array.from(event.target.selectedOptions, option => option.value) })}>
            {storyWords.map(word => <option key={word.id} value={word.id}>{word.label}</option>)}
          </select></label>
          <div className="actions">
            <button type="button" disabled={position === 0} onClick={() => moveScene(position, position - 1)}>Move up</button>
            <button type="button" disabled={position === draft.scenes.length - 1} onClick={() => moveScene(position, position + 1)}>Move down</button>
            <button type="button" disabled={draft.scenes.length <= 2} onClick={() => setDraft(current => ({
              ...current, scenes: current.scenes.filter(item => item.id !== scene.id),
            }))}>Remove scene</button>
          </div>
        </fieldset>)}
        {draft.questions.map((item, index) => <fieldset key={item.id}>
          <legend>Question {index + 1}</legend>
          <label>Question prompt<input maxLength={240} value={item.prompt} onChange={event => editQuestion(index, {
            prompt: event.target.value, audio: item.audio === undefined ? undefined : event.target.value,
          })}/></label>
          <label>Answer choices, one per line<textarea value={item.options.join('\n')} maxLength={965} onChange={event =>
            editQuestion(index, { options: event.target.value.split('\n') })}/></label>
          <label>Correct answer<input maxLength={240} value={item.answer} onChange={event => editQuestion(index, { answer: event.target.value })}/></label>
          <label>Hint<textarea maxLength={240} value={item.hint} onChange={event => editQuestion(index, { hint: event.target.value })}/></label>
        </fieldset>)}
        <div className="actions">
          <button type="button" disabled={draft.scenes.length >= 12} onClick={addScene}>Add scene</button>
          <button type="button" onClick={openPreview}>Preview draft</button>
          <button type="button" className="primary" onClick={() => void request('PUT')}>Save draft</button>
        </div>
      </fieldset>}
    </section>
    {preview && <section className="studio-preview">
      <h2>{preview.title} · Draft preview</h2><StoryPlayer key={JSON.stringify(preview)} story={preview} record={false}/>
    </section>}
  </>;
}
