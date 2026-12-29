// Rowan 2.0 player. Plan comes from plan.js, cues are pre-recorded in voice/.
const $=id=>document.getElementById(id)
const film=$('film'),gain=$('gain'),mgain=$('mgain')
const prefs=['minutes','gear','focus','energy']
let plan=[],index=0,elapsed=0,playing=false,prev=0,wake=null,variation=0,finished=false,lastEvent='',vidx={}
const store={get:k=>{try{return localStorage['rowan2'+k]}catch{}},set:(k,v)=>{try{localStorage['rowan2'+k]=v}catch{}}}
for(const k of prefs){const v=store.get(k);if(v&&[...$(k).options].some(o=>o.value===v))$(k).value=v}
variation=(+store.get('next')||0)
gain.value=store.get('gain')??90;mgain.value=store.get('mgain')??35
const easy=()=>$('energy').value==='easy'
const WORK=b=>b&&b.work||(fixed?40:easy()?30:40)
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s)%60).padStart(2,'0')
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const kindText=b=>b.kind==='timed'?(b.secs>=120?b.secs/60+' min':b.secs+' s')+' · one timer':b.work?'3 straight sets · '+b.work+' s on, '+(60-b.work)+' s rest':b.kind==='hold'?'Release · 90 s each side':b.kind==='gio'?'Giovanni’s time · '+b.minutes+' min'+(b.sides?', '+((b.demo||'R')==='R'?'right':'left')+' side first, sides swap each minute':''):b.kind==='walk'?'Easy finish':'3 straight sets'+(b.sides?' · '+((b.demo||'R')==='R'?'right':'left')+' side first, switch halfway':'')
const details=()=>plan.map((b,i)=>'<div class="item"><strong>'+b.minutes+' min</strong><b>'+(i+1)+' · '+esc(b.name)+'</b><div class="kind">'+kindText(b)+(b.note?' · '+esc(b.note):'')+'</div><p>'+esc(b.lines.map(l=>sideText(l,b.demo||'R')).join(' '))+'</p><small>'+(b.clip?'Demo: Giovanni’s clip':b.photo?'Demo: Rowan photo guide':'Spoken cues')+' · '+esc(b.src)+'</small></div>').join('')

const sessionKey=new URLSearchParams(location.search).get('s'),fixed=sessionKey&&sessionPlan(sessionKey)
function build(){
 if(fixed){
  plan=fixed;const S=SESSIONS[sessionKey],total=Math.round(plan.reduce((a,b)=>a+b.minutes,0))
  document.querySelector('.choices').hidden=true;$('shuffle').textContent='Build my own instead';$('shuffle').onclick=()=>location.assign('./')
  document.querySelector('.hero h1').textContent=S.title;$('why').textContent=S.why
  $('summary').textContent=plan.length+' moves · about '+total+' min'
  $('rules').textContent='Straight sets · releases one timer each · Giovanni\u2019s times kept'
  $('blocks').innerHTML=details();$('begin').textContent='Start this workout';return
 }
 plan=makePlan(+$('minutes').value,$('gear').value,$('focus').value,easy(),variation)
 $('summary').textContent=plan.length+' moves · '+$('minutes').value+' min'
 $('why').textContent={run:'Right hip catch first, then link your arms to your stride without the head pulling along.',hip:'Find the right hip catch, then carry it into every step and squat.',neck:'Right hip catch first, then let the ribs turn while the head stays quiet.'}[$('focus').value]
 $('rules').textContent=(easy()?'30 s on, 30 s off':'40 s on, 20 s off')+' · each move 3 times in a row · releases 90 s per side · Giovanni’s times kept'
 $('blocks').innerHTML=details()
 $('begin').textContent='Start '+$('minutes').value+' min workout'
}
for(const k of prefs)$(k).onchange=build
$('shuffle').onclick=()=>{variation++;build()}
function sheet(label,html){if(playing)pause();$('heading').textContent=label;$('panel').innerHTML=html;$('sheet').showModal()}
$('close').onclick=()=>$('sheet').close()
$('research').onclick=()=>sheet('How Rowan 2.0 works',$('reading').innerHTML)
$('plan').onclick=()=>sheet('Workout plan',details())

