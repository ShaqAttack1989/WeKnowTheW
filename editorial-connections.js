/* Shared story connections for Playerpedia and team hubs. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.WKTWEditorialConnections=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const feeds=[
    '/snack-shak-latest.json','/snack-shak-breaking.json','/snack-shak-specials.json',
    '/snack-shak-final.json','/snack-shak-all-time.json','/snack-shak-love-and-basketball.json',
    '/snack-shaq-posts.json','/editorial-standalone-stories.json'
  ];
  const key=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
  const words=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").toLowerCase().replace(/[^a-z0-9']+/g,' ').replace(/\s+/g,' ').trim();
  const textFields=['title','dek','storyLead','sections','rankings','debates','storyTable','foodSegment'];
  function readable(value,out=[]){
    if(typeof value==='string'){if(!/^https?:|^\//i.test(value))out.push(value);return out;}
    if(Array.isArray(value)){value.forEach(item=>readable(item,out));return out;}
    if(value&&typeof value==='object')Object.entries(value).forEach(([field,item])=>{
      if(!/url|image|photo|credit|source|href|author|caption|alt|logo/i.test(field))readable(item,out);
    });
    return out;
  }
  const aliases=[['Stephanie Talbot','Steph Talbot'],['Iyana Martín','Iyana Martin Carrión','Iyana Martin']];
  function matchesPlayer(post,name){
    if(!key(name))return false;
    const group=aliases.find(items=>items.some(alias=>key(alias)===key(name)))||[name];
    if((Array.isArray(post.players)?post.players:[]).some(player=>group.some(alias=>key(player)===key(alias))))return true;
    const needle=words(name);
    // Full names only, to avoid matching a team, surname or a stray initial.
    if(!needle.includes(' ')||needle.length<6)return false;
    const hay=' '+textFields.flatMap(field=>readable(post[field])).map(words).join(' ')+' ';
    return group.some(alias=>hay.includes(' '+words(alias)+' '));
  }
  function matchesTeam(post,name){
    return (Array.isArray(post.teams)?post.teams:[]).some(team=>key(team)===key(name));
  }
  function href(post){
    const supplied=String(post.dashboardUrl||'');
    if(/^\/[a-z0-9][a-z0-9/_.?=&%#-]*$/i.test(supplied)&&!supplied.startsWith('//'))return supplied;
    const slug=encodeURIComponent(post.slug||'');
    return (post.type==='feature'?'/food-for-thought.html':'/snack-shak-bytes.html')+'?post='+slug+'#story';
  }
  function combine(groups){
    const bySlug=new Map();
    groups.flat().forEach(post=>{
      if(!post||!post.slug||!['byte','feature'].includes(post.type))return;
      const prior=bySlug.get(post.slug);
      if(!prior){bySlug.set(post.slug,post);return;}
      const newer=String(post.updated||post.published||'')>String(prior.updated||prior.published||'')?post:prior;
      bySlug.set(post.slug,{...newer,players:[...new Set([...(prior.players||[]),...(post.players||[])])]});
    });
    return [...bySlug.values()].sort((a,b)=>String(b.published||'').localeCompare(String(a.published||''))||Number(b.priority||0)-Number(a.priority||0));
  }
  let pending;
  function load(){
    if(!pending)pending=Promise.all(feeds.map(async path=>{
      try{
        const response=await fetch(path+'?coverage=20261221',{headers:{Accept:'application/json'}});
        if(!response.ok)return [];
        const data=await response.json();
        return Array.isArray(data.posts)?data.posts:[];
      }catch{return [];}
    })).then(combine);
    return pending;
  }
  return {feeds,key,words,matchesPlayer,matchesTeam,href,combine,load};
});
