// Tanner's 6-week gait + glute strength plan: moves, weekly targets and the step builder.
// {s} = working side, {o} = other side. `cue` is Tanner's own cue; `how` is the side-by-side setup.
// unit: reps = tap Done, hold = timed, dist = tap Done. sides: true runs right then left.
const M={}
const mv=(id,o)=>{M[id]={id,unit:'reps',sides:false,...o}}
const ph=w=>w<3?0:w<5?1:2            // phase index: control, strength, power
const same=x=>()=>x
const byWeek=(...a)=>w=>a[w-1]

// Primer
mv('croc',{name:'Crocodile breathing',plan:'8 breaths',dose:same('8 breaths'),tempo:'Slow',yt:'2ibSb6jQ3Ec',
 how:['Lie face down with your forehead on your hands.'],cue:'Breathe into the low back and sides. Long exhale.'})
mv('vacuum',{name:'Four-point tummy vacuum',plan:'5 × 10 s, 10 s rest',dose:same('5 holds of 10 seconds'),tempo:'Hold',unit:'hold',secs:same(10),reps:5,gap:10,yt:'3NqqHIum5T8',
 how:['Hands under shoulders, knees under hips.'],cue:'Exhale, then draw the navel toward the spine without moving the spine.'})
mv('airplane',{name:'Hip airplane',plan:'4 / side',dose:same('4 reps'),tempo:'Slow',sides:true,yt:'9svtEV4vkp0',
 how:['Stand on your {s} leg and hinge, {o} leg long behind you.'],cue:'Turn the pelvis open and closed over the standing hip. Foot stays rooted.'})
mv('wallpress',{name:'Single-leg wall press',plan:'3 × 20 s / side',dose:same('20 seconds'),tempo:'Hold',unit:'hold',secs:same(20),sides:true,yt:'1xPUiHBZV2E',
 how:['{O} side to the wall. Stand on your {s} leg and press the {o} knee into the wall at hip height.'],cue:'Stance hip level, ribs stacked.'})
mv('wallmarch',{name:'Contralateral wall march',plan:'8 / side',dose:same('8 each side, alternating'),tempo:'2-1-1',yt:'UvWatpvQbRo',
 how:['Hands on the wall, lean in. Right knee up as the left arm reaches, then left knee and right arm.'],cue:'The stance glute squeezes as the knee drives up.'})
mv('catch',{name:'Right hip catch',plan:'2 min, added to Tanner’s primer',dose:same('2 minutes'),tempo:'Slow',unit:'hold',secs:same(120),added:true,
 how:['Feet under your hips. Slowly shift onto your right foot.'],cue:'Catch the hip before it slides out. Stand tall, then return to centre.'})

// A
mv('rdl',{name:'Single-leg kettlebell RDL',plan:'8–10 / side',dose:same('8 to 10 reps'),tempo:'3-1-1',sides:true,log:true,yt:'9inxLLbsQPw',
 how:['Stand on your {s} leg. Kettlebell in your {o} hand.'],cue:'Hinge long, pause at the bottom, stand by squeezing the stance glute.'})
mv('thrust',{name:'Single-leg hip thrust',plan:'10 → 8 / side',dose:w=>['10 reps','9 reps','8 reps'][ph(w)],tempo:'2-2-1',sides:true,log:true,yt:'L4nTaesNm0E',
 how:['Shoulders on the bench. {S} foot down, dumbbell on your {s} hip.'],cue:'Drive through the heel. 2 second squeeze at the top. Ribs down, no arch.'})
mv('goblet',{name:'Goblet squat, heels down',plan:'10 → 6–8',dose:w=>['10 reps','8 reps','6 to 8 reps'][ph(w)],tempo:'3-1-1',log:true,yt:'MWHIs0zxkCU',
 how:['Bell at the chest, elbows down. Weight even on both feet.'],cue:'Sit between the heels, spread the floor with the feet. Exhale as you stand.'})
