// Rowan 2.0 · move catalogue and session builder.
// kind: sets = 3 straight sets of one move, then the next move.
//       hold = release held 90 s per side.
//       gio  = Giovanni gave a duration: one timed block at his number, sides swap each minute.
//       walk = easy finish.
// {S}/{s} = working side, {o} = other side. Two-sided moves start on the right.
const M={}
function mv(id,o){M[id]=Object.assign({id,kind:'sets',gear:'none',sides:false},o)}

// Releases (tool needed)
mv('roll',{name:'Outer hip roll',kind:'hold',gear:'tool',sides:true,photo:null,src:'FP release',lines:[
 'Lie on your {s} side with the roller under the outer hip, just below the hip bone.',
 'Slow small rolls, then pause on a tender spot and breathe into it.',
 'Change the angle a little toward the front, then toward the back of the hip.']})
mv('glute',{name:'Glute release',kind:'hold',gear:'tool',sides:true,photo:null,src:'FP release',lines:[
 'Sit on the roller or ball, cross the {s} ankle over the other knee and lean into the {s} glute.',
 'Stay slow. Let the tissue soften before you move to the next spot.',
 'Breathe out long. Keep the neck and jaw loose.']})

// Right-hip block
mv('catch',{name:'Right hip catch',photo:['stride',0,[0,1]],src:'Born to Walk · Hip catch',lines:[
 'Feet under your hips. Slowly shift onto your right foot.',
 'Catch the hip before it slides out. Left toes stay light.',
 'Stand tall over the right leg, then return to centre.']})
mv('shift',{name:'Contralateral weight transfer',clip:116,src:'Giovanni',lines:M_lines(116)})
mv('knee',{name:'Three-step knee drive',kind:'gio',gio:6,gioMax:10,clip:133,src:'Giovanni',lines:[
 'Walk three steps. One, two, three.',
 'Hip shift back, hip hike, then drive the knee up with the opposite arm up.',
 'Head forward, tail tucked as you step forward into hip extension.',
 'Keep the rhythm going. One, two, three, shift, hike, knee.']})

// Focus · running
mv('pair',{name:'Heel touch and opposite reach',photo:['stride',3,[3,4]],src:'Born to Walk · Gait timing',lines:[
 'Touch your right heel ahead as your left arm comes forward.',
 'Step back to centre. Left heel, right arm.',
 'Keep the step short. Let the ribs follow the arm.']})
mv('rock',{name:'Push-off rock',sides:true,photo:['hinge',2,[2],'L'],src:'Born to Walk · Toe-off',lines:[
 'Short split stance, {s} foot back. Rock toward the front foot.',
 'Let the back heel rise. Keep the big toe on the floor.',
 'Let the hip open without arching your back.']})
mv('march',{name:'March and settle',photo:['stride',3,[3,5]],src:'Born to Walk · Single-leg stance',lines:[
 'Lift your left knee as the right arm comes forward.',
 'Pause on the standing foot. Hip stays over the foot.',
 'Set the foot down quietly. Alternate sides.']})
mv('tap',{name:'Toe tap and return',photo:['stride',0,[0,1,0,2]],src:'Born to Walk · Recoil',lines:[
 'Balance near support. Tap one foot a little behind you.',
 'Let the leg spring back under you. No hard push.',
 'Alternate feet. Keep the standing hip level.']})

// Focus · hip
mv('cross',{name:'Lateral crossover step',sides:true,clip:110,demo:'R',src:'Giovanni',lines:M_lines(110)})
mv('bridge',{name:'Glute bridge with leg reach',sides:true,clip:120,demo:'L',src:'Giovanni',lines:M_lines(120)})
mv('squat',{name:'Centred sit-back',photo:['squat',0,[0,1]],src:'Rowan',lines:[
 'Sit back into an easy bodyweight squat.',
 'Both knees track over the feet. Hips stay in the middle.',
 'Stand up without sliding to one side.']})

// Focus · neck and ribs
mv('twist',{name:'Transverse twist',sides:true,gear:'cable',clip:132,demo:'R',src:'Giovanni',lines:M_lines(132)})
mv('turn',{name:'Split stance rib turn',sides:true,src:'Rowan',lines:[
 'Step the {s} foot back. Front foot steady, back toes light.',
 'Turn the ribs a little toward the front leg. Head arrives last.',
 'Come back slowly. Neck stays relaxed.']})
mv('reset',{name:'Rib turn and exhale',src:'Rowan',lines:[
 'Stand easy. Breathe out as the ribs turn a little.',
 'Back to centre and breathe in. Turn the other way.',
 'Shoulders loose. Eyes stay level.']})

