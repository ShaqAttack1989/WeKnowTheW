function tSafe(value=''){return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');}
function tNorm(value=''){return String(value).toLowerCase().replace(/[^a-z0-9]/g,'');}
function tRgb(value='#000000'){
  const hex=String(value).trim().replace('#','');
  const normalized=hex.length===3?hex.split('').map(character=>character+character).join(''):hex;
  if(!/^[0-9a-f]{6}$/i.test(normalized))return [0,0,0];
  return [0,2,4].map(index=>parseInt(normalized.slice(index,index+2),16));
}
function tHex(rgb=[]){return `#${rgb.map(value=>Math.max(0,Math.min(255,Math.round(value))).toString(16).padStart(2,'0')).join('')}`;}
function tMix(color,target,amount){
  const source=tRgb(color);const destination=tRgb(target);
  return tHex(source.map((value,index)=>value+(destination[index]-value)*amount));
}
function tLuminance(color){
  const channels=tRgb(color).map(value=>{const channel=value/255;return channel<=.04045?channel/12.92:((channel+.055)/1.055)**2.4;});
  return .2126*channels[0]+.7152*channels[1]+.0722*channels[2];
}
function tContrast(first,second){const brighter=Math.max(tLuminance(first),tLuminance(second));const darker=Math.min(tLuminance(first),tLuminance(second));return (brighter+.05)/(darker+.05);}
function tOnColor(background){return tContrast(background,'#17131f')>=tContrast(background,'#ffffff')?'#17131f':'#ffffff';}
function tAccessibleTone(color,background,toward){
  if(tContrast(color,background)>=4.5)return color;
  for(let amount=.08;amount<=1;amount+=.08){const candidate=tMix(color,toward,amount);if(tContrast(candidate,background)>=4.5)return candidate;}
  return toward;
}
function applyTeamAccessibility(teamData={}){
  const root=document.documentElement;
  root.style.setProperty('--team-on-primary',tOnColor(teamData.primary));
  root.style.setProperty('--team-on-secondary',tOnColor(teamData.secondary));
  root.style.setProperty('--team-on-accent',tOnColor(teamData.accent));
  root.style.setProperty('--team-primary-text',tAccessibleTone(teamData.primary,'#ffffff','#17131f'));
  root.style.setProperty('--team-secondary-on-dark',tAccessibleTone(teamData.secondary,'#111217','#ffffff'));
}
function rosterPhoto(player={}){
  const cutout=[player.officialHeadshot,player.photoCutout].find(value=>/^https?:\/\//i.test(String(value||'').trim()));
  if(cutout)return String(cutout).trim();
  const id=String(player.espnId||'').replace(/[^0-9]/g,'');
  if(id)return `/api/photo?id=${id}`;
  const direct=[player.photo,player.photoThumb,player.headshot].find(value=>/^https?:\/\//i.test(String(value||'').trim()));
  if(!direct)return '';
  const espn=String(direct).match(/headshots\/(wnba|womens-college-basketball)\/players\/full\/(\d+)\.(?:png|jpg)/i);
  if(espn)return `/api/photo?id=${espn[2]}${espn[1]==='wnba'?'':'&league=ncaaw'}`;
  return String(direct).trim();
}

const params=new URLSearchParams(location.search);
const slug=params.get('team')||'';
const team=teamBySlug(slug);
const TEAM_SEASON=slug==='connecticut-sun'?2026:2027;
const TEAM_IS_ARCHIVE=TEAM_SEASON===2026;
const guide=typeof teamGuideBySlug==='function'?teamGuideBySlug(slug):null;
const hasFranchiseHub=Boolean(team&&guide);
window.WTeamStatsSeason=TEAM_IS_ARCHIVE?2026:slug==='houston-comets'?2027:Number(params.get('statsSeason'))===2026?2026:2027;
function setTeamStatsSeason(value){
  let season=Number(value)===2026?2026:2027;
  if(slug==='connecticut-sun')season=2026;
  if(slug==='houston-comets')season=2027;
  window.WTeamStatsSeason=season;
  document.querySelectorAll('[data-team-stats-season]').forEach(select=>{select.value=String(season);});
  const next=new URL(location.href);
  if(season===2026&&slug!=='connecticut-sun')next.searchParams.set('statsSeason','2026');else next.searchParams.delete('statsSeason');
  history.replaceState(null,'',next);
  window.dispatchEvent(new CustomEvent('teamStatsSeasonChange',{detail:{season}}));
}
document.querySelectorAll('[data-team-stats-season]').forEach(select=>{
  if(slug==='connecticut-sun'||slug==='houston-comets'){
    const only=slug==='connecticut-sun'?'2026':'2027';
    [...select.options].forEach(option=>{if(option.value!==only)option.remove();});
    select.disabled=true;
  }
  select.value=String(window.WTeamStatsSeason);
  select.addEventListener('change',event=>setTeamStatsSeason(event.target.value));
});
function playoffTeamNames(payload={}){return [...new Set((payload.playoffs?.games||[]).flatMap(game=>[game.homeTeam,game.awayTeam]).filter(Boolean).map(tNorm))];}
const teamCompetitionPromise=fetch('/api/competition?season='+TEAM_SEASON+'&cb='+Date.now(),{headers:{Accept:'application/json','Cache-Control':'no-cache'},cache:'no-store'}).then(async response=>{const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload.error||'Playoff feed unavailable');return payload;}).then(payload=>{window.WTeamPlayoffTeams=playoffTeamNames(payload);return payload;});
window.WTeamCompetitionPromise=teamCompetitionPromise;
teamCompetitionPromise.catch(()=>{window.WTeamPlayoffTeams=[];});

function applyHeaderBackdrop(){
  const backdrop=document.getElementById('teamHeaderBackdrop');
  if(backdrop&&team?.poster)backdrop.style.backgroundImage=`url("${team.poster}")`;
  const skyline=document.getElementById('teamSkyline');
  if(skyline&&team)skyline.innerHTML=skylineSvg(team.skyline);
}

function applyOfficialTeamArtwork(asset){
  const badge=document.getElementById('teamHeroBadge');
  const fallback=document.getElementById('teamHeroBadgeFallback');
  if(asset?.badge){
    badge.src=asset.badge;badge.alt=`${team.name} official logo`;badge.hidden=false;fallback.hidden=true;
    badge.onerror=()=>{badge.hidden=true;fallback.hidden=false;};
  }
  const wordmark=document.getElementById('teamHeroWordmark');
  if(asset?.wordmark){wordmark.src=asset.wordmark;wordmark.alt=`${team.name} wordmark`;wordmark.hidden=false;wordmark.onerror=()=>{wordmark.hidden=true;};}
}

function ordinal(value){
  const number=Number(value);
  if(!Number.isFinite(number)||number<1)return '—';
  const remainder=number%100;
  if(remainder>=11&&remainder<=13)return `${number}th`;
  return `${number}${number%10===1?'st':number%10===2?'nd':number%10===3?'rd':'th'}`;
}
function gamesForTeam(items=[]){return items.filter(game=>tNorm(game.homeTeam)===tNorm(team.name)||tNorm(game.awayTeam)===tNorm(team.name));}
function setOfficialLink(id,label='Official team page ↗'){
  const link=document.getElementById(id);
  if(link){link.href=guide.official;link.textContent=label;}
}

function renderFranchiseGuide(){
  document.getElementById('teamHistoryHeading').textContent=`${team.name}: the franchise timeline.`;
  document.getElementById('teamHistoryIntro').textContent=`From ${guide.established} to the present, the defining chapters of ${team.city}’s WNBA story.`;
  document.getElementById('teamHistoryTimeline').innerHTML=guide.history.map(([year,title,text])=>`<article><time>${tSafe(year)}</time><div><h3>${tSafe(title)}</h3><p>${tSafe(text)}</p></div></article>`).join('');
  const returnHubLink=document.getElementById('teamReturnHubLink');if(returnHubLink){returnHubLink.hidden=!guide.returnHub;if(guide.returnHub){returnHubLink.href=guide.returnHub;returnHubLink.textContent=guide.returnHubLabel||'Franchise return hub';}}
  document.getElementById('teamHonorsIntro').textContent=guide.expansion?'The first entries in Cleveland’s new record book begin in 2028.':`Championships, awards and landmark achievements connected to the ${team.name}.`;
  const wnbaAwards=window.WKTW_SELECTION_TEAMS_2026?.allWnba||{};const teamSelections=[...(wnbaAwards.first||[]).filter(player=>tNorm(player.team)===tNorm(team.name)).map(player=>({player,label:'First Team'})),...(wnbaAwards.second||[]).filter(player=>tNorm(player.team)===tNorm(team.name)).map(player=>({player,label:'Second Team'}))];const selectionCard=teamSelections.length?`<article class="team-honor-selection"><span>2026</span><strong>All-WNBA selections</strong><p>${teamSelections.map(item=>`${tSafe(item.label)}: ${tSafe(item.player.name)}`).join(' · ')}</p><a href="/all-wnba.html">View all ten selections →</a></article>`:'';document.getElementById('teamHonorsGrid').innerHTML=guide.honors.map(([value,title,text],index)=>`<article${index===0?' class="dream-honor-feature"':''}><span>${tSafe(value)}</span><strong>${tSafe(title)}</strong><p>${tSafe(text)}</p></article>`).join('')+selectionCard;
  document.getElementById('teamUniformIntro').textContent=`The visual eras that connect ${team.name} basketball to ${team.city}.`;
  document.getElementById('teamUniformStory').innerHTML=guide.uniforms.map(([kind,title,text])=>`<article><span class="uniform-chip ${tSafe(kind)}" data-team-tag="${tSafe(team.tag)}"></span><div><h3>${tSafe(title)}</h3><p>${tSafe(text)}</p></div></article>`).join('');
  document.getElementById('teamRetiredValue').textContent=guide.retired.value;
  document.getElementById('teamRetiredTitle').textContent=guide.retired.title;
  document.getElementById('teamRetiredText').textContent=guide.retired.text;
  document.getElementById('teamPeopleHeading').textContent=`The people around the ${team.name}.`;
  document.getElementById('teamPeopleGrid').innerHTML=guide.people.map(([label,name,text,image,imageAlt])=>{const key=String(label).toLowerCase();const isOperations=key.includes('general manager')||key.includes('basketball operation')||key.includes('basketball leadership')||key.includes('president');const cultureHref=key.includes('owner')?'/owners.html#ownership':isOperations?'/owners.html#basketball-operations':key.includes('coach')?'/coaches.html':'/courtside-culture.html';return `<article><span>${tSafe(label)}</span>${image?`<img class="team-person-photo" src="${tSafe(image)}" alt="${tSafe(imageAlt||name)}" loading="lazy" decoding="async">`:''}<h3>${tSafe(name)}</h3><p>${tSafe(text)}</p><a href="${cultureHref}">Explore Courtside Culture →</a></article>`}).join('');
  document.getElementById('teamConnectionsHeading').textContent=`${team.name} connects across We Know the W.`;
  document.getElementById('teamVaultConnectionTitle').textContent=`Put ${team.name} in league history`;
  const playerLink=document.getElementById('teamPlayerConnection');
  const playerTitle=document.getElementById('teamPlayerConnectionTitle');
  if(guide.expansion){
    playerLink.href='/expansion-watch.html';playerLink.querySelector('span').textContent='EXPANSION WATCH';playerTitle.textContent='Follow the road to Cleveland’s first roster';
  }else{
    playerLink.href=`/playerpedia.html?team=${encodeURIComponent(team.name)}`;playerTitle.textContent=`Meet every current ${team.name} player`;
  }
  ['teamHistorySource','teamHonorsSource','teamUniformSource'].forEach(id=>setOfficialLink(id,'Official franchise source ↗'));
  setOfficialLink('teamOfficialLink',`Official ${team.name} page ↗`);
  setOfficialLink('teamOfficialNewsLink',`Official ${team.name} news ↗`);
}

function buildTeamSwitcher(){
  const switcher=document.getElementById('teamSwitcher');
  const teams=[...TEAM_DATA,...TEAM_ARCHIVE_DATA,CLEVELAND_SIRENS].filter(item=>typeof teamGuideBySlug==='function'&&teamGuideBySlug(item.slug));
  switcher.innerHTML=teams.map(item=>`<option value="${tSafe(item.slug)}"${item.slug===slug?' selected':''}>${tSafe(item.name)}${item.slug==='cleveland-sirens'?' · 2028':item.archiveLabel?' · 2026 Archive':''}</option>`).join('');
  switcher.addEventListener('change',()=>{location.href=`/team.html?team=${encodeURIComponent(switcher.value)}`;});
  const index=teams.findIndex(item=>item.slug===slug);
  const previous=teams[(index-1+teams.length)%teams.length];
  const next=teams[(index+1)%teams.length];
  const previousLink=document.getElementById('previousTeamLink');
  const nextLink=document.getElementById('nextTeamLink');
  previousLink.href=`/team.html?team=${previous.slug}`;previousLink.textContent=`← ${previous.tag}`;previousLink.setAttribute('aria-label',`Previous franchise: ${previous.name}`);
  nextLink.href=`/team.html?team=${next.slug}`;nextLink.textContent=`${next.tag} →`;nextLink.setAttribute('aria-label',`Next franchise: ${next.name}`);
}

function activateFranchiseHub(){
  document.body.classList.add('franchise-hub-page');
  document.title=`${team.name} | History, Roster, Awards & Live Updates`;
  const description=document.querySelector('meta[name="description"]')||document.head.appendChild(Object.assign(document.createElement('meta'),{name:'description'}));
  description.content=`Explore ${team.name} franchise history, titles, awards, uniforms, leadership, current players and ${guide.expansion?'the road to 2028':TEAM_IS_ARCHIVE?'the 2026 season archive':'automatically updated 2027 games and standings'}.`;
  document.getElementById('teamLocalNav').hidden=false;
  document.getElementById('teamArchive').hidden=false;
  document.getElementById('teamLiveHub').hidden=false;
  document.getElementById('teamIntro').textContent=guide.intro;
  document.getElementById('teamNowHeading').textContent=guide.expansion?'The Sirens, on the road to 2028.':TEAM_IS_ARCHIVE?`${team.name}: 2026 season archive.`:`${team.name}, right now.`;
  document.getElementById('teamNowCopy').textContent=guide.expansion?'Leadership, roster-building and opening-night milestones will update as the expansion franchise takes shape.':TEAM_IS_ARCHIVE?'Connecticut’s 2026 standings, schedule and team statistics remain preserved here. The franchise returns as Houston in 2027.':'The 2027 standings, complete schedule and live scores update here.';
  document.getElementById('teamLocalNav').setAttribute('aria-label',`${team.name} page sections`);
  renderFranchiseGuide();
  buildTeamSwitcher();
}

function teamPlayoffGameRank(game={}){
  const state=String(game.state||'').toLowerCase();
  const status=String(game.status||'').trim();
  const finalStatus=/^(?:final(?:\/.*)?|ft|aet|aot|match finished)$/i.test(status);
  return game.completed===true||state==='post'||finalStatus?3:state==='in'?2:1;
}
function teamPlayoffInstant(game={}){
  const time=Date.parse(game.startTimeUtc||`${game.date||''}T23:59:59-04:00`);
  return Number.isFinite(time)?time:0;
}
function teamPlayoffRoundRank(round=''){
  const value=String(round).toLowerCase();
  return value.includes('final')&&!value.includes('semi')?3:value.includes('semi')?2:1;
}
function teamPlayoffState(competition={}){
  const games=(competition.playoffs?.games||[]).filter(game=>tNorm(game.homeTeam)===tNorm(team.name)||tNorm(game.awayTeam)===tNorm(team.name));
  if(!games.length)return null;
  const grouped=new Map();
  games.forEach(game=>{
    const round=game.round||'First Round',opponent=tNorm(game.homeTeam)===tNorm(team.name)?game.awayTeam:game.homeTeam,key=`${round}|${opponent}`;
    if(!grouped.has(key))grouped.set(key,{round,opponent,games:[]});
    grouped.get(key).games.push(game);
  });
  const series=[...grouped.values()].sort((a,b)=>teamPlayoffRoundRank(b.round)-teamPlayoffRoundRank(a.round)||Math.max(...b.games.map(teamPlayoffInstant))-Math.max(...a.games.map(teamPlayoffInstant)));
  const current=series[0],target=teamPlayoffRoundRank(current.round)===3?4:teamPlayoffRoundRank(current.round)===2?3:2;
  let wins=0,losses=0;
  current.games.forEach(game=>{
    if(teamPlayoffGameRank(game)!==3||!Number.isFinite(Number(game.homeScore))||!Number.isFinite(Number(game.awayScore))||Number(game.homeScore)===Number(game.awayScore))return;
    const winner=Number(game.homeScore)>Number(game.awayScore)?game.homeTeam:game.awayTeam;
    if(tNorm(winner)===tNorm(team.name))wins+=1;else losses+=1;
  });
  const complete=wins>=target||losses>=target,advanced=wins>=target,eliminated=losses>=target;
  const next=current.games.filter(game=>teamPlayoffGameRank(game)<3).sort((a,b)=>teamPlayoffInstant(a)-teamPlayoffInstant(b))[0]||null;
  const latest=current.games.filter(game=>teamPlayoffGameRank(game)===3).sort((a,b)=>teamPlayoffInstant(b)-teamPlayoffInstant(a))[0]||null;
  return {...current,target,wins,losses,complete,advanced,eliminated,next,latest};
}
function renderTeamPlayoffPulse(competition={}){
  const host=document.getElementById('teamPlayoffPulse');if(!host)return;
  const state=teamPlayoffState(competition);
  if(!state){host.hidden=true;host.innerHTML='';return;}
  host.hidden=false;
  const slugByName=typeof teamBySlug==='function'&&Array.isArray(TEAM_DATA)?new Map(TEAM_DATA.map(item=>[tNorm(item.name),item.slug])):new Map();
  const opponentSlug=slugByName.get(tNorm(state.opponent))||'';
  const next=state.next,latest=state.latest;
  const status=state.eliminated?'ELIMINATED':state.advanced?'ADVANCED':state.wins===state.losses?'SERIES TIED':state.wins>state.losses?'SERIES LEAD':'SERIES TRAIL';
  const tone=state.eliminated?'eliminated':state.advanced?'advanced':'active';
  let detail='';
  if(next){
    const dateOnly=String(next.date||'').slice(0,10);
    const dateLabel=dateOnly?new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'short',day:'numeric'}).format(new Date(`${dateOnly}T12:00:00-04:00`)):'';
    let when='Time TBD';
    if(next.startTimeUtc){
      const date=new Date(next.startTimeUtc);
      if(!Number.isNaN(date.getTime()))when=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(date)+' ET';
    }else if(dateLabel)when=`${dateLabel} · Time TBD`;
    detail=`Next: Game ${next.gameNumber||state.games.filter(game=>teamPlayoffGameRank(game)===3).length+1} · ${when}`;
  }else if(latest&&state.complete){
    detail=state.advanced?`${team.name} won the series ${state.wins}-${state.losses}.`:`${team.name} was eliminated ${state.losses}-${state.wins}.`;
  }else detail='The next playoff game is waiting on the official schedule.';
  host.className=`team-playoff-pulse is-${tone}`;
  host.innerHTML=`<div><span>${TEAM_SEASON} PLAYOFFS · ${tSafe(state.round.toUpperCase())}</span><strong>${tSafe(status)}</strong><p>${tSafe(detail)}</p></div><div class="team-playoff-pulse-score"><span>SERIES</span><strong>${state.wins}–${state.losses}</strong><small>vs. ${opponentSlug?`<a href="/team.html?team=${encodeURIComponent(opponentSlug)}">${tSafe(state.opponent)}</a>`:tSafe(state.opponent)}</small></div><nav><a href="/#playoff-bracket">Live bracket →</a><a href="/games.html?season=${TEAM_SEASON}&team=${encodeURIComponent(slug)}">Playoff games →</a></nav>`;
}

