'use strict';
const {createSafeUpdater,parseReleaseMetadata}=require('./safe-updater.js');
function runTests(create,parse) {
  let passed=0;const assert=(a,b)=>{if(a!==b)throw Error(JSON.stringify({a,b,passed}));passed++;};
  const H=21600000;function env(){const values=new Map();let clock=100000,good=true,broken=false,readback=true,reloads=0,prepares=0;
    const deps={running:"4.3",now:()=>clock,get:(k,v)=>values.has(k)?values.get(k):v,set:(k,v)=>{if(readback)values.set(k,v);},safe:()=>good,prepare:()=>{prepares++;if(broken)throw Error("save");return {slot:0,root:"verified-save"};},reload:()=>reloads++};
    return {deps,values,advance:t=>clock+=t,safe:v=>good=v,broken:v=>broken=v,readback:v=>readback=v,reloads:()=>reloads,prepares:()=>prepares};}
  let e=env(),u=create(e.deps);
  assert(u.observe("4.3"),"current");assert(u.observe("4.4"),"update_seen");assert(u.checkpoint(),"waiting");
  e.advance(H);u.observe("4.4");e.safe(false);assert(u.checkpoint(),"unsafe");assert(e.prepares(),0);
  e.safe(true);e.broken(true);assert(u.checkpoint(),"blocked");assert(e.reloads(),0);
  e.broken(false);e.advance(1800000);u.observe("4.4");e.readback(false);assert(u.checkpoint(),"blocked");assert(e.reloads(),0);
  e.readback(true);e.advance(1800000);u.observe("4.4");assert(u.checkpoint(),"reload_requested");assert(e.reloads(),1);
  u=create(e.deps);assert(u.checkpoint(),"remote_unconfirmed");u.observe("4.4");assert(u.checkpoint(),"waiting");e.advance(H);u.observe("4.4");assert(u.checkpoint(),"reload_requested");assert(e.reloads(),2);
  u=create(e.deps);e.advance(H);assert(u.checkpoint(),"attempt_limit");assert(e.reloads(),2);
  assert(u.observe("4.3.5"),"older_remote_ignored");assert(u.checkpoint(),"attempt_limit");
  e.deps.running="4.4";u=create(e.deps);assert(u.checkpoint(),"loaded");assert(e.reloads(),2);
  assert(u.observe("4.5"),"update_seen");assert(u.checkpoint(),"waiting");e.advance(H);assert(u.checkpoint(),"remote_unconfirmed");u.observe(null);assert(u.checkpoint(),"remote_unconfirmed");
  e.values.set("AD_safe_update_journal_v1","not-json");assert(u.checkpoint(),"blocked");assert(e.reloads(),2);
  assert(u.observe("bad"),"invalid_version");
  const base="https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/main";
  const metadata=`// ==UserScript==\n// @name AD Endgame Korean Integrated v4.3\n// @namespace AD-Endgame-Integrated\n// @match https://gyeol0710.github.io/antimatter-dimensions-endgame-korean/*\n// @version 4.4\n// @updateURL ${base}/AD_Endgame.meta.js\n// @downloadURL ${base}/AD_Endgame.user.js\n// ==/UserScript==\n`;
  assert(parse(metadata,base),"4.4");assert(parse(metadata.replace("4.4","abc"),base),null);assert(parse(metadata.replace("AD_Endgame.user.js","other.js"),base),null);assert(parse(metadata.replace("// @version 4.4","// @version 4.4\n// @version 4.5"),base),null);
  return passed;
}
console.log('Assertions passed:',runTests(createSafeUpdater,parseReleaseMetadata));
