'use strict';
// Test the actual generated hook with a fake game and authenticated receiver callback.
const fs=require('node:fs');
function verifyHook(hook) {
 const make=new Function(`
 let clock=100000, cycle='x:1:2', ref={endgames:2}, resetCheckedCycle=cycle;
 const game={player:ref,GameStorage:{canSave:()=>true,currentSlot:0},Autobuyer:{endgame:{isActive:false}}};
 let journal={status:'confirmed',cycle:'x:1:1',after:2},preSafe=true,valid=true, opt=true, pendingRequest=null, requests=0, timers=[];
 let monitorToken='token',monitorBusy=false,monitorQueue=[],researchError=null,research={samples:[]};
 const store=new Map(),localStorage={getItem:k=>store.get(k)??null};
 const a={data:{cycles:[]}},b={data:{cycles:[]}};
 const integrated={paused:false,error:null,step1:{log:{exportData:()=>a},fault:()=>null},step2:{log:{exportData:()=>b},fault:()=>null}};
 store.set('AD-Endgame-Performance-v1-step1',JSON.stringify(a.data));store.set('AD-Endgame-Performance-v1-step2',JSON.stringify(b.data));store.set('AD-Integrated-v41-research',JSON.stringify(research));
 const key=()=>cycle,readResetJournal=()=>journal,resetOrigin=k=>k.split(':').slice(0,-1).join(':'),safePre=()=>preSafe,validResetResult=()=>valid,saveResearch=()=>{},monitorBuild=()=>JSON.stringify({save:'save',performance:{ok:true},status:{}}),MONITOR_URL='http://127.0.0.1:17843/telemetry';
 const GM_getValue=()=>opt,GM_setValue=()=>{},GM_registerMenuCommand=()=>{},GM_xmlhttpRequest=r=>{pendingRequest=r;requests++;},setTimeout=f=>timers.push(f),Date={now:()=>clock};
 ${hook}
 updateLock=true;updateBoundary=cycle;
 let reloads=0;
 updater={checkpoint:()=>updateSafe()&&updateAckValid()?(reloads++,'reload_requested'):'unsafe'};
 return {safe:updateSafe,checkpoint:updateCheckpoint,ack:updateAckValid,requests:()=>requests,reloads:()=>reloads,respond:j=>pendingRequest.onload({status:200,responseText:JSON.stringify(j)}), advance:n=>clock+=n,queue:n=>monitorQueue=Array(n).fill(0),token:t=>monitorToken=t,disable:()=>opt=false,pending:()=>journal.status='pending',badSlot:()=>game.GameStorage.currentSlot=1,failLogs:()=>a.storageError='disk',preUnsafe:()=>preSafe=false,expire:()=>timers.forEach(f=>f())};
 `);
 let n=0;const eq=(a,b)=>{if(a!==b)throw Error(JSON.stringify({a,b,n}));n++;};
 let e=make();eq(e.safe(),true);eq(e.checkpoint(),true);eq(e.requests(),1);eq(e.reloads(),0);eq(e.checkpoint(),true);eq(e.requests(),1);
 e.respond({ok:true,saveWritten:true,performanceWritten:true});eq(e.ack(),true);eq(e.checkpoint(),true);eq(e.reloads(),1);eq(e.checkpoint(),true);eq(e.reloads(),1);
 e=make();e.respond;eq(e.checkpoint(),true);e.respond({ok:true,saveWritten:false,performanceWritten:true});eq(e.checkpoint(),false);eq(e.reloads(),0);
 e=make();e.pending();eq(e.safe(),false);eq(e.checkpoint(),false);eq(e.requests(),0);
 e=make();e.disable();eq(e.checkpoint(),false);eq(e.requests(),0);
 e=make();e.queue(1);eq(e.checkpoint(),true);eq(e.requests(),0);e.advance(31000);eq(e.checkpoint(),false);eq(e.reloads(),0);
 e=make();e.queue(1);eq(e.checkpoint(),true);e.queue(0);eq(e.checkpoint(),true);eq(e.requests(),1);
 e=make();e.failLogs();eq(e.checkpoint(),false);eq(e.requests(),0);
 e=make();eq(e.checkpoint(),true);e.badSlot();e.respond({ok:true,saveWritten:true,performanceWritten:true});eq(e.checkpoint(),false);eq(e.reloads(),0);
 e=make();eq(e.checkpoint(),true);e.expire();eq(e.checkpoint(),false);eq(e.reloads(),0);
 e=make();e.token('');eq(e.checkpoint(),true);eq(e.reloads(),1);
 e=make();e.preUnsafe();eq(e.checkpoint(),false);eq(e.requests(),0);
 return n;
}
const out=fs.readFileSync(process.argv[2],'utf8');new Function(out);
const start=out.indexOf('// Development candidate: explicitly');
if(start<0)throw Error('hook missing');
const hook=out.slice(start,out.indexOf('\nfunction run(){',start));
console.log('Integration assertions passed:',verifyHook(hook));
