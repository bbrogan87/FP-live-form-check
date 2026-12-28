// Tanner's plan player: home grid, guided steps with rest timers, weight log. Everything is saved on this device.
const $=id=>document.getElementById(id)
const store={get(k,d){try{return JSON.parse(localStorage['tanner_'+k])??d}catch{return d}},set(k,v){try{localStorage['tanner_'+k]=JSON.stringify(v)}catch{}}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s)%60).padStart(2,'0')
// ?day=B shows one workout on its own, exactly as Tanner wrote it unless a setting is changed. The log is shared.
const only=new URLSearchParams(location.search).get('day'),LETTERS=DAYS[only]?[only]:['A','B','C'],optKey=DAYS[only]?'opt'+only:'opt',fixed=!!DAYS[only]?.fixed
let done=store.get('done',{}),log=store.get('log',{}),opt=store.get(optKey,{order:'tanner',hip:!DAYS[only],music:true,vol:90,mvol:35})
let week,day,steps=[],i=0,left=0,phase='',playing=false,prev=0,wake=null
const ALL=[1,2,3,4,5,6].flatMap(w=>LETTERS.map(d=>[w,d]))
const nextUp=()=>ALL.find(([w,d])=>!done[w+d])||[6,LETTERS.at(-1)]

// ---------- home ----------
function pick(w,d){week=w;day=d;drawHome()}
function drawHome(){
 const D=DAYS[day]
 $('hTitle').textContent=fixed?D.name:'Workout '+day+' · '+D.name
 $('hSub').textContent=fixed?'About '+minutes(day,1,'straight',false)+' min, straight sets':'Week '+week+' of 6 · '+PHASE(week)+' · about '+minutes(day,week,opt.order,opt.hip)+' min with the primer'
 $('hKit').textContent='You need: '+D.kit
 $('grid').innerHTML='<span></span>'+LETTERS.map(d=>'<b>'+(DAYS[d].day||'').slice(0,3)+' · '+d+'</b>').join('')+[1,2,3,4,5,6].map(w=>'<span>Week '+w+'</span>'+LETTERS.map(d=>
  '<button data-k="'+w+d+'" class="'+(done[w+d]?'done ':'')+(w===week&&d===day?'on':'')+'" aria-label="Week '+w+', workout '+d+(done[w+d]?', done':'')+'">'+(done[w+d]?'✓':d)+'</button>').join('')).join('')
 $('grid').style.gridTemplateColumns='auto repeat('+LETTERS.length+',1fr)'
 $('order').value=opt.order;$('hip').checked=opt.hip
 let saved=store.get('at',null);if(saved&&!LETTERS.includes(saved.day))saved=null
 $('resume').hidden=!saved
 if(saved)$('resume').textContent=fixed?'Resume':'Resume week '+saved.week+', workout '+saved.day
 $('moves').innerHTML=[{name:'Primer',list:(D.primer||PRIMER).map(([id,n])=>[id,n]).concat(opt.hip?[['catch',1]]:[]),rest:''}].concat(D.blocks.map(b=>({name:b.name,rest:b.rounds(week)+(fixed?(b.rounds(week)>1?' sets · rest '+b.rest(week)+' s':' set'):' rounds · rest '+(b.rest?'90 s':RESTTXT(week))),list:b.ids(week).map(id=>[id,b.rounds(week)])}))).map(b=>
  '<h3>'+b.name+(b.rest?' <small>'+b.rest+'</small>':'')+'</h3>'+b.list.map(([id])=>card(id)).join('')).join('')
 $('swapNote').hidden=week<5
}
function card(id){
 const m=M[id]
 return '<div class="mv"><div class="mvh"><b>'+esc(m.name)+'</b><span>'+esc(m.plan)+' · '+esc(m.tempo)+'</span></div><p>'+esc(how(m,m.only||(id==='suitcase'?'L':'R'),week))+(m.sides?' <i>Then swap sides.</i>':'')+'</p><p class="cue">'+esc(m.cue)+'</p>'+(m.yt?'<button class="link" data-yt="'+id+'">Watch a demo</button>':'')+'</div>'
}
$('grid').onclick=e=>{const k=e.target.dataset.k;if(k)pick(+k[0],k[1])}
$('order').onchange=()=>{opt.order=$('order').value;store.set(optKey,opt);drawHome()}
$('hip').onchange=()=>{opt.hip=$('hip').checked;store.set(optKey,opt);drawHome()}
document.addEventListener('click',e=>{const id=e.target.dataset?.yt;if(id)demo(id)})
$('close').onclick=()=>$('sheet').close()
$('sheet').addEventListener('close',()=>{$('panel').innerHTML=''})
function sheet(t,h){$('heading').textContent=t;$('panel').innerHTML=h;$('sheet').showModal()}
function demo(id){
 if(playing)pause()
 const m=M[id]
 sheet(m.name,'<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/'+m.yt+'?playsinline=1&rel=0" title="'+esc(m.name)+' demo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>'+(m.near?'<p>This is the closest public video, not the exact move. Follow Tanner’s version if it differs.</p>':'')+'<p>'+esc(m.cue)+'</p><p><a href="https://www.youtube.com/watch?v='+m.yt+'">Open in YouTube</a></p>')
}

