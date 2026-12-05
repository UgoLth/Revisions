import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import {transform} from 'esbuild';
import {act} from 'react';
const root=new URL('../',import.meta.url);
test('Interface: configure a quiz, pause, complete, review, then finish a six-step case',async()=>{
 const dom=new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>',{url:'http://localhost/'});
 for(const name of ['window','document','HTMLElement','HTMLInputElement','HTMLSelectElement','Event','MouseEvent','localStorage'])Object.defineProperty(globalThis,name,{value:dom.window[name],configurable:true});
 Object.defineProperty(globalThis,'navigator',{value:dom.window.navigator,configurable:true});
 globalThis.IS_REACT_ACT_ENVIRONMENT=true;dom.window.scrollTo=()=>{};
 globalThis.fetch=async url=>({ok:true,json:async()=>JSON.parse(fs.readFileSync(new URL(`public${url}`,root),'utf8'))});
 const source=fs.readFileSync(new URL('src/main.tsx',root),'utf8').replace("import './styles.css';",'').replace("'./engine.mjs'","'../src/engine.mjs'");
 const compiled=await transform(source,{loader:'tsx',format:'esm',jsx:'automatic'});
 fs.mkdirSync(new URL('.test-cache/',root),{recursive:true});fs.writeFileSync(new URL('.test-cache/app.mjs',root),compiled.code);
 await act(async()=>{await import(new URL('.test-cache/app.mjs',root));await new Promise(r=>setTimeout(r,20))});
 const text=()=>document.body.textContent;
 const button=label=>Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()===label);
 const click=async el=>{assert.ok(el,'Expected control to exist');await act(async()=>el.dispatchEvent(new dom.window.MouseEvent('click',{bubbles:true})))};
 assert.match(text(),/Une notion à la fois/);
 assert.equal(document.querySelectorAll('.chapter-card').length,5);
 await click(button('Préparer ma séance'));
 assert.match(text(),/Que veux-tu réviser/);
 const count=document.querySelector('#question-count');await act(async()=>{count.value='5';count.dispatchEvent(new dom.window.Event('change',{bubbles:true}))});
 await click(button('Commencer la séance'));
 assert.match(text(),/Question 1 \/ 5/);
 await click(document.querySelector('.answer input'));
 await click(button('Mettre en pause'));
 assert.match(text(),/Une séance t’attend/);
 assert.ok(JSON.parse(localStorage.getItem('aot5121-v1')).session.items[0].selected.length);
 await click(button('Reprendre'));
 assert.ok(document.querySelector('.answer input:checked'));
 for(let i=0;i<5;i++){
   if(!document.querySelector('.answer input:checked'))await click(document.querySelector('.answer input'));
   await click(button(i===4?'Voir mon résultat':'Continuer'));
 }
 assert.match(text(),/réponses correctes/);
 assert.equal(document.querySelectorAll('.review').length,5);
 let saved=JSON.parse(localStorage.getItem('aot5121-v1'));assert.equal(saved.history.length,1);assert.equal(saved.session,null);
 await click(document.querySelector('nav button:nth-child(3)'));
 assert.equal(document.querySelectorAll('.case-card').length,10);
 await click(button('Commencer le cas'));
 assert.match(text(),/NordColis/);
 for(let i=0;i<6;i++){
   assert.match(text(),new RegExp(`Étape ${i+1} / 6`));
   assert.ok(document.querySelector('.case-update')?.textContent.length>25);
   await click(document.querySelector('.answer input'));
   await click(button(i===5?'Voir mon résultat':'Continuer'));
 }
 saved=JSON.parse(localStorage.getItem('aot5121-v1'));assert.equal(saved.history.length,2);assert.equal(saved.history[0].kind,'case');assert.equal(saved.history[0].total,6);
 await click(document.querySelector('button[aria-label="Réglages et sauvegarde"]'));
 assert.match(text(),/Exporter ma progression/);
 await click(button('Effacer ma progression'));
 assert.ok(document.querySelector('[role="dialog"]'));
 await click(button('Annuler'));
 assert.equal(JSON.parse(localStorage.getItem('aot5121-v1')).history.length,2);
 dom.window.close();
});
