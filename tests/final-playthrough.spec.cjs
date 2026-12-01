const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:8765/';
test.setTimeout(90_000);
test.beforeEach(async({page})=>{
 await page.route('https://fonts.googleapis.com/**',route=>route.abort());
 await page.route('https://fonts.gstatic.com/**',route=>route.abort());
});

test('How It Works section has legible larger copy',async({page})=>{
 await page.goto(base+'index.html',{waitUntil:'domcontentloaded'});
 const p=page.locator('#how-it-works .step p').first();
 await expect(p).toBeVisible();
 expect(await p.evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(16);
 const h=page.locator('#how-it-works .step h4').first();
 expect(await h.evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(14);
});

test('Restart is prominent, explicitly warned, and does not erase saves when dismissed',async({page})=>{
 await page.goto(base+'game.html',{waitUntil:'domcontentloaded'});
 const saved={version:1,role:'evelyn',chapter:3,screen:'scene',stats:{stability:55,network:60,contribution:45},relationships:{ruth:1,lottie:1},choices:{ch1:'ride',ch2:'help'}};
 await page.evaluate(data=>{
  localStorage.setItem('power-to-change-381-days-role-v1-evelyn',JSON.stringify(data));
  localStorage.setItem('power-to-change-381-days-tutorial-v1','seen');
 },saved);
 await page.reload({waitUntil:'domcontentloaded'});
 await page.locator('#cover-actions button').first().click();
 const restart=page.locator('.role-restart').filter({hasText:'EVELYN'});
 await expect(restart).toBeVisible();
 await expect(restart).toContainText('Confirmation required');
 expect(await restart.evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(11);
 page.once('dialog',dialog=>dialog.dismiss());
 await restart.click();
 const persisted=await page.evaluate(()=>JSON.parse(localStorage.getItem('power-to-change-381-days-role-v1-evelyn')));
 expect(persisted.choices).toEqual(saved.choices);
});

test('every illustrated conversation stays within fifteen pages and offers visible triangle navigation',async({page})=>{
 const shared=['evelyn-1','evelyn-2','evelyn-3','evelyn-4','daniel-2','daniel-3-intro','daniel-4','daniel-5'];
 const legacy=['vn-evelyn-ruth.html','vn-marcus-david.html','vn-marcus-david-ch2.html','vn-marcus-david-ch3.html','vn-marcus-david-ch4.html?third=public&rel=-1','vn-marcus-david-ch5.html?fourth=full&rel=-1','vn-daniel-bennett-ch1.html','vn-daniel-sarah-ch3.html?talk=listen','vn-daniel-sarah-ch3.html?talk=explain'];
 for(const id of shared){
  await page.goto(base+'vn-new.html?scene='+id,{waitUntil:'domcontentloaded'});
  const counter=await page.locator('#counter').textContent();
  const n=Number(counter.match(/\/\s*(\d+)/)?.[1]);
  expect(n,id).toBeGreaterThanOrEqual(7);expect(n,id).toBeLessThanOrEqual(15);
  const next=page.locator('#next');
  await expect(next).toBeVisible();
  await expect(next).toContainText('▾');
  await next.click();
  await expect(page.locator('#counter')).toContainText('02 /');
 }
 for(const path of legacy){
  await page.goto(base+path,{waitUntil:'domcontentloaded'});
  const counter=await page.locator('#counter').textContent();
  const n=Number(counter.match(/\/\s*(\d+)/)?.[1]);
  expect(n,path).toBeGreaterThanOrEqual(7);expect(n,path).toBeLessThanOrEqual(15);
  await expect(page.locator('#next')).toBeHidden();
  await expect(page.locator('.caret').first()).toBeAttached();
  const surface=page.locator('.narration').first();
  await surface.click(); // complete typing
  await surface.click(); // move to second page
  await expect(page.locator('#counter')).toContainText('2 /');
 }
});

test('longer chapter introductions are optional and do not block the historical choices',async({page})=>{
 await page.goto(base+'game.html',{waitUntil:'domcontentloaded'});
 const saved={version:1,role:'evelyn',chapter:3,screen:'scene',stats:{stability:59,network:67,contribution:50},relationships:{ruth:1,lottie:1},choices:{ch1:'ride',ch2:'help'}};
 await page.evaluate(data=>{
  localStorage.setItem('power-to-change-381-days-v1',JSON.stringify(data));
  localStorage.setItem('power-to-change-animated-text-v1','off');
 },saved);
 await page.reload({waitUntil:'domcontentloaded'});
 await page.locator('#illustrated-close').click();
 const expander=page.locator('.full-story-context');
 await expect(expander).toBeVisible();
 await expect(expander.locator('summary')).toContainText('Read full character context');
 expect(await expander.evaluate(el=>el.open)).toBe(false);
 await expander.locator('summary').click();
 expect(await expander.evaluate(el=>el.open)).toBe(true);
 await expect(page.locator('.prompt')).toBeVisible();
});

test('final quote exposes Return to conclusion and restores epilogue and saved decisions',async({page})=>{
 await page.goto(base+'game.html',{waitUntil:'domcontentloaded'});
 const saved={version:1,role:'marcus',chapter:5,screen:'ending',stats:{stability:62,network:58,contribution:72},relationships:{mother:1,david:1},choices:{ch1:'quiet',ch2:'schedule',ch2prep:'confirm',ch3talk:'plan',ch3:'behind',ch4:'boundaries',ch5:'teach'}};
 await page.evaluate(data=>{
  localStorage.setItem('power-to-change-381-days-v1',JSON.stringify(data));
  localStorage.setItem('power-to-change-animated-text-v1','off');
 },saved);
 await page.reload({waitUntil:'domcontentloaded'});
 await page.locator('#open-poetic-conclusion').click();
 const dialog=page.locator('#poetic-final-dialog');
 await expect(dialog).toBeVisible();
 const frame=page.frameLocator('#poetic-final-frame');
 await expect(frame.locator('#return-to-conclusion')).toBeHidden();
 await frame.locator('#skip').click();
 await expect(frame.locator('#return-to-conclusion')).toBeVisible();
 await frame.locator('#return-to-conclusion').click();
 await expect(dialog).toBeHidden();
 await expect(page.locator('.historical-afterword')).toBeVisible();
 await expect(page.locator('.reflection-card')).toBeVisible();
 await expect(page.locator('#open-poetic-conclusion')).toBeVisible();
 const actual=await page.evaluate(()=>JSON.parse(localStorage.getItem('power-to-change-381-days-v1')));
 expect(actual.choices).toEqual(saved.choices);
 expect(actual.screen).toBe('ending');
});
