(function () {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
  const keys = ['pts','reb','ast','stl','blk'];
  const weights = [1,1.2,1.5,3,3];
  const categories = [['w','W Score'],['pts','Points'],['reb','Rebounds'],['ast','Assists'],['stl','Steals'],['blk','Blocks'],['fg','FG%']];
  const score = p => keys.reduce((s,k,i) => s + p[k] * weights[i],0) / p.gp;
  const value = (p,k) => k === 'w' ? score(p) : k === 'fg' ? p.fg : p[k] / p.gp;
  const format = (p,k) => value(p,k).toFixed(1) + (k === 'fg' ? '%' : '');
  function chart(players, metric) {
    const ordered = [...players].sort((a,b) => value(b,metric)-value(a,metric));
    const max = Math.max(...ordered.map(p => value(p,metric)), 0.01);
    return ordered.map((p,i) => '<div class="crown-row"><span class="crown-rank">#'+(i+1)+'</span><span class="crown-name">'+escape(p.name)+'<small>'+escape(p.team)+'</small></span><span class="crown-track" aria-hidden="true"><i style="width:'+(value(p,metric)/max*100).toFixed(2)+'%;background:'+escape(p.color)+'"></i></span><strong>'+format(p,metric)+'</strong></div>').join('');
  }
  function breakdown(p) {
    return '<h4 style="color:'+escape(p.color)+'">'+escape(p.name)+' · '+score(p).toFixed(1)+' W Score</h4><div class="crown-parts">'+keys.map((k,i)=>'<div><small>'+['Points','Rebounds × 1.2','Assists × 1.5','Steals × 3','Blocks × 3'][i]+'</small><strong>'+((p[k]/p.gp)*weights[i]).toFixed(1)+'</strong></div>').join('')+'</div>';
  }
  function markup(board) {
    if (!board || !Array.isArray(board.players) || !board.players.length) return '';
    const players = board.players;
    const cards = players.map((p,i)=>'<article class="crown-card" style="--crown-accent:'+escape(p.color)+'"><img src="'+escape(p.photo)+'" alt="'+escape(p.name+' in her '+p.team+' uniform')+'" loading="lazy" decoding="async"><div><h4>'+escape(p.name)+'</h4><small>'+escape(p.team)+'</small><strong>'+score(p).toFixed(1)+'</strong><small>WKTW Player Score</small><button type="button" data-crown-player="'+i+'" aria-pressed="'+(i===0)+'">Score details</button></div></article>').join('');
    const rows = players.map(p=>'<tr><th scope="row">'+escape(p.name)+'</th><td>'+p.gp+'</td>'+keys.map(k=>'<td>'+format(p,k)+'</td>').join('')+'<td>'+format(p,'fg')+'</td><td><strong>'+format(p,'w')+'</strong></td></tr>').join('');
    return '<section class="wktw-crown" data-crown-board data-crown-players="'+escape(JSON.stringify(players))+'"><div class="crown-kicker">WE KNOW THE W · PLAYER DASHBOARD</div><h3>The Crown Race</h3><p>Season totals through '+escape(board.asOf)+'. Select a category to compare the four contenders.</p><div class="crown-controls" aria-label="Comparison category">'+categories.map(([k,n],i)=>'<button type="button" data-crown-metric="'+k+'" aria-pressed="'+(i===0)+'">'+n+'</button>').join('')+'</div><div class="crown-chart" aria-live="polite">'+chart(players,'w')+'</div><p class="crown-note" data-crown-note>W Score · Weighted production per game. Bars scale to the leader in this group.</p><h4>Contender profiles</h4><div class="crown-cards">'+cards+'</div><div class="crown-detail" aria-live="polite">'+breakdown(players[0])+'</div><div class="crown-table-wrap"><table><caption>Season per-game averages</caption><thead><tr><th>Player</th><th>GP</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>BLK</th><th>FG%</th><th>W Score</th></tr></thead><tbody>'+rows+'</tbody></table></div><details><summary>How the WKTW Player Score works</summary><p>We apply the <a href="/stat-kitchen.html">published W Score formula</a> to college season averages. W Score = PPG + 1.2 × RPG + 1.5 × APG + 3 × SPG + 3 × BPG. Scores use unrounded totals divided by games played and are rounded to one decimal. This production index has no 100-point ceiling. It excludes shooting efficiency, turnovers, team results and schedule strength.</p></details><p class="crown-note">Portraits courtesy of Notre Dame, UConn, USC and South Carolina Athletics.</p></section>';
  }
  const data = new WeakMap();
  function initialize(board) {
    if (data.has(board)) return data.get(board);
    const players = [...board.querySelectorAll('[data-crown-player]')].map((button,i)=>{
      const card = button.closest('.crown-card');
      const cells = board.querySelectorAll('tbody tr')[i].children;
      const gp = Number(cells[1].textContent);
      return {name:cells[0].textContent,gp,pts:Number(cells[2].textContent)*gp,reb:Number(cells[3].textContent)*gp,ast:Number(cells[4].textContent)*gp,stl:Number(cells[5].textContent)*gp,blk:Number(cells[6].textContent)*gp,fg:parseFloat(cells[7].textContent),color:card.style.getPropertyValue('--crown-accent'),team:card.querySelector('small').textContent};
    });
    data.set(board,players); return players;
  }
  // Keep the original totals for exact score calculations after interaction.
  function boardPlayers(board) {
    const raw = board.getAttribute('data-crown-players');
    if (raw) return JSON.parse(raw);
    return initialize(board);
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-crown-metric],button[data-crown-player]');
    const board = button && button.closest('[data-crown-board]');
    if (!board) return;
    const players = boardPlayers(board);
    if (button.hasAttribute('data-crown-metric')) {
      const k = button.dataset.crownMetric;
      board.querySelectorAll('[data-crown-metric]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      board.querySelector('.crown-chart').innerHTML=chart(players,k);
      board.querySelector('[data-crown-note]').textContent=(k==='w'?'W Score':k==='fg'?'Field goal percentage':'Per-game averages')+' · Bars scale to the leader in this group.';
    } else {
      board.querySelectorAll('[data-crown-player]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      board.querySelector('.crown-detail').innerHTML=breakdown(players[Number(button.dataset.crownPlayer)]);
    }
  });
  window.WKTCrownRace = {markup};
})();
