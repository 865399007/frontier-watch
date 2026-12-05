import musicURL from "./audio/town-theme.mp3?url";
const MUSIC_POSITION="frontier.music.playhead.v1";

// Each phrase is one bar of eighth notes. Zero leaves space for the accompaniment.
export type MusicScene = "market" | "campaign" | "garrison" | "battle";
const scores = {
  market: {
    bpm: 94, roots: [50,55,52,50,55,57,52,50],
    melody: [[74,0,76,78,81,0,78,76],[74,71,0,69,71,0,74,0],
      [76,0,78,81,83,81,0,78],[76,74,0,0,69,0,71,0],
      [78,81,0,83,86,0,83,81],[81,0,78,76,74,76,0,69],
      [71,74,76,0,78,76,74,71],[74,0,0,0,0,69,71,0]],
  },
  campaign: {
    bpm: 72, roots: [48,53,45,55,48,53,50,55],
    melody: [[67,0,0,69,72,0,0,0],[69,0,67,0,65,0,0,0],
      [64,0,67,0,69,0,72,0],[71,0,0,0,67,0,0,0],
      [72,0,0,74,76,0,0,0],[77,0,76,0,72,0,69,0],
      [74,0,69,0,65,0,0,0],[67,0,0,0,62,0,0,0]],
  },
  garrison: {
    bpm: 86, roots: [50, 53, 48, 55, 50, 46, 48, 45],
    melody: [[69,0,0,65,67,69,0,0],[72,0,69,0,65,0,0,0],
      [67,0,64,67,72,0,0,0],[70,0,69,0,67,0,0,0],
      [74,0,72,0,69,0,65,0],[65,0,67,0,70,0,0,0],
      [72,0,67,0,64,67,0,0],[69,0,64,0,61,0,0,0]],
  },
  battle: {
    bpm: 112, roots: [50,50,46,48,50,53,48,45],
    melody: [[62,0,65,0,69,67,65,0],[62,0,0,65,69,0,72,0],
      [70,0,65,0,62,0,65,0],[67,0,63,65,67,0,0,0],
      [69,0,72,0,74,72,69,0],[72,0,69,0,65,0,69,0],
      [67,0,70,0,72,0,67,0],[69,0,64,0,61,0,0,0]],
  },
};

export class SceneMusic {
  private scene: MusicScene | null = null;
  private bus?: GainNode;
  private timer?: number;
  private town?:HTMLAudioElement;
  private townGain?:GainNode;
  private townPending?:Promise<void>;
  private townFailed=false;
  private cachedTrackURL?:string;
  private preparingTrack?:Promise<void>;
  private step = 0;
  private next = 0;

  set(ctx: AudioContext | undefined, scene: MusicScene | null) {
    if (scene === this.scene) {
      if (ctx && scene && !this.townFailed) this.playTown(ctx);
      return;
    }
    if(!scene || !ctx)this.pauseTown();
    window.clearInterval(this.timer);
    if (this.bus) {
      const old = this.bus, now = old.context.currentTime;
      old.gain.cancelScheduledValues(now);
      old.gain.setTargetAtTime(0, now, .034);
      window.setTimeout(() => old.disconnect(), 220);
      this.bus = undefined;
    }
    this.scene = scene;
    if (!ctx || !scene) return;
    if(!this.townFailed) this.playTown(ctx);
    else this.startScore(ctx,scene);
  }

  private pauseTown(){
    const media=this.town;
    if(media){
      // Entering a level uses a new document. Persist only this tab's playhead.
      if(!media.paused && Number.isFinite(media.duration) && Number.isFinite(media.currentTime)){
        try{sessionStorage.setItem(MUSIC_POSITION,String(media.currentTime));}catch{}
      }
      media.pause();
    }
    const bus=this.townGain;
    if(bus){
      const t=bus.context.currentTime;
      bus.gain.cancelScheduledValues(t);
      bus.gain.setValueAtTime(0,t);
    }
  }

  private rememberedPosition(){
    try{return Number(sessionStorage.getItem(MUSIC_POSITION))||0;}catch{return 0;}
  }

  private restorePlayhead(media:HTMLAudioElement){
    try{
      const saved=this.rememberedPosition();
      if(Number.isFinite(saved)&&saved>0&&Number.isFinite(media.duration)&&media.duration>0){
        const time=saved%media.duration;
        if(Math.abs(media.currentTime-time)>.15)media.currentTime=time;
      }
    }catch{}
  }

