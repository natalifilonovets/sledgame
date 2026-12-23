'use strict';
// The ice uses unit coordinates so a resize never moves a star relative to the skaters.
globalThis.Rink=class {
  constructor(rate){
    this.duration=11/rate;this.left=this.duration;this.ready=1.25;
    this.x=.5;this.y=.75;this.vx=this.vy=0;
    this.keys=new Set();this.target=null;this.tracks=[];
    this.stars=[[.18,.77],[.25,.22],[.5,.46],[.75,.22],[.82,.77]]
      .map(([x,y])=>({x,y,taken:false,flash:0}));
    this.count=0;this.finished=false;this.outro=0;
  }
  aim(x,y){
    this.target={x:Road.clamp(x),y:Road.clamp(y)};
  }
  clear(){
    this.keys.clear();this.target=null;
  }
  tick(dt,onStar){
    for(const star of this.stars)star.flash=Math.max(0,star.flash-dt);
    if(this.finished){this.outro+=dt;return}
    const down=k=>this.keys.has(k);
    let dx=down('right')-down('left'),dy=down('down')-down('up');
    if(dx||dy)this.target=null;
    if(this.ready>0&&!this.target&&!dx&&!dy){this.ready-=dt;return}
    this.ready=0;
    if(this.target){dx=this.target.x-this.x;dy=this.target.y-this.y}
    const len=Math.hypot(dx,dy);
    // Short taps glide to a point. Arrow keys accelerate and coast on release.
    const speed=Math.min(6,.66/(len||1));
    const response=1-Math.exp(-dt*(this.target?10:len?8:5));
    this.vx+=(dx*speed-this.vx)*response;
    this.vy+=(dy*speed-this.vy)*response;
    this.x=Road.clamp(this.x+dt*this.vx,.05,.95);
    this.y=Road.clamp(this.y+dt*this.vy,.08,.92);
    this.tracks.push({x:this.x,y:this.y,time:this.left});
    while(this.tracks.length&&this.tracks[0].time-this.left>.9)this.tracks.shift();
    for(const star of this.stars){
      if(star.taken||Math.hypot((star.x-this.x)/.095,(star.y-this.y)/.14)>1)continue;
      star.taken=true;star.flash=.55;this.count++;onStar(2);
    }
    this.left=Math.max(0,this.left-dt);
    this.finished=this.left===0||this.count===this.stars.length;
  }
};
