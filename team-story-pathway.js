(()=>{
  const host=document.getElementById('dreamTeamUpdates');
  const roster=document.getElementById('teamRoster');
  if(!host||!roster)return;

  const params=new URLSearchParams(location.search);
  const slug=params.get('team')||'';
  const teamData=typeof teamBySlug==='function'?teamBySlug(slug):null;
  if(!teamData)return;

  const wireLabel=document.querySelector('.dream-roster-wire .dream-panel-heading span');
  if(wireLabel)wireLabel.textContent='ROSTER · AVAILABILITY · STORIES';

  const safe=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
  const norm=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").toLowerCase().replace(/[^a-z0-9']+/g,' ').replace(/\s+/g,' ').trim();
  const fmtDate=value=>{const d=new Date(`${String(value||'').slice(0,10)}T12:00:00`);return Number.isNaN(d.getTime())?String(value||''):d.toLocaleDateString([],{month:'short',day:'numeric',year:'numeric'});};
  const short=(value='',limit=190)=>{const text=String(value||'').replace(/\s+/g,' ').trim();if(text.length<=limit)return text;const cut=text.slice(0,limit);return `${cut.slice(0,Math.max(cut.lastIndexOf(' '),limit-24)).trim()}…`;};
  const idle=(fn,timeout=1600)=>window.requestIdleCallback?requestIdleCallback(fn,{timeout}):setTimeout(fn,Math.min(timeout,700));

  let stories=[];
  let ready=false;
  let appendTimer=null;

  function rosterPeople(){
    const map=new Map();
    roster.querySelectorAll('.team-roster-card').forEach(card=>{
      const name=card.querySelector('strong')?.textContent?.trim();
      if(!name)return;
      map.set(name,{name,photo:card.querySelector('img')?.getAttribute('src')||''});
    });
    return map;
  }
  function rosterNames(){return [...rosterPeople().keys()];}

  function mentions(post,names=[]){
    return names.filter(name=>WKTWEditorialConnections.matchesPlayer(post,name));
  }
  function explicitlyTaggedToTeam(post){
    return WKTWEditorialConnections.matchesTeam(post,teamData.name);
  }

  function playerChip(name,people){
    const person=people.get(name)||{name,photo:''};
    return `<a href="/playerpedia.html?search=${encodeURIComponent(name)}">${person.photo?`<img src="${safe(person.photo)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:'<span class="team-editorial-dot" aria-hidden="true">●</span>'}<span>${safe(name)}</span></a>`;
  }

  function postCard(post,players=[],people=new Map()){
    const label=post.seriesLabel||(/byte/i.test(post.type||'')?'SNACK SHAK BYTE':'SEASONED NOTES');
    const href=WKTWEditorialConnections.href(post);
    return `<article class="team-editorial-update" data-team-editorial-story="${safe(post.slug)}"><div class="team-editorial-top"><span>WE KNOW THE W · ${safe(label)}</span><time>${safe(fmtDate(post.published))}</time></div><strong><a href="${safe(href)}">${safe(post.title||'Read the story')}</a></strong><p>${safe(short(post.dek||'',205))}</p>${players.length?`<div class="team-editorial-players">${players.map(name=>playerChip(name,people)).join('')}</div>`:''}<a class="team-editorial-read" href="${safe(href)}">Read the full story →</a></article>`;
  }

  function updateEmptyState(){
    const clear=host.querySelector('.dream-wire-clear');
    if(!clear||!host.querySelector('[data-team-editorial-story]'))return;
    const strong=clear.querySelector('strong');
    const copy=clear.querySelector('p');
    if(strong)strong.textContent=`No active ${teamData.name} roster or availability alerts.`;
    if(copy)copy.textContent='Player mentions and team stories from We Know the W are shown above. Roster and availability alerts will appear here when posted.';
  }

  let lastRoster=null;
  function appendStories(){
    if(!ready||!host.isConnected)return;
    const people=rosterPeople(),names=[...people.keys()];
    const signature=names.join('|');
    if(signature!==lastRoster){
      lastRoster=signature;
      stories=allPosts.map(post=>({post,players:mentions(post,names)}))
        .filter(item=>item.players.length||explicitlyTaggedToTeam(item.post));
      host.querySelector('[data-team-story-list]')?.remove();
    }
    if(!stories.length)return;
    if(!host.querySelector('[data-team-story-list]')){
      const cards=items=>items.map(item=>postCard(item.post,item.players,people)).join('');
      const more=stories.length>4?`<details class="team-story-more"><summary>More connected stories (${stories.length-4})</summary>${cards(stories.slice(4))}</details>`:'';
      host.insertAdjacentHTML('afterbegin',`<div class="team-story-list" data-team-story-list>${cards(stories.slice(0,4))}${more}</div>`);
    }
    host.classList.add('has-editorial-stories');
    updateEmptyState();
  }

  let allPosts=[];
  function scheduleAppend(){clearTimeout(appendTimer);appendTimer=setTimeout(appendStories,90);}
  async function loadStories(){
    try{allPosts=await WKTWEditorialConnections.load();}catch{allPosts=[];}
    ready=true;
    appendStories();
  }

  idle(loadStories,1200);

  const hostObserver=new MutationObserver(()=>{
    if(ready&&stories.length&&!host.querySelector('[data-team-story-list]'))scheduleAppend();
    else if(ready&&stories.length)updateEmptyState();
  });
  hostObserver.observe(host,{childList:true});
  const rosterChanges=new MutationObserver(()=>{if(ready)scheduleAppend();});
  rosterChanges.observe(roster,{childList:true,subtree:true});
})();