  // Every active scene shares the streaming player, not a new instance per route.
  private playTown(ctx:AudioContext){
    if(this.townPending || this.preparingTrack || this.town?.paused===false)return;
    if(!this.town && !this.cachedTrackURL && this.rememberedPosition()>.15){
      // Some static hosts ignore Range. A small local Blob still supports immediate seeking.
      this.preparingTrack=fetch(musicURL).then(response=>{
        if(!response.ok)throw Error("BGM fetch failed");
        return response.blob();
      }).then(blob=>{this.cachedTrackURL=URL.createObjectURL(blob);},()=>{
        this.cachedTrackURL=musicURL;
      }).finally(()=>{
        this.preparingTrack=undefined;
        if(this.scene)this.playTown(ctx);
      });
      return;
    }
    const fallback=()=>{
      if(this.townFailed)return;
      this.townFailed=true;this.pauseTown();
      if(this.scene)this.startScore(ctx,this.scene);
    };
    try{
      if(!this.town){
        const media=new Audio();
        media.loop=true;media.preload="none";
        media.addEventListener("loadedmetadata",()=>this.restorePlayhead(media),{once:true});
        media.src=this.cachedTrackURL??musicURL;
        const gain=ctx.createGain();gain.gain.value=0;
        ctx.createMediaElementSource(media).connect(gain).connect(ctx.destination);
        media.addEventListener("error",fallback,{once:true});
        this.town=media;this.townGain=gain;
      }
      const media=this.town, gain=this.townGain!;
      if(media.readyState>=1)this.restorePlayhead(media);
      const t=ctx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(.55,t+.30);
      let interrupted=false;
      const play=media.play();
      this.townPending=play;
      void play.then(()=>{
        if(!this.scene)this.pauseTown();
      },(error:DOMException)=>{
        // The next pointer or key gesture retries on browsers that block autoplay.
        if(error?.name==="AbortError")interrupted=true;
        else if(error?.name!=="NotAllowedError")fallback();
      }).finally(()=>{
        if(this.townPending===play){
          this.townPending=undefined;
          if(interrupted && this.scene && !this.townFailed)this.playTown(ctx);
        }
      });
    }catch{fallback();}
  }

  private startScore(ctx:AudioContext,scene:MusicScene){
    const bus = ctx.createGain();
    this.bus = bus;
    bus.connect(ctx.destination);
    bus.gain.setValueAtTime(0, ctx.currentTime);
    bus.gain.linearRampToValueAtTime(.25, ctx.currentTime + .35);
    this.step = 0;
    this.next = ctx.currentTime + .035;
    const tick = () => {
      if (ctx.state !== "running") return;
      this.next = Math.max(this.next, ctx.currentTime + .005);
      while (this.next < ctx.currentTime + .20) {
        this.beat(ctx, bus, scene, this.next, this.step++);
        this.next += 30 / scores[scene].bpm;
      }
    };
    tick();
    this.timer = window.setInterval(tick, 60);
  }

  private beat(ctx: AudioContext, bus: GainNode, scene: MusicScene, at: number, step: number) {
    const score = scores[scene], bar = Math.floor(step / 8) % 8, slot = step % 8;
    const root = score.roots[bar], note = score.melody[bar][slot], unit = 30 / score.bpm;
    function voice(pitch: number, duration: number, gain: number, type: OscillatorType, attack: number, drop = 0) {
      const oscillator = ctx.createOscillator(), envelope = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(440 * 2 ** ((pitch - 69) / 12), at);
      if (drop) oscillator.frequency.exponentialRampToValueAtTime(drop, at + duration);
      envelope.gain.setValueAtTime(.0001, at);
      envelope.gain.exponentialRampToValueAtTime(gain, at + attack);
      envelope.gain.exponentialRampToValueAtTime(.0001, at + duration);
      oscillator.connect(envelope).connect(bus);
      oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
      oscillator.start(at);
      oscillator.stop(at + duration + .01);
    }
    if (scene === "market") {
      if (note) {
        voice(note, unit * 1.9, .32, "triangle", .013);
        voice(note + 12, unit * .70, .065, "sine", .008);
      }
      if (slot % 2 === 0) voice(root + [0,7,12,7][slot/2], unit * 2.2, .20, "sine", .014);
      if (slot === 3 || slot === 7) voice(82, .055, .07, "triangle", .004, 360);
    } else if (scene === "campaign") {
      if (note) voice(note, unit * 3.2, .32, "sine", .09);
      if (slot === 0 || slot === 4) voice(root - 12, unit * 4.4, .20, "triangle", .11);
      if (slot % 2 === 0) voice(root + [12,19,24,19][slot/2], unit * 2.3, .17, "triangle", .018);
    } else if (scene === "garrison") {
      if (note) voice(note, unit * 1.9, .32, "triangle", .065);
      if (slot % 2 === 0) voice(root + [0, 7, 12, 7][slot / 2], unit * 1.8, .21, "sine", .018);
      if (slot === 0 || slot === 6) voice(44, .16, .20, "sine", .008, 48);
    } else {
      if (note) voice(note, unit * 1.7, .28, "triangle", .035);
      if (slot % 2 === 0) voice(root - (slot === 6 ? 5 : 12), unit * 1.6, .30, "triangle", .015);
      if ([0,3,4,6].includes(slot)) voice(41, .17, slot === 0 ? .43 : .20, "sine", .005, 43);
    }
  }
}
