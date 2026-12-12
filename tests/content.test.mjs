import {test} from 'node:test';
import assert from 'node:assert/strict';
import {alphabet,cvc,choices,isCorrect} from '../lib/content.mjs';
test('26 letters and 130 examples',()=>{assert.equal(alphabet.length,26);assert.equal(alphabet.reduce((s,a)=>s+a.words.length,0),130);assert.ok(alphabet.every(a=>a.words.length===5&&a.review==='draft'));assert.equal(alphabet[23].letter,'X');assert.ok(alphabet[23].words.every(w=>w.toLowerCase().includes('x')))});
test('matching choices are distinct and include answer',()=>{for(let i=0;i<26;i++){const c=choices(i);assert.equal(new Set(c).size,3);assert.ok(c.includes(i))}assert.equal(isCorrect('A','a'),true);assert.equal(isCorrect('A','b'),false)});
test('CVC draft examples have three sound symbols',()=>{assert.ok(cvc.every(w=>w.word.length===3&&w.sounds.length===3))});
