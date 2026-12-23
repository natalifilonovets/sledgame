'use strict';
globalThis.Road = (() => {
const names=['Lantern Lane','Frozen Canal','Clock Square'];
const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
const ease=t=>clamp(t)**2*(3-2*clamp(t));
const stopLength=1.55;
const isFruit=o=>o.kind==='fruit'||o.kind==='gold';
const isPower=o=>o.kind==='shield'||o.kind==='magnet';
const friends=[0,1,3,5,4,0,3,1,4,5];
const animals=['bunny','bear','penguin','raccoon','squirrel','fawn'];
const riderSpeed=.64,lead=3.1,clearance=.72,hitWidth=.62;
const accelerationTime=1.12;
const veerTime=.44,veerDistance=1.2;
const swerve=(rider,back=0,rate=1)=>rider.veer*ease((rider.veerAge-back/(riderSpeed*rate))/veerTime);
function route({houses,speed}) {
  const rate={Slow:.78,Normal:1,Fast:1.2}[speed];
  let animal=0;
  return Array.from({length:houses},(_,i)=>{
    const district=Math.floor(3*i/houses);
    const length=12+(i*3+i%3)%6;
    const side=([-1,1,1,-1,1,-1,-1,1])[i%8];
    const facade=[0,1,2,3,5,4][(i+(district===2 && i%6<4?4:0))%6];
    const items=[];
    const riders=[];
    // 'at' is the meeting point at cruising speed. Leave the suggested lane open.
    const meet=(at,lane,safe)=>riders.push({animal:animals[animal++%animals.length],at,lane,safe});
    const put=(kind,at,lane,high=false)=>items.push({kind,at,lane,high});
    // A unit is one second at normal speed. The last four are always clear.
    const end=length-4.1;
    const fruit=(at,lane,high=false,gold=false)=>put(gold?'gold':'fruit',at,lane,high);
    if(i===0){
      meet(3.3,0,-1);
      [1,1.9,2.8,4.4,5.3,6.6,7.6].forEach((t,j)=>fruit(t,j<3?-1:j<5?0:1));
    }else if(i===1){
      put('drift',4,0);
      meet(8.15,0,1);
      [1,2,3,4,5.6,7,8.5].forEach((t,j)=>fruit(t,j>4?1:0,j===3,j===3));
    }else if(i===2){
      meet(5.85,1,0);
      [1,2,3.8,5.4,6.6,8.8].forEach((t,j)=>fruit(t,j<=1?1:j===2?0:-1));
    }else{
      const flip=i%2?1:-1;
      const obstacle=['snowman','bench','sled'][i%3];
      const jump=i%3!==1;
      const later=end-1.1;
      if(!jump){
        put(obstacle,3.25,0);
        meet(3.25,-flip,flip);
        meet(later,flip,-flip);
      }else if(i===3){
        put(obstacle,3.25,0);
        meet(6.6,-flip,flip);
      }else if(i%4===2){
        put(obstacle,3.25,0);
        meet(later,0,-flip);
      }else meet(3.25,0,flip);
      if(jump)put('drift',later,flip);
      if(!jump)put('sled',later,0);
      fruit(1,0); fruit(2.35,flip); fruit(3.35,flip);
      if(jump) {
        fruit(3.35,-flip);fruit(later-.86,flip);
        fruit(later,flip,true,true);fruit(later,-flip);fruit(end,flip);
      }else{
        fruit(4.65,0); fruit(later-.7,-flip); fruit(later,-flip); fruit(end,-flip,false,true);
      }
    }
    if(i===0)put('magnet',3.6,-1);
    else if(i===1)put('shield',2.5,-1);
    else if(i===2)put('magnet',4.6,1);
    else put(i%2?'shield':'magnet',1.65,i%2?0:-1);
    const market={at:length-5.1,side:district===1?-1:-side};
    return {i,address:i+1,district,side,facade,friend:friends[i%friends.length],length,rate,market,riders,
      rink:i===Math.ceil(houses/3),items:items.sort((a,b)=>a.at-b.at)};
  });
}
class Ride {
  constructor(stage,auto) {
    this.riders=stage.riders.map(r=>({...r,z:r.at+clearance+lead*riderSpeed,active:false,met:false,veer:0,veerAge:0}));
    Object.assign(this,{stage,auto,pos:0,lane:0,to:0,from:0,turn:1,jumpAge:1,height:0,
      brake:false,guard:0,slow:0,held:0,score:0,perfect:false,steered:false,parked:false,
      trail:[],puffs:[],age:0,speed:0,passed:null,shield:false,magnet:0,goldValue:3});
  }
  get left(){return this.stage.length-this.pos}
  get shopDistance(){return this.stage.market.at-this.pos}
  get approach(){return this.left<=4}
  get zone(){return this.left<=stopLength && this.left>0}
  get assisted(){return this.auto||!!this.passed}
  get aligned(){return Math.abs(this.lane-this.stage.side)<.28}
  get oncoming(){return this.riders.find(r=>r.active&&!r.met)}
  get needsDodge(){
    const r=this.oncoming;
    if(!r)return false;
    return Math.abs(this.lane-r.lane)<hitWidth||this.stage.items.some(o=>
      !isFruit(o)&&!isPower(o)&&Math.abs(o.at-r.at)<.1&&Math.abs(o.lane-this.lane)<.5);
  }
  attracts(o){return this.magnet>0&&!o.high&&isFruit(o)}
  passHouse(){
    // Keep this lesson slot. Only the physical address and the road ahead change.
    const s=this.stage;
    this.passed={...s};
    s.length+=5.6;s.side*=-1;s.address++;
    s.facade=(s.facade+3)%6;s.friend=friends[(s.i+3)%friends.length];
    this.held=0;this.brake=false;
  }
  steer(d) {
    if(this.parked || this.perfect || (this.assisted && this.approach))return;
    const dest=clamp(Math.round(this.to)+d,-1,1);
    if(dest===this.to)return;
    this.from=this.lane;this.to=dest;this.turn=0;this.steered=true;
  }
  jump(){
    if(this.parked||this.jumpAge<.8||this.approach||this.slow>accelerationTime)return false;
    this.jumpAge=0;this.steered=true;return true;
  }
  burst(n) {
    for(let i=0;i<n;i++)this.puffs.push({a:0,dir:Math.random()*2-1,v:.2+Math.random(),lane:this.lane});
  }
  impact(emit,animal=false){
    if(this.guard)return;
    this.burst(50);
    if(this.shield){
      this.shield=false;this.guard=.8;emit('block');
    }else{
      this.slow=accelerationTime+(animal?.85:.33);this.guard=2;this.speed=0;
      if(animal){this.jumpAge=1;this.height=0}
      emit('bump');
    }
  }
  moveRiders(dt,emit){
    for(const rider of this.riders){
      if(this.pos<rider.at-lead||rider.z<this.pos-1.4)continue;
      if(!rider.active){rider.active=true;emit('bell')}
      // On contact, turn across the road before continuing past the player.
      if(rider.veer){
        rider.veerAge+=dt;
        // Keep moving outwards if the player steers into the same escape lane.
        const side=Math.sign(rider.veer);
        const room=veerDistance+side*(this.lane-rider.lane);
        rider.veer=side*Math.max(Math.abs(rider.veer),room);
      }
      rider.z-=dt*riderSpeed*this.stage.rate*(rider.veer?ease(rider.veerAge/veerTime):1);
      const gap=rider.z-this.pos;
      if(rider.met||gap>clearance)continue;
      // A late lane change can still cause a hit until the sleds pass.
      if(gap<-.12){
        rider.met=true;emit('pass');
      }else if(Math.abs(this.lane-rider.lane)<hitWidth){
        rider.met=true;
        rider.veer=veerDistance*(rider.lane||-this.to||-Math.sign(this.lane)||rider.safe);
        this.impact(emit,true);
      }
    }
  }
  tick(dt,emit){
    if(this.parked)return;
    this.age+=dt;
    this.guard=Math.max(0,this.guard-dt);
    this.slow=Math.max(0,this.slow-dt);
    this.magnet=Math.max(0,this.magnet-dt);
    if(this.assisted&&this.approach) {
      this.lane+=(this.stage.side-this.lane)*Math.min(1,dt*3);
      this.from=this.to=this.lane;this.turn=1;
    }else{
      this.turn=clamp(this.turn+dt/.25);
      this.lane=this.from+(this.to-this.from)*ease(this.turn);
    }
    const before=this.jumpAge;
    this.jumpAge+=dt;
    this.height=this.jumpAge>=.8?0:Math.sin(Math.PI*this.jumpAge/.8);
    if(before<.8&&this.jumpAge>=.8){this.burst(16);emit('land')}
    const braking=this.assisted?this.zone:this.brake||this.perfect;
    this.held=braking&&this.zone&&this.aligned?this.held+dt:0;
    if(!this.assisted&&this.held>=.32)this.perfect=true;
    const rate=1+(this.stage.rate-1)*ease((this.left-4)/1.4);
    const recovery=ease(1-this.slow/accelerationTime);
    this.speed=rate*recovery*(braking?(this.zone?.45+.38*this.left/stopLength:.72):1);
    this.pos+=dt*this.speed;
    this.moveRiders(dt,emit);
    if(this.height<.06&&this.speed>0){
      this.trail.push({pos:this.pos,lane:this.lane});
      if(Math.random()<dt*40)this.burst(1);
    }
    this.trail=this.trail.filter(t=>this.pos-t.pos<.81);
    this.puffs=this.puffs.filter(p=>(p.a+=dt)<.55);
    for(const obj of this.stage.items){
      if(obj.done||this.pos<obj.at)continue;
      obj.done=true;
      if(!this.attracts(obj)&&Math.abs(this.lane-obj.lane)>.48)continue;
      if(isPower(obj)){
        if(this.height<.85){
          if(obj.kind==='shield')this.shield=true;
          else this.magnet=5;
          emit(obj.kind);
        }
      }else if(isFruit(obj)){
        if(obj.high?this.height>.4:this.height<.85){
          const value=obj.kind==='gold'?this.goldValue:1;
          this.score+=value;emit('pickup',value);
        }
      }else if(obj.kind!=='drift'||this.height<.31)this.impact(emit);
    }
    if(this.left<=0){
      if(!this.assisted&&!this.perfect){
        this.passHouse();emit('miss');return;
      }
      this.parked=true;
      if(this.perfect){this.score+=2;emit('pickup',2)}
      emit('arrive');
    }
  }
}
return {Ride,route,clamp,ease,names,stopLength,isPower,isFruit,animals,clearance,swerve};
})();
