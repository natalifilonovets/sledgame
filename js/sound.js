'use strict';
globalThis.SleighSound=class {
  constructor(){
    this.muted=false;this.beat=0;this.next=0;
    this.melody=[76,79,83,0,81,79,74,0,76,78,79,83,86,0,83,0,81,78,74,0,76,79,71,0,74,76,78,81,79,0,0,0];
  }
  start(){
    if(!window.AudioContext)return;
    if(!this.ctx){
      const ctx=this.ctx=new AudioContext();
      this.out=ctx.createGain();this.out.connect(ctx.destination);
      for(const bus of ['music','fx']){this[bus]=ctx.createGain();this[bus].connect(this.out)}
      const buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
      const a=buffer.getChannelData(0);
      for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(.35+Math.random()*.65);
      const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
      noise.buffer=buffer;noise.loop=true;filter.type='bandpass';filter.frequency.value=1650;
      this.runner=ctx.createGain();this.runner.gain.value=0;
      noise.connect(filter).connect(this.runner).connect(this.fx);noise.start();
    }
    if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
  }
  tick(game){
    if(!this.ctx)return;
    const ctx=this.ctx,t=ctx.currentTime, play=game.playing, opts=game.opts;
    this.out.gain.setTargetAtTime(this.muted||game.paused?0:1,t,.03);
    this.fx.gain.setTargetAtTime(opts.effects?1:0,t,.01);
    this.music.gain.setTargetAtTime(opts.music?(game.reading?.22:.8):0,t,.24);
    this.runner.gain.setTargetAtTime(play&&!game.ride.height?.048*game.ride.speed:0,t,.07);
    if(!game.paused&&t>this.next){
      const i=this.beat++%32,n=this.melody[i];
      if(n)this.note(n,.04,1.35,0,'music');
      if(i%4===0)this.note([55,50,52,55,50,52,50,55][i/4],.037,1.8,0,'music');
      this.next=t+.369;
    }
  }
  note(n,vol=.09,len=.65,delay=0,bus='fx'){
    if(!this.ctx)return;
    const ctx=this.ctx,start=ctx.currentTime+delay;
    for(const [multiple,gain] of [[1,1],[2.005,.24],[3.99,.07]]){
      const osc=ctx.createOscillator(),amp=ctx.createGain();
      osc.frequency.value=440*2**((n-69)/12)*multiple;
      amp.gain.setValueAtTime(.0001,start);
      amp.gain.exponentialRampToValueAtTime(vol*gain,start+.014);
      amp.gain.exponentialRampToValueAtTime(.0001,start+len);
      osc.connect(amp).connect(this[bus]);osc.start(start);osc.stop(start+len+.01);
    }
  }
  cue(event){
    if(!this.ctx)return;
    const seq={pickup:[88,95],right:[76,80,83],wrong:[60,57],glow:[67,71,74,79,83,86,91],jump:[71,79],midnight:[43,55,62,67],start:[67,74,79],
      bell:[91,86,91],pass:[79,83],bump:[49,42],magnet:[78,85,90],shield:[74,81,86],block:[93,88,93],miss:[72,67]}[event];
    seq?.forEach((n,i)=>this.note(n,event==='midnight'?.13:.075,event==='midnight'?3:.8,i*(event==='glow'?.19:event==='pickup'?.052:.1)));
    if(['bump','land','slide'].includes(event)){
      const a=this.runner.gain,t=this.ctx.currentTime;
      a.cancelScheduledValues(t);a.setValueAtTime(event==='bump'?.56:.24,t);a.setTargetAtTime(.03,t,.08);
    }
  }
};