function renderTeamSeason(payload={},competition={}){
  if(!hasFranchiseHub||guide.expansion)return;
  const standings=Array.isArray(payload.standings)?payload.standings:[];
  const record=standings.find(item=>tNorm(item.team?.full_name)===tNorm(team.name));
  const hasPlayed=Boolean(record&&(Number(record.games_played||0)>0||Number(record.wins||0)+Number(record.losses||0)>0));
  const waitingForSeason=TEAM_SEASON===2027&&payload.seasonStatus==='preseason';
  const seasonComplete=TEAM_SEASON===2027&&payload.seasonStatus==='complete';
  const stats=[
    {label:'Record',value:hasPlayed?`${record.wins}-${record.losses}`:waitingForSeason?'2027':'—',note:waitingForSeason?'Season opens May 7':'Live standings'},
    {label:'Overall',value:hasPlayed?ordinal(record.overall_rank):'—',note:hasPlayed?'League position':'Not ranked yet'},
    {label:'Streak',value:hasPlayed?record?.streak||'—':'—',note:'Current run',tone:String(record?.streak||'').startsWith('W')?'positive':String(record?.streak||'').startsWith('L')?'negative':''},
    {label:'Last 10',value:hasPlayed?record?.last_ten||'—':'—',note:'Recent form',tone:(()=>{const [wins,losses]=String(record?.last_ten||'').split('-').map(Number);return wins>losses?'positive':losses>wins?'negative':'';})()}
  ];
  document.getElementById('dreamStatGrid').innerHTML=stats.map(item=>`<article${item.tone?` class="${item.tone}"`:''}><span>${tSafe(item.label)}</span><strong>${tSafe(item.value)}</strong><small>${tSafe(item.note)}</small></article>`).join('');
  const playoffGames=(competition.playoffs?.games||[]).filter(game=>tNorm(game.homeTeam)===tNorm(team.name)||tNorm(game.awayTeam)===tNorm(team.name));
  const playoffFallback=TEAM_SEASON===2026?'2026-09-27':'2027-09-19';
  const playoffStarted=Boolean(competition.playoffs?.started)||Date.now()>=Date.parse(`${competition.playoffs?.starts||playoffFallback}T00:00:00-04:00`);
  const playoffUpcoming=playoffGames.filter(game=>teamPlayoffGameRank(game)<3).sort((a,b)=>teamPlayoffInstant(a)-teamPlayoffInstant(b));
  const playoffPast=playoffGames.filter(game=>teamPlayoffGameRank(game)===3).sort((a,b)=>teamPlayoffInstant(b)-teamPlayoffInstant(a));
  const upcoming=(playoffStarted?playoffUpcoming:gamesForTeam(Array.isArray(payload.upcomingGames)?payload.upcomingGames:[])).slice(0,3);
  const past=(playoffStarted?playoffPast:gamesForTeam(Array.isArray(payload.pastGames)?payload.pastGames:Array.isArray(payload.recentResults)?payload.recentResults:[])).slice(0,3);
  const activeSeries=playoffStarted?teamPlayoffState(competition):null;
  let playoffSeriesLabel='Series score unavailable';
  if(activeSeries){
    const {wins,losses,opponent}=activeSeries,total=wins+losses;
    if(total===0)playoffSeriesLabel=activeSeries.games.some(game=>teamPlayoffGameRank(game)===3)?'Series score unavailable':'Tied 0-0';
    else if(wins===losses)playoffSeriesLabel=`Tied ${wins}-${losses}`;
    else{
      const leader=wins>losses?team.name:opponent;
      const leaderTag=(typeof teamByName==='function'?teamByName(leader)?.tag:null)||(tNorm(leader)===tNorm(team.name)?team.tag:leader);
      playoffSeriesLabel=`${leaderTag} leads ${Math.max(wins,losses)}-${Math.min(wins,losses)}`;
    }
  }
  const labelSeries=items=>items.map(game=>({...game,playoffSeriesLabel,seriesTargetWins:activeSeries?.target||undefined}));
  renderTeamPlayoffPulse(competition);
  const renderGames=()=>{
    if(!window.WGameCards)return;
    const fullSchedule=`/games.html?season=${TEAM_SEASON}&team=${encodeURIComponent(slug)}`;
    const fullScheduleLink=document.getElementById('teamFullScheduleLink'),fullResultsLink=document.getElementById('teamFullResultsLink');
    if(fullScheduleLink)fullScheduleLink.href=fullSchedule;
    if(fullResultsLink)fullResultsLink.href=fullSchedule;
    document.getElementById('dreamUpcomingGames').innerHTML=upcoming.length
      ? WGameCards.render(labelSeries(upcoming),'upcoming',{limit:3,standings})
      : `<div class="schedule-empty"><strong>${TEAM_IS_ARCHIVE?'No further 2026 games.':waitingForSeason?'The 2027 season tips off May 7.':seasonComplete?'The 2027 regular season is complete.':'No upcoming 2027 games returned yet.'}</strong><p>${TEAM_IS_ARCHIVE?'Open the archived season schedule for the complete record.':waitingForSeason?'The full 50-game schedule is available from this team hub.':seasonComplete?'Open the season schedule for the complete results.':'Check the full schedule for the next confirmed game.'}</p><a href="${fullSchedule}">Open full schedule →</a></div>`;
    document.getElementById('dreamRecentGames').innerHTML=past.length
      ? WGameCards.render(labelSeries(past),'past',{limit:3,standings})
      : `<div class="schedule-empty"><strong>${TEAM_IS_ARCHIVE?'No archived results returned.':'No 2027 finals yet.'}</strong><p>Completed game results will appear here as the season unfolds.</p></div>`;
  };
  renderGames();window.WGameCards?.loadArtwork().then(renderGames);
  const updated=payload.updatedAt?new Date(payload.updatedAt):null;
  const time=updated&&!Number.isNaN(updated.getTime())?new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(updated):'just now';
  document.getElementById('dreamFeedStatus').innerHTML=`<span aria-hidden="true"></span> Live feed updated ${tSafe(time)} ET`;
}

