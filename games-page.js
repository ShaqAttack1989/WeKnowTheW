const gamesParams=new URLSearchParams(location.search);
const requestedSeason=Number(gamesParams.get('season'));
let gamesSeason=requestedSeason===2026?2026:2027;
const requestedTeam=typeof teamBySlug==='function'?teamBySlug(gamesParams.get('team')||''):null;
let gamesTeam=requestedTeam?String(requestedTeam.name).toLowerCase().replace(/[^a-z0-9]/g,''):'all';
let gamesPayload=null,competitionPayload=null,gamesMode=gamesSeason===2026?'past':'upcoming',gamesCompetition=['season','cup','playoffs'].includes(gamesParams.get('competition'))?gamesParams.get('competition'):'season',gamesRefreshActive=false,liveRefreshActive=false,gamesReloadQueued=false;
const gamesExtrasLoading=new Set();

const CUP_2026_CLIENT_FALLBACK=[
  {id:'2026-commissioners-cup-final',date:'2026-06-30',startTimeUtc:'2026-06-30T20:00:00-04:00',homeTeam:'New York Liberty',awayTeam:'Las Vegas Aces',homeScore:93,awayScore:85,status:'Final',state:'post',completed:true,officialFallback:true,broadcasts:['Prime Video']},
  {id:'2026-cup-was-con-0617',date:'2026-06-17',startTimeUtc:'2026-06-17T19:00:00-04:00',homeTeam:'Washington Mystics',awayTeam:'Connecticut Sun',homeScore:88,awayScore:81,status:'Final',state:'post',completed:true,officialFallback:true},
  {id:'2026-cup-gsv-dal-0617',date:'2026-06-17',startTimeUtc:'2026-06-17T19:30:00-04:00',homeTeam:'Golden State Valkyries',awayTeam:'Dallas Wings',homeScore:91,awayScore:80,status:'Final',state:'post',completed:true,officialFallback:true},
  {id:'2026-cup-lva-phx-0617',date:'2026-06-17',startTimeUtc:'2026-06-17T22:00:00-04:00',homeTeam:'Las Vegas Aces',awayTeam:'Phoenix Mercury',homeScore:86,awayScore:76,status:'Final',state:'post',completed:true,officialFallback:true},
  {id:'2026-cup-por-sea-0617',date:'2026-06-17',startTimeUtc:'2026-06-17T22:00:00-04:00',homeTeam:'Portland Fire',awayTeam:'Seattle Storm',homeScore:94,awayScore:89,status:'Final',state:'post',completed:true,officialFallback:true},
  {id:'2026-cup-min-las-0617',date:'2026-06-17',startTimeUtc:'2026-06-17T22:00:00-04:00',homeTeam:'Minnesota Lynx',awayTeam:'Los Angeles Sparks',homeScore:99,awayScore:83,status:'Final',state:'post',completed:true,officialFallback:true},
  {id:'2026-cup-ind-tor-0616',date:'2026-06-16',startTimeUtc:'2026-06-16T19:00:00-04:00',homeTeam:'Indiana Fever',awayTeam:'Toronto Tempo',homeScore:113,awayScore:91,status:'Final',state:'post',completed:true,officialFallback:true}
];

