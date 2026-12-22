(()=>{
  const mode=document.body.dataset.snackCollection==='feature'?'feature':'byte';
  const pagePath=mode==='feature'?'/food-for-thought.html':'/snack-shak-bytes.html';
  const safe=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
  const format=value=>{const date=new Date(`${String(value||'').slice(0,10)}T12:00:00`);return Number.isNaN(date.getTime())?String(value||''):date.toLocaleDateString([],{month:'long',day:'numeric',year:'numeric'});};
  const hasNewerUpdate=post=>{const published=String(post.published||'').slice(0,10),updated=String(post.updated||'').slice(0,10);return Boolean(published&&updated&&updated>published);};
  const dateValue=post=>hasNewerUpdate(post)?post.updated:(post.published||'');
  const dateLabel=post=>`${hasNewerUpdate(post)?'Updated ':''}${format(dateValue(post))}`;
  function storyDateMeta(post){
    const published=String(post.published||'').slice(0,10),updated=String(post.updated||'').slice(0,10);
    const stamp=(label,value)=>value?'<span>'+label+' <time datetime="'+safe(value)+'">'+safe(format(value))+'</time></span>':'';
    return stamp('Published',published)+(hasNewerUpdate(post)?stamp('Updated',updated):'');
  }

  const sources=['/snack-shak-love-and-basketball.json','/snack-shak-all-time.json','/snack-shak-final.json','/snack-shak-latest.json?v=20261106-kayla-community-assist-v1','/snack-shak-breaking.json?v=20261101-game7-nakase-gallery-v1','/snack-shak-specials.json','/snack-shaq-posts.json'];

  const FIBA_COMPETITION_ID='208875';
  const FIBA_PLAYER_IDS={
    'Jackie Young':'283322','Gabby Williams':'216915','Leonie Fiebich':'218988','Breanna Stewart':'176575','Marine Johannes':'191610','Emma Meesseman':'167505','Trinity San Antonio':'323904','Sevgi Uzun':'196252','Angel Reese':'255458','Xu Han':'224131','Sika Kone':'224434','Ramu Tokashiki':'166703','Iyana Martin':'295079','Steph Talbot':'176788','Nyara Sabally':'217770','Janelle Salaun':'237521','Dorka Juhasz':'219323'
  };
  const WNBA_PLAYER_IDS={'Pauline Astier':'1631136','Raquel Carrera':'1630384','Han Xu':'1629566','Elizabeth Balogun':'1641663','Olivia Miles':'1643426','Caitlin Clark':'1642286','Kelsey Mitchell':'1628909','Breanna Stewart':'1627668',"A'ja Wilson":'1628932','Paige Bueckers':'1642784','Jackie Young':'1629498','Rhyne Howard':'1631009','Angel Reese':'1642291','Shakira Austin':'1631022','Gabby Williams':'1628931','Veronica Burton':'1631007','Jordin Canada':'1628886','Sonia Citron':'1642785','Kiah Stokes':'204329','Flau\'jae Johnson':'1643428','Azzi Fudd':'1643425','Sydney Taylor':'1642321','Kiki Rice':'1643445'};
  const COUNTRY_CODES={'USA':'us','United States':'us','France':'fr','Germany':'de','Belgium':'be','Puerto Rico':'pr','Türkiye':'tr','Turkiye':'tr','China':'cn','Nigeria':'ng','Mali':'ml','Japan':'jp','Spain':'es','Australia':'au','Hungary':'hu'};
  const PLAYOFF_TEAM_LOGOS={
    'Atlanta Dream':'https://cdn.wnba.com/logos/wnba/1611661330/primary/L/logo.svg',
    'Dallas Wings':'https://cdn.wnba.com/logos/wnba/1611661321/primary/L/logo.svg',
    'Golden State Valkyries':'https://cdn.wnba.com/logos/wnba/1611661331/primary/L/logo.svg',
    'Indiana Fever':'https://cdn.wnba.com/logos/wnba/1611661325/primary/L/logo.svg',
    'Las Vegas Aces':'https://cdn.wnba.com/logos/wnba/1611661319/primary/L/logo.svg',
    'Minnesota Lynx':'https://cdn.wnba.com/logos/wnba/1611661324/primary/L/logo.svg',
    'New York Liberty':'https://cdn.wnba.com/logos/wnba/1611661313/primary/L/logo.svg',
    'Washington Mystics':'https://cdn.wnba.com/logos/wnba/1611661322/primary/L/logo.svg'
  };
  const fibaPhoto=player=>FIBA_PLAYER_IDS[player]?`https://assets.fiba.basketball/image/upload/w_160,h_160,c_fill,g_face/f_png/q_auto/.headshot--person_${FIBA_PLAYER_IDS[player]}--competition_${FIBA_COMPETITION_ID}`:'';
  const wnbaPhoto=player=>WNBA_PLAYER_IDS[player]?`https://cdn.wnba.com/headshots/wnba/latest/1040x760/${WNBA_PLAYER_IDS[player]}.png`:'';
  const playerPhoto=player=>fibaPhoto(player)||wnbaPhoto(player);
  const flagPhoto=country=>COUNTRY_CODES[country]?`https://flagcdn.com/w40/${COUNTRY_CODES[country]}.png`:'';

  function ensureStoryTableMediaStyles(){
    if(document.getElementById('storyTableMediaStyles'))return;
    const style=document.createElement('style');
    style.id='storyTableMediaStyles';
    style.textContent=`
      .story-table.has-people{min-width:860px}
      .story-table.has-people .story-table-row{grid-template-columns:minmax(120px,.85fr) minmax(190px,1.2fr) minmax(155px,.95fr) minmax(280px,1.8fr)}
      .story-player-cell,.story-country-cell{display:flex;align-items:center;gap:10px;min-width:0}
      .story-player-cell strong,.story-country-cell span{min-width:0}
      .story-player-photo{width:44px;height:44px;border-radius:50%;object-fit:cover;object-position:center top;flex:0 0 44px;border:2px solid #e7dff0;background:#f6f2fa;box-shadow:0 3px 10px rgba(32,16,60,.09)}
      .story-country-flag{width:27px;height:19px;object-fit:cover;flex:0 0 27px;border-radius:3px;box-shadow:0 0 0 1px rgba(20,10,47,.12)}
      @media(max-width:680px){.story-player-photo{width:38px;height:38px;flex-basis:38px}.story-player-cell,.story-country-cell{gap:8px}.story-table.has-people{min-width:780px}.story-table.has-people .story-table-row{grid-template-columns:112px 180px 145px minmax(250px,1.7fr)}}
    `;
    document.head.appendChild(style);
  }

  async function fetchPosts(url){const response=await fetch(`${url}${url.includes('?')?'&':'?'}cb=${Date.now()}`,{headers:{Accept:'application/json'},cache:'no-store'});if(!response.ok)return[];const payload=await response.json().catch(()=>({}));return Array.isArray(payload.posts)?payload.posts:[];}
  function isMatch(post){return post.type!=='intro'&&(mode==='feature'?post.type==='feature':post.type!=='feature');}
  function href(post){return post.dashboardUrl||`${pagePath}?post=${encodeURIComponent(post.slug)}#story`;}
  function label(post){return mode==='feature'?'FOOD FOR THOUGHT':(post.seriesLabel||'SNACK SHAK BYTE');}
  function imageRecovery(fallback=''){
    return fallback?` data-fallback="${safe(fallback)}" onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback;this.style.objectFit='contain';this.style.objectPosition='center';this.style.background='#140a2f'}else{this.hidden=true}"`:' onerror="this.hidden=true"';
  }
  function card(post){const eager=post.slug==='usa-womens-3x3-americup-2026-watch-guide';const fit=post.imageFit==='contain'?' is-contain':post.imageFit==='top-cover'?' is-top-cover':'';const media=post.image?`<div class="snack-collection-card-media${fit}"><img src="${safe(post.image)}" alt="${safe(post.imageAlt||post.title||'')}" loading="${eager?'eager':'lazy'}" fetchpriority="${eager?'high':'auto'}" decoding="async" style="object-position:${safe(post.imageFocus||(post.imageFit==='top-cover'?'center top':'center'))}"${imageRecovery(post.imageFallback||'')}></div>`:'';return `<a class="snack-collection-card ${mode} ${media?'has-media':''}" data-story-slug="${safe(post.slug||'')}" href="${safe(href(post))}">${media}<span>${safe(label(post))}</span><time datetime="${safe(dateValue(post))}">${safe(dateLabel(post))}</time><strong>${safe(post.title)}</strong><p>${safe(post.dek||'Open this Snack Shak story.')}</p><b>${mode==='feature'?'Read the long article →':'Read the Byte →'}</b></a>`;}

  function storyImageMarkup(post={}) {
    const source=post.storyImage||post.image;
    if(!source)return'';
    const creditUrl=post.storyImageSourceUrl||(source===post.image?post.imageSourceUrl:'');
    const sourceLink=creditUrl?' <a href="'+safe(creditUrl)+'" target="_blank" rel="noopener noreferrer">Photo source ↗</a>':'';
    const expandable=Boolean(post.expandableStoryImage);
    const fullSize=post.storyImageFullSize||source;
    const image='<img src="'+safe(source)+'" alt="'+safe(post.imageAlt||post.title||'')+'" decoding="async"'+imageRecovery(post.storyImageFallback||post.imageFallback||'')+'>';
    const media=expandable?'<a class="snack-story-graphic-fullsize" href="'+safe(fullSize)+'" target="_blank" rel="noopener noreferrer" aria-label="Open the full-size '+safe(post.title||'scorecard')+'">'+image+'</a>':image;
    const caption=post.storyImageCaption?'<span>'+safe(post.storyImageCaption)+'</span>':'';
    const expandLink=expandable?'<a class="snack-story-graphic-expand" href="'+safe(fullSize)+'" target="_blank" rel="noopener noreferrer">Open full-size scorecard <span aria-hidden="true">↗</span></a>':'';
    const figcaption=caption||sourceLink||expandLink?'<figcaption>'+caption+sourceLink+expandLink+'</figcaption>':'';
    return '<figure class="snack-story-graphic'+(expandable?' is-expandable':'')+'">'+media+figcaption+'</figure>';
  }
  function playoffGameOneMarkup(report={}){
    const receipts=Array.isArray(report.receipts)?report.receipts:[],highlights=Array.isArray(report.highlights)?report.highlights:[];
    if(!receipts.length&&!highlights.length)return'';
    return `<section class="snack-section playoff-game-one" aria-label="${safe(report.ariaLabel||'Playoff records and highlights')}"><header><div><span>${safe(report.eyebrow||'PLAYOFF RECEIPTS')}</span><h3>${safe(report.title||'What moved the bracket')}</h3><p>${safe(report.dek||'')}</p></div><small>${safe(report.asOf||'')}</small></header>${receipts.length?`<div class="playoff-record-grid">${receipts.map(item=>`<article><strong>${safe(item.value)}</strong><span>${safe(item.label)}</span><p>${safe(item.note||'')}</p></article>`).join('')}</div>`:''}${highlights.length?`<div class="playoff-highlight-grid">${highlights.map(item=>`<article><figure><img src="${safe(item.photo||'')}" alt="${safe(item.photoAlt||`Official WNBA photo of ${item.player||''}`)}" loading="lazy" decoding="async"${imageRecovery(item.photoFallback||'')}><figcaption>${safe(item.photoCredit||'Official WNBA media')}</figcaption></figure><div><span>${safe(item.score||'PLAYOFFS')}</span><h4>${safe(item.title||item.player||'Game highlight')}</h4><strong>${safe(item.stat||'')}</strong><p>${safe(item.note||'')}</p></div></article>`).join('')}</div>`:''}</section>`;
  }
  function playoffGalleryMarkup(gallery={}){
    const items=Array.isArray(gallery.items)?gallery.items:[];
    if(!items.length)return'';
    const id=gallery.sectionId?' id="'+safe(gallery.sectionId)+'"':'';
    const cta=gallery.dashboardTarget?'<p class="playoff-gallery-dashboard-link"><a href="'+safe(gallery.dashboardTarget)+'">'+safe(gallery.dashboardCta||'Open the game dashboard ↓')+'</a></p>':'';
    return '<section class="snack-section playoff-game-gallery"'+id+'><header><span>'+safe(gallery.eyebrow||'FROM THE GAME TAPE')+'</span><h3>'+safe(gallery.title||'The moments that moved the bracket')+'</h3><p>'+safe(gallery.dek||'')+'</p>'+cta+'</header><div>'+items.map(item=>'<a href="'+safe(item.sourceUrl||'#')+'" target="_blank" rel="noopener noreferrer"><figure><img src="'+safe(item.image||'')+'" alt="'+safe(item.alt||item.title||'WNBA playoff game action')+'" loading="lazy" decoding="async"'+(item.imageFit==='contain'?' style="aspect-ratio:auto;height:auto;object-fit:contain"':'')+imageRecovery(item.imageFallback||'')+'><figcaption><span>'+safe(item.kicker||'PLAYOFF MOMENT')+'</span><strong>'+safe(item.title||'')+'</strong><p>'+safe(item.caption||'')+'</p><small>'+safe(item.credit||'Official WNBA game media')+' ↗</small></figcaption></figure></a>').join('')+'</div></section>';
  }
  function playoffAwardFalloutMarkup(board={}){
    const people=Array.isArray(board.people)?board.people:[],implications=Array.isArray(board.implications)?board.implications:[];
    if(!people.length&&!implications.length)return'';
    return `<section class="snack-section playoff-award-fallout"><header><div><span>${safe(board.eyebrow||'AWARDS VS. THE BRACKET')}</span><h3>${safe(board.title||'Regular-season truth met playoff truth')}</h3><p>${safe(board.dek||'')}</p></div><strong>${safe(board.stamp||'ANALYSIS')}</strong></header>${people.length?`<div class="playoff-award-people">${people.map(person=>`<article style="--award-accent:${safe(person.accent||'#d8ff4f')}"><figure class="${person.photoFit==='contain'?'is-contain':''}"><img src="${safe(person.photo||'')}" alt="${safe(person.photoAlt||person.name||'')}" loading="lazy" decoding="async" onerror="this.hidden=true"></figure><div><span>${safe(person.award||'')}</span><h4>${safe(person.name||'')}</h4><p class="playoff-award-team">${safe(person.team||'')}</p><strong>${safe(person.receipt||'')}</strong><p>${safe(person.playoff||'')}</p></div></article>`).join('')}</div>`:''}${implications.length?`<div class="playoff-implication-grid">${implications.map((item,index)=>`<article><span>0${index+1}</span><h4>${safe(item.title||'')}</h4><p>${safe(item.text||'')}</p></article>`).join('')}</div>`:''}${board.verdict?`<blockquote>${safe(board.verdict)}</blockquote>`:''}${board.note?`<p class="playoff-award-note">${safe(board.note)}</p>`:''}</section>`;
  }
  function playoffBoardMarkup(post){return post.slug==='the-playoff-watch-party-2026'?'<div data-wktw-playoff-bracket data-variant="story" aria-label="Live 2026 WNBA playoff bracket"></div>':'';}
  async function updatePlayoffBoard(){const board=document.getElementById('snackPlayoffBoard');if(!board)return;try{const response=await fetch(`/api/competition?season=2026&cb=${Date.now()}`,{cache:'no-store'});if(!response.ok)throw Error('unavailable');const data=await response.json();const games=(data.playoffs?.games||[]).filter(game=>game.date>='2026-09-27'&&game.date<='2026-09-28'&&[['Minnesota Lynx','New York Liberty'],['Golden State Valkyries','Dallas Wings'],['Las Vegas Aces','Indiana Fever'],['Atlanta Dream','Washington Mystics']].some(pair=>pair.includes(game.homeTeam)&&pair.includes(game.awayTeam)));board.innerHTML=games.map(game=>{const date=game.startTimeUtc?new Date(game.startTimeUtc):null;const time=date&&!Number.isNaN(date.getTime())?new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'}).format(date)+' ET':'Time TBD';const score=game.completed||game.state==='in'?` · ${safe(game.awayScore??'–')}–${safe(game.homeScore??'–')} · ${safe(game.status||'')}`:'';return `<a href="${game.officialFallback?`https://www.wnba.com/game/${encodeURIComponent(game.id)}`:`/games.html`}" target="_blank" rel="noopener noreferrer" style="display:block;padding:14px;margin:8px 0;border-radius:12px;background:#f4eefb;color:#29134a;text-decoration:none"><strong>${safe(game.awayTeam)} at ${safe(game.homeTeam)}</strong><br><small>${safe(time)}${score} · Official game ↗</small></a>`;}).join('')||'<p>Fixtures are temporarily unavailable. See the official WNBA bracket.</p>';}catch{board.innerHTML='<p>Live scores are temporarily unavailable. <a href="https://www.wnba.com/playoffs/2026">See the official bracket ↗</a></p>';}}
  function playoffDraftBoardMarkup(board={}){
    const teams=Array.isArray(board.teams)?board.teams:[];
    if(!teams.length)return'';
    const highlights=Array.isArray(board.highlights)?board.highlights:[];
    const cards=teams.map(team=>{
      const logo=PLAYOFF_TEAM_LOGOS[team.team]||'';
      const picks=(team.picks||[]).map(pick=>`<li><b class="playoff-draft-pick-slot">#${safe(pick.pick)}</b><span class="playoff-draft-pick-name">${safe(pick.name)}</span><small>${safe(pick.year)} · ${safe(pick.origin||'')}</small></li>`).join('');
      return `<article class="playoff-draft-team${team.status==='FINALS'?' is-finalist':''}" style="--draft-team:${safe(team.color||'#6f25e8')}">
        <header class="playoff-draft-team-head">
          <div class="playoff-draft-team-id">${logo?`<img src="${safe(logo)}" alt="" loading="lazy" decoding="async" onerror="this.hidden=true">`:''}
            <div><span>SEED ${safe(team.seed)} · ${safe(team.status||'PLAYOFF TEAM')}</span><h4>${safe(team.team)}</h4></div>
          </div>
          <div class="playoff-draft-count"><strong>${safe(team.picks?.length||0)}</strong><span>TOP-10<br>PICKS</span></div>
        </header>
        <div class="playoff-draft-run"><span>PLAYOFF RUN</span><p>${safe(team.result||'')}</p></div>
        <ul class="playoff-draft-picks" aria-label="Top-10 overall draft picks on the ${safe(team.team)} roster">${picks}</ul>
        ${team.note?`<p class="playoff-draft-team-note">${safe(team.note)}</p>`:''}
        <a class="playoff-draft-roster-link" href="${safe(team.roster||'#')}" target="_blank" rel="noopener noreferrer">OFFICIAL ROSTER ↗</a>
      </article>`;
    }).join('');
    const stats=highlights.map(item=>`<div><span>${safe(item.label||'PLAYOFF NOTE')}</span><strong>${safe(item.value||'')}</strong><small>${safe(item.note||'')}</small></div>`).join('');
    return `<section class="snack-section playoff-draft-board" id="playoff-draft-board" aria-labelledby="playoff-draft-title">
      <header class="playoff-draft-heading"><div><span>PLAYOFF WATCH GUIDE · DRAFT INVENTORY</span><h3 id="playoff-draft-title">${safe(board.title||'Draft picks across the bracket')}</h3><p>${safe(board.subtitle||'')}</p></div><small>${safe(board.asOf||'')}</small></header>
      ${stats?`<div class="playoff-draft-highlights">${stats}</div>`:''}
      <div class="playoff-draft-grid">${cards}</div>
      <p class="playoff-draft-method">${safe(board.note||'')}</p>
    </section>`;
  }
  function playoffWatchMarkup(board={}){
    const matchups=Array.isArray(board.matchups)?board.matchups:[];if(!matchups.length)return'';
    const palette={
      'min-nyl':['#0c2340','#6eceb2','#78be20'],
      'gsv-dal':['#5f259f','#0c2340','#c4d600'],
      'lva-ind':['#c8102e','#002d62','#fdbb30'],
      'atl-was':['#c8102e','#002b5c','#69b3e7'],
      'atl-nyl':['#c8102e','#111','#6eceb2']
    };
    const cards=matchups.map(m=>{
      const colors=palette[m.id]||['#2a1248','#6f25e8','#d8ff4f'];
      const stars=(m.stars||[]).map((name,i)=>`<figure><img src="${safe((m.starPhotos||[])[i]||'')}" alt="Official WNBA headshot of ${safe(name)}" loading="lazy" decoding="async" onerror="this.hidden=true"><figcaption><span>STAR WATCH</span><strong>${safe(name)}</strong></figcaption></figure>`).join('');
      const highLogo=PLAYOFF_TEAM_LOGOS[m.highTeam]||'',lowLogo=PLAYOFF_TEAM_LOGOS[m.lowTeam]||'';
      return `<article class="playoff-matchup-row" data-playoff-matchup="${safe(m.id)}" data-team-a="${safe(m.highTeam)}" data-team-b="${safe(m.lowTeam)}" data-playoff-round="${safe(m.roundKey||'First Round')}" style="--match-a:${safe(colors[0])};--match-b:${safe(colors[1])};--match-pop:${safe(colors[2])}">
        <header class="playoff-matchup-band">
          <div class="playoff-team-side is-a">${highLogo?`<img class="playoff-team-logo" src="${safe(highLogo)}" alt="${safe(m.highTeam)} logo" loading="lazy" decoding="async" onerror="this.hidden=true">`:''}<span>SEED ${safe(m.highSeed)}</span><strong>${safe(m.highTeam)}</strong><small>${safe(m.highRecord)}</small></div>
          <div class="playoff-vs-mark"><b>VS</b><small>${safe(m.roundLabel||m.roundKey||'FIRST ROUND')}</small></div>
          <div class="playoff-team-side is-b">${lowLogo?`<img class="playoff-team-logo" src="${safe(lowLogo)}" alt="${safe(m.lowTeam)} logo" loading="lazy" decoding="async" onerror="this.hidden=true">`:''}<span>SEED ${safe(m.lowSeed)}</span><strong>${safe(m.lowTeam)}</strong><small>${safe(m.lowRecord)}</small></div>
        </header>
        <div class="playoff-matchup-scoreline">
          <div><span>REGULAR SEASON</span><strong>${safe(m.regularSeries)}</strong><small>head-to-head only</small></div>
          <div class="is-series"><span>PLAYOFF SERIES</span><strong data-playoff-series>${safe(m.series||'0-0')}</strong><small data-playoff-game>${safe(m.seriesNote||'Schedule loading')}</small></div>
          <div class="is-next"><span data-playoff-next-label>NEXT GAME</span><strong data-playoff-tip>${safe(m.nextGame||m.game1||'Schedule loading')}</strong><small>all times Eastern</small></div>
        </div>
        <div class="playoff-matchup-main">
          <div class="playoff-star-watch">${stars}</div>
          <div class="playoff-read-grid">
            <div><span>HOW DO THEY BEAT YOU?</span><p>${safe(m.beat)}</p></div>
            <div><span>WHAT CAN BREAK THEM?</span><p>${safe(m.break)}</p></div>
            <div><span>WHO HAS TO SHOW UP?</span><p>${safe(m.must)}</p></div>
          </div>
        </div>
        <div class="playoff-context-strip">
          <div><span>WHO'S HOT</span><p>${safe(m.hot)}</p></div>
          <div><span>BENCH CHECK</span><p>${safe(m.bench)}</p></div>
          <a href="/availability-report.html"><span>AVAILABILITY</span><p>${safe(m.availability)}</p><b>LIVE REPORT →</b></a>
          <div class="is-w-score"><span>WE KNOW THE W SCORE</span><div class="playoff-w-score-pair"><b>${safe(m.highCode||'HIGH')} <strong>${safe(m.highWScore??'—')}</strong></b><b>${safe(m.lowCode||'LOW')} <strong>${safe(m.lowWScore??'—')}</strong></b></div><small>final regular-season composite</small></div>
        </div>
      </article>`;
    }).join('');
    const summary=Array.isArray(board.summary)&&board.summary.length?board.summary:[{value:'6',label:'teams left'},{value:'2',label:'Game 3s left'},{value:'BO5',label:'semifinals'}];
    return `<section class="snack-section playoff-watch-dashboard fiba-inspired" data-playoff-watch><div class="playoff-watch-head"><div><span>PLAYOFF WATCH GUIDE · LIVE BOARD</span><h3>${safe(board.title||'The Playoff Watch Party')}</h3><p>${safe(board.subtitle||'')}</p></div><small>${safe(board.asOf||'')}</small></div><div class="playoff-watch-summary">${summary.map(item=>`<div${item.key?` data-playoff-summary-key="${safe(item.key)}"`:''}><strong>${safe(item.value)}</strong><span>${safe(item.label)}</span></div>`).join('')}</div><div class="playoff-matchup-stack">${cards}</div><p class="playoff-watch-note">Regular-season head-to-head is context. Playoff series wins are tracked separately and refresh from the postseason feed. ${safe(board.scoreMethod||'')}</p></section>`;
  }
  function wirePlayoffWatch(story){
    const root=story?.querySelector('[data-playoff-watch]');if(!root||root.dataset.ready==='1')return;root.dataset.ready='1';
    const refresh=async()=>{try{
      const response=await fetch('/api/competition?season=2026&cb='+Date.now(),{cache:'no-store'});if(!response.ok)return;
      const payload=await response.json(),series=payload.playoffs?.series||[],games=payload.playoffs?.games||[];
      const day=value=>{if(!value)return'';const d=new Date(value+'T12:00:00-04:00');return Number.isNaN(d.getTime())?'':new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',month:'short',day:'numeric'}).format(d);};
      const tip=value=>{if(!value)return'';const d=new Date(value);return Number.isNaN(d.getTime())?'':new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'}).format(d)+' ET';};
      const closed=series.filter(item=>item.complete).length;
      const summaryValue=(key,value)=>{const host=root.querySelector(`[data-playoff-summary-key="${key}"] strong`);if(host)host.textContent=String(value);};
      summaryValue('teams',Math.max(1,8-closed));
      summaryValue('game3s',games.filter(game=>(game.round||'First Round')==='First Round'&&Number(game.gameNumber)===3&&!game.completed&&String(game.state||'').toLowerCase()!=='post').length);
      root.querySelectorAll('[data-playoff-matchup]').forEach(card=>{
        const config={a:card.dataset.teamA,b:card.dataset.teamB,round:card.dataset.playoffRound||'First Round'};if(!config.a||!config.b)return;
        const row=series.find(item=>(item.round||'First Round')===config.round&&[item.teamA,item.teamB].includes(config.a)&&[item.teamA,item.teamB].includes(config.b));
        const score=card.querySelector('[data-playoff-series]'),gameState=card.querySelector('[data-playoff-game]');
        if(row){
          const aWins=row.teamA===config.a?row.winsA:row.winsB,bWins=row.teamB===config.b?row.winsB:row.winsA;
          if(score)score.textContent=aWins+'-'+bWins;
          if(gameState){const played=Number(row.winsA||0)+Number(row.winsB||0);gameState.textContent=row.complete?`${row.winner||'Winner'} advances`:played?('Game '+(played+1)+' next'):'Game 1 next';}
        }
        const pairGames=games.filter(game=>(game.round||config.round)===config.round&&[game.homeTeam,game.awayTeam].includes(config.a)&&[game.homeTeam,game.awayTeam].includes(config.b)).sort((a,b)=>Date.parse(a.startTimeUtc||a.date)-Date.parse(b.startTimeUtc||b.date));
        const next=pairGames.find(game=>!game.completed&&String(game.state||'').toLowerCase()!=='post'),latest=[...pairGames].reverse().find(game=>game.completed||String(game.state||'').toLowerCase()==='post');
        const display=next||latest,tipHost=card.querySelector('[data-playoff-tip]'),nextLabel=card.querySelector('[data-playoff-next-label]');
        if(display&&tipHost){
          const gameNumber=Number(display.gameNumber)||Math.max(1,(row?.games||[]).length+(next?1:0));
          if(next){
            const live=String(next.state||'').toLowerCase()==='in',when=day(next.date),time=next.startTimeUtc?tip(next.startTimeUtc):'',network=(next.broadcasts||[])[0]||'';
            if(nextLabel)nextLabel.textContent=live?`LIVE · GAME ${gameNumber}`:`GAME ${gameNumber}`;
            tipHost.textContent=live?`${next.awayScore??'–'}–${next.homeScore??'–'} · ${next.status||'Live'}`:[when,time||'Time TBD',network].filter(Boolean).join(' · ');
          }else{
            if(nextLabel)nextLabel.textContent=`GAME ${gameNumber} FINAL`;
            tipHost.textContent=`${latest.awayScore??'–'}–${latest.homeScore??'–'} · ${latest.status||'Final'}`;
          }
        }
      });
    }catch{}};
    refresh();setInterval(()=>{if(!document.hidden)refresh();},60000);
  }
  function rankingsMarkup(rankings=[]){if(!rankings.length)return'';return `<section class="snack-section"><h3>Power rankings</h3><div class="rankings-table"><div class="rank-row head"><span>#</span><span>Team</span><span>Move</span><span>What Shak is seeing</span></div>${rankings.map(item=>`<div class="rank-row"><span class="rank">${safe(item.rank)}</span><strong>${safe(item.team)}</strong><span class="move">${safe(item.movement||'')}</span><span>${safe(item.note||'')}</span></div>`).join('')}</div></section>`;}
  function storyCellMarkup(column,cell,index){
    const name=String(column||'').trim().toLowerCase();
    const value=String(cell??'');
    if(name==='player'&&playerPhoto(value)){const photo=playerPhoto(value);return `<div class="story-player-cell"><img class="story-player-photo" src="${safe(photo)}" alt="Official player photo of ${safe(value)}" loading="lazy" decoding="async" onerror="this.style.display='none'"><strong>${safe(value)}</strong></div>`;}
    if(name==='country'&&COUNTRY_CODES[value]){const flag=flagPhoto(value);return `<div class="story-country-cell"><img class="story-country-flag" src="${safe(flag)}" alt="${safe(value)} flag" loading="lazy" decoding="async" onerror="this.style.display='none'"><span>${safe(value)}</span></div>`;}
    return index===1?`<strong>${safe(value)}</strong>`:`<span>${safe(value)}</span>`;
  }
  function ensureDuoScorecardStyles(){
    if(document.getElementById('duoScorecardStyles'))return;
    const style=document.createElement('style');
    style.id='duoScorecardStyles';
    style.textContent=
      '.snack-story-graphic.is-expandable .snack-story-graphic-fullsize{display:block;overflow:hidden;border-radius:18px}'+
      '.snack-story-graphic-fullsize img{display:block;width:100%;height:auto}'+
      '.snack-story-graphic-expand{display:inline-flex;align-items:center;gap:8px;padding:9px 13px;border-radius:999px;background:#d8ff4f;color:#17131f;font-size:.82rem;font-weight:950;text-decoration:none}'+
      '.snack-story-graphic-expand:focus-visible{outline:3px solid #5c1fc1;outline-offset:3px}'+
      '.duo-score-details{overflow:hidden;border:1px solid #ded5e8;border-radius:22px;background:#f6f1fa;box-shadow:0 10px 28px rgba(20,10,47,.07)}'+
      '.duo-score-details>summary{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:20px 22px;cursor:pointer;list-style:none;background:linear-gradient(120deg,#180d33,#3a1969);color:#fff}'+
      '.duo-score-details>summary::-webkit-details-marker{display:none}'+
      '.duo-score-expander-copy{display:grid;gap:4px;min-width:0}'+
      '.duo-score-expander-copy small{color:#d8ff4f;font-size:.68rem;font-weight:950;letter-spacing:.1em}'+
      '.duo-score-expander-copy strong{font-size:1.2rem;line-height:1.2}'+
      '.duo-score-expander-copy em{font-size:.82rem;font-style:normal;color:rgba(255,255,255,.75)}'+
      '.duo-score-expander-icon{display:grid;place-items:center;flex:0 0 42px;width:42px;height:42px;border-radius:50%;background:#d8ff4f;color:#180d33;font-size:1.6rem;font-weight:700;line-height:1;transition:transform .18s ease}'+
      '.duo-score-details[open] .duo-score-expander-icon{transform:rotate(45deg)}'+
      '.duo-score-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:14px}'+
      '.duo-score-card{min-width:0;padding:16px;border:1px solid #e5deeb;border-left:5px solid #6c2ad9;border-radius:17px;background:#fff}'+
      '.duo-score-card.is-top-three{border-left-color:#a5c300;background:#fffef7}'+
      '.duo-score-card-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}'+
      '.duo-score-rank{padding:5px 8px;border-radius:999px;background:#eee8f5;color:#4d267e;font-size:.67rem;font-weight:950;letter-spacing:.06em}'+
      '.duo-score-card.is-top-three .duo-score-rank{background:#e9f7a8;color:#273500}'+
      '.duo-score-value{display:inline-flex;align-items:baseline;gap:3px;color:#24134a;font-size:1.8rem;font-weight:950;line-height:1}'+
      '.duo-score-value small{font-size:.72rem;color:#6b6175}'+
      '.duo-score-program{margin:0 0 5px;color:#6c2ad9;font-size:.74rem;font-weight:950;letter-spacing:.08em;text-transform:uppercase}'+
      '.duo-score-pair{margin:0 0 8px;color:#17131f;font-size:.98rem;font-weight:900;line-height:1.35;overflow-wrap:anywhere}'+
      '.duo-score-ap{margin:0 0 9px;color:#716878;font-size:.7rem;font-weight:850}'+
      '.duo-score-read{margin:0;color:#574f60;font-size:.82rem;line-height:1.5}'+
      '.duo-score-meter{height:8px;margin-top:13px;overflow:hidden;border-radius:99px;background:#ece7f1}'+
      '.duo-score-meter span{display:block;height:100%;border-radius:inherit;background:#6c2ad9}'+
      '.duo-score-card.is-top-three .duo-score-meter span{background:#b0d000}'+
      '.duo-score-details>summary:focus-visible{outline:3px solid #d8ff4f;outline-offset:-5px}'+
      '@media(max-width:980px){.duo-score-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}'+
      '@media(max-width:640px){.duo-score-details>summary{padding:16px}.duo-score-expander-copy strong{font-size:1.02rem}.duo-score-expander-copy em{font-size:.76rem}.duo-score-grid{grid-template-columns:minmax(0,1fr);gap:10px;padding:10px}.duo-score-card{padding:15px}.duo-score-pair{font-size:1rem}}'+
      '@media(prefers-reduced-motion:reduce){.duo-score-expander-icon{transition:none}}';
    document.head.appendChild(style);
  }
  function duoScorecardMarkup(table,columns,rows){
    ensureDuoScorecardStyles();
    const columnIndex=name=>columns.findIndex(column=>String(column).trim().toLowerCase()===name.toLowerCase());
    const value=(row,name)=>{const index=columnIndex(name);return index<0?'':String(row[index]??'');};
    const cards=rows.map(row=>{
      const rank=value(row,'WKTW Rank')||'–';
      const program=value(row,'Program')||'';
      const pairing=value(row,'Pairing')||'';
      const ap=value(row,'AP Preseason')||'';
      const score=Math.max(0,Math.min(100,Number(value(row,'Score / 100'))||0));
      const read=value(row,'Opening-Week Read')||'';
      const topThree=Number(rank)<=3;
      return '<article class="duo-score-card'+(topThree?' is-top-three':'')+'" aria-label="Rank '+safe(rank)+': '+safe(program)+', score '+score+' out of 100">'+
        '<div class="duo-score-card-top"><span class="duo-score-rank">RANK '+safe(rank)+'</span><strong class="duo-score-value">'+score+'<small>/100</small></strong></div>'+
        '<p class="duo-score-program">'+safe(program)+'</p>'+
        '<h4 class="duo-score-pair">'+safe(pairing)+'</h4>'+
        '<p class="duo-score-ap">AP PRESEASON #'+safe(ap)+'</p>'+
        '<p class="duo-score-read">'+safe(read)+'</p>'+
        '<div class="duo-score-meter" role="img" aria-label="Score: '+score+' out of 100"><span style="width:'+score+'%"></span></div>'+
      '</article>';
    }).join('');
    const summary=table.summary||'Expand all '+rows.length+' pair scores';
    return '<section class="snack-section story-table-section duo-score-section" aria-label="Dynamic Duo Scores">'+
      '<details class="duo-score-details">'+
      '<summary><span class="duo-score-expander-copy"><small>WE KNOW THE W · DYNAMIC DUO SCORE</small><strong>'+safe(summary)+'</strong><em>Scores, preseason ranks and opening-week reads</em></span><span class="duo-score-expander-icon" aria-hidden="true">+</span></summary>'+
      '<div class="duo-score-grid">'+cards+'</div>'+
      '</details></section>';
  }
  function tableMarkup(table={}){
    const columns=Array.isArray(table.columns)?table.columns:[];
    const rows=Array.isArray(table.rows)?table.rows:[];
    if(!columns.length||!rows.length)return'';
    if(table.layout==='duo-scorecards')return duoScorecardMarkup(table,columns,rows);
    const hasPeople=columns.some(column=>String(column).toLowerCase()==='player')&&columns.some(column=>['country','team'].includes(String(column).toLowerCase()));
    if(hasPeople)ensureStoryTableMediaStyles();
    return '<section class="snack-section story-table-section"><div class="story-table-scroll"><div class="story-table'+(hasPeople?' has-people':'')+'" style="--story-cols:'+columns.length+'"><div class="story-table-row head">'+columns.map(column=>'<span>'+safe(column)+'</span>').join('')+'</div>'+rows.map(row=>'<div class="story-table-row">'+row.map((cell,index)=>storyCellMarkup(columns[index],cell,index)).join('')+'</div>').join('')+'</div></div></section>';
  }
  function trioPlayerMarkup(player={}){
    const id=player.id?encodeURIComponent(player.id):'';
    const photo=player.photo||(id?`https://cdn.wnba.com/headshots/wnba/latest/260x190/${id}.png`:playerPhoto(player.name));
    const fallback=id?`https://cdn.wnba.com/headshots/wnba/latest/1040x760/${id}.png?retry=1`:'';
    const recovery=fallback?` data-fallback="${safe(fallback)}" onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback}else{this.hidden=true}"`:' onerror="this.hidden=true"';
    const games=Number.isFinite(Number(player.games))?` · ${safe(player.games)} G`:'';
    return `<figure class="trio-player"><div class="trio-player-photo">${photo?`<img src="${safe(photo)}" alt="Official WNBA headshot of ${safe(player.name)}" loading="lazy" decoding="async"${recovery}>`:''}</div><figcaption><strong>${safe(player.name)}</strong><span>${safe(player.ppg)} PPG · ${safe(player.apg)} APG${games}</span></figcaption></figure>`;
  }
  function trioSeedComparison(rank,seed){
    const place=Number(rank),line=Number(seed);
    if(!Number.isFinite(place)||!Number.isFinite(line))return'';
    if(place===line)return'Matches final seed';
    const gap=Math.abs(place-line);
    return `${gap} ${gap===1?'spot':'spots'} ${place<line?'above':'below'} final seed`;
  }
  function trioModePanel(mode,team,maxima){
    if(mode==='defense'){
      const meter=Math.max(12,Math.round(((maxima.maxDefense-team.defRtg+1)/(maxima.maxDefense-maxima.minDefense+1))*100));
      return `<div class="trio-mode-panel" data-trio-panel="defense" hidden><div class="trio-metric-grid"><div><span>TEAM DEF RTG</span><strong>${safe(team.defRtg)}</strong><small>points allowed per 100</small></div><div><span>TRIO STOCKS</span><strong>${safe(team.stocks)}</strong><small>steals + blocks per game</small></div><div><span>DEFENSE RANK</span><strong>#${safe(team.defenseRank)}</strong><small>among playoff teams</small></div></div><div class="trio-meter" aria-label="Defensive strength"><span style="--trio-meter:${meter}%"></span></div><p>${safe(team.defenseNote)}</p></div>`;
    }
    if(mode==='fiba'){
      const meter=Math.max(4,Math.round((Math.max(0,team.postMargin)/maxima.maxMargin)*100));
      return `<div class="trio-mode-panel" data-trio-panel="fiba" hidden><div class="trio-metric-grid"><div><span>POST-BREAK</span><strong>${safe(team.postRecord)}</strong><small>${safe(team.preRecord)} before the break</small></div><div><span>TEAM MARGIN</span><strong>${team.postMargin>0?'+':''}${safe(team.postMargin)}</strong><small>per game since return</small></div><div><span>OPPONENT PPG</span><strong>${safe(team.postOppPpg)}</strong><small>Sept. 17 to 24</small></div></div><div class="trio-meter" aria-label="Post-FIBA scoring margin"><span style="--trio-meter:${meter}%"></span></div><p>${safe(team.breakNote)}</p></div>`;
    }
    const meter=Math.max(8,Math.round((team.ppg/maxima.maxPpg)*100));
    return `<div class="trio-mode-panel" data-trio-panel="offense"><div class="trio-metric-grid"><div><span>TRIO PPG</span><strong>${safe(team.ppg)}</strong><small>combined season average</small></div><div><span>TRIO APG</span><strong>${safe(team.apg)}</strong><small>combined season average</small></div><div><span>TEAM OFF RTG</span><strong>${safe(team.offRtg)}</strong><small>points per 100</small></div></div><div class="trio-meter" aria-label="Trio scoring production"><span style="--trio-meter:${meter}%"></span></div><p>${safe(team.offenseNote)}</p></div>`;
  }
  function trioDashboardMarkup(board={}){
    const teams=Array.isArray(board.teams)?board.teams:[];
    if(!teams.length)return'';
    const maxima={maxPpg:Math.max(...teams.map(team=>Number(team.ppg)||0),1),maxMargin:Math.max(...teams.map(team=>Number(team.postMargin)||0),1),minDefense:Math.min(...teams.map(team=>Number(team.defRtg)||999)),maxDefense:Math.max(...teams.map(team=>Number(team.defRtg)||0))};
    const cards=teams.map(team=>`<article class="trio-team-card" style="--trio-color:${safe(team.color||'#6c2ad9')}" data-seed="${safe(team.seed)}" data-offense-rank="${safe(team.offenseRank)}" data-defense-rank="${safe(team.defenseRank)}" data-fiba-rank="${safe(team.fibaRank)}"><header><span class="trio-rank" data-trio-rank>${String(team.offenseRank).padStart(2,'0')}</span><div><span>FINAL SEED ${safe(team.seed)} · ${safe(team.record)}</span><h4>${safe(team.team)}</h4><p>${safe(team.identity)}</p><b class="trio-seed-compare" data-trio-compare>${safe(trioSeedComparison(team.offenseRank,team.seed))}</b></div></header><div class="trio-player-row">${(team.players||[]).map(trioPlayerMarkup).join('')}</div>${trioModePanel('offense',team,maxima)}${trioModePanel('defense',team,maxima)}${trioModePanel('fiba',team,maxima)}</article>`).join('');
    return `<section class="snack-section trio-dashboard" data-trio-dashboard data-default-mode="offense"><div class="trio-dashboard-head"><div><span class="trio-dashboard-kicker">THE PLAYOFF TRIO BOARD</span><h3>${safe(board.title||'Three players. Two sides of the ball.')}</h3><p>${safe(board.intro||'')}</p></div><div class="trio-dashboard-stamp"><strong>${safe(board.asOf||'')}</strong><span>${safe(board.window||'')}</span></div></div><div class="trio-dashboard-summary"><div><strong>8</strong><span>playoff teams</span></div><div><strong>24</strong><span>players in focus</span></div><div><strong>${safe(board.postGames||4)}</strong><span>games each after FIBA</span></div></div><div class="trio-dashboard-controls" role="group" aria-label="Rank playoff trios by"><button type="button" data-trio-mode="offense" aria-pressed="true">Production</button><button type="button" data-trio-mode="defense" aria-pressed="false">Limiting scoring</button><button type="button" data-trio-mode="fiba" aria-pressed="false">Post-FIBA pulse</button></div><p class="trio-dashboard-status" data-trio-status aria-live="polite">Ranked by combined final regular-season scoring. Assists and official team offensive rating add context.</p><div class="trio-team-grid" data-trio-grid>${cards}</div><aside class="trio-method"><strong>How the board works</strong><p>${safe(board.methodology||'')}</p></aside></section>`;
  }
  function wireTrioDashboard(story){
    const board=story?.querySelector('[data-trio-dashboard]');
    if(!board||board.dataset.ready==='1')return;
    board.dataset.ready='1';
    const buttons=[...board.querySelectorAll('[data-trio-mode]')],grid=board.querySelector('[data-trio-grid]'),status=board.querySelector('[data-trio-status]');
    const copy={offense:'Ranked by combined final regular-season scoring. Assists and official team offensive rating add context.',defense:'Ranked by final official team defensive rating. Trio steals and blocks show activity, but no three players defend alone.',fiba:'Ranked by team scoring margin from Sept. 17 through Sept. 24. Four games show the full return window.'};
    function setMode(mode){
      buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.trioMode===mode)));
      const cards=[...grid.querySelectorAll('.trio-team-card')].sort((a,b)=>Number(a.dataset[`${mode}Rank`])-Number(b.dataset[`${mode}Rank`]));
      cards.forEach(card=>{const rank=Number(card.dataset[`${mode}Rank`]),seed=Number(card.dataset.seed);card.querySelector('[data-trio-rank]').textContent=String(rank).padStart(2,'0');const comparison=card.querySelector('[data-trio-compare]');if(comparison)comparison.textContent=trioSeedComparison(rank,seed);card.querySelectorAll('[data-trio-panel]').forEach(panel=>{panel.hidden=panel.dataset.trioPanel!==mode;});grid.appendChild(card);});
      board.dataset.mode=mode;if(status)status.textContent=copy[mode]||copy.offense;
    }
    buttons.forEach(button=>button.addEventListener('click',()=>setMode(button.dataset.trioMode)));
    setMode(board.dataset.defaultMode||'offense');
  }
  function apPhoto(person={}){
    if(person.photo)return person.photo;
    return person.id?`https://cdn.wnba.com/headshots/wnba/latest/260x190/${encodeURIComponent(person.id)}.png`:'';
  }
  function apPhotoMarkup(person={},className=''){
    const photo=apPhoto(person);
    if(!photo)return'';
    const fallback=person.id?`https://cdn.wnba.com/headshots/wnba/latest/1040x760/${encodeURIComponent(person.id)}.png`:'';
    const recovery=fallback?` data-fallback="${safe(fallback)}" onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback}else{this.hidden=true}"`:' onerror="this.hidden=true"';
    return `<img class="${safe(className)}" src="${safe(photo)}" alt="${safe(person.photoAlt||`Official WNBA photo of ${person.name}`)}" loading="lazy" decoding="async"${recovery}>`;
  }
  function apWinnerCard(winner={}){
    return `<article class="ap-winner-card" data-ap-winner-group="${safe(winner.group||'headline')}"><div class="ap-winner-photo">${apPhotoMarkup(winner,'')}</div><div class="ap-winner-copy"><span>${safe(winner.award)}</span><h4>${safe(winner.name)}</h4><p class="ap-winner-team">${safe(winner.team)}</p><div class="ap-winner-receipt"><strong>${safe(winner.stat)}</strong><small>${safe(winner.statLabel)}</small></div><p>${safe(winner.case)}</p>${winner.history?`<b>${safe(winner.history)}</b>`:''}</div></article>`;
  }
  function apHistoryPanel(category={},index=0){
    const counts=new Map();
    (category.seasons||[]).forEach(season=>(season.winners||[]).forEach(name=>counts.set(name,(counts.get(name)||0)+1)));
    const high=Math.max(...counts.values(),0);
    const leaders=[...counts.entries()].filter(([,count])=>count===high).map(([name])=>name);
    const leaderCopy=high===1?`${counts.size} different winners`:`${leaders.join(' + ')} · ${high} wins`;
    const timeline=(category.seasons||[]).map(season=>`<div class="ap-history-year${Number(season.year)===2026?' current':''}"><span>${safe(season.year)}</span><strong>${safe((season.winners||[]).join(' + '))}</strong></div>`).join('');
    return `<section class="ap-history-panel" data-ap-history-panel="${safe(category.key)}"${index?' hidden':''}><div class="ap-history-leader"><span>MOST AP WINS</span><strong>${safe(leaderCopy)}</strong><p>${safe(category.note||'')}</p></div><div class="ap-history-timeline">${timeline}</div></section>`;
  }
  function apBallotPanel(group={},index=0){
    const cards=(group.players||[]).map(player=>`<article class="ap-ballot-player"><div>${apPhotoMarkup(player,'')}</div><strong>${safe(player.name)}</strong><span>${safe(player.team)}</span></article>`).join('');
    return `<section class="ap-ballot-panel" data-ap-ballot-panel="${safe(group.key)}"${index?' hidden':''}><p>${safe(group.note||'')}</p><div class="ap-ballot-grid">${cards}</div></section>`;
  }
  function apAwardsDashboardMarkup(board={}){
    const winners=Array.isArray(board.winners)?board.winners:[];
    const history=Array.isArray(board.history)?board.history:[];
    const ballots=Array.isArray(board.ballots)?board.ballots:[];
    if(!winners.length||!history.length)return'';
    const winnerFilters=[['all','All seven'],['headline','Headliners'],['role','Role awards'],['coach','Coach']];
    return `<section class="snack-section ap-awards-dashboard" data-ap-awards-dashboard><header class="ap-awards-head"><div><span>THE 2026 AP AWARD BOARD</span><h3>${safe(board.title||'The ballot and the history behind it')}</h3><p>${safe(board.intro||'')}</p></div><aside><strong>${safe(board.asOf||'SEPT. 27, 2026')}</strong><span>${safe(board.panel||'17-member AP media panel')}</span></aside></header><div class="ap-awards-summary"><div><strong>7</strong><span>individual awards</span></div><div><strong>11</strong><span>AP award seasons</span></div><div><strong>4×</strong><span>Wilson, most Player awards</span></div></div><div class="ap-dashboard-label"><strong>Meet the 2026 winners</strong><span data-ap-winner-status aria-live="polite">Showing all seven individual winners.</span></div><div class="ap-award-controls" role="group" aria-label="Filter 2026 AP award winners">${winnerFilters.map(([key,label],index)=>`<button type="button" data-ap-winner-filter="${key}" aria-pressed="${index===0?'true':'false'}">${label}</button>`).join('')}</div><div class="ap-winner-grid">${winners.map(apWinnerCard).join('')}</div><section class="ap-history-lab"><div class="ap-dashboard-label"><div><span>THE HISTORY LAB</span><strong>Who won before, and who owns the category?</strong></div><small>Tap an award to redraw the 2016–2026 timeline.</small></div><div class="ap-history-controls" role="tablist" aria-label="AP award history">${history.map((category,index)=>`<button type="button" role="tab" data-ap-history-tab="${safe(category.key)}" aria-selected="${index===0?'true':'false'}">${safe(category.shortLabel||category.label)}</button>`).join('')}</div>${history.map(apHistoryPanel).join('')}</section>${ballots.length?`<section class="ap-ballot-lab"><div class="ap-dashboard-label"><div><span>THE AP TEAMS</span><strong>First team, second team and the rookie class</strong></div><small>Official WNBA headshots only.</small></div><div class="ap-ballot-controls" role="tablist" aria-label="2026 AP team selections">${ballots.map((group,index)=>`<button type="button" role="tab" data-ap-ballot-tab="${safe(group.key)}" aria-selected="${index===0?'true':'false'}">${safe(group.label)}</button>`).join('')}</div>${ballots.map(apBallotPanel).join('')}</section>`:''}<aside class="ap-awards-method"><strong>Read the label</strong><p>${safe(board.methodology||'These are Associated Press media awards. They are separate from the WNBA postseason awards announced by the league.')}</p></aside></section>`;
  }
  function wireApAwardsDashboard(story){
    const board=story?.querySelector('[data-ap-awards-dashboard]');
    if(!board||board.dataset.ready==='1')return;
    board.dataset.ready='1';
    const winnerButtons=[...board.querySelectorAll('[data-ap-winner-filter]')],winnerCards=[...board.querySelectorAll('[data-ap-winner-group]')],winnerStatus=board.querySelector('[data-ap-winner-status]');
    winnerButtons.forEach(button=>button.addEventListener('click',()=>{
      const filter=button.dataset.apWinnerFilter;
      winnerButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
      let visible=0;
      winnerCards.forEach(card=>{const show=filter==='all'||card.dataset.apWinnerGroup===filter;card.hidden=!show;if(show)visible+=1;});
      if(winnerStatus)winnerStatus.textContent=filter==='all'?'Showing all seven individual winners.':`Showing ${visible} ${button.textContent.toLowerCase()} winner${visible===1?'':'s'}.`;
    }));
    const historyTabs=[...board.querySelectorAll('[data-ap-history-tab]')],historyPanels=[...board.querySelectorAll('[data-ap-history-panel]')];
    historyTabs.forEach(tab=>tab.addEventListener('click',()=>{
      const key=tab.dataset.apHistoryTab;
      historyTabs.forEach(item=>item.setAttribute('aria-selected',String(item===tab)));
      historyPanels.forEach(panel=>{panel.hidden=panel.dataset.apHistoryPanel!==key;});
    }));
    const ballotTabs=[...board.querySelectorAll('[data-ap-ballot-tab]')],ballotPanels=[...board.querySelectorAll('[data-ap-ballot-panel]')];
    ballotTabs.forEach(tab=>tab.addEventListener('click',()=>{
      const key=tab.dataset.apBallotTab;
      ballotTabs.forEach(item=>item.setAttribute('aria-selected',String(item===tab)));
      ballotPanels.forEach(panel=>{panel.hidden=panel.dataset.apBallotPanel!==key;});
    }));
  }
  function rookieSeasonDashboardMarkup(board={}){
    const players=Array.isArray(board.players)?board.players:[];
    if(!players.length)return'';
    const measures=[['points','Scoring','PPG'],['assists','Creation','APG'],['three','3-point','3P%']];
    const photo=player=>player.id?`https://cdn.wnba.com/headshots/wnba/latest/260x190/${encodeURIComponent(player.id)}.png`:'';
    const cards=players.map(player=>{
      const headshot=photo(player),fallback=player.id?`https://cdn.wnba.com/headshots/wnba/latest/1040x760/${encodeURIComponent(player.id)}.png`:'';
      return `<article class="rookie-season-card" data-player="${safe(player.name)}" data-points="${safe(player.points)}" data-assists="${safe(player.assists)}" data-three="${safe(player.three)}" style="--rookie-accent:${safe(player.accent||'#d8ff4f')}"><div class="rookie-season-photo">${headshot?`<img src="${safe(headshot)}" alt="Official WNBA headshot of ${safe(player.name)}" loading="lazy" decoding="async"${imageRecovery(fallback)}>`:''}</div><div class="rookie-season-copy"><span class="rookie-season-team">${safe(player.team)}</span><h4>${safe(player.name)}</h4><div class="rookie-season-rank"><span data-rookie-season-rank></span><strong data-rookie-season-lead></strong></div><div class="rookie-season-meter" aria-hidden="true"><span data-rookie-season-meter></span></div><dl><div><dt>PPG</dt><dd>${safe(player.points)}</dd></div><div><dt>APG</dt><dd>${safe(player.assists)}</dd></div><div><dt>3P%</dt><dd>${safe(player.three)}%</dd></div></dl><p>${safe(player.note||'')}</p></div></article>`;
    }).join('');
    const graphic=board.graphic?`<figure class="rookie-team-graphic"><div><img src="${safe(board.graphic)}" alt="2026 WNBA All-Rookie team graphic showing Pauline Astier, Azzi Fudd, Flau’jae Johnson, Olivia Miles, Kiki Rice and Sydney Taylor" loading="lazy" decoding="async"></div></figure>`:'';
    return `<section class="snack-section rookie-season-dashboard" data-rookie-season-dashboard><header class="rookie-board-head"><div><span>2026 ROOKIE CLASS · SORTABLE COMPARISON</span><h3>${safe(board.title||'Six names, five spots, one tie')}</h3><p>${safe(board.intro||'')}</p></div><aside><strong>${safe(board.asOf||'FINAL REGULAR SEASON')}</strong><span>${safe(board.panel||'AP All-Rookie selections')}</span></aside></header>${graphic}<div class="rookie-board-summary"><div><strong>${safe(board.selectionCount||6)}</strong><span>players selected</span></div><div><strong>${safe(board.spotCount||5)}</strong><span>nominal spots</span></div><div><strong>${safe(board.recordPoints||790)}</strong><span>rookie points · Miles</span></div></div><div class="rookie-sort-head"><div><span>THE CLASS, BY THE RECEIPTS</span><strong data-rookie-season-status aria-live="polite">Sorted by scoring average.</strong></div><div class="rookie-sort-controls" role="group" aria-label="Sort the 2026 All-Rookie class">${measures.map(([key,label],index)=>`<button type="button" data-rookie-season-sort="${key}" aria-pressed="${index===0?'true':'false'}">${label}</button>`).join('')}</div></div><div class="rookie-season-grid" data-rookie-season-grid>${cards}</div><p class="rookie-board-method">${safe(board.methodology||'Stats are final regular-season per-game averages. Selection is the Associated Press team; the AP panel added a sixth honoree because of a tie for fifth.')}</p></section>`;
  }
  function mvpLeadersDashboardMarkup(board={}){
    const players=Array.isArray(board.players)?board.players:[];
    if(!players.length)return'';
    const cards=players.map(player=>{
      const id=encodeURIComponent(player.id||'');
      const photo=player.photo||(id?`https://cdn.wnba.com/headshots/wnba/latest/260x190/${id}.png`:'' );
      const fallback=player.photo?(player.photoFallback||''):(id?`https://cdn.wnba.com/headshots/wnba/latest/1040x760/${id}.png`:'' );
      const place=Number(player.rank);
      const placeLabel=place===1?'RECORD HOLDER':`TIED ${place===2?'2ND':'5TH'}`;
      const photoAlt=player.photoAlt||`Official WNBA headshot of ${player.name}`;
      return `<article class="mvp-leader-card" data-mvp-leader data-mvps="${safe(player.awards)}" data-first="${safe(player.first)}" data-latest="${safe(player.latest)}" data-rank="${safe(player.rank)}" style="--mvp-accent:${safe(player.accent||'#d8ff4f')}"><div class="mvp-leader-photo">${photo?`<img src="${safe(photo)}" alt="${safe(photoAlt)}" loading="lazy" decoding="async"${imageRecovery(fallback)}>`:''}</div><div class="mvp-leader-copy"><div class="mvp-leader-topline"><span>${placeLabel}</span><strong data-mvp-place>${safe(player.rank)}</strong></div><h4>${safe(player.name)}</h4><div class="mvp-leader-count"><strong>${safe(player.awards)}×</strong><span>regular-season MVP</span></div><div class="mvp-leader-years"><span>MVP SEASONS</span><b>${safe((player.years||[]).join(' · '))}</b></div><div class="mvp-leader-meter" aria-hidden="true"><span style="width:${Math.max(8,Math.round(Number(player.awards)/5*100))}%"></span></div><p>${safe(player.note||'')}</p></div></article>`;
    }).join('');
    const filters=[['all','All 8'],['5','5 MVPs'],['3','3 MVPs'],['2','2 MVPs']];
    const sorts=[['count','MVP count'],['first','First MVP'],['latest','Latest MVP']];
    return `<section class="snack-section mvp-leaders-dashboard" data-mvp-leaders-dashboard><header class="mvp-leaders-head"><div><span>${safe(board.eyebrow||'WNBA REGULAR-SEASON MVP HISTORY')}</span><h3>${safe(board.title||'One record, three legends, four tied at fifth')}</h3><p>${safe(board.intro||'')}</p></div><aside><strong>${safe(board.asOf||'THROUGH 2026')}</strong><span>Official award seasons</span></aside></header><div class="mvp-leaders-summary"><div><strong>5</strong><span>Wilson’s record</span></div><div><strong>3</strong><span>three-time winners</span></div><div><strong>4</strong><span>tied for fifth</span></div></div><div class="mvp-leaders-controls"><div><span>SHOW</span><div role="group" aria-label="Filter MVP leaders by award count">${filters.map(([key,label],index)=>`<button type="button" data-mvp-filter="${key}" aria-pressed="${index===0?'true':'false'}">${label}</button>`).join('')}</div></div><div><span>SORT</span><div role="group" aria-label="Sort MVP leaders">${sorts.map(([key,label],index)=>`<button type="button" data-mvp-sort="${key}" aria-pressed="${index===0?'true':'false'}">${label}</button>`).join('')}</div></div></div><p class="mvp-leaders-status" data-mvp-status aria-live="polite">Showing all ${players.length} leaders · sorted by MVP count.</p><div class="mvp-leaders-grid" data-mvp-grid>${cards}</div><p class="mvp-leaders-method">${safe(board.methodology||'Ranking uses regular-season MVP totals only. A’ja Wilson leads with five; three players share second place with three awards apiece; four two-time winners share fifth. This does not rank championships, Finals MVPs or overall careers.')}</p></section>`;
  }
  function wireMvpLeadersDashboard(story){
    const board=story?.querySelector('[data-mvp-leaders-dashboard]');
    if(!board||board.dataset.ready==='1')return;
    board.dataset.ready='1';
    const cards=[...board.querySelectorAll('[data-mvp-leader]')],grid=board.querySelector('[data-mvp-grid]'),status=board.querySelector('[data-mvp-status]');
    const sortButtons=[...board.querySelectorAll('[data-mvp-sort]')],filterButtons=[...board.querySelectorAll('[data-mvp-filter]')];
    const sortNames={count:'MVP count',first:'first MVP season',latest:'most recent MVP season'};
    let sort='count',filter='all';
    function redraw(){
      sortButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mvpSort===sort)));
      filterButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mvpFilter===filter)));
      const visible=cards.filter(card=>filter==='all'||card.dataset.mvps===filter);
      cards.forEach(card=>{card.hidden=!visible.includes(card);});
      visible.sort((a,b)=>sort==='count'?Number(b.dataset.mvps)-Number(a.dataset.mvps)||Number(a.dataset.first)-Number(b.dataset.first):sort==='first'?Number(a.dataset.first)-Number(b.dataset.first):Number(b.dataset.latest)-Number(a.dataset.latest));
      visible.forEach(card=>grid.appendChild(card));
      if(status)status.textContent=`Showing ${visible.length} ${visible.length===1?'leader':'leaders'} · sorted by ${sortNames[sort]}.`;
    }
    sortButtons.forEach(button=>button.addEventListener('click',()=>{sort=button.dataset.mvpSort;redraw();}));
    filterButtons.forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.mvpFilter;redraw();}));
    redraw();
  }
  function wireRookieSeasonDashboard(story){
    const board=story?.querySelector('[data-rookie-season-dashboard]');
    if(!board||board.dataset.ready==='1')return;
    board.dataset.ready='1';
    const buttons=[...board.querySelectorAll('[data-rookie-season-sort]')],grid=board.querySelector('[data-rookie-season-grid]'),status=board.querySelector('[data-rookie-season-status]');
    const names={points:'scoring average',assists:'assists per game',three:'three-point percentage'};
    const labels={points:'PPG',assists:'APG',three:'3P%'};
    function sortBy(metric){
      buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.rookieSeasonSort===metric)));
      const cards=[...grid.querySelectorAll('.rookie-season-card')].sort((a,b)=>Number(b.dataset[metric])-Number(a.dataset[metric]));
      const max=Math.max(...cards.map(card=>Number(card.dataset[metric])),1);
      cards.forEach((card,index)=>{
        const value=Number(card.dataset[metric]);
        card.querySelector('[data-rookie-season-rank]').textContent=`#${index+1}`;
        card.querySelector('[data-rookie-season-lead]').textContent=`${value}${metric==='three'?'%':''} ${labels[metric]}`;
        card.querySelector('[data-rookie-season-meter]').style.width=`${Math.max(5,Math.round(value/max*100))}%`;
        grid.appendChild(card);
      });
      board.dataset.sort=metric;
      if(status)status.textContent=`Sorted by ${names[metric]}.`;
    }
    buttons.forEach(button=>button.addEventListener('click',()=>sortBy(button.dataset.rookieSeasonSort)));
    sortBy('points');
  }
  function rookieHistoryDashboardMarkup(board={}){
    const classes=Array.isArray(board.classes)?board.classes:[];
    if(!classes.length)return'';
    const modes=[['overall','Overall'],['peak','Peak star'],['depth','Class depth']];
    const cards=classes.map(team=>`<article class="rookie-history-card" data-year="${safe(team.year)}" data-overall="${safe(team.overallRank)}" data-peak="${safe(team.peakRank)}" data-depth="${safe(team.depthRank)}"><header><span data-rookie-history-rank>${String(team.overallRank).padStart(2,'0')}</span><div><small>ALL-ROOKIE · ${safe(team.year)}</small><h4>${safe(team.stars)}</h4></div></header><p>${safe(team.case)}</p><div class="rookie-history-roster"><strong>THE TEAM</strong><span>${(team.players||[]).map(safe).join(' · ')}</span></div></article>`).join('');
    return `<section class="snack-section rookie-history-dashboard" data-rookie-history-dashboard><header class="rookie-history-head"><div><span>THE CAREER HINDSIGHT BOARD</span><h3>${safe(board.title||'The 10 strongest All-Rookie classes')}</h3><p>${safe(board.intro||'')}</p></div><aside>${safe(board.asOf||'CAREER RECEIPTS THROUGH 2026')}</aside></header><div class="rookie-history-summary"><div><strong>10</strong><span>classes ranked</span></div><div><strong>3</strong><span>ranking lenses</span></div><div><strong>2005–19</strong><span>career runway</span></div></div><div class="rookie-history-controls"><div class="rookie-ranking-tabs" role="group" aria-label="Rank All-Rookie classes by">${modes.map(([key,label],index)=>`<button type="button" data-rookie-history-mode="${key}" aria-pressed="${index===0?'true':'false'}">${label}</button>`).join('')}</div><div class="rookie-decade-tabs" role="group" aria-label="Filter All-Rookie classes by decade"><button type="button" data-rookie-decade="all" aria-pressed="true">All years</button><button type="button" data-rookie-decade="2000" aria-pressed="false">2000s</button><button type="button" data-rookie-decade="2010" aria-pressed="false">2010s</button></div></div><p class="rookie-history-status" data-rookie-history-status aria-live="polite">Overall ranking · 10 classes shown.</p><div class="rookie-history-grid" data-rookie-history-grid>${cards}</div><aside class="rookie-history-method"><strong>How to read this ranking</strong><p>${safe(board.methodology||'')}</p></aside></section>`;
  }
  function wireRookieHistoryDashboard(story){
    const board=story?.querySelector('[data-rookie-history-dashboard]');
    if(!board||board.dataset.ready==='1')return;
    board.dataset.ready='1';
    const grid=board.querySelector('[data-rookie-history-grid]'),status=board.querySelector('[data-rookie-history-status]');
    const modeButtons=[...board.querySelectorAll('[data-rookie-history-mode]')],decadeButtons=[...board.querySelectorAll('[data-rookie-decade]')];
    let mode='overall',decade='all';
    function redraw(){
      modeButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.rookieHistoryMode===mode)));
      decadeButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.rookieDecade===decade)));
      const cards=[...grid.querySelectorAll('.rookie-history-card')];
      cards.forEach(card=>{const year=Number(card.dataset.year);card.hidden=decade!=='all'&&Math.floor(year/10)*10!==Number(decade);});
      cards.filter(card=>!card.hidden).sort((a,b)=>Number(a.dataset[mode])-Number(b.dataset[mode])).forEach(card=>{card.querySelector('[data-rookie-history-rank]').textContent=String(card.dataset[mode]).padStart(2,'0');grid.appendChild(card);});
      const visible=cards.filter(card=>!card.hidden).length;
      if(status)status.textContent=`${mode==='overall'?'Overall':mode==='peak'?'Peak star':'Class depth'} ranking · ${visible} class${visible===1?'':'es'} shown.`;
    }
    modeButtons.forEach(button=>button.addEventListener('click',()=>{mode=button.dataset.rookieHistoryMode;redraw();}));
    decadeButtons.forEach(button=>button.addEventListener('click',()=>{decade=button.dataset.rookieDecade;redraw();}));
    redraw();
  }
  function rookieSnubsMarkup(board={}){
    const players=Array.isArray(board.players)?board.players:[];
    if(!players.length)return'';
    const cards=players.map(player=>`<article class="rookie-snub-card"><div class="rookie-snub-photo"><img src="${safe(player.photo||'')}" alt="Official WNBA headshot of ${safe(player.name)}" loading="lazy" decoding="async"${imageRecovery(player.fallback||'')}></div><div><span>${safe(player.rookieYear)} ROOKIE · NO ALL-ROOKIE SELECTION</span><h4>${safe(player.name)}</h4><strong>${safe(player.accolade)}</strong><p>${safe(player.note)}</p></div></article>`).join('');
    return `<section class="snack-section rookie-snubs-dashboard"><header><span>${safe(board.eyebrow||'THE SNUB FILE')}</span><h3>${safe(board.title||'The rookies the ballot missed')}</h3><p>${safe(board.intro||'')}</p></header><div class="rookie-snubs-grid">${cards}</div><p class="rookie-snubs-method">${safe(board.note||'')}</p></section>`;
  }