// Strength
mv('row',{name:'Feet-together cable row',kind:'gio',gio:5,sides:true,gear:'cable',clip:122,demo:'L',src:'Giovanni',lines:M_lines(122)})
mv('press',{name:'Split-stance cable press',kind:'gio',gio:5,sides:true,gear:'cable',clip:127,demo:'L',src:'Giovanni',lines:M_lines(127)})
mv('step',{name:'Step press',sides:true,gear:'cable',clip:130,demo:'L',src:'Giovanni',lines:M_lines(130)})
mv('goblet',{name:'Goblet squat',gear:'db',photo:['squat',0,[0,1]],src:'Rowan',lines:[
 'Hold one dumbbell close to your chest. Sit back slowly.',
 'Feet steady. Check you are not drifting right.',
 'Press through both feet. Stand without lifting the chin.']})
mv('hinge',{name:'Dumbbell hinge',gear:'db',photo:['hinge',0,[0,1]],src:'Rowan',lines:[
 'Dumbbells by your thighs, knees soft.',
 'Send the hips straight back. Head follows the spine.',
 'Stand smoothly. No swing.']})
mv('split',{name:'Split squat',sides:true,gear:'db',photo:['hinge',2,[2,3],'R'],src:'Rowan',lines:[
 'Weights at your sides, {s} foot forward.',
 'Bend both knees. Front foot rooted, hip stays over it.',
 'Stand tall. Keep the front knee tracking the toes.']})
mv('pend',{name:'Pendular squat swing',kind:'gio',gio:5,gioMax:10,clip:126,src:'Giovanni',lines:M_lines(126)})
mv('shadow',{name:'Squat to shadow row',photo:['squat',0,[0,1]],src:'Rowan',lines:[
 'Feet hip width. Reach forward and sit back a little.',
 'Stand first, then draw one elbow back to your side.',
 'Stop the elbow at the ribs. Alternate arms.']})

mv('walk',{name:'Walk and compare',kind:'walk',photo:['stride',3,[3,4]],src:'Rowan',lines:[
 'Walk a few easy steps. Notice your usual stride.',
 'Does one hip drift further as you land?',
 'Let the arms swing. Eyes easy as you turn.']})

// Timed blocks (one continuous timer, cues spread through it) used by fixed day sessions
mv('relGlute',{name:'Left glute release',kind:'timed',secs:90,gear:'tool',src:'FP release',lines:[
 'Sit on the ball or roller and lean into the left glute.',
 'Gentle pressure. Slow, small movements, then pause and breathe.',
 'Let it soften. Keep your breathing slow and the jaw loose.']})
mv('relHip',{name:'Left front-outside hip release',kind:'timed',secs:90,gear:'tool',src:'FP release',lines:[
 'Lie on your left side, ball just in front of the hip bone.',
 'Stay gentle. Keep it on the front of the hip, not down the outside of the thigh.',
 'Small angle changes, then rest on it and breathe out long.']})
mv('breath',{name:'Breathing reset',kind:'timed',secs:90,src:'Rowan',lines:[
 'Eight slow breaths. In through the nose, let the ribs rise.',
 'Breathe out slowly. Shoulders stay down and easy.',
 'Keep going. Slow and quiet.']})
mv('catchR',{name:'Right hip catch',work:30,photo:['stride',0,[0,1]],src:'Born to Walk · Hip catch',lines:[
 'Right leg only. Slowly shift onto your right foot.',
 'Catch the hip before it slides out. Left toes stay light.',
 'Stand tall over the right leg. Hold it there.']})
mv('crunch',{name:'Rotational core crunch',kind:'gio',gio:3,clip:134,src:'Giovanni',lines:[
 'On your back, arms and legs long. Tuck the hips, tilt the head back, then raise it.',
 'Crunch and rotate to the left. Hips stay off the ground, tail tucked.',
 'Counter-rotate with the hips to open back to centre, then crunch and rotate to the right.',
 'Extend the whole body, tuck the hips, depress the shoulder blades, and repeat.']})
mv('brisk',{name:'Brisk walk',kind:'timed',secs:60,photo:['stride',3,[3,4]],src:'Rowan',lines:[
 'Brisk walk to warm up. Let the arms swing.',
 'Right heel lands as the left arm comes forward.',
 'Get ready to ease into a run.']})
mv('run',{name:'Easy run',kind:'timed',secs:600,photo:['stride',3,[3,4]],src:'Born to Walk · Gait timing',lines:[
 'Easy run on the flat. Slow enough to talk.',
 'Quiet landings, feet under your hips.',
 'Left arm comes forward as the right heel lands.',
 'Head stays quiet. Let it ride on top.',
 'Short, light steps. Catch the right hip on every landing.',
 'If anything feels off, walk instead. The timer keeps going.']})

