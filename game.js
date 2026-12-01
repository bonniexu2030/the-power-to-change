/* The Power to Change — Chapters I–III interactive historical fiction.
 * No framework or build step required. Suitable for GitHub Pages.
 * All playable characters, dialogue, and personal scenes are fictional.
 */
'use strict';
// Illustrated dialogue is now the default chapter presentation. Original choices/saves remain unchanged.
const PTC_FULL_ILLUSTRATED = true;

const SAVE_KEY = 'power-to-change-381-days-v1';
const ROLE_SAVE_PREFIX = 'power-to-change-381-days-role-v1-';
const MOTION_KEY = 'power-to-change-animated-text-v1';
const TUTORIAL_KEY = 'power-to-change-381-days-tutorial-v1';
// Respect the reader's accessibility preference initially; they can opt in.
function getTextRevealSetting() {
  try {
    const saved = localStorage.getItem(MOTION_KEY);
    if (saved === 'on') return true;
    if (saved === 'off') return false;
  } catch (error) { /* Storage may be disabled. */ }
  return !window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
let textRevealEnabled = getTextRevealSetting();
const game = {
  evelyn: {
    name: 'Evelyn Brooks', descriptor: 'A working mother', age: '36',
    summary: 'A domestic worker and mother balancing her daughter’s needs with a growing protest.',
    portrait: 'E', color: 'role-evelyn', roleLabel: 'DOMESTIC WORKER · MOTHER',
    stats: { stability: 45, network: 55, contribution: 35 },
    relationships: { ruth: 0, lottie: 0 },
    relationshipNames: { ruth: 'Ruth · daughter', lottie: 'Lottie Mae · neighbor' },
    heading: 'A Promise for Monday', place: 'SUNDAY EVENING · DECEMBER 4, 1955 · EVELYN’S KITCHEN',
    intro: [
      'The kitchen is quiet except for the ticking clock above the stove.',
      'Evelyn sits at the table, counting the money left from her last paycheck. Beside it lies a folded leaflet calling on Montgomery’s Black residents to stay off the buses tomorrow.',
      'Ruth leans over her mother’s shoulder. “Are you going to do it, Mama?”',
      'Evelyn thinks about the Whitmore family, who expect her at work at eight. She thinks about what she wants Ruth to grow up believing. Earlier, Lottie Mae offered to ask whether a neighbor could give her a ride, but nothing was certain.',
      'Ruth asks again. Evelyn folds the leaflet carefully. “I haven’t decided yet, baby.”'
    ],
    prompt: 'How will Evelyn get to work on Monday?',
    choices: [
      { id:'walk', label:'Walk to work, even if it means arriving tired or late.', delta:{stability:-12,network:0,contribution:15}, relation:{ruth:1},
        result:'Before sunrise, Evelyn sets out on foot. Every block makes the meaning of the leaflet more real. By the time she reaches work, she is tired and anxious about what her employer might say. Ruth will remember that her mother walked.',
        toast:'Personal Stability under pressure · Movement Contribution grew',
        memory:'You chose to walk rather than use the bus.' },
      { id:'ride', label:'Ask Lottie Mae to help arrange a ride.', delta:{stability:-3,network:12,contribution:10}, relation:{lottie:1},
        result:'Evelyn asks Lottie Mae for help. A ride may be possible, but it depends on neighbors with their own jobs and responsibilities. Evelyn feels grateful—and a little uneasy about how much she is asking. Lottie promises they will try to make it work.',
        toast:'Support Network strengthened · Movement Contribution grew',
        memory:'You turned to Lottie Mae and the neighborhood ride network.' },
      { id:'bus', label:'Ride the bus because the family needs the paycheck.', delta:{stability:10,network:-3,contribution:-8}, relation:{},
        result:'Evelyn leaves for work knowing her wages are more secure today. She agrees with the protest, but she cannot afford to miss a shift. When Ruth asks why she rode, Evelyn explains that supporting change and protecting a family can sometimes pull a person in different directions.',
        toast:'Personal Stability protected · Movement Contribution shifted',
        memory:'You protected your paycheck by riding the bus.' }
    ],
    end: ['By evening, word of the one-day protest has spread across Montgomery. The community has begun something larger than a single morning without buses.',
      'Ruth studies the leaflet on the table. Evelyn still does not know how she will get to work tomorrow.'],
    next:'A delayed ride, an impatient employer, and a new responsibility to the neighborhood'
  },
  marcus: {
    name:'Marcus Ellis', descriptor:'A college student', age:'20',
    summary:'An Alabama State College student weighing his future as a teacher against the demands of activism.',
    portrait:'M', color:'role-marcus', roleLabel:'COLLEGE STUDENT · FUTURE TEACHER',
    stats:{stability:65,network:50,contribution:30},
    relationships:{mother:0,david:0},
    relationshipNames:{mother:'Mrs. Ellis · mother',david:'David · friend'},
    heading:'Words That Travel', place:'SATURDAY · DECEMBER 3, 1955 · NEAR ALABAMA STATE COLLEGE',
    intro:[
      'Marcus is halfway through his reading when David appears at the door with a stack of papers.',
      '“They’re asking people not to ride the buses Monday,” David says, placing a leaflet on the desk. “We could help get the word out.”',
      'Marcus studies the page. His mother has worked hard to help him stay in college; she reminds him that education can open doors that were closed to her.',
      'But what good is preparing to teach the next generation, Marcus wonders, if he accepts the same injustices that limit their future?',
      'David gathers the papers. “Are you coming?”'
    ],
    prompt:'How will Marcus respond to David?',
    choices:[
      {id:'public',label:'Help distribute leaflets openly in the community.',delta:{stability:-8,network:7,contribution:16},relation:{david:1},
        result:'Marcus joins David in spreading the word. The work is urgent, sometimes uncomfortable, and much less glamorous than he imagined. People begin to recognize him as someone willing to help.',
        toast:'Movement Contribution grew · David’s trust strengthened',
        memory:'You helped distribute boycott information publicly.'},
      {id:'quiet',label:'Help prepare and distribute information discreetly.',delta:{stability:-4,network:10,contribution:10},relation:{david:1},
        result:'Marcus offers to organize the papers and help behind the scenes. He stays busy longer than planned, but David appreciates the practical work. Marcus begins to learn how coordination turns a plan into collective action.',
        toast:'Support Network strengthened · Movement Contribution grew',
        memory:'You contributed discreetly behind the scenes.'},
      {id:'study',label:'Protect your study time and avoid joining the effort for now.',delta:{stability:8,network:-3,contribution:-5},relation:{david:-1},
        result:'Marcus returns to his coursework, aware that David is disappointed. He tells himself that college matters, too. Yet the leaflet remains on his desk, and he suspects the question will return.',
        toast:'Personal Stability protected · Relationship with David changed',
        memory:'You prioritized schoolwork and stepped back for now.'}
    ],
    end:['By Monday evening, the first boycott has drawn widespread participation. At a mass meeting, residents decide to continue.',
      'Marcus looks again at the leaflet David brought. He had thought the question was about one day; now it feels much bigger.'],
    next:'Ride schedules, community responsibilities, and tensions between organizing and school'
  },
  daniel: {
    name:'Daniel Carter', descriptor:'A store employee', age:'27',
    summary:'A white hardware-store employee beginning to question the segregation he grew up accepting.',
    portrait:'D', color:'role-daniel', roleLabel:'HARDWARE-STORE EMPLOYEE',
    stats:{stability:75,network:40,contribution:20},
    relationships:{sarah:0,bennett:0},
    relationshipNames:{sarah:'Sarah · wife',bennett:'Mr. Bennett · employer'},
    heading:'Business as Usual',place:'SATURDAY AFTERNOON · DECEMBER 3, 1955 · BENNETT’S HARDWARE',
    intro:[
      'Daniel is arranging a shelf of tools when Thomas Reed enters the shop. They recognize each other, though their conversations rarely go beyond the weather and the price of nails.',
      'The newspaper on the counter carries news of Rosa Parks’s arrest.',
      'Mr. Bennett folds the paper. “All this fuss about the buses. People ought to leave well enough alone.” Thomas places his purchase on the counter without answering.',
      'Daniel has heard remarks like this all his life. He has seldom asked himself why Montgomery works the way it does. Now the silence feels heavy.',
      'Bennett turns to him. “Don’t you agree?” Daniel thinks about the promotion his employer mentioned last month. Then he looks at Thomas.'
    ],
    prompt:'What does Daniel say?',
    choices:[
      {id:'agree',label:'Agree with Mr. Bennett to avoid workplace conflict.',delta:{stability:8,network:-2,contribution:-4},relation:{bennett:1},
        result:'Bennett nods, satisfied. Daniel finishes the sale as usual, but the memory of Thomas’s silence lingers. Keeping the peace seems simple until he wonders whose peace he is preserving.',
        toast:'Personal Stability protected · Bennett’s confidence increased',
        memory:'You agreed with your employer’s dismissal of the protest.'},
      {id:'silent',label:'Finish the purchase without responding.',delta:{stability:4,network:0,contribution:0},relation:{},
        result:'Daniel rings up the purchase and says nothing. Thomas collects his change and leaves. The exchange ends quietly, but Daniel cannot tell himself that his silence erased what was said.',
        toast:'Personal Stability remained steady · Your silence was remembered',
        memory:'You stayed silent while your employer spoke.'},
      {id:'question',label:'Question why the customers’ concerns are being dismissed.',delta:{stability:-8,network:3,contribution:8},relation:{bennett:-1},
        result:'“I don’t know,” Daniel says. “Maybe there’s a reason they’re protesting.” Bennett studies him for a moment before turning away. Daniel has not changed his employer’s mind; he has only made his own uncertainty visible.',
        toast:'Personal Stability under pressure · Relationship with Bennett changed',
        memory:'You questioned your employer’s dismissal of the boycott.'}
    ],
    end:['News of Monday’s boycott reaches the hardware store. Bennett expects things to return to normal the next day.',
      'Daniel is no longer so sure. Something beyond the familiar routine of the store has begun to change.'],
    next:'A customer seeking carpool supplies, difficult choices at work, and tension with Bennett'
  }
};


/* Narrative refinements from the chapter review; choices and saves unchanged. */
game.evelyn.intro=[
 'The kitchen is quiet except for the ticking clock above the stove.',
 'Evelyn counts what remains of her last paycheck. Beside it lies a leaflet asking Black residents of Montgomery to stay off the buses tomorrow.',
 'Ruth leans across the table. “Mama, what happens if you don’t ride?”',
 '“I have to get to work somehow,” Evelyn says. “Mrs. Whitmore expects me at eight.”',
 '“But the lady on the bus was arrested because something wasn’t fair, wasn’t she?” Ruth asks. Evelyn has always wanted Ruth to ask questions, but some answers are frightening.',
 'Lottie Mae has offered to look for a neighbor who can give Evelyn a ride. Nothing is certain. Ruth watches her mother. “What are you going to do?”'
];
game.marcus.intro=[
 'Marcus is halfway through his reading when David appears at the door with a stack of papers.',
 '“I thought you’d married your textbooks,” David teases. Marcus grins. “Someone has to pass these classes. You’ll thank me when I’m teaching yours.”',
 'David places a leaflet on the desk. “They’re asking people not to ride the buses Monday. We could help get the word out.”',
 'Marcus studies the paper. His mother worked hard to help him attend Alabama State College. Teaching could give him a future that once seemed out of reach.',
 '“Your mother will want you studying,” David says, more seriously. “I know,” Marcus answers. “But what kind of world am I studying to teach in?”',
 'David gathers the leaflets. “Well? Are you coming?”'
];
game.daniel.intro=[
 'Daniel is arranging tools when Thomas Reed enters the shop. They recognize each other, though they rarely talk beyond the weather and the price of nails.',
 'The newspaper on the counter carries news of Rosa Parks’s arrest. Daniel has grown up accepting segregated buses and businesses as ordinary parts of Montgomery life.',
 'Mr. Bennett folds the paper. “All this fuss about the buses. People ought to leave well enough alone.” Thomas places his purchase on the counter without answering.',
 'Daniel almost nods out of habit. Yet Thomas is standing right there, and Bennett speaks as if Thomas has no reason to object. That contradiction unsettles Daniel.',
 'Bennett turns to him. “Don’t you agree?” Daniel thinks of the promotion his employer mentioned last month. Then he looks at Thomas.'
];
game.evelyn.end=[
 'Across Montgomery, word spreads that the first boycott day drew an extraordinary response. Evelyn hears that residents have gathered at Holt Street Baptist Church.',
 'Ruth watches her mother put away the leaflet. She has more questions now than she did yesterday.'
];
game.marcus.end=[
 'By evening, news reaches Marcus that a crowd has filled the mass meeting at Holt Street Baptist Church. The first day has become something much larger.',
 'David looks at Marcus as though he expects him to understand. Whatever Marcus decided earlier, the question of what comes next is not going away.'
];
game.daniel.end=[
 'By Monday evening, Bennett has heard that many residents stayed off the buses and that a mass meeting has supported continuing the protest.',
 'Daniel notices how easily his employer dismisses the people affected. Whether Daniel spoke up or stayed quiet, he has begun paying attention to things he once accepted.'
];
function chapterOneClosingParagraph(){
 const choice=state?.choices?.ch1,role=state?.role;
 if(role==='evelyn'){
   if(choice==='walk')return '“Were you afraid?” Ruth asks. Evelyn explains that being frightened and making a choice are not always opposites.';
   if(choice==='ride')return 'Ruth asks whether Lottie Mae can take them tomorrow. Evelyn explains that neighbors have needs of their own, and helping takes planning.';
   return '“Does riding mean we don’t care?” Ruth asks. “No, baby,” Evelyn says. “It means I have to protect you, too. That doesn’t make the unfairness right.”';
 }
 if(role==='marcus'){
   if(choice==='public')return 'David jokes that Marcus is becoming a familiar face in the neighborhood. Marcus laughs, then admits he is worried about finding time for school.';
   if(choice==='quiet')return '“You always notice the details,” David says appreciatively. Marcus begins to realize that details may matter more than applause.';
   return 'David is disappointed but leaves another leaflet on Marcus’s desk. “In case you change your mind,” he says.';
 }
 if(choice==='agree')return 'Daniel remembers agreeing with Bennett. Thomas never argued; the silence troubles him now.';
 if(choice==='question')return 'Mr. Bennett’s suspicious glance follows Daniel home. Questioning a familiar rule felt uncomfortable, but so did pretending it was beyond question.';
 return 'Daniel remembers Thomas’s expression. Saying nothing had felt neutral; he is beginning to wonder whom his silence served.';
}

const app = document.getElementById('app');
const journal = document.getElementById('journal');
const journalContent = document.getElementById('journal-content');
const archive = document.getElementById('archive');
const toast = document.getElementById('toast');
const journalButton = document.getElementById('open-journal');
const characterSwitchButton = document.getElementById('change-character');
let toastTimer;
let stopActiveNarration = null;
let state = readSavedState();
let screen = state ? state.screen : 'cover';
function currentChapter(){return state && state.chapter===5?5:state && state.chapter===4?4:state && state.chapter===3?3:state && state.chapter===2?2:1;}

function safeText(text){return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');}

function validStoryState(saved, role){
 return !!(saved&&saved.version===1&&game[saved.role]&&(!role||saved.role===role)
   &&['scene','result','ending'].includes(saved.screen)
   &&saved.stats&&saved.relationships&&saved.choices);
}
function readRoleSave(role){
 if(!game[role])return null;
 try {
  const saved=JSON.parse(localStorage.getItem(ROLE_SAVE_PREFIX+role));
  return validStoryState(saved,role)?saved:null;
 }catch(error){return null;}
}
function readSavedState(){
 try{
  const saved=JSON.parse(localStorage.getItem(SAVE_KEY));
  if(!validStoryState(saved))return null;
  // Migrate the original one-character save without changing its contents.
  if(!readRoleSave(saved.role))
    localStorage.setItem(ROLE_SAVE_PREFIX+saved.role,JSON.stringify(saved));
  return saved;
 }catch(error){return null;}
}
function store(){
 if(!state)return;
 // A cover or role selector is not a playable save screen.
 if(['scene','result','ending'].includes(screen))state.screen=screen;
 try{
  const saved=JSON.stringify(state);
  localStorage.setItem(SAVE_KEY,saved);
  localStorage.setItem(ROLE_SAVE_PREFIX+state.role,saved);
 }catch(error){/* Browser storage may be disabled. */}
}
function switchCharacter(){
 if(state)store();
 if(document.getElementById('journal').open)document.getElementById('journal').close();
 state=null;
 screen='roles';
 render();
}
/* First-time orientation is deliberately separate from gameplay state.
 * Existing saved characters resume without interruption, and no tutorial
 * action modifies the character's statistics, choices, or saved screen.
 */
let tutorialEntryMode=null;
function hasSeenTutorial(){
 try{return localStorage.getItem(TUTORIAL_KEY)==='seen';}catch(error){return false;}
}
function hasAnySavedRole(){
 return ['evelyn','marcus','daniel'].some(role=>!!readRoleSave(role));
}
function needFirstRunTutorial(){
 return !hasSeenTutorial()&&!state&&!hasAnySavedRole();
}
function openGameTutorial(onboarding=false){
 const dialog=document.getElementById('game-tutorial-dialog');
 const frame=document.getElementById('game-tutorial-frame');
 if(!dialog||!frame||dialog.open)return;
 tutorialEntryMode=onboarding?'onboarding':'replay';
 frame.src='preview/tutorial-onboarding.html?embed=1&v=20261123-tutorial-v1';
 dialog.showModal();
 document.getElementById('game-tutorial-close').focus({preventScroll:true});
}
function finishGameTutorial(){
 const mode=tutorialEntryMode;
 tutorialEntryMode=null;
 const frame=document.getElementById('game-tutorial-frame');
 if(frame)frame.removeAttribute('src');
 if(mode==='onboarding'){
   try{localStorage.setItem(TUTORIAL_KEY,'seen');}catch(error){}
   if(!state){screen='roles';render();}
 }
}
function openStoryWithTutorial(){
 if(needFirstRunTutorial()){openGameTutorial(true);return;}
 screen=state?state.screen:'roles';render();
}
const gameTutorialDialog=document.getElementById('game-tutorial-dialog');
if(gameTutorialDialog){
 document.getElementById('game-tutorial-close').addEventListener('click',()=>gameTutorialDialog.close());
 document.getElementById('help-tutorial').addEventListener('click',()=>openGameTutorial(false));
 gameTutorialDialog.addEventListener('close',finishGameTutorial);
 window.addEventListener('message',event=>{
   const frame=document.getElementById('game-tutorial-frame');
   if(event.origin!==window.location.origin||!frame||event.source!==frame.contentWindow)return;
   if(event.data?.type!=='power-to-change-tutorial')return;
   if(!['complete','skip'].includes(event.data.action))return;
   if(gameTutorialDialog.open)gameTutorialDialog.close();
 });
}

function clamp(n,min,max){return Math.min(max,Math.max(min,n));}
function roleData(){return state?game[state.role]:null;}
function scrollTop(){window.scrollTo({top:0,behavior:'instant'});}
function render(){
  // Cleanly stop an ongoing text reveal before switching story pages.
  if (stopActiveNarration) { stopActiveNarration(); stopActiveNarration = null; }
  journalButton.hidden=!state||screen==='roles';
  characterSwitchButton.hidden=!state||screen==='roles';
  if(screen==='cover')renderCover();
  else if(screen==='roles')renderRoles();
  else if(screen==='scene')currentChapter()===5?renderSceneChapter5():currentChapter()===4?renderSceneChapter4():currentChapter()===3?renderSceneChapter3():currentChapter()===2?renderSceneChapter2():renderScene();
  else if(screen==='result')currentChapter()===5?renderResultChapter5():currentChapter()===4?renderResultChapter4():currentChapter()===3?renderResultChapter3():currentChapter()===2?renderResultChapter2():renderResult();
  else if(screen==='ending')currentChapter()===5?renderEndingChapter5():currentChapter()===4?renderEndingChapter4():currentChapter()===3?renderEndingChapter3():currentChapter()===2?renderEndingChapter2():renderEnding();
  else{screen='cover';renderCover();}
  if(state)renderJournal();
  if(window.GameplayExtras)window.GameplayExtras.render(state,screen,store);
  if(PTC_FULL_ILLUSTRATED)prepareIllustratedPresentation();
  scrollTop();
}
/* A quick, cinematic typewriter effect for story passages.
 * Animates only the visual text; never writes HTML or requires a game choice to wait.
 * The Skip button reveals all paragraphs instantly. Reduced-motion users see full text.
 */
function revealStoryText(paragraphSelector, lockedSelector) {
  if (PTC_FULL_ILLUSTRATED && screen === 'scene') return; // Dialogue lives in the illustrated scene instead.
  const paragraphs = Array.from(app.querySelectorAll(paragraphSelector));
  if (!paragraphs.length) return;
  // Text motion can be enabled or disabled by the reader at any time.
  if (!textRevealEnabled) return;

  const gatedElements = Array.from(app.querySelectorAll(lockedSelector));
  const fullTexts = paragraphs.map(p => p.textContent);
  const glyphs = fullTexts.map(text => Array.from(text));
  // Reserve the final paragraph sizes to prevent the page jumping as words are revealed.
  paragraphs.forEach((p, i) => {
    p.style.minHeight = `${Math.ceil(p.getBoundingClientRect().height)}px`;
    p.setAttribute('aria-label', fullTexts[i]);
    p.setAttribute('aria-live', 'off');
    p.textContent = '';
    p.classList.add('typing-pending');
  });
  gatedElements.forEach(el => { el.hidden = true; });

  const skip = document.createElement('button');
  skip.type = 'button';
  skip.className = 'reading-skip';
  skip.textContent = 'Show all text ↗';
  skip.setAttribute('aria-label', 'Skip the text animation and show the complete scene');
  const placeTime = app.querySelector('.place-time');
  if (placeTime) placeTime.insertAdjacentElement('afterend', skip);

  let cancelled = false;
  let frameId = null;
  let delayId = null;
  let current = 0;
  let startTime = null;
  const millisecondsPerCharacter = 17; // Visible but skippable cinematic reveal.
  const betweenParagraphsMs = 220;

  const stop = () => {
    cancelled = true;
    if (frameId !== null) cancelAnimationFrame(frameId);
    if (delayId !== null) clearTimeout(delayId);
  };
  stopActiveNarration = stop;

  const finish = (wasSkipped = false) => {
    if (cancelled) return;
    stop();
    paragraphs.forEach((p, i) => {
      p.textContent = fullTexts[i];
      p.classList.remove('typing-pending', 'typing-active');
      p.style.minHeight = '';
      p.removeAttribute('aria-label');
      p.removeAttribute('aria-live');
    });
    skip.remove();
    gatedElements.forEach(el => {
      if(el.id==='ch4-choice-area' && !state?.ch4caseOpened) return;
      el.hidden = false;
      el.classList.add('reading-unlocked');
    });
    stopActiveNarration = null;
    if (wasSkipped) {
      const firstChoice = gatedElements.flatMap(el => [...el.querySelectorAll('button')])[0];
      if (firstChoice) firstChoice.focus({ preventScroll: true });
    }
  };

  skip.addEventListener('click', () => finish(true));

  function animateParagraph(timestamp) {
    if (cancelled) return;
    if (startTime === null) startTime = timestamp;
    const count = Math.min(glyphs[current].length, Math.floor((timestamp - startTime) / millisecondsPerCharacter));
    paragraphs[current].textContent = glyphs[current].slice(0, count).join('');
    if (count < glyphs[current].length) {
      frameId = requestAnimationFrame(animateParagraph);
    } else {
      paragraphs[current].classList.remove('typing-active');
      paragraphs[current].classList.add('typing-complete');
      current += 1;
      if (current < paragraphs.length) {
        delayId = setTimeout(startParagraph, betweenParagraphsMs);
      } else {
        finish();
      }
    }
  }

  function startParagraph() {
    if (cancelled) return;
    paragraphs[current].classList.remove('typing-pending');
    paragraphs[current].classList.add('typing-active');
    startTime = null;
    frameId = requestAnimationFrame(animateParagraph);
  }
  startParagraph();
}

/* Illustrated chapters already show the action visually. Keep their text
 * introduction brief by default, with all the original relational callbacks
 * and context available to any reader who wants the full written version. */
function storyContextHTML(paragraphs){
 const items=paragraphs.filter(Boolean);
 const rendered=items.slice(0,2).map(p=>'<p>'+safeText(p)+'</p>').join('');
 if(items.length<=2)return rendered;
 const remainder=items.slice(2).map(p=>'<p>'+safeText(p)+'</p>').join('');
 return rendered+'<details class="full-story-context"><summary>Read full character context and earlier choices</summary>'+
  '<div class="full-story-context-content">'+remainder+'</div></details>';
}
function makeButton(label,handler,classes='btn btn-primary'){
  const button=document.createElement('button');button.type='button';button.className=classes;button.textContent=label;button.addEventListener('click',handler);return button;
}
function renderCover(){
 app.innerHTML=`<div class="chapter-cover"><section class="cover-copy"><p class="eyebrow">BOOK ONE · THE MONTGOMERY BUS BOYCOTT</p><h1 class="hero-title">381 <em>Days.</em></h1><p class="lede">One city. Three lives. A movement that changes history.</p><p class="lede">Step into Montgomery in December 1955. Your choices shape a person's relationships, security, and place in a larger struggle—but history was never made by one person alone.</p><div class="cover-actions" id="cover-actions"></div><p class="disclaimer">Historical fiction: playable characters and dialogue are invented. Major events and historical documents are drawn from the documented Montgomery Bus Boycott. All five chapters are playable. Your decisions shape your character's story, while documented history remains unchanged.</p></section><div class="collage" aria-hidden="true"><div class="collage-sheet"><p class="date">MONTGOMERY · 1955</p><div class="big-type">THE<br>LONG<br>WALK</div></div><div class="collage-polaroid"><div class="polaroid-illustration"></div><span class="polaroid-caption">ORDINARY DAYS. EXTRAORDINARY DECISIONS.</span></div><div class="collage-note"><p>What would<br>you have<br>done?</p></div><div class="tape"></div><div class="round-seal">FILE<br>NO. 01</div></div></div>`;
 const actions=document.getElementById('cover-actions');
 actions.append(makeButton(state?'Continue your story →':'Open the story →',openStoryWithTutorial));
 if(state)actions.append(makeButton('Choose another character →',switchCharacter,'btn btn-secondary'));
}
function renderRoles(){
 app.innerHTML='<div class="page-heading"><p class="eyebrow">ARCHIVE / CHARACTER FILES</p><h1>Choose your perspective.</h1><p>Three people, one historical movement. Their circumstances, obligations, and freedoms are not the same.</p></div><div id="role-list" class="roles"></div><p class="disclaimer">You can change characters at any point. Each character’s progress is saved separately in this browser. Use Restart to begin a saved story again from Chapter I.</p>';
 const list=document.getElementById('role-list');
 for(const [id,role] of Object.entries(game)){
  const saved=readRoleSave(id);
  const slot=document.createElement('div');slot.className='role-slot';
  const button=document.createElement('button');button.type='button';button.className='role-card';
  const action=saved?'RESUME · CHAPTER '+(saved.chapter||1):'BEGIN THIS STORY';
  button.innerHTML=`<div class="role-art ${role.color}"><div class="role-shape"></div><span>${role.portrait}</span></div><div class="role-body"><span class="role-index">CHARACTER FILE / ${id==='evelyn'?'01':id==='marcus'?'02':'03'}</span><h2>${safeText(role.name)}</h2><p>${safeText(role.summary)}</p></div><div class="role-select"><span>${action}</span><span>↗</span></div>`;
  const portraitSource=window.PTCArtwork&&window.PTCArtwork.portraits&&window.PTCArtwork.portraits[id];
  if(portraitSource){
    const art=button.querySelector('.role-art');
    art.innerHTML='';
    const img=document.createElement('img');img.className='role-card-portrait';
    img.src=portraitSource;img.alt='Portrait of '+role.name;img.decoding='async';
    art.append(img);
  }
  button.addEventListener('click',()=>startRole(id));
  slot.append(button);
  if(saved){
   const restart=document.createElement('button');
   restart.type='button';restart.className='role-restart';
   restart.innerHTML='<span class="restart-icon" aria-hidden="true">↺</span><span class="restart-label">RESTART '+safeText(role.name.toUpperCase())+' FROM CHAPTER I</span><span class="restart-warning">Resets saved choices · Confirmation required</span>';
   restart.addEventListener('click',()=>restartRole(id));
   slot.append(restart);
  }
  list.append(slot);
 }
}
function startRole(id){
 const data=game[id];if(!data)return;
 state=readRoleSave(id)||{version:1,chapter:1,role:id,stats:{...data.stats},relationships:{...data.relationships},choices:{},screen:'scene'};
 screen=state.screen||'scene';store();render();
}
function restartRole(id){
 const data=game[id];if(!data)return;
 if(!confirm('Restart '+data.name+' from Chapter I? Only this character’s saved decisions and progress will be replaced.'))return;
 try{localStorage.removeItem(ROLE_SAVE_PREFIX+id)}catch(error){}
 state={version:1,chapter:1,role:id,stats:{...data.stats},relationships:{...data.relationships},choices:{},screen:'scene'};
 screen='scene';store();render();
}

function storyLayout(kind){
 const role=roleData(),ch=currentChapter();
 const part={1:'PART I · THE FIRST STEP',2:'PART II · THE LONG WALK',3:'PART III · THE PRICE OF STANDING UP',4:'PART IV · HOPE IS NOT THE END',5:'PART V · WHAT COMES AFTER VICTORY?'}[ch];
 const sourceName={1:'THE 1955 BOYCOTT LEAFLET',2:'CARPOOL INSTRUCTIONS',3:'JANUARY 1956 · NEWS REPORT',4:'BROWDER v. GAYLE',5:'THE BOYCOTT ENDS'}[ch];
 const timeline={
  1:'<strong>DEC 1</strong> · ROSA PARKS ARRESTED<br><strong>DEC 5</strong> · FIRST BOYCOTT DAY<br><strong>DEC 5</strong> · MASS MEETING',
  2:'<strong>DEC 8</strong> · MIA PLANS CARPOOL<br><strong>DEC 13</strong> · CARPOOL BEGINS<br><strong>JAN 1956</strong> · BOYCOTT CONTINUES',
  3:'<strong>JAN 30</strong> · KING HOME BOMBED<br><strong>FEB 21</strong> · BOYCOTT INDICTMENTS<br><strong>MAR 22</strong> · KING CONVICTED',
  4:'<strong>MAY 11</strong> · WOMEN TESTIFY<br><strong>JUN 5</strong> · FEDERAL COURT RULING<br><strong>NOV 13</strong> · SUPREME COURT AFFIRMS',
  5:'<strong>DEC 19</strong> · INTEGRATED BUS GUIDANCE<br><strong>DEC 20</strong> · BOYCOTT ENDS<br><strong>DEC 21</strong> · INTEGRATED SERVICE BEGINS'
 }[ch];
 const secondArchive=ch===3?'<button class="archive-ticket" id="open-trial" type="button" aria-label="Examine historical indictment and criminal trial"><span class="file-icon">▤</span><h3>Courthouse records</h3><p>DOCUMENT NO. 04<br>INDICTMENT & MARCH TRIAL<br>CLICK TO EXAMINE ↗</p></button>':'';
 app.innerHTML='<div class="chapter-head"><span class="small-caps">'+part+'</span><div class="chapter-tools"><span class="chapter-progress">0'+ch+' / 05 CHAPTERS</span><button type="button" class="reading-toggle" id="reading-toggle" aria-pressed="'+textRevealEnabled+'">'+(textRevealEnabled?'TEXT REVEAL: ON':'TEXT REVEAL: OFF')+'</button></div></div>'+
  '<div class="chapter-grid"><article class="book-page"><div class="book-content" id="scene-body"></div></article><aside class="chapter-side"><div class="sidebar-card"><p class="side-label">CHARACTER FILE</p><h2>'+safeText(role.name)+'</h2><p>'+safeText(role.roleLabel)+'<br>AGE '+safeText(role.age)+'</p><p style="margin-top:15px">Your decisions shape this fictional life. Open your journal to see what changed.</p></div>'+
  '<button class="archive-ticket" id="open-archive" type="button" aria-label="Examine a historical document"><span class="file-icon">▤</span><h3>Found in the archive</h3><p>DOCUMENT NO. 0'+(ch===5?6:ch===3?3:ch)+'<br>'+sourceName+'<br>CLICK TO EXAMINE ↗</p></button>'+secondArchive+
  '<div class="side-timeline">'+timeline+'</div></aside></div>';
 document.getElementById('open-archive').addEventListener('click',()=>{
   const dialogId=ch===5?'victory':ch===4?'casefile':ch===3?'bombing':ch===2?'carpool':'archive';
   document.getElementById(dialogId).showModal();
   if(ch===5)state.ch5documentOpened=true;
   else if(ch===4)state.ch4caseOpened=true;
   else if(ch===3)state.bombingOpened=true;
   else if(ch===2)state.carpoolOpened=true;
   else state.documentsOpened=true;
   store();renderJournal();
 });
 if(ch===3)document.getElementById('open-trial').addEventListener('click',()=>{
    document.getElementById('trial').showModal();state.trialOpened=true;store();renderJournal();
 });
 if(ch===4){
  const archiveButton=document.getElementById('open-archive');
  archiveButton.classList.add('casefile-ticket');
  archiveButton.setAttribute('aria-label','Open the Browder v Gayle courthouse file');
 }
 document.getElementById('reading-toggle').addEventListener('click',()=>{
    textRevealEnabled=!textRevealEnabled;
    try{localStorage.setItem(MOTION_KEY,textRevealEnabled?'on':'off')}catch(error){}
    render();
 });
 return document.getElementById('scene-body');
}
function renderScene(){
 const data=roleData(),body=storyLayout();
 const isMarcus=state.role==='marcus';
 const isDaniel=state.role==='daniel';
 const intro=isMarcus?[
   'David brings boycott leaflets to Marcus’s room on December 3, 1955. Their conversation asks what each of them can contribute—and what each might risk.',
   'Marcus wants to become a teacher. His mother has sacrificed to help him attend college, and he knows his decisions may affect more than himself.'
 ]:isDaniel?[
   'A newspaper at Bennett’s Hardware reports Rosa Parks’s arrest. Customer Thomas Reed arrives as Daniel’s employer talks about the planned bus protest in front of them.',
   'Daniel has been promised the possibility of a promotion. His response will reveal how he handles the pressure to conform—and whose concerns are being dismissed.'
 ]:data.intro;
 const illustrated=isMarcus?
   '<section class="vn-entry"><p class="chapter-eyebrow">ILLUSTRATED SCENE · DECEMBER 3, 1955</p><h3>Words That Travel · Marcus and David</h3><p>Experience their conversation before deciding how Marcus will respond to the boycott.</p><button type="button" id="open-marcus-vn" class="btn btn-secondary">Replay illustrated conversation ↗</button><span class="vn-entry-status" id="marcus-vn-status">'+(state.ch1vnSeen?'✓ Conversation experienced':'Optional replay · Skip is available inside the scene')+'</span></section>':
 isDaniel?
   '<section class="vn-entry"><p class="chapter-eyebrow">ILLUSTRATED SCENE · DECEMBER 3, 1955</p><h3>Business as Usual · Daniel and Mr. Bennett</h3><p>Watch their conversation at the hardware store while Thomas Reed is present, then decide how Daniel responds to his employer.</p><button type="button" id="open-daniel-ch1-vn" class="btn btn-secondary">Replay illustrated conversation ↗</button><span class="vn-entry-status" id="daniel-ch1-vn-status">'+(state.ch1danielvnSeen?'✓ Conversation experienced':'Skip is available inside the scene')+'</span></section>':'';
 body.innerHTML=`<p class="chapter-eyebrow">DECEMBER 1955 · A STORY IN FIVE CHAPTERS</p><h1>${safeText(data.heading)}</h1><p class="place-time">${safeText(data.place)}</p><div class="story-prose">${storyContextHTML(intro)}</div>${illustrated}<section class="prompt"><h2>${safeText(data.prompt)}</h2><div class="choice-list" id="choices"></div><p class="mini-note">There is no perfect answer. The journal tracks circumstances, not morality.</p></section>`;
 const list=body.querySelector('#choices');
 data.choices.forEach((choice,index)=>{
  const b=document.createElement('button');b.type='button';b.className='choice';b.innerHTML=`<span class="choice-number">${String.fromCharCode(65+index)}</span><span>${safeText(choice.label)}</span>`;
  b.addEventListener('click',()=>choose(choice.id));list.append(b);
 });
 if(isMarcus){
  body.querySelector('#open-marcus-vn').addEventListener('click',openMarcusDavidScene);
  if(!PTC_FULL_ILLUSTRATED && !state.ch1vnOffered){
   state.ch1vnOffered=true;store();
   // Wait until the full page is rendered; auto-open only once per playthrough.
   Promise.resolve().then(()=>{if(state&&state.role==='marcus'&&currentChapter()===1&&screen==='scene')openMarcusDavidScene();});
  }
 }else if(isDaniel){
   body.querySelector('#open-daniel-ch1-vn').addEventListener('click',openDanielBennettScene);
   if(!PTC_FULL_ILLUSTRATED && !state.ch1danielvnOffered){
     state.ch1danielvnOffered=true;store();
     Promise.resolve().then(()=>{if(state&&state.role==='daniel'&&currentChapter()===1&&screen==='scene')openDanielBennettScene();});
   }
 }else revealStoryText('.story-prose p', '.prompt');
}
function choose(choiceId){
 if(!state||screen!=='scene'||state.choices.ch1)return;
 const choice=roleData().choices.find(c=>c.id===choiceId);if(!choice)return;
 state.choices.ch1=choiceId;
 for(const [key,n] of Object.entries(choice.delta))state.stats[key]=clamp(state.stats[key]+n,0,100);
 for(const [key,n] of Object.entries(choice.relation))state.relationships[key]=clamp((state.relationships[key]||0)+n,-2,2);
 screen='result';store();render();showToast(choice.toast);
}
function renderResult(){
 const data=roleData();const selected=data.choices.find(c=>c.id===state.choices.ch1);
 if(!selected){screen='scene';render();return;}
 const body=storyLayout();
 body.innerHTML=`<p class="chapter-eyebrow">YOUR DECISION / DECEMBER 1955</p><h1>The choice is made.</h1><p class="place-time">${safeText(data.name.toUpperCase())} · CHAPTER I</p><div class="story-prose"><p>${safeText(selected.label)}</p></div><div class="consequence"><span class="label">WHAT HAPPENS NEXT</span><p>${safeText(selected.result)}</p></div><p class="insight">Your journal has recorded this decision and any changes in security, relationships, or contribution. These measures describe circumstances—not whether you are a good person.</p><div class="scene-actions" id="continue-actions"></div>`;
 body.querySelector('#continue-actions').append(makeButton('Continue the chapter →',()=>{screen='ending';store();render()}));
  revealStoryText('.story-prose p, .consequence p', '.insight, .scene-actions');
}
function renderEnding(){
 const data=roleData();const chosen=data.choices.find(c=>c.id===state.choices.ch1);
 if(!chosen){screen='scene';render();return;}
 const body=storyLayout();
 body.innerHTML=`<p class="chapter-eyebrow">DECEMBER 5, 1955 · MONDAY EVENING</p><h1>One Day Becomes Something More.</h1><p class="place-time">END OF CHAPTER I</p><div class="story-prose">${data.end.map(p=>`<p>${safeText(p)}</p>`).join('')}<p>${safeText(chapterOneClosingParagraph())}</p><p>At Holt Street Baptist Church, a mass meeting supports continuing the boycott. The movement is no longer a protest planned for only one day.</p></div><div class="finishing"><span class="tag">YOUR STORY REMEMBERS</span><p>${safeText(chosen.memory)}</p><h2>Next: The Long Walk</h2><p>${safeText(data.next)}.</p><p class="preview-lock">YOUR CHOICES WILL FOLLOW YOU INTO CHAPTER II</p></div><div class="scene-actions" id="ending-actions"></div><p class="insight">Read more in the historical archive. When the next chapter is added, this same save system will carry your choices forward.</p>`;
 const actions=body.querySelector('#ending-actions');
 actions.append(makeButton('Continue to Chapter II →',()=>{state.chapter=2;screen='scene';store();render()}));
 actions.append(makeButton('Choose another character →',switchCharacter));
 actions.append(makeButton('Back to introduction',()=>{screen='cover';render()},'btn btn-secondary'));
  revealStoryText('.story-prose p', '.finishing, .scene-actions, .insight');
}

/* Chapter II: share the existing mechanics, but vary the scene with Chapter I choices. */
function chapterTwoRole(){return window.chapterTwoData[state.role];}
function renderSceneChapter2(){
 const role=chapterTwoRole(),body=storyLayout();
 const callback=role.callbacks[state.choices.ch1]||"The decision you made on the first boycott day remains on your mind.";
 const paragraphs=[...role.intro.slice(0,2),callback,...role.intro.slice(2)];
 if(state.role==='daniel' && role.introVariants){
   paragraphs[0]=role.introVariants[state.choices.ch1] || paragraphs[0];
 }
 if(state.role==='marcus' && state.choices.ch2prep){
   paragraphs.push(role.prepOutcomes?.[state.choices.ch2prep] || '');
 }
 let promptHtml='<section class="prompt"><h2>'+safeText(role.prompt)+'</h2><div class="choice-list" id="choices"></div><p class="mini-note">Every decision has practical consequences. The journal describes circumstances, not morality.</p></section>';
 if(state.role==='marcus' && !state.choices.ch2prep){
   promptHtml='<section class="prompt"><p class="chapter-eyebrow">AN EXCHANGE WITH LOTTIE MAE</p><h2>How can the rides become more reliable?</h2><p class="mini-note">Some neighbors are waiting too long. Lottie Mae asks Marcus how to make pickup arrangements work better.</p><div class="choice-list" id="prep-choices"></div></section>';
 }
 const illustrated=state.role==='marcus'?
   '<section class="vn-entry"><p class="chapter-eyebrow">ILLUSTRATED CONVERSATION · DECEMBER 15, 1955</p><h3>The work behind the movement · Marcus and David</h3><p>Listen to how ride schedules, school, and community responsibilities intersect before making Marcus’s next decisions.</p><button type="button" id="open-marcus-ch2-vn" class="btn btn-secondary">Play illustrated conversation ↗</button><span class="vn-entry-status" id="marcus-ch2-vn-status">'+(state.ch2vnSeen?'✓ Conversation experienced':'Skip is available inside the scene')+'</span></section>':'';
 body.innerHTML='<p class="chapter-eyebrow">DECEMBER 1955 · CHAPTER II OF FIVE</p><h1>'+safeText(role.heading)+'</h1><p class="place-time">'+safeText(role.place)+'</p><div class="story-prose">'+storyContextHTML(paragraphs)+'</div>'+illustrated+promptHtml;
 if(state.role==='marcus' && !state.choices.ch2prep){
   const list=body.querySelector('#prep-choices');
   [{id:'confirm',label:'Ask drivers to confirm their availability the evening before.'},{id:'meetpoint',label:'Suggest a shared pickup point for neighbors going the same way.'}].forEach((c,i)=>{
      const b=document.createElement('button');b.type='button';b.className='choice';
      b.innerHTML='<span class="choice-number">'+String.fromCharCode(65+i)+'</span><span>'+safeText(c.label)+'</span>';
      b.addEventListener('click',()=>{state.choices.ch2prep=c.id;store();render();showToast('Lottie Mae considered your suggestion · The journal remembers');});
      list.append(b);
   });
 } else {
   const list=body.querySelector('#choices');
   role.choices.forEach((choice,i)=>{
     const b=document.createElement('button');b.type='button';b.className='choice';
     b.innerHTML='<span class="choice-number">'+String.fromCharCode(65+i)+'</span><span>'+safeText(choice.label)+'</span>';
     b.addEventListener('click',()=>chooseChapter2(choice.id));list.append(b);
   });
 }
 if(state.role==='marcus'){
   body.querySelector('#open-marcus-ch2-vn').addEventListener('click',()=>openMarcusChapterScene(2));
   if(!PTC_FULL_ILLUSTRATED && !state.ch2vnOffered){
     state.ch2vnOffered=true;store();
     Promise.resolve().then(()=>{if(state&&state.role==='marcus'&&currentChapter()===2&&screen==='scene')openMarcusChapterScene(2);});
   }
 }else revealStoryText('.story-prose p','.prompt');
}
function chooseChapter2(choiceId){
 if(!state||currentChapter()!==2||screen!=='scene'||state.choices.ch2)return;
 const choice=chapterTwoRole().choices.find(c=>c.id===choiceId);
 if(!choice)return;
 state.choices.ch2=choiceId;
 for(const [key,n] of Object.entries(choice.delta))state.stats[key]=clamp(state.stats[key]+n,0,100);
 for(const [key,n] of Object.entries(choice.relation))state.relationships[key]=clamp((state.relationships[key]||0)+n,-2,2);
 screen='result';store();render();showToast(choice.toast);
}
function renderResultChapter2(){
 const role=chapterTwoRole(),selected=role.choices.find(c=>c.id===state.choices.ch2);
 if(!selected){screen='scene';render();return;}
 const body=storyLayout();
 const outcome=selected.resultVariants?.[state.choices.ch1] || selected.result;
 body.innerHTML='<p class="chapter-eyebrow">YOUR DECISION / DECEMBER 1955</p><h1>The consequences unfold.</h1><p class="place-time">'+safeText(game[state.role].name.toUpperCase())+' · CHAPTER II</p><div class="story-prose"><p>'+safeText(selected.label)+'</p></div><div class="consequence"><span class="label">WHAT HAPPENS NEXT</span><p>'+safeText(outcome)+'</p></div><p class="insight">Your first decision influenced this chapter, and your new choice has been saved. Open the journal to see what changed.</p><div class="scene-actions" id="continue-actions"></div>';
 body.querySelector('#continue-actions').append(makeButton('Continue the chapter →',()=>{screen='ending';store();render()}));
 revealStoryText('.story-prose p, .consequence p','.insight, .scene-actions');
}
function renderEndingChapter2(){
 const role=chapterTwoRole(),selected=role.choices.find(c=>c.id===state.choices.ch2);
 if(!selected){screen='scene';render();return;}
 const body=storyLayout();
 body.innerHTML='<p class="chapter-eyebrow">JANUARY 1956 · THE BOYCOTT CONTINUES</p><h1>The Days Keep Coming.</h1><p class="place-time">END OF CHAPTER II</p><div class="story-prose">'+role.end.map(p=>'<p>'+safeText(p)+'</p>').join('')+'</div><div class="finishing"><span class="tag">YOUR JOURNAL REMEMBERS</span><p>'+safeText(selected.memory)+'</p><h2>Next: The Price of Standing Up</h2><p>'+safeText(role.next)+'.</p><p class="preview-lock">YOUR DECISIONS WILL FOLLOW YOU INTO CHAPTER III</p></div><div class="scene-actions" id="ending-actions"></div><p class="insight">The historical boycott continues, regardless of your choices. Your personal story has changed. Read the documents or replay another role to compare perspectives.</p>';
 const actions=body.querySelector('#ending-actions');
 actions.append(makeButton('Continue to Chapter III →',()=>{state.chapter=3;screen='scene';store();render()}));
 actions.append(makeButton('Choose another character →',switchCharacter));
 actions.append(makeButton('Return to introduction',()=>{screen='cover';render()},'btn btn-secondary'));
 revealStoryText('.story-prose p','.finishing, .scene-actions, .insight');
}


/* Chapter III: a relationship exchange, then an important choice.
 * All personal dialogue is invented; historical context is linked in the archive. */
function chapterThreeRole(){return window.chapterThreeData[state.role];}
function renderSceneChapter3(){
 const role=chapterThreeRole(),body=storyLayout();
 const rKey=state.role==='evelyn'?'lottie':state.role==='marcus'?'david':'sarah';
 const relationalText=(state.relationships[rKey]||0)>=1?role.relationshipLines.high:role.relationshipLines.low;
 const paragraphList=[
   ...role.intro.slice(0,3),
   role.ch1Callbacks[state.choices.ch1],
   role.ch2Callbacks[state.choices.ch2],
   relationalText,
   ...role.intro.slice(3)
 ].filter(Boolean);
 if(state.choices.ch3talk){
   const earlier=role.exchange.options.find(x=>x.id===state.choices.ch3talk);
   if(earlier)paragraphList.push(earlier.response);
 }
 const small=!state.choices.ch3talk;
 const promptMarkup=small?
   '<section class="prompt"><p class="chapter-eyebrow">A CONVERSATION THAT MATTERS</p><h2>'+safeText(role.exchange.title)+'</h2><p class="mini-note">'+safeText(role.exchange.prompt)+'</p><div class="choice-list" id="chapter-three-talk"></div></section>':
   '<section class="prompt"><h2>'+safeText(role.prompt)+'</h2><div class="choice-list" id="chapter-three-choices"></div><p class="mini-note">The boycott continues regardless of your decision. Your choices affect this character’s circumstances, not the movement’s historical outcome.</p></section>';
 const illustrated=state.role==='marcus'?
   '<section class="vn-entry"><p class="chapter-eyebrow">ILLUSTRATED CONVERSATION · FEBRUARY 24, 1956</p><h3>A difficult conversation · Marcus and David</h3><p>They disagree about personal risk and responsibility. After the scene, decide what Marcus tells his mother and how he responds to the boycott.</p><button type="button" id="open-marcus-ch3-vn" class="btn btn-secondary">Play illustrated conversation ↗</button><span class="vn-entry-status" id="marcus-ch3-vn-status">'+(state.ch3vnSeen?'✓ Conversation experienced':'Skip is available inside the scene')+'</span></section>':
  state.role==='daniel'&&state.choices.ch3talk?
   '<section class="vn-entry"><p class="chapter-eyebrow">ILLUSTRATED CONVERSATION · FEBRUARY 24, 1956</p><h3>At home with Sarah · Daniel and Sarah</h3><p>Experience the private conversation following your choice about how Daniel approaches Sarah. Their dialogue prepares him for the decision at Bennett’s Hardware.</p><button type="button" id="open-daniel-ch3-vn" class="btn btn-secondary">Replay illustrated conversation ↗</button><span class="vn-entry-status" id="daniel-ch3-vn-status">'+(state.ch3danielvnSeen?'✓ Conversation experienced':'Skip is available inside the scene')+'</span></section>':'';
 body.innerHTML='<p class="chapter-eyebrow">FEBRUARY 1956 · CHAPTER III OF FIVE</p><h1>'+safeText(role.heading)+'</h1><p class="place-time">'+safeText(role.place)+'</p><div class="story-prose">'+storyContextHTML(paragraphList)+'</div>'+illustrated+promptMarkup;
 const list=body.querySelector(small?'#chapter-three-talk':'#chapter-three-choices');
 const options=small?role.exchange.options:role.choices;
 options.forEach((choice,i)=>{
   const btn=document.createElement('button');btn.type='button';btn.className='choice';
   btn.innerHTML='<span class="choice-number">'+String.fromCharCode(65+i)+'</span><span>'+safeText(choice.label)+'</span>';
   if(small)btn.addEventListener('click',()=>{
     if(state.choices.ch3talk)return;
     state.choices.ch3talk=choice.id;store();render();showToast('Your conversation was remembered · Journal updated');
   });
   else btn.addEventListener('click',()=>chooseChapter3(choice.id));
   list.append(btn);
 });
 if(state.role==='marcus'){
   body.querySelector('#open-marcus-ch3-vn').addEventListener('click',()=>openMarcusChapterScene(3));
   if(!PTC_FULL_ILLUSTRATED && !state.ch3vnOffered){
     state.ch3vnOffered=true;store();
     Promise.resolve().then(()=>{if(state&&state.role==='marcus'&&currentChapter()===3&&screen==='scene')openMarcusChapterScene(3);});
   }
 }else if(state.role==='daniel'&&state.choices.ch3talk){
   body.querySelector('#open-daniel-ch3-vn').addEventListener('click',openDanielSarahScene);
   if(!PTC_FULL_ILLUSTRATED && !state.ch3danielvnOffered){
     state.ch3danielvnOffered=true;store();
     Promise.resolve().then(()=>{if(state&&state.role==='daniel'&&currentChapter()===3&&screen==='scene'&&state.choices.ch3talk)openDanielSarahScene();});
   }
 }else revealStoryText('.story-prose p','.prompt');
}
function chooseChapter3(choiceId){
 if(!state||currentChapter()!==3||screen!=='scene'||state.choices.ch3||!state.choices.ch3talk)return;
 const choice=chapterThreeRole().choices.find(x=>x.id===choiceId);
 if(!choice)return;
 state.choices.ch3=choiceId;
 for(const [key,n] of Object.entries(choice.delta))state.stats[key]=clamp(state.stats[key]+n,0,100);
 for(const [key,n] of Object.entries(choice.relation))state.relationships[key]=clamp((state.relationships[key]||0)+n,-2,2);
 screen='result';store();render();showToast(choice.toast);
}
function renderResultChapter3(){
 const role=chapterThreeRole(),selected=role.choices.find(c=>c.id===state.choices.ch3);
 if(!selected){screen='scene';render();return;}
 const remembered=role.delayed?.[state.choices.ch2]?.[state.choices.ch3]||'The choice you made in December is still part of this difficult moment.';
 const body=storyLayout();
 body.innerHTML='<p class="chapter-eyebrow">YOUR DECISION / FEBRUARY 1956</p><h1>What It Costs.</h1><p class="place-time">'+safeText(game[state.role].name.toUpperCase())+' · CHAPTER III</p>'+
  '<div class="story-prose"><p>'+safeText(selected.label)+'</p></div><div class="consequence"><span class="label">THE CONSEQUENCES</span><p>'+safeText(selected.result)+'</p><p>'+safeText(remembered)+'</p></div>'+
  '<p class="insight">An earlier choice has returned in the story. Your circumstances and relationships have also been updated in your journal.</p><div class="scene-actions" id="continue-actions"></div>';
 body.querySelector('#continue-actions').append(makeButton('Continue the chapter →',()=>{screen='ending';store();render()}));
 revealStoryText('.story-prose p, .consequence p','.insight, .scene-actions');
}
function renderEndingChapter3(){
 const role=chapterThreeRole(),selected=role.choices.find(c=>c.id===state.choices.ch3);
 if(!selected){screen='scene';render();return;}
 const body=storyLayout();
 body.innerHTML='<p class="chapter-eyebrow">MARCH 22, 1956 · MONTGOMERY</p><h1>The Protest Continues.</h1><p class="place-time">END OF CHAPTER III</p>'+
  '<div class="story-prose">'+role.ending.map(p=>'<p>'+safeText(p)+'</p>').join('')+'</div>'+
  '<div class="finishing"><span class="tag">YOUR JOURNAL REMEMBERS</span><p>'+safeText(selected.memory)+'</p><h2>Next: Hope Is Not the End</h2><p>'+safeText(role.next)+'</p><p class="preview-lock">YOUR CHOICES WILL FOLLOW YOU INTO CHAPTER IV</p></div>'+
  '<div class="scene-actions" id="ending-actions"></div><p class="insight">The criminal prosecution of boycott leaders is separate from Browder v. Gayle, the federal civil lawsuit challenging segregated buses. You can examine the original records in the archive.</p>';
 const actions=body.querySelector('#ending-actions');
 actions.append(makeButton('Continue to Chapter IV →',()=>{state.chapter=4;screen='scene';store();render()}));
 actions.append(makeButton('Choose another character →',switchCharacter));
 actions.append(makeButton('Return to introduction',()=>{screen='cover';render()},'btn btn-secondary'));
 revealStoryText('.story-prose p','.finishing, .scene-actions, .insight');
}


/* Chapter IV. The real civil case is explained in an optional-to-explore,
 * required-to-open archival file; fictional protagonists never change the verdict. */
function chapterFourRole(){return window.chapterFourData[state.role];}
function openChapterFourCasefile(){
 if(!state||currentChapter()!==4)return;
 state.ch4caseOpened=true;
 store();renderJournal();
 const dialog=document.getElementById('casefile');
 if(!dialog.open)dialog.showModal();
}
function unlockChapterFourChoices(){
 if(!state||currentChapter()!==4||screen!=='scene'||!state.ch4caseOpened)return;
 const gate=app.querySelector('#ch4-case-gate');
 const choiceArea=app.querySelector('#ch4-choice-area');
 const reviewed=app.querySelector('#ch4-case-reviewed');
 if(gate)gate.hidden=true;
 if(reviewed)reviewed.hidden=false;
 if(choiceArea&&!app.querySelector('.typing-active, .typing-pending'))choiceArea.hidden=false;
}
function renderSceneChapter4(){
 const role=chapterFourRole();
 const body=storyLayout();
 const parts=[
  ...role.opening.slice(0,3),
  role.cb1[state.choices.ch1],
  role.cb2[state.choices.ch2],
  role.cb3[state.choices.ch3],
  ...role.opening.slice(3)
 ];
 const relationships=role.relationship||{};
 if(state.role==='evelyn'){
   parts.push((state.relationships.lottie||0)>=1?relationships.lottieHigh:relationships.lottieLow);
   parts.push((state.relationships.ruth||0)>=1?relationships.ruthHigh:relationships.ruthLow);
 }else if(state.role==='marcus'){
   parts.push((state.relationships.david||0)>=1?relationships.davidHigh:relationships.davidLow);
   parts.push((state.relationships.mother||0)>=1?relationships.motherHigh:relationships.motherLow);
 }else{
   parts.push((state.relationships.sarah||0)>=1?relationships.sarahHigh:relationships.sarahLow);
   parts.push((state.relationships.bennett||0)>=1?relationships.bennettHigh:relationships.bennettLow);
 }
 const illustrated=state.role==='marcus'?
   '<section class="vn-entry"><p class="chapter-eyebrow">ILLUSTRATED CONVERSATION · NOVEMBER 13, 1956</p><h3>The ruling and the ride home · Marcus and David</h3><p>Celebrate the ruling, then face the challenge of keeping people moving after the carpool injunction.</p><button type="button" id="open-marcus-ch4-vn" class="btn btn-secondary">Play illustrated conversation ↗</button><span class="vn-entry-status" id="marcus-ch4-vn-status">'+(state.ch4vnSeen?'✓ Conversation experienced':'Skip is available inside the scene')+'</span></section>':'';
 const alreadyRead=!!state.ch4caseOpened;
 body.innerHTML='<p class="chapter-eyebrow">JUNE–NOVEMBER 1956 · CHAPTER IV OF FIVE</p><h1>'+safeText(role.heading)+'</h1>'+
  '<p class="place-time">'+safeText(role.place)+'</p>'+
  '<div class="story-prose">'+storyContextHTML(parts)+'</div>'+
  illustrated+'<section class="chapter-four-evidence"><div class="casefile-mini-heading">THE HISTORICAL RECORD · BROWDER v. GAYLE</div>'+
  '<p>Black women challenged the bus-segregation laws in federal court. Their testimony became part of the legal case that changed Montgomery. The Supreme Court has now affirmed the ruling, but the order has not yet taken effect.</p>'+
  '<div id="ch4-case-gate"'+(alreadyRead?' hidden':'')+'><p class="mini-note">Open the courthouse file before making your next decision. You can examine original testimony and the court ruling through the source links.</p><button type="button" class="btn btn-secondary" id="ch4-open-file">Examine the courthouse file →</button></div>'+
  '<p class="evidence-reviewed" id="ch4-case-reviewed"'+(!alreadyRead?' hidden':'')+'>FILE EXAMINED · FOUR PIECES OF EVIDENCE AVAILABLE</p></section>'+
  '<section class="prompt" id="ch4-choice-area"'+(!alreadyRead?' hidden':'')+'><h2>'+safeText(role.prompt)+'</h2><div class="choice-list" id="ch4-choices"></div>'+
  '<p class="mini-note">No individual decision changes the real court outcome. Your choice changes what this fictional character faces next.</p></section>';
 const openButton=body.querySelector('#ch4-open-file');
 if(openButton)openButton.addEventListener('click',openChapterFourCasefile);
 const choices=body.querySelector('#ch4-choices');
 role.choices.forEach((choice,i)=>{
  const b=document.createElement('button');b.type='button';b.className='choice';
  b.innerHTML='<span class="choice-number">'+String.fromCharCode(65+i)+'</span><span>'+safeText(choice.label)+'</span>';
  b.addEventListener('click',()=>chooseChapter4(choice.id));
  choices.append(b);
 });
 if(state.role==='marcus'){
  body.querySelector('#open-marcus-ch4-vn').addEventListener('click',()=>openMarcusChapterScene(4));
  if(!PTC_FULL_ILLUSTRATED && !state.ch4vnOffered){
   state.ch4vnOffered=true;store();
   Promise.resolve().then(()=>{if(state&&state.role==='marcus'&&currentChapter()===4&&screen==='scene')openMarcusChapterScene(4);});
  }
 }else revealStoryText('.story-prose p','.chapter-four-evidence, .prompt');
}
function chooseChapter4(choiceId){
 if(!state||currentChapter()!==4||screen!=='scene'||state.choices.ch4||!state.ch4caseOpened)return;
 const choice=chapterFourRole().choices.find(c=>c.id===choiceId);
 if(!choice)return;
 state.choices.ch4=choiceId;
 for(const [key,n] of Object.entries(choice.delta))state.stats[key]=clamp(state.stats[key]+n,0,100);
 for(const [key,n] of Object.entries(choice.relation))state.relationships[key]=clamp((state.relationships[key]||0)+n,-2,2);
 screen='result';store();render();showToast(choice.toast);
}
function renderResultChapter4(){
 const role=chapterFourRole();
 const selected=role.choices.find(c=>c.id===state.choices.ch4);
 if(!selected){screen='scene';render();return;}
 const callback=selected.delayed?.[state.choices.ch3]||'The decision you made earlier continues to shape what is possible now.';
 const body=storyLayout();
 body.innerHTML='<p class="chapter-eyebrow">YOUR DECISION / NOVEMBER 1956</p><h1>Almost Is Not Yet.</h1>'+
  '<p class="place-time">'+safeText(game[state.role].name.toUpperCase())+' · CHAPTER IV</p>'+
  '<div class="story-prose"><p>'+safeText(selected.label)+'</p></div>'+
  '<div class="consequence"><span class="label">WHAT FOLLOWS</span><p>'+safeText(selected.result)+'</p><p>'+safeText(callback)+'</p></div>'+
  '<p class="insight">Your earlier choices shaped this outcome. The legal ruling remains historical fact; your character’s relationships and circumstances can change.</p>'+
  '<div class="scene-actions" id="continue-actions"></div>';
 body.querySelector('#continue-actions').append(makeButton('Continue the chapter →',()=>{
  screen='ending';store();render();
 }));
 revealStoryText('.story-prose p, .consequence p','.insight, .scene-actions');
}
function renderEndingChapter4(){
 const role=chapterFourRole();
 const selected=role.choices.find(c=>c.id===state.choices.ch4);
 if(!selected){screen='scene';render();return;}
 const body=storyLayout();
 body.innerHTML='<p class="chapter-eyebrow">LATE NOVEMBER 1956 · MONTGOMERY</p>'+
  '<h1>The Waiting.</h1><p class="place-time">END OF CHAPTER IV</p>'+
  '<div class="story-prose">'+role.ending.map(p=>'<p>'+safeText(p)+'</p>').join('')+'</div>'+
  '<div class="finishing"><span class="tag">YOUR JOURNAL REMEMBERS</span><p>'+safeText(selected.memory)+'</p>'+
  '<h2>Next: What Comes After Victory?</h2><p>'+safeText(role.next)+'</p>'+
  '<p class="preview-lock">ONE FINAL CHAPTER · THE STORY CONTINUES</p></div>'+
  '<div class="scene-actions" id="ending-actions"></div>'+
  '<p class="insight">The Supreme Court has affirmed the ruling, but the desegregation order must still reach Montgomery. You can revisit the courthouse file to explore the plaintiffs and the original judgment.</p>';
 const actions=body.querySelector('#ending-actions');
 actions.append(makeButton('Continue to Chapter V →',()=>{state.chapter=5;screen='scene';store();render()}));
 actions.append(makeButton('Choose another character →',switchCharacter));
 actions.append(makeButton('Back to introduction',()=>{screen='cover';render()},'btn btn-secondary'));
 revealStoryText('.story-prose p','.finishing, .scene-actions, .insight');
}


/* CHAPTER FIVE — END OF THE 381-DAY BOYCOTT.
 * The historical outcome is fixed. One final player choice and the history
 * of earlier decisions shape a fictional character's personal ending.
 */

/* Optional illustrated Chapter 5 scene. Uses the approved V2 portrait layout,
 * independent of chapter choices. Existing saved progress is preserved. */
/* Main visual-novel scene: Marcus and David. Dialogue is illustrative and
 * returns to the original Chapter 1 choice without changing any consequences. */
function openMarcusDavidScene(){
 if(!state||state.role!=='marcus'||currentChapter()!==1||screen!=='scene')return;
 const dialog=document.getElementById('vn-marcus-dialog');
 const frame=document.getElementById('vn-marcus-frame');
 if(!dialog||!frame)return;
 frame.src='vn-marcus-david.html?v=20261201-short-scenes-v1';
 if(!dialog.open)dialog.showModal();
}
function onMarcusDavidSceneDone(event){
 const dialog=document.getElementById('vn-marcus-dialog');
 const frame=document.getElementById('vn-marcus-frame');
 if(!dialog||!frame||!dialog.open||event.origin!==window.location.origin||event.source!==frame.contentWindow)return;
 if(event.data?.type!=='power-to-change-vn-finished'||event.data.scene!=='marcus-david-ch1')return;
 if(state&&state.role==='marcus'&&currentChapter()===1){
  state.ch1vnSeen=true;
  store();
  const status=document.getElementById('marcus-vn-status');
  if(status)status.textContent='✓ Conversation experienced';
 }
 dialog.close();
}
window.addEventListener('message',onMarcusDavidSceneDone);
document.getElementById('vn-marcus-close').addEventListener('click',()=>document.getElementById('vn-marcus-dialog').close());
document.getElementById('vn-marcus-dialog').addEventListener('close',()=>{
 document.getElementById('vn-marcus-frame').removeAttribute('src');
});

/* Chapter II / III illustrated conversations preserve all existing choices.
 * The optional variation is based on decisions already present in this save. */
function openMarcusChapterScene(chapter){
 if(!state||state.role!=='marcus'||currentChapter()!==chapter||screen!=='scene'||![2,3,4,5].includes(chapter))return;
 const dlg=document.getElementById('vn-marcus-extra-dialog');
 const frame=document.getElementById('vn-marcus-extra-frame');
 if(!dlg||!frame)return;
 const roman={2:'II',3:'III',4:'IV',5:'V'};
 const title={2:'The Long Walk',3:'The Price of Standing Up',4:'Hope Is Not Rest',5:'What Comes After Victory?'};
 document.getElementById('vn-marcus-extra-meta').textContent='ILLUSTRATED SCENE · CHAPTER '+roman[chapter];
 document.getElementById('vn-marcus-extra-title').textContent='Marcus & David · '+title[chapter];
 const params=new URLSearchParams({
  v:'20261117-approved-art-v1',
  first:state.choices.ch1||'',
  second:state.choices.ch2||'',
  third:state.choices.ch3||'',
  fourth:state.choices.ch4||'',
  rel:String(state.relationships?.david??0)
 });
 frame.src='vn-marcus-david-ch'+chapter+'.html?'+params.toString();
 if(!dlg.open)dlg.showModal();
}
function onMarcusChapterSceneDone(event){
 const dlg=document.getElementById('vn-marcus-extra-dialog');
 const frame=document.getElementById('vn-marcus-extra-frame');
 if(!dlg||!frame||!dlg.open||event.origin!==window.location.origin||event.source!==frame.contentWindow)return;
 const match=/^marcus-david-ch([2345])$/.exec(event.data?.scene||'');
 const chapter=match?Number(match[1]):null;
 if(event.data?.type!=='power-to-change-vn-finished'||chapter===null||!state||state.role!=='marcus'||currentChapter()!==chapter)return;
 const key=chapter===5?'ch5marcusvnSeen':'ch'+chapter+'vnSeen';
 state[key]=true;store();
 const status=document.getElementById('marcus-ch'+chapter+'-vn-status');
 if(status)status.textContent='✓ Conversation experienced';
 dlg.close();
}
window.addEventListener('message',onMarcusChapterSceneDone);
document.getElementById('vn-marcus-extra-close').addEventListener('click',()=>document.getElementById('vn-marcus-extra-dialog').close());
document.getElementById('vn-marcus-extra-dialog').addEventListener('close',()=>document.getElementById('vn-marcus-extra-frame').removeAttribute('src'));

/* Daniel and Sarah's Chapter III conversation is shown after the existing
 * smaller conversation choice. No new stats, choices, or outcomes are created. */
/* Daniel Chapter I, illustrated Bennett's Hardware conversation.
 * Completing or skipping it does not choose on the player's behalf. */
function openDanielBennettScene(){
 if(!state||state.role!=='daniel'||currentChapter()!==1||screen!=='scene')return;
 const dialog=document.getElementById('vn-daniel-ch1-dialog');
 const frame=document.getElementById('vn-daniel-ch1-frame');
 if(!dialog||!frame)return;
 frame.src='vn-daniel-bennett-ch1.html?v=20261201-short-scenes-v1';
 if(!dialog.open)dialog.showModal();
}
function onDanielBennettSceneDone(event){
 const dialog=document.getElementById('vn-daniel-ch1-dialog');
 const frame=document.getElementById('vn-daniel-ch1-frame');
 if(!dialog||!frame||!dialog.open||event.origin!==window.location.origin||event.source!==frame.contentWindow)return;
 if(event.data?.type!=='power-to-change-vn-finished'||event.data.scene!=='daniel-bennett-ch1')return;
 if(state&&state.role==='daniel'&&currentChapter()===1){
  state.ch1danielvnSeen=true;store();
  const status=document.getElementById('daniel-ch1-vn-status');
  if(status)status.textContent='✓ Conversation experienced';
 }
 dialog.close();
}
window.addEventListener('message',onDanielBennettSceneDone);
document.getElementById('vn-daniel-ch1-close').addEventListener('click',()=>document.getElementById('vn-daniel-ch1-dialog').close());
document.getElementById('vn-daniel-ch1-dialog').addEventListener('close',()=>document.getElementById('vn-daniel-ch1-frame').removeAttribute('src'));

function openDanielSarahScene(){
 if(!state||state.role!=='daniel'||currentChapter()!==3||screen!=='scene'||!state.choices.ch3talk)return;
 const dialog=document.getElementById('vn-daniel-dialog');
 const frame=document.getElementById('vn-daniel-frame');
 if(!dialog||!frame)return;
 const params=new URLSearchParams({v:'20261117-approved-art-v1',talk:state.choices.ch3talk});
 frame.src='vn-daniel-sarah-ch3.html?'+params.toString();
 if(!dialog.open)dialog.showModal();
}
function onDanielSarahSceneDone(event){
 const dialog=document.getElementById('vn-daniel-dialog');
 const frame=document.getElementById('vn-daniel-frame');
 if(!dialog||!frame||!dialog.open||event.origin!==window.location.origin||event.source!==frame.contentWindow)return;
 if(event.data?.type!=='power-to-change-vn-finished'||event.data.scene!=='daniel-sarah-ch3')return;
 if(state&&state.role==='daniel'&&currentChapter()===3&&state.choices.ch3talk){
   state.ch3danielvnSeen=true;
   store();
   const status=document.getElementById('daniel-ch3-vn-status');
   if(status)status.textContent='✓ Conversation experienced';
 }
 dialog.close();
}
window.addEventListener('message',onDanielSarahSceneDone);
document.getElementById('vn-daniel-close').addEventListener('click',()=>document.getElementById('vn-daniel-dialog').close());
document.getElementById('vn-daniel-dialog').addEventListener('close',()=>document.getElementById('vn-daniel-frame').removeAttribute('src'));

function openEvelynRuthScene(){
 if(!state||state.role!=='evelyn'||currentChapter()!==5)return;
 const dialog=document.getElementById('vn-dialog');
 const frame=document.getElementById('vn-frame');
 if(!dialog||!frame)return;
 frame.src='vn-evelyn-ruth.html?v=20261201-short-scenes-v1';
 if(!dialog.open)dialog.showModal();
}
function onEvelynRuthSceneDone(event){
 const dialog=document.getElementById('vn-dialog');
 const frame=document.getElementById('vn-frame');
 if(!dialog||!frame||!dialog.open||event.origin!==window.location.origin||event.source!==frame.contentWindow)return;
 if(event.data?.type!=='power-to-change-vn-finished'||event.data.scene!=='evelyn-ruth-ch5')return;
 if(state&&state.role==='evelyn'&&currentChapter()===5){
  state.ch5vnSeen=true;
  store();
  const replay=document.getElementById('open-vn-scene');
  if(replay)replay.textContent='Replay illustrated conversation ↗';
  const status=document.getElementById('vn-entry-status');
  if(status)status.textContent='✓ Conversation experienced';
 }
 dialog.close();
}
window.addEventListener('message',onEvelynRuthSceneDone);
document.getElementById('vn-close').addEventListener('click',()=>document.getElementById('vn-dialog').close());
document.getElementById('vn-dialog').addEventListener('close',()=>{
 const frame=document.getElementById('vn-frame');
 frame.removeAttribute('src');
});

function chapterFiveRole(){return window.chapterFiveData[state.role];}
function finalEndingId(){
 if(!state||!state.stats)return null;
 const {stability,network,contribution}=state.stats;
 if(state.role==='evelyn')return stability<=35?'rebuilding':network>=65?'ties':'footing';
 if(state.role==='marcus')return stability<=40?'costly':contribution>=65?'organizer':'teacher';
 if(state.role==='daniel')return contribution>=60&&stability<60?'stand':contribution>=40?'hesitant':'observer';
 return null;
}
function finalRelationshipNotes(){
 const role=chapterFiveRole(),data=role.relationships;
 if(state.role==='evelyn'){
  return [(state.relationships.ruth||0)>=1?data.ruthHigh:data.ruthLow,(state.relationships.lottie||0)>=1?data.lottieHigh:data.lottieLow];
 }
 if(state.role==='marcus'){
  return [(state.relationships.mother||0)>=1?data.motherHigh:data.motherLow,(state.relationships.david||0)>=1?data.davidHigh:data.davidLow];
 }
 return [(state.relationships.sarah||0)>=1?data.sarahHigh:data.sarahLow,(state.relationships.bennett||0)>=1?data.bennettHigh:data.bennettLow];
}
function renderSceneChapter5(){
 const role=chapterFiveRole(),body=storyLayout();
 const paragraphs=[
  ...role.opening.slice(0,3),
  role.cb1[state.choices.ch1],
  role.cb2[state.choices.ch2],
  role.cb3[state.choices.ch3],
  role.cb4[state.choices.ch4],
  ...role.opening.slice(3)
 ].filter(Boolean);
 body.innerHTML='<p class="chapter-eyebrow">DECEMBER 20–21, 1956 · CHAPTER V OF FIVE</p>'+
  '<h1>'+safeText(role.heading)+'</h1><p class="place-time">'+safeText(role.place)+'</p>'+
  '<div class="story-prose">'+storyContextHTML(paragraphs)+'</div>'+
  (state.role==='evelyn'?'<section class="vn-entry"><p class="chapter-eyebrow">ILLUSTRATED CONVERSATION · OPTIONAL</p><h3>A moment with Ruth</h3><p>Experience Evelyn and Ruth’s conversation as a visual novel scene. The portraits and dialogue follow the style you approved.</p><button type="button" id="open-vn-scene" class="btn btn-secondary">'+(state.ch5vnSeen?'Replay illustrated conversation ↗':'Play illustrated conversation ↗')+'</button><span class="vn-entry-status" id="vn-entry-status">'+(state.ch5vnSeen?'✓ Conversation experienced':'Narration and dialogue · No decisions changed')+'</span></section>':'')+
  (state.role==='marcus'?'<section class="vn-entry"><p class="chapter-eyebrow">ILLUSTRATED CONVERSATION · DECEMBER 20, 1956</p><h3>What comes after victory? · Marcus and David</h3><p>A final conversation about the end of the boycott, friendship, teaching, and what remains to be changed.</p><button type="button" id="open-marcus-ch5-vn" class="btn btn-secondary">Play illustrated conversation ↗</button><span class="vn-entry-status" id="marcus-ch5-vn-status">'+(state.ch5marcusvnSeen?'✓ Conversation experienced':'Skip is available inside the scene')+'</span></section>':'')+
  '<section class="prompt"><h2>'+safeText(role.prompt)+'</h2>'+
  '<div class="choice-list" id="chapter-five-choices"></div>'+
  '<p class="mini-note">The historical boycott has ended. Your final decision affects this character’s relationships and future—not the outcome of the movement.</p></section>';
 if(state.role==='evelyn')body.querySelector('#open-vn-scene').addEventListener('click',openEvelynRuthScene);
 if(state.role==='marcus'){
  body.querySelector('#open-marcus-ch5-vn').addEventListener('click',()=>openMarcusChapterScene(5));
  if(!PTC_FULL_ILLUSTRATED && !state.ch5marcusvnOffered){
   state.ch5marcusvnOffered=true;store();
   Promise.resolve().then(()=>{if(state&&state.role==='marcus'&&currentChapter()===5&&screen==='scene')openMarcusChapterScene(5);});
  }
 }
 const list=body.querySelector('#chapter-five-choices');
 role.choices.forEach((choice,index)=>{
  const b=document.createElement('button');b.type='button';b.className='choice';
  b.innerHTML='<span class="choice-number">'+String.fromCharCode(65+index)+'</span><span>'+safeText(choice.label)+'</span>';
  b.addEventListener('click',()=>chooseChapter5(choice.id));
  list.append(b);
 });
 if(state.role!=='marcus')revealStoryText('.story-prose p','.prompt');
}
function chooseChapter5(choiceId){
 if(!state||currentChapter()!==5||screen!=='scene'||state.choices.ch5)return;
 const choice=chapterFiveRole().choices.find(c=>c.id===choiceId);
 if(!choice)return;
 state.choices.ch5=choiceId;
 for(const [key,n] of Object.entries(choice.delta))state.stats[key]=clamp(state.stats[key]+n,0,100);
 for(const [key,n] of Object.entries(choice.relation))state.relationships[key]=clamp((state.relationships[key]||0)+n,-2,2);
 screen='result';store();render();showToast(choice.toast);
}
function renderResultChapter5(){
 const role=chapterFiveRole(),selected=role.choices.find(c=>c.id===state.choices.ch5);
 if(!selected){screen='scene';render();return;}
 const body=storyLayout();
 body.innerHTML='<p class="chapter-eyebrow">YOUR FINAL DECISION · DECEMBER 1956</p>'+
 '<h1>The First Morning.</h1><p class="place-time">END OF THE 381-DAY BOYCOTT</p>'+
 '<div class="story-prose"><p>'+safeText(selected.label)+'</p></div>'+
 '<div class="consequence"><span class="label">WHAT THIS CHOICE MAKES POSSIBLE</span><p>'+safeText(selected.result)+'</p></div>'+
 '<p class="insight">A major legal victory has been achieved through collective action. Your character’s life continues beyond the historical date.</p>'+
 '<div class="scene-actions" id="continue-actions"></div>';
 body.querySelector('#continue-actions').append(makeButton('Read your personal epilogue →',()=>{screen='ending';store();render()}));
 revealStoryText('.story-prose p, .consequence p','.insight, .scene-actions');
}
function renderEndingChapter5(){
 const role=chapterFiveRole(),selected=role.choices.find(c=>c.id===state.choices.ch5);
 if(!selected){screen='scene';render();return;}
 const ending=role.endings[finalEndingId()] || Object.values(role.endings)[0];
 const notes=finalRelationshipNotes();
 const openingMemory=role.cb1[state.choices.ch1]||'You made a choice on the first day of the boycott.';
 const body=storyLayout();
 body.innerHTML='<div class="epilogue-cover"><p class="eyebrow">381 DAYS · DECEMBER 1955 — DECEMBER 1956</p>'+
  '<h1 class="epilogue-title">The End of the Boycott.<br><em>Not the End of Change.</em></h1>'+
  '<p class="epilogue-subtitle">A PERSONAL EPILOGUE · '+safeText(game[state.role].name.toUpperCase())+'</p></div>'+
  '<div class="epilogue-section"><p class="chapter-eyebrow">WHERE YOUR STORY LEADS</p>'+
  '<h2>'+safeText(ending.title)+'</h2>'+
  '<div class="story-prose"><p>'+safeText(ending.text)+'</p><p>'+safeText(ending.final)+'</p></div>'+
  '</div><div class="epilogue-memories"><p class="chapter-eyebrow">WHAT YOUR STORY REMEMBERS</p>'+
  '<p>'+safeText(openingMemory)+'</p><p>'+safeText(notes[0])+'</p><p>'+safeText(notes[1])+'</p>'+
  '<p class="epilogue-final-choice"><strong>Your final decision:</strong> '+safeText(selected.memory)+'</p></div>'+
  '<div class="historical-afterword"><p class="chapter-eyebrow">THE DOCUMENTED HISTORY</p>'+
  '<h2>December 20–21, 1956</h2>'+
  '<p>The Montgomery Improvement Association called off the bus boycott on December 20, after the federal desegregation order reached the city. Montgomery buses began operating on an integrated basis on December 21. These events did not bring the wider struggle for civil rights to an end.</p>'+
  '<p>These are the historical facts. The personal decisions and epilogues of Evelyn, Marcus, and Daniel are fictional.</p>'+
  '<p class="afterword-source"><a href="https://kinginstitute.stanford.edu/king-papers/documents/statement-ending-bus-boycott" target="_blank" rel="noopener noreferrer">Read the original statement ending the boycott ↗</a></p></div>'+
  '<div class="reflection-card"><p class="chapter-eyebrow">A QUESTION TO CARRY FORWARD</p>'+
  '<h2>What changes after the victory?</h2>'+
  '<p>'+safeText(role.reflection)+'</p>'+
  '<p class="mini-note">There is no graded answer. Consider whose work made the change possible, who bore the costs, and which injustices remained.</p></div>'+
  '<div class="scene-actions" id="ending-actions"></div>'+
  '<p class="mini-note">You have completed this perspective in The Power to Change. Each character follows the same historical movement but faces different constraints and choices. The journal remains available.</p>'+ 
  '<section class="poetic-ending-entry" aria-label="Final poetic conclusion"><p class="chapter-eyebrow">ONE FINAL THOUGHT</p>'+
  '<p>When you are ready, close this perspective with a brief reflection inspired by historical voices.</p>'+
  '<button type="button" class="btn btn-primary" id="open-poetic-conclusion">View final conclusion →</button></section>';
 const actions=body.querySelector('#ending-actions');
 if(state.role==='evelyn')actions.append(makeButton('Replay Evelyn & Ruth conversation ↗',openEvelynRuthScene,'btn btn-secondary'));

 actions.append(makeButton('Explore another perspective →',switchCharacter));
 actions.append(makeButton('Return to the introduction',()=>{screen='cover';render()},'btn btn-secondary'));
 body.querySelector('#open-poetic-conclusion').addEventListener('click',openPoeticFinalConclusion);
 revealStoryText('.epilogue-section .story-prose p, .epilogue-memories p:not(.chapter-eyebrow)', '.historical-afterword, .reflection-card, .scene-actions, .poetic-ending-entry');
}

function openPoeticFinalConclusion(){
 // The literary conclusion comes AFTER the complete written ending, history, sources, and reflection.
 if(!state||state.chapter!==5||screen!=='ending')return;
 const id=finalEndingId();
 if(!id||!window.chapterFiveData?.[state.role]?.endings?.[id])return;
 const dialog=document.getElementById('poetic-final-dialog');
 const frame=document.getElementById('poetic-final-frame');
 if(!dialog||!frame)return;
 frame.src='poetic-final.html?role='+encodeURIComponent(state.role)+
   '&ending='+encodeURIComponent(id)+'&embed=1&v=20261201-finale-return-v2';
 dialog.showModal();
 document.getElementById('poetic-final-close').focus({preventScroll:true});
}
const poeticFinalDialog=document.getElementById('poetic-final-dialog');
if(poeticFinalDialog){
 // Return from the toolbar or final quotation to the original epilogue.
 function returnToFinalConclusion(){
  if(!poeticFinalDialog.open)return;
  poeticFinalDialog.close();
  const reopen=document.getElementById('open-poetic-conclusion');
  if(reopen)reopen.focus({preventScroll:true});
 }
 document.getElementById('poetic-final-close').addEventListener('click',returnToFinalConclusion);
 window.addEventListener('message',event=>{
   const frame=document.getElementById('poetic-final-frame');
   if(event.origin!==window.location.origin||!frame||event.source!==frame.contentWindow)return;
   if(event.data?.type==='power-to-change-poetic-return')returnToFinalConclusion();
 });
 document.getElementById('poetic-final-other').addEventListener('click',()=>{
   poeticFinalDialog.close();
   switchCharacter();
 });
 poeticFinalDialog.addEventListener('close',()=>{
   const frame=document.getElementById('poetic-final-frame');
   if(frame)frame.removeAttribute('src'); // stop the timed text and free the iframe
 });
}

function relationshipLabel(value){return value<=-2?'Strained':value===-1?'Uneasy':value===0?'Complicated':value===1?'Growing trust':'Strong trust';}
function gaugeLabel(value){return value<35?'Strained':value<70?'Steady':'Strong';}
function renderJournal(){
 if(!state){journalContent.innerHTML='';return;}
 const data=roleData(),selected=data.choices.find(c=>c.id===state.choices.ch1);
 const ch3data=window.chapterThreeData?.[state.role];
 const ch3talk=ch3data?.exchange.options.find(c=>c.id===state.choices.ch3talk)?.label || '';
 const ch3memory=ch3data?.choices.find(c=>c.id===state.choices.ch3)?.memory || '';
 const ch4memory=window.chapterFourData?.[state.role]?.choices.find(c=>c.id===state.choices.ch4)?.memory || '';
 const ch5memory=window.chapterFiveData?.[state.role]?.choices.find(c=>c.id===state.choices.ch5)?.memory || '';
 const ch5ending=state.choices.ch5?window.chapterFiveData?.[state.role]?.endings?.[finalEndingId()]?.title:'';
 const labels={stability:'Personal Stability',network:'Support Network',contribution:'Movement Contribution'};
 const values=Object.entries(labels).map(([key,label])=>`<div class="meter"><div class="meter-head"><strong>${label}</strong><span>${gaugeLabel(state.stats[key])}</span></div><div class="bar"><div class="bar-fill ${key}" style="width:${clamp(state.stats[key],0,100)}%"></div></div></div>`).join('');
 const rels=Object.entries(data.relationshipNames).map(([key,name])=>`<div class="relationship"><strong>${safeText(name)}</strong><em>${relationshipLabel(state.relationships[key])}</em></div>`).join('');
 journalContent.innerHTML=`<p class="journal-intro">${safeText(data.name)} · Chapter ${currentChapter()} / V<br>Your circumstances and personal connections change as you make decisions.</p><p class="journal-section-label">YOUR CIRCUMSTANCES</p>${values}<p class="journal-section-label">PEOPLE IN YOUR LIFE</p>${rels}<p class="journal-section-label">REMEMBERED DECISIONS</p><div class="journal-note">${selected?safeText(selected.memory):'Your first decision has not been made yet.'}${state.choices.ch2prep?"<br><br>"+safeText("You helped Lottie Mae explore "+(state.choices.ch2prep==="confirm"?"driver confirmations.":"shared pickup points.")):""}${state.choices.ch2?"<br><br>"+safeText(window.chapterTwoData[state.role].choices.find(c=>c.id===state.choices.ch2)?.memory||""):""}${ch3talk?"<br><br>"+safeText("Conversation: "+ch3talk):""}${ch3memory?"<br><br>"+safeText(ch3memory):""}${ch4memory?"<br><br>"+safeText(ch4memory):""}${ch5memory?"<br><br>"+safeText(ch5memory):""}${ch5ending?"<br><br>"+safeText("Personal epilogue: "+ch5ending):""}</div><p class="journal-section-label">HISTORICAL SOURCES</p><p class="journal-intro">${state.documentsOpened?'✓ Boycott leaflet examined.':'Boycott leaflet not yet examined.'}<br>${state.carpoolOpened?'✓ Carpool instructions examined.':'Carpool instructions not yet examined.'}${currentChapter()>=3?'<br>'+(state.bombingOpened?'✓ January 1956 newspaper report examined.':'January 1956 newspaper report not yet examined.')+'<br>'+(state.trialOpened?'✓ Criminal case file examined.':'Criminal case file not yet examined.'):''}${currentChapter()>=4?'<br>'+(state.ch4caseOpened?'✓ Browder v. Gayle courthouse file examined.':'Browder v. Gayle courthouse file not yet examined.'):''}${currentChapter()===5?'<br>'+(state.ch5documentOpened?'✓ End-of-boycott statement examined.':'End-of-boycott statement not yet examined.'):''}</p><p class="journal-section-label">GAME CONTROLS</p><button class="small-action" id="reset-game">Change character (keep your progress)</button>`;
 document.getElementById('reset-game').addEventListener('click',switchCharacter);
}
let toastCount=0;
function showToast(message){
 clearTimeout(toastTimer);toastCount++;
 toast.classList.remove('is-hiding');toast.innerHTML='<div class="toast-head">✳ JOURNAL UPDATED</div><p>'+safeText(message)+'</p>';
 toast.hidden=false;
 const id=toastCount;
 toastTimer=setTimeout(()=>{if(id!==toastCount)return;toast.classList.add('is-hiding');setTimeout(()=>{if(id===toastCount){toast.hidden=true;toast.classList.remove('is-hiding')}},350)},3200);
}

journalButton.addEventListener('click',()=>{if(state){renderJournal();journal.showModal()}});
characterSwitchButton.addEventListener('click',switchCharacter);
for(const name of ['journal','archive','carpool','bombing','trial','casefile','victory']){
 const d=document.getElementById(name);
 d.querySelector(`[data-close="${name}"]`).addEventListener('click',()=>d.close());
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
}

/* Opening the Chapter IV file unlocks the personal decision when the folder closes. */
document.getElementById('casefile').addEventListener('close',unlockChapterFourChoices);

/* Let readers inspect archival annotations without interrupting the story. */
document.querySelectorAll('[data-archive-examine]').forEach(inspector=>{
 const detail=inspector.querySelector('[data-archive-detail]');
 const buttons=Array.from(inspector.querySelectorAll('button[data-archive-note]'));
 buttons.forEach(button=>button.addEventListener('click',()=>{
   buttons.forEach(other=>other.setAttribute('aria-pressed',other===button?'true':'false'));
   detail.textContent=button.getAttribute('data-archive-note');
 }));
});


/* Every approved portrait is accessible independently of story progress.
 * Only Evelyn, Marcus, and Daniel are playable. Cast access never alters saves. */
const castCharacters=[
 ['evelyn','Evelyn Brooks','Playable · Mother and domestic worker'],
 ['ruth','Ruth Brooks','Evelyn’s daughter'],
 ['lottie','Lottie Mae','Evelyn’s neighbor and ride organizer'],
 ['marcus','Marcus Ellis','Playable · College student and future teacher'],
 ['david','David','Marcus’s friend and fellow organizer'],
 ['daniel','Daniel Carter','Playable · Hardware-store employee'],
 ['sarah','Sarah Carter','Daniel’s wife'],
 ['bennett','Mr. Bennett','Owner of Bennett’s Hardware'],
 ['thomas','Thomas Reed','Customer at Bennett’s Hardware'],
 ['whitmore','Mrs. Whitmore','Evelyn’s employer']
];
const castDialog=document.getElementById('cast-dialog');
const castGrid=document.getElementById('cast-grid');
if(castDialog&&castGrid){
 const portraits=window.PTCArtwork&&window.PTCArtwork.portraits||{};
 for(const [id,name,description] of castCharacters){
  const figure=document.createElement('figure');figure.className='cast-card';
  const portrait=document.createElement('img');portrait.alt='Painted portrait of '+name;portrait.decoding='async';portrait.loading='lazy';
  if(portraits[id])portrait.src=portraits[id];
  const caption=document.createElement('figcaption');
  const title=document.createElement('strong');title.textContent=name;
  const detail=document.createElement('span');detail.textContent=description;
  caption.append(title,detail);figure.append(portrait,caption);castGrid.append(figure);
 }
 document.getElementById('open-cast').addEventListener('click',()=>{if(!castDialog.open)castDialog.showModal()});
 document.getElementById('cast-close').addEventListener('click',()=>castDialog.close());
 castDialog.addEventListener('click',e=>{if(e.target===castDialog)castDialog.close()});
}


/* One consistent illustrated-dialgoue layer for all 15 chapters.
 * Original chapters, choice buttons, story consequences, localStorage keys,
 * gallery, journal and archive remain in place.
 * The additional Daniel III prelude precedes his existing choice-shaped scene.
 */
const ptcVNScenes = {
 'evelyn-1':{newId:'evelyn-1',title:'Evelyn & Ruth · A Promise for Monday'},
 'evelyn-2':{newId:'evelyn-2',title:'Evelyn & Lottie Mae · The Long Walk'},
 'evelyn-3':{newId:'evelyn-3',title:'Evelyn & Ruth · A Mother’s Fear'},
 'evelyn-4':{newId:'evelyn-4',title:'Evelyn & Lottie Mae · Almost Isn’t There'},
 'evelyn-5':{file:'vn-evelyn-ruth.html',signal:'evelyn-ruth-ch5',title:'Evelyn & Ruth · The Victory'},
 'marcus-1':{file:'vn-marcus-david.html',signal:'marcus-david-ch1',title:'Marcus & David · The First Step'},
 'marcus-2':{file:'vn-marcus-david-ch2.html',signal:'marcus-david-ch2',title:'Marcus & David · The Long Walk'},
 'marcus-3':{file:'vn-marcus-david-ch3.html',signal:'marcus-david-ch3',title:'Marcus & David · The Price of Standing Up'},
 'marcus-4':{file:'vn-marcus-david-ch4.html',signal:'marcus-david-ch4',title:'Marcus & David · Hope Is Not Rest'},
 'marcus-5':{file:'vn-marcus-david-ch5.html',signal:'marcus-david-ch5',title:'Marcus & David · After Victory'},
 'daniel-1':{file:'vn-daniel-bennett-ch1.html',signal:'daniel-bennett-ch1',title:'Daniel & Bennett · Business as Usual'},
 'daniel-2':{newId:'daniel-2',title:'Daniel, Thomas & Bennett · A Transaction'},
 'daniel-3-intro':{newId:'daniel-3-intro',title:'Daniel & Sarah · Before the Conversation'},
 'daniel-3-talk':{file:'vn-daniel-sarah-ch3.html',signal:'daniel-sarah-ch3',title:'Daniel & Sarah · The Cost of Looking Away'},
 'daniel-4':{newId:'daniel-4',title:'Daniel & Bennett · When the Law Changes'},
 'daniel-5':{newId:'daniel-5',title:'Daniel & Bennett · A Different Ordinary'}
};
const ptcVNDialog = document.getElementById('illustrated-dialog');
const ptcVNFrame = document.getElementById('illustrated-frame');
let ptcActiveIllustratedKey = null;
function illustratedSceneKey(){
 if(!state || screen!=='scene')return null;
 return state.role+'-'+currentChapter()+(state.role==='daniel'&&currentChapter()===3?(state.choices.ch3talk?'-talk':'-intro'):'');
}
function hasSeenIllustratedScene(key){
 if(!state||!key)return false;
 if(state.illustratedSeen && state.illustratedSeen[key])return true;
 const prior={
  'evelyn-5':'ch5vnSeen','marcus-1':'ch1vnSeen','marcus-2':'ch2vnSeen',
  'marcus-3':'ch3vnSeen','marcus-4':'ch4vnSeen','marcus-5':'ch5marcusvnSeen',
  'daniel-1':'ch1danielvnSeen','daniel-3-talk':'ch3danielvnSeen'
 };
 return !!(prior[key] && state[prior[key]]);
}
function startIllustratedScene(key){
 const scene=ptcVNScenes[key];
 if(!scene||!state||illustratedSceneKey()!==key||!ptcVNDialog||ptcVNDialog.open)return;
 const choices=state.choices||{};
 const args=new URLSearchParams({
  v:'20261201-short-scenes-v1',
  first:choices.ch1||'',second:choices.ch2||'',third:choices.ch3||'',
  fourth:choices.ch4||'',talk:choices.ch3talk||'',prep:choices.ch2prep||'',
  rel:String(state.role==='marcus'?(state.relationships.david||0):(state.role==='evelyn'?(state.relationships.lottie||0):(state.relationships.sarah||0)))
 });
 let page=scene.file;
 if(scene.newId){page='vn-new.html';args.set('scene',scene.newId);}
 document.getElementById('illustrated-dialog-title').textContent=scene.title;
 ptcActiveIllustratedKey=key;
 ptcVNFrame.src=page+'?'+args.toString();
 ptcVNDialog.showModal();
}
function completeIllustratedScene(){
 const key=ptcActiveIllustratedKey;
 ptcActiveIllustratedKey=null;
 if(ptcVNDialog.open)ptcVNDialog.close();
 ptcVNFrame.removeAttribute('src');
 if(!key||!state||illustratedSceneKey()!==key)return;
 state.illustratedSeen=state.illustratedSeen||{};
 state.illustratedSeen[key]=true;
 const legacy={
  'evelyn-5':'ch5vnSeen','marcus-1':'ch1vnSeen','marcus-2':'ch2vnSeen',
  'marcus-3':'ch3vnSeen','marcus-4':'ch4vnSeen','marcus-5':'ch5marcusvnSeen',
  'daniel-1':'ch1danielvnSeen','daniel-3-talk':'ch3danielvnSeen'
 };
 if(legacy[key])state[legacy[key]]=true;
 store();
 document.body.classList.add('illustrated-ready');
 const cue=document.getElementById('illustrated-caption');
 if(cue)cue.textContent='Illustrated dialogue finished · Make your choice below, or replay the conversation';
 const replay=app.querySelector('.illustrated-cue button');
 if(replay)replay.textContent='Replay illustrated conversation ↗';
}
function prepareIllustratedPresentation(){
 const key=illustratedSceneKey();
 document.body.classList.toggle('illustrated-mode',!!key);
 if(!key){document.body.classList.remove('illustrated-ready');return;}
 const scene=ptcVNScenes[key];
 if(!scene)return;
 const seen=hasSeenIllustratedScene(key);
 document.body.classList.toggle('illustrated-ready',seen);
 const body=document.getElementById('scene-body');
 if(!body)return;
 const header=body.querySelector('.place-time');
 if(header){
  const panel=document.createElement('div');
  panel.className='illustrated-cue';
  const button=makeButton(seen?'Replay illustrated conversation ↗':'Play illustrated conversation ↗',()=>startIllustratedScene(illustratedSceneKey()),'btn btn-secondary');
  const caption=document.createElement('p');caption.id='illustrated-caption';
  caption.textContent=seen?'Illustrated dialogue finished · Make your choice below, or replay the conversation':'Illustrated dialogue replaces the chapter narration. You will decide what happens next.';
  panel.append(button,caption);
  header.insertAdjacentElement('afterend',panel);
 }
 if(!seen){
  // render() can run during save restoration and character changes;
  // verify the story still matches before opening its iframe.
  Promise.resolve().then(()=>{
   if(state&&illustratedSceneKey()===key&&!hasSeenIllustratedScene(key)&&!ptcVNDialog.open)startIllustratedScene(key);
  });
 }
}
if(ptcVNDialog&&ptcVNFrame){
 document.getElementById('illustrated-close').addEventListener('click',completeIllustratedScene);
 ptcVNDialog.addEventListener('close',()=>{
  if(ptcActiveIllustratedKey)completeIllustratedScene(); // closing is a deliberate skip
 });
 window.addEventListener('message',event=>{
  if(!ptcVNDialog.open||event.origin!==window.location.origin||event.source!==ptcVNFrame.contentWindow)return;
  const scene=ptcVNScenes[ptcActiveIllustratedKey];
  if(!scene||event.data?.type!=='power-to-change-vn-finished')return;
  const expected=scene.newId?'illustrated-'+scene.newId:scene.signal;
  if(event.data.scene!==expected)return;
  completeIllustratedScene();
 });
}

render();