mv('stepup',{name:'Single-leg cable step-up',plan:'7–9 / side',dose:same('7 to 9 reps'),tempo:'2-0-1',sides:true,log:true,yt:'H9vUDKV-pJg',
 how:['Whole {s} foot on the box. Cable handle in your {o} hand.'],cue:'Drive through the heel. Finish tall with the back knee up.'})
mv('copen',{name:'Copenhagen side plank',plan:'20 → 40 s / side',dose:byWeek('20 seconds','25 seconds','30 seconds','30 seconds','35 seconds','40 seconds'),tempo:'Hold',unit:'hold',secs:byWeek(20,25,30,30,35,40),sides:true,log:true,yt:'1NNqUQvMYGc',
 how:['Lie on your {o} side with the {s} leg on top of the bench.'],vary:w=>w<4?'Knee on the bench.':'Foot on the bench.',cue:'Hips high, ribs stacked over hips.'})
mv('rollout',{name:'Swiss ball rollout',plan:'10–15',dose:same('10 to 15 reps'),tempo:'3-1-1',log:true,yt:'i632-9A3Opk',
 how:['Kneel with your forearms on the ball.'],cue:'Roll out only as far as the low back stays flat. Exhale back.'})

// B
mv('pullup',{name:'Neutral-grip pull-up',plan:'6–9',dose:same('6 to 9 reps'),tempo:'3-1-1',log:true,yt:'tSRo8ksP27I',
 how:['Palms facing each other, start from a dead hang.'],cue:'Set the shoulder blades down, then pull. Exhale up, ribs down.'})
mv('tpush',{name:'Push-up and twist',plan:'12–16 total',dose:same('12 to 16 total, alternating sides'),tempo:'2-0-1',log:true,yt:'miN74vJbE_w',
 how:['One line, ribs down.'],cue:'Push up, then turn into a side plank, top arm to the ceiling.'})
mv('crow',{name:'Cable row with rotation',plan:'8–10 / side',dose:same('8 to 10 reps'),tempo:'2-1-1',sides:true,log:true,yt:'GQZ9Hy6XN9Q',
 how:['{O} foot in front, {s} foot back. Row with your {s} hand.'],cue:'Back heel drives, ribs turn with the pull. That’s your arm swing.'})
mv('cpress',{name:'Cable press with rotation',plan:'8–10 / side',dose:same('8 to 10 reps'),tempo:'2-0-1',sides:true,log:true,yt:'HjPxU28cueY',
 how:['{O} foot in front, {s} foot back. Press with your {s} hand.'],cue:'Back glute on, turn from the hip, punch through.'})
mv('pallof',{name:'Pallof press with lift',plan:'8 / side',dose:same('8 reps'),tempo:'2 s hold',sides:true,log:true,yt:'pd6ScSE3wtU',
 how:['{S} side to the cable, both hands on the handle at your chest.'],cue:'Press out, then raise overhead. Ribs don’t pop, hips stay square.'})
mv('rotslam',{name:'Rotational slam ball slam',plan:'6 / side',dose:same('6 reps'),tempo:'Fast',sides:true,power:true,log:true,yt:'W_4eq6r00zw',
 how:['Slam beside your {s} foot. The {o} foot is behind and pivots.'],cue:'Ball overhead, pivot the back foot and slam. Sharp exhale, reset tall each rep.'})
mv('situp',{name:'FP sit-up with cross-body rotation',plan:'8 / side',dose:same('8 each side, alternating'),tempo:'2-1-2',log:true,yt:'6odi0cG944I',near:true,
 how:['Right hand reaches toward the left foot, then left hand toward the right foot.'],cue:'Roll up one vertebra at a time, then reach across. Exhale through the turn, roll down slow.'})

// C
mv('pend',{name:'FP pendulum swing',plan:'8 / side',dose:same('8 reps'),tempo:'Fast',sides:true,power:true,log:true,yt:'-iMXBZH7-g8',near:true,
 how:['Swing from outside your {s} hip, across the body, to your {o} shoulder.'],cue:'Hips lead.'})
