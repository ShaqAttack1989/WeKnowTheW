const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const api=require('../editorial-connections.js');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const groups=api.feeds.map(file=>JSON.parse(read(file.slice(1))).posts);
const posts=api.combine(groups);
test('all 2026 published feed stories are indexed once with working local destinations',()=>{
  const expected=new Set(groups.flat().filter(p=>p&&p.slug&&['byte','feature'].includes(p.type)).map(p=>p.slug));
  assert.equal(posts.length,expected.size);
  assert.ok(posts.length>90);
  for(const post of posts){
    const href=api.href(post);
    assert.ok(href.startsWith('/')&&!href.startsWith('//'),post.slug);
    const file=href.split(/[?#]/)[0].slice(1);
    assert.ok(fs.existsSync(path.join(__dirname,'..',file)),post.slug+': '+file);
    for(const name of post.players||[])assert.ok(api.matchesPlayer(post,name),post.slug+': '+name);
  }
});
test('coverage connects named players across archives and untagged story text',()=>{
  assert.ok(posts.some(p=>p.slug==='union-behind-the-2026-cba'&&api.matchesPlayer(p,'Nneka Ogwumike')));
  assert.ok(posts.some(p=>p.slug==='aja-wilson-100-career-25-point-games'&&api.matchesPlayer(p,"A’ja Wilson")));
  assert.ok(api.matchesPlayer({title:'A’ja Wilson makes history',players:[]},"A'ja Wilson"));
  assert.ok(!api.matchesPlayer({title:'Indiana Fever win',players:[]},'Caitlin Clark'));
  assert.ok(!api.matchesPlayer({sources:[{title:'Nneka Ogwumike'}]},'Nneka Ogwumike'));
  assert.ok(api.matchesPlayer({players:['Steph Talbot']},'Stephanie Talbot'));
  assert.ok(api.matchesPlayer({players:['Iyana Martin']},'Iyana Martín'));
  assert.ok(api.matchesTeam({teams:['New York Liberty']},'New York Liberty'));
});
test('both page entry points load the shared index before consumers',()=>{
  for(const [file,consumer] of [['playerpedia.html','/playerpedia-page.js'],['team.html','/team-dna.js']]){
    const html=read(file);
    assert.ok(html.indexOf('/editorial-connections.js')>=0);
    assert.ok(html.indexOf('/editorial-connections.js')<html.indexOf(consumer));
  }
});