// ---------- audio: Rowan's voice over a quiet beat ----------
let duckG=1,gGain,ctx,vGain,mGain,mSrc,parts={},queue=Promise.resolve(),musicOn=store.get('music')!=='0',duck=1
fetch('vidx.json').then(r=>r.json()).then(j=>vidx=j).catch(()=>{})
function setGains(){
 $('note').textContent=''
 store.set('gain',gain.value);store.set('mgain',mgain.value)
 if(!ctx)return
 vGain.gain.setTargetAtTime(gain.value/100,ctx.currentTime,.02);gGain.gain.setTargetAtTime(gain.value/100,ctx.currentTime,.02)
 mGain.gain.setTargetAtTime(musicOn?mgain.value/100*duck*duckG*.6:0,ctx.currentTime,.15)
}
gain.oninput=mgain.oninput=setGains
$('musicBtn').textContent=musicOn?'Music on':'Music off'
$('musicBtn').onclick=()=>{musicOn=!musicOn;store.set('music',musicOn?1:0);$('musicBtn').textContent=musicOn?'Music on':'Music off';if(musicOn)music();setGains()}
function unlock(){
 if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch{}
 if(!ctx){ctx=new AudioContext();vGain=ctx.createGain();gGain=ctx.createGain();mGain=ctx.createGain();vGain.connect(ctx.destination);gGain.connect(ctx.destination);mGain.connect(ctx.destination);mGain.gain.value=0}
 ctx.resume();setGains();if(musicOn)music()
}
let beat=0
async function music(){
 if(mSrc||!ctx)return
 try{
  const buf=await ctx.decodeAudioData(await (await fetch('../workout/beat'+(1+beat%4)+'.mp3')).arrayBuffer())
  if(mSrc)return
  mSrc=ctx.createBufferSource();mSrc.buffer=buf;mSrc.connect(mGain);mSrc.onended=()=>{mSrc=null;beat++;if(musicOn&&playing)music()};mSrc.start()
 }catch{}
}
function stopMusic(){try{mSrc&&mSrc.stop()}catch{}mSrc=null}
function part(n){return parts[n]||(parts[n]=fetch('voice/v'+n+'.mp3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)))}
function say(text){
 const hit=vidx[text];if(!hit||!ctx)return
 queue=queue.then(async()=>{
  if(!playing&&!/workout|Camera|Got you|drifting|Level|Step back/.test(text))return
  const buf=await part(hit[0]);const s=ctx.createBufferSource();s.buffer=buf;s.connect(vGain)
  duck=.35;setGains();s.start(0,hit[1],hit[2])
  await new Promise(r=>setTimeout(r,hit[2]*1000+150));duck=1;setGains()
 }).catch(()=>{})
}
function chime(hz){
 if(!ctx||ctx.state!=='running')return
 const t=ctx.currentTime,o=ctx.createOscillator(),v=ctx.createGain()
 o.frequency.value=hz;v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.12,t+.02);v.gain.exponentialRampToValueAtTime(.001,t+.35)
 o.connect(v);v.connect(vGain);o.start(t);o.stop(t+.4)
}

// ---------- Giovanni's own voice on his clips ----------
// Audio is decoded from his clip and played in sync with the (muted) video, so it works on iPhone too.
// It plays whenever the video shows the side he demonstrates: each set on his side, and the first minute of a timed block.
let gSrc=null,gKey='',gBufs={}
const gioBuf=n=>gBufs[n]||(gBufs[n]=fetch(n+'.mp4').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).catch(()=>{delete gBufs[n]}))
function gioStop(){try{gSrc&&gSrc.stop()}catch{}gSrc=null;duckG=1;setGains()}
function giovanni(b,m){
 if(!b.clip)return gioStop()
 const mine=!b.sides||m.side===b.demo
 film.style.transform=mine?'':'scaleX(-1)'
 const voice=m.work&&mine&&(b.kind==='sets'||(b.kind==='gio'&&m.minute===0))
 const key=index+'|'+m.ev.replace(/L\d+$/,'')
 if(key===gKey)return
 gKey=key;gioStop()
 if(!m.work)return
 film.currentTime=0;film.play().catch(()=>{})
 if(!voice||!ctx)return
 const n=b.clip
 gioBuf(n).then(buf=>{
  if(!buf||!playing||gKey!==key)return
  const src=ctx.createBufferSource();gSrc=src;src.buffer=buf;src.connect(gGain);src.onended=()=>{if(gSrc===src){gSrc=null;duckG=1;setGains()}}
  duckG=.3;setGains();src.start(0,Math.min(film.currentTime,buf.duration-.1))
 })
}

// ---------- demo ----------
function showMedia(){
 const b=plan[index]
 $('title').textContent=b.name;$('setup').textContent=sideText(b.lines[0],b.demo||'R');$('kicker').textContent=b.src
 film.hidden=!b.clip;$('photo').hidden=!!b.clip||!b.photo;$('prompt').hidden=!!b.clip||!!b.photo
 $('tag').textContent=b.clip?'Giovanni · his voice on his side':b.photo?'Rowan · photo guide':''
 if(b.clip){if(!film.src.endsWith(b.clip+'.mp4')){film.poster=b.clip+'.jpg';film.src=b.clip+'.mp4'}if(playing)film.play().catch(()=>{})}
 else{film.pause();if(b.photo)$('photo').style.backgroundImage='url('+b.photo[0]+'.jpg)'}
}
// photo sheets: squat 2x1, hinge 2x2 (hinge top, split bottom), stride 3x2 (shift top, walk/knee bottom)
const GRID={squat:[2,1],hinge:[2,2],stride:[3,2]}
// photo = [sheet, rest frame, work frames, side the picture shows]; the picture is mirrored for the other side
function pose(b,t,work,side){
 if(!b.photo||$('photo').hidden)return
 const [sheetName,start,frames=[start],shows]=b.photo,[cols,rows]=GRID[sheetName]
 const d=$('demo'),w=Math.min(d.clientWidth,d.clientHeight*16/9*rows/cols),h=w*cols/rows*9/16
 const f=work?frames[Math.floor(t/1.5)%frames.length]:start
 Object.assign($('photo').style,{width:w+'px',height:h+'px',backgroundSize:w*cols+'px '+h*rows+'px',backgroundPosition:-(f%cols)*w+'px '+(-Math.floor(f/cols)*h)+'px',
  transform:'translate(-50%,-50%)'+(b.sides&&shows&&side!==shows?' scaleX(-1)':'')})
}

// ---------- timeline ----------
// returns what is happening at second t of block b
function moment(b,t){
 const W=WORK(b)
 if(b.kind==='hold'){const side=t<90?'R':'L',s=t%90;return{label:(side==='R'?'Right':'Left')+' side',side,work:true,left:90-s,max:90,line:Math.min(2,Math.floor(s/30)),ev:'h'+side}}
 const F=b.demo||'R',O=F==='R'?'L':'R'
 if(b.kind==='gio'){const m=Math.floor(t/60),side=b.sides&&m%2?O:F,s=t%60;return{label:'Minute '+(m+1)+' / '+b.minutes+(b.sides?' · '+(side==='R'?'right':'left'):''),side,minute:m,work:true,left:b.minutes*60-t,max:60,prog:s,line:Math.floor(t/20)%b.lines.length,ev:'g'+m}}
 if(b.kind==='timed'){const step=Math.max(20,b.secs/b.lines.length);return{label:b.secs>=120?'Minute '+Math.min(Math.floor(t/60)+1,b.secs/60)+' / '+b.secs/60:'Timer',side:'R',work:true,left:b.secs-t,max:b.secs,prog:t,line:Math.floor(t/step)%b.lines.length,minute:Math.floor(t/60),ev:'t'+(b.secs>=300&&b.secs-t<=60?'z':'')}}
 if(b.kind==='walk')return{label:'Walk',side:'R',work:true,left:b.minutes*60-t,max:b.minutes*60,prog:t,line:Math.min(2,Math.floor(t/20)),ev:'w'}
 const set=Math.min(3,Math.floor(t/60)+1),s=t-(set-1)*60,rest=s>=W||set>3
 const side=b.sides&&s>=W/2&&!rest?O:F
 const half=b.sides?W/2:W,ls=b.sides?s%(W/2):s
 return{label:'Set '+set+' / 3'+(rest?' · rest':b.sides?' · '+(side==='R'?'right':'left'):''),set,side,work:!rest,rest,left:(rest?60:W)-s,max:rest?60-W:W,prog:rest?s-W:s,line:Math.min(b.lines.length-1,Math.floor(3*ls/half)),ev:'s'+set+(rest?'r':side)}
}
function render(){
 const b=plan[index],t=elapsed,m=moment(b,t)
 const line=sideText(b.lines[m.line]||b.lines[0],m.side)
 let cue=m.rest?(m.set===3?(plan[index+1]?'Next · '+plan[index+1].name:'Last one done.'):'Rest. Same move again.'):line
 if(playing){
  const ev=index+m.ev+(m.work?'L'+m.line:'')
  if(ev!==lastEvent){
   const prevEv=lastEvent;lastEvent=ev
   const newBlock=!prevEv||+prevEv.match(/^\d+/)[0]!==index
   if(newBlock){
    if(b.clip){if(b.kind==='sets')say(SAY.set1)}
    else if(b.kind==='timed')say(line)
    else{
     say(b.kind==='hold'?SAY.hold:b.kind==='gio'?SAY.gio:b.kind==='walk'?SAY.walk:SAY.set1)
     if(b.sides&&b.kind==='sets')say(SAY.right)
     say(line)
    }
   }else if(m.rest){chime(420);say(m.set===3&&plan[index+1]?'Next. '+plan[index+1].name+'.':SAY.rest)}
   else{
    const prevStage=prevEv.replace(/L\d+$/,''),stage=ev.replace(/L\d+$/,'')
    if(prevStage!==stage){
     chime(740)
     if(b.kind==='sets'&&m.side===(b.demo||'R'))say(SAY['set'+m.set])
     else if(b.kind==='sets'&&b.clip&&b.sides)say(SAY.swap)
     else if(b.kind==='hold'||(b.kind==='sets'&&m.side==='L'))say(SAY.left)
     else if(b.kind==='gio'){if(m.left<=60)say(SAY.last);else if(b.sides)say(SAY.swap)}
     else if(b.kind==='timed')say(SAY.last)
    }
    if(!b.clip)say(line)
   }
  }
  giovanni(b,m)
 }
 if(b.note&&t<8)cue=b.note
 $('phase').textContent=(index+1)+' / '+plan.length+' · '+b.name+' · '+m.label
 $('time').textContent=fmt(Math.max(0,m.left))
 $('progress').max=m.max;$('progress').value=m.prog??(m.max-m.left)
 $('cue').textContent=cue
 pose(b,t,m.work,m.side)
 if(b.clip&&playing){if(m.rest)film.pause();else if(film.paused&&!gSrc)film.play().catch(()=>{})}
}
function pause(){playing=false;film.pause();gioStop();gKey='';$('play').textContent='Resume';wake?.release().catch(()=>{});wake=null;if(ctx)mGain.gain.setTargetAtTime(0,ctx.currentTime,.2)}
function resume(){
 if(finished)return
 playing=true;prev=performance.now();$('play').textContent='Pause'
 unlock();showMedia();render()
 navigator.wakeLock?.request('screen').then(w=>{if(!playing)w.release();else wake=w}).catch(()=>{})
}
function jump(i){
 if(i>=plan.length)return finish()
 gioStop();gKey='';film.style.transform='';index=Math.max(0,i);elapsed=0;lastEvent='';prev=performance.now();showMedia();render()
}
function finish(){
 say(SAY.done);pause();finished=true;camStop()
 setTimeout(stopMusic,4000)
 $('player').hidden=true;$('home').hidden=false
 store.set('done',(+store.get('done')||0)+1)
 if(!fixed){variation++;store.set('next',variation)}build()
 sheet('Workout done','<p>Nice work.'+(fixed?'':' Your next workout is ready and will rotate in new moves.')+'</p><p>Anything not feel right? Tell Claude in the project, and it goes in your log.</p>')
}
$('begin').onclick=()=>{
 for(const k of prefs)store.set(k,$(k).value)
 $('home').hidden=true;$('player').hidden=false;window.scrollTo(0,0)
 finished=false;index=0;elapsed=0;lastEvent='';unlock();say(SAY.ready);resume()
}
$('prev').onclick=()=>jump(elapsed<5?index-1:index);$('repeat').onclick=()=>jump(index);$('skip').onclick=()=>jump(index+1)
$('play').onclick=()=>playing?pause():resume()
$('exit').onclick=()=>{sheet('End this workout?','<p>Your timer is paused.</p><button id="endNow">End workout</button>');$('endNow').onclick=()=>{$('sheet').close();finish()}}
setInterval(()=>{
 if(!playing)return
 const t=performance.now(),d=Math.max(0,Math.min(1,(t-prev)/1000));prev=t;elapsed+=d
 if(elapsed>=plan[index].minutes*60)jump(index+1);else render()
},200)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()})
window.addEventListener('resize',()=>plan.length&&render())
build()

