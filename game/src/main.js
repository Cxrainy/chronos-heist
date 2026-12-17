(()=>{ // 001-010
'use strict';
const scenes=window.SCENES;
const Logic=window.Logic;
const el=id=>document.getElementById(id);
const leftCanvas=el('leftCanvas'),rightCanvas=el('rightCanvas'),hudScene=el('hudScene');
const hudFound=el('hudFound'),hudRemaining=el('hudRemaining'),hudTime=el('hudTime');
const hudScore=el('hudScore'),hudStreak=el('hudStreak'),hudHints=el('hudHints');
const msg=el('msg'),hintBtn=el('hintBtn'),pauseBtn=el('pauseBtn'),restartBtn=el('restartBtn');
const titleOverlay=el('titleOverlay'),playBtn=el('playBtn'),winOverlay=el('winOverlay');
const winStats=el('winStats'),againBtn=el('againBtn'),pauseOverlay=el('pauseOverlay');
const canvases=[leftCanvas,rightCanvas],contexts=canvases.map(canvas=>canvas.getContext('2d'));
const sceneButtons=[...document.querySelectorAll('[data-scene]')];
const shot=new URLSearchParams(location.search).get('shot');
const frozen=Boolean(shot);
const state={state:'title',sceneIdx:0,selectedScene:0,found:new Set(),score:0,streak:0,hints:Logic.HINTS};
const run={elapsed:0,penalty:0,clearedCount:0,missMark:null,hintId:null,hintUntil:0};
const cursor={x:500,y:500,visible:false};
const timers={clearTimer:null,lastTimestamp:0,audio:null};
const frequencies={hit:880,miss:160,hint:660,clear:990,win:1320,ui:520};
const arrowDirections={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
const BEST_KEY='chronos-heist-best-v1';
const scene=()=>scenes[state.sceneIdx];
const formatTime=seconds=>{const n=Math.max(0,Math.floor(seconds));return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;};
const totalTime=()=>Math.floor(run.elapsed)+run.penalty;
const now=()=>performance.now();
const setMessage=text=>{msg.textContent=text;};
const clearMarks=()=>{run.missMark=null;run.hintId=null;run.hintUntil=0;};
const foundCount=()=>state.found.size;
const remaining=()=>Logic.remaining(scene().diffs,state.found);
const inPlay=()=>state.state==='play'&&!frozen;
const updateSceneButtons=()=>{sceneButtons.forEach(button=>{const active=Number(button.dataset.scene)===state.selectedScene;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});};
const toggleOverlay=(node,show)=>node.classList.toggle('hidden',!show);
const syncOverlays=()=>{toggleOverlay(titleOverlay,state.state==='title');toggleOverlay(winOverlay,state.state==='win');toggleOverlay(pauseOverlay,state.state==='pause');};
const updateHud=()=>{hudScene.textContent=`WING ${state.sceneIdx+1}: ${scene().name.toUpperCase()}`;hudFound.textContent=`${foundCount()}/7`;};
const updateHudMore=()=>{hudRemaining.textContent=String(remaining());hudTime.textContent=formatTime(totalTime());hudScore.textContent=String(state.score);hudStreak.textContent=String(state.streak);hudHints.textContent=String(state.hints);};
const updateHudAll=()=>{updateHud();updateHudMore();};
const clearTimer=()=>{if(timers.clearTimer!==null){clearTimeout(timers.clearTimer);timers.clearTimer=null;}};
const syncPauseButton=()=>{pauseBtn.textContent=state.state==='pause'?'Resume (P)':'Pause (P)';};
const syncUi=()=>{syncOverlays();syncPauseButton();updateHudAll();};
const uiBlip=()=>blip('ui');
const resetFound=()=>{state.found=new Set();clearMarks();};
const resetRun=()=>{state.score=0;state.streak=0;run.elapsed=0;run.penalty=0;run.clearedCount=0;state.hints=Logic.HINTS;};
const previewScene=()=>{state.sceneIdx=state.selectedScene;resetFound();setMessage(scene().sub);updateHudAll();};
const bestRecord=()=>{try{return JSON.parse(localStorage.getItem(BEST_KEY)||'null');}catch(error){return null;}};
const bestText=best=>best?`${best.score}/${formatTime(best.time)}`:'—';
const updateBest=()=>{let best=bestRecord();const time=totalTime();if(!best||state.score>best.score||(state.score===best.score&&time<best.time)){best={score:state.score,time};try{localStorage.setItem(BEST_KEY,JSON.stringify(best));}catch(error){}}return best;};
const setWinStats=best=>{winStats.innerHTML=`Score: ${state.score}<br>Time: ${formatTime(totalTime())}<br>Hints left: ${state.hints}<br>Best: ${bestText(best)}`;};
const blip=(kind)=>{ // 041-050
if(frozen)return;
try{
const AudioCtor=window.AudioContext||window.webkitAudioContext;
if(!AudioCtor)return;
if(!timers.audio)timers.audio=new AudioCtor();
const audio=timers.audio;
if(audio.state==='suspended')audio.resume().catch(()=>{});
const oscillator=audio.createOscillator(),gain=audio.createGain();
oscillator.type='sine';
oscillator.frequency.value=frequencies[kind]||frequencies.ui;
gain.gain.setValueAtTime(0.0001,audio.currentTime);
gain.gain.exponentialRampToValueAtTime(0.12,audio.currentTime+0.012);
gain.gain.exponentialRampToValueAtTime(0.0001,audio.currentTime+0.12);
oscillator.connect(gain);gain.connect(audio.destination);
oscillator.start();oscillator.stop(audio.currentTime+0.13);
}catch(error){}
};
const startRun=()=>{ // 051-060
if(frozen)return;
clearTimer();
resetRun();
state.sceneIdx=state.selectedScene;
resetFound();
cursor.visible=false;
state.state='play';
setMessage(scene().sub);
syncUi();
uiBlip();
};
const finishWin=()=>{ // 061-070
state.state='win';
setMessage('The Chronos Heist is complete!');
const best=updateBest();
setWinStats(best);
syncUi();
blip('win');
};
const advanceScene=()=>{ // 071-080
timers.clearTimer=null;
if(state.state!=='clear')return;
if(run.clearedCount>=scenes.length){finishWin();return;}
state.sceneIdx=(state.sceneIdx+1)%scenes.length;
resetFound();
state.state='play';
setMessage(scene().sub);
syncUi();
};
const completeScene=()=>{ // 081-090
if(foundCount()!==7||state.state!=='play')return;
run.clearedCount++;
state.state='clear';
setMessage('Wing sealed. Moving to the next wing…');
updateHudAll();
blip('clear');
timers.clearTimer=setTimeout(advanceScene,1400);
};
const restartRun=()=>{ // 091-100
if(frozen)return;
if(!['play','pause','clear'].includes(state.state))return;
startRun();
};
const chooseScene=button=>{ // 101-110
if(frozen)return;
const index=Number(button.dataset.scene);
if(!Number.isInteger(index)||index<0||index>=scenes.length)return;
state.selectedScene=index;
updateSceneButtons();
if(state.state==='title')previewScene();
uiBlip();
};
sceneButtons.forEach(button=>button.addEventListener('click',()=>chooseScene(button)));
playBtn.addEventListener('click',startRun);
againBtn.addEventListener('click',startRun);
restartBtn.addEventListener('click',restartRun);
const togglePause=()=>{ // 111-120
if(frozen||!['play','pause'].includes(state.state))return;
state.state=state.state==='play'?'pause':'play';
syncUi();
uiBlip();
};
pauseBtn.addEventListener('click',togglePause);
const giveHint=()=>{ // 121-130
if(!inPlay())return;
if(state.hints<=0){setMessage('No hints remain.');return;}
const diff=scene().diffs.find(item=>!state.found.has(item.id));
if(!diff)return;
state.hints--;
run.hintId=diff.id;
run.hintUntil=now()+1800;
setMessage(`HINT: ${diff.label}`);
updateHudAll();
blip('hint');
};
hintBtn.addEventListener('click',giveHint);
const canvasPoint=(event,canvas)=>{ // 131-140
const rect=canvas.getBoundingClientRect();
return{x:Math.max(0,Math.min(1000,(event.clientX-rect.left)/rect.width*1000)),y:Math.max(0,Math.min(1000,(event.clientY-rect.top)/rect.height*1000))};
};
const alreadyFoundAt=(x,y)=>scene().diffs.some(diff=>{ // 141-150
if(!state.found.has(diff.id))return false;
const dx=x-diff.x,dy=y-diff.y;
return dx*dx+dy*dy<=diff.r*diff.r;
});
const guess=(x,y,side)=>{ // 151-160
if(!inPlay()||alreadyFoundAt(x,y))return;
const diff=Logic.hitTest(scene().diffs,x,y,state.found);
if(diff){
state.found.add(diff.id);
state.streak++;
state.score+=Logic.scoreFor(state.streak);
setMessage(`FOUND: ${diff.label}`);
blip('hit');
updateHudAll();
completeScene();
return;
}
state.streak=0;
run.penalty+=Logic.MISS_PENALTY;
run.missMark={x,y,side,until:now()+700};
setMessage(`Miss. +${Logic.MISS_PENALTY}s`);
blip('miss');
updateHudAll();
};
canvases.forEach((canvas,side)=>canvas.addEventListener('click',event=>{ // 161-170
if(!inPlay())return;
const point=canvasPoint(event,canvas);
guess(point.x,point.y,side);
}));
const handleKey=event=>{ // 171-180
if(frozen||event.ctrlKey||event.metaKey||event.altKey)return;
const key=event.key.toLowerCase();
if(['h','p','r'].includes(key)){
if(event.repeat)return;
if(key==='h'){giveHint();return;}
if(key==='p'){togglePause();return;}
if(key==='r'){restartRun();return;}
}
if(!arrowDirections[event.key])return;
const direction=arrowDirections[event.key];
event.preventDefault();
const step=event.shiftKey?5:25;
cursor.x=Math.max(0,Math.min(1000,cursor.x+direction[0]*step));
cursor.y=Math.max(0,Math.min(1000,cursor.y+direction[1]*step));
cursor.visible=true;
};
document.addEventListener('keydown',handleKey);
document.addEventListener('keydown',event=>{ // 181-190
if(frozen||event.key!=='Enter'||event.repeat||!inPlay())return;
event.preventDefault();
guess(cursor.x,cursor.y,2);
});
const drawRing=(ctx,diff,color,width,extra=0)=>{ // 191-200
const x=diff.x/1000*560,y=diff.y/1000*540;
const radius=diff.r/1000*560+extra;
ctx.beginPath();
ctx.arc(x,y,Math.max(1,radius),0,Math.PI*2);
ctx.strokeStyle=color;
ctx.lineWidth=width;
ctx.stroke();
};
const drawFound=(ctx)=>{ // 201-210
for(const diff of scene().diffs){
if(!state.found.has(diff.id))continue;
drawRing(ctx,diff,'#00E5FF',5);
drawRing(ctx,diff,'#FFFFFF',2,4);
}
};
const drawHint=(ctx,time)=>{ // 211-220
if(run.hintId===null||time>=run.hintUntil)return;
const diff=scene().diffs.find(item=>item.id===run.hintId);
if(diff)drawRing(ctx,diff,'#FFE600',6);
};
const drawMiss=(ctx,time,side)=>{ // 221-230
const mark=run.missMark;
if(!mark||time>=mark.until||(mark.side!==2&&mark.side!==side))return;
const x=mark.x/1000*560,y=mark.y/1000*540;
ctx.strokeStyle='#FF1E42';
ctx.lineWidth=6;
ctx.beginPath();
ctx.moveTo(x-16,y-16);ctx.lineTo(x+16,y+16);
ctx.moveTo(x+16,y-16);ctx.lineTo(x-16,y+16);
ctx.stroke();
};
const drawCursor=(ctx)=>{ // 231-240
if(!cursor.visible)return;
const x=cursor.x/1000*560,y=cursor.y/1000*540;
ctx.strokeStyle='#FFFFFF';
ctx.lineWidth=2;
ctx.beginPath();
ctx.arc(x,y,8,0,Math.PI*2);
ctx.moveTo(x-14,y);ctx.lineTo(x+14,y);
ctx.moveTo(x,y-14);ctx.lineTo(x,y+14);
ctx.stroke();
};
const drawPanel=(index,time,paintTime)=>{ // 241-250
const ctx=contexts[index];
ctx.clearRect(0,0,560,540);
scene().paint(ctx,560,540,index,paintTime);
drawFound(ctx);
drawHint(ctx,time);
drawMiss(ctx,time,index);
drawCursor(ctx);
};
const drawFrame=(time)=>{ // 251-260
const paintTime=frozen?0:time/1000;
drawPanel(0,time,paintTime);
drawPanel(1,time,paintTime);
if(run.missMark&&time>=run.missMark.until)run.missMark=null;
if(run.hintId!==null&&time>=run.hintUntil)run.hintId=null;
};
const frame=timestamp=>{ // 261-270
if(!timers.lastTimestamp)timers.lastTimestamp=timestamp;
const delta=Math.min(250,Math.max(0,timestamp-timers.lastTimestamp));
timers.lastTimestamp=timestamp;
if(state.state==='play'&&!frozen)run.elapsed+=delta/1000;
if(state.state==='play'&&!frozen)updateHudMore();
drawFrame(now());
requestAnimationFrame(frame);
};
const shotSetup=()=>{ // 271-280
state.selectedScene=0;
state.sceneIdx=0;
resetRun();
resetFound();
if(!shot)return;
if(shot==='title'){state.state='title';setMessage(scenes[0].sub);return;}
if(shot==='play'){
state.state='play';
state.found=new Set(scenes[0].diffs.slice(0,3).map(diff=>diff.id));
run.elapsed=42;state.score=350;state.streak=3;state.hints=3;
setMessage('3 sealed / 4 remain.');
return;
}
if(shot==='late'){
state.state='play';
state.sceneIdx=2;
state.found=new Set(scenes[2].diffs.slice(0,6).map(diff=>diff.id));
run.elapsed=157;state.score=1850;state.streak=6;state.hints=1;
setMessage('One time-crack left.');
return;
}
};
const shotWin=()=>{ // 281-290
if(shot!=='win')return;
state.state='win';
state.sceneIdx=2;
state.found=new Set(scenes[2].diffs.map(diff=>diff.id));
run.elapsed=214;
state.score=2400;
state.streak=7;
state.hints=1;
setMessage('The Chronos Heist is complete!');
winStats.innerHTML=`Score: 2400<br>Time: 3:34<br>Hints left: 1<br>Best: 2400/3:34`;
};
const init=()=>{ // 291-300
shotSetup();
shotWin();
updateSceneButtons();
syncUi();
if(!shot){state.state='title';state.sceneIdx=0;previewScene();syncUi();}
};
init();
requestAnimationFrame(frame);
if(frozen)requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__shotReady=true;}));
})();
