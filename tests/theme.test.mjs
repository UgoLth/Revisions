import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const css=fs.readFileSync(new URL('../src/styles.css',import.meta.url),'utf8');
const colors=Object.fromEntries([...css.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6})/gi)].map(m=>[m[1],m[2]]));
function luminance(hex){const rgb=hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
test('Dark palette keeps body, secondary and status text readable',()=>{
 for(const surface of ['bg','surface','raised']){
  assert.ok(contrast(colors.text,colors[surface])>=7,`Primary text on ${surface}`);
  assert.ok(contrast(colors.muted,colors[surface])>=4.5,`Secondary text on ${surface}`);
  assert.ok(contrast(colors.accent,colors[surface])>=4.5,`Links and focus on ${surface}`);
  assert.ok(contrast(colors.control,colors[surface])>=3,`Input boundary on ${surface}`);
 }
 assert.ok(contrast(colors.good,colors['good-bg'])>=4.5);
 assert.ok(contrast(colors.bad,colors['bad-bg'])>=4.5);
 assert.ok(contrast('#e2e8f5','#14171c')>=7);
 assert.match(css,/color-scheme:\s*dark/);
});