// ---------- log ----------
const LOGS={A:()=>['rdl','thrust','goblet','stepup','copen','rollout'],B:()=>['pullup','tpush','crow','cpress','pallof','rotslam','situp'],C:()=>['pend','slam','bound','skater','lunge','brow','tgu','suitcase','bear','plank8']}
const HINT={copen:'seconds',plank8:'seconds',rollout:'reps at full range',pullup:'added load × reps',tpush:'reps',rotslam:'ball weight',pend:'ball weight',slam:'ball weight',bound:'distance',skater:'distance',suitcase:'load × distance',bear:'distance'}
const hint=id=>HINT[id]||'load × reps'
function saveLog(id,w,v){(log[id]??={})[w]=v.trim();if(!v.trim())delete log[id][w];store.set('log',log)}
function lastLog(id,w){for(let k=w-1;k>0;k--)if(log[id]?.[k])return 'Week '+k+': '+log[id][k];return ''}
function openLog(d){
 sheet('Weight log','<div class="tabs">'+['A','B','C'].map(x=>'<button data-tab="'+x+'"'+(x===d?' class="lime"':'')+'>'+x+'</button>').join('')+'</div><p>Best clean set of the week.</p>'+LOGS[d]().map(id=>
  '<fieldset><legend>'+esc(M[id].name)+' <small>'+hint(id)+'</small></legend><div class="wk">'+[1,2,3,4,5,6].filter(w=>id==='bound'?w<4:id==='skater'?w>3:true).map(w=>'<label>Wk '+w+'<input data-log="'+id+'" data-w="'+w+'" value="'+esc(log[id]?.[w]||'')+'"></label>').join('')+'</div></fieldset>').join('')+'<button id="copy">Copy log for Tanner</button> <span id="copied" role="status"></span>')
 $('copy').onclick=async()=>{
  const t=['A','B','C'].map(x=>'Workout '+x+'\n'+LOGS[x]().map(id=>M[id].name+': '+([1,2,3,4,5,6].filter(w=>log[id]?.[w]).map(w=>'wk '+w+' '+log[id][w]).join(', ')||'-')).join('\n')).join('\n\n')
  try{await navigator.clipboard.writeText(t);$('copied').textContent='Copied'}catch{$('copied').textContent='Could not copy'}
 }
}
$('panel').addEventListener('input',e=>{const d=e.target.dataset;if(d.log)saveLog(d.log,+d.w,e.target.value)})
$('panel').addEventListener('click',e=>{const t=e.target.dataset.tab;if(t)openLog(t)})
$('logBtn').onclick=()=>openLog(day);$('logBtn2').onclick=()=>{pause();openLog(day)}

