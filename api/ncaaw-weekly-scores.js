const ROOT='https://site.api.espn.com/apis/site/v2/sports/basketball/womens-college-basketball';
const withTimeout=url=>fetch(url,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(12000)}).then(async response=>{if(!response.ok)throw new Error('Upstream '+response.status);return response.json()});
function parseDay(value){
 if(!/^\d{8}$/.test(String(value||'')))return null;
 const year=Number(value.slice(0,4)),month=Number(value.slice(4,6)),day=Number(value.slice(6,8));
 const date=new Date(Date.UTC(year,month-1,day));
 return date.toISOString().slice(0,10).replace(/-/g,'')===value?date:null;
}
function dayStamp(date){return date.toISOString().slice(0,10).replace(/-/g,'')}
module.exports=async function handler(req,res){
 if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Method not allowed'})}
 const start=parseDay(req.query.start),end=parseDay(req.query.end);
 if(!start||!end)return res.status(400).json({error:'Supply start and end as YYYYMMDD dates.'});
 const span=Math.round((end-start)/86400000);
 if(span<0||span>6)return res.status(400).json({error:'The requested date window must be 1–7 days.'});
 const dates=Array.from({length:span+1},(_,i)=>{const date=new Date(start);date.setUTCDate(date.getUTCDate()+i);return dayStamp(date)});
 const results=await Promise.all(dates.map(async date=>{
  try{return{date,feed:await withTimeout(ROOT+'/scoreboard?dates='+date+'&limit=500')}}
  catch(error){return{date,feed:{events:[],_feedError:String(error.message||error)}}}
 }));
 const seen=new Map();
 for(const result of results)for(const event of result.feed.events||[])if(event?.id)seen.set(String(event.id),event);
 const failures=results.filter(result=>result.feed._feedError).map(result=>result.date);
 res.setHeader('Cache-Control','s-maxage=300, stale-while-revalidate=600');
 return res.status(200).json({
  start:dayStamp(start),end:dayStamp(end),updatedAt:new Date().toISOString(),
  source:'ESPN women’s college basketball Division I scoreboard',
  events:[...seen.values()].sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))),
  partial:failures.length>0,failedDates:failures
 });
};