mv('slam',{name:'FP overhead ball slam',plan:'8',dose:same('8 reps'),tempo:'Fast',power:true,log:true,yt:'6YcN9Pxerm8',
 how:['Staggered stance. Swap the front foot halfway.'],cue:'Reach tall, slam through the floor. Sharp exhale.'})
mv('bound',{name:'Lateral bound to stick',plan:'5 / side',dose:same('5 each side, alternating'),tempo:'Stick',power:true,log:true,yt:'XDBHOQoAa3w',
 how:['Bound sideways and land on the outside leg.'],cue:'Hip level as you land. Stick it before the next one.'})
mv('skater',{name:'Continuous skater bound',plan:'6 / side',dose:same('6 each side, alternating'),tempo:'Fast',power:true,log:true,yt:'xds4dDS6a7Y',
 how:['Bound sideways and land on the outside leg.'],cue:'Hip level. Absorb and push straight back out.'})
mv('lunge',{name:'Reverse lunge to knee drive',plan:'7–9 / side',dose:same('7 to 9 reps'),tempo:'2-0-1',sides:true,log:true,yt:'zEhwlrDc0Ac',
 how:['{S} foot stays in front. Dumbbell in your {o} hand.'],cue:'Step back, then drive the back knee to hip height.'})
mv('brow',{name:'Bent-over row on bench',plan:'8–10 / side',dose:same('8 to 10 reps'),tempo:'2-1-1',sides:true,log:true,yt:'dFzUjzfih7k',
 how:['{O} hand and {o} knee on the bench. Row with your {s} hand.'],cue:'Back flat. Row to the hip, no twisting.'})
mv('tgu',{name:'Turkish get-up',plan:'2 / side',dose:same('2 reps'),tempo:'Slow',sides:true,log:true,yt:'0bWRPC49-KI',
 how:['Bell in your {s} hand.'],cue:'Eyes on the bell, shoulder packed. Own each position.'})
mv('suitcase',{hand:true,name:'Suitcase carry',plan:'30 m / side',dose:same('30 metres'),tempo:'Walk',unit:'dist',sides:true,log:true,yt:'y-hn_Ha1-RE',
 how:['Weight in your {s} hand. Your {o} hip does the holding.'],cue:'Walk tall, free arm swings, ribs and pelvis level. Nasal breathing.'})
mv('bear',{name:'Contralateral bear crawl',plan:'20 m → 30 m',dose:byWeek('20 metres','20 metres','25 metres','25 metres','30 metres','30 metres'),tempo:'Slow',unit:'dist',log:true,yt:'U3Y58Kyw7Xw',
 how:['Knees hover. Opposite hand and foot move together.'],cue:'Back flat.'})
mv('plank8',{name:'8-point plank',plan:'20 → 30 s',dose:byWeek('20 seconds','20 seconds','25 seconds','25 seconds','30 seconds','30 seconds'),tempo:'Hold',unit:'hold',secs:byWeek(20,20,25,25,30,30),log:true,yt:'4hQmAsF9iL4',
 how:['Fists and forearms down, quads and glutes squeezed.'],cue:'Pull the elbows toward the toes.'})

// U: upper body and core, no squats (not Tanner's). only = one-sided move.
mv('hold1',{name:'Right leg stand',plan:'30 s, right leg only',dose:same('30 seconds'),tempo:'Hold',unit:'hold',secs:same(30),only:'R',
 how:['Fingertips on a wall. Stand on your right leg, left foot just off the floor.'],cue:'Pelvis level. Catch the hip before it slides out to the right.'})
mv('srow',{name:'Seated cable row',plan:'8–10, light',dose:same('8 to 10 reps, light'),tempo:'2-1-1',
 how:['Sit tall with both feet planted.'],cue:'Elbows toward your back pockets. Let the ribs carry the shoulder blades, no hard squeeze.'})
mv('spress',{name:'Standing cable chest press',plan:'8–10 / side',dose:same('8 to 10 reps'),tempo:'2-0-1',sides:true,
 how:['Feet hip width, knees soft. Press with your {s} hand.'],cue:'Both feet stay flat, no pivot. Ribs down, head level.'})
