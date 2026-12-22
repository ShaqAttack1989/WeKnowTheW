function pSafe(v=''){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');}
function initials(name=''){return String(name).trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]?.toUpperCase()||'').join('')||'W';}
const PLAYERPEDIA_PHOTO_OVERRIDES={
  aminatagueye:'https://assets.fiba.basketball/image/upload/w_720,h_960,c_pad,g_north/f_png/q_auto/.headshot--person_269523--competition_208875',
  ajawilson:"https://thekingcenter.org/wp-content/uploads/2026/11/aja-wilson-headshot.webp",
  dawnstaley:"https://assets.tenniscanada.com/production/Generic-Images/GSE/Unmatched-2025/_1200x1200_crop_center-center_90_none_ns/113227/DawnStaley.webp",
  elizabethwilliams:"https://static.wixstatic.com/media/575289_21b12c3ebd3040398674531346a3bbe5~mv2.png/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Elizabeth%20Williams.png",
  mayacaldwell:"https://static.wixstatic.com/media/8121a3_3f3ca5eb866142cbae75b0546b043989~mv2.png",
  alyshaclark:"https://static.wixstatic.com/media/575289_e7f7a038a390467b98d51d9462dbf0e8~mv2.jpg/v1/fill/w_980%2Ch_976%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Alysha%20Clark%202_edited.jpg",
  ezimagbegor:"https://static.wixstatic.com/media/8121a3_3525e963c21d42b3a43f6010524f0f2c~mv2.png",
  chelseagray:"https://static.wixstatic.com/media/8121a3_6616813da4bc4048b7a822e97a514438~mv2.png",
  veronicaburton:"https://cdn.wnba.com/headshots/wnba/latest/1040x760/1631007.png"
};
function playerPhoto(player={}){
  const override=PLAYERPEDIA_PHOTO_OVERRIDES[playerKey(player.name||'')];
  if(override)return override;
  const cutout=[player.officialHeadshot,player.photoCutout].find(value=>/^https?:\/\//i.test(String(value||'').trim()));
  if(cutout)return String(cutout).trim();
  const id=String(player.espnId||'').replace(/[^0-9]/g,'');
  if(id)return `/api/photo?id=${id}`;
  const direct=[player.photo,player.photoThumb,player.headshot].find(value=>/^https?:\/\//i.test(String(value||'').trim()));
  if(!direct)return '';
  const espn=String(direct).match(/headshots\/(wnba|womens-college-basketball)\/players\/full\/(\d+)\.(?:png|jpg)/i);
  if(espn)return `/api/photo?id=${espn[2]}${espn[1]==='wnba'?'':'&league=ncaaw'}`;
  return `/api/photo?src=${encodeURIComponent(String(direct).trim())}`;
}
function avatarMarkup(player={},large=false){
  const photo=playerPhoto(player),name=player.name||'Player';
  const cutout=Boolean(player.officialHeadshot||player.photoCutout);
  const classes=`player-avatar photo-avatar${large?' large':''}`;
  // Keep the initials visible below the image. If a CDN or proxy fails, try
  // the player's other supplied, real-photo URL before showing initials.
  const alternatives=[player.officialHeadshot,player.photoCutout,player.photo,player.photoThumb,player.headshot]
    .filter(value=>/^https?:\/\//i.test(String(value||'').trim())&&String(value).trim()!==photo);
  const backup=alternatives.length?alternatives[0]:'';
  return `<span class="${classes}" aria-hidden="true"><span class="player-avatar-fallback">${pSafe(initials(name))}</span>${photo?`<img class="player-avatar-image${cutout?' player-cutout':''}" src="${pSafe(photo)}" data-portrait-backup="${pSafe(backup)}" alt="" loading="lazy" decoding="async" onerror="if(this.dataset.portraitBackup){this.src=this.dataset.portraitBackup;this.dataset.portraitBackup='';}else{this.style.display='none';}">`:''}</span>`;
}
function prettyDate(value=''){if(!value)return '';const date=new Date(`${String(value).slice(0,10)}T12:00:00`);return Number.isNaN(date.getTime())?value:date.toLocaleDateString([],{month:'short',day:'numeric'});}
function playerKey(value=''){return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');}
function hasMetric(value){return value!==null&&value!==undefined&&String(value).trim()!==''&&Number.isFinite(Number(value));}
function formatTs(value=''){if(!hasMetric(value))return '—';const n=Number(value);return `${(Math.abs(n)<=1?n*100:n).toFixed(1)}%`;}
function compactText(value='',limit=210){const clean=String(value||'').replace(/\s+/g,' ').trim();if(!clean)return '';if(clean.length<=limit)return clean;const cut=clean.slice(0,limit);return `${cut.slice(0,Math.max(cut.lastIndexOf(' '),limit-25)).trim()}…`;}
function itemText(item={}){return item.strMilestone||item.strAchievement||item.strHonour||item.strHonor||item.strAward||item.strName||item.strDescription||item.description||'';}
function normalizeText(value=''){return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').replace(/\s+/g,' ').trim();}
function contentWords(value=''){const stop=new Set(['the','and','for','with','from','that','this','was','were','has','have','had','her','she','his','their','into','wnba','player','basketball']);return new Set(normalizeText(value).split(' ').filter(word=>word.length>3&&!stop.has(word)));}
function overlapsBio(candidate,bio){
  const c=normalizeText(candidate),b=normalizeText(bio);
  if(!c||!b)return false;
  if(b.includes(c))return true;
  const cw=contentWords(candidate);
  if(!cw.size)return false;
  return String(bio).split(/(?<=[.!?])\s+/).some(sentence=>{
    const sw=contentWords(sentence);
    if(!sw.size)return false;
    let shared=0;cw.forEach(word=>{if(sw.has(word))shared+=1;});
    return shared/Math.min(cw.size,sw.size)>=0.72;
  });
}

let playerStoryPosts=[];
function playerStoryHref(post={}){return WKTWEditorialConnections.href(post);}
function playerStorySafeUrl(value=''){
  try{const url=new URL(String(value||''),location.origin);return url.protocol==='https:'?url.href:'';}catch{return'';}
}
function playerStoryDate(value=''){
  const iso=String(value||'').slice(0,10),date=new Date(iso+'T12:00:00');
  return Number.isNaN(date.getTime())?iso:date.toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'});
}
function playerStoryCardMarkup(post={}){
  const href=playerStoryHref(post),image=playerStorySafeUrl(post.image),photoUrl=playerStorySafeUrl(post.imageSourceUrl);
  const people=(Array.isArray(post.players)?post.players:[]).map(pSafe).join(' · ');
  const teams=(Array.isArray(post.teams)?post.teams:[]).map(pSafe).join(' · ');
  const label=(post.type==='feature'?'FOOD FOR THOUGHT':'SNACK SHAK BYTE')+' · '+playerStoryDate(post.published||post.updated);
  return '<article class="player-story-card">'+
    (image?'<div class="player-story-card-media"><img src="'+pSafe(image)+'" alt="'+pSafe(post.imageAlt||post.title||'Player story')+'" loading="lazy" decoding="async" onerror="this.parentElement.hidden=true"></div>':'')+
    '<a class="player-story-card-main" href="'+pSafe(href)+'"><div class="player-story-card-body">'+
    '<span class="player-story-label">'+pSafe(label)+'</span><strong>'+pSafe(post.title||'Player story')+'</strong>'+
    '<p>'+pSafe(post.dek||'Open the Snack Shak Byte for the full update.')+'</p>'+
    (people||teams?'<small>'+[people,teams].filter(Boolean).join(' · ')+'</small>':'')+
    '<b>Read the story →</b></div></a>'+
    (photoUrl?'<div class="player-story-photo-credit">'+pSafe(post.imageCaption||'Player photo')+' · <a href="'+pSafe(photoUrl)+'" target="_blank" rel="noopener noreferrer">Photo source ↗</a></div>':'')+
    '</article>';
}
function playerCoverageMarkup(playerName=''){
  const key=playerKey(playerName);
  const matches=playerStoryPosts.filter(post=>WKTWEditorialConnections.matchesPlayer(post,playerName));
  if(!matches.length)return '';
  const card=post=>{
    const photos=(Array.isArray(post.sections)?post.sections:[]).reduce((all,section)=>all.concat(Array.isArray(section.photos)?section.photos:[]),[]);
    const portrait=photos.find(item=>playerKey(item.player||item.name)===key);
    const image=playerStorySafeUrl(post.playerImages?.[key]||portrait&&portrait.image||post.image);
    return '<a class="player-story-coverage-card" href="'+pSafe(playerStoryHref(post))+'">'+
      (image?'<span class="player-story-profile-photo"><img src="'+pSafe(image)+'" alt="" loading="lazy" decoding="async" onerror="this.parentElement.hidden=true"></span>':'')+
      '<span class="player-story-profile-copy"><strong>'+pSafe(post.title||'Read story')+'</strong><span>'+pSafe(playerStoryDate(post.published))+' · Read the story →</span></span>'+
    '</a>';
  };
  const cards=matches.slice(0,3).map(card).join('');
  const more=matches.length>3?'<details class="player-story-more"><summary>More coverage ('+(matches.length-3)+')</summary><div class="player-story-profile-links">'+matches.slice(3).map(card).join('')+'</div></details>':'';
  return '<section class="profile-subsection player-story-profile"><h4>We Know the W coverage</h4><div class="player-story-profile-links">'+cards+'</div>'+more+'</section>';
}
async function loadPlayerStoryCoverage(){
  const host=document.getElementById('playerStoryGrid');
  try{
    playerStoryPosts=await WKTWEditorialConnections.load();
    if(host&&playerStoryPosts.length)host.innerHTML=playerStoryPosts.slice(0,4).map(playerStoryCardMarkup).join('');
  }catch(error){
    if(host&&host.children.length===0)host.innerHTML='<p class="player-story-empty">Player stories are temporarily unavailable.</p>';
  }
}
const playerStoriesReady=loadPlayerStoryCoverage();

const azGrid=document.getElementById('azGrid'),playerGrid=document.getElementById('playerGrid'),playerSearch=document.getElementById('playerSearch'),playerTeamFilter=document.getElementById('playerTeamFilter'),reset=document.getElementById('resetPlayerFilters'),playerCount=document.getElementById('playerCount'),status=document.getElementById('playerStatus'),modal=document.getElementById('playerModal'),modalBody=document.getElementById('playerModalBody'),modalClose=document.getElementById('playerModalClose');
const liveRosterCount=document.getElementById('liveRosterCount'),liveRosterUpdated=document.getElementById('liveRosterUpdated'),transactionFeed=document.getElementById('transactionFeed'),injuryFeed=document.getElementById('injuryFeed'),movementUpdated=document.getElementById('movementUpdated'),injuryUpdated=document.getElementById('injuryUpdated');
let allPlayers=[],teams=[],letter='';
let advancedByName=new Map();
let advancedFeedReady=false;
let advancedUpdatedAt='';
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const initialPlayerQuery=new URLSearchParams(location.search).get('search');
if(initialPlayerQuery)playerSearch.value=initialPlayerQuery;
azGrid.innerHTML=['<button type="button" class="active" data-letter="">All</button>',...letters.map(l=>`<button type="button" data-letter="${l}">${l}</button>`)].join('');

function playerSurname(player={}){
  const supplied=String(player.lastName||'').trim();
  if(supplied)return supplied;
  const parts=String(player.name||'').trim().split(/\s+/).filter(Boolean);
  return parts[parts.length-1]||'';
}
function activateLetter(value=''){
  letter=value;
  azGrid.querySelectorAll('button').forEach(button=>button.classList.toggle('active',(button.dataset.letter||'')===letter));
}
function clearSearchUrl(){
  const url=new URL(location.href);
  if(!url.searchParams.has('search'))return;
  url.searchParams.delete('search');
  history.replaceState({},'',`${url.pathname}${url.search}${url.hash}`);
}
function playerMatchesTeam(player={},selected=''){
  if(!selected)return true;
  const selectedTeam=teams.find(team=>String(team.id)===String(selected));
  const selectedKey=playerKey(selectedTeam?.name||selected);
  return [player.teamId,player.team,player.lastTeam].some(value=>playerKey(value)===selectedKey);
}
function allWnbaSelection(playerName=''){const key=playerKey(playerName),selections=window.WKTW_SELECTION_TEAMS_2026?.allWnba||{};for(const [group,label] of [['first','First Team'],['second','Second Team']]){const found=(selections[group]||[]).find(player=>playerKey(player.name)===key);if(found)return {label,team:found.team};}return null;}
function filtered(){const q=normalizeText(playerSearch.value),qKey=playerKey(playerSearch.value),team=playerTeamFilter.value;return allPlayers.filter(p=>{const aliases=Array.isArray(p.aliases)?p.aliases.join(' '):'',selection=allWnbaSelection(p.name);const haystack=`${p.name} ${p.displayName||''} ${aliases} ${p.team} ${p.position} ${selection?`2026 All-WNBA ${selection.label}`:''}`;return (!letter||playerSurname(p).toUpperCase().startsWith(letter))&&playerMatchesTeam(p,team)&&(!q||normalizeText(haystack).includes(q)||playerKey(haystack).includes(qKey));});}

function render(){
  const list=filtered();
  playerCount.textContent=`${list.length} ${list.length===1?'player':'players'} shown`;
  playerGrid.innerHTML=list.length?list.map(p=>{const selection=allWnbaSelection(p.name);return `<button class="player-card" type="button" data-player-id="${pSafe(p.id)}">${avatarMarkup(p)}<span class="player-card-copy"><span class="player-card-topline">${pSafe(p.position||'Player')}${p.number?` · #${pSafe(p.number)}`:''}</span><strong>${pSafe(p.name)}</strong>${selection?`<span class="player-card-award-badge">2026 All-WNBA ${pSafe(selection.label)}</span>`:''}<span>${pSafe(p.team||(p.historicalPlayerpedia?'WNBA History':'Current roster'))}</span></span><span class="player-card-arrow">→</span></button>`;}).join(''):'<div class="player-empty"><strong>No players match those filters.</strong><span>Try another letter, team or search.</span></div>';
}

function fillTeams(){playerTeamFilter.innerHTML=['<option value="">All current teams</option>',...teams.map(t=>`<option value="${pSafe(t.id)}">${pSafe(t.name)}</option>`)].join('');}

function renderPlayerWire(payload={}){
  const transactions=Array.isArray(payload.transactions)?payload.transactions:[];
  const injuries=Array.isArray(payload.injuries)?payload.injuries:[];
  const updateDate=payload.liveUpdatesUpdatedAt?new Date(payload.liveUpdatesUpdatedAt):null;
  if(liveRosterCount)liveRosterCount.textContent=`${payload.currentPlayerCount||0} current players · ${payload.historicalPlayerCount||0} historical profiles · ${teams.length} teams`;
  if(liveRosterUpdated)liveRosterUpdated.textContent=updateDate&&!Number.isNaN(updateDate.getTime())?`Roster information checked ${updateDate.toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'})}.`:'Current roster information connected.';
  if(movementUpdated)movementUpdated.textContent=updateDate&&!Number.isNaN(updateDate.getTime())?`Updated ${updateDate.toLocaleDateString([],{month:'short',day:'numeric'})}`:'';
  if(injuryUpdated)injuryUpdated.textContent=updateDate&&!Number.isNaN(updateDate.getTime())?`Updated ${updateDate.toLocaleDateString([],{month:'short',day:'numeric'})}`:'';

  if(transactionFeed)transactionFeed.innerHTML=transactions.length?transactions.slice(0,8).map(item=>`<article class="wire-row"><span class="wire-date">${pSafe(prettyDate(item.date))}</span><div><span class="wire-chip">${pSafe(item.type||'UPDATE')}</span><strong>${pSafe(item.player||'Player')} · ${pSafe(item.team||'WNBA')}</strong><p>${pSafe(item.detail||'Roster update')}</p></div></article>`).join(''):'<div class="wire-row"><strong>No recent movement loaded.</strong></div>';

  const weight=value=>value==='OUT FOR SEASON'?0:value==='OUT'?1:value==='DAY TO DAY'?2:3;
  const sorted=[...injuries].sort((a,b)=>weight(a.status)-weight(b.status)||String(b.updated).localeCompare(String(a.updated)));
  if(injuryFeed)injuryFeed.innerHTML=sorted.length?sorted.slice(0,10).map(item=>`<article class="wire-row"><span class="wire-status ${pSafe(String(item.status||'').toLowerCase().replaceAll(' ','-'))}">${pSafe(item.status||'STATUS')}</span><div><strong>${pSafe(item.player)} · ${pSafe(item.team)}</strong><p>${pSafe(item.reason||'Availability update')} <span class="wire-asof">as of ${pSafe(prettyDate(item.updated))}</span></p></div></article>`).join(''):'<div class="wire-row"><strong>No availability updates loaded.</strong></div>';
}

async function load(){
  try{
    const [rosterResult,advancedResult]=await Promise.allSettled([
      fetch('/api/players?publicCopy=20261009-heidi-search-v2',{headers:{Accept:'application/json'}}).then(async r=>{const payload=await r.json().catch(()=>({}));if(!r.ok)throw new Error(payload.error||'Playerpedia unavailable');return payload;}),
      fetch('/api/advanced-stats?season=2026',{headers:{Accept:'application/json'}}).then(async r=>{const payload=await r.json().catch(()=>({}));if(!r.ok)throw new Error(payload.error||'Advanced stats unavailable');return payload;})
    ]);
    if(rosterResult.status!=='fulfilled')throw rosterResult.reason;
    const payload=rosterResult.value;
    allPlayers=Array.isArray(payload.players)?payload.players:[];
    const existing=new Set(allPlayers.map(player=>playerKey(player.name)));
    (window.WKTWEditorialPlayerProfiles||[]).forEach(player=>{if(!existing.has(playerKey(player.name)))allPlayers.push(player);});
    teams=Array.isArray(payload.teams)?payload.teams:[];
    if(advancedResult.status==='fulfilled'){
      const metrics=Array.isArray(advancedResult.value.players)?advancedResult.value.players:[];
      advancedByName=new Map(metrics.map(item=>[playerKey(item.name),item]));
      advancedFeedReady=metrics.length>0;
      advancedUpdatedAt=advancedResult.value.updatedAt||'';
    }else{
      advancedByName=new Map();
      advancedFeedReady=false;
      advancedUpdatedAt='';
    }
    fillTeams();
    renderPlayerWire(payload);
    const query=new URLSearchParams(location.search),wanted=query.get('search'),wantedTeam=query.get('team');
    if(wantedTeam){const option=[...playerTeamFilter.options].find(item=>item.textContent.trim().toLowerCase()===wantedTeam.trim().toLowerCase());if(option)playerTeamFilter.value=option.value;}
    render();
    if(wanted&&playerKey(playerSearch.value)===playerKey(wanted)&&!window.WPlayerpediaLegacy?.find(wanted)){
      const directMatch=allPlayers.find(player=>[player.name,...(player.aliases||[])].some(name=>playerKey(name)===playerKey(wanted)));
      if(directMatch)openProfile(directMatch.id);
    }
    const partialText=payload.partial?' · some roster feeds retrying later':'';
    const photoCount=allPlayers.filter(player=>playerPhoto(player)).length;
    status.textContent=`${allPlayers.length} Playerpedia profiles · ${payload.currentPlayerCount||0} current · ${payload.historicalPlayerCount||0} historical · ${photoCount} photos · ${advancedFeedReady?'live efficiency metrics connected':'advanced metrics retrying'}${partialText}`;
  }catch(e){
    playerGrid.innerHTML=`<div class="error-box"><strong>Playerpedia roster feed could not load.</strong><span>${pSafe(e.message)}</span></div>`;
    if(transactionFeed)transactionFeed.innerHTML='<div class="wire-row"><strong>Player movement feed unavailable.</strong></div>';
    if(injuryFeed)injuryFeed.innerHTML='<div class="wire-row"><strong>Availability feed unavailable.</strong></div>';
    status.textContent='Roster feed unavailable';
  }finally{
    document.dispatchEvent(new CustomEvent('w:playerpedia-roster-ready'));
  }
}

azGrid.addEventListener('click',e=>{const b=e.target.closest('[data-letter]');if(!b)return;activateLetter(b.dataset.letter||'');playerSearch.value='';clearSearchUrl();render();});
playerSearch.addEventListener('input',()=>{if(letter)activateLetter('');render();});
playerTeamFilter.addEventListener('change',render);
reset.addEventListener('click',()=>{activateLetter('');playerSearch.value='';playerTeamFilter.value='';clearSearchUrl();render();});

function facts(player){
  const careerYears=player.firstWnbaSeason?(player.firstWnbaSeason===player.lastWnbaSeason?String(player.firstWnbaSeason):`${player.firstWnbaSeason}–${player.lastWnbaSeason||'present'}`):'';
  return [['Jersey',player.number?`#${player.number}`:''],['WNBA career',careerYears],['Born',player.birthDate],['From',player.birthPlace],['Nationality',player.nationality],['Height',player.height],['College',player.college]]
    .filter(x=>x[1]).map(([l,v])=>`<div class="profile-fact"><span>${pSafe(l)}</span><strong>${pSafe(v)}</strong></div>`).join('');
}

function uniqueFactCandidate(candidates=[],bio=''){
  for(const candidate of candidates.map(compactText).filter(Boolean)){
    if(!overlapsBio(candidate,bio))return candidate;
  }
  return '';
}

function statsFact(name){
  const row=advancedByName.get(playerKey(name));
  if(!row)return '';
  const per=hasMetric(row.per)?Number(row.per):null;
  const ts=hasMetric(row.tsPct)?formatTs(row.tsPct):'';
  if(row.tsRank&&row.tsPool&&Number(row.tsRank)<=10&&ts)return `${name}'s 2026 true shooting is ${ts}, ranking No. ${row.tsRank} among ${row.tsPool} players in the current advanced table.`;
  if(row.perRank&&row.perPool&&Number(row.perRank)<=10&&per!==null)return `${name}'s 2026 PER is ${per.toFixed(1)}, ranking No. ${row.perRank} among ${row.perPool} players in the current advanced table.`;
  if(per!==null&&ts)return `${name}'s current 2026 advanced line is ${per.toFixed(1)} PER with ${ts} true shooting.`;
  if(per!==null)return `${name}'s current 2026 Player Efficiency Rating is ${per.toFixed(1)}.`;
  if(ts)return `${name}'s current 2026 true-shooting percentage is ${ts}.`;
  return '';
}

function amazingFact(payload,player,name,honors=[]){
  const bio=String(player.description||'').replace(/\s+/g,' ').trim();
  const milestones=(Array.isArray(payload.milestones)?payload.milestones:[]).map(itemText).filter(Boolean);
  const editorial=uniqueFactCandidate([...milestones,...honors],bio);
  if(editorial)return editorial;

  const advanced=statsFact(name);
  if(advanced&&!overlapsBio(advanced,bio))return advanced;
  if(player.historicalPlayerpedia&&player.firstWnbaSeason){
    const years=player.firstWnbaSeason===player.lastWnbaSeason?String(player.firstWnbaSeason):`${player.firstWnbaSeason}–${player.lastWnbaSeason||player.firstWnbaSeason}`;
    return `${name} is part of the all-time Playerpedia archive, with a WNBA career spanning ${years}.`;
  }

  const structured=[];
  if(player.number)structured.push(`${name} wears #${player.number} for ${player.team||'her current WNBA team'}.`);
  if(player.height)structured.push(`${name} is listed at ${player.height}, giving her Playerpedia profile a measurable size marker beyond the bio.`);
  if(player.college&&player.team)structured.push(`${name}'s current Playerpedia path links ${player.college} to ${player.team}.`);
  const fallback=uniqueFactCandidate(structured,bio);
  if(fallback)return fallback;

  return advancedFeedReady?`${name}'s 2026 advanced profile is tracked live and will keep updating as new games are added.`:`${name}'s Playerpedia profile is being tracked separately from the Quick Bio so new facts can be added without repeating it.`;
}

function metricsMarkup(name){
  const row=advancedByName.get(playerKey(name))||{};
  const per=hasMetric(row.per)?Number(row.per).toFixed(1):'—';
  const ts=formatTs(row.tsPct);
  return `<div class="why-metrics"><div class="why-metric"><span>PLAYER EFFICIENCY RATING</span><strong>${pSafe(per)}</strong><small>PER · per-minute all-around production</small></div><div class="why-metric"><span>TRUE SHOOTING</span><strong>${pSafe(ts)}</strong><small>TS% · scoring efficiency across 2s, 3s + free throws</small></div></div>`;
}
function careerMetricsMarkup(player={}){
  const c=player.careerStats;
  if(!c)return '';
  const stat=value=>hasMetric(value)?Number(value).toFixed(1):'0.0';
  const coverage=Number(c.statCoverage||player.statCoverage||0);
  const eligible=coverage>=3;
  const provenance=c.sourceNote?` ${pSafe(c.sourceNote)}`:'';
  const radarStats=[['PTS',c.ppg,30],['REB',c.rpg,15],['AST',c.apg,10],['STL',c.spg,4],['BLK',c.bpg,4]].filter(item=>hasMetric(item[1]));
  const radar=radarStats.length>=3?(()=>{const cx=100,cy=92,r=53;const point=(i,value,max)=>{const a=(-90+i*360/radarStats.length)*Math.PI/180,scale=Math.max(0,Math.min(1,Number(value)/max));return [cx+Math.cos(a)*r*scale,cy+Math.sin(a)*r*scale]};const points=radarStats.map((item,i)=>point(i,item[1],item[2]).map(n=>n.toFixed(1)).join(',')).join(' ');const labels=radarStats.map((item,i)=>{const [x,y]=point(i,item[2],item[2]);return '<text x="'+x.toFixed(1)+'" y="'+(y+4).toFixed(1)+'" text-anchor="middle">'+item[0]+'</text>'}).join('');const spokes=radarStats.map((item,i)=>{const [x,y]=point(i,item[2],item[2]);return '<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'"/>'}).join('');const aria=radarStats.map(item=>item[0]+' '+stat(item[1])).join(', ');return '<div class="profile-radar-wrap"><svg class="profile-radar" viewBox="0 0 200 185" role="img" aria-label="Career stat profile: '+pSafe(aria)+'"><circle cx="100" cy="92" r="53" class="radar-ring"/><circle cx="100" cy="92" r="35" class="radar-ring"/><circle cx="100" cy="92" r="17" class="radar-ring"/>'+spokes+'<polygon points="'+points+'"/>'+labels+'</svg><p>Career stat shape · values scaled to position-neutral reference ranges</p></div>'})():'';
  const sourceUrl=String(c.sourceUrl||'');
  const sourceProtocol=sourceUrl.slice(0,7).toLowerCase()==='http://' || sourceUrl.slice(0,8).toLowerCase()==='https://';
  const source=sourceProtocol?` <a href="${pSafe(sourceUrl)}" target="_blank" rel="noopener">${pSafe(c.sourceLabel||'Career statistics source')} ↗</a>`:'';
  return `<section class="profile-subsection"><h4>WNBA career snapshot</h4>${radar}<div class="why-metrics">
    <div class="why-metric"><span>PPG</span><strong>${pSafe(stat(c.ppg))}</strong><small>career per game</small></div>
    <div class="why-metric"><span>RPG</span><strong>${pSafe(stat(c.rpg))}</strong><small>career per game</small></div>
    <div class="why-metric"><span>APG</span><strong>${pSafe(stat(c.apg))}</strong><small>career per game</small></div>
    <div class="why-metric"><span>SPG</span><strong>${pSafe(stat(c.spg))}</strong><small>career per game</small></div>
    <div class="why-metric"><span>BPG</span><strong>${pSafe(stat(c.bpg))}</strong><small>career per game</small></div>
    <div class="why-metric"><span>WEIGHTED SCORE</span><strong>${pSafe(stat(c.weightedScore))}</strong><small>35% PTS · 20% REB · 20% AST · 12.5% STL · 12.5% BLK</small></div>
  </div><p class="why-source">${pSafe(c.games||0)} games · ${pSafe(c.seasons||0)} seasons · ${coverage}/5 sourced gameplay stats · ${eligible?'eligible for stat-driven Run the W modes':'Playerpedia / Do You Know the W only'}.${provenance}${source}</p></section>`;
}

async function openProfile(id){
  const roster=allPlayers.find(p=>String(p.id)===String(id));
  const initialName=roster?.name||'W';
  modalBody.innerHTML=`<div class="profile-loading">${avatarMarkup(roster||{name:initialName},true)}<div><p class="kicker">PLAYERPEDIA</p><h3 id="playerModalTitle">${pSafe(roster?.name||'Loading…')}</h3><p>Loading profile details and advanced metrics…</p></div></div>`;
  modal.showModal();

  let payload={player:roster||{},honours:[],milestones:[]};
  let detailUnavailable=false;
  if(roster&&!roster.curated&&!roster.historicalPlayerpedia&&!String(id).startsWith('curated-')){
    try{
      const response=await fetch(`/api/player?id=${encodeURIComponent(id)}`,{headers:{Accept:'application/json'}});
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||'Profile unavailable');
      payload=data;
    }catch{detailUnavailable=true;}
  }

  const p={...(roster||{}),...(payload.player||{})};
  if(roster?.team)p.team=roster.team;
  if(roster?.position)p.position=roster.position;
  if(roster?.espnId&&!p.espnId)p.espnId=roster.espnId;
  if(roster?.wnbaId)p.wnbaId=roster.wnbaId;
  if(roster?.officialHeadshot)p.officialHeadshot=roster.officialHeadshot;
  if(roster?.photoCutout)p.photoCutout=roster.photoCutout;
  if(roster?.photo&&!p.photo)p.photo=roster.photo;
  if(roster?.photoThumb&&!p.photoThumb)p.photoThumb=roster.photoThumb;
  const name=p.name||roster?.name||'Player';
  const selection=allWnbaSelection(name);const honors=[...new Set([...(selection?[`2026 All-WNBA ${selection.label}`]:[]),...(payload.honours||[]).map(itemText).filter(Boolean)])].slice(0,12);
  const liveNote=roster?.liveNote?`<section class="profile-subsection live-profile-note"><h4>Current roster note</h4><p>${pSafe(roster.liveNote)}</p></section>`:'';
  const alumniNote=playerKey(name)==='skylardiggins'
    ? '<section class="profile-subsection live-profile-note"><h4>Notre Dame · Special Advisor (Oct. 2026)</h4><p>Skylar Diggins has returned to her alma mater as an outside consultant and special advisor to head coach Niele Ivey, mentoring athletes off the floor in leadership, personal development and brand building until the 2027 Unrivaled season begins. This is not an assistant-coaching appointment.</p><a href="/food-for-thought.html?post=skylar-diggins-returns-notre-dame-special-advisor-2026#story">Read the We Know the W feature →</a></section>' : '';
  const fact=amazingFact(payload,p,name,honors);
  const detailsNote=detailUnavailable?'<p class="profile-data-note">Some biographical details are still loading; current roster and season information remain available.</p>':'';
  const refreshed=advancedUpdatedAt?new Date(advancedUpdatedAt):null;
  const refreshedText=refreshed&&!Number.isNaN(refreshed.getTime())?` Last refreshed ${refreshed.toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}.`:'';
  const statNote=p.historicalPlayerpedia
    ? '<p class="why-source">Career stat sources and methodology appear in the WNBA career snapshot. Missing fields count toward coverage only after they are sourced.</p>'
    : advancedFeedReady?`<p class="why-source">2026 efficiency metrics refresh with official WNBA season data and available advanced-stat sources.${pSafe(refreshedText)}</p>`:'<p class="why-source">Advanced metrics are temporarily unavailable and will repopulate automatically when the season feed reconnects.</p>';
  const currentMetrics=p.historicalPlayerpedia?'':metricsMarkup(name);
  const careerMetrics=careerMetricsMarkup(p);
  await playerStoriesReady;
  const playerCoverage=playerCoverageMarkup(name);
  if(p.editorialProfile){
    const source=/^https:\/\//.test(p.source||'')?`<p><a href="${pSafe(p.source)}" target="_blank" rel="noopener noreferrer">${pSafe(p.sourceLabel)} ↗</a></p>`:'';
    modalBody.innerHTML=`<div class="profile-hero">${avatarMarkup(p,true)}<div><p class="kicker">PLAYERPEDIA · EDITORIAL PROFILE</p><h3 id="playerModalTitle">${pSafe(name)}</h3><p class="profile-teamline">${pSafe([p.team,p.position].filter(Boolean).join(' · '))}</p></div></div><section class="profile-subsection"><h4>Quick bio</h4><p>${pSafe(p.description)}</p>${source}${p.photo&&p.wnbaId?`<p class="profile-data-note">Photo: <a href="https://www.wnba.com/player/${encodeURIComponent(p.wnbaId)}" target="_blank" rel="noopener noreferrer">WNBA ↗</a></p>`:""}</section>${playerCoverage}`;
    return;
  }

  modalBody.innerHTML=`<div class="profile-hero">${avatarMarkup({...p,name},true)}<div><p class="kicker">PLAYERPEDIA</p><h3 id="playerModalTitle">${pSafe(name)}</h3><p class="profile-teamline">${pSafe([p.team||roster?.team,p.position||roster?.position].filter(Boolean).join(' · '))}</p></div></div><div class="profile-facts">${facts(p)}</div>${careerMetrics}${liveNote}${alumniNote}${playerCoverage}${p.description?`<section class="profile-subsection"><h4>Quick bio</h4><p>${pSafe(p.description)}</p></section>`:''}${honors.length?`<section class="profile-subsection"><h4>Honors & awards</h4><div class="profile-tags">${honors.map(h=>{const label=/champion|championship|title/i.test(h)?'🏆':/all-star/i.test(h)?'⭐':/rookie/i.test(h)?'🌟':/mvp|player of the year/i.test(h)?'👑':/olympic|gold medal/i.test(h)?'🥇':'🏅';return `<span class="profile-award-badge"><span aria-hidden="true">${label}</span>${pSafe(h)}</span>`;}).join('')}</div>${selection?`<a class="profile-award-link" href="/all-wnba.html">View the 2026 All-WNBA teams →</a>`:''}</section>`:''}<section class="profile-subsection player-game-links"><h4>Play with \${pSafe(name)}</h4><p>Take her into a lineup or carry her name into a WNBA trivia round.</p><div><a href="https://run-the-w.base44.app/season-simulator?player=\${encodeURIComponent(name)}" target="_blank" rel="noopener">Draft \${pSafe(name)} in Run the W ↗</a><a href="https://playfactorcap.com/?player=\${encodeURIComponent(name)}" target="_blank" rel="noopener">Test your WNBA knowledge in Fact or Cap ↗</a></div></section><section class="why-we-know-her"><span>WHY WE KNOW HER</span><strong>${pSafe(name)} · the numbers + the story.</strong>${currentMetrics}<div class="amazing-fact"><span>AMAZING FACT</span><p>${pSafe(fact)}</p></div>${statNote}</section>${detailsNote}`;
}

playerGrid.addEventListener('click',e=>{const card=e.target.closest('[data-player-id]');if(card)openProfile(card.dataset.playerId);});
modalClose.addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
load();
