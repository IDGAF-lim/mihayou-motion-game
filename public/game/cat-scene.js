/* Cat assets and scene adapted from the original 0.6.0 visual module. */
(root=>{
'use strict';
const ANIMS={run:[0,1,2,3,4,5,6,7,8,9,10],jump:[11,12],crouch:[13,14,15],idle:[16,17]};
const CAT_X=190,FLOOR_Y=285,ACTION_X=310,CAT_HALF_WIDTH=24;
const OBSTACLE_ART={
 ground:{width:62,top:237,height:48},
 overhead:{width:80,top:141,height:102}
};
const smooth=(time,from,to)=>{
 const t=to<=from?1:Math.max(0,Math.min(1,(time-from)/(to-from)));
 return t*t*(3-2*t);
};
function obstacleX(obstacle,time,speed,offset=0){
 return ACTION_X+(obstacle.hitTimeMs+offset-time)*speed;
}
function friendCatFrameIndex(time){
 return Math.floor(Math.max(0,time)/260)%4;
}
function planTraversal(obstacle,speed,offset,previous){
 const crossing=obstacle.hitTimeMs+offset+(ACTION_X-CAT_X)/speed;
 const halfOverlap=(OBSTACLE_ART[obstacle.type].width/2+CAT_HALF_WIDTH)/speed;
 const enter=crossing-halfOverlap,exit=crossing+halfOverlap;
 const motion={action:obstacle.type==='ground'?'jump':'crouch',start:obstacle.passedAtMs,enter,crossing,exit,end:exit+145};
 if(previous&&previous.end>motion.start){
  // Use the gap between obstacles to lower one pose and start the next.
  const handoff=Math.max(previous.exit,Math.min(previous.end,(previous.exit+enter)/2));
  previous.end=handoff;
  motion.start=Math.max(motion.start,handoff);
 }
 motion.enter=Math.max(motion.enter,motion.start+32);
 motion.crossing=Math.max(motion.crossing,motion.enter);
 motion.exit=Math.max(motion.exit,motion.crossing);
 motion.end=motion.exit+145;
 return motion;
}
function traversalPose(motion,time){
 if(!motion||time<motion.start||time>=motion.end)return null;
 const amount=smooth(time,motion.start,motion.enter)*(1-smooth(time,motion.exit,motion.end));
 if(motion.action==='crouch')return {action:'crouch',lift:0,amount};
 const apex=smooth(time,motion.enter,motion.crossing)*(1-smooth(time,motion.crossing,motion.exit));
 return {action:'jump',lift:amount*(62+20*apex),amount};
}
function loadImage(src){
 return new Promise((resolve,reject)=>{
  const image=new Image();
  image.onload=()=>resolve(image);
  image.onerror=()=>reject(Error('猫猫素材加载失败：'+src));
  image.src=src;
 });
}
function removeBorderWhite(image){
 const canvas=document.createElement('canvas');
 canvas.width=image.width;canvas.height=image.height;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(image,0,0);
 const {width:w,height:h}=canvas,pixels=ctx.getImageData(0,0,w,h),data=pixels.data;
 const visited=new Uint8Array(w*h),queue=[];
 const push=index=>{if(!visited[index]){visited[index]=1;queue.push(index);}};
 for(let x=0;x<w;x++){push(x);push((h-1)*w+x);}
 for(let y=1;y<h-1;y++){push(y*w);push(y*w+w-1);}
 // Remove only border-connected white, preserving enclosed white eyes.
 while(queue.length){
  const index=queue.pop(),p=index*4;
  if(data[p+3]>=8&&(data[p]<225||data[p+1]<225||data[p+2]<225))continue;
  data[p]=data[p+1]=data[p+2]=data[p+3]=0;
  const x=index%w,y=Math.floor(index/w);
  if(x>0)push(index-1);
  if(x<w-1)push(index+1);
  if(y>0)push(index-w);
  if(y<h-1)push(index+w);
 }
 ctx.putImageData(pixels,0,0);
 return canvas;
}
function alphaMeta(canvas){
 const {width:w,height:h}=canvas,data=canvas.getContext('2d').getImageData(0,0,w,h).data;
 let minX=w,minY=h,maxX=-1,maxY=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(data[(y*w+x)*4+3]<=16)continue;
  minX=Math.min(minX,x);minY=Math.min(minY,y);
  maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);
 }
 if(maxX<0)throw Error('猫猫素材内容为空');
 const sh=maxY-minY+1,band=Math.max(2,Math.round(sh*.12));
 let sumX=0,count=0;
 for(let y=Math.max(minY,maxY-band+1);y<=maxY;y++)for(let x=minX;x<=maxX;x++){
  if(data[(y*w+x)*4+3]>16){sumX+=x+.5;count++;}
 }
 return {sx:minX,sy:minY,sw:maxX-minX+1,sh,footX:sumX/count};
}
class Scene{
 constructor(canvas){
  this.canvas=canvas;this.ctx=canvas.getContext('2d');
  this.ctx.imageSmoothingEnabled=false;
  this.frames=[];this.boxes={};this.loaded=false;
  this.animation='idle';this.animationTime=0;this.lastTime=null;this.state=null;
  this.traversals=[];this.passedCount=0;this.poseIds=new Set();
  this.songId='funny-pigs';
 }
 async load(){
  const [images,assets]=await Promise.all([
   Promise.all(Array.from({length:18},(_,i)=>loadImage(`cat${i}.png`))),
   Promise.all(['funny-pigs','roar','next-second'].map(async id=>[`bg-${id}`,await loadImage(`assets/bg-${id}.png`)]).concat(
   ['obstacle-ground','obstacle-overhead','judgment-pillar','heart-full','heart-empty']
     .map(async id=>[id,await loadImage(`assets/${id}.png`)])))
    .then(entries=>Promise.all([...entries,
     loadImage('assets/friend-cat-sheet.png').then(image=>['friend-cat-sheet',image])]))
  ]);
  this.assets=Object.fromEntries(assets);
  const frames=images.map(removeBorderWhite),metas=frames.map(alphaMeta);
  for(const [name,indexes] of Object.entries(ANIMS)){
   const group=indexes.map(i=>metas[i]);
   const sx=Math.min(...group.map(m=>m.sx)),sy=Math.min(...group.map(m=>m.sy));
   this.boxes[name]={sx,sy,sw:Math.max(...group.map(m=>m.sx+m.sw))-sx,
    sh:Math.max(...group.map(m=>m.sy+m.sh))-sy,footX:group.reduce((sum,m)=>sum+m.footX,0)/group.length};
  }
  this.scale=80/this.boxes.idle.sh;
  this.runScaleFix=this.boxes.idle.sh/this.boxes.run.sh*.9;
  this.frames=frames;this.frameBoxes=metas;this.loaded=true;
 }
 setSong(songId){this.songId=songId||'funny-pigs';}
 setState(state,speed,songId){
  this.state=state;this.speed=speed;if(songId)this.setSong(songId);
  if(state.phase==='ready'){
   this.traversals=[];this.poseIds.clear();this.passedCount=0;
  }else if(state.passedCount>this.passedCount){
   for(const obstacle of state.obstacles){
    if(obstacle.status!=='passed'||this.poseIds.has(obstacle.id)||!Number.isFinite(obstacle.passedAtMs))continue;
    this.poseIds.add(obstacle.id);
    this.traversals.push(planTraversal(obstacle,speed,state.offsetMs||0,this.traversals.at(-1)));
   }
   this.passedCount=state.passedCount;
  }
 }
 get traversalEndMs(){return this.traversals.at(-1)?.end??0;}
 poseAt(state){
  const time=state.musicTimeMs;
  for(let i=this.traversals.length-1;i>=0;i--){
   const pose=traversalPose(this.traversals[i],time);
   if(pose)return pose;
  }
  const {action,untilMs}=state.character;
  if(!['jump','crouch'].includes(action)||time>=untilMs||this.traversalEndMs>=untilMs)return null;
  const progress=Math.max(0,Math.min(1,1-(untilMs-time)/300));
  const amount=action==='jump'?Math.sin(Math.PI*progress):smooth(progress,0,.2)*(1-smooth(progress,.7,1));
  return {action,lift:action==='jump'?76*amount:0,amount};
 }
 render(now){
  const state=this.state;if(!state)return;
  const dt=this.lastTime===null?0:Math.max(0,Math.min((now-this.lastTime)/1000,.1));
  this.lastTime=now;
  const action=state.character.action;
  const active=['playing','paused'].includes(state.phase),pose=active?this.poseAt(state):null;
  const animation=active?(pose?.amount>.22?pose.action:'run'):'idle';
  if(animation!==this.animation){this.animation=animation;this.animationTime=0;}
  if(state.phase!=='paused'&&action!=='dead')this.animationTime+=dt;
  const list=ANIMS[animation],fps=animation==='run'?15:animation==='crouch'?10:4;
  const frame=animation==='jump'?(this.animationTime<.15?11:12):list[Math.floor(this.animationTime*fps)%list.length];
  this.drawStage(state);
  if(this.loaded)this.drawCat(frame,pose,action==='dead',state.lastHitAtMs);
  else{
   this.ctx.fillStyle='#e0e0ff';this.ctx.font='16px "Microsoft YaHei", sans-serif';
   this.ctx.fillText(this.error||'猫猫加载中…',24,330);
  }
 }
 drawCat(frame,pose,dead,lastHitAtMs){
  const x=CAT_X,lift=pose?.lift??0,footY=FLOOR_Y-lift;
  const ctx=this.ctx,isAction=['jump','crouch'].includes(this.animation);
  const box=isAction?this.frameBoxes[frame]:this.boxes[this.animation];
  const scale=isAction?72/box.sh:this.scale*(this.animation==='run'?this.runScaleFix:1);
  const heightScale=pose?.action==='crouch'?1-.53*pose.amount:1;
  const hitAge=Number.isFinite(lastHitAtMs)?this.state.musicTimeMs-lastHitAtMs:Infinity;
  const flashing=hitAge>=0&&hitAge<500&&Math.floor(hitAge/80)%2===0;
  ctx.save();
  ctx.fillStyle=`rgba(38,25,22,${.43-lift*.003})`;
  ctx.beginPath();ctx.ellipse(x,FLOOR_Y,27-lift*.1,5,0,0,Math.PI*2);ctx.fill();
  if(this.animation==='run'&&!pose){
   ctx.strokeStyle='rgba(0,210,255,.4)';ctx.lineWidth=2;ctx.lineCap='round';
   for(let i=0;i<2;i++){
    const lx=x-20-i*15,ly=footY-20-i*15;
    ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(lx-20-i*10,ly);ctx.stroke();
   }
  }
  ctx.translate(x,footY);ctx.rotate(this.animation==='run'?-.05:0);
  ctx.shadowBlur=flashing?18:8;ctx.shadowColor=dead||flashing?'#f36f76':'rgba(255,255,255,.7)';
  if(flashing)ctx.globalAlpha=.5;
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(this.frames[frame],box.sx,box.sy,box.sw,box.sh,
   -(box.footX-box.sx)*scale,-box.sh*scale*heightScale,box.sw*scale,box.sh*scale*heightScale);
  ctx.restore();
 }
 drawStage(state){
  const ctx=this.ctx,time=state.musicTimeMs,speed=this.speed||.24;
  ctx.imageSmoothingEnabled=false;
  if(!this.assets){ctx.fillStyle='#18201d';ctx.fillRect(0,0,1000,360);return;}
  const bg=this.assets?.[`bg-${this.songId}`];
  if(bg){const scroll=(time*speed*.35)%1000;ctx.drawImage(bg,-scroll,0);ctx.drawImage(bg,1000-scroll,0);}
  else{ctx.fillStyle='#18201d';ctx.fillRect(0,0,1000,360);}
  const pillar=this.assets?.['judgment-pillar'],sceneryScroll=(time*speed*.35)%1000;
  if(pillar){
   ctx.drawImage(pillar,600-sceneryScroll,-15,64,300);
   ctx.drawImage(pillar,1600-sceneryScroll,-15,64,300);
  }
  ctx.fillStyle='rgba(255,255,255,.75)';
  ctx.fillRect(ACTION_X,178,3,114);
  ctx.fillStyle='rgba(255,255,255,.85)';
  ctx.fillRect(ACTION_X-5,174,13,3);
  const duration=state.durationMs,remaining=duration-time;
  let friendX=null;
  if(this.assets?.['friend-cat-sheet']&&(remaining<=3000||state.ending?.kind==='clear')){
   const progress=Math.max(0,Math.min(1,(3000-remaining)/3000));
   friendX=1000-progress*700;
   if(state.ending?.kind==='clear')friendX=300;
   const sheet=this.assets['friend-cat-sheet'],frame=friendCatFrameIndex(time);
   ctx.drawImage(sheet,frame*135,0,135,152,friendX,183,90,102);
  }
  if(state.ending?.kind==='clear'&&friendX!==null){
   ctx.drawImage(this.assets['heart-full'],245,115,28,24);
   ctx.font='bold 16px "Microsoft YaHei", sans-serif';ctx.fillStyle='#fff1be';
   ctx.fillText('找到好朋友啦！',268,108);
  }
  for(const obstacle of state.obstacles){
   const x=obstacleX(obstacle,time,speed,state.offsetMs||0);
   if(x< -60||x>1060)continue;
   const art=OBSTACLE_ART[obstacle.type];
   ctx.save();
   ctx.globalAlpha=obstacle.status==='missed'?.65:1;
   ctx.drawImage(this.assets[`obstacle-${obstacle.type}`],x-art.width/2,art.top,art.width,art.height);
   ctx.restore();
   if(obstacle.status!=='pending'||x<ACTION_X-42)continue;
   ctx.fillStyle='#fff';ctx.font='bold 14px "Microsoft YaHei", sans-serif';ctx.textAlign='center';
   ctx.fillText(obstacle.type==='ground'?'↑ 跳':'↓ 蹲',x,obstacle.type==='ground'?315:321);
   ctx.textAlign='left';
  }
 }
}
const api=Object.freeze({Scene,obstacleX,planTraversal,traversalPose,friendCatFrameIndex});
if(typeof module!=='undefined')module.exports=api;
else root.MihayouCatScene=api;
})(typeof window==='undefined'?globalThis:window);
