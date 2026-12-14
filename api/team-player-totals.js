const {fetchTotals}=require('../lib/team-player-totals');
const saved=require('../data/team-player-totals-2026.json');
const latestBySeason=new Map(),inFlightBySeason=new Map(),retryAfterBySeason=new Map();
const REFRESH_MS=30*60*1000;
async function load(season) {
  const now=Date.now();
  const latest=latestBySeason.get(season),fallback=season===2026?saved:null;
  if(latest&&!latest.stale&&now-Date.parse(latest.checkedAt)<REFRESH_MS)return latest;
  if(now<(retryAfterBySeason.get(season)||0)){
    if(latest)return {...latest,stale:true};
    if(fallback)return {...fallback,stale:true};
    throw new Error('2027 statistics are temporarily unavailable.');
  }
  if(!inFlightBySeason.has(season))inFlightBySeason.set(season,fetchTotals(fetch,6500,season).then(payload=>{
    const current={...payload,stale:false};latestBySeason.set(season,current);retryAfterBySeason.delete(season);return current;
  }).catch(error=>{
    retryAfterBySeason.set(season,Date.now()+5*60*1000);
    if(latest)return {...latest,stale:true};
    if(fallback)return {...fallback,stale:true};
    throw error;
  }).finally(()=>inFlightBySeason.delete(season)));
  return inFlightBySeason.get(season);
}
module.exports=async function handler(req,res) {
  if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Method not allowed'});}
  const season=Number(req.query?.season||2027);
  if(![2026,2027].includes(season))return res.status(400).json({error:'Choose the 2026 archive or 2027 season.'});
  const today=new Date().toLocaleDateString('en-CA',{timeZone:'America/New_York'});
  if(season===2027&&today<'2027-05-07'){
    const payload={season,source:'Official WNBA statistics',sourceUrl:'https://www.wnba.com/stats',checkedAt:new Date().toISOString(),players:[],preseason:true};
    res.setHeader('Cache-Control','public, max-age=0, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({...payload,refreshSeconds:1800,teamCount:15,scope:'Regular-season totals for each player’s individual team stint; combined rows excluded.'});
  }
  let payload;
  try{payload=await load(season);}catch(error){return res.status(502).json({error:error.message||'Player statistics are temporarily unavailable.'});}
  res.setHeader('Cache-Control',payload.stale?'public, max-age=0, s-maxage=300':'public, max-age=0, s-maxage=300, stale-while-revalidate=600');
  return res.status(200).json({...payload,refreshSeconds:1800,teamCount:15,scope:'Regular-season totals for each player’s individual team stint; combined rows excluded.'});
};

