const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {selectStories,allocateStories}=require('../homepage-fresh-stories.js');
const read=file=>fs.readFileSync(file,'utf8');
test('a quiet week never repeats lead stories in the weekly panel',()=>{
 const now=Date.parse('2026-12-22T18:00:00Z');
 const posts=[0,1,2].map(i=>({slug:'s'+i,title:'Story '+i,type:'feature',published:'2026-12-22'}));
 const plan=allocateStories(selectStories([posts],now),now);
 assert.equal(plan.newest.length,3);
 assert.equal(plan.weekly.length,0);
});
test('homepage preserves distinct season links and valid shortcuts',()=>{
 const home=read('index.html'),nav=read('site.js'),specials=read('homepage-specials.js');
 assert.equal((home.match(/href="\/stat-kitchen.html#2026-playoff-archive"/g)||[]).length,1);
 assert.match(home,/href="\/wnba-2027-key-dates.html"/);
 assert.doesNotMatch(specials,/heroButton\.textContent/);
 assert.doesNotMatch(nav,/#draftLotteryCountdown/);
 assert.match(nav,/\['Live Desk','#live'\]/);
 assert.match(nav,/section-shortcuts-disclosure/);
});
test('article pages share reading styles and archive links have a destination',()=>{
 for(const page of ['food-for-thought.html','snack-shak-bytes.html']){
  assert.match(read(page),/food-for-thought-readability.css\?v=20261222/);
 }
 assert.match(read('snack-shak-collections.js'),/storyDateMeta\(post\)/);
 assert.match(read('starting-five.html'),/id="honorableMentionJump"[^>]*hidden/);
 assert.match(read('starting-five-page.js'),/section.id='honorable-mention'/);
});
test('quiet weeks show distinct recent coverage without repeating featured cards',()=>{
 const now=Date.parse('2026-12-22T18:00:00Z');
 const posts=['2026-12-22','2026-12-22','2026-12-21','2026-12-18','2026-12-15'].map((published,i)=>({slug:'s'+i,title:'Story '+i,type:'feature',published}));
 const plan=allocateStories(selectStories([posts],now),now);
 assert.equal(plan.weekly.length,0);
 assert.deepEqual(plan.recent.map(p=>p.slug),['s3','s4']);
 assert.ok(plan.recent.every(p=>!plan.newest.some(n=>n.slug===p.slug)));
 assert.match(read('homepage-week-live.js'),/Stories could not connect/);
});
test('current-week stories take precedence over recent archive coverage',()=>{
 const now=Date.parse('2026-12-22T18:00:00Z');
 const posts=['2026-12-22','2026-12-22','2026-12-21','2026-12-21','2026-12-18'].map((published,i)=>({slug:'s'+i,title:'Story '+i,type:'feature',published}));
 const plan=allocateStories(selectStories([posts],now),now);
 assert.deepEqual(plan.weekly.map(p=>p.slug),['s3']);
 assert.match(read('homepage-week-live.js'),/plan.weekly.length\?plan.weekly/);
});