function franchiseValueDashboardMarkup(board={}){
  const cards=Array.isArray(board.cards)?board.cards:[];
  if(!cards.length)return"";
  const cardMarkup=cards.map(item=>`<article class="pay-growth-card"><strong>${safe(item.value||"")}</strong><span>${safe(item.label||"")}</span><small>${safe(item.note||"")}</small></article>`).join("");
  return `<section class="pay-history-dashboard franchise-value-dashboard" aria-label="Reported Sparks franchise and facility values"><header class="pay-history-head"><span>${safe(board.eyebrow||"FRANCHISE VALUE WATCH")}</span><h3>${safe(board.title||"The numbers behind the report")}</h3><p>${safe(board.intro||"")}</p></header><div class="pay-history-highlight"><strong>${safe(board.summaryValue||"")}</strong><span>${safe(board.summaryLabel||"")}</span><small>${safe(board.summaryNote||"")}</small></div><div class="pay-growth-block"><div><span>THE RECEIPTS</span><h4>Different scope, different meaning</h4></div><div class="pay-growth-grid">${cardMarkup}</div></div><p class="pay-history-method">${safe(board.methodology||"")}</p></section>`;
}
function payHistoryDashboardMarkup(board={}){
  const points=Array.isArray(board.points)?board.points:[];
  if(!points.length)return"";
  const maximum=Math.max(1,Number(board.maximum)||300000);
  const cash=value=>"$"+Math.round(Number(value)||0).toLocaleString("en-US");
  const selected=points[points.length-1];
  const rows=points.map((point,index)=>{
    const amount=Math.max(0,Math.min(maximum,Number(point.value)||0));
    const width=Math.min(100,Math.max(2,amount/maximum*100));
    const active=index===points.length-1;
    const display=point.display||cash(amount);
    return `<button type="button" class="pay-history-row${active?" is-selected":""}" data-pay-history-point data-year="${safe(point.year)}" data-title="${safe(point.title||point.label||point.year)}" data-copy="${safe(point.note||"")}" data-value="${safe(display)}" aria-pressed="${active?"true":"false"}" aria-label="${safe(point.year)}: ${safe(display)}. ${safe(point.label||"salary minimum")}"><span class="pay-history-milestone"><strong>${safe(point.year)}</strong><small>${safe(point.label||"Minimum")}</small></span><span class="pay-history-track" aria-hidden="true"><i style="width:${width.toFixed(2)}%"></i></span><b class="pay-history-value">${safe(display)}</b></button>`;
  }).join("");
  const selectedValue=selected.display||cash(selected.value);
  const growth=(Array.isArray(board.growth)?board.growth:[]).map(item=>`<article class="pay-growth-card"><strong>${safe(item.value)}</strong><span>${safe(item.label)}</span><small>${safe(item.note||"")}</small></article>`).join("");
  const bonusRows=(Array.isArray(board.bonuses)?board.bonuses:[]).map(item=>{
    const prior=Math.max(0,Number(item.prior)||0),current=Math.max(0,Number(item.current)||0),scale=Math.max(1,current);
    const priorWidth=Math.min(100,prior/scale*100),currentWidth=Math.min(100,current/scale*100);
    return `<article class="pay-bonus-row"><strong>${safe(item.label)}</strong><div class="pay-bonus-bars"><div><span>2025 · ${cash(prior)}</span><i class="prior" style="width:${priorWidth.toFixed(2)}%"></i></div><div><span>2026 · ${cash(current)}</span><i class="current" style="width:${currentWidth.toFixed(2)}%"></i></div></div></article>`;
  }).join("");
  return `<section class="pay-history-dashboard" data-pay-history-dashboard aria-label="WNBA minimum salary history and growth graphics"><header class="pay-history-head"><span>${safe(board.eyebrow||"WNBA BASE-SALARY HISTORY")}</span><h3>${safe(board.title||"How the minimum changed")}</h3><p>${safe(board.intro||"")}</p></header><div class="pay-history-highlight"><strong>${safe(board.summaryValue||"")}</strong><span>${safe(board.summaryLabel||"")}</span><small>${safe(board.summaryNote||"")}</small></div><div class="pay-history-chart" role="group" aria-label="Select a salary milestone. Bar scale runs from zero to ${cash(maximum)}."><div class="pay-history-axis"><span>YEAR · LOWEST TIER</span><span>$0</span><span>${cash(maximum)}</span></div><div class="pay-history-rows">${rows}</div><p class="pay-history-method">${safe(board.methodology||"")}</p></div><aside class="pay-history-detail" aria-live="polite"><span>SELECTED MILESTONE · <b data-pay-history-selected-year>${safe(selected.year||"")}</b></span><strong data-pay-history-selected-title>${safe(selected.title||selected.label||"")}</strong><p data-pay-history-selected-copy>${safe(selected.note||"")}</p><b class="pay-history-detail-value" data-pay-history-selected-value>${safe(selectedValue)}</b></aside>${growth?`<div class="pay-growth-block"><div><span>THE LEAGUE AROUND THE PAY STORY</span><h4>Fans and attention reached new highs</h4></div><div class="pay-growth-grid">${growth}</div></div>`:""}${bonusRows?`<div class="pay-bonus-block"><div class="pay-bonus-head"><div><span>POSTSEASON BONUSES · PER PLAYER</span><h4>The prize money rose too</h4></div><div class="pay-bonus-legend"><span><i class="prior"></i>2025</span><span><i class="current"></i>2026</span></div></div><div class="pay-bonus-list">${bonusRows}</div><p>Separate from annual base salary.</p></div>`:""}</section>`;
}
function wirePayHistoryDashboard(root){
  root?.querySelectorAll("[data-pay-history-dashboard]").forEach(board=>{
    if(board.dataset.payHistoryReady==="1")return;
    board.dataset.payHistoryReady="1";
    const buttons=[...board.querySelectorAll("[data-pay-history-point]")];
    const year=board.querySelector("[data-pay-history-selected-year]");
    const title=board.querySelector("[data-pay-history-selected-title]");
    const copy=board.querySelector("[data-pay-history-selected-copy]");
    const value=board.querySelector("[data-pay-history-selected-value]");
    buttons.forEach(button=>button.addEventListener("click",()=>{
      buttons.forEach(item=>{
        const active=item===button;
        item.classList.toggle("is-selected",active);
        item.setAttribute("aria-pressed",String(active));
      });
      if(year)year.textContent=button.dataset.year||"";
      if(title)title.textContent=button.dataset.title||"";
      if(copy)copy.textContent=button.dataset.copy||"";
      if(value)value.textContent=button.dataset.value||"";
    }));
  });
}
  function siblingDuosMarkup(board={}){
    const pairs=Array.isArray(board.pairs)?board.pairs:[];
    if(!pairs.length)return '';
    if(!document.getElementById('siblingDuosStyles')){
      const link=document.createElement('link');link.id='siblingDuosStyles';link.rel='stylesheet';link.href='/sibling-duos.css?v=20261102-1';document.head.appendChild(link);
    }
    const player=(person,shared)=>`<figure class="sibling-player">${shared?'':`<a href="${safe(person.sourceUrl)}" target="_blank" rel="noopener noreferrer"><img class="sibling-portrait" src="${safe(person.photo)}" alt="${safe(person.name)}" width="1040" height="760" loading="lazy" decoding="async"></a>`}<figcaption><strong>${safe(person.name)}</strong><div class="sibling-team"><img src="${safe(person.logo)}" alt="${safe(person.team)} logo" width="44" height="44" loading="lazy"><span><small>${safe(person.teamNote)}</small>${safe(person.team)}</span></div>${shared?'':`<a class="sibling-credit" href="${safe(person.sourceUrl)}" target="_blank" rel="noopener noreferrer">${safe(person.credit)} ↗</a>`}</figcaption></figure>`;
    const entry=(pair,legacy=false)=>`<section class="sibling-entry${legacy?' sibling-legacy':''}" id="sibling-${legacy?'millers':safe(pair.rank)}"><header><div><span class="sibling-rank">${legacy?'LEGACY HONORABLE MENTION':'NO. '+safe(pair.rank)}</span><h3>${safe(pair.title)}</h3><p>${safe(pair.tagline)}</p></div><div class="sibling-grade"><small>WE KNOW THE W</small><strong>${safe(pair.grade)}</strong><span>EDITORIAL GRADE</span></div></header>${pair.sharedPhoto?`<figure class="sibling-shared"><img src="${safe(pair.sharedPhoto)}" alt="Mfon Udoka on the left and Ime Udoka on the right beside San Antonio championship trophies" width="700" height="525" loading="lazy"><figcaption><a href="${safe(pair.sharedSource)}" target="_blank" rel="noopener noreferrer">${safe(pair.sharedCaption)}</a></figcaption></figure>`:''}<div class="sibling-players">${pair.players.map(p=>player(p,pair.sharedPhoto)).join('')}</div><div class="sibling-analysis">${pair.paragraphs.map(p=>`<p>${safe(p)}</p>`).join('')}</div></section>`;
    return `<div class="sibling-board"><nav class="sibling-jump" aria-label="Sibling ranking navigation">${pairs.map(p=>`<a href="#sibling-${safe(p.rank)}">${safe(p.rank)}. ${safe(p.title)}</a>`).join('')}<a href="#sibling-millers">Cheryl + Reggie tribute</a></nav>${pairs.map(p=>entry(p)).join('')}${board.legacy?entry(board.legacy,true):''}</div>`;
  }

  function sectionPhotoGridMarkup(items=[],label='Player portraits',gridClass=''){
    const photos=Array.isArray(items)?items:[];
    if(!photos.length)return'';
    const className='snack-story-photo-grid'+(gridClass?' '+safe(gridClass):'');
    return '<div class="'+className+'" aria-label="'+safe(label)+'">'+photos.map(item=>{
      const sourceUrl=String(item.sourceUrl||'').trim();
      const sourceLink=sourceUrl.startsWith('https://')||sourceUrl.startsWith('http://')?'<a href="'+safe(sourceUrl)+'" target="_blank" rel="noopener noreferrer">Source ↗</a>':'';
      const role=item.role?'<span class="snack-story-photo-role">'+safe(item.role)+'</span>':'';
      const credit=item.credit?'<small class="snack-story-photo-credit">Photo: '+safe(item.credit)+(sourceLink?' · '+sourceLink:'')+'</small>':(sourceLink?'<small class="snack-story-photo-credit">'+sourceLink+'</small>':'');
      return '<figure><img src="'+safe(item.image||'')+'" alt="'+safe(item.alt||item.name||'Official player portrait')+'" loading="lazy" decoding="async"'+imageRecovery(item.imageFallback||'')+'><figcaption><strong>'+safe(item.name||'')+'</strong>'+role+credit+'</figcaption></figure>';
    }).join('')+'</div>';
  }
  function pairingRowsMarkup(rows){
    if(!Array.isArray(rows)||!rows.length)return '';
    const portrait=item=>'<figure><img src="'+safe(item.image)+'" alt="'+safe(item.alt||item.name)+'" loading="lazy" decoding="async"><figcaption>'+safe(item.name)+'</figcaption></figure>';
    const cell=(label,items)=>'<div class="draft-pair-cell"><strong class="draft-pair-label">'+label+'</strong>'+ (items.length?items.map(portrait).join(''):'<p class="draft-pair-empty">No named free-agent pairing proposed.</p>')+'</div>';
    return '<style>.draft-pair-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:24px 0;padding:18px;background:#f4effa;border:1px solid #d9cce6;border-radius:18px}.draft-pair-cell{min-width:0;text-align:center}.draft-pair-label{display:block;font-size:14px;line-height:1.5;color:#552087;margin-bottom:12px}.draft-pair-cell figure{margin:0 0 16px!important}.draft-pair-cell img{display:block;width:100%;height:170px;object-fit:contain;background:#fff;border-radius:12px}.draft-pair-cell figcaption{font-size:16px;line-height:1.5;font-weight:750;color:#21122f;margin-top:10px;overflow-wrap:break-word}.draft-pair-empty{font-size:16px;line-height:1.5;color:#62566d}@media(max-width:600px){.draft-pair-row{grid-template-columns:1fr;padding:18px;gap:22px}.draft-pair-cell img{height:190px}.draft-pair-cell{padding-bottom:12px;border-bottom:1px solid #d9cce6}.draft-pair-cell:last-child{border-bottom:0}}</style>'+rows.map(row=>'<div class="draft-pair-row" aria-label="Team, projected rookie and potential free-agent pairing">'+cell('TEAM',[row.team])+cell('PROJECTED ROOKIE',row.rookies||[])+cell('FREE AGENT · PROPOSED FIT / RETENTION',row.veterans||[])+'</div>').join('');
  }
  function sectionsMarkup(sections=[]){
    return sections.map(section=>{
      const graphic=section.image?storyImageMarkup({storyImage:section.image,imageAlt:section.imageAlt||section.title,storyImageCaption:section.imageCaption}):'';
      const photos=section.pairingRows?pairingRowsMarkup(section.pairingRows):sectionPhotoGridMarkup(section.photos,section.photoGridLabel||((section.title||'')+' player portraits'),section.photoGridClass);
      const paragraphs=(section.paragraphs||[]).map(paragraph=>'<p>'+safe(paragraph)+'</p>').join('');
      const id=section.id?' id="'+safe(section.id)+'"':'';
      return '<section class="snack-section"'+id+'><h3>'+safe(section.title)+'</h3>'+graphic+photos+paragraphs+'</section>';
    }).join('');
  }

  function coachGradeBoardMarkup(board={}){
    const coaches=Array.isArray(board.coaches)?board.coaches:[];
    if(!coaches.length)return'';
    const cards=coaches.map(coach=>{
      const alt=safe(coach.imageAlt||('Official WNBA photo of '+(coach.name||'the coach')));
      const credit=coach.photoSourceUrl
        ?'<figcaption><a href="'+safe(coach.photoSourceUrl)+'" target="_blank" rel="noopener noreferrer">'+safe(coach.photoCredit||'Official WNBA photo')+' ↗</a></figcaption>'
        :'<figcaption>'+safe(coach.photoCredit||'Official WNBA photo')+'</figcaption>';
      const image=coach.image
        ?'<figure class="wknw-coach-grade-photo"><img src="'+safe(coach.image)+'" alt="'+alt+'" loading="lazy" decoding="async"'+imageRecovery(coach.imageFallback||'')+'>'+credit+'</figure>'
        :'';
      return '<article class="wknw-coach-grade-card">'+image+'<div class="wknw-coach-grade-copy"><div class="wknw-coach-grade-topline"><span>'+safe(coach.role||'')+'</span><strong class="wknw-coach-grade-score">'+safe(coach.grade||'NR')+'</strong></div><small class="wknw-coach-grade-label">'+safe(coach.gradeLabel||'')+'</small>'+(coach.secondaryGrade?'<p class="wknw-coach-grade-secondary">'+safe(coach.secondaryGrade)+'</p>':'')+'<h4>'+safe(coach.name||'')+'</h4><p class="wknw-coach-grade-note">'+safe(coach.note||'')+'</p></div></article>';
    }).join('');
    return '<section class="wknw-coach-grade-board snack-section" aria-label="We Know the W coach grades"><header class="wknw-coach-grade-head"><span>'+safe(board.eyebrow||'WE KNOW THE W · COACH GRADES')+'</span><h3>'+safe(board.title||'Coach grades')+'</h3><p>'+safe(board.intro||'')+'</p></header><div class="wknw-coach-grade-grid">'+cards+'</div>'+(board.method?'<p class="wknw-coach-grade-method">'+safe(board.method)+'</p>':'')+'</section>';
  }

  function candidateFitDashboard(board={}){
    const candidates=Array.isArray(board.candidates)?board.candidates:[];
    const criteria=Array.isArray(board.criteria)?board.criteria:[];
    if(!candidates.length||!criteria.length)return '';
    const total=person=>criteria.reduce((sum,c)=>sum+(Number(person.scores?.[c.key])||0),0);
    const ordered=[...candidates].sort((a,b)=>total(b)-total(a)||a.name.localeCompare(b.name));
    const highest=total(ordered[0]);
    const rank=person=>1+ordered.filter(p=>total(p)>total(person)).length;
    const color=i=>['purple','gold','teal','pink','blue'][i%5];
    const legend=criteria.map((c,i)=>'<li><i class="fit-color-'+color(i)+'"></i>'+safe(c.label)+'</li>').join('');
    const chart=ordered.map(person=>{
      const segments=criteria.map((c,i)=>{
        const n=Number(person.scores?.[c.key])||0;
        return '<i class="fit-color-'+color(i)+'" style="width:'+Math.max(0,Math.min(100,n))+'%" title="'+safe(c.label)+' · '+n+' points"></i>';
      }).join('');
      const breakdown=criteria.map(c=>safe(c.label)+' '+Number(person.scores?.[c.key]||0)+' of '+Number(c.max)).join(', ');
      return '<div class="wktw-fit-chart-row"><span>'+safe(person.name)+'</span><div class="wktw-fit-stack" role="img" aria-label="'+safe(breakdown)+'">'+segments+'</div><strong>'+total(person)+'</strong></div>';
    }).join('');
    const cards=ordered.map((person,index)=>{
      const score=total(person),photo=person.photo||{};
      const bars=criteria.map((c,i)=>{
        const n=Number(person.scores?.[c.key])||0;
        return '<div class="wktw-fit-component"><div><span><i class="fit-color-'+color(i)+'"></i>'+safe(c.label)+'</span><strong>'+n+' / '+Number(c.max)+'</strong></div><div class="wktw-fit-track" aria-hidden="true"><i class="fit-color-'+color(i)+'" style="width:'+Math.min(100,Math.max(0,100*n/Number(c.max)))+'%"></i></div></div>';
      }).join('');
      const image=photo.image?'<figure class="wktw-fit-photo '+(photo.fit==='contain'?'fit-photo-contain':'')+'"><img src="'+safe(photo.image)+'" alt="'+safe(photo.alt||person.name)+'" loading="lazy" decoding="async"'+imageRecovery(photo.imageFallback||'')+'><figcaption><a href="'+safe(photo.sourceUrl||'')+'" target="_blank" rel="noopener noreferrer">'+safe(photo.credit||'Photo source')+' ↗</a></figcaption></figure>':'';
      return '<article class="wktw-fit-card" data-fit-name="'+safe(person.name)+'" data-fit-score="'+score+'" data-fit-wnba="'+Number(person.scores?.wnba||0)+'">'+image+'<div class="wktw-fit-card-body"><div class="wktw-fit-card-top"><div><span class="wktw-fit-rank">'+(score===highest?'Top score · ':'')+'Rank '+rank(person)+'</span><h4>'+safe(person.name)+'</h4><p class="wktw-fit-role">'+safe(person.role)+'</p></div><div class="wktw-fit-score"><strong>'+score+'</strong><small>/100</small></div></div><p>'+safe(person.reason)+'</p><details class="wktw-fit-breakdown"><summary>Score breakdown</summary>'+bars+'</details></div></article>';
    }).join('');
    const rows=criteria.map((c,i)=>'<tr><th scope="row"><i class="fit-color-'+color(i)+'"></i>'+safe(c.label)+' <small>('+Number(c.max)+')</small></th>'+ordered.map(p=>'<td>'+Number(p.scores?.[c.key]||0)+'</td>').join('')+'</tr>').join('');
    const table='<details class="wktw-fit-table-details"><summary>Compare scores side by side</summary><div class="wktw-fit-table-wrap" tabindex="0" role="region" aria-label="Candidate score comparison"><table><thead><tr><th scope="col">Category</th>'+ordered.map(p=>'<th scope="col">'+safe(p.name)+'</th>').join('')+'</tr></thead><tbody>'+rows+'<tr class="wktw-fit-sum"><th scope="row">Total</th>'+ordered.map(p=>'<td>'+total(p)+'</td>').join('')+'</tr></tbody></table></div></details>';
    return '<section class="wktw-fit-dashboard snack-section" aria-label="Sparks coaching candidate comparison"><header class="wktw-fit-hero"><div class="wktw-fit-court" aria-hidden="true"></div><div class="wktw-fit-hero-copy"><span class="wktw-fit-kicker">WE KNOW THE W · SCOUTING DASHBOARD</span><h3>'+safe(board.title)+'</h3><p>'+safe(board.intro)+'</p><div class="wktw-fit-badges"><span>'+candidates.length+' candidates</span><span>100-point scale</span><span>Editorial projection</span></div></div></header><div class="wktw-fit-chart"><div class="wktw-fit-chart-head"><h4>Score leaderboard</h4><span>Points out of 100</span></div><div class="wktw-fit-axis" aria-hidden="true"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>'+chart+'<ul class="wktw-fit-legend" aria-label="Score categories">'+legend+'</ul></div><div class="wktw-fit-toolbar"><h4>Candidate profiles</h4><label>Sort by <select data-wktw-fit-sort><option value="score">Score</option><option value="name">Name</option><option value="wnba">WNBA experience</option></select></label></div><div class="wktw-fit-grid">'+cards+'</div>'+table+'<details class="wktw-fit-method"><summary>How the scores are calculated</summary><p>'+safe(board.method)+'</p><ul>'+criteria.map(c=>'<li><strong>'+safe(c.label)+' · '+Number(c.max)+' points</strong>. '+safe(c.description)+'</li>').join('')+'</ul><p>'+safe(board.caveat)+'</p></details></section>';
  }

  document.addEventListener('change',event=>{
    const select=event.target.closest?.('[data-wktw-fit-sort]');
    if(!select)return;
    const grid=select.closest('.wktw-fit-dashboard')?.querySelector('.wktw-fit-grid');
    if(!grid)return;
    const cards=[...grid.querySelectorAll('.wktw-fit-card')];
    const byName=(a,b)=>a.dataset.fitName.localeCompare(b.dataset.fitName);
    const key=select.value==='wnba'?'fitWnba':'fitScore';
    cards.sort((a,b)=>select.value==='name'?byName(a,b):Number(b.dataset[key])-Number(a.dataset[key])||byName(a,b));
    cards.forEach(card=>grid.appendChild(card));
  });

  function storyLeadMarkup(post={}){const paragraphs=Array.isArray(post.storyLead)?post.storyLead:[];return paragraphs.length?`<div class="rookie-story-lead">${paragraphs.map(paragraph=>`<p>${safe(paragraph)}</p>`).join('')}</div>`:'';}
  function votingLinkMarkup(link={}){
    const url=String(link.url||'').trim();
    if(!/^https:\/\/mascothalloffame\.com\//i.test(url))return'';
    const label=safe(link.label||'Vote in the 2026 Mascot Awards');
    return '<p class="snack-story-voting-cta"><a class="button primary" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+label+' <span aria-hidden="true">↗</span></a></p>';
  }
  function videoEmbedMarkup(video={}){
    const id=String(video.id||'').match(/^[A-Za-z0-9_-]{11}$/)?.[0];
    if(!id)return'';
    const heading=safe(video.heading||'Watch the Short');
    const title=safe(video.title||'YouTube Short');
    const caption=video.caption?'<p class="snack-video-caption">'+safe(video.caption)+'</p>':'';
    return '<section class="snack-video-embed" aria-label="Embedded YouTube Short"><h3>'+heading+'</h3><div class="snack-video-frame"><iframe src="https://www.youtube.com/embed/'+id+'" title="'+title+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>'+caption+'<p class="snack-video-fallback">If the player does not load, <a href="https://www.youtube.com/shorts/'+id+'" target="_blank" rel="noopener noreferrer">watch the Short on YouTube</a>.</p></section>';
  }
  function debatesMarkup(items=[]){return items.length?`<section class="snack-debate-board"><h3>Spicy debate board</h3><ul>${items.map(item=>`<li>${safe(item)}</li>`).join('')}</ul></section>`:'';}
  function foodMarkup(food={}){return food.title||food.script?`<section class="food-segment"><span class="segment-label">FROM THE KITCHEN</span><h3>${safe(food.title||'This week’s segment')}</h3>${food.script?`<blockquote>${safe(food.script)}</blockquote>`:''}</section>`:'';}
  function frontOfficeForecastMarkup(board={}){
    const cards=Array.isArray(board.cards)?board.cards:[];
    if(!cards.length)return'';
    const cardMarkup=cards.map((card,index)=>{
      const number=String(index+1).padStart(2,'0');
      return '<article class="fever-forecast-card"><div class="fever-forecast-card-top"><span>'+safe(card.role||'')+'</span><b>'+number+'</b></div><h4>'+safe(card.name||'')+'</h4><strong class="fever-forecast-status">'+safe(card.status||'')+'</strong><p>'+safe(card.forecast||'')+'</p><small>CONFIDENCE · '+safe(card.confidence||'LOW')+'</small></article>';
    }).join('');
    return '<section class="fever-forecast-board snack-section" aria-label="Indiana Fever leadership forecast"><header class="fever-forecast-head"><div><span>'+safe(board.eyebrow||'FRONT OFFICE FORECAST')+'</span><h3>'+safe(board.title||'Our early read')+'</h3><p>'+safe(board.dek||'')+'</p></div><small>'+safe(board.asOf||'')+'</small></header><div class="fever-forecast-grid">'+cardMarkup+'</div>'+(board.note?'<p class="fever-forecast-note">'+safe(board.note)+'</p>':'')+'</section>';
  }
  function sourcesMarkup(sources=[]){return sources.length?`<section class="source-list"><strong>Receipts</strong><p>${sources.map(source=>`<a href="${safe(source.url)}" target="_blank" rel="noopener noreferrer">${safe(source.label||'Source')}</a>`).join(' · ')}</p></section>`:'';}
  function finalsWatchStoryMarkup(post){
    const sections=Array.isArray(post.sections)?post.sections:[];
    const get=(title,id)=>{const found=sections.find(section=>section.title===title);return found?Object.assign({},found,{id}):null;};
    const current=get('Game 6: Atlanta keeps its season alive','finals-game-6-result');
    const game6Notes=get('Game 6: the opening run changed the math','finals-game-6-notes');
    const game5=get('Game 5: one win away, every possession earned','finals-game-5-result');
    const game5Notes=get('Game 5: the turnover bill came due','finals-game-5-notes');
    const game4=get('Game 4: Golden State answers in Atlanta','finals-game-4-result');
    const game4Notes=get('The turnover swing changed the possession math','finals-game-4-possession-notes');
    const game3=get('Game 3: dreams to nightmares in Atlanta','finals-game-3');
    const game3Notes=get('The possession math behind the 26-point gap','finals-game-3-possession-notes');
    const game2=get('Game 2: Atlanta answers at Chase Center','finals-game-2');
    const game2Notes=sections.find(section=>section.title==='Game 2: the arithmetic behind Atlanta’s answer');
    if(game2&&game2Notes)game2.paragraphs=[...(game2.paragraphs||[]),...(game2Notes.paragraphs||[])];
    const game1=get('Game 1: Williams finishes the job','finals-game-1');
    const outlook=get('Game 7: the championship comes down to one game','finals-game-7-outlook');
    const schedule=get('Game 7 is Saturday in San Francisco','finals-next-game');
    const used=new Set([current?.title,game6Notes?.title,game5?.title,game5Notes?.title,game4?.title,game4Notes?.title,game3?.title,game3Notes?.title,game2?.title,game2Notes?.title,game1?.title,outlook?.title,schedule?.title]);
    const archive=sections.filter(section=>!used.has(section.title));
    const nav='<nav class="playoff-article-nav" aria-label="Finals article navigation"><a href="#finals-game-6-result">Latest game</a><a href="#finals-game-dashboard">Game dashboard</a><a href="#finals-game-5-result">Game 5 recap</a><a href="#finals-game-3">Game 3 recap</a><a href="#finals-game-2">Game 2 recap</a><a href="#finals-game-1">Game 1 recap</a><a href="#finals-next-game">Game 7 schedule</a><a href="#finals-in-motion">Photo gallery</a><a href="https://www.wnba.com/playoffs/2026" target="_blank" rel="noopener noreferrer">Official bracket ↗</a></nav>';
    const dashboard='<section class="finals-game-dashboard snack-section" id="finals-game-dashboard" aria-label="Finals game statistics dashboard"><p>Loading the official game stats…</p></section>';
    return '<a class="snack-story-back" href="'+pagePath+'">← Back to all '+(mode==='feature'?'Food for Thought articles':'Snack Shak Bytes')+'</a><article class="snack-post finals-watch-story"><header class="snack-post-header '+(mode==='feature'?'feature-header':'')+'"><span class="snack-series-label">'+safe(label(post))+'</span><div class="meta">'+storyDateMeta(post)+'</div><h2>'+safe(post.title)+'</h2><p class="dek">'+safe(post.dek||'')+'</p></header>'+storyImageMarkup(post)+nav+sectionsMarkup([current,game6Notes].filter(Boolean))+''+dashboard+'<section class="snack-section finals-past-games" aria-labelledby="finals-past-games-title"><h3 id="finals-past-games-title">Past Finals games</h3>'+sectionsMarkup([game5,game5Notes,game4,game4Notes,game3,game3Notes,game2,game1].filter(Boolean))+'</section>'+sectionsMarkup([outlook,schedule].filter(Boolean))+playoffGalleryMarkup(post.gameGallery)+sectionsMarkup(archive)+playoffAwardFalloutMarkup(post.awardFallout)+debatesMarkup(post.debates)+foodMarkup(post.foodSegment)+sourcesMarkup(post.sources)+'</article>';
  }
  function stateBoardMarkup(board={},entries=[]){
    if(!Array.isArray(entries)||!entries.length)return'';
    const cards=entries.map((entry,index)=>{
      const flag='<a class="state-flag-link" href="'+safe(entry.flagSourceUrl||'https://commons.wikimedia.org')+'" target="_blank" rel="noopener noreferrer" aria-label="Open the Wikimedia Commons source for the '+safe(entry.state)+' flag"><img class="state-flag-icon" src="'+safe(entry.flagUrl||'')+'" alt="Flag of '+safe(entry.state)+'" loading="lazy" decoding="async" onerror="this.hidden=true"></a>';
      const top='<header class="state-player-card-header">'+flag+'<span class="state-abbr" aria-hidden="true">'+safe(entry.abbr||'')+'</span><div><p>'+safe(entry.state||'')+'</p><span>'+(entry.name?safe(entry.origin||'State representative'):'No regular-season appearance')+'</span></div></header>';
      if(!entry.name){
        return '<article class="state-player-card state-player-card-empty">'+top+'<div class="state-player-card-empty-copy"><strong>Still waiting for a WNBA debut</strong><p>'+safe(entry.noPlayerText||'No WNBA regular-season appearance is recorded as of 2026.')+'</p></div></article>';
      }
      const photo='<figure class="state-player-headshot"><img src="'+safe(entry.headshot||'')+'" alt="Official WNBA headshot of '+safe(entry.name)+'" loading="lazy" decoding="async"'+imageRecovery(entry.headshotFallback||'')+'><figcaption><a href="'+safe(entry.profileUrl||'https://www.wnba.com/players')+'" target="_blank" rel="noopener noreferrer">Official WNBA photo ↗</a></figcaption></figure>';
      return '<article class="state-player-card">'+top+'<div class="state-player-card-main">'+photo+'<div class="state-player-card-copy"><h4>'+safe(entry.name)+'</h4><p>'+safe(entry.bio||'')+'</p><a class="state-player-profile" href="'+safe(entry.profileUrl||'https://www.wnba.com/players')+'" target="_blank" rel="noopener noreferrer">WNBA profile ↗</a></div></div></article>';
    }).join('');
    return '<section class="state-roll-call-board snack-section" aria-label="Top WNBA players by state"><header class="state-roll-call-head"><span>'+safe(board.eyebrow||'THE W’S STATE OF PLAY')+'</span><h3>'+safe(board.title||'One flag. One player. Make your case.')+'</h3><p>'+safe(board.intro||'')+'</p></header><div class="state-roll-call-grid">'+cards+'</div>'+(board.method?'<p class="state-roll-call-method">'+safe(board.method)+'</p>':'')+'</section>';
  }

  function commissionerDashboardMarkup(board={}){
    const items=Array.isArray(board.items)?board.items:[];
    if(!items.length)return'';
    const metrics=Array.isArray(board.metrics)?board.metrics:[];
    const filters=[['all','All'],['leadership','Leadership'],['cba','CBA'],['growth','League growth']];
    const metricMarkup=metrics.map(metric=>'<article class="wktw-transition-stat"><span>'+safe(metric.label||'')+'</span><strong>'+safe(metric.value||'')+'</strong><small>'+safe(metric.note||'')+'</small></article>').join('');
    const itemMarkup=items.map(item=>'<li class="wktw-transition-item" data-commissioner-item data-commissioner-track="'+safe(item.track||'')+'"><div class="wktw-transition-item-meta"><time>'+safe(item.date||'')+'</time><span class="wktw-transition-status">'+safe(item.status||'Update')+'</span></div><strong>'+safe(item.title||'')+'</strong><p>'+safe(item.detail||'')+'</p></li>').join('');
    return '<section class="wktw-commissioner-dashboard" data-commissioner-dashboard aria-label="Interactive WNBA transition tracker"><header class="wktw-transition-head"><div><span class="wktw-transition-eyebrow">WNBA TRANSITION TRACKER</span><h3>'+safe(board.title||'The transition at a glance')+'</h3><p>'+safe(board.intro||'Explore the milestones ahead.')+'</p></div><aside>UPDATED <strong>'+safe(board.asOf||'')+'</strong></aside></header><div class="wktw-transition-stats">'+metricMarkup+'</div><div class="wktw-transition-filter-wrap"><div class="wktw-transition-filters" role="group" aria-label="Filter transition milestones">'+filters.map(([key,label],index)=>'<button type="button" data-commissioner-filter="'+key+'" aria-pressed="'+(index===0?'true':'false')+'">'+label+'</button>').join('')+'</div><p class="wktw-transition-status-line" data-commissioner-status aria-live="polite"></p></div><ol class="wktw-transition-list">'+itemMarkup+'</ol><footer>Milestones and schedules can change. Check the linked sources for official updates.</footer></section>';
  }
  function wireCommissionerDashboard(story){
    const board=story?.querySelector('[data-commissioner-dashboard]');
    if(!board||board.dataset.ready==='1')return;
    board.dataset.ready='1';
    const buttons=[...board.querySelectorAll('[data-commissioner-filter]')];
    const items=[...board.querySelectorAll('[data-commissioner-item]')];
    const status=board.querySelector('[data-commissioner-status]');
    const labels={all:'all milestones',leadership:'leadership updates',cba:'CBA updates',growth:'league growth'};
    function setFilter(filter){
      let visible=0;
      items.forEach(item=>{
        const show=filter==='all'||item.dataset.commissionerTrack===filter;
        item.hidden=!show;
        if(show)visible++;
      });
      buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.commissionerFilter===filter)));
      status.textContent='Showing '+visible+' of '+items.length+' milestones · '+(labels[filter]||labels.all)+'.';
    }
    buttons.forEach(button=>button.addEventListener('click',()=>setFilter(button.dataset.commissionerFilter||'all')));
    setFilter('all');
  }

  function storyMarkup(post){
    if(post.slug==='the-playoff-watch-party-2026')return finalsWatchStoryMarkup(post);
    return `<a class="snack-story-back" href="${pagePath}">← Back to all ${mode==='feature'?'Food for Thought articles':'Snack Shak Bytes'}</a><article class="snack-post${post.stateBoard?' state-board-story':''}"><header class="snack-post-header ${mode==='feature'?'feature-header':''}"><span class="snack-series-label">${safe(label(post))}</span><div class="meta">${storyDateMeta(post)}</div><h2>${safe(post.title)}</h2><p class="dek">${safe(post.dek||'')}</p></header>${sectionsMarkup(post.topUpdates)}${post.coachGradeBoard||post.stateBoard?'':storyImageMarkup(post)}${storyLeadMarkup(post)}${window.WKTCrownRace?.markup(post.crownRace)||''}${candidateFitDashboard(post.candidateFitDashboard)}${commissionerDashboardMarkup(post.commissionerDashboard)}${videoEmbedMarkup(post.videoEmbed)}${stateBoardMarkup(post.stateBoard,post.stateBoardEntries)}${coachGradeBoardMarkup(post.coachGradeBoard)}${siblingDuosMarkup(post.siblingDuos)}${frontOfficeForecastMarkup(post.frontOfficeForecast)}${payHistoryDashboardMarkup(post.payHistoryDashboard)}${franchiseValueDashboardMarkup(post.franchiseValueDashboard)}${playoffGameOneMarkup(post.playoffGameOne)}${playoffGameOneMarkup(post.finalsGameOneSummary)}${playoffDraftBoardMarkup(post.playoffDraftBoard)}${playoffGalleryMarkup(post.finalsGraphic)}${playoffGalleryMarkup(post.gameGallery)}${playoffBoardMarkup(post)}${playoffWatchMarkup(post.playoffWatch)}${playoffAwardFalloutMarkup(post.awardFallout)}${rankingsMarkup(post.rankings)}${tableMarkup(post.storyTable)}${trioDashboardMarkup(post.trioDashboard)}${apAwardsDashboardMarkup(post.apAwardsDashboard)}${mvpLeadersDashboardMarkup(post.mvpLeadersDashboard)}${rookieSeasonDashboardMarkup(post.rookieSeasonDashboard)}${rookieHistoryDashboardMarkup(post.rookieHistoryDashboard)}${rookieSnubsMarkup(post.rookieSnubs)}${sectionsMarkup(post.sections)}${votingLinkMarkup(post.votingLink)}${debatesMarkup(post.debates)}${foodMarkup(post.foodSegment)}${sourcesMarkup(post.sources)}</article>`;
  }

  function setCollectionArchiveMode(activeSlug=''){
    const list=document.getElementById('snackCollectionGrid');
    list?.querySelectorAll('[data-story-slug]').forEach(card=>{card.hidden=Boolean(activeSlug)&&card.dataset.storySlug===activeSlug;});
    const section=document.querySelector('.snack-collection-section'),heading=section?.querySelector('.section-heading h2'),copy=section?.querySelector('.section-heading p:last-child'),kicker=section?.querySelector('.section-heading .kicker');
    if(!heading)return;
    if(activeSlug){
      if(kicker)kicker.textContent='ARCHIVE · NEWEST FIRST';
      heading.textContent=mode==='feature'?'More Food for Thought':'More Snack Shak Bytes';
      if(copy)copy.textContent='The story you opened stays on top. Newer archive entries follow first, with older reads below.';
    }else{
      if(kicker)kicker.textContent=mode==='feature'?'LONG READS':'QUICK READS';
      heading.textContent=mode==='feature'?'Deeper stories, one clean collection.':'Every Byte, one clean collection.';
      if(copy)copy.textContent=mode==='feature'?'Every long article is organized here, newest first.':'New stories appear here automatically, newest first.';
    }
  }
  function showStory(post,story,{scroll=true,updateUrl=false}={}){
    if(!post||!story)return false;
    story.hidden=false;
    story.innerHTML=storyMarkup(post);
    wirePayHistoryDashboard(story);
    wireCommissionerDashboard(story);
    window.WKTWPlayoffBracket?.init(story);
    setCollectionArchiveMode(post.slug||'');
    if(post.slug==='the-playoff-watch-party-2026')updatePlayoffBoard();
    wirePlayoffWatch(story);
    wireTrioDashboard(story);
    wireApAwardsDashboard(story);
    wireMvpLeadersDashboard(story);
    wireRookieSeasonDashboard(story);
    wireRookieHistoryDashboard(story);
    document.title=`${post.title} | ${mode==='feature'?'Food for Thought':'Snack Shak Bytes'}`;
    if(updateUrl){const destination=href(post);history.pushState({story:post.slug},'',destination);}
    if(scroll)requestAnimationFrame(()=>story.scrollIntoView({block:'start',behavior:'smooth'}));
    return true;
  }

  function wireCardNavigation(list,story,posts){
    if(!list||list.dataset.storyNavigationReady==='1')return;
    list.dataset.storyNavigationReady='1';
    list.addEventListener('click',event=>{
      const cardLink=event.target.closest('a.snack-collection-card[data-story-slug]');
      if(!cardLink||!list.contains(cardLink))return;
      const slug=cardLink.dataset.storySlug;
      const post=posts.find(item=>item.slug===slug);
      if(!post||post.dashboardUrl)return;
      event.preventDefault();
      showStory(post,story,{scroll:true,updateUrl:true});
    });
    window.addEventListener('popstate',()=>{
      const requested=new URLSearchParams(location.search).get('post')?.replaceAll('snack-shaq','snack-shak');
      const post=posts.find(item=>item.slug===requested);
      if(post)showStory(post,story,{scroll:false,updateUrl:false});
      else if(story){story.hidden=true;story.innerHTML='';setCollectionArchiveMode('');}
    });
  }

  async function load(){
    const list=document.getElementById('snackCollectionGrid'),story=document.getElementById('snackCollectionStory');
    if(!list)return;
    try{
      const results=await Promise.allSettled(sources.map(fetchPosts));
      const bySlug=new Map();
      results.forEach(result=>{if(result.status==='fulfilled')result.value.forEach(post=>{if(post?.slug)isMatch(post)&&bySlug.set(post.slug,post);});});
      const posts=[...bySlug.values()].sort((a,b)=>String(b.published||'').localeCompare(String(a.published||''))||Number(b.priority||0)-Number(a.priority||0));
      list.innerHTML=posts.map(card).join('')||'<p>No stories are published in this collection yet.</p>';
      wireCardNavigation(list,story,posts);
      const requested=new URLSearchParams(location.search).get('post')?.replaceAll('snack-shaq','snack-shak');
      const active=posts.find(post=>post.slug===requested);
      if(active&&story)showStory(active,story,{scroll:location.hash==='#story',updateUrl:false});
      else if(requested&&story){story.hidden=false;story.innerHTML='<article class="snack-post"><h2>That story is reconnecting.</h2><p>The archive loaded, but this story was not found in the current feed. Try opening the tile again from the collection.</p></article>';}
    }catch{
      list.innerHTML='<p>This collection is reconnecting to the story archive.</p>';
    }
  }
  load();
  setInterval(()=>{if(!document.hidden&&document.getElementById('snackPlayoffBoard'))updatePlayoffBoard();},60000);
})();