// Fixed sessions opened by link: ?s=<key>
const SESSIONS={
 '1230':{title:'Wednesday 30 December',why:'Gentle releases, the right hip catch, Giovanni\u2019s core and cable work, then a 10 minute easy run.',
  ids:['relGlute','relHip','breath','catchR','crunch','row','press','knee','brisk','run'],
  notes:{row:'Go light today.',knee:'This is your check before the run. Smooth and easy.',run:'Walking the 10 minutes is fine too.'}}
}
function sessionPlan(key){
 const S=SESSIONS[key];if(!S)return null
 return S.ids.map(id=>{const m=M[id];return {...m,minutes:m.kind==='timed'?m.secs/60:m.kind==='gio'?m.gio:3,note:(S.notes||{})[id]||''}})
}

function M_lines(n){return (window.GIO||{})[n]||[]}

const POOLS={
 focus:{run:['pair','rock','march','tap'],hip:['cross','bridge','march','squat'],neck:['turn','twist','reset','pair']},
 strength:{home:['press','goblet','step','hinge','row','split'],gym:['goblet','press','hinge','step','split','row'],travel:['pend','shadow','squat']},
 easy:['shadow','squat','reset','turn']
}
const GEAR={home:['tool','db','cable'],gym:['tool','db','cable'],travel:[]}
const fits=(m,gear)=>m.gear==='none'||GEAR[gear].includes(m.gear)
const blockMin=m=>m.kind==='gio'?m.gio:m.kind==='walk'?2:3

function makePlan(minutes,gear,focus,easy,n){
 const rot=(a,k)=>a.slice(k%a.length).concat(a.slice(0,k%a.length))
 const out=[];let left=minutes
 const add=id=>{const m=M[id];const t=blockMin(m);if(left-t<1||out.some(b=>b.id===id))return false;out.push({...m,minutes:t});left-=t;return true}
 if(fits(M.roll,gear)&&minutes>=20)add(n%2?'glute':'roll')
 add('catch')
 if(minutes>=30)add('knee')
 if(minutes>=45&&!easy)add('shift')
 const fp=rot(POOLS.focus[focus],n).filter(id=>fits(M[id],gear))
 const sp=easy?rot(POOLS.easy,n):rot(POOLS.strength[gear],n).filter(id=>fits(M[id],gear))
 let i=0
 while(left>3&&i<12){add(i%2?sp[(i>>1)%sp.length]:fp[(i>>1)%fp.length]);i++}
 for(const id of ['march','squat','reset','tap','turn','pair','rock','cross','bridge'])if(left>3)add(id)
 if(left>3&&fits(M.roll,gear))add(out.some(b=>b.id==='roll')?'glute':'roll')
 // Giovanni said 6-10 min for these: grow them toward his upper number before padding the walk
 for(const b of out)while(left>3&&b.gioMax&&b.minutes<b.gioMax){b.minutes++;left--}
 out.push({...M.walk,minutes:left})
 return out
}

// Fixed phrases Rowan speaks (all pre-recorded in voice/)
const SAY={ready:'Here we go.',set1:'Set one.',set2:'Set two.',set3:'Set three.',rest:'Rest.',
 left:'Switch to the left side.',right:'Right side first.',swap:'Switch sides.',
 hold:'Release. Ninety seconds each side. Right side first.',gio:'Giovanni\u2019s block. Keep it going, sides swap every minute.',
 last:'Last minute.',timed:'Here we go.',done:'Great work. That\u2019s the workout. Notice how both sides feel.',walk:'Finish with an easy walk.',
 camR:'Hips drifting right. Catch it.',camL:'Hips drifting left. Catch it.',camHead:'Level your head.',camView:'Step back so I can see all of you.',camOn:'Camera on. Stand still facing it for a moment.',camReady:'Got you. I\u2019ll only speak up if something drifts.'}
const sideText=(t,side)=>side==='L'?t.replace(/\{S\}/g,'Left').replace(/\{s\}/g,'left').replace(/\{o\}/g,'right'):t.replace(/\{S\}/g,'Right').replace(/\{s\}/g,'right').replace(/\{o\}/g,'left')
function allTexts(){
 const t=new Set(Object.values(SAY))
 for(const m of Object.values(M)){
  t.add('Next. '+m.name+'.')
  for(const l of m.lines){t.add(sideText(l,'R'));if(/\{[Sso]\}/.test(l))t.add(sideText(l,'L'))}
 }
 return [...t]
}
if(typeof module!=='undefined')module.exports={M,SAY,allTexts,makePlan,sideText,sessionPlan}