function renderTeamSeasonError(){
  if(!hasFranchiseHub||guide.expansion)return;
  document.getElementById('dreamFeedStatus').textContent='Live season feed temporarily unavailable';
  document.getElementById('dreamUpcomingGames').innerHTML='<div class="schedule-empty"><strong>Upcoming games could not load.</strong><p>Use the full Games page or try again shortly.</p></div>';
  document.getElementById('dreamRecentGames').innerHTML='<div class="schedule-empty"><strong>Recent results could not load.</strong><p>Use Live Stats or try again shortly.</p></div>';
}

function renderExpansionNow(){
  document.getElementById('dreamStatGrid').innerHTML=[['Launch','2028','Opening season'],['Home',guide.arena,'Cleveland, Ohio'],['Roster','TBA','Expansion build'],['Status','Building','Front office + operations']].map(([label,value,note])=>`<article><span>${tSafe(label)}</span><strong>${tSafe(value)}</strong><small>${tSafe(note)}</small></article>`).join('');
  document.getElementById('dreamUpcomingGames').innerHTML='<div class="schedule-empty"><strong>Opening schedule coming later.</strong><p>The 2028 schedule will appear here after the league releases it.</p></div>';
  document.getElementById('dreamRecentGames').innerHTML='<div class="schedule-empty"><strong>A new record book.</strong><p>Cleveland’s first final score will begin this franchise chapter in 2028.</p></div>';
  document.getElementById('dreamFeedStatus').innerHTML='<span aria-hidden="true"></span> Expansion watch active';
  document.getElementById('dreamTeamUpdates').innerHTML='<div class="dream-wire-clear"><span aria-hidden="true">CLE</span><div><strong>The roster build is ahead.</strong><p>Official leadership, draft and player announcements will connect here as Cleveland moves toward opening night.</p></div></div>';
}

