// Candidate adapter. Inline after safe-updater.js; no auto-execution.
'use strict';
function saveAtCheckpoint(game, storage, flush, stillSafe) {
  if(stillSafe()!==true)throw Error("Unsafe checkpoint");
  const g=game.GameStorage,s=game.GameSaveSerializer,p=game.player;
  if(!g||!s||typeof g.canSave!=="function"||g.canSave()!==true||typeof g.save!=="function"||typeof s.serialize!=="function"||typeof s.deserialize!=="function")throw Error("Save API unavailable");
  const slot=g.currentSlot,key=g.localStorageKey;
  if(!Number.isInteger(slot)||slot<0||slot>2||!["dimensionSave","dimensionTestSave"].includes(key)||g.saves?.[slot]!==p)throw Error("Active slot mismatch");
  if(flush()!==true||stillSafe()!==true||g.canSave()!==true||game.player!==p||g.currentSlot!==slot||g.saves[slot]!==p)throw Error("Flush or checkpoint failed");
  g.save(true,false);
  const root=storage.getItem(key),expected=s.serialize({current:slot,saves:g.saves});
  if(typeof root!=="string"||root!==expected||!root.startsWith("AntimatterDimensionsEndgameSavefileFormatAAB")||!root.endsWith("EndOfSavefile"))throw Error("Native save verification failed");
  const decoded=s.deserialize(root);
  if(!decoded||decoded.current!==slot||!decoded.saves?.[slot])throw Error("Saved slot invalid");
  return {slot,root};
}
function startRemotePoll(request, observe, timer) {
  const url="https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/main/AD_Endgame.meta.js";
  const base=url.slice(0,url.lastIndexOf("/"));
  let pending=false;
  const poll=()=>{if(pending)return;pending=true;let done=false;
    const finish=v=>{if(done)return;done=true;pending=false;observe(v);};
    try{request({method:"GET",url,anonymous:true,timeout:10000,headers:{"Cache-Control":"no-cache"},onload:r=>{try{finish(r.status===200&&(!r.finalUrl||r.finalUrl===url)?parseReleaseMetadata(r.responseText,base):null);}catch(_){finish(null);}},onerror:()=>finish(null),ontimeout:()=>finish(null),onabort:()=>finish(null)});}catch(_){finish(null);}
  };poll();return timer(poll,1800000);
}
if(typeof module==='object'&&module.exports)module.exports={saveAtCheckpoint,startRemotePoll};