// ---------- sound ----------
let ctx,vG,mG,src,talk=null,token=0,vidx={},parts={},beat=0
const ready=fetch('vidx.json?v=3').then(r=>r.json()).then(j=>vidx=j).catch(()=>{})
function gains(){if(!ctx)return;vG.gain.setTargetAtTime(opt.vol/100*1.4,ctx.currentTime,.02);mG.gain.setTargetAtTime(opt.music&&playing?opt.mvol/100*(talk?.2:.6):0,ctx.currentTime,.15)}
function unlock(){
 if(navigator.audioSession)try{navigator.audioSession.type=opt.music?'playback':'auto'}catch{}
 if(!ctx){ctx=new AudioContext();vG=ctx.createGain();mG=ctx.createGain();mG.gain.value=0;vG.connect(ctx.destination);mG.connect(ctx.destination)}
 ctx.resume();gains();music()
}
async function music(){
 if(src||!opt.music||!ctx)return
 src=true
 try{const b=await ctx.decodeAudioData(await(await fetch('../workout/beat'+(1+beat%4)+'.mp3')).arrayBuffer())
  src=ctx.createBufferSource();src.buffer=b;src.connect(mG);src.onended=()=>{src=null;beat++;if(playing)music()};src.start()}catch{src=null}
}
const part=n=>parts[n]??=fetch('voice/v'+n+'.mp3?v=3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).catch(()=>{delete parts[n]})
const hush=()=>{token++;try{talk?.stop()}catch{}talk=null}
// Speaks the lines in order; a newer call cuts this one off so cues never lag behind the step.
async function say(...lines){
 hush();const my=token;await ready
 for(const t of lines){
  const hit=vidx[t];if(!hit||!ctx)continue
  const b=await part(hit[0]);if(my!==token)return
  if(!b)continue
  const s=ctx.createBufferSource();s.buffer=b;s.connect(vG);talk=s;gains();s.start(0,hit[1],hit[2])
  await new Promise(r=>setTimeout(r,hit[2]*1000+200));if(my!==token)return
 }
 talk=null;gains()
}
function chime(f){if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.15,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g);g.connect(vG);o.start(t);o.stop(t+.45)}