function shortUpdateDate(value=''){
  const date=new Date(`${String(value).slice(0,10)}T12:00:00`);
  return Number.isNaN(date.getTime())?String(value||'Current'):new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(date);
}
function renderTeamRosterUpdates(payload={}){
  if(!hasFranchiseHub||guide.expansion)return;
  const transactions=(Array.isArray(payload.transactions)?payload.transactions:[]).filter(item=>tNorm(item.team)===tNorm(team.name)).map(item=>({kind:item.type||'Movement',player:item.player||'Team update',detail:item.detail||'Roster update',date:item.date||''}));
  const injuries=(Array.isArray(payload.injuries)?payload.injuries:[]).filter(item=>tNorm(item.team)===tNorm(team.name)&&!['AVAILABLE','ACTIVE','CLEARED'].includes(String(item.status||'').toUpperCase())).map(item=>({kind:item.status||'Availability',player:item.player||'Player update',detail:item.reason||'Availability update',date:item.updated||''}));
  const updates=[...transactions,...injuries].sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,4);
  document.getElementById('dreamTeamUpdates').innerHTML=updates.length?updates.map(item=>`<article><div><span>${tSafe(item.kind)}</span><time>${tSafe(shortUpdateDate(item.date))}</time></div><strong>${tSafe(item.player)}</strong><p>${tSafe(item.detail)}</p></article>`).join(''):`<div class="dream-wire-clear"><span aria-hidden="true">✓</span><div><strong>No active ${tSafe(team.name)} updates in the feed.</strong><p>The roster and availability report will refresh here when a new item is posted.</p></div></div>`;
}