function gameKey(g={}){return `${g.date||''}|${[g.homeTeam||'',g.awayTeam||''].sort().join('|')}`;}
function gamePair(g={}){return [g.homeTeam||'',g.awayTeam||''].map(name=>String(name).toLowerCase().replace(/[^a-z0-9]/g,'')).sort().join('|');}
function gamePairKey(g={}){return `${String(g.date||g.startTimeUtc||'').slice(0,10)}|${gamePair(g)}`;}
function gameStateRank(g={}){const state=String(g.state||'').toLowerCase();return g.completed||state==='post'||/\bfinal\b/i.test(String(g.status||''))?3:state==='in'?2:1;}
function mergePlayoffGameStates(base=[],fresh=[]){
  const byPair=new Map(fresh.filter(game=>game?.homeTeam&&game?.awayTeam).map(game=>[gamePairKey(game),game]));
  return base.map(game=>{
    const update=byPair.get(gamePairKey(game));
    if(!update)return game;
    const advances=gameStateRank(update)>=gameStateRank(game);
    const merged=advances?{...game,...update}:{...update,...game};
    return {
      ...merged,
      playoff:true,
      round:game.round,
      gameNumber:game.gameNumber,
      homeSeed:game.homeSeed,
      awaySeed:game.awaySeed,
      regularSeasonSeries:game.regularSeasonSeries,
      competitionLabel:game.competitionLabel,
      broadcasts:Array.isArray(update.broadcasts)&&update.broadcasts.length?update.broadcasts:(game.broadcasts||[])
    };
  }).sort((a,b)=>gameTime(a)-gameTime(b));
}
function mergeUnique(primary=[],fallback=[]){
  const map=new Map();
  for(const game of [...fallback,...primary]){
    const key=gameKey(game);
    const current=map.get(key);
    const currentHasScores=current&&Number.isFinite(Number(current.homeScore))&&Number.isFinite(Number(current.awayScore));
    const nextHasScores=Number.isFinite(Number(game.homeScore))&&Number.isFinite(Number(game.awayScore));
    if(!current||!currentHasScores||nextHasScores)map.set(key,game);
  }
  return [...map.values()];
}
function gameTeamCode(name=''){const known={'Minnesota Lynx':'MIN','New York Liberty':'NYL','Golden State Valkyries':'GSV','Dallas Wings':'DAL','Las Vegas Aces':'LVA','Indiana Fever':'IND','Atlanta Dream':'ATL','Washington Mystics':'WAS'};return known[name]||String(name).split(/\s+/).map(word=>word[0]).join('').slice(0,3).toUpperCase();}
function withPlayoffSeries(items=[]){
  const all=competitionPayload?.playoffs?.games||[],series=new Map();
  all.filter(game=>game.completed||String(game.state||'').toLowerCase()==='post'||/\bfinal\b/i.test(String(game.status||''))).forEach(game=>{
    if(!Number.isFinite(Number(game.homeScore))||!Number.isFinite(Number(game.awayScore)))return;
    const round=game.round||'First Round',key=`${round}|${gamePair(game)}`,row=series.get(key)||{wins:new Map()};
    const winner=Number(game.homeScore)>Number(game.awayScore)?game.homeTeam:game.awayTeam;
    row.wins.set(winner,(row.wins.get(winner)||0)+1);series.set(key,row);
  });
  return items.map(game=>{
    const round=game.round||'First Round',row=series.get(`${round}|${gamePair(game)}`),awayWins=row?.wins.get(game.awayTeam)||0,homeWins=row?.wins.get(game.homeTeam)||0;
    let playoffSeriesLabel='Tied 0-0';
    if(awayWins!==homeWins){const leader=awayWins>homeWins?game.awayTeam:game.homeTeam;playoffSeriesLabel=`${gameTeamCode(leader)} leads ${Math.max(awayWins,homeWins)}-${Math.min(awayWins,homeWins)}`;}
    else if(awayWins||homeWins)playoffSeriesLabel=`Tied ${awayWins}-${homeWins}`;
    const seriesTargetWins=round==='Finals'?4:round==='Semifinals'?3:2;
    return {...game,playoffSeriesLabel,seriesTargetWins};
  });
}
function compGames(){
  if(gamesCompetition==='cup'){
    const apiGames=[...(competitionPayload?.cup?.poolGames||[]),...(competitionPayload?.cup?.championshipGames||[])];
    return mergeUnique(apiGames,gamesSeason===2026?CUP_2026_CLIENT_FALLBACK:[]);
  }
  if(gamesCompetition==='playoffs')return withPlayoffSeries(competitionPayload?.playoffs?.games||[]);
  return null;
}
function gameTime(g={}){const t=Date.parse(g.startTimeUtc||`${g.date}T23:59:59-04:00`);return Number.isFinite(t)?t:0;}
function temporal(items=[]){
  const now=Date.now();
  const filtered=items.filter(g=>{
    const t=gameTime(g);
    if(gamesMode==='past')return g.completed===true||String(g.state||'').toLowerCase()==='post'||/\bfinal\b/i.test(String(g.status||''));
    if(gamesMode==='live')return String(g.state||'').toLowerCase()==='in';
    return !g.completed&&String(g.state||'').toLowerCase()!=='in'&&t>=now;
  });
  return filtered.sort((a,b)=>gamesMode==='past'?gameTime(b)-gameTime(a):gameTime(a)-gameTime(b));
}
function bestPlayoffMode(items=compGames()||[]){
  if(items.some(game=>String(game.state||'').toLowerCase()==='in'))return 'live';
  if(items.some(game=>!game.completed&&String(game.state||'').toLowerCase()!=='post'&&gameTime(game)>=Date.now()))return 'upcoming';
  return 'past';
}
function renderGames(){
  const list=document.getElementById('gamesList'),title=document.getElementById('gamesTitle'),past=document.getElementById('gamesPastToggle'),upcoming=document.getElementById('gamesUpcomingToggle'),live=document.getElementById('gamesLiveToggle');
  if(!list||!gamesPayload||!window.WGameCards)return;
  let source;
  if(gamesCompetition==='season')source=gamesMode==='live'?gamesPayload.liveGames||[]:gamesMode==='upcoming'?gamesPayload.upcomingGames||[]:(gamesPayload.pastGames||gamesPayload.recentResults||[]).filter(WGameCards.finalGame);
  else source=temporal(compGames());
  if(window.WGameBroadcasts?.enrichGames)source=WGameBroadcasts.enrichGames(source||[]);
  const items=WGameCards.filter(source||[],gamesTeam);
  const label=gamesCompetition==='cup'?'Commissioner’s Cup':gamesCompetition==='playoffs'?'Playoffs':'Regular Season';
  const seriesKey=document.getElementById('gamesSeriesKey');if(seriesKey)seriesKey.hidden=gamesCompetition!=='playoffs';
  title.textContent=`${gamesSeason} ${gamesSeason===2026?'Archive · ':''}${label} · ${gamesMode==='live'?'Live':gamesMode==='upcoming'?'Upcoming':'Past'} Games`;
  live?.classList.toggle('active',gamesMode==='live');past?.classList.toggle('active',gamesMode==='past');upcoming?.classList.toggle('active',gamesMode==='upcoming');
  live?.setAttribute('aria-pressed',String(gamesMode==='live'));past?.setAttribute('aria-pressed',String(gamesMode==='past'));upcoming?.setAttribute('aria-pressed',String(gamesMode==='upcoming'));
  if(!items.length&&gamesCompetition==='season'&&gamesSeason===2027&&gamesPayload.seasonStatus==='preseason'){
    const message=gamesMode==='past'?['No 2027 games have been played yet.','Results will appear after opening night on May 7.']:gamesMode==='live'?['No 2027 games are live right now.','Live scores will appear here when the season opens May 7.']:['2027 games tip off May 7.','The official 50-game schedule and live standings are available as the season begins.'];
    list.innerHTML=`<div class="schedule-empty"><strong>${message[0]}</strong><p>${message[1]}</p><a href="/live-stats.html?season=2026">Open 2026 stats archive →</a></div>`;return;
  }
  if(!items.length&&gamesCompetition==='playoffs'&&!competitionPayload?.playoffs?.started){
    const start=competitionPayload?.playoffs?.starts||`${gamesSeason}-09-19`;
    const displayDate=new Date(`${start}T12:00:00-04:00`).toLocaleDateString('en-US',{month:'long',day:'numeric'});
    list.innerHTML=`<div class="schedule-empty"><strong>${gamesSeason} Playoffs begin ${displayDate}.</strong><p>The postseason schedule and results will appear here when the bracket is set.</p></div>`;return;
  }
  if(!items.length&&gamesCompetition==='cup'&&gamesSeason===2027){
    list.innerHTML='<div class="schedule-empty"><strong>2027 Commissioner’s Cup pool play: June 1–17.</strong><p>The championship is scheduled for June 29. Matchups and results will update here.</p></div>';return;
  }
  list.innerHTML=WGameCards.render(items,gamesMode,{limit:400,standings:gamesPayload.standings||[]});
}
function setStatus(note=''){
  const status=document.getElementById('gamesStatus');if(!status||!gamesPayload)return;
  const liveCount=gamesCompetition==='playoffs'?(competitionPayload?.playoffs?.games||[]).filter(game=>String(game.state||'').toLowerCase()==='in').length:(gamesPayload.liveGames||[]).length;
  const label=gamesCompetition==='playoffs'?'Playoff':gamesCompetition==='cup'?'Commissioner’s Cup':'Regular-season';
  status.textContent=liveCount?`${liveCount} live now · scores refresh every 10 seconds · ${note||'where to watch synced to WNBA.com'} · Eastern Time`:`${gamesSeason} ${label.toLowerCase()} slate · ${note||'schedule connected'} · Eastern Time`;
}
async function fetchFreshLive(cacheBust=Date.now()){
  const response=await fetch(`/api/live-games?cb=${cacheBust}`,{headers:{Accept:'application/json','Cache-Control':'no-cache'},cache:'no-store'}),payload=await response.json().catch(()=>({}));
  if(!response.ok||!Array.isArray(payload.games))throw new Error(payload.error||'Fresh live feed unavailable');
  return payload;
}
function mergeVerifiedLive(current=[],payload={}){
  const fresh=Array.isArray(payload.games)?payload.games:[];
  return fresh.length||payload.liveStatusVerified===true?fresh:(Array.isArray(current)?current:[]);
}
async function gamesFetchJson(url){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
  try{const response=await fetch(url,{headers:{Accept:'application/json','Cache-Control':'no-cache'},cache:'no-store',signal:controller.signal}),payload=await response.json().catch(()=>({}));if(!response.ok||payload.error)throw new Error(payload.error||'Feed unavailable');return payload;}
  finally{clearTimeout(timer);}
}
async function refreshGamesSupportingFeeds(season,initial,cacheBust){
  if(gamesExtrasLoading.has(season))return;
  gamesExtrasLoading.add(season);
  try{
    const [compResult,officialScheduleResult,liveResult]=await Promise.allSettled([
      gamesFetchJson(`/api/competition?season=${season}&v=20261214-season-aware&cb=${cacheBust}`),
      window.WGameBroadcasts?.loadOfficialSchedule?.(initial,season)||Promise.resolve([]),
      season===2027?fetchFreshLive(cacheBust):Promise.resolve({games:[],todayGames:[]})
    ]);
    if(season!==gamesSeason||!gamesPayload)return;
    const officialGames=officialScheduleResult.status==='fulfilled'&&Array.isArray(officialScheduleResult.value)?officialScheduleResult.value:[];
    if(window.WGameBroadcasts?.enrichPayload)gamesPayload=WGameBroadcasts.enrichPayload(gamesPayload,officialGames);
    if(liveResult.status==='fulfilled')gamesPayload.liveGames=mergeVerifiedLive(gamesPayload.liveGames,liveResult.value);
    else {
      const browserLive=await WGameCards.fetchLiveGames();
      if(season!==gamesSeason)return;
      if(Array.isArray(browserLive))gamesPayload.liveGames=browserLive;
    }
    if(window.WGameBroadcasts?.enrichGames)gamesPayload.liveGames=WGameBroadcasts.enrichGames(gamesPayload.liveGames||[],officialGames);
    competitionPayload=compResult.status==='fulfilled'?compResult.value:{cup:{poolGames:[],championshipGames:[]},playoffs:{games:[],started:false}};
    if(liveResult.status==='fulfilled'&&competitionPayload?.playoffs)competitionPayload.playoffs.games=mergePlayoffGameStates(competitionPayload.playoffs.games||[],liveResult.value.todayGames||liveResult.value.games||[]);
    if(initial&&gamesCompetition==='playoffs')gamesMode=bestPlayoffMode(competitionPayload?.playoffs?.games||[]);
    renderGames();
    setStatus(officialGames.length?'where to watch synced to official WNBA schedule':'broadcast schedule reconnecting');
  }catch{}
  finally{gamesExtrasLoading.delete(season);}
}
async function refreshLiveGames(){
  if(liveRefreshActive||!gamesPayload||gamesSeason!==2027)return;
  liveRefreshActive=true;
  try{
    const payload=await fetchFreshLive();
    const liveGames=mergeVerifiedLive(gamesPayload.liveGames,payload);
    gamesPayload.liveGames=window.WGameBroadcasts?.enrichGames?WGameBroadcasts.enrichGames(liveGames):liveGames;
    if(competitionPayload?.playoffs){
      competitionPayload.playoffs.games=mergePlayoffGameStates(competitionPayload.playoffs.games||[],payload.todayGames||payload.games||[]);
      if(gamesCompetition==='playoffs'){
        const preferred=bestPlayoffMode();
        if(preferred==='live'||gamesMode==='live')gamesMode=preferred;
        renderGames();
      }
    }
    if(gamesCompetition==='season'&&gamesMode==='live')renderGames();
    setStatus('official WNBA live boxscores + ESPN backup');
  }catch{
    try{
      const browserLive=await WGameCards.fetchLiveGames();
      if(Array.isArray(browserLive)){gamesPayload.liveGames=window.WGameBroadcasts?.enrichGames?WGameBroadcasts.enrichGames(browserLive):browserLive;if(gamesCompetition==='season'&&gamesMode==='live')renderGames();setStatus('live backup connected');}
    }catch{}
  }finally{liveRefreshActive=false;}
}

