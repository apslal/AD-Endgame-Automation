'use strict';
const {saveAtCheckpoint}=require('./game-adapter.js');
function adapterTests(save) {
 let passed=0;const assert=(a,b)=>{if(a!==b)throw Error(JSON.stringify({a,b}));passed++;};
 const prefix="AntimatterDimensionsEndgameSavefileFormatAAB",suffix="EndOfSavefile";
 function setup(){const map=new Map(),p={endgames:42},game={player:p};let writable=true,allowed=true,flushOk=true,calls=0;
  game.GameSaveSerializer={serialize:x=>prefix+JSON.stringify(x)+suffix,deserialize:x=>JSON.parse(x.slice(prefix.length,-suffix.length))};
  game.GameStorage={currentSlot:0,localStorageKey:"dimensionSave",saves:{0:p,1:{endgames:1}},canSave:()=>allowed,save(){calls++;if(writable)map.set(this.localStorageKey,game.GameSaveSerializer.serialize({current:this.currentSlot,saves:this.saves}));}};
  return {game,storage:{getItem:k=>map.get(k)??null},flush:()=>flushOk,safe:()=>allowed,allow:x=>allowed=x,writable:x=>writable=x,flushOk:x=>flushOk=x,calls:()=>calls};}
 const call=e=>save(e.game,e.storage,e.flush,e.safe);
 const blocked=e=>{try{call(e);return false;}catch(_){return true;}};
 let e=setup();assert(call(e).slot,0);assert(e.calls(),1);
 e=setup();e.allow(false);assert(blocked(e),true);assert(e.calls(),0);
 e=setup();e.flushOk(false);assert(blocked(e),true);assert(e.calls(),0);
 e=setup();e.writable(false);assert(blocked(e),true);assert(e.calls(),1);
 e=setup();e.game.GameStorage.currentSlot=1;assert(blocked(e),true);assert(e.calls(),0);
 e=setup();e.game.GameSaveSerializer.deserialize=()=>null;assert(blocked(e),true);
 e=setup();e.game.GameStorage.localStorageKey="unexpected";assert(blocked(e),true);assert(e.calls(),0);
 return passed;
}
console.log('Assertions passed:',adapterTests(saveAtCheckpoint));