// ---------- hidden form camera ----------
// No picture on screen. Rowan speaks only when the hips drift sideways or the head tilts for a few seconds.
const STILL=new Set(['catch','catchR','squat','goblet','hinge','reset','press','row','split','bridge'])
let stream,lm,base=null,baseN=[],streak={},lastSaid=0,camKey=0,lastT=-1
const feed=$('feed'),camTag=$('cam')
async function model(){
 if(lm)return lm
 if(!window.Vision)await new Promise((res,rej)=>{const s=document.createElement('script');s.src='../live/vision_bundle.js';s.onload=res;s.onerror=rej;document.head.appendChild(s)})
 const b=atob((await (await fetch('../live/pose_model.js')).text()).match(/"([^"]+)"/)[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)
 const files={wasmLoaderPath:'../live/vision_wasm_internal.js',wasmBinaryPath:'../live/vision_wasm_internal.wasm'}
 for(const delegate of ['GPU','CPU']){try{lm=await Vision.PoseLandmarker.createFromOptions(files,{baseOptions:{modelAssetBuffer:u,delegate},runningMode:'VIDEO',numPoses:1});return lm}catch{}}
 throw Error('model')
}
function camStop(){camKey++;stream?.getTracks().forEach(t=>t.stop());stream=null;feed.srcObject=null;$('camBtn').textContent='Camera off';camTag.textContent=''}
async function camStart(){
 const key=++camKey;$('camBtn').textContent='Starting…';camTag.textContent='Loading camera…'
 try{
  unlock()
  const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:480},height:{ideal:640}},audio:false})
  if(key!==camKey)return s.getTracks().forEach(t=>t.stop())
  stream=s;feed.srcObject=s;await feed.play();await model()
  if(key!==camKey)return
  base=null;baseN=[];$('camBtn').textContent='Camera on';camTag.textContent='Camera · hold still';say(SAY.camOn)
  loop(key)
 }catch(e){if(key===camKey){camStop();camTag.textContent=e&&e.name==='NotAllowedError'?'Camera blocked · allow it in Settings':'Camera unavailable'}}
}
$('camBtn').onclick=()=>stream?camStop():camStart()
function loop(key){
 if(key!==camKey)return
 try{if(feed.readyState>=2&&feed.currentTime!==lastT){lastT=feed.currentTime;check(lm.detectForVideo(feed,performance.now()).landmarks[0])}}catch{}
 setTimeout(()=>loop(key),120)
}
function alert(kind,text){
 streak[kind]=(streak[kind]||0)+1
 for(const k in streak)if(k!==kind)streak[k]=0
 const now=Date.now()
 if(streak[kind]>=20&&now-lastSaid>12000){lastSaid=now;say(text);camTag.textContent=text;setTimeout(()=>{if(stream)camTag.textContent='Camera · watching'},4000)}
}
function check(p){
 const vis=i=>p&&p[i]&&p[i].visibility>.6
 if(![7,8,11,12,23,24].every(vis)){if(playing)alert('view',SAY.camView);return}
 const w=Math.abs(p[11].x-p[12].x)||1e-3
 // mirrored front camera: image-left is his right side
 const shift=((p[23].x+p[24].x)-(p[11].x+p[12].x))/2/w,tilt=Math.atan2(p[7].y-p[8].y,p[7].x-p[8].x)*180/Math.PI
 if(!base){baseN.push([shift,tilt]);camTag.textContent='Camera · hold still '+baseN.length+'/20';if(baseN.length>=20){base=[0,1].map(j=>baseN.reduce((a,v)=>a+v[j],0)/baseN.length);camTag.textContent='Camera · watching';say(SAY.camReady)}return}
 const b=plan[index]
 if(!playing||!b||!STILL.has(b.id)||!moment(b,elapsed).work){streak={};return}
 const dx=shift-base[0],da=tilt-base[1]
 if(Math.abs(da)>12)alert('head',SAY.camHead)
 else if(Math.abs(dx)>.28)alert(dx<0?'R':'L',dx<0?SAY.camR:SAY.camL)
 else streak={}
}
