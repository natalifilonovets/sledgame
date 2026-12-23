'use strict';
globalThis.Scene=(()=>{
const {clamp,ease}=Road,pi=Math.PI,TAU=2*pi;
const images={},sizes={};
const sources=['sky','square','window','fruit','gold','crate','snowman','bench','sled','fir','lamp','drift','clock','skaters','bridge','branch','tree','fence',
  ...Array.from({length:6},(_,i)=>'house'+i),...Array.from({length:6},(_,i)=>'friend'+i),
  'hero/left',...Gear.sleds.flatMap(({art})=>['ride','right','jump','stop','give'].map(s=>art+'/'+s)),
  ...Road.animals.map(name=>'riders/'+name),
  ...['shop','magnet','shield','star','rug','lantern'].map(name=>'market/'+name)];
const ready=Promise.all(sources.map(key=>new Promise((resolve,reject)=>{
  const im=images[key]=new Image();
  im.onload=()=>{sizes[key]=im.width/im.height;resolve()};
  im.onerror=()=>reject(new Error('Missing asset: '+key));
  im.src='assets/'+key+'.webp';
})));
const world=document.getElementById('world'),snow=document.getElementById('flakes');
const c=world.getContext('2d',{alpha:false}),f=snow.getContext('2d');
let W,H,mobile,T,still,hit={},grain;
const specks=Array.from({length:180},()=>[Math.random(),Math.random(),Math.random()]);
function resize(){
  const dpi=Math.min(2,window.devicePixelRatio||1);
  if(W===world.clientWidth&&H===world.clientHeight&&world.width===Math.floor(W*dpi))return;
  W=world.clientWidth;H=world.clientHeight;mobile=W/H<.93;
  for(const canvas of [world,snow]){
    canvas.width=W*dpi;canvas.height=H*dpi;
    canvas.getContext('2d').setTransform(dpi,0,0,dpi,0,0);
  }
  const tile=document.createElement('canvas');tile.width=320;tile.height=320;
  const g=tile.getContext('2d');
  for(let i=0;i<9100;i++){
    g.fillStyle=Math.random()>.5?'#ffffff30':'#4a54aa13';
    g.fillRect(Math.random()*320,Math.random()*320,1+Math.random()*5,Math.random()*1.7);
  }
  grain=c.createPattern(tile,'repeat');
}
function sprite(key,x,y,h,mirror=false){
  const w=h*sizes[key];
  // Local coordinates can be negative after translating to the rider's feet.
  if(h<1||x+w/2<0||x-w/2>W||y-h>H)return;
  if(mirror){c.save();c.translate(x,y);c.scale(-1,1);c.drawImage(images[key],-w/2,-h,w,h);c.restore()}
  else c.drawImage(images[key],x-w/2,y-h,w,h);
}
function faded(alpha,draw){
  if(alpha<=0)return;
  c.save();c.globalAlpha*=clamp(alpha);draw();c.restore();
}
function ellipse(x,y,rx,ry,color){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=color;c.fill();
}
// Reuse the soft light texture for lamps, garlands and contact shadows.
const glows=new Map();
function haze(x,y,rx,ry,color='#ffbd48b0'){
  if(rx<=0||ry<=0||x+rx<0||x-rx>W||y+ry<0||y-ry>H)return;
  let tile=glows.get(color);
  if(!tile){
    tile=document.createElement('canvas');tile.width=tile.height=96;
    const brush=tile.getContext('2d');
    const clear=color.startsWith('#')?color.slice(0,7)+'00':color.slice(0,color.lastIndexOf(','))+',0)';
    const a=brush.createRadialGradient(48,48,0,48,48,48);
    a.addColorStop(0,color);a.addColorStop(1,clear);
    brush.fillStyle=a;brush.fillRect(0,0,96,96);
    if(color.startsWith('#'))glows.set(color,tile);
  }
  c.drawImage(tile,x-rx,y-ry,rx*2,ry*2);
}
function line(points,color,width=2){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.stroke();
}
function star(x,y,r,color='#ffdc73'){
  c.beginPath();
  for(let i=0;i<10;i++){let a=pi*i/5,r1=i%2?r*.44:r;c.lineTo(x+Math.sin(a)*r1,y-Math.cos(a)*r1)}
  c.closePath();c.fillStyle=color;c.fill();
}
const iceCrystal=new Path2D('M0 0V-10M-3 -7L0 -4 3 -7');
function crystal(x,y,r){
  c.save();c.translate(x,y);c.scale(r/10,r/10);
  c.strokeStyle='#f1ffff';c.lineWidth=1.7;
  for(let j=0;j<6;j++){c.stroke(iceCrystal);c.rotate(pi/3)}
  c.restore();
}
function frostShield(h){
  c.save();c.translate(0,-.46*h);c.scale(h*.61,h*.61);
  const glass=c.createRadialGradient(0,0,.56,0,0,1);
  glass.addColorStop(0,'#a3edff00');glass.addColorStop(.65,'#99edff21');
  glass.addColorStop(.9,'#47d6ff66');glass.addColorStop(1,'#deffffc7');
  ellipse(0,0,1,1,glass);
  c.lineWidth=.012;c.strokeStyle='#ddffff';c.stroke();
  c.lineCap='round';
  for(const [start,end,width] of [[3.59,4.22,.05],[4.33,4.41,.033],[.56,1.22,.024]]){
    c.beginPath();c.arc(0,0,.94,start,end);c.strokeStyle='#ffffffe3';c.lineWidth=width;c.stroke();
  }
  for(let j=0;j<4;j++){
    const a=j*pi*.5+T*.4;
    crystal(.965*Math.cos(a),.965*Math.sin(a),.078);
  }
  c.restore();
}
function glow(x,y,r,color='#fff0a4'){
  haze(x,y,r*4,r*4,'#ffb93dba');ellipse(x,y,r,r,color);
}
function sky(horizon,pan=0){
  const w=Math.max(W*1.07,horizon*2.35);
  c.drawImage(images.sky,(W-w)/2+pan,(horizon-w*.428),w,w/2);
  const gradient=c.createLinearGradient(0,horizon,0,H);
  gradient.addColorStop(0,'#bccafb00');gradient.addColorStop(.095,'#bccafb');gradient.addColorStop(.45,'#cbd7ff');gradient.addColorStop(1,'#899edd');
  c.fillStyle=gradient;c.fillRect(0,horizon,W,H);
  c.fillStyle=grain;c.fillRect(0,horizon,W,H);
}
function flakes(time,reduce,cover){
  f.clearRect(0,0,W,H);
  if(reduce)return;
  for(const [a,b,d] of specks){
    const y=(b*H+time*(12+d*34))%(H+10);
    const x=(a*W+Math.sin(b*50+time*.57)*18+W) % W;
    if(cover&&x<W*.5&&y<H*.47&&!mobile)continue;
    f.fillStyle='rgba(255,255,255,'+(.24+.57*d)+')';f.beginPath();
    f.arc(x,y,(.4+d*d*1.84)*(mobile?.8:1),0,TAU);f.fill();
  }
}
function streetLamp(x,y,h,power=1){
  haze(x,y,h*.85,h*.24,'#ffe0917a');
  sprite('lamp',x,y,h);
  faded(power,()=>haze(x,y-h*.78,h*.42,h*.46,'#ffb740b0'));
}
function boughs(scale=1){
  let h=Math.min(H*.23,W*.16)*scale;
  sprite('branch',h*.39,h*.86,h);
  sprite('branch',W-h*.39,h*.86,h,true);
}
function lights(x,y,h,pct=1){
  const route=[[.22,-.25],[.22,-.53],[-.2,-.53],[-.2,-.25],[-.42,-.25],[-.42,-.58],[0,-.965],[.42,-.58],[.42,-.21]];
  for(let i=0;i<8;i++){
    for(let k=0;k<6;k++){
      if((6*i+k)/48>=pct)return;
      const a=route[i],b=route[i+1];
      glow(x+h*(a[0]+(b[0]-a[0])*k/6),y+h*(a[1]+(b[1]-a[1])*k/6),Math.max(1.05,h*.009),['#fff9c7','#ffcf54','#ff9777'][k%3]);
    }
  }
}
function cottage(stage,x,y,h,lit=false,target=false){
  haze(x,y,h*.64,h*.1,'#404a92b5');
  sprite('house'+stage.facade,x,y,h);
  if(lit)lights(x,y,h);
  if(target){
    const w=h*.16;
    haze(x,y-h*.27,h*.39,h*.34,'#ffa22cb3');
    sprite('friend'+stage.friend,x+Math.sin(T*5)*w*.04,y-h*.16,w*1.37);
    c.fillStyle='#653326';c.fillRect(x-w,y-h*.16,2*w,h*.03);
    c.save();c.translate(x,y-h*.61);
    c.beginPath();c.roundRect(-h*.122,-h*.079,h*.244,h*.158,h*.032);
    c.fillStyle='#123f50';c.strokeStyle='#ffdf94';c.lineWidth=h*.012;c.fill();c.stroke();
    c.fillStyle='#fff6cd';c.font='950 '+Math.max(11,h*.1)+'px Nunito';c.textAlign='center';
    c.fillText(stage.address,0,h*.035);c.restore();
  }
}
function pine(x,y,h,lit,decor){
  sprite('tree',x,y,h);
  if(!lit)return;
  for(let i=0;i<5;i++){
    const r=(.112+i*.05)*h;
    for(let j=0;j<=10;j++){
      const dx=j/5-1,yy=y-h*(.77-i*.14)+Math.cos(dx*1.55)*h*.043;
      glow(x+dx*r,yy,h*.009,j%3?'#fff5b6':'#ffb038');
    }
  }
  for(let j=0;j<decor;j++){
    const i=j%6, dx=[-.5,.6,-.25,-.6,.38,.76][i]*(Math.floor(j/6)%2?-1:1);
    const yy=y-h*(.74-i*.104-Math.floor(j/12)*.05);
    for(let k=0;k<3;k++)sprite('fruit',x+h*(dx*(.105+i*.047)+(k-1)*.045),yy+Math.sin(k*2)*h*.02,h*.046);
  }
  haze(x,y-h*.98,h*.17,h*.17,'#ffce67d0');star(x,y-h*.98,h*.072);
}
// Sample narrow strips of the embroidery at their actual road depth.
function rug(projection,d,side,gap,active){
  const fabric=images['market/rug'],end=Road.stopLength;
  const far=projection(d,side),near=projection(d-end,side);
  const half=gap*.59;
  c.beginPath();
  for(const l of [-1,1]){
    const a=l<0?near:far,b=l<0?far:near;
    c.lineTo(a.x+l*half*a.k,a.y+2);c.lineTo(b.x+l*half*b.k,b.y+2);
  }
  c.fillStyle='#343f762e';c.fill();
  const slices=clamp(Math.ceil((near.y-far.y)/2),20,160);
  let p=far;
  for(let i=0;i<slices&&p.y<=H;i++){
    const q=projection(d-end*(i+1)/slices,side);
    if(q.y<=p.y)break;
    const w=half*(p.k+q.k);
    c.drawImage(fabric,0,i*fabric.height/slices,fabric.width,fabric.height/slices,
      (p.x+q.x-w)/2,p.y,w,q.y-p.y+.6);
    p=q;
  }
  for(const l of [-1,1]){
    const x=far.x+l*gap*.69*far.k,h=gap*far.k*.54;
    haze(x,far.y,h*.64,h*.14,'#53346094');
    sprite('market/lantern',x,far.y,h);
    haze(x,far.y-h*.63,h*.7,h*.76,active?'#ffbd3af0':'#ffa33175');
  }
}
function roadScene(g){
  const r=g.ride,s=r.stage,near=g.state==='parking',zoom=near?ease(g.phase/.85):0;
  const horizon=H*(mobile?.345:.37),base=H*(mobile?.778:.825);
  const size=Math.min(H,W*1.2),gap=Math.min(W*.259,H*.318),laneW=gap*1.68;
  const bend=still?0:Math.min(W*.076,H*.138)*Math.sin(r.pos*.52+s.i*1.6);
  const district=s.district,transition=s.i&&g.route[s.i-1].district!==district?ease(r.pos/3):1;
  const ice=district===1?transition:district===2?1-transition:0;
  const square=district===2?transition:0;
  const focal=1+zoom*.4;
  function projection(d,l=0){
    const k=1/(1+Math.max(-.8,d)*.63);
    return {k,y:horizon+(base-horizon)*k,x:W/2+bend*(1-k)**2+gap*l*k};
  }
  c.save();
  c.translate(W/2,H/2);c.scale(focal,focal);c.translate(-W/2-zoom*s.side*gap*.86,-H/2);
  sky(horizon,bend*.14);
  const center=projection(8).x;
  faded(square,()=>{
    sprite('clock',center-size*.143,horizon+size*.026,size*.287);
    pine(center+size*.095,horizon+size*.06,size*.33,false,0);
  });
  faded(ice,()=>{
    const grd=c.createLinearGradient(0,horizon,0,H);
    grd.addColorStop(0,'#708ad0');grd.addColorStop(.5,'#75b4de');grd.addColorStop(1,'#657dc6');c.fillStyle=grd;
    c.fillRect(W*.49,horizon,W*.51,H);
    for(let i=0;i<60;i++)c.fillStyle='#d3eeff85',c.fillRect(W*(.5+(i*.317)% .5),horizon+(H-horizon)*(i*.371%1),W*.08,1.3);
    sprite('bridge',W*.829,horizon+size*.075,Math.min(W*.16,size*.152));
  });
  // Snow banks share the projection used by pickups, obstacles and runner tracks.
  function ribbon(width,color) {
    c.beginPath();
    for(let side of [-1,1]){
      for(let j=0;j<=48;j++){
        const k=.01+(side<0?j:48-j)*.05;
        c.lineTo(W/2+bend*(1-k)**2+side*width*k,horizon+(base-horizon)*k);
      }
    }
    c.fillStyle=color;c.fill();
  }
  ribbon(laneW*1.15,'#879cda');
  ribbon(laneW*1.11,'#e1e9ff');
  const snowbank=c.createLinearGradient(0,horizon,0,H);
  snowbank.addColorStop(0,'#b1bde8');snowbank.addColorStop(.5,'#e2e8ff');snowbank.addColorStop(1,'#b2bfea');
  ribbon(laneW,snowbank);
  c.fillStyle=grain;c.fillRect(0,horizon,W,H-horizon);
  haze(center,horizon,size*.24,size*.087,'#ffecdb77');
  for(let j=0;j<68;j++){
    const v=(j*.153-r.pos%10+10)%10,p=projection(v),side=j%2?1:-1;
    const dx=laneW*(1.027+.026*Math.sin(j));
    ellipse(p.x+side*dx*p.k,p.y,p.k*gap*.145,p.k*size*.013,'#e6ecff');
    if(j%3===0)ellipse(p.x+Math.cos(j*7)*gap*p.k*1.45,p.y,p.k*gap*.13,p.k*size*.003,'#778ac233');
  }
  hit={};
  const pieces=[];
  function layer(d,draw){pieces.push({d,draw})}
  for(let side of [-1,1]) {
    for(let j=-1;j<19;j++){
      const d=j*1.48-r.pos+(side===1?.83:.2);
      if(d<-.69||d>10)continue;
      if(side===s.side && Math.abs(r.left-d)<1.9)continue;
      if(side===s.market.side&&Math.abs(r.shopDistance-d)<2.1)continue;
      if(r.passed&&side===r.passed.side&&Math.abs(r.passed.length-r.pos-d)<1.9)continue;
      const p=projection(d),k=p.k,unit=size*k;
      const n=j+30+side;
      const bank=p.x+side*laneW*k;
      const x=bank+side*unit*(mobile?.24:.325);
      layer(d,()=>{
        if(ice>.45&&side>0){
          if(n%2){
            const sx=bank+unit*(.18+.055*Math.sin(T*.75+j));
            sprite('skaters',sx,p.y,unit*.235);
            haze(sx,p.y,unit*.18,unit*.035,'#304d9da0');
          }
        }else if(n%3===0){
          sprite('fir',x,p.y,unit*.93);
        }else{
          const past=g.route[s.i-1];
          const isPast=past&&d<2&&r.pos<3&&past.side===side&&j===0;
          const house=isPast?past:{facade:square>.5?4+n%2:(n+s.i)%6};
          cottage(house,x,p.y,unit*.65,isPast);
          if(n%2===0)for(let q=0;q<4;q++){
            const t=(T*.4+.25*q)%1;
            ellipse(x+unit*(-.17+t*.065),p.y-unit*(.56+.21*t),unit*(.012+t*.039),unit*(.02+t*.02),'rgba(240,239,255,'+.32*(1-t)+')');
          }
          if(district===0)sprite('fence',bank+side*unit*.12,p.y+unit*.035,unit*.14);
        }
        if(n%2===0){
          const lx=bank+side*.035*unit;
          if(ice&&side>0)faded(ice,()=>haze(lx,p.y+unit*.17,unit*.042,unit*.25,'#ffdf95ca'));
          streetLamp(lx,p.y+.04*unit,.48*unit);
        }
      });
    }
  }
  // Leave the roadway open. The shop itself is also a pointer target.
  if(r.shopDistance<7&&r.shopDistance>-.7){
    const d=r.shopDistance;
    layer(d,()=>faded(ease((d+.7)/.46),()=>{
      const p=projection(d),h=size*.79*p.k;
      const dx=(laneW+size*.287)*p.k;
      const x=p.x+s.market.side*dx;
      haze(x,p.y,h*.67,h*.105,'#394580af');
      sprite('market/shop',x,p.y,h);
      haze(x,p.y-h*.28,h*.32,h*.26,'#ffc65a73');
      if(!near)hit.market={x,y:p.y,w:h*sizes['market/shop'],h};
    }));
  }
  for(const house of [s,r.passed]){
    if(!house)continue;
    const d=house.length-r.pos;
    if(d>7||d<-.78)continue;
    layer(d,()=>faded(ease((d+.78)/.35),()=>{
      const p=projection(d),k=p.k,h=size*.76*k;
      const dx=Math.min(W*.38,(laneW+size*.235)*k)+Math.max(0,-d)*W*.66;
      cottage(house,p.x+house.side*dx,p.y,h,false,true);
      rug(projection,d,house.side,gap,r.zone&&house===s);
    }));
  }
  for(const rider of r.riders){
    const d=rider.z-r.pos;
    if(!rider.active||d< -1.05)continue;
    const swerve=Road.swerve(rider);
    const lane=rider.lane+swerve;
    const p=projection(d,lane),h=size*.276*p.k;
    // Let the runners slide out of the foreground after they pass the camera.
    const y=p.y+Math.max(0,-d-.68)*size*1.35;
    layer(d,()=>faded(ease((6-d)/.85)*ease((1.05+d)/.24),()=>{
      const direction=lane<0?-1:1;
      const bank=still?0:Math.sin(5.5*T+rider.at)*.035+Math.sin(swerve*pi)*.18;
      haze(p.x,y,h*.55,h*.09,'#263869c0');
      for(const side of [-1,1]){
        const trail=[];
        for(let i=0;i<8;i++){
          const back=d+.14*i,q=projection(back,rider.lane+Road.swerve(rider,.14*i,s.rate));
          trail.push([q.x+side*size*.052*q.k,q.y]);
        }
        line(trail,'#7083b879',h*.026);line(trail,'#fff9',h*.011);
      }
      c.save();c.translate(p.x,y);c.rotate(bank);
      // The scarves extend on one side. Keep the two runners centered in the lane.
      sprite('riders/'+rider.animal,-direction*h*.105,0,h,direction<0);
      c.restore();
      if(!still)for(let i=0;i<12;i++){
        const t=(T*2+i*.213)%1,side=i%2?1:-1;
        const x=p.x+side*h*(.22+t*.25);
        ellipse(x,y-h*(.035+.16*t+.045*Math.sin(i)),h*(.012+t*.028),h*.018,'rgba(255,255,255,'+.84*(1-t)+')');
      }
    }));
  }
  for(const o of s.items){
    const d=o.at-r.pos;
    const power=Road.isPower(o),fruit=Road.isFruit(o)||power;
    if(d>6.2||d<-.54||o.done&&fruit)continue;
    const pull=r.attracts(o)&&r.height<.85?ease(1-d/1.45):0;
    const lane=o.lane+(r.lane-o.lane)*pull;
    const p=projection(d,lane),v=p.k*size;
    // Let riders pass in front of distant fruit rather than hiding their faces.
    const rider=r.oncoming;
    const behind=fruit&&rider&&d>1.25&&Math.abs(lane-rider.lane)<.5&&o.at>rider.at;
    layer(behind?Math.max(d,rider.z-r.pos+.01):d,()=>{
      const h=(power?.122:{fruit:.107,gold:.122,snowman:.27,sled:.139,bench:.205,drift:.139}[o.kind])*v;
      const bottom=p.y-(fruit?v*((o.high?.201:.04)+Math.sin(T*3+o.at)*.009):0);
      haze(p.x,p.y,h*.88,h*.135,'#42529194');
      if(fruit)haze(p.x,bottom-h*.46,h,h,o.high?'#fff69c':'#fff4bb99');
      sprite(power?'market/'+o.kind:o.kind,p.x,bottom,h);
    });
  }
  pieces.sort((a,b)=>b.d-a.d).forEach(p=>p.draw());
  const model=g.wallet.sled,paint=Gear.sleds[model];
  for(const sign of [-1,1]){
    let prev=null;
    for(const t of r.trail){
      const p=projection(t.pos-r.pos,t.lane),pt=[p.x+sign*size*(model?.055:.047)*p.k,p.y];
      if(prev&&prev[1]-p.y<45){
        line([prev,pt],paint.rim||'#8091c59c',size*(model?.014:.008));line([[prev[0]+3,prev[1]],[pt[0]+3,pt[1]]],'#fff9',size*.004);
      }
      prev=pt;
    }
    if(model&&!still)for(let j=0;j<r.trail.length;j+=8){
      const t=r.trail[j],p=projection(t.pos-r.pos,t.lane);
      const x=p.x+sign*size*(.074+Math.sin(20*t.pos)*.018)*p.k;
      haze(x,p.y,size*.035,size*.03,paint.rim+'90');
      const radius=size*.012*p.k;
      if(model===1)crystal(x,p.y,radius);
      else sprite('market/star',x,p.y+radius,radius*2);
    }
  }
  const lane=r.lane+(s.side-r.lane)*zoom,px=projection(0,lane).x;
  const h=size*(model?.265:.23);
  const y=base-(still?.055:.19)*size*r.height+(!still&&r.age<.42?h*.07*Math.sin(pi*r.age/.42):0);
  haze(px,base,h*.62,h*.133,'#34416eaa');
  const pose=near||r.brake||r.perfect||r.slow>1||r.assisted&&r.zone||r.age<.42?'stop':r.height?'jump':r.turn<1?r.to<r.from?'left':'right':'ride';
  c.save();c.translate(px,y);
  if(!still)c.rotate(Math.sin(r.slow*12)*.18*ease(r.slow/1.4)+(r.to-r.from)*Math.sin(pi*r.turn)*.14);
  const mirror=model>0&&pose==='left';
  const offset=model?({ride:-.066,jump:-.047,stop:.044}[pose]||0):pose==='ride'?-.086:0;
  sprite(paint.art+'/'+(mirror?'right':pose),offset*h,0,h,mirror);
  const bounce=Math.sin(T*9)*.01-Math.max(0,1-Math.abs(r.jumpAge-.91)*9)*.085;
  sprite('crate',0,h*((model?.09:.04)+bounce),h*(model?.287:.38));
  if(r.shield)frostShield(h);
  c.restore();
  if(!still)for(const p of r.puffs){
    const x=projection(0,p.lane).x+p.dir*size*(.04+p.a*.48);
    ellipse(x,base+size*(p.a*.24-p.v*.096*Math.sin(6*p.a)),size*.012*p.v,size*.01*p.v,'rgba(255,255,255,'+clamp(1-p.a*2)+')');
  }
  c.restore();
  boughs(.81);
}
function iceBox(){
  const w=Math.min(.9*W,1.48*H);
  return {x:(W-w)/2,y:H*(mobile?.35:.378),w,h:H*(mobile?.48:.45)};
}
function iceScene(g){
  const r=g.rink,{x,y,w,h}=iceBox(),unit=Math.min(H,W*1.24);
  sky(y);
  const tile=unit*.17;
  for(let i=0;i<=Math.ceil(W/tile);i++)sprite('fence',i*tile,y+unit*.008,tile*.47);
  for(const side of [-1,1]){
    const edge=W*.5+side*w*.5;
    sprite('fir',edge-side*unit*.096,y-2,unit*.292);
    sprite('fir',edge+side*unit*.045,y+unit*.04,unit*.403);
    streetLamp(edge,y+unit*.007,unit*.303);
    streetLamp(edge-side*w*.245,y,unit*.221);
  }
  for(let j=0;j<4;j++){
    const wire=[];
    for(let a=0;a<=20;a++){
      const t=a/20;
      const px=x+w*(j+t)/4,py=y-unit*(.16+.066*(j===0?1-t:j===3?t:0)-Math.sin(pi*t)*.055);
      wire.push([px,py]);
    }
    line(wire,'#243c57',2);
    for(let a=1;a<20;a+=2)glow(...wire[a],unit*.0056,['#ffe397','#fff8d2','#ff8462'][(j+a)%3]);
  }
  const ice=c.createLinearGradient(0,y,0,y+h);
  ice.addColorStop(0,'#5c87ba');ice.addColorStop(.28,'#8ec9ed');
  ice.addColorStop(.64,'#82bcdf');ice.addColorStop(1,'#486fb0');
  c.save();
  c.beginPath();c.roundRect(x,y,w,h,unit*.083);
  c.lineWidth=unit*.04;c.strokeStyle='#7889c4';c.stroke();
  c.lineWidth=unit*.032;c.strokeStyle='#edfaff';c.stroke();
  c.clip();c.fillStyle=ice;c.fillRect(x,y,w,h);
  c.fillStyle=grain;c.fillRect(x,y,w,h);
  for(let j=0;j<52;j++){
    const px=x+w*(j*.327%1),py=y+h*(j*.781%1);
    ellipse(px,py,w*(.025+(j*.19)% .07),1.3,'#dcfaff4a');
  }
  for(const u of [.01,.245,.755,.99])haze(x+w*u,y,unit*.042,h*.48,'#ffd37bc9');
  for(const u of [.25,.75]){
    const px=x+w*u;
    line([[px,y],[px,y+h]],'#315f9a49',unit*.007);
    for(const v of [.23,.77]){
      ellipse(px,y+h*v,w*.071,h*.126,'#89ceee25');
      c.strokeStyle='#e3faff69';c.lineWidth=unit*.004;c.stroke();
    }
  }
  ellipse(x+w*.5,y+h*.5,w*.145,h*.275,'#5c98cf38');
  c.strokeStyle='#d3f4ff80';c.lineWidth=unit*.006;c.stroke();
  faded(.3,()=>crystal(x+w*.5,y+h*.5,unit*.075));
  if(!still&&r.tracks.length>1)for(const side of [-1,1]){
    const trail=r.tracks.map(t=>[x+w*t.x+side*unit*.022,y+h*t.y+unit*.077]);
    line(trail,'#36649269',unit*.009);line(trail,'#fff9',unit*.004);
  }
  c.restore();
  if(r.target&&!r.finished&&Math.hypot(r.target.x-r.x,r.target.y-r.y)>.06){
    const px=x+w*r.target.x,py=y+h*r.target.y;
    crystal(px,py,unit*.026);
  }
  for(const [i,s] of r.stars.entries()){
    const px=x+s.x*w,py=y+s.y*h;
    if(s.taken){
      if(s.flash>0)faded(s.flash*3,()=>{
        const lift=still?0:(.55-s.flash)*unit*.17;
        c.font='950 '+unit*.056+'px Nunito';c.textAlign='center';
        c.lineWidth=unit*.01;c.strokeStyle='#754027';c.strokeText('+2',px,py-lift);
        c.fillStyle='#fff7bc';c.fillText('+2',px,py-lift);
      });
      continue;
    }
    const a=unit*(.044+.002*Math.sin(3*T+i));
    haze(px,py+a,a,a*.25,'#324b89ac');
    haze(px,py,a*2.4,a*2.4,'#fff8bbf0');
    sprite('market/star',px,py+a,a*2);
    glow(px-a*.24,py-a*.25,a*.084);
  }
  const sx=x+w*r.x,sy=y+h*r.y,sz=unit*.184;
  haze(sx,sy+sz*.43,sz*.69,sz*.132,'#29488ddc');
  c.save();c.translate(sx,sy);c.rotate(still?0:r.vx*.126);
  sprite('skaters',0,sz*.45,sz,r.vx<-.03);c.restore();
  for(const side of [-1,1]){
    const bank=W*.5+side*w*.565;
    sprite('fir',bank,H*1.115,unit*.464);
    streetLamp(bank,H*1.021,unit*.34);
  }
  boughs(.8);
}
function doorstep(g){
  const s=g.ride.stage,celebrate=g.state==='celebrate';
  const space=celebrate?g.cardTop+(H-g.cardTop)*ease(g.phase/.6):g.cardTop;
  const bottom=Math.max(108,space-8);
  const handed=celebrate?ease(g.phase/.62):0;
  const lit=celebrate?clamp((g.phase-.28)/1.31):0;
  const open=celebrate||g.state==='give'?1:g.state==='parking'?0:ease(g.phase/.58);
  const scale=Math.min(W*.66,bottom*1.16,H*.82),x=W*.64;
  const y=bottom*.93;
  sky(H*.435);
  for(const [side,i] of [[.08,0],[.24,2],[.93,4]]){
    const prev=g.route[s.i-i-1];
    cottage(prev||{facade:(i+2)%6},side*W,H*.52,H*.34,!!prev);
  }
  sprite('fir',W*.073,H*.68,H*.68);
  sprite('fir',W*.93,H*.65,H*.73);
  haze(x,y,scale*.86,scale*.23,'#fff2c4');
  cottage(s,x,y,scale);
  const size=Math.min(scale*.285,bottom*.31),wx=x-scale*.084;
  const wy=y-scale*.187;
  const sill=size*.12;
  sprite('window',wx,wy+size*.326,size*1.64);
  haze(wx,wy-size*.52,size*1.08,size,'#ffe7a4da');
  const dog=s.i%3===1;
  const extra=celebrate?ease((g.phase-.51)/.4):0;
  c.save();
  c.translate(wx-extra*size*.24,wy);
  c.rotate(Math.sin(5*T)*.021);
  sprite('friend'+s.friend,0,0,size*(.95-.24*extra));
  c.restore();
  if(extra){
    const companion=dog?2:s.friend===1?0:1;
    sprite('friend'+companion,wx+size*.285,wy,size*(.64+.06*Math.sin(T*9))*extra,true);
    if(s.i%3===2)star(wx+size*.17,wy-size*.82,size*.18*extra);
    else if(!dog)sprite('fruit',wx+size*.04,wy-size*.12,size*.255*extra);
  }
  if(open<1)for(const side of [-1,1]){
    c.save();c.translate(wx+side*size*.6,wy);c.scale(-side,1);
    c.drawImage(images.window,66,79,105,334,0,-size*1.03,size*.606*(1-open),size*1.04);
    c.restore();
  }
  const drop={x:wx,y:y+size*.087,h:size*.59};
  const lamph=scale*.65,lx=Math.min(W-lamph*.19,x+scale*.457);
  if(lit){
    lights(x,y,scale,lit);
    faded(lit,()=>haze(x,y,scale*.62,scale*.2,'#ffc351eb'));
    for(let i=0;i<lit*18;i++)glow(wx-size*.6+size*.071*i,wy+sill,size*.035);
  }
  streetLamp(lx,y,lamph,.4+lit);
  if(lit>.76)for(let i=0;i<8;i++)glow(lx+lamph*.063*Math.sin(i),y-lamph*(.29+.059*i),size*.03);
  const heroH=Math.min(W*.29,bottom*.5,H*.33),heroX=Math.min(W*.28,wx-heroH*1.16);
  haze(heroX,bottom-5,heroH*.78,heroH*.11,'#385899b2');
  sprite(Gear.sleds[g.wallet.sled].art+'/give',heroX,bottom,heroH);
  const start={x:heroX+heroH*.46,y:bottom,h:heroH*.51};
  hit={start,drop};
  if(g.state==='give'){
    const a=still?0:Math.sin(T*4);
    haze(drop.x,drop.y,drop.h*1.25,drop.h*.45,'#ffe37a');
    c.save();c.strokeStyle='#fffadc';c.lineWidth=3;c.setLineDash([6,5]);
    c.beginPath();c.ellipse(drop.x,drop.y,drop.h*.82,drop.h*.23,0,0,TAU);c.stroke();c.restore();
    glow(start.x-start.h*.38,start.y-start.h*.95,4+a);
  }
  const pos=g.drag?{...g.drag,h:start.h,y:g.drag.y+start.h*.45}:{
    x:start.x+(drop.x-start.x)*handed,y:start.y+(drop.y-start.y)*handed-size*.52*Math.sin(handed*pi),
    h:start.h+(drop.h-start.h)*handed
  };
  sprite('crate',pos.x,pos.y,pos.h);
  if(celebrate){
    const lift=ease((g.phase-.56)/.42),a=ease((g.phase-.83)/.58);
    if(lift>0){
      c.save();c.translate(pos.x-pos.h*.46,pos.y-pos.h*.56);c.rotate(-lift*1.34);
      c.fillStyle='#9a4f23';c.fillRect(0,0,pos.h*.92,pos.h*.1);
      c.fillStyle='#f8c776';c.fillRect(0,0,pos.h*.92,pos.h*.035);c.restore();
    }
    if(a>0)sprite('fruit',pos.x+size*.12*a,pos.y-size*(.38+.44*a),size*.23);
  }
  boughs(.79);
}
function town(g){
  const t=g.phase,n=g.route.length,delay=Math.min(.29,3.8/n),end=delay*n+.7;
  const litCount=still?n:clamp(Math.floor((t-.35)/delay)+1,0,n);
  const midnight=still||t>end;
  const k=still?1:ease(t/1.26);
  c.save();c.translate(W/2,H*.59);c.scale(1.33-k*.33,1.33-k*.33);c.translate(-W/2,-H*.59);
  const sceneWidth=Math.max(W,H*1.45);
  c.drawImage(images.square,(W-sceneWidth)/2,0,sceneWidth,H);
  const cols=mobile?5:Math.min(n,10),rows=Math.ceil(n/cols);
  const step=Math.min((W*.905)/cols,H*(n===5?.262:.18));
  const rise=Math.min(step*.96,H*(mobile?.099:.154));
  const baseY=H*(H<520?.784:.836);
  const treeBase=baseY-(rows-1)*rise-step*.65;
  const size=Math.min(H*.482,W*.558,treeBase-H*.178);
  const towerX=Math.max(size*.24,W*.51-size*.71);
  haze(towerX,treeBase-size*.08,size*.38,size*.07,'#313872a6');
  sprite('clock',towerX,treeBase-size*.08,size*.705);
  haze(W*.53,treeBase,size*.66,size*.115,'#374582bd');
  pine(W*.53,treeBase,size,midnight,Math.floor(g.points/10));
  if(midnight){
    const sx=W*.53+size*(.56+.06*Math.sin(T*.9));
    haze(sx,treeBase,size*.275,size*.065,'#445498ad');
    sprite('skaters',sx,treeBase,size*.31);
  }
  const loc=g.route.map((s,i)=>{
    const row=Math.floor(i/cols),col=i%cols;
    const count=Math.min(cols,n-row*cols);
    const x=W/2+((row%2?count-col-1:col)-(count-1)/2)*step;
    const y=baseY-(rows-row-1)*rise-Math.sin(col*.8)*H*.009;
    return [x,y];
  });
  line(loc,'#7e86bf',step*.147);line(loc,'#fff2d6',step*.102);
  line(loc.slice(0,litCount),'#fbb447',step*.047);
  g.route.forEach((s,i)=>{
    const [x,y]=loc[i],h=Math.min(step*.755,rows>1?rise*.89:step);
    cottage(s,x,y-h*.09,h,i<litCount);
    if(i<litCount){streetLamp(x-step*.36,y,h*.66);glow(x,y,h*.046)}
    if(midnight&&i%2===0)sprite('friend'+s.friend,x+h*.34,y+h*.047,h*.355);
  });
  boughs(.72);
  if(midnight&&!still) {
    for(let j=0;j<5;j++){
      const v=(t-end+j*.82)%3;
      if(v<0||v>1.82)continue;
      const x=W*[.17,.77,.44,.28,.87][j],y=H*[.255,.32,.19,.33,.21][j];
      const radius=Math.min(W*.126,H*.181)*(1-Math.exp(-v*2));
      faded(.93*(1-ease((v-.38)/1.39)),()=>{
        for(let i=0;i<36;i++){
          const a=i/36*TAU,r=radius*(i%2?.68:1);
          const dx=Math.cos(a)*r,dy=Math.sin(a)*r;
          const yy=y+v*v*H*.038;
          line([[x+dx*.79,yy+dy*.79],[x+dx,yy+dy]],['#ffedaa','#fff0e8','#93efea','#ff9175','#ffd35a'][j],2);
          ellipse(x+dx,yy+dy,1.8,1.8,'#fff1c8');
        }
      });
    }
  }
  c.restore();
  return {litCount,midnight};
}
function draw(g){
  still=g.opts.reduced;T=still?0:g.time;
  flakes(T,still,g.state==='menu');
  if(g.state==='menu')return;
  if(g.state==='town')return town(g);
  if(g.state==='rink')return iceScene(g);
  if(g.state==='retry'||g.state==='reviewed'){sky(H*.53);boughs();return}
  if(g.playing||g.state==='parking'){
    roadScene(g);
    if(g.state==='parking'&&g.phase>.56)faded(ease((g.phase-.56)/.44),()=>doorstep(g));
  }else doorstep(g);
}
resize();
return {draw,resize,ready,iceBox,get hit(){return hit}};
})();
