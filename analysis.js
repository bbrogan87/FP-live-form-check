const L={nose:0,lear:7,rear:8,lsh:11,rsh:12,lel:13,rel:14,lwr:15,rwr:16,lhip:23,rhip:24,lkn:25,rkn:26,lan:27,ran:28};
const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2}),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),med=a=>{const s=a.filter(x=>x!=null&&isFinite(x)).sort((x,y)=>x-y);return s.length?s[s.length>>1]:null};
function smooth(a,k=2){return a.map((_,i)=>{let s=0,n=0;for(let j=i-k;j<=i+k;j++)if(a[j]!=null){s+=a[j];n++}return n?s/n:null})}
function analyse(F){
 const ok=F.filter(f=>f.p&&[L.lsh,L.rsh,L.lhip,L.rhip,L.lan,L.ran].every(i=>f.p[i].v>.4));
 if(ok.length<F.length*.5||ok.length<16)return{err:"frame"};
 const M=F.map(f=>{if(!f.p)return null;const p=f.p,ms=mid(p[L.lsh],p[L.rsh]),mh=mid(p[L.lhip],p[L.rhip]),T=dist(ms,mh);
  const r=Math.sign(p[L.rhip].x-p[L.lhip].x)||1,sw=Math.abs(p[L.lsh].x-p[L.rsh].x)/T;
  const sh=Math.atan2(p[L.rsh].y-p[L.lsh].y,(p[L.rsh].x-p[L.lsh].x)*r),ea=Math.atan2(p[L.rear].y-p[L.lear].y,(p[L.rear].x-p[L.lear].x)*r);
  return{T,r,sw,
   hipOut:(p[L.rhip].x-p[L.ran].x)*r/T,               // right hip outside the right foot, toward his right
   tilt:((ea-sh)*180/Math.PI),                       // head side-bend relative to the shoulder line
   lsh:(p[L.lsh].y-p[L.lear].y)/T,rsh:(p[L.rsh].y-p[L.rear].y)/T, // ear-to-shoulder height each side
   lwr:p[L.lwr].y/T,rwr:p[L.rwr].y/T,lup:p[L.lwr].y<p[L.lsh].y,rup:p[L.rwr].y<p[L.rsh].y,front:p[L.lan].y>p[L.ran].y?"L":"R",
   fwd:(p[L.lear].x+p[L.rear].x)/2-ms.x,vis:Math.min(p[L.lear].v,p[L.rear].v)}});
 const sw=med(M.map(m=>m&&m.sw)),side=sw<.45;
 // pressing arm = the wrist that travels most
 const rng=k=>{const a=M.map(m=>m&&m[k]).filter(x=>x!=null).sort((x,y)=>x-y);return a.length?a[Math.floor(a.length*.95)]-a[Math.floor(a.length*.05)]:0};
 const arm=rng("lwr")>rng("rwr")?"L":"R",wy=smooth(M.map(m=>m&&(arm==="L"?m.lwr:m.rwr)),2);
 const vals=wy.filter(x=>x!=null).sort((x,y)=>x-y),hi=vals[Math.floor(vals.length*.97)],lo=vals[Math.floor(vals.length*.03)],span=hi-lo;
 // reps: each time the pressing hand rises into the top third and comes back below the middle; the rep is the highest point
 const reps=[];let up=false,best=null;
 if(span>.5)for(let i=0;i<wy.length;i++){const y=wy[i];if(y==null)continue;
  if(!up){if(y<lo+span*.35){up=true;best=i}}
  else{if(y<wy[best])best=i;if(y>lo+span*.65){reps.push(best);up=false}}}
 if(up&&best!=null)reps.push(best);
 const front=med(M.map(m=>m&&(m.front==="L"?1:0)))?"L":"R";
 const win=i=>M.slice(Math.max(0,i-4),i+5).filter(Boolean);
 const base={l:med(M.slice(0,12).map(m=>m&&m.lsh)),fw:med(M.slice(0,12).map(m=>m&&m.fwd/m.T))};
 const per=reps.map((i,k)=>{const w=win(i),prev=k?reps[k-1]:Math.max(0,i-120),setup=M.slice(prev,i+1).filter(m=>m&&!(arm==="L"?m.lup:m.rup));return{
   t:F[i].t,
   hip:side?null:Math.max(...w.map(m=>m.hipOut)),
   tilt:Math.max(...w.map(m=>Math.abs(m.tilt))),
   // shoulder hike is judged while the arm is below the shoulder (curl and load), since a pressed-up arm lifts the shoulder by design
   shr:side||!setup.length?null:Math.min(...setup.map(m=>m.lsh/Math.max(m.rsh,.05))),
   fwd:side?Math.max(...w.map(m=>Math.abs(m.fwd/m.T-(base.fw||0)))):null}});
 const grade=(x,a,b,inv)=>x==null?"n":inv?(x>a?"g":x>b?"w":"r"):(x<a?"g":x<b?"w":"r");
 per.forEach(p=>{p.gh=grade(p.hip,.12,.22);p.gt=side?"n":grade(p.tilt,16,24);p.gs=grade(p.shr,.75,.6,true);p.gf=grade(p.fwd,.12,.22)});
 return{side,arm,front,reps:per,contraOk:arm!==front,M};
}
// ---------- running: Born to Walk / Anatomy Trains checks ----------
const sd=a=>{const v=a.filter(x=>x!=null&&isFinite(x));if(v.length<3)return null;const m=v.reduce((x,y)=>x+y,0)/v.length;return Math.sqrt(v.reduce((x,y)=>x+(y-m)**2,0)/v.length)};
function corr(a,b){const ix=a.map((x,i)=>i).filter(i=>a[i]!=null&&b[i]!=null);if(ix.length<10)return null;const ma=ix.reduce((s,i)=>s+a[i],0)/ix.length,mb=ix.reduce((s,i)=>s+b[i],0)/ix.length;let n=0,da=0,db=0;for(const i of ix){n+=(a[i]-ma)*(b[i]-mb);da+=(a[i]-ma)**2;db+=(b[i]-mb)**2}return n/Math.sqrt(da*db||1)}
function runAnalyse(F){const fps=15;
 const ok=F.filter(f=>f.p&&[L.lsh,L.rsh,L.lhip,L.rhip,L.lan,L.ran].every(i=>f.p[i].v>.3));
 if(ok.length<F.length*.5||ok.length<30)return{run:1,fps,err:"frame"};
 const M=F.map(f=>{if(!f.p)return null;const p=f.p,ms=mid(p[L.lsh],p[L.rsh]),mh=mid(p[L.lhip],p[L.rhip]),T=dist(ms,mh),r=Math.sign(p[L.rhip].x-p[L.lhip].x)||1,hw=Math.abs(p[L.rhip].x-p[L.lhip].x)||1,ea=mid(p[L.lear],p[L.rear]);
  return{T,r,sw:Math.abs(p[L.lsh].x-p[L.rsh].x)/T,
   stance:p[L.ran].y>p[L.lan].y?"R":"L",ady:(p[L.ran].y-p[L.lan].y)/T,
   drop:Math.atan2(p[L.lhip].y-p[L.rhip].y,hw)*180/Math.PI,     // + means the left hip sits lower than the right
   px:(mh.x)/T*r,                                                  // pelvis position toward his right
   lsh:(p[L.lsh].y-p[L.lear].y)/T,rsh:(p[L.rsh].y-p[L.rear].y)/T,
   hx:(ea.x-ms.x)/T,hy:(ea.y-ms.y)/T,
   face:Math.sign(p[L.nose].x-ea.x)||1,
   ra:p[L.ran].x,la:p[L.lan].x,rw:p[L.rwr].x,lw:p[L.lwr].x,hipx:mh.x,hv:Math.min(p[L.lear].v,p[L.rear].v),wv:Math.min(p[L.lwr].v,p[L.rwr].v)}});
 const sw=med(M.map(m=>m&&m.sw)),side=sw<.45;
 // steps: the lower ankle is the one on the belt; count switches
 const ady=smooth(M.map(m=>m&&m.ady),1);let sw0=null,steps=[];
 ady.forEach((v,i)=>{if(v==null)return;const s=v>.04?"R":v<-.04?"L":null;if(s&&s!==sw0){if(sw0)steps.push([i,s]);sw0=s}});
 const dur=F.length/fps,cad=steps.length>3?Math.round((steps.length)/((steps[steps.length-1][0]-steps[0][0])/fps)*60):null;
 const out={run:1,fps,side,M,steps:steps.length,cad,badF:[],headVis:med(M.map(m=>m&&m.hv)),wristVis:med(M.map(m=>m&&m.wv))};
 if(steps.length<6)return Object.assign(out,{err:"steps"});
 if(!side){
  const d0=med(M.map(m=>m&&m.drop)),p0=med(M.map(m=>m&&m.px));
  const seg=s=>{const r=[];for(let k=0;k<steps.length-1;k++)if(steps[k][1]===s){const w=M.slice(steps[k][0],steps[k+1][0]).filter(Boolean);if(w.length)r.push({drop:Math.max(...w.map(m=>(s==="R"?1:-1)*(m.drop-d0))),sway:Math.max(...w.map(m=>(s==="R"?1:-1)*(m.px-p0))),a:steps[k][0],b:steps[k+1][0]})}return r};
  const RS=seg("R"),LS=seg("L");out.rDrop=med(RS.map(x=>x.drop));out.lDrop=med(LS.map(x=>x.drop));out.rSway=med(RS.map(x=>x.sway));out.lSway=med(LS.map(x=>x.sway));
  RS.forEach(x=>{if(x.drop>6)for(let i=x.a;i<x.b;i++)out.badF[i]=1});
  out.shr=med(M.map(m=>m&&m.lsh/Math.max(m.rsh,.05)));out.headSway=sd(M.map(m=>m&&m.hx));
 }else{
  const face=med(M.map(m=>m&&m.face))>=0?1:-1;
  out.armCorr=corr(M.map(m=>m&&(m.ra-m.la)*face),M.map(m=>m&&(m.lw-m.rw)*face));
  // landing: how far each ankle reaches ahead of the hips at its most forward point
  const reach=[];for(const k of ["ra","la"]){const a=M.map(m=>m&&(m[k]-m.hipx)*face/m.T);for(let i=2;i<a.length-2;i++)if(a[i]!=null&&a[i]>=Math.max(a[i-1]??-9,a[i-2]??-9,a[i+1]??-9,a[i+2]??-9)&&a[i]>.1)reach.push(a[i])}
  out.reach=med(reach);out.fwd=med(M.map(m=>m&&m.hx*face));out.bob=sd(M.map(m=>m&&m.hy));
 }
 return out}
const G=(x,a,b,inv)=>x==null?"n":inv?(x>a?"g":x>b?"w":"r"):(x<a?"g":x<b?"w":"r");
function runGrades(R){const g={},hv=(R.headVis??1)>.6,wv=(R.wristVis??1)>.55;if(R.side){g.over=G(R.reach,.6,.85);g.arms=wv?G(R.armCorr,.3,0,true):"n";g.head=hv?G(R.bob,.06,.1):"n";g.fwd=hv?G(R.fwd,.25,.4):"n"}
 else{g.hip=G(Math.max(R.rDrop||0,(R.rDrop||0)-(R.lDrop||0)+3),5,8);
  // Brendan 2026-12-15: right-step sway was ~3x the left (0.19 vs 0.06 torso). Judge the right against the left, so a symmetric sway passes.
  const sw=(R.rSway??0)-Math.max(R.lSway??0,0);g.sway=G(Math.max(sw,(R.rSway??0)-.14),.07,.12);g.shr=G(R.shr,.8,.65,true);g.head=hv?G(R.headSway,.08,.12):"n"}return g}