mv('pallof2',{name:'Pallof press',plan:'8 / side',dose:same('8 reps'),tempo:'2 s hold',sides:true,
 how:['Stand tall, {s} side to the cable, both hands on the handle at your chest.'],cue:'Press out, hold for two seconds, and come back slowly. Don’t let it turn you.'})
mv('bug',{name:'Dead bug',plan:'8 / side',dose:same('8 each side, alternating'),tempo:'Slow',
 how:['On your back, arms up, knees over hips. Lower the right arm and left leg, then the left arm and right leg.'],cue:'Low back stays heavy on the floor. Exhale as you reach.'})
mv('carry',{name:'Suitcase carry, left hand',plan:'30 m, left hand only',dose:same('30 metres'),tempo:'Walk',unit:'dist',only:'L',hand:true,
 how:['Weight in your left hand. Your right hip does the holding.'],cue:'Walk tall, ribs and pelvis level. Skip this one if walking isn’t fully comfortable.'})
mv('relglute',{name:'Left glute release',plan:'90 s, left only',dose:same('90 seconds'),tempo:'Gentle',unit:'hold',secs:same(90),only:'L',
 how:['Sit with the ball under your left glute, both knees bent.'],cue:'Stay gentle. Breathe out long and let it soften.'})
mv('reltfl',{name:'Left front hip release',plan:'90 s, left only',dose:same('90 seconds'),tempo:'Gentle',unit:'hold',secs:same(90),only:'L',
 how:['Lean your left side on a wall, with the ball just below and outside the front hip bone.'],cue:'Light pressure. Stay on the soft muscle by the hip, not down the side of the thigh.'})

const strength=w=>w<3?3:4, core=w=>w<3?2:3
const REST=w=>[70,90,105][ph(w)], RESTTXT=w=>['60–75 s','90 s','90–120 s'][ph(w)]
const PHASE=w=>['Control','Strength','Power'][ph(w)]
const DAYS={
 A:{name:'Glutes + legs',day:'Monday',kit:'Kettlebell, bench, dumbbell, cable, box, Swiss ball',blocks:[
  {name:'Superset 1',ids:()=>['rdl','thrust'],rounds:strength},{name:'Superset 2',ids:()=>['goblet','stepup'],rounds:strength},{name:'Core',ids:()=>['copen','rollout'],rounds:core}]},
 B:{name:'Push + pull + twist',day:'Wednesday',kit:'Pull-up bar, cable, slam ball, mat',blocks:[
  {name:'Superset 1',ids:()=>['pullup','tpush'],rounds:strength},{name:'Superset 2',ids:()=>['crow','cpress'],rounds:strength},{name:'Twist',ids:()=>['pallof','rotslam','situp'],rounds:core}]},
 C:{name:'Gait + power',day:'Friday',kit:'Slam ball, dumbbell, bench, kettlebell, 20–30 m of floor',blocks:[
  {name:'Circuit 1 · power',ids:w=>['pend','slam',w<4?'bound':'skater'],rounds:()=>3,rest:()=>90},{name:'Circuit 2 · gait strength',ids:()=>['lunge','brow','tgu'],rounds:strength},{name:'Circuit 3 · carry + crawl',ids:()=>['suitcase','bear','plank8'],rounds:core}]},
 // fixed = one-off session: straight sets, no weeks, no log, own primer
 U:{name:'Upper body and core, no squats',fixed:true,kit:'Cable with a seat, one weight, a release ball, mat',primer:[['croc',1],['vacuum',1]],blocks:[
  {name:'Right hip',ids:()=>['hold1'],rounds:()=>3,rest:()=>30},{name:'Upper body',ids:()=>['srow','spress'],rounds:()=>3,rest:()=>60},{name:'Core',ids:()=>['pallof2','bug'],rounds:()=>3,rest:()=>45},{name:'Carry',ids:()=>['carry'],rounds:()=>3,rest:()=>45},{name:'Release',ids:()=>['relglute','reltfl'],rounds:()=>1,rest:()=>0}]}
}
const PRIMER=[['croc',1],['vacuum',1],['airplane',1],['wallpress',3],['wallmarch',1]]

