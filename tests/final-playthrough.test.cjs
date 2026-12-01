const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');

const legacy=[
 'vn-evelyn-ruth.html',
 'vn-marcus-david.html','vn-marcus-david-ch2.html','vn-marcus-david-ch3.html',
 'vn-marcus-david-ch4.html','vn-marcus-david-ch5.html',
 'vn-daniel-bennett-ch1.html','vn-daniel-sarah-ch3.html'
];
test('How It Works copy has larger headings and explanatory text',()=>{
 const style=read('style.css');
 assert.match(style,/\.step h4 \{ font: 600 14px/);
 assert.match(style,/\.step p \{[^}]+font-size: 16px/);
 assert.match(style,/\.how-title > p:last-child \{[^}]+font-size: 17px/);
 assert.match(read('index.html'),/style\.css\?v=20261201-how-works-readable-v1/);
});
test('Restart has prominent separate confirmable button for each saved character',()=>{
 const game=read('game.js');
 const style=read('game.css');
 assert.match(game,/class="restart-label"/);
 assert.match(game,/RESTART '\+safeText\(role.name.toUpperCase\(\)\)/);
 assert.match(game,/Confirmation required/);
 assert.match(game,/if\(!confirm\('Restart '/);
 assert.match(style,/\.role-restart\{display:flex/);
 assert.match(style,/\.role-restart \.restart-warning\{/);
});
test('chapter introductions are condensed but full contextual paragraphs remain available',()=>{
 const game=read('game.js');
 assert.match(game,/function storyContextHTML\(paragraphs\)/);
 assert.match(game,/<details class="full-story-context">/);
 assert.match(game,/items\.slice\(0,2\)/);
 assert.match(game,/items\.slice\(2\)/);
 assert.ok((game.match(/storyContextHTML\((?:intro|paragraphs|paragraphList|parts)\)/g)||[]).length>=5);
 assert.match(game,/function finalEndingId\(\)/);
 assert.match(read('game.css'),/\.full-story-context summary/);
});
test('all eight shared scenes have between 7 and 15 slides, retaining conditional history',()=>{
 const sandbox={window:{}};
 vm.runInNewContext(read('vn-new-scenes.js'),sandbox);
 const scenes=sandbox.window.PTCNewScenes;
 assert.equal(Object.keys(scenes).length,8);
 for(const [id,scene] of Object.entries(scenes)){
  assert.ok(scene.beats.length>=7&&scene.beats.length<=15,id+' '+scene.beats.length);
  assert.ok(scene.beats.some(b=>b.who==='narrator'),id+' narrator');
  assert.ok(scene.beats.some(b=>b.who!=='narrator'),id+' dialogue');
  assert.ok(scene.beats[0].who==='narrator',id+' opening');
 }
 assert.ok(scenes['evelyn-2'].beats.some(b=>b.choice==='first'));
 assert.ok(scenes['evelyn-3'].beats.some(b=>b.choice==='second'));
 assert.ok(scenes['daniel-5'].beats.some(b=>b.choice==='fourth'));
});
test('eight older dialogue pages have at most fifteen slides, including choice-dependent variants',()=>{
 for(const file of legacy){
  const markup=read(file);
  const script=markup.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script,file+' script found');
  assert.doesNotThrow(()=>new vm.Script(script),file+' JS syntax');
  const a=script.indexOf('const lines='),b=script.indexOf('let index=',a);
  assert.ok(a>=0&&b>a,file+' scene array');
  const prefix=script.slice(a,b);
  for(const [talk,query] of [
   ['explain','?third=pause&fourth=full&rel=-1'],
   ['listen','?third=public&fourth=boundaries&rel=-1'],
   ['explain','?third=behind&fourth=small&rel=2']
  ]){
   const snippet='(function(){const selectedTalk='+JSON.stringify(talk)+';'+prefix+';return lines;})()';
   const lines=vm.runInNewContext(snippet,{URLSearchParams,window:{location:{search:query}}});
   assert.ok(lines.length<=15,file+' '+talk+' '+query+' has '+lines.length+' slides');
   assert.ok(lines.length>=7,file+' too short');
   assert.ok(lines.every(x=>x.text&&x.speaker),file+' text intact');
  }
 }
});
test('bouncing triangle advances all scenes instead of inconsistent visible Next buttons',()=>{
 const shared=read('vn-new.html');
 assert.equal((shared.match(/id="next"/g)||[]).length,1);
 assert.match(shared,/id="next" class="advance-triangle"/);
 assert.match(shared,/@keyframes ptc-caret-bounce/);
 assert.doesNotMatch(shared,/id="next">CONTINUE →/);
 assert.match(shared,/vn-new-scenes\.js\?v=20261201-concise-15-v1/);
 for(const file of legacy){
  const markup=read(file);
  assert.match(markup,/\.tools #next\{display:none!important\}/,file);
  assert.match(markup,/\.caret\{pointer-events:none\}/,file);
  assert.match(markup,/\.dialogue-box,.narration\{cursor:pointer\}/,file);
 }
});
test('the finished quote has a visible return-to-conclusion path back to full epilogue',()=>{
 const html=read('poetic-final.html'),js=read('game.js'),main=read('game.html');
 assert.match(html,/id="return-to-conclusion"/);
 assert.match(html,/returnButton\.hidden=t<9\.7/);
 assert.match(html,/power-to-change-poetic-return/);
 assert.match(js,/event\.source!==frame\.contentWindow/);
 assert.match(js,/power-to-change-poetic-return/);
 assert.match(main,/← Return to conclusion/);
 assert.match(js,/window\.chapterFiveData\?\./);
});
