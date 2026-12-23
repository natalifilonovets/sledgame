'use strict';
(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const cover=$('#cover'),panel=$('#panel'),overlay=$('#overlay'),post=$('#post'),world=$('#world');
const sound=new SleighSound();
const store='mandarin-delivery-1';
const defaults={grammar:'Past',houses:10,practice:'Choose',speed:'Normal',auto:false,hints:true,music:true,effects:true,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
const options={grammar:Object.keys(Lesson.topics),houses:[5,10,15,20],practice:['Choose','Type','Mixed'],speed:['Slow','Normal','Fast']};
const labels={grammar:'Grammar',houses:'Houses',practice:'Practice',speed:'Speed',auto:'Auto-stop',hints:'Hints',music:'Music',effects:'Sound effects',reduced:'Reduced motion'};
function saved(){
  const data={...defaults};
  try{
    const obj=JSON.parse(localStorage.getItem(store));
    for(const k in defaults)if(options[k]?options[k].includes(obj?.[k]):typeof obj?.[k]==='boolean')data[k]=obj[k];
  }catch{}
  return data;
}
const g={state:'menu',phase:0,opts:saved(),time:0,paused:false,modal:'',points:0,delivered:0,cardTop:0,wallet:Gear.load(),
  get playing(){return ['ride','approach'].includes(this.state)},
  get reading(){return ['task','give','retry','reviewed'].includes(this.state)}};
let pending,held=new Set(),toastTime=0,loaded=false;
const btn=(a,t,cl='')=>'<button data-act="'+a+'" class="'+cl+'">'+t+'</button>';
const actions=html=>'<div class="actions">'+html+'</div>';
const primary=(a,t)=>btn(a,t,'primary');
const back=btn('back','Back','light');
const shopButton=btn('shop','Sled Shop');
function roadShop(){
  if(g.modal||g.paused||!g.playing)return;
  release();g.paused=true;g.shoppingOnRoad=true;
  shop();
}
function onRoute(){
  return g.state!=='menu'&&g.state!=='town'&&!g.retry;
}
function shop(){
  const {wallet}=g;
  const riding=onRoute();
  const fruit='<img src="assets/fruit.webp" alt="Tangerines">';
  const models=Gear.sleds.map((sled,i)=>{
    const owned=wallet.owned.includes(i),active=i===(riding?wallet.sled:0);
    const label=active?(riding?'✓ In use':'Starter sled'):owned?(riding?'Use sled':'Owned'):'Buy '+fruit+sled.price;
    const disabled=owned?active||!riding:wallet.balance<sled.price;
    const art=i?sled.art+'/display':'sled';
    return '<article class="'+(active?'selected':'')+'">'+
      '<div class="preview"><img src="assets/'+art+'.webp" alt=""></div>'+
      '<div class="details"><h3>'+sled.name+'</h3><p>'+sled.perk+'</p></div>'+
      '<button data-act="equip'+i+'" class="'+(owned?'':'primary')+'" '+(disabled?'disabled':'')+'>'+label+'</button></article>';
  }).join('');
  dialog('shop','Sled Shop','<p class="wallet" aria-live="polite">'+fruit+wallet.balance+'</p>'+
    '<div class="models">'+models+'</div>'+btn('back',g.shoppingOnRoad?'Keep riding':'Back','shopBack'));
}
function equip(i){
  const select=onRoute()?Gear.equip:Gear.buy;
  if(!select(g.wallet,i))return;
  if(g.offer===Gear.sleds[i].name)g.offer='';
  if(g.playing)Gear.applyToRide(g.wallet,g.ride,g.protectedDistricts);
  sound.cue('right');shop();
  if(!g.opts.reduced)panel.querySelectorAll('.preview img')[i].animate([
    {transform:'translateY(-10px)'},{transform:'translateY(2px)'},{transform:'translateY(0)'}
  ],{duration:320});
}
function dialog(type,title,body){
  g.modal=type;
  panel.classList.toggle('workshop',type==='shop');
  overlay.hidden=false;
  for(const el of $('#game').children)if(el!==overlay)el.inert=true;
  panel.innerHTML='<h2 id="heading">'+title+'</h2>'+body;
  panel.scrollTop=0;
  panel.querySelector(type==='shop'?'.shopBack':'button,select')?.focus({preventScroll:true});
}
function closeDialog(){
  g.modal='';overlay.hidden=true;
  for(const el of $('#game').children)el.inert=false;
  panel.replaceChildren();
}
function settings(value=g.opts){
  let fields='';
  for(const [k,name] of Object.entries(labels)){
    if(options[k]){
      fields+='<label>'+name+'<select name="'+k+'">'+options[k].map(v=>'<option value="'+v+'" '+(v===value[k]?'selected':'')+'>'+(k==='grammar'?Lesson.topics[v].title:v)+'</option>').join('')+'</select></label>';
    }else fields+='<label class="switch">'+name+'<input role="switch" name="'+k+'" type="checkbox" '+(value[k]?'checked':'')+'></label>';
  }
  dialog('settings','Teacher’s Mode','<div class="settings">'+fields+'</div>'+actions(back+primary('save','Save &amp; Play')));
}
function save(){
  pending={};
  for(const el of all('#panel [name]'))pending[el.name]=el.type==='checkbox'?el.checked:el.name==='houses'?Number(el.value):el.value;
  if(g.paused&&['grammar','houses','practice'].some(k=>g.opts[k]!==pending[k])){
    dialog('restart','Start a new route?','<p>Changing the lesson will clear the current route and answers.</p>'+actions(btn('cancel','Cancel','light')+primary('confirm','Start New Route')));
  }else apply(g.paused);
}
function apply(keep){
  g.opts=pending;
  try{localStorage.setItem(store,JSON.stringify(g.opts))}catch{}
  if(!keep)return start();
  g.route.forEach(s=>s.rate={Slow:.78,Normal:1,Fast:1.2}[g.opts.speed]);
  g.ride.auto=g.opts.auto;
  if(g.reading&&!g.question.solved)showFeedback();
  resume();
}
function how(){
  const step=(img,text)=>'<p><img src="assets/'+img+'.webp" alt=""><span>'+text+'</span></p>';
  dialog('how','How to Play','<div class="instructions">'+
    step('hero/ride','<strong>Steer</strong> with ← → or A and D. Your sled moves on its own. Press Esc to pause.')+
    step('riders/bunny','<strong>Change lanes</strong> to dodge animals. Jump over snowdrifts with Space or ↑.')+
    step('gold','<strong>Collect tangerines.</strong> Gold is worth 3. Every 10 decorate a branch.')+
    step('market/shop','Start each route on <strong>Classic</strong>. Tap Shop or press B during a ride to buy or switch sleds.')+
    '<p><span class="powerPair"><img src="assets/market/magnet.webp" alt=""><img src="assets/market/shield.webp" alt=""></span><span>The <strong>magnet</strong> pulls fruit to you for 5 seconds. A <strong>shield</strong> blocks one hit.</span></p>'+
    step('house0','<strong>Steer onto the red rug.</strong> Hold Stop, ↓ or S for +2. Miss it? You’ll stop at the next house.')+
    step('skaters','<strong>Star Skate</strong> at the canal! Tap the ice or use the arrow keys. Each star earns 2 tangerines.')+
    step('crate','<strong>Complete the sentence</strong> and read it aloud. Drag the crate to the porch, tap Deliver or press Enter.')+
    '</div>'+actions(back+primary('start','Start Delivery')));
}
function setState(state){
  g.state=state;g.phase=0;
  $('#controls').hidden=!g.playing;
  $('#roadShop').hidden=!g.playing;
  $('#bonus').hidden=true;
  $('#skate').hidden=state!=='rink';
  $('#district').hidden=state==='rink';
  $('#tip').hidden=true;
  $('#hud').hidden=['town','menu','retry','reviewed'].includes(state);
  $('#end').hidden=true;
  $('[data-act=pause]').hidden=['town','menu'].includes(state);
  if(!g.reading)post.hidden=true;
  if(!g.playing)release();
  if(state==='task'&&!g.opts.reduced)post.animate([{opacity:.4,translate:'0 32px'},{opacity:1,translate:'0 0'}],{duration:280,easing:'ease-out'});
}
function release(){
  held.clear();g.drag=null;
  g.rink?.clear();g.skatePointer=null;
  if(g.ride)g.ride.brake=false;
  all('.down').forEach(el=>el.classList.remove('down'));
}
function pause(){
  release();
  if(g.modal||g.state==='menu'||g.state==='town')return;
  g.paused=true;
  dialog('pause','Paused','<p>'+Road.names[g.ride.stage.district]+' • '+g.delivered+' of '+g.opts.houses+' delivered</p>'+
    actions(primary('resume','Resume')+shopButton+btn('settings','Teacher’s Mode')+btn('quit','Main Menu','light')));
}
function resume(){
  closeDialog();g.paused=false;
}
function menu(){
  resume();setState('menu');cover.hidden=false;cover.style.cssText='';
  g.wallet.sled=0;
  $('#toast').hidden=true;toastTime=0;
}
function updateHud(){
  $('#boxes').textContent=g.delivered+'/'+g.opts.houses;$('#points').textContent=g.points;
  $('#district b').textContent=Road.names[g.ride.stage.district];
  $('#map').innerHTML=g.route.map((s,i)=>'<i class="'+(i<g.delivered?'lit':i===g.delivered?'next':'')+'"></i>').join('');
}
async function start(){
  resume();release();
  cover.querySelector('nav').inert=true;
  try{await Scene.ready;loaded=true}catch(e){cover.querySelector('nav').inert=false;return dialog('error','Could not load the town','<p>Please check the assets folder and reload.</p>')}
  cover.querySelector('nav').inert=false;
  g.launch=cover.hidden||g.opts.reduced?0:.8;
  g.route=Road.route(g.opts);g.plan=Lesson.plan(g.opts);
  g.wallet.sled=0;
  g.delivered=0;g.points=0;g.records=[];g.retry=null;g.drag=null;g.ride=null;g.rink=null;g.skipped=0;g.offer='';g.protectedDistricts=new Set();
  toastTime=0;$('#toast').hidden=true;
  sound.cue('start');nextHouse();
  if(!cover.hidden){
    const duration=g.opts.reduced?0:860;
    cover.style.pointerEvents='none';
    const anim=cover.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.34) translate(-4%,-9%)'}],{duration,easing:'ease-in-out'});
    anim.onfinish=()=>{if(g.state!=='menu')cover.hidden=true;cover.style.cssText=''};
  }
}
function nextHouse(){
  const stage=g.route[g.delivered],shield=g.ride?.shield;
  stage.address+=g.skipped;
  g.ride=new Road.Ride(stage,g.opts.auto);
  g.ride.shield=!!shield;
  Gear.applyToRide(g.wallet,g.ride,g.protectedDistricts);
  setState('ride');updateHud();rideHelp();
}
function toast(text,seconds=1.1){
  toastTime=seconds;$('#toast').hidden=false;$('#toast').textContent=text;
}
function rideHelp(){
  const tip=$('#tip'),r=g.ride,s=r.stage,rider=r.oncoming,dodge=r.needsDodge;
  let text='';
  const nearby=r.shopDistance<3.5&&r.shopDistance>-.35;
  $('#roadShop').classList.toggle('nearby',nearby);
  if(r.approach){
    if(g.state==='ride')setState('approach');
    const side=s.side<0?'← Left':'Right →';
    const control=matchMedia('(pointer:coarse)').matches?'Stop':'↓';
    const instruction=r.assisted?'Auto-stop':r.perfect?'Perfect stop!':r.zone&&r.aligned?'Hold '+control+' now!':'Hold '+control+' on the rug';
    text=side+' · No. '+s.address+' · '+instruction;
  }else if(rider){
    const name=rider.animal[0].toUpperCase()+rider.animal.slice(1);
    const direction=['← Go left','Go to the middle','Go right →'][rider.safe+1];
    text=name+' ahead! '+(dodge?direction:'Keep going!');
  }else if(r.passed)text='Next stop · No. '+s.address;
  else if(s.rink&&r.left<6.6)text='Ice rink ahead!';
  else if(nearby&&!s.i)text='Tap the shop to see the sleds!';
  else if(!s.i&&!r.steered)text='Follow the tangerines!';
  else if(s.i===1&&r.pos<4.2&&r.jumpAge>.8&&r.pos>.5)text='Jump over the snowdrift!';
  else if(s.i>2&&r.pos<2.8)text='Go around tall obstacles!';
  tip.classList.toggle('stop',r.zone&&!r.assisted||dodge);
  tip.classList.toggle('locked',r.perfect||!!rider&&!dodge);
  $('[data-ride=stop]').classList.toggle('ready',r.zone&&r.aligned&&!r.perfect&&!r.assisted);
  tip.hidden=!text||r.slow>0&&r.speed===0;
  if(tip.textContent!==text)tip.textContent=text;
  $('#bonus').hidden=!r.shield&&!r.magnet;
  $('#bonus [data-icon=shield]').hidden=!r.shield;
  $('#bonus [data-icon=magnet]').hidden=!r.magnet;
  const remaining=r.magnet?Math.ceil(r.magnet)+'s':'';
  if($('#bonus span').textContent!==remaining)$('#bonus span').textContent=remaining;
}
function earn(value){
  g.points+=value;g.wallet.balance+=value;Gear.save(g.wallet);updateHud();
  const available=Gear.sleds.find((sled,i)=>!g.wallet.owned.includes(i)&&
    sled.price<=g.wallet.balance&&sled.price>g.wallet.balance-value);
  if(available)g.offer=available.name;
}
function roadEvent(event,value){
  sound.cue(event);
  if(event==='pickup'){
    const before=Math.floor(g.points/10);earn(value);
    if(value>1)toast(value===2?'Perfect stop! +2':'Golden fruit! +'+value);
    else if(Math.floor(g.points/10)>before)toast('A new branch for the tree!');
  }
  if(event==='bump')toast('Bump! Braking…',1.1);
  if(event==='shield')toast('Shield! One free hit',1.3);
  if(event==='block')toast('Shield saved you!');
  if(event==='magnet')toast('Fruit magnet! 5 seconds',1.3);
  if(event==='miss'){
    release();g.skipped++;setState('ride');toast('We’ll stop for you!',1.55);
  }
  if(event==='arrive'){
    setState('parking');g.cardTop=world.clientHeight*.58;
  }
}
function enterRink(){
  g.ride.stage.rink=false;
  g.rink=new Rink(g.ride.stage.rate);
  setState('rink');sound.cue('start');
  toastTime=0;$('#toast').hidden=true;
  $('#skate p').textContent='Tap a star or use the arrow keys';
  $('[data-act=skip]').textContent='Skip';
  rinkHud();
}
function rinkHud(){
  const r=g.rink;
  $('#skate b').textContent='★ '+r.count+' / '+r.stars.length;
  $('#skate span').textContent=Math.ceil(r.left)+'s';
  $('#skate i').style.transform='scaleX('+r.left/r.duration+')';
  if(r.finished){
    $('#skate p').textContent=r.count?'Well done! +'+r.count*2+' tangerines':'Back to the sled!';
    $('[data-act=skip]').textContent='Continue';
  }
}
function leaveRink(){
  if(g.state!=='rink'||g.paused)return;
  release();g.rink=null;setState('ride');rideHelp();
}
function beginCard(data){
  g.question={data,failures:0,shown:false,first:'',solved:false};
  setState(g.retry?'retry':'task');
  post.hidden=false;post.scrollTop=0;
  const topic=Lesson.topics[g.opts.grammar];
  post.classList.toggle('beginner',!!topic.beginner);
  const cue=data.mode==='Type'&&!['Present','Past'].includes(g.opts.grammar)?topic.title+' · ':'';
  const picture=data.picture?'<span class="picture" aria-hidden="true">'+data.picture+'</span> ':'';
  const intro=(g.retry?'Retry '+(g.retry.index+1)+' / '+g.retry.list.length+' • ':'')+cue+picture+data.context;
  let index=0;
  const sentence=data.prompt.replace(/___/g,()=>data.mode==='Choose'?'<span class="blank"></span>':
    '<input aria-label="Blank '+(++index)+'" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="55" enterkeyhint="'+(index<data.answers.length?'next':'done')+'">');
  const controls=data.mode==='Choose'?'<div class="choices">'+data.options.map((o,i)=>btn('pick'+i,o,'choice')).join('')+'</div>':actions(primary('check','Check'));
  post.innerHTML='<p class="intro">'+intro+'</p><p class="sentence">'+sentence+'</p>'+controls+'<div class="feedback" aria-live="polite"></div>';
  if(data.mode==='Type'&&matchMedia('(pointer:fine)').matches)post.querySelector('input').focus({preventScroll:true});
}
function showFeedback(){
  const {data,failures,shown}=g.question;
  const el=post.querySelector('.feedback');
  if(!el||!failures)return;
  el.innerHTML=shown?'<b>'+data.key+'</b> · '+data.why:
    '<b>Try again!</b> '+(g.opts.hints?data.hint:'')+(failures>=2?btn('reveal','Show answer','light'):'');
}
function check(choice){
  if(g.paused||!['task','retry'].includes(g.state))return;
  const q=g.question,d=q.data;
  const inputs=all('#post input');
  if(inputs.length&&inputs.some(el=>!el.value.trim())){
    inputs.find(el=>!el.value.trim()).focus();return;
  }
  const supplied=inputs.length?inputs.map(el=>el.value.trim()):d.options[choice].split(' / ');
  const matches=d.answers.map((a,i)=>{
    const key=Lesson.normalize(a);
    return key===Lesson.normalize(supplied[i],key);
  });
  if(!q.first)q.first=supplied.join(' / ');
  if(!matches.every(Boolean)){
    q.failures++;sound.cue('wrong');
    inputs.forEach((el,i)=>{el.readOnly=matches[i];el.tabIndex=matches[i]?-1:0});
    showFeedback();
    const wrong=inputs.find(el=>!el.readOnly);
    if(wrong){wrong.focus();wrong.select()}
    return;
  }
  q.solved=true;
  sound.cue('right');
  setState(g.retry?'reviewed':'give');
  let i=0;
  const full=d.prompt.replace(/___(?: \([^)]+\))?/g,()=>'<mark>'+d.answers[i++]+'</mark>');
  post.innerHTML='<div class="intro">Read it aloud!'+(g.retry?'':' Drag the crate to the porch or press Deliver.')+'</div><p class="sentence">'+full+'</p><p class="explanation">'+d.why+'</p>'+
    actions(g.retry?primary('next',g.retry.index+1===g.retry.list.length?'Results':'Next'):primary('deliver','Deliver'));
  post.scrollTop=0;
}
function deliver(){
  if(g.state!=='give'||!g.question.solved||g.paused||g.delivered!==g.ride.stage.i)return;
  const {data,failures,shown,first}=g.question;
  g.records.push({data,first,result:shown?'shown':failures?'corrected':'first'});
  g.delivered++;g.cardTop=post.offsetTop;setState('celebrate');
  sound.cue('glow');updateHud();
}
function panorama(){
  setState('town');g.chimes=0;g.midnight=false;
}
function results(){
  const count=group=>g.records.filter(r=>r.result===group).length;
  const row=(term,n)=>'<dt>'+term+'</dt><dd>'+n+'</dd>';
  const errors=g.records.length-count('first');
  dialog('results','Results','<dl class="scores">'+row('Crates delivered',g.delivered+' / '+g.opts.houses)+row('Tangerines',g.points)+
    row('First try',count('first'))+row('Self-corrected',count('corrected'))+row('After Show answer',count('shown'))+'</dl>'+
    (errors?actions(btn('review','Review Mistakes')+btn('retry','Retry Mistakes')):'')+
    actions(shopButton+btn('view','View Town','light')+btn('home','Main Menu','light')+primary('start','Play Again')));
}
function mistakes(){return g.records.filter(r=>r.result!=='first')}
function review(){
  dialog('review','Review Mistakes','<div class="review"></div>'+actions(back+btn('retry','Retry Mistakes')));
  for(const {data,first} of mistakes()){
    const article=document.createElement('article');
    for(const [tag,text] of [['strong',data.prompt],['p','Your first answer: '+first],['p','Answer: '+data.key],['p',data.why]]){
      const el=document.createElement(tag);el.textContent=text;article.append(el);
    }
    panel.querySelector('.review').append(article);
  }
}
function talk(){
  const questions=Lesson.topics[g.opts.grammar].talk;
  dialog('talk','Let’s Talk',questions.map(t=>'<p class="question">'+t+'</p>').join('')+actions(btn('view','View Town')+primary('results','Results')));
}
function advance(){
  if(g.state!=='reviewed')return;
  if(++g.retry.index===g.retry.list.length){
    g.retry=null;panorama();g.phase=12;g.midnight=true;g.chimes=g.opts.houses;results();
  }else beginCard(g.retry.list[g.retry.index]);
}
function goBack(){
  if(g.modal==='shop'&&g.shoppingOnRoad){
    g.shoppingOnRoad=false;resume();rideHelp();return;
  }
  if(g.modal==='shop'&&g.state==='town')return results();
  if(g.modal==='review')return results();
  if(g.modal==='restart')return settings(pending);
  if(g.modal==='pause')return resume();
  if(g.paused){closeDialog();pause();return}
  closeDialog();
}
function mute(){
  sound.muted=!sound.muted;
  $('[data-act=sound] use').setAttribute('href',sound.muted?'#mute':'#loud');
  $('[data-act=sound]').setAttribute('aria-label',sound.muted?'Enable sound':'Mute sound');
}
const commands={
  shop,roadShop,skip:leaveRink,
  start,how,settings:()=>settings(),save,back:goBack,pause,resume,sound:mute,confirm:()=>apply(false),cancel:()=>settings(pending),
  quit:()=>dialog('quit','Leave this route?','<p>Your current deliveries and answers will be cleared.</p>'+actions(back+primary('home','Leave Route'))),
  home:menu,check:()=>check(),reveal:()=>{g.question.shown=true;showFeedback()},deliver,results,view:closeDialog,talk,review,
  retry:()=>{
    closeDialog();
    g.retry={index:0,list:mistakes().map(r=>({...r.data,options:Lesson.shuffle(r.data.options)}))};
    beginCard(g.retry.list[0]);
  },next:advance
};
document.addEventListener('click',e=>{
  const button=e.target.closest('button[data-act]');
  if(!button)return;
  sound.start();
  const act=button.dataset.act;
  if(act.startsWith('pick'))check(+act.slice(4));
  else if(act.startsWith('equip')&&g.modal==='shop')equip(+act.slice(5));
  else commands[act]?.();
});
function move(key,source){
  if(!g.playing||g.paused)return;
  if(key==='stop'){held.add(source);g.ride.brake=true}
  else if(key==='jump'){if(g.ride.jump())sound.cue('jump')}
  else{g.ride.steer(key==='left'?-1:1);sound.cue('slide')}
}
function lift(source){
  held.delete(source);if(g.ride)g.ride.brake=held.size>0;
}
for(const button of all('[data-ride]')){
  button.addEventListener('pointerdown',e=>{
    e.preventDefault();button.setPointerCapture(e.pointerId);button.classList.add('down');
    move(button.dataset.ride,e.pointerId);
  });
  button.addEventListener('lostpointercapture',e=>{button.classList.remove('down');lift(e.pointerId)});
}
const keys={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',ArrowUp:'jump',Space:'jump',KeyS:'stop',ArrowDown:'stop'};
const skateKeys={...keys,ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',Space:null};
document.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(g.modal){
    if(e.key==='Escape'){e.preventDefault();goBack()}
    return;
  }
  if(e.target.matches('input,textarea,select')){
    if(e.key==='Enter'&&!e.repeat){e.preventDefault();check()}
    return;
  }
  if(e.key==='Escape'&&!e.repeat){pause();return}
  if(e.code==='KeyB'&&!e.repeat&&g.playing){e.preventDefault();roadShop();return}
  if(g.state==='rink'&&skateKeys[e.code]){
    e.preventDefault();g.rink.keys.add(skateKeys[e.code]);return;
  }
  if(e.key==='Enter'&&!e.repeat&&['give','reviewed'].includes(g.state)){
    e.preventDefault();g.retry?advance():deliver();return;
  }
  if(keys[e.code]&&g.playing){
    e.preventDefault();if(!e.repeat)move(keys[e.code],e.code);
  }
});
window.addEventListener('keyup',e=>{
  g.rink?.keys.delete(skateKeys[e.code]);lift(e.code);
});
function point(e){
  const rect=world.getBoundingClientRect();
  return {x:e.clientX-rect.left,y:e.clientY-rect.top,id:e.pointerId};
}
function skateTo(e){
  const p=point(e),box=Scene.iceBox();
  g.rink.aim((p.x-box.x)/box.w,(p.y-box.y)/box.h);
}
world.addEventListener('pointerdown',e=>{
  if(g.playing&&!g.paused){
    const {x,y}=point(e),a=Scene.hit.market;
    if(a&&Math.abs(a.x-x)<a.w/2&&y<=a.y&&y>=a.y-a.h)roadShop();
    return;
  }
  if(g.state==='rink'&&!g.paused){
    g.skatePointer=e.pointerId;world.setPointerCapture(e.pointerId);skateTo(e);return;
  }
  if(g.state!=='give'||g.paused)return;
  const p=point(e),a=Scene.hit.start;
  if(a&&Math.abs(p.x-a.x)<Math.max(28,a.h*.72)&&Math.abs(p.y-a.y+a.h*.5)<Math.max(28,a.h*.68)){
    g.drag=p;world.setPointerCapture(p.id);
  }
});
world.addEventListener('pointermove',e=>{
  if(g.skatePointer===e.pointerId)skateTo(e);
  if(g.drag?.id===e.pointerId)g.drag=point(e);
});
world.addEventListener('lostpointercapture',e=>{if(g.skatePointer===e.pointerId)g.skatePointer=null});
world.addEventListener('pointerup',e=>{
  if(g.drag?.id!==e.pointerId)return;
  const p=point(e),a=Scene.hit.drop;
  g.drag=null;
  if(Math.abs(p.x-a.x)<Math.max(38,a.h*1.25)&&Math.abs(p.y-a.y+a.h*.5)<Math.max(48,a.h*1.22))deliver();
});
world.addEventListener('pointercancel',()=>g.drag=null);
window.addEventListener('blur',pause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
function resize(){
  const viewport=window.visualViewport;
  const height=viewport?.height||innerHeight;
  const keyboard=post.contains(document.activeElement)&&document.activeElement?.tagName==='INPUT'&&(height<550||height<innerHeight*.82);
  $('#game').classList.toggle('keyboard',keyboard);
  $('#game').style.setProperty('--vh',Math.round(height)+'px');
  $('#game').style.top=(viewport?.offsetTop||0)+'px';
  Scene.resize();
}
window.addEventListener('resize',resize);
window.visualViewport?.addEventListener('resize',resize);
window.visualViewport?.addEventListener('scroll',resize);
post.addEventListener('focusin',()=>requestAnimationFrame(resize));
post.addEventListener('focusout',()=>requestAnimationFrame(resize));
resize();
let last=0;
function frame(now){
  const dt=Math.min(.09,Math.max(0,(now-last)/1000));last=now;
  sound.tick(g);
  if(!g.paused&&g.launch>0)g.launch=Math.max(0,g.launch-dt);
  else if(!g.paused){
    g.time+=dt;g.phase+=dt;
    if(toastTime>0&&(toastTime-=dt)<=0)$('#toast').hidden=true;
    if(g.playing){
      for(let left=dt;left>0;left-=1/90)g.ride.tick(Math.min(left,1/90),roadEvent);
      if(g.offer&&g.state==='ride'&&!g.ride.approach&&toastTime<=0){
        toast('Shop · '+g.offer+' is ready to buy!',1.9);g.offer='';
      }
      if(g.ride.stage.rink&&g.ride.approach)enterRink();
      else if(g.playing)rideHelp();
    }else if(g.state==='rink'){
      for(let left=dt;left>0;left-=1/90)g.rink.tick(Math.min(left,1/90),value=>{
        earn(value);sound.note(71+g.rink.count*3,.1);
      });
      rinkHud();
      if(g.rink.outro>1.2)leaveRink();
    }else if(g.state==='parking'&&g.phase>=1)beginCard(g.plan[g.delivered]);
    else if(g.state==='celebrate'&&g.phase>=2)g.delivered===g.opts.houses?panorama():nextHouse();
  }
  if(!post.hidden)g.cardTop=post.offsetTop;
  if(loaded||g.state==='menu'){
    const finale=Scene.draw(g);
    if(finale){
      if(g.chimes<finale.litCount){
        g.chimes=finale.litCount;
        if(!g.opts.reduced)sound.note(66+g.chimes%12,.058);
      }
      if(finale.midnight&&!g.midnight){g.midnight=true;sound.cue('midnight')}
      if(g.midnight)$('#end').hidden=false;
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
