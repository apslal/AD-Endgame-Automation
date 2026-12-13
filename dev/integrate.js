// Build-only candidate. Usage: node dev/integrate.js INPUT.txt VERSION OUTPUT.user.js
'use strict';
function integrate(source, core, adapter, version) {
 if(!/^\d+\.\d+(?:\.\d+)?$/.test(version))throw Error("invalid build version");
 const once=(s,from,to)=>{if(s.split(from).length!==2)throw Error("anchor mismatch: "+from.slice(0,90));return s.replace(from,()=>to);};
 let s=source;
 s=once(s,"// @version      4.3\n","// @version      "+version+"\n");
 s=once(s,"// @connect      127.0.0.1\n","// @connect      127.0.0.1\n// @connect      raw.githubusercontent.com\n// @grant        GM_info\n// @updateURL    https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/main/AD_Endgame.meta.js\n// @downloadURL  https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/main/AD_Endgame.user.js\n");
 const inline=core.replace(/^if\(typeof module=.*$/gm,"")+"\n"+adapter.replace(/^if\(typeof module=.*$/gm,"");
 const hook=`
// Development candidate: explicitly enabled only after single-tab confirmation.
// Never execute code received from the network.
let updater=null, updateLock=false, updateBoundary=null, updateAck=null, updateWaiting=false, updateFailedCycle=null, updateDrainAt=0, updateStatus='disabled', updateReloading=false;
const UPDATE_OPT='AD_safe_reload_opt_in_v1';
function updateEnabled(){try{return GM_getValue(UPDATE_OPT,false)===true;}catch(_){return false;}}
function updateSafe(){
 const p=game.player;
 try{
  const j=readResetJournal();
  return updateLock&&updateEnabled()&&!integrated.paused&&!integrated.error&&!!p&&p===ref&&key(p)===cycle&&updateBoundary===cycle&&safePre(p)&&game.GameStorage?.canSave?.()===true&&game.Autobuyer?.endgame?.isActive!==true&&j?.status==='confirmed'&&resetOrigin(j.cycle)===resetOrigin(cycle)&&j.cycle!==cycle&&Number(j.after)===Number(p.endgames)&&validResetResult(j,p);
 }catch(_){return false;}
}
function updateFlush(){
 const a=integrated.step1.log.exportData(),b=integrated.step2.log.exportData();
 saveResearch(true);
 return !a.storageError&&!b.storageError&&!a.telemetryError&&!b.telemetryError&&!researchError&&
 localStorage.getItem('AD-Endgame-Performance-v1-step1')===JSON.stringify(a.data)&&
 localStorage.getItem('AD-Endgame-Performance-v1-step2')===JSON.stringify(b.data)&&
 localStorage.getItem('AD-Integrated-v41-research')===JSON.stringify(research);
}
function requestUpdateBackup(){
 if(!monitorToken||monitorBusy||monitorQueue.length||!updateSafe()||updateWaiting)return false;
 const token=monitorToken,k=cycle,slot=game.GameStorage.currentSlot;
 let body;try{if(!updateFlush())return false;body=monitorBuild('manual_backup',true);const v=JSON.parse(body);if(!v.save||!v.performance||v.status.saveError||v.status.performanceError)return false;}catch(_){return false;}
 updateWaiting=true;updateAck=null;let settled=false;
 const done=ok=>{if(settled)return;settled=true;updateWaiting=false;
  if(ok&&monitorToken===token&&cycle===k&&game.GameStorage.currentSlot===slot&&updateSafe())updateAck={cycle:k,slot,token,at:Date.now()};
  else {updateFailedCycle=k;updateStatus='external_backup_failed';}
 };
 try{GM_xmlhttpRequest({method:'POST',url:MONITOR_URL,headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},data:body,anonymous:true,timeout:10000,onload:r=>{try{const j=JSON.parse(r.responseText);done(r.status===200&&j.ok===true&&j.saveWritten===true&&j.performanceWritten===true&&!j.saveError);}catch(_){done(false);}},onerror:()=>done(false),ontimeout:()=>done(false),onabort:()=>done(false)});}catch(_){done(false);}
 setTimeout(()=>done(false),12000);return true;
}
function updateAckValid(){return !monitorToken||!!updateAck&&updateAck.cycle===cycle&&updateAck.slot===game.GameStorage.currentSlot&&updateAck.token===monitorToken&&Date.now()>=updateAck.at&&Date.now()-updateAck.at<15000;}
function updateCheckpoint(){
 if(updateReloading)return true;
 if(!updater||!updateSafe()||updateFailedCycle===cycle)return false;
 if(updateWaiting)return true;
 const result=updater.checkpoint();
 updateStatus=result;
 if(result==='reload_requested'){updateReloading=true;return true;}
 if(result==='unsafe'&&monitorToken&&!updateAckValid()){
  if(monitorBusy||monitorQueue.length){
   if(!updateDrainAt)updateDrainAt=Date.now();
   if(Date.now()-updateDrainAt<30000)return true;
  }else if(requestUpdateBackup())return true;
  updateFailedCycle=cycle;
 }
 if(result==='blocked')updateFailedCycle=cycle;
 return false;
}
function initUpdate(){
 if(updater||!updateLock)return;
 try{
  if(!game.player||integrated.error||integrated.step1.fault()||integrated.step2.fault()||resetCheckedCycle!==key(game.player))return;
  const running=GM_info.script.version;
  updater=createSafeUpdater({running,now:Date.now,get:GM_getValue,set:GM_setValue,safe:()=>updateSafe()&&updateAckValid(),prepare:()=>saveAtCheckpoint(game,localStorage,updateFlush,()=>updateSafe()&&updateAckValid()),reload:()=>{updateReloading=true;try{location.reload();}catch(e){updateReloading=false;throw e;}},report:s=>{updateStatus=s;}});
  startRemotePoll(GM_xmlhttpRequest,v=>{if(updater)updater.observe(v);},setInterval);
 }catch(e){updateStatus='init_failed';console.warn('[AD updater]',e);}
}
try{
 GM_registerMenuCommand('AD 안전 자동 새로고침 설정',()=>{if(updateEnabled()){GM_setValue(UPDATE_OPT,false);updateStatus='disabled';return;}if(confirm('게임 탭을 하나만 열었으며 기존 스크립트의 다른 실행 인스턴스가 없음을 확인했습니다. 다음 안전한 엔드게임 회차 경계에서 자동 저장 후 새로고침을 허용합니까?'))GM_setValue(UPDATE_OPT,true);});
 GM_registerMenuCommand('AD 업데이트 상태',()=>alert(updateStatus));
}catch(_){}
`;
 s=once(s,"function run(){",inline+"\n"+hook+"\nfunction run(){");
 s=once(s,"if(p!==ref||k!==cycle){owned=[];","if(p!==ref||k!==cycle){updateBoundary=ref&&cycle!==k?k:null;updateAck=null;updateDrainAt=0;owned=[];");
 s=once(s,"if(resetCheckedCycle!==k){verifyResetJournal(p);resetCheckedCycle=k;}integrated.resetReady=false;","if(resetCheckedCycle!==k){verifyResetJournal(p);resetCheckedCycle=k;}if(updateCheckpoint())return;updateBoundary=null;integrated.resetReady=false;");
 s=once(s,"function run(){if(busy||","function run(){if(updateReloading||busy||");
 const tail='if(integrated.step1&&integrated.step2){setInterval(run,250);setInterval(monitorTick,1000);run();monitorTick();}else console.error("[AD v4.3] 모듈 초기화 실패: 기존 스크립트 비활성화 후 새로고침");';
 s=once(s,tail,`if(integrated.step1&&integrated.step2){
 const start=()=>{setInterval(()=>{run();initUpdate();},250);setInterval(()=>{if(!updateWaiting&&!updateReloading)monitorTick();},1000);run();initUpdate();monitorTick();};
 if(navigator.locks?.request){
  navigator.locks.request('AD-Endgame-Integrated-single-instance-v1',{ifAvailable:true,mode:'exclusive'},lock=>{
   if(!lock){console.error('[AD] Another integrated instance holds the game lock. Automation not started.');return;}
   updateLock=true;start();return new Promise(()=>{});
  }).catch(e=>console.error('[AD] Lock request failed; automation not started',e));
 }else{console.warn('[AD] Web Locks unavailable; safe auto-reload disabled');start();}
}else console.error("[AD v4.3] 모듈 초기화 실패: 기존 스크립트 비활성화 후 새로고침");`);
 return s;
}
if(require.main===module){const fs=require('node:fs'),path=require('node:path');const [input,version,output]=process.argv.slice(2);if(!input||!version||!output)throw Error('input/version/output required');const source=fs.readFileSync(input,'utf8');const core=fs.readFileSync(path.join(__dirname,'safe-updater.js'),'utf8');const adapter=fs.readFileSync(path.join(__dirname,'game-adapter.js'),'utf8');const result=integrate(source,core,adapter,version);new Function(result);fs.writeFileSync(output,result,{flag:'wx'});}
module.exports={integrate};
