/* node --test tests/pony-hymne.test.cjs */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const path = require("node:path");
const fs = require("node:fs");
const code = fs.readFileSync(path.join(__dirname, "../docs/javascripts/pony-hymne-v5.js"), "utf8");
const loop = () => new Promise(resolve => setImmediate(resolve));

function environment({ ok = true, type = "audio/mpeg", source, block = false, preferences = null, session = null, analyse = false, reduced = false } = {}) {
  let header;
  let fetchCount = 0;
  let audioCount = 0;
  let playCount = 0;
  let active;
  let remount;
  let permitted = !block;
  let prefs = preferences;
  let sessionState = session;
  const docEvents = {};
  let raf; let frames = 0;
  const windowEvents = {};
  class Element {
    constructor(tag) { this.tag = tag; this.children = []; this.events = {}; this.attributes = {}; this.style = { values: {}, setProperty(k,v){ this.values[k]=v; } }; }
    setAttribute(k,v) { this.attributes[k] = v; }
    append(...children) { for(const child of children){ child.parentNode=this; this.children.push(child); } }
    insertBefore(child, before) { child.parentNode=this; this.children.splice(this.children.indexOf(before),0,child); }
    querySelector(selector) { return this.children.find(x=>selector==="."+x.className); }
    addEventListener(name,fn){ this.events[name]=fn; }
    remove() { if(this.parentNode){this.parentNode.children=this.parentNode.children.filter(c=>c!==this);this.parentNode=null;} }
    get isConnected(){return this===header||Boolean(this.parentNode?.isConnected);}
  }
  function newHeader(){ header=new Element("header"); const search=new Element("div"); search.className="md-search";header.append(search); }
  newHeader();
  class AudioMock {
    constructor(){audioCount++;active=this;this.paused=true;this.currentTime=0;this.events={};}
    addEventListener(name,fn){this.events[name]=fn;}
    play(){playCount++;if(!permitted)return Promise.reject(new Error("NotAllowedError"));this.paused=false;this.events.play?.();return Promise.resolve();}
    pause(){this.paused=true;this.events.pause?.();}
  }
  const context = {
    URL, location:{origin:"https://example.test"}, document:{
      currentScript:{ src:"https://example.test/ponybook/javascripts/pony-hymne-v5.js" },
      documentElement:{lang:"de"},
      querySelector:()=>header,
      createElement:tag=>new Element(tag),
      addEventListener(name,fn){docEvents[name]=fn;}
    },
    fetch:async()=>{fetchCount++;return {ok,headers:{get:()=>type}};},
    Audio:AudioMock, window:{addEventListener(name,fn){windowEvents[name]=fn;}},
    localStorage:{getItem:()=>prefs,setItem(k,v){prefs=v;}},
    requestAnimationFrame(fn){raf=fn;return ++frames;},cancelAnimationFrame(){raf=null;},
    sessionStorage:{getItem:()=>sessionState,setItem(k,v){sessionState=v;}},
    document$:{subscribe(fn){remount=fn;fn();}}
  };
  if(analyse) context.window.AudioContext=class { constructor(){this.state="running";this.sampleRate=48000;this.destination={};} createMediaElementSource(){return {connect(){}};} createAnalyser(){return {fftSize:1024,frequencyBinCount:512,connect(){},getByteFrequencyData(a){for(let i=0;i<a.length;i++)a[i]=i%2?70:180;}};} createGain(){return {gain:{value:1},connect(){}};} };
  context.window.matchMedia=()=>({matches:reduced});
  vm.runInNewContext(source ?? code, context);
  return { get fetchCount(){return fetchCount;}, get audioCount(){return audioCount;}, get playCount(){return playCount;},
    get header(){return header;}, get control(){return header.querySelector(".pb-hymn");}, get audio(){return active;},
    changeChapter(){newHeader();remount();}, pagehide(){windowEvents.pagehide?.();},
    gesture(){permitted=true;docEvents.click?.({target:{}});}, videoPlay(v){docEvents.play?.({target:v});}, videoStop(v){docEvents.pause?.({target:v});},
    get prefs(){return JSON.parse(prefs||"{}");}, get session(){return JSON.parse(sessionState||"{}");}, tick(){raf?.();}, context };
}
test("No configuration means no request or button", async()=>{
  const e=environment({source:code.replace(/const AUDIO_ASSET = "[^"]*";/, 'const AUDIO_ASSET = "";')});
  await loop(); assert.equal(e.fetchCount,0); assert.equal(e.audioCount,0); assert.equal(e.control,undefined);
});
test("Absent or misleading HTML response never creates a player",async()=>{
  for(const options of [{ok:false},{type:"text/html"}]){
    const e=environment(options);await loop();assert.equal(e.fetchCount,1);assert.equal(e.audioCount,0);assert.equal(e.control,undefined);
  }
});

test("Attempts quiet autoplay; manual pause persists and chapter mount keeps audio",async()=>{
 const e=environment();await loop();
 assert.equal(e.playCount,1);assert.equal(e.audio.volume,.08);assert.equal(e.audio.paused,false);
 const btn=e.control.querySelector(".pb-hymn-toggle");
 assert.equal(btn.attributes["aria-pressed"],"true");
 assert.equal(btn.querySelector(".pb-hymn-icon").children.length,5);
 assert.equal(btn.children[0].className,"pb-hymn-speaker");
 assert.ok(btn.children[0].innerHTML.includes("<svg"));
 e.changeChapter();assert.equal(e.audioCount,1);assert.equal(e.playCount,1);
 e.control.querySelector(".pb-hymn-toggle").events.click();
 assert.equal(e.audio.paused,true);assert.equal(e.session.enabled,false);
 e.gesture();await loop();assert.equal(e.playCount,1);
 const revisit=environment({preferences:JSON.stringify(e.prefs),session:JSON.stringify(e.session)});await loop();assert.equal(revisit.playCount,0);
 const fresh=environment({preferences:JSON.stringify({volume:.08,enabled:false})});await loop();assert.equal(fresh.playCount,1);
});
test("Browser-blocked autoplay starts at first interaction",async()=>{
 const e=environment({block:true});await loop();assert.equal(e.audio.paused,true);
 assert.equal(e.control.querySelector(".pb-hymn-toggle").attributes["data-state"],"ready");
 e.gesture();await loop();assert.equal(e.audio.paused,false);assert.equal(e.playCount,2);
});
test("English labels, video pauses and restores music, pagehide and errors",async()=>{
 const e=environment();await loop();e.context.document.documentElement.lang="en";e.changeChapter();
 assert.equal(e.control.querySelector(".pb-hymn-toggle").attributes["aria-label"],"Mute music");
 const v={tagName:"VIDEO"};e.videoPlay(v);assert.equal(e.audio.paused,true);e.videoStop(v);await loop();assert.equal(e.audio.paused,false);
 e.pagehide();assert.equal(e.audio.paused,true);e.audio.events.error();assert.equal(e.control,undefined);
});
test("Equalizer uses analyser samples and gain retains quiet volume",async()=>{
 const e=environment({analyse:true});await loop();assert.equal(e.audio.volume,1);
 const bars=e.control.querySelector(".pb-hymn-toggle").querySelector(".pb-hymn-icon").children;
 const initial=bars.map(x=>x.style.values["--pb-level"]);e.tick();
 assert.notDeepEqual(bars.map(x=>x.style.values["--pb-level"]),initial);
 assert.ok(bars.every(x=>Number(x.style.values["--pb-level"])>=.07));
});

test("Reduced motion still gives responsive real frequency feedback",async()=>{
 const e=environment({analyse:true,reduced:true});await loop();
 const bars=e.control.querySelector(".pb-hymn-toggle").querySelector(".pb-hymn-icon").children;
 const initial=bars.map(x=>x.style.values["--pb-level"]);e.tick();
 assert.notDeepEqual(bars.map(x=>x.style.values["--pb-level"]),initial);
});

test("Silent hero video does not interrupt the anthem",async()=>{
 const e=environment();await loop();
 const hero={tagName:"VIDEO",classList:{contains:c=>c==="pb-hero-ride-video"}};
 e.videoPlay(hero);assert.equal(e.audio.paused,false);
 e.videoStop(hero);assert.equal(e.audio.paused,false);
});