// One flat list of steps. order: 'tanner' = supersets and circuits, 'straight' = every set of a move in a row.
function makeSteps(day,week,order,withCatch){
 const out=[]
 const work=(block,id,round,rounds,last)=>{
  const m=M[id]
  const sides=m.only?[m.only]:m.sides?(id==='suitcase'?['L','R']:['R','L']):[null]   // suitcase: left hand first loads the right hip first
  sides.forEach(side=>{for(let r=0;r<(m.reps||1);r++)out.push({type:'work',block,id,round,rounds,side,rep:m.reps?r+1:0,gap:m.reps&&r<m.reps-1?m.gap:0})})
 }
 if(DAYS[day].fixed)order='straight'
 for(const [id,n] of DAYS[day].primer||PRIMER)for(let r=1;r<=n;r++)work('Primer',id,r,n)
 if(withCatch)work('Primer','catch',1,1)
 for(const b of DAYS[day].blocks){
  const ids=b.ids(week),n=b.rounds(week),rest=(b.rest||REST)(week)
  const pause=()=>rest&&out.push({type:'rest',block:b.name,secs:rest})
  if(order==='straight')for(const id of ids)for(let r=1;r<=n;r++){work(b.name,id,r,n);pause()}
  else for(let r=1;r<=n;r++){for(const id of ids)work(b.name,id,r,n);pause()}
 }
 if(out.at(-1).type==='rest')out.pop()   // no rest after the last set
 return out
}
// Rough length: reps x tempo, holds, rests and 12 s to change over.
function minutes(day,week,order,withCatch){
 let t=0
 for(const s of makeSteps(day,week,order,withCatch)){
  if(s.type==='rest'){t+=s.secs;continue}
  const m=M[s.id];t+=s.rep>1?0:12
  if(m.unit==='hold')t+=m.secs(week)+(s.gap||0)
  else if(s.id==='tgu')t+=70
  else if(m.unit==='dist')t+=s.id==='bear'?45:30
  else{const n=+(m.dose(week).match(/\d+/g)||[8]).pop()*(/each side/.test(m.dose(week))?2:1)
   const c=(m.tempo.match(/^\d(-\d)+/)||['3'])[0].split('-').reduce((a,x)=>a+ +x,0);t+=n*(s.id==='croc'?7:Math.max(2,c))}
 }
 return Math.round(t/60/5)*5
}

const side=(t,s)=>{const [a,b]=s==='L'?['left','right']:['right','left'],C=x=>x[0].toUpperCase()+x.slice(1)
 return t.replace(/\{S\}/g,C(a)).replace(/\{s\}/g,a).replace(/\{O\}/g,C(b)).replace(/\{o\}/g,b)}
const how=(m,s,w)=>m.how.map(t=>side(t,s)).join(' ')+(m.vary?' '+m.vary(w):'')
const SAY={start:'Tanner’s workout. Primer first.',open:'Upper body and core. Easy start.',end:'Workout done. Nice work.',rest:'Rest.',ten:'Ten seconds.',go:'Go.',R:'Right side.',L:'Left side.',RH:'Right hand.',LH:'Left hand.',again:'Again.',last:'Last round.',done:'Workout done. Nice work. Log your best set for each move.'}
function allTexts(){
 const t=new Set(Object.values(SAY))
 for(const m of Object.values(M)){
  t.add(m.name+'.');t.add(m.cue)
  for(let w=1;w<=6;w++){t.add(m.dose(w)+'.');for(const s of m.sides?['R','L']:[m.only||'R'])t.add(how(m,s,w))}
 }
 return [...t]
}
if(typeof module!=='undefined')module.exports={M,DAYS,makeSteps,minutes,allTexts,how}