// ---------- player ----------
const sideName=s=>M[s.id].hand?(s.side==='L'?'Left hand':'Right hand'):s.side==='L'?'Left side':s.side==='R'?'Right side':''
const nextWork=k=>steps.slice(k+1).find(s=>s.type==='work')
function enter(k){
 i=k;const s=steps[i];if(!s)return finish()
 store.set('at',{week,day,i,order:opt.order,hip:opt.hip})
 $('log1').hidden=true;$('plus').hidden=s.type!=='rest'
 if(s.type==='rest'){
  phase='rest';left=s.secs;chime(420)
  // log the moves that just finished their last round
  const p=steps[i-1],n=nextWork(i),show=n&&M[n.id]
  $('kick').textContent=s.block;$('mvName').textContent='Rest';$('sideTag').textContent=''
  $('dose').textContent=show?'Next: '+show.name+(n.side?' · '+sideName(n).toLowerCase():''):''
  $('howTxt').textContent=show?how(show,n.side||'R',week):'';$('cueTxt').textContent=''
  $('main').textContent='Skip rest';$('demoBtn').hidden=!show?.yt;$('demoBtn').dataset.yt=show?.id||''
  const pm=p&&M[p.id]
  if(pm?.log){
   const ids=[];for(let q=i-1;q>=0&&steps[q].type==='work'&&steps[q].block===s.block;q--)if(!ids.includes(steps[q].id))ids.unshift(steps[q].id)
   $('log1').hidden=false
   $('log1').innerHTML=ids.filter(id=>M[id].log).map(id=>'<label>'+esc(M[id].name)+' <small>'+esc(lastLog(id,week)||hint(id))+'</small><input data-log="'+id+'" data-w="'+week+'" placeholder="'+hint(id)+'" value="'+esc(log[id]?.[week]||'')+'"></label>').join('')
  }
  say(SAY.rest,...(show?[show.name+'.']:[]))
 }else{
  const m=M[s.id],first=s.round===1&&s.rep<2
  phase=m.unit==='hold'?'ready':'reps';left=phase==='ready'?(s.rep>1?0:first?12:7):0
  $('kick').textContent=s.block+(s.rounds>1?' · round '+s.round+' of '+s.rounds:'')+(s.rep?' · hold '+s.rep+' of '+m.reps:'')
  $('mvName').textContent=m.name;$('sideTag').textContent=sideName(s)
  $('dose').textContent=(s.rep?'10 seconds':m.dose(week))+' · tempo '+m.tempo.toLowerCase()
  $('howTxt').textContent=how(m,s.side||'R',week);$('cueTxt').textContent=m.cue
  $('main').textContent=m.unit==='hold'?'Skip hold':'Done';$('demoBtn').hidden=!m.yt;$('demoBtn').dataset.yt=s.id
  const sd=s.side?[M[s.id].hand?SAY[s.side+'H']:SAY[s.side]]:[]
  const p=steps[i-1],swap=p?.type==='work'&&p.id===s.id
  if(s.rep>1)phase='hold',left=m.secs(week),chime(740)
  else if(swap&&s.side)say(...sd,how(m,s.side,week))
  else if(first)say(...(i===0?[fixed?SAY.open:SAY.start]:[]),m.name+'.',...sd,m.dose(week)+'.',how(m,s.side||'R',week),m.cue)
  else say(...(s.round===s.rounds&&s.rounds>1?[SAY.last]:[]),m.name+'.',...sd,m.cue)
 }
 $('bar').max=steps.length;$('bar').value=i
 paint()
}
function paint(){
 const el=$('clock')
 el.textContent=phase==='ready'?'Set up '+Math.ceil(left):phase==='reps'?fmt(left):fmt(Math.ceil(left))
 el.className=phase
 $('pause').textContent=playing?'Pause':'Resume'
}
function tick(){
 if(!playing)return
 const t=performance.now(),d=Math.min(1.5,(t-prev)/1000),was=left;prev=t
 if(phase==='reps'){left+=d;return paint()}
 left-=d
 if(phase==='rest'&&was>10&&left<=10)say(SAY.ten)
 if(left<=0){
  const s=steps[i],m=M[s.id]
  if(phase==='ready'){phase='hold';left=m.secs(week);chime(740)}
  else if(phase==='hold'&&s.gap){phase='gap';left=s.gap;chime(420)}
  else{chime(phase==='rest'?740:420);return enter(i+1)}
 }
 paint()
}
setInterval(tick,200)
function play(){playing=true;prev=performance.now();unlock();paint();navigator.wakeLock?.request('screen').then(w=>{if(playing)wake=w;else w.release()}).catch(()=>{})}
function pause(){playing=false;hush();gains();paint();wake?.release().catch(()=>{});wake=null}
function begin(at){
 if(at){week=at.week;day=at.day;opt.order=at.order;opt.hip=at.hip}
 steps=makeSteps(day,week,opt.order,opt.hip)
 $('home').hidden=true;$('player').hidden=false;scrollTo(0,0)
 $('pTitle').textContent=fixed?'':'Week '+week+' · '+day
 play();enter(Math.min(at?at.i:0,steps.length-1))
}
function leave(){pause();$('player').hidden=true;$('home').hidden=false;drawHome();scrollTo(0,0)}
function finish(){
 done[week+day]=new Date().toISOString().slice(0,10);store.set('done',done);store.set('at',null)
 const d=day;playing=true;say(fixed?SAY.end:SAY.done);playing=false
 wake?.release().catch(()=>{});wake=null;gains()
 ;[week,day]=nextUp();$('player').hidden=true;$('home').hidden=false;drawHome();scrollTo(0,0);if(!fixed)openLog(d)
}
$('start').onclick=()=>begin();$('resume').onclick=()=>begin(store.get('at',null))
$('main').onclick=()=>{if(!playing)play();enter(i+1)}
$('skipMove').onclick=()=>{
 const id=(steps[i].type==='work'?steps[i]:nextWork(i))?.id;let k=i
 while(steps[k]&&(steps[k].type==='rest'||steps[k].id===id))k++
 if(!playing)play();enter(k)
}
$('back').onclick=()=>enter(Math.max(0,i-1))
$('pause').onclick=()=>{if(playing)pause();else play()}
$('plus').onclick=()=>{left+=15;paint()}
$('exit').onclick=leave
$('log1').addEventListener('input',e=>{const d=e.target.dataset;if(d.log)saveLog(d.log,+d.w,e.target.value)})
$('vol').value=opt.vol;$('mvol').value=opt.mvol
$('vol').oninput=()=>{opt.vol=+$('vol').value;store.set(optKey,opt);gains()}
$('mvol').oninput=()=>{opt.mvol=+$('mvol').value;store.set(optKey,opt);gains()}
const mb=()=>$('musicBtn').textContent=opt.music?'Music on':'Music off'
$('musicBtn').onclick=()=>{opt.music=!opt.music;store.set(optKey,opt);mb();if(!opt.music&&src?.stop){try{src.stop()}catch{}}unlock()}
mb()
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()})
if(fixed){
 $('plan').textContent='Today’s workout'
 for(const id of ['logBtn','logBtn2','weeks','grid','days','setOrder','setHip','rules'])$(id).hidden=true
 $('skipMove').hidden=false
}else if(LETTERS.length<2){$('plan').textContent='Tanner’s day '+({A:'one',B:'two',C:'three'})[only];$('days').innerHTML='<a href="./">See the full six-week plan</a>'}
[week,day]=nextUp();drawHome()
