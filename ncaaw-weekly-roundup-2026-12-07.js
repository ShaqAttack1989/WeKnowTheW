(()=>{
  'use strict';
  const scoreFallback=[{"date":"2026-12-02","day":"Wed, Dec. 2","away":"Louisville","awayScore":72,"home":"Texas","homeScore":84,"tag":"Top-five matchup","note":"Madison Booker scored a season-high 32; Texas forced 22 turnovers.","url":"https://texaslonghorns.com/news/2026/12/3/womens-basketball-no-5-texas-womens-basketball-defeats-no-3-louisville-84-72","source":"Texas Athletics"},{"date":"2026-12-03","day":"Thu, Dec. 3","away":"Oklahoma","awayScore":76,"home":"Syracuse","homeScore":84,"tag":"Unranked upset","note":"Emely Rodriguez scored 17 as Syracuse beat No. 14 Oklahoma.","url":"https://cuse.com/news/2026/12/3/womens-basketball-orange-take-down-no-14-oklahoma-in-sec-acc-challenge-84-76","source":"Syracuse Athletics"},{"date":"2026-12-03","day":"Thu, Dec. 3","away":"South Carolina","awayScore":77,"home":"Duke","homeScore":65,"tag":"Ranked result","note":"No. 1 South Carolina handed No. 9 Duke its first loss of the week.","url":"https://www.secsports.com/schedule/basketball-w?end_date=2026-12-03&start_date=2026-12-02","source":"SEC"},{"date":"2026-12-03","day":"Thu, Dec. 3","away":"Tennessee","awayScore":74,"home":"Virginia Tech","homeScore":75,"tag":"One-point finish","note":"Leila Wells scored a career-high 21 and hit the go-ahead free throw with five seconds left.","url":"https://hokiesports.com/news/2026/12/04/virginia-tech-extends-unbeaten-start-rallies-past-rv-tennessee-for-75-74-secacc-challenge-victory","source":"Virginia Tech Athletics"},{"date":"2026-12-05","day":"Sat, Dec. 5","away":"Oklahoma","awayScore":70,"home":"Michigan","homeScore":105,"tag":"Ranked statement","note":"Olivia Olson had 30 points as No. 2 Michigan improved to 9–0.","url":"https://mgoblue.com/news/2026/12/5/womens-basketball-wolverines-move-to-9-0-behind-drubbing-of-sooners","source":"Michigan Athletics"},{"date":"2026-12-05","day":"Sat, Dec. 5","away":"USC","awayScore":82,"home":"Washington","homeScore":63,"tag":"Ranked result","note":"JuJu Watkins posted 20 points and 11 rebounds; Sayvia Sellers scored 28 for Washington.","url":"https://usctrojans.com/news/2026/12/5/no-4-usc-womens-basketball-recap-story","source":"USC Athletics"},{"date":"2026-12-06","day":"Sun, Dec. 6","away":"Virginia Tech","awayScore":69,"home":"Duke","homeScore":64,"tag":"Unranked upset","note":"Jessica Dimaro logged 19 points and 15 rebounds as the Hokies moved to 10–0.","url":"https://hokiesports.com/news/2026/12/06/hokies-make-a-statement-knock-off-no-9-duke-69-64-to-remain-unbeaten","source":"Virginia Tech Athletics"},{"date":"2026-12-06","day":"Sun, Dec. 6","away":"Texas","awayScore":72,"home":"TCU","homeScore":57,"tag":"Ranked result","note":"Madison Booker scored 21; Bryanna Preston hit a career-high four threes.","url":"https://texaslonghorns.com/news/2026/12/6/womens-basketball-no-5-womens-basketball-defeats-no-15-tcu-72-57","source":"Texas Athletics"},{"date":"2026-12-06","day":"Sun, Dec. 6","away":"Elon","awayScore":75,"home":"North Carolina","homeScore":78,"tag":"Three-point finish","note":"North Carolina held on for a 78–75 win.","url":"https://www.ncaa.com/scoreboard/basketball-women/d1","source":"North Carolina Athletics"}];
  const rankings=[{"rank":1,"team":"South Carolina","record":"11–0","previous":1,"results":"2–0 · W 77–65 at Duke; W 98–76 vs Oklahoma State"},{"rank":2,"team":"Michigan","record":"9–0","previous":2,"results":"2–0 · W 96–48 vs Southern Indiana; W 105–70 vs Oklahoma (#14)"},{"rank":3,"team":"Louisville","record":"12–1","previous":3,"results":"1–1 · L 72–84 at Texas (#5); W 100–56 vs Eastern Kentucky"},{"rank":4,"team":"USC","record":"8–1","previous":4,"results":"1–0 · W 82–63 at Washington (#16)"},{"rank":5,"team":"Texas","record":"10–0","previous":6,"results":"2–0 · W 84–72 vs Louisville (#3); W 72–57 at TCU (#15)"},{"rank":6,"team":"UConn","record":"7–3","previous":7,"results":"2–0 · W 91–57 vs UNLV; W 81–72 vs Maryland (#18)"},{"rank":7,"team":"LSU","record":"11–0","previous":9,"results":"2–0 · W 84–66 vs North Carolina (#24); W 106–37 at Northwestern State"},{"rank":8,"team":"Iowa","record":"9–1","previous":8,"results":"2–0 · W 94–59 at Drake; W 77–51 vs Nebraska (#22)"},{"rank":9,"team":"Duke","record":"6–3","previous":5,"results":"0–2 · L 65–77 vs South Carolina (#1); L 64–69 vs Virginia Tech"},{"rank":10,"team":"UCLA","record":"9–0","previous":10,"results":"1–0 · W 81–70 at Oregon"},{"rank":11,"team":"Kentucky","record":"10–0","previous":11,"results":"2–0 · W 77–42 vs Clemson; W 85–43 vs Bellarmine"},{"rank":12,"team":"Notre Dame","record":"9–0","previous":13,"results":"2–0 · W 82–67 at Vanderbilt (#13); W 83–61 vs Florida State"},{"rank":13,"team":"Vanderbilt","record":"9–2","previous":12,"results":"1–1 · L 67–82 vs Notre Dame (#12); W 83–39 vs South Alabama"},{"rank":14,"team":"Oklahoma","record":"8–2","previous":14,"results":"0–2 · L 76–84 at Syracuse; L 70–105 vs Michigan (#2)"},{"rank":15,"team":"TCU","record":"11–1","previous":15,"results":"1–1 · W 69–50 at Memphis; L 57–72 at Texas (#5)"},{"rank":16,"team":"Washington","record":"8–1","previous":16,"results":"0–1 · L 63–82 vs USC (#4)"},{"rank":17,"team":"Minnesota","record":"10–0","previous":17,"results":"2–0 · W 55–47 vs St. Thomas; W 85–73 at Purdue"},{"rank":18,"team":"Maryland","record":"7–2","previous":18,"results":"1–1 · W 77–65 vs Ball State; L 72–81 vs UConn (#6)"},{"rank":19,"team":"Ohio State","record":"8–2","previous":19,"results":"2–0 · W 94–46 vs Akron; W 54–49 at Rutgers"},{"rank":20,"team":"Illinois","record":"7–0","previous":20,"results":"1–0 · W 76–62 at Wisconsin"},{"rank":21,"team":"Ole Miss","record":"8–1","previous":21,"results":"2–0 · W 83–76 vs NC State; W 95–32 vs UL Monroe"},{"rank":22,"team":"Nebraska","record":"8–1","previous":23,"results":"1–1 · W 81–38 vs Omaha; L 51–77 at Iowa (#8)"},{"rank":23,"team":"West Virginia","record":"9–1","previous":22,"results":"3–0 · W 82–30 vs Coppin State; W 85–37 vs Mount St. Mary’s; W 81–60 vs Harvard"},{"rank":24,"team":"North Carolina","record":"8–3","previous":24,"results":"1–1 · L 66–84 at LSU (#7); W 78–75 vs Elon"},{"rank":25,"team":"Baylor","record":"10–1","previous":25,"results":"2–0 · W 89–79 at North Texas; W 77–51 vs UTSA"}];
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
    }).join('')||'<p class="roundup-empty">No games match those filters for Nov. 30–Dec. 6.</p>';
    $('weeklyScoreCount').textContent='Showing '+visible.length+' of '+rows.length+' games'+(day==='all'?' this week':' on '+dayLabel(day));
    $('scoreMore').hidden=visible.length>=rows.length;
  }
  async function refreshScores(){
    if(scoreBusy)return;
    scoreBusy=true;
    try{
      const response=await fetch('/api/ncaaw-weekly-scores?start=20261130&end=20261206&cb='+Date.now(),{headers:{Accept:'application/json'},cache:'no-store'});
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
      $('weeklyScoreStatus').textContent='ESPN’s historical score feed is temporarily unavailable. Showing verified featured results as a dated snapshot checked Dec. 7.';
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