document.getElementById('gamesLiveToggle')?.addEventListener('click',()=>{gamesMode='live';renderGames();refreshLiveGames();});
document.getElementById('gamesUpcomingToggle')?.addEventListener('click',()=>{gamesMode='upcoming';renderGames();});
document.getElementById('gamesPastToggle')?.addEventListener('click',()=>{gamesMode='past';renderGames();});
document.getElementById('gamesTeamFilter')?.addEventListener('change',e=>{gamesTeam=e.target.value||'all';renderGames();});
document.getElementById('gamesSeasonFilter')?.addEventListener('change',event=>{
  gamesSeason=Number(event.target.value)===2026?2026:2027;
  gamesCompetition='season';gamesMode=gamesSeason===2026?'past':'upcoming';
  document.querySelectorAll('[data-games-competition]').forEach(button=>{const on=button.dataset.gamesCompetition==='season';button.classList.toggle('active',on);button.setAttribute('aria-pressed',String(on));});
  const note=document.getElementById('gamesCompetitionNote');
  if(note)note.textContent=gamesSeason===2026?'2026 regular-season archive · 44 games per team':'2027 season opens May 7 · 50 games per team';
  const next=new URL(location.href);next.searchParams.set('season',String(gamesSeason));next.searchParams.delete('competition');history.replaceState(null,'',next);
  loadGames(true);
});
document.querySelectorAll('[data-games-competition]').forEach(button=>button.addEventListener('click',()=>{
  gamesCompetition=button.dataset.gamesCompetition;
  document.querySelectorAll('[data-games-competition]').forEach(b=>{const on=b===button;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
  const note=document.getElementById('gamesCompetitionNote');
  if(gamesCompetition==='cup'){gamesMode=gamesSeason===2026?'past':'upcoming';if(note)note.textContent=gamesSeason===2026?'2026 Cup archive · New York Liberty champions · pool play June 1–17, final June 30':'2027 Cup pool play June 1–17 · championship June 29';}
  else if(gamesCompetition==='playoffs'){gamesMode=gamesSeason===2026?'past':bestPlayoffMode();if(note)note.textContent=gamesSeason===2026?'2026 playoff archive · full results and series history':gamesMode==='live'?'2027 Playoffs live now · scores refresh automatically':'2027 Playoffs begin September 19';}
  else{gamesMode=gamesSeason===2026?'past':'upcoming';if(note)note.textContent=gamesSeason===2026?'2026 regular-season archive · 44 games per team':'2027 season opens May 7 · 50 games per team';}
  renderGames();
}));

async function loadGames(initial=false){
  if(gamesRefreshActive){gamesReloadQueued=true;return;}
  gamesRefreshActive=true;
  const status=document.getElementById('gamesStatus');
  const requestedSeason=gamesSeason,cacheBust=Date.now();
  let statsLoaded=false;
  try{
    const stats=await gamesFetchJson(`/api/stats?season=${requestedSeason}&cb=${cacheBust}`);
    if(requestedSeason!==gamesSeason)return;
    statsLoaded=true;gamesPayload=stats;
    competitionPayload={cup:{poolGames:[],championshipGames:[]},playoffs:{games:[],started:false,starts:`${requestedSeason}-09-19`}};
    const teamFilter=document.getElementById('gamesTeamFilter');
    WGameCards.populateFilter(teamFilter,stats);
    if(teamFilter&&gamesTeam!=='all'&&[...teamFilter.options].some(option=>option.value===gamesTeam))teamFilter.value=gamesTeam;
    else if(teamFilter&&gamesTeam!=='all'){gamesTeam='all';teamFilter.value='all';}
    renderGames();
    setStatus(stats.scheduleComplete?'official WNBA schedule loaded · live scores update as games begin':'schedule feed connected');
    if(initial)WGameCards.loadArtwork().then(renderGames);
  }catch(error){
    if(!gamesPayload||requestedSeason!==gamesSeason){
      gamesPayload={liveGames:[],upcomingGames:[],pastGames:[],standings:[]};
      competitionPayload={cup:{poolGames:[],championshipGames:[]},playoffs:{games:[],started:false}};
      renderGames();
      status.textContent=requestedSeason===2026?'2026 season archive feed temporarily unavailable':'2027 schedule feed temporarily unavailable';
    }
  }finally{gamesRefreshActive=false;if(gamesReloadQueued){gamesReloadQueued=false;void loadGames(true);}}
  if(statsLoaded&&requestedSeason===gamesSeason&&gamesPayload?.seasonStatus!=='preseason')void refreshGamesSupportingFeeds(requestedSeason,initial,cacheBust);
}

const gamesSeasonFilter=document.getElementById('gamesSeasonFilter');
if(gamesSeasonFilter)gamesSeasonFilter.value=String(gamesSeason);
const initialNote=document.getElementById('gamesCompetitionNote');
if(initialNote&&gamesCompetition==='season')initialNote.textContent=gamesSeason===2026?'2026 regular-season archive · 44 games per team':'2027 season opens May 7 · 50 games per team';
loadGames(true);
setInterval(()=>{if(!document.hidden)refreshLiveGames();},10000);
setInterval(()=>{if(!document.hidden)loadGames(false);},60000);
window.addEventListener('focus',refreshLiveGames);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshLiveGames();});



