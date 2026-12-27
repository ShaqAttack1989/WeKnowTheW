(()=>{
  'use strict';
  const editionData=JSON.parse(document.getElementById('roundupData').textContent);
  const scoreFallback=editionData.stories;
  const rankings=editionData.rankings;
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
    }).join('')||'<p class="roundup-empty">No games match those filters for this coverage window.</p>';
    $('weeklyScoreCount').textContent='Showing '+visible.length+' of '+rows.length+' games'+(day==='all'?' this week':' on '+dayLabel(day));
    $('scoreMore').hidden=visible.length>=rows.length;
  }
  async function refreshScores(){
    if(scoreBusy)return;
    scoreBusy=true;
    try{
      const response=await fetch('/api/ncaaw-weekly-scores?start='+editionData.start.replace(/-/g,'')+'&end='+editionData.end.replace(/-/g,'')+'&cb='+Date.now(),{headers:{Accept:'application/json'},cache:'no-store'});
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
      $('weeklyScoreStatus').textContent='ESPN’s historical score feed is temporarily unavailable. Showing verified featured results as a dated snapshot.';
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