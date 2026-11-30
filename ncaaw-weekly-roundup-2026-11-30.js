(()=>{
  'use strict';
  const scoreFallback=[
    {date:'2026-11-24',day:'Tue, Nov. 24',away:'South Carolina',awayScore:65,home:'UConn',homeScore:56,tag:'Ranked matchup',note:'Tessa Johnson scored a career-high 32 points.',url:'https://uconnhuskies.com/news/2026/11/25/womens-basketball-no-7-uconn-drops-to-no-1-south-carolina',source:'UConn official recap'},
    {date:'2026-11-28',day:'Sat, Nov. 28',away:'Tennessee State',awayScore:38,home:'South Carolina',homeScore:119,tag:'Ranked result',note:'Justine Loubens scored a career-high 18; Tessa Johnson recorded 11 assists.',url:'https://www.secsports.com/news/2026/11/loubens-johnson-help-no-1-south-carolina-sink-tennessee-state',source:'SEC official recap'},
    {date:'2026-11-28',day:'Sat, Nov. 28',away:'UConn',awayScore:65,home:'Duke',homeScore:48,tag:'Top-five result',note:'Sarah Strong had 25 points, 13 rebounds and six steals.',url:'https://uconnhuskies.com/news/2026/11/28/womens-basketball-strong-powers-no-7-uconn-past-no-5-duke',source:'UConn official recap'},
    {date:'2026-11-29',day:'Sun, Nov. 29',away:'USC',awayScore:90,home:'Iowa State',homeScore:59,tag:'Undefeated streak ends',note:'USC earned its 900th program win; Iowa State took its first loss.',url:'https://usctrojans.com/news/2026/11/29/womens-basketball-no-4-usc-wbb-recap-story',source:'USC official recap'},
    {date:'2026-11-29',day:'Sun, Nov. 29',away:'Alabama A&M',awayScore:41,home:'South Carolina',homeScore:109,tag:'Ranked result',note:'Chloe Kitts posted 11 points and 10 rebounds.',url:'https://www.secsports.com/news/2026/11/no-1-south-carolina-puts-up-109-in-win-vs-alabama-am',source:'SEC official recap'},
    {date:'2026-11-29',day:'Sun, Nov. 29',away:'Memphis',awayScore:65,home:'Ole Miss',homeScore:72,tag:'Seven-point finish',note:'Jada Richard scored 20 points and set a career high with six steals.',url:'https://olemisssports.com/news/2026/11/29/womens-basketball-womens-basketball-picks-up-gritty-win-over-memphis',source:'Ole Miss official recap'}
  ];
  const rankings=[
    {rank:1,team:'South Carolina',record:'9–0',previous:1,results:'W 65–56 vs UConn · W 119–38 vs Tennessee State · W 109–41 vs Alabama A&M'},
    {rank:2,team:'Michigan',record:'7–0',previous:2,results:'W 79–58 vs Miami · W 102–56 vs Toledo'},
    {rank:3,team:'Louisville',record:'11–0',previous:3,results:'W 92–48 vs Akron · W 73–34 vs ETSU'},
    {rank:4,team:'USC',record:'7–1',previous:4,results:'W 100–52 vs Northern Arizona · W 71–55 vs Saint Joseph’s · W 90–59 vs Iowa State'},
    {rank:5,team:'Duke',record:'6–1',previous:5,results:'L 48–65 vs UConn'},
    {rank:6,team:'Texas',record:'8–0',previous:6,results:'W 96–45 vs Southeastern Louisiana · W 112–40 vs Southeast Missouri State'},
    {rank:7,team:'UConn',record:'5–3',previous:7,results:'L 56–65 vs South Carolina · W 65–48 vs Duke'},
    {rank:8,team:'Iowa',record:'7–1',previous:8,results:'W 75–66 vs Utah · W 104–48 vs Navy'},
    {rank:9,team:'LSU',record:'9–0',previous:9,results:'W 103–45 vs Belmont · W 84–65 vs Villanova · W 82–60 vs NC State'},
    {rank:10,team:'UCLA',record:'8–0',previous:10,results:'W 69–56 vs St. John’s · W 67–56 vs Penn'},
    {rank:11,team:'Kentucky',record:'8–0',previous:12,results:'W 74–28 vs Maine · W 92–60 vs South Dakota State'},
    {rank:12,team:'Vanderbilt',record:'8–1',previous:11,results:'W 93–62 vs Arizona · W 71–60 vs Oregon State · W 88–34 vs Georgia State'},
    {rank:13,team:'Notre Dame',record:'7–0',previous:13,results:'W 64–52 vs Davidson · W 78–64 vs West Virginia'},
    {rank:14,team:'Oklahoma',record:'8–0',previous:14,results:'W 86–66 vs Virginia · W 81–64 vs Montana State'},
    {rank:15,team:'TCU',record:'10–0',previous:15,results:'W 75–66 vs Georgia Tech · W 89–74 vs Mississippi State'},
    {rank:16,team:'Washington',record:'8–0',previous:16,results:'W 73–62 vs Oklahoma State · W 82–52 vs UMass'},
    {rank:17,team:'Minnesota',record:'8–0',previous:17,results:'W 89–54 vs Missouri State · W 69–50 vs Cincinnati'},
    {rank:18,team:'Maryland',record:'6–1',previous:18,results:'W 86–53 vs Monmouth · W 75–50 vs Towson'},
    {rank:19,team:'Ohio State',record:'6–2',previous:19,results:'W 94–60 vs VCU'},
    {rank:20,team:'Illinois',record:'6–0',previous:21,results:'W 88–61 vs Marquette · W 73–59 vs Saint Joseph’s'},
    {rank:21,team:'Ole Miss',record:'6–1',previous:19,results:'W 72–65 vs Memphis'},
    {rank:22,team:'West Virginia',record:'6–1',previous:22,results:'W 70–62 vs Florida · L 64–78 vs Notre Dame'},
    {rank:23,team:'Nebraska',record:'7–0',previous:23,results:'W 100–56 vs Kansas City'},
    {rank:24,team:'North Carolina',record:'7–2',previous:24,results:'W 93–33 vs Gardner-Webb · W 85–65 vs Army · W 88–54 vs Brown'},
    {rank:25,team:'Baylor',record:'8–1',previous:null,results:'W 82–56 vs Penn State · W 70–60 vs Seton Hall'}
  ];
  const metricNames={pointsPerGame:'Points per game',totalPoints:'Total points',reboundsPerGame:'Rebounds per game',assistsPerGame:'Assists per game',stealsPerGame:'Steals per game',blocksPerGame:'Blocks per game'};
  const $=id=>document.getElementById(id);
  const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
  const norm=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function dateKey(value){
    const d=new Date(value);
    if(Number.isNaN(d.getTime()))return '';
    const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);
    const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
    return p.year+'-'+p.month+'-'+p.day;
  }
  function dayLabel(key){
    const [y,m,d]=key.split('-').map(Number);
    return new Intl.DateTimeFormat('en-US',{timeZone:'UTC',weekday:'short',month:'short',day:'numeric'}).format(new Date(Date.UTC(y,m-1,d)));
  }
  function fmtUpdated(value){
    const d=new Date(value);
    if(Number.isNaN(d.getTime()))return 'recently';
    return new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(d)+' ET';
  }
  function renderFallbackScores(){
    const day=$('weeklyScoreDate')?.value||'all', query=norm($('weeklyScoreTeam')?.value||'');
    const rows=scoreFallback.filter(game=>(day==='all'||game.date===day)&&(!query||norm(game.away+' '+game.home+' '+game.note).includes(query)));
    const root=$('weeklyScoreCards');
    root.innerHTML=rows.map(game=>{
      const awayWin=game.awayScore>game.homeScore;
      return '<article class="roundup-score-card"><div class="roundup-score-meta"><time datetime="'+esc(game.date)+'">'+esc(game.day)+'</time><span class="roundup-score-tag">'+esc(game.tag)+'</span></div><div class="roundup-score-line"><span class="roundup-score-team '+(awayWin?'winner':'')+'">'+esc(game.away)+'</span><span class="roundup-score-value">'+game.awayScore+'</span><span class="roundup-score-team '+(!awayWin?'winner':'')+'">'+esc(game.home)+'</span><span class="roundup-score-value">'+game.homeScore+'</span></div><p class="roundup-score-note">'+esc(game.note)+'</p><a href="'+esc(game.url)+'" target="_blank" rel="noopener noreferrer">'+esc(game.source)+' ↗</a></article>';
    }).join('')||'<p class="roundup-empty">No featured scores match those filters.</p>';
    $('weeklyScoreCount').textContent='Showing '+rows.length+' featured scores';
    $('scoreMore').hidden=true;
  }
  let allScoreEvents=[],scoreApiReady=false,scoreLimit=24,scoreBusy=false;
  function renderScores(){
    if(!scoreApiReady){renderFallbackScores();return}
    const day=$('weeklyScoreDate')?.value||'all', query=norm($('weeklyScoreTeam')?.value||'');
    const rows=allScoreEvents.filter(event=>{
      const comp=event.competitions?.[0]||{},teams=comp.competitors||[];
      const names=teams.map(c=>c.team?.displayName||c.team?.name||'').join(' ');
      return (day==='all'||dateKey(event.date)===day)&&(!query||norm(names+' '+event.name).includes(query));
    });
    const visible=rows.slice(0,scoreLimit);
    const root=$('weeklyScoreCards');
    root.innerHTML=visible.map(event=>{
      const comp=event.competitions?.[0]||{},teams=(comp.competitors||[]).slice().sort((a,b)=>(a.homeAway==='away'?-1:1)-(b.homeAway==='away'?-1:1));
      const status=comp.status?.type?.shortDetail||comp.status?.type?.description||'Final';
      const dayText=dayLabel(dateKey(event.date));
      const scoreNum=teams.map(t=>Number(t.score));
      const awayWin=scoreNum.length>1&&scoreNum[0]>scoreNum[1];
      const final=/final/i.test(status);
      const lines=teams.map((c,i)=>{
        const winner=final&&scoreNum[i]>scoreNum[1-i];
        return '<span class="roundup-score-team '+(winner?'winner':'')+'">'+esc(c.team?.displayName||c.team?.name||'Team')+'</span><span class="roundup-score-value">'+esc(c.score&&c.score!=='0'?c.score:'—')+'</span>';
      }).join('');
      const links=Array.isArray(event.links)?event.links:[];
      const box=links.find(link=>(link.rel||[]).some(rel=>/boxscore|recap|summary/i.test(rel))&&String(link.href||'').startsWith('https://'));
      return '<article class="roundup-score-card"><div class="roundup-score-meta"><time datetime="'+esc(dateKey(event.date))+'">'+esc(dayText)+'</time><span class="roundup-score-tag">'+esc(status)+'</span></div><div class="roundup-score-line">'+lines+'</div>'+(box?'<a href="'+esc(box.href)+'" target="_blank" rel="noopener noreferrer">Game details ↗</a>':'')+'</article>';
    }).join('')||'<p class="roundup-empty">No games match those filters for Nov. 23–29.</p>';
    $('weeklyScoreCount').textContent='Showing '+visible.length+' of '+rows.length+' games'+(day==='all'?' this week':' on '+dayLabel(day));
    $('scoreMore').hidden=visible.length>=rows.length;
  }
  async function refreshScores(){
    if(scoreBusy)return;
    scoreBusy=true;
    try{
      const response=await fetch('/api/ncaaw-weekly-scores?start=20261123&end=20261129&cb='+Date.now(),{headers:{Accept:'application/json'},cache:'no-store'});
      if(!response.ok)throw new Error('Score feed returned '+response.status);
      const data=await response.json();
      allScoreEvents=(data.events||[]).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
      if(!allScoreEvents.length)throw new Error('No historical scores returned');
      scoreApiReady=true;
      scoreLimit=24;
      $('weeklyScoreStatus').textContent=(data.partial?'Partial ESPN scoreboard data':'Dynamic ESPN scoreboard data')+' · refreshed '+fmtUpdated(data.updatedAt)+' · '+allScoreEvents.length+' Division I games';
      renderScores();
    }catch(error){
      scoreApiReady=false;
      $('weeklyScoreStatus').textContent='ESPN’s historical score feed is temporarily unavailable. Showing verified featured results as a dated snapshot checked Nov. 30.';
      renderFallbackScores();
    }finally{scoreBusy=false}
  }
  function movement(item){
    if(item.previous===null)return 'new';
    const delta=item.previous-item.rank;
    return delta>0?'up':delta<0?'down':'same';
  }
  function movementLabel(item){
    const trend=movement(item);
    if(trend==='new')return ['New entry','rank-up'];
    const delta=item.previous-item.rank;
    if(trend==='up')return ['↑ '+delta+' '+(delta===1?'place':'places'),'rank-up'];
    if(trend==='down')return ['↓ '+Math.abs(delta)+' '+(Math.abs(delta)===1?'place':'places'),'rank-down'];
    return ['— Held at No. '+item.rank,'rank-same'];
  }
  function renderRanks(){
    const filter=$('rankMovement')?.value||'all', query=norm($('rankTeam')?.value||'');
    const rows=rankings.filter(item=>(filter==='all'||movement(item)===filter)&&(!query||norm(item.team).includes(query)));
    $('rankRows').innerHTML=rows.map(item=>{
      const [label,klass]=movementLabel(item);
      return '<tr><td>No. '+item.rank+'</td><td>'+esc(item.team)+'</td><td>'+esc(item.record)+'</td><td class="rank-results">'+esc(item.results)+'</td><td class="roundup-rank-move '+klass+'">'+esc(label)+'</td></tr>';
    }).join('')||'<tr><td colspan="5">No teams match those filters.</td></tr>';
    $('rankCount').textContent='Showing '+rows.length+' of '+rankings.length+' teams';
  }
  function statsMap(entry){const map={};for(const stat of entry?.stats||[])map[stat.name]=stat.displayValue??stat.value;return map}
  function findGroups(node,out=[],parentName=''){
    if(!node||typeof node!=='object')return out;
    if(Array.isArray(node)){node.forEach(item=>findGroups(item,out,parentName));return out}
    if(Array.isArray(node.entries)&&node.entries.some(entry=>entry.team)){
      const own=node.name||node.abbreviation||'';
      out.push({name:/^overall$/i.test(own)?(parentName||'Division I'):own||parentName||'Division I',entries:node.entries});
      return out;
    }
    const next=node.name&&!/^overall$/i.test(node.name)?node.name:(node.abbreviation||parentName);
    for(const [key,value] of Object.entries(node))if(key!=='entries'&&value&&typeof value==='object')findGroups(value,out,next);
    return out;
  }
  function safeUrl(value){try{const u=new URL(String(value||''),location.origin);return u.protocol==='https:'?u.href:''}catch{return ''}}
  function renderConference(data){
    const select=$('conferenceSelect'),root=$('conferenceTable'),source=data?.standings;
    const groups=findGroups(source?.children||source?.standings||source);
    if(!groups.length){select.innerHTML='<option value="">No conference feed</option>';root.innerHTML='<p class="ncaaw-empty">Conference standings are not available from the live feed right now.</p>';return}
    groups.sort((a,b)=>a.name.localeCompare(b.name));
    const old=select.value;
    select.innerHTML=groups.map(group=>'<option value="'+esc(group.name)+'">'+esc(group.name)+'</option>').join('');
    const preferred=groups.find(group=>/^(SEC|Southeastern)( Conference)?$/i.test(group.name));
    select.value=groups.some(group=>group.name===old)?old:(preferred?.name||groups[0].name);
    const group=groups.find(item=>item.name===select.value)||groups[0];
    const rows=group.entries.map(entry=>({team:entry.team||{},stats:statsMap(entry)})).sort((a,b)=>Number(b.stats.winPercent||b.stats.winningPercentage||0)-Number(a.stats.winPercent||a.stats.winningPercentage||0)||Number(b.stats.wins||0)-Number(a.stats.wins||0)||String(a.team.displayName||a.team.name||'').localeCompare(String(b.team.displayName||b.team.name||'')));
    root.innerHTML='<table class="roundup-live-table"><caption class="roundup-sr-only">'+esc(group.name)+' standings</caption><thead><tr><th scope="col">Team</th><th scope="col">Conf.</th><th scope="col">Overall</th></tr></thead><tbody>'+rows.map(({team,stats})=>{
      const name=team.displayName||team.name||'Team',id=team.id||team.teamId;
      const href=safeUrl(team.href||(id?'https://www.espn.com/womens-college-basketball/team/_/id/'+encodeURIComponent(id):''));
      return '<tr><td>'+(href?'<a href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a>':esc(name))+'</td><td>'+esc(stats.wins??'—')+'–'+esc(stats.losses??'—')+'</td><td>'+esc(stats.overall??stats.overallRecord??stats.record??'—')+'</td></tr>';
    }).join('')+'</tbody></table>';
  }
  function renderLeaders(data){
    const leaders=data?.leaders||{},metric=window.roundupLeaderMetric||'pointsPerGame',rows=leaders[metric]||[];
    $('leaderMetricLabel').textContent=metricNames[metric]||'Player leaders';
    $('leaderRows').innerHTML=rows.length?rows.map((player,index)=>{
      const name=esc(player.name||'Player'),url=safeUrl(player.profileUrl);
      const person=url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+name+'</a>':name;
      const team=esc(player.team||'Division I');
      return '<article class="roundup-leader-row"><span class="roundup-leader-rank">'+esc(player.rank||index+1)+'</span><span class="roundup-leader-player"><strong>'+person+'</strong><small>'+team+(player.gamesPlayed?' · '+esc(player.gamesPlayed)+' GP':'')+'</small></span><span class="roundup-leader-value">'+esc(player.displayValue||'—')+'</span></article>';
    }).join(''):'<p class="ncaaw-empty">This leaderboard is unavailable from the live feed. Try refreshing or open the NCAA statistics page.</p>';
  }
  let latestData=null,liveBusy=false;
  async function refreshLive(){
    if(liveBusy)return;
    liveBusy=true;
    const button=$('roundupRefresh');button.disabled=true;
    $('roundupLiveStatus').textContent='Refreshing Division I standings and player leaders…';
    try{
      const response=await fetch('/api/ncaaw-stat-kitchen?cb='+Date.now(),{headers:{Accept:'application/json'},cache:'no-store'});
      if(!response.ok)throw new Error('Live feed unavailable');
      latestData=await response.json();
      renderConference(latestData);renderLeaders(latestData);
      const status=latestData.partial?'Dynamic · partial ESPN data · ':'Dynamic · ';
      $('roundupLiveStatus').textContent=status+'refreshed '+fmtUpdated(latestData.updatedAt)+' · '+(latestData.source||'ESPN Division I data');
    }catch(error){
      $('roundupLiveStatus').textContent='Live feed temporarily unavailable. Try Refresh; the poll and weekly results remain dated snapshots.';
      $('conferenceTable').innerHTML='<p class="ncaaw-error">Standings could not be loaded. Try Refresh or open the NCAA standings link.</p>';
      $('leaderRows').innerHTML='<p class="ncaaw-error">Player leaders could not be loaded. Try Refresh or open the NCAA statistics link.</p>';
    }finally{liveBusy=false;button.disabled=false}
  }
  $('weeklyScoreDate').addEventListener('change',()=>{scoreLimit=24;renderScores()});
  $('weeklyScoreTeam').addEventListener('input',()=>{scoreLimit=24;renderScores()});
  $('scoreMore').addEventListener('click',()=>{scoreLimit+=24;renderScores()});
  $('rankMovement').addEventListener('change',renderRanks);
  $('rankTeam').addEventListener('input',renderRanks);
  $('conferenceSelect').addEventListener('change',()=>latestData&&renderConference(latestData));
  document.querySelectorAll('[data-leader-key]').forEach(button=>button.addEventListener('click',()=>{
    window.roundupLeaderMetric=button.dataset.leaderKey;
    document.querySelectorAll('[data-leader-key]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
    if(latestData)renderLeaders(latestData);
  }));
  $('roundupRefresh').addEventListener('click',()=>{refreshScores();refreshLive()});
  renderRanks();renderFallbackScores();refreshScores();refreshLive();
  window.setInterval(()=>{refreshScores();refreshLive()},10*60*1000);
})();