async function loadTeamPage(){
  const recordEl=document.getElementById('teamRecord');
  const pctEl=document.getElementById('teamPct');
  const roster=document.getElementById('teamRoster');
  const rosterStatus=document.getElementById('rosterStatus');
  if(guide.expansion){
    recordEl.textContent='2028';pctEl.textContent='Expansion debut season';
    rosterStatus.textContent='Cleveland’s first roster will appear here as players are officially announced.';
    roster.innerHTML='<div class="team-expansion-roster"><strong>The first Sirens roster is still ahead.</strong><p>Follow Expansion Watch for the road to the expansion draft and opening night.</p><a href="/expansion-watch.html">Open Expansion Watch →</a></div>';
    const playerButton=document.getElementById('rosterPlayerpediaLink');playerButton.href='/expansion-watch.html';playerButton.textContent='Follow the road to 2028 →';
    renderExpansionNow();return;
  }
  const snapshotLabel=document.getElementById('teamSnapshotLabel');
  if(snapshotLabel)snapshotLabel.textContent=TEAM_IS_ARCHIVE?'2026 archive':'2027 snapshot';
  const panelSeasonLabel=document.getElementById('teamSeasonPanelLabel');
  if(panelSeasonLabel)panelSeasonLabel.textContent=TEAM_IS_ARCHIVE?'2026 ARCHIVE':'2027 SEASON';
  const rosterRequest=fetch('/api/players?artwork=transparent-v1&roster=20261214-team-leaders',{headers:{Accept:'application/json'}}).then(async response=>{const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload.error||'Roster unavailable');return payload;});
  window.WTeamRosterRequest=rosterRequest;
  const statsRequest=fetch('/api/stats?season='+TEAM_SEASON,{headers:{Accept:'application/json'}}).then(async response=>{const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload.error||'Stats unavailable');return payload;});
  const supportRequests=Promise.allSettled([
    rosterRequest,
    fetch('/api/teams?currentLogos=20260925',{headers:{Accept:'application/json'}}).then(async response=>{const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload.error||'Team artwork unavailable');return payload;}),
    teamCompetitionPromise
  ]);
  const [statsResult]=await Promise.allSettled([statsRequest]);
  if(statsResult.status==='fulfilled'){
    const standings=Array.isArray(statsResult.value.standings)?statsResult.value.standings:[];
    const record=standings.find(item=>tNorm(item.team?.full_name)===tNorm(team.name));
    const hasPlayed=Boolean(record&&(Number(record.games_played||0)>0||Number(record.wins||0)+Number(record.losses||0)>0));
    if(hasPlayed){recordEl.textContent=`${record.wins}-${record.losses}`;pctEl.textContent=`${Number(record.win_percentage).toFixed(3)} win percentage · ${TEAM_SEASON}`;}
    else{recordEl.textContent=TEAM_IS_ARCHIVE?'2026':'2027';pctEl.textContent=statsResult.value.seasonStatus==='preseason'?'Season begins May 7':TEAM_IS_ARCHIVE?'Final Connecticut season · archive':statsResult.value.seasonStatus==='complete'?'Season complete':'No completed games yet';}
    const seasonStatus=statsResult.value.seasonStatus||'';
    const nowCopy=document.getElementById('teamNowCopy');
    if(nowCopy&&!TEAM_IS_ARCHIVE)nowCopy.textContent=seasonStatus==='preseason'?'The 2027 standings, complete schedule and live scores update here. Opening night is May 7.':seasonStatus==='complete'?'The 2027 regular season is complete. Standings, schedule and results remain available here.':'The 2027 standings, complete schedule and live scores update here as games are played.';
    const seasonNote=document.getElementById('teamSeasonNote');
    if(seasonNote)seasonNote.textContent=TEAM_IS_ARCHIVE?'Connecticut’s final 2026 schedule and results are preserved in this franchise archive.':seasonStatus==='preseason'?'The 2027 schedule is available now. Regular-season stats begin after opening night on May 7.':seasonStatus==='complete'?'The 2027 regular-season schedule and final results remain available here.':'The 2027 schedule and live scores refresh here. Team statistics update as games are completed.';
    renderTeamSeason(statsResult.value,{cup:{poolGames:[],standings:[]},playoffs:{games:[],started:false,starts:`${TEAM_SEASON}-09-19`}});
  }else{recordEl.textContent=TEAM_IS_ARCHIVE?'2026':'2027';pctEl.textContent=TEAM_IS_ARCHIVE?'Archive feed temporarily unavailable':'2027 feed temporarily unavailable';renderTeamSeasonError();}
  const [playersResult,teamsResult,competitionResult]=await supportRequests;
  if(teamsResult.status==='fulfilled'){
    const assets=Array.isArray(teamsResult.value.teams)?teamsResult.value.teams:[];
    const asset=assets.find(item=>tNorm(item.name)===tNorm(team.name));if(asset)applyOfficialTeamArtwork(asset);
  }
  if(statsResult.status==='fulfilled'&&competitionResult.status==='fulfilled')renderTeamSeason(statsResult.value,competitionResult.value);
  else if(statsResult.status!=='fulfilled'&&competitionResult.status==='fulfilled')renderTeamPlayoffPulse(competitionResult.value);
  if(playersResult.status==='fulfilled'){
    const allPlayers=Array.isArray(playersResult.value.players)?playersResult.value.players:[];
    const teamPlayers=allPlayers.filter(player=>tNorm(player.team)===tNorm(team.name));
    rosterStatus.textContent=teamPlayers.length?`${teamPlayers.length} current players loaded automatically.`:team.slug==='houston-comets'?'The 2027 Comets roster will appear here as the team announces its players.':'The current roster feed did not return players for this team yet.';
    roster.innerHTML=teamPlayers.length?teamPlayers.map(player=>{
      const photo=rosterPhoto(player);const cutout=Boolean(player.officialHeadshot||player.photoCutout);
      return `<a class="team-roster-card" href="/playerpedia.html?search=${encodeURIComponent(player.name)}"><span class="team-roster-media"><span class="team-roster-number">${tSafe(player.number?`#${player.number}`:'W')}</span>${photo?`<img class="team-roster-photo${cutout?' player-cutout':''}" src="${tSafe(photo)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</span><span><strong>${tSafe(player.name)}</strong><span>${tSafe(player.position||'Player')}</span></span></a>`;
    }).join(''):team.slug==='houston-comets'?'<div class="team-expansion-roster"><strong>Houston’s 2027 roster is still taking shape.</strong><p>Player profiles will appear here when the team’s roster feed is available.</p><a href="/player-movement.html">Follow player movement →</a></div>':'<div class="team-error">Current roster details are temporarily unavailable. Playerpedia remains accessible.</div>';
    // The combined update desk is rendered by team-availability.js; keep roster loading separate.
  }else{
    rosterStatus.textContent='Current roster temporarily unavailable.';
    roster.innerHTML='<div class="team-error">The roster feed could not load right now. Try Playerpedia or return later.</div>';
    // The combined update desk handles its own partial-feed and error states.
  }
}

