(function engine(global){
"use strict";
const coachGradeLetter=score=>score>=95?'A+':score>=90?'A':score>=87?'A-':score>=84?'B+':score>=80?'B':score>=77?'B-':score>=74?'C+':score>=70?'C':score>=67?'C-':score>=64?'D+':score>=60?'D':'F';
const games=r=>(r?.wins||0)+(r?.losses||0);
const rate=r=>games(r)?r.wins/games(r):null;
const pct=v=>Number.isFinite(v)?(v*100).toFixed(1)+'%':'not available';
const rankPercentile=(value,values,higher=true)=>{
 if(!Number.isFinite(value))return null;
 const clean=values.filter(Number.isFinite).map(v=>higher?v:-v),candidate=higher?value:-value;
 if(!clean.length)return null;if(clean.length===1)return .5;
 return Math.max(0,Math.min(1,(clean.filter(x=>x<candidate).length+(clean.filter(x=>x===candidate).length-1)/2)/(clean.length-1)));
};
const peerGrade=(v,vs)=>{const p=rankPercentile(v,vs);return p===null?null:Math.round(55+44*p)};
const cohort=(age)=> (global.WKTW_EXPANSION_HISTORY||[]).filter(r=>age===1||r.w2!=null).map(r=>age===1?r.wins/(r.wins+r.losses):r.w2/(r.w2+r.l2));
const expansionInfo=s=>{const v=rate(s),vs=cohort(s.age);if(!Number.isFinite(v)||!vs.length)return null;return {percentile:rankPercentile(v,vs),rank:1+vs.filter(x=>x>v).length,count:vs.length,age:s.age,year:s.year,winRate:v,games:games(s)}};
const makeGrade=(components,provisional=false)=>{
 const points=components.map(c=>({...c,percentile:c.enabled===false?null:Number.isFinite(c.direct)?c.direct:rankPercentile(c.value,c.values||[],c.higher!==false)}));
 const eligible=points.filter(c=>Number.isFinite(c.percentile)),weight=eligible.reduce((s,c)=>s+c.weight,0);
 const total=weight?Math.round(55+44*eligible.reduce((s,c)=>s+c.percentile*c.weight,0)/weight):null;
 return {total,letter:total===null?'NR':coachGradeLetter(total),provisional:total!==null&&provisional,points};
};
// Regular-season schedule length by league era. Aggregate records use the mean schedule
// across the verified coaching years as an estimate, not a reconstructed season log.
const seasonLength=y=>y===1997?28:y===1998?30:y<=2002?32:y<=2019?34:y===2020?22:y===2021?32:y===2022?36:y<=2024?40:44;
const seasonEquivalent=c=>{
 const ys=(c.coachingYears||[]).filter(y=>Number.isInteger(y)&&y>=1997&&y<=2026);
 if(!ys.length)return null;
 const avg=ys.reduce((s,y)=>s+seasonLength(y),0)/ys.length;
 return games(c.careerRegular)/avg;
};
const clamp01=v=>Math.min(1,Math.max(0,v));
const profile=c=>{const finals=(c.finalsYears||[]),titles=(c.titles||[]);return {rr:rate(c.careerRegular),rg:games(c.careerRegular),seasons:seasonEquivalent(c),pr:rate(c.careerPlayoffs),pg:games(c.careerPlayoffs),conversion:finals.length?titles.length/finals.length:null,pace:finals.length&&Number.isFinite(c.seasonsToFirstFinal)?c.seasonsToFirstFinal:null}};
const stages={missed:0,quarterfinal:1,semifinal:2,finalist:3,champion:4};
const current=c=>({rr:rate(c.season2026),stage:stages[c.playoffStage2026]??null,improvement:c.team2025&&c.team2026&&Number.isFinite(rate(c.team2025))&&Number.isFinite(rate(c.team2026))?rate(c.team2026)-rate(c.team2025):null,impact:c.impactNote&&c.impactSource&&Number.isFinite(c.impactPoints)?c.impactPoints:null});
const calculateCoachScores=(item,pool=global.COURTSIDE_COACH_STATS||[])=>{
 const p=profile(item),peers=pool.map(profile),raw=rankPercentile(p.rr,peers.filter(x=>x.seasons!==null&&x.seasons>=1-1e-9).map(x=>x.rr));
 const history=(item.expansionSeasons||[]).map(expansionInfo).filter(Boolean);
 const expansionGames=history.reduce((s,h)=>s+h.games,0);
 // Blend the regular-season career percentile with franchise-age percentiles for verified expansion games only.
 const share=p.rg?Math.min(1,expansionGames/p.rg):0;
 const exp=expansionGames?history.reduce((s,h)=>s+h.percentile*h.games,0)/expansionGames:null;
 const adjusted=raw===null?null:exp===null?raw:raw*(1-share/2)+exp*share/2;
 // Career 3.0: fixed achievement weights, era-adjusted sample and sustained success.
 const titleCount=(item.titles||[]).length,finalCount=(item.finalsYears||[]).length;
 const awardCount=Array.isArray(item.coyYears)?item.coyYears.length:null;
 const playoffPeer=rankPercentile(p.pr,peers.filter(x=>x.pg>=8).map(x=>x.pr));
 const playoffEvidence=p.pg===0?0:Math.min(1,p.pg/8);
 const playoffScore=p.pg===0?0:playoffPeer===null?p.pr*playoffEvidence:playoffPeer*playoffEvidence;
 const achievement=(count,steps)=>steps[Math.min(count,steps.length-1)];
 // Net wins above a .400 baseline, expressed in schedule-equivalent units.
 // A losing record at or below .400 earns no durability credit; cap at two equivalent net wins.
 const durability=p.seasons===null||p.rr===null?null:clamp01((p.rr-.4)*p.seasons/2);
 const components=[
 {label:'Career regular-season performance · expansion-adjusted where applicable',direct:adjusted,valueText:pct(p.rr)+' · '+p.rg+' games'+(history.length?' · expansion-adjusted ('+history.map(h=>'Y'+h.age+' '+h.rank+'/'+h.count).join(', ')+')':''),weight:.30},
 {label:'Playoff performance · sample-adjusted',direct:playoffScore,valueText:p.pg?pct(p.pr)+' · '+p.pg+' playoff games · '+Math.round(playoffEvidence*100)+'% sample weight':'No playoff appearances',weight:.25},
 {label:'WNBA championships as head coach',direct:achievement(titleCount,[0,.55,.8,.95,1]),valueText:titleCount+' title'+(titleCount===1?'':'s'),weight:.20},
 {label:'WNBA Finals appearances as head coach',direct:achievement(finalCount,[0,.5,.75,.9,1]),valueText:finalCount+' Finals appearance'+(finalCount===1?'':'s'),weight:.10},
 {label:'Sustained career success · era-adjusted',direct:durability,valueText:p.seasons===null?'Season history unavailable':p.seasons.toFixed(2)+' estimated full-season equivalents · '+pct(p.rr)+' career win rate',weight:.10},
 {label:'Official WNBA Coach of the Year awards',direct:awardCount===null?null:achievement(awardCount,[0,.55,.8,.95,1]),valueText:awardCount===null?'Award history unavailable':awardCount+' award'+(awardCount===1?'':'s'),weight:.05}
 ];
 const eligible=p.seasons!==null&&p.seasons>=1-1e-9&&adjusted!==null&&awardCount!==null&&components.every(x=>Number.isFinite(x.direct));
 const legacy=eligible?makeGrade(components,p.seasons<2-1e-9||p.pg<8):{total:null,letter:'NR',provisional:false,points:components.map(x=>({...x,percentile:null,missingReason:'Requires one estimated full-season equivalent and complete career data'}))};
 legacy.seasonEquivalents=p.seasons;
 legacy.sampleGames=p.rg;legacy.playoffSampleGames=p.pg;
 const f=current(item),fps=pool.map(current),h=history.find(x=>x.year===2026),league=rankPercentile(f.rr,fps.map(x=>x.rr));
 const ballot=global.WKTW_COTY_BALLOTS?.[2026],votes=ballot?(ballot.votes[item.name]||0):null;
 const form=makeGrade([
 {label:'2026 regular-season win rate',value:f.rr,values:fps.map(x=>x.rr),valueText:pct(f.rr),weight:.30},
 {label:'2026 postseason achievement',value:f.stage,values:fps.map(x=>x.stage),valueText:['Missed playoffs','First round','Semifinals','Finals','Champion'][f.stage]||'Not available',weight:.25},
 {label:'Franchise context · '+(h?'expansion year '+h.age:'established franchise'),direct:h?h.percentile:league,valueText:h?'Historical rank '+h.rank+' of '+h.count:pct(f.rr)+' · league comparison',weight:.20,missingReason:'No comparable record'},
 {label:'2025–26 team development',value:f.improvement,values:fps.map(x=>x.improvement),valueText:Number.isFinite(f.improvement)?(f.improvement>=0?'+':'')+(f.improvement*100).toFixed(1)+' percentage points':'No prior franchise season',weight:.15,missingReason:'No comparable prior franchise record'},
 {label:'2026 Coach of the Year votes',direct:ballot?votes/ballot.total:null,valueText:ballot?votes+' of '+ballot.total+' votes ('+pct(votes/ballot.total)+')':'Ballot unavailable',scoreKind:'vote share',weight:.05,missingReason:'Official ballot unavailable'},
 {label:'Documented program impact',value:f.impact,values:fps.map(x=>x.impact),valueText:Number.isFinite(f.impact)?'Evidence score '+f.impact+'/2.5':'No source-coded evidence',weight:.05,missingReason:'No source-coded evidence'}
 ]);
 return {legacy,form,expansion:history};
};
const historicalCoachPool=(history=global.WNBA_COACH_HISTORY||[],current=global.COURTSIDE_COACH_STATS||[])=>{
 const normalize=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
 return history.filter(x=>x.careerRegular).map(coach=>{
  const active=current.find(x=>normalize(x.name)===normalize(coach.name));
  const expansionSeasons=[];
  for(const row of global.WKTW_EXPANSION_HISTORY||[]){
   if(normalize(row.coach)===normalize(coach.name))expansionSeasons.push({year:row.year,age:1,wins:row.wins,losses:row.losses});
   if(row.w2!=null&&normalize(row.secondCoach)===normalize(coach.name))expansionSeasons.push({year:row.year+1,age:2,wins:row.w2,losses:row.l2});
  }
  return {...coach,...(active?{careerRegular:active.careerRegular,careerPlayoffs:active.careerPlayoffs,titles:active.titles,finalsYears:active.finalsYears,coyYears:active.coyYears,coachingYears:active.coachingYears}:{}),expansionSeasons};
 });
};
global.WKNBCoachGrades={coachGradeLetter,peerGrade,calculateCoachScores,expansionInfo,seasonEquivalent,historicalCoachPool};
})(window);
