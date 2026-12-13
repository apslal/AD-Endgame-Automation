// Candidate, not an installable userscript. No game operations at module level.
'use strict';
function createSafeUpdater(d) {
  const J="AD_safe_update_journal_v1", B="AD_safe_update_backup_v1";
  const H=6*60*60*1000, M=30*60*1000;
  const version=x=>typeof x==="string"&&/^(0|[1-9]\d{0,5})(\.(0|[1-9]\d{0,5})){0,3}$/.test(x);
  function cmp(a,b){if(!version(a)||!version(b))throw Error("Invalid version");const aa=a.split(".").map(Number),bb=b.split(".").map(Number);for(let i=0;i<4;i++){const delta=(aa[i]||0)-(bb[i]||0);if(delta)return Math.sign(delta);}return 0;}
  function read(){const v=d.get(J,null);if(v===null)return null;if(typeof v!=="string")throw Error("Invalid journal");const j=JSON.parse(v);if(j.schema!==1||!version(j.target)||!Number.isSafeInteger(j.firstSeen)||j.firstSeen<0||!Number.isInteger(j.attempts)||j.attempts<0||j.attempts>2||!Number.isSafeInteger(j.lastAttempt)||j.lastAttempt<0||!["waiting","reload_requested","loaded"].includes(j.status))throw Error("Invalid journal");return j;}
  function write(k,v){const raw=JSON.stringify(v);d.set(k,raw);if(d.get(k,null)!==raw)throw Error("Storage readback failed");}
  function report(s){try{d.report?.(s);}catch(_){}return s;}
  let retryAt=0, observedTarget=null, observedAt=-1;
  function observe(target){observedTarget=null;observedAt=-1;try{if(!version(target)||!version(d.running))return report("invalid_version");let j=read();if(j&&cmp(d.running,j.target)>=0&&j.status!=="loaded"){j={...j,status:"loaded"};write(J,j);}
    if(cmp(target,d.running)<=0)return report("current");
    if(j&&cmp(target,j.target)<0)return report("older_remote_ignored");
    if(!j||cmp(target,j.target)>0){write(J,{schema:1,target,firstSeen:d.now(),lastAttempt:0,attempts:0,status:"waiting"});retryAt=0;}
    observedTarget=target;observedAt=d.now();return report("update_seen");
  }catch(_){return report("journal_error");}}
  function checkpoint(){try{const j=read();if(!j)return "idle";if(cmp(d.running,j.target)>=0){if(j.status!=="loaded")write(J,{...j,status:"loaded"});return "loaded";}
    if(j.attempts>=2)return "attempt_limit";
    if(observedTarget!==j.target||d.now()<observedAt||d.now()-observedAt>35*60*1000)return "remote_unconfirmed";
    const n=d.now();if(n<j.firstSeen||n<j.lastAttempt||n<retryAt||n-j.firstSeen<H||(j.attempts&&n-j.lastAttempt<H))return "waiting";
    if(d.safe()!==true)return "unsafe";
    retryAt=n+M;
    const backup=d.prepare();if(!backup||typeof backup.root!=="string"||!backup.root||!Number.isInteger(backup.slot)||backup.slot<0||backup.slot>2)throw Error("Save failed");
    write(B+":"+backup.slot+":"+j.attempts,{schema:1,target:j.target,at:n,slot:backup.slot,root:backup.root});
    if(d.safe()!==true)throw Error("Checkpoint changed");
    write(J,{...j,attempts:j.attempts+1,lastAttempt:n,status:"reload_requested"});
    d.reload();return report("reload_requested");
  }catch(_){return report("blocked");}}
  return {observe,checkpoint};
}
function parseReleaseMetadata(raw, base) {
  if(typeof raw!=="string"||raw.length>16000)return null;
  const m=raw.match(/^\s*\/\/ ==UserScript==\r?\n([\s\S]*?)^\/\/ ==\/UserScript==/m);if(!m)return null;
  const get=k=>{const a=[...m[1].matchAll(new RegExp("^//\\s+@"+k+"\\s+([^\\r\\n]+)$","gm"))];return a.length===1?a[0][1].trim():null;};
  if(get("name")!=="AD Endgame Korean Integrated v4.3"||get("namespace")!=="AD-Endgame-Integrated"||get("match")!=="https://gyeol0710.github.io/antimatter-dimensions-endgame-korean/*"||get("updateURL")!==base+"/AD_Endgame.meta.js"||get("downloadURL")!==base+"/AD_Endgame.user.js")return null;
  const v=get("version");return typeof v==="string"&&/^(0|[1-9]\d{0,5})(\.(0|[1-9]\d{0,5})){0,3}$/.test(v)?v:null;
}
if(typeof module==='object'&&module.exports)module.exports={createSafeUpdater,parseReleaseMetadata};