if(!team){
  document.getElementById('genericTeamOverview').hidden=false;document.getElementById('current-roster').hidden=true;
  document.getElementById('teamName').textContent='Team not found';document.getElementById('teamIntro').textContent='Choose a franchise from Around the W.';
  document.getElementById('teamRecord').textContent='—';document.getElementById('teamPct').textContent='No team selected';
}else{
  document.documentElement.style.setProperty('--team-primary',team.primary);document.documentElement.style.setProperty('--team-secondary',team.secondary);document.documentElement.style.setProperty('--team-accent',team.accent);document.documentElement.style.setProperty('--team-text',team.text);
  applyTeamAccessibility(team);
  const hero=document.getElementById('teamHero');['primary','secondary','accent','text'].forEach(key=>hero.style.setProperty(`--team-${key}`,team[key]));
  applyHeaderBackdrop();document.title=`${team.name} | Around the W`;
  document.getElementById('teamName').textContent=team.name;document.getElementById('teamIntro').textContent=`${team.city} · current season, roster, history and culture in one franchise home.`;
  document.getElementById('teamCrumb').textContent=team.name;document.getElementById('teamTag').textContent=team.tag;document.getElementById('teamHeroBadgeFallback').textContent=team.tag;
  document.getElementById('rosterHeading').textContent=`${team.name} roster`;
  const playerpediaHref=`/playerpedia.html?team=${encodeURIComponent(team.name)}`;
  document.getElementById('teamPlayerpediaLink').href=playerpediaHref;document.getElementById('rosterPlayerpediaLink').href=playerpediaHref;document.getElementById('rosterPlayerpediaLink').textContent=`Open ${team.name} in Playerpedia →`;
  const hideRelatedPlayoffBoard=()=>{
    const board=document.querySelector('#relatedDashboardRoutes a[href="/playoff-player-rankings.html"]');
    if(!board)return false;
    board.remove();return true;
  };
  const hideRelatedPlayoffBoardWhenAdded=()=>{
    if(hideRelatedPlayoffBoard()||!document.body)return;
    const observer=new MutationObserver(()=>{
      if(hideRelatedPlayoffBoard())observer.disconnect();
    });
    observer.observe(document.body,{childList:true,subtree:true});
    window.setTimeout(()=>observer.disconnect(),10000);
  };
  teamCompetitionPromise.then(()=>{
    const madePlayoffs=hasFranchiseHub&&!guide.expansion&&window.WTeamPlayoffTeams?.includes(tNorm(team.name));
    if(!madePlayoffs){hideRelatedPlayoffBoardWhenAdded();return;}
    const link=document.createElement('a');link.id='teamPlayoffRankingsLink';link.className='dream-heading-link';link.href='/playoff-player-rankings.html?team='+encodeURIComponent(team.name)+'#rankings';link.textContent='Playoff player rankings →';
    document.getElementById('rosterPlayerpediaLink').parentElement.appendChild(link);
  }).catch(hideRelatedPlayoffBoardWhenAdded);
  if(hasFranchiseHub){activateFranchiseHub();loadTeamPage();}
  else{document.getElementById('genericTeamOverview').hidden=false;loadTeamPage();}
}


