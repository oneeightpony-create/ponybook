/* node --test tests/pony-hymne.test.cjs */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const path = require("node:path");
const fs = require("node:fs");
const code = fs.readFileSync(path.join(__dirname, "../docs/javascripts/pony-hymne.js"), "utf8");
const loop = () => new Promise(resolve => setImmediate(resolve));

function environment({ ok = true, type = "audio/mpeg", source } = {}) {
  let header;
  let fetchCount = 0;
  let audioCount = 0;
  let playCount = 0;
  let active;
  let remount;
  const windowEvents = {};
  class Element {
    constructor(tag) { this.tag = tag; this.children = []; this.events = {}; this.attributes = {}; }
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
    play(){playCount++;this.paused=false;this.events.play?.();return Promise.resolve();}
    pause(){this.paused=true;this.events.pause?.();}
  }
  const context = {
    URL, location:{origin:"https://example.test"}, document:{
      currentScript:{ src:"https://example.test/ponybook/javascripts/pony-hymne.js" },
      documentElement:{lang:"de"},
      querySelector:()=>header,
      createElement:tag=>new Element(tag)
    },
    fetch:async()=>{fetchCount++;return {ok,headers:{get:()=>type}};},
    Audio:AudioMock, window:{addEventListener(name,fn){windowEvents[name]=fn;}},
    sessionStorage:{getItem:()=>null,setItem(){}},
    document$:{subscribe(fn){remount=fn;fn();}}
  };
  vm.runInNewContext(source ?? code, context);
  return { get fetchCount(){return fetchCount;}, get audioCount(){return audioCount;}, get playCount(){return playCount;},
    get header(){return header;}, get control(){return header.querySelector(".pb-hymn");}, get audio(){return active;},
    changeChapter(){newHeader();remount();}, pagehide(){windowEvents.pagehide?.();}, context };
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
test("User opt-in only, quiet default and persistent playback through chapter changes",async()=>{
  const e=environment(); await loop();
  assert.equal(e.audioCount,1); assert.equal(e.playCount,0);
  assert.equal(e.audio.preload,"none");assert.equal(e.audio.volume,0.12);
  const btn=e.control.querySelector(".pb-hymn-toggle");
  assert.equal(btn.attributes["aria-pressed"],"false");
  btn.events.click(); await loop(); assert.equal(e.playCount,1); assert.equal(btn.attributes["aria-pressed"],"true");
  e.changeChapter(); assert.equal(e.audioCount,1);assert.equal(e.playCount,1);
  assert.equal(e.control.querySelector(".pb-hymn-toggle").attributes["aria-pressed"],"true");
  e.control.querySelector(".pb-hymn-toggle").events.click();assert.equal(e.audio.paused,true);
});
test("Player controls use English labels and hide on an audio load error",async()=>{
  const e=environment();await loop();e.context.document.documentElement.lang="en";e.changeChapter();
  assert.equal(e.control.querySelector(".pb-hymn-toggle").attributes["aria-label"],"Play the OneEightPony anthem");
  e.audio.events.error();assert.equal(e.control,undefined);
});

test("Page hide stops playback without auto-resuming from BFCache",async()=>{
  const e=environment();await loop();
  e.control.querySelector(".pb-hymn-toggle").events.click();await loop();
  assert.equal(e.audio.paused,false);
  e.pagehide();assert.equal(e.audio.paused,true);assert.equal(e.playCount,1);
  assert.equal(e.control.querySelector(".pb-hymn-toggle").attributes["aria-pressed"],"false");
});
