'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync(process.env.AD_CANDIDATE_FILE||require('node:path').join(__dirname,'../releases/ad-endgame-v4.3.5.js'),'utf8');
const patch=code.slice(code.indexOf('    function planGeneratorArmageddon('),code.indexOf('    function phase5Tick()'));
class D { constructor(v){this.v=Number(v instanceof D?v.v:v)} times(x){return new D(this.v*new D(x).v)} plus(x){return new D(this.v+new D(x).v)} sub(x){return new D(this.v-new D(x).v)} div(x){return new D(this.v/new D(x).v)} gt(x){return this.v>new D(x).v} gte(x){return this.v>=new D(x).v} toNumber(){return this.v} }
function f({phase=4,generated=1e9,rate=1.41e8,current=8.35e47,next=2.73e112,rs=4.58e48,sacrifice=false,capped=false,retain=true,allowed=true,elapsed=100000,end=false,gain=4.8e11,locked=false,bought=0,confirmGain=true}={}){
 const A=Object.fromEntries(['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'].map(k=>[k,{canBeApplied:retain}]));
 const P={canArmageddon:allowed,remnantsGain:new D(gain),cel:{remnants:new D(6.9e8)},realityShardGainPerSecond:new D(current),nextRealityShardGain:new D(next)};
 const G={sacrificeActive:sacrifice,isCapped:capped,generatedGalaxies:new D(generated),gainPerSecond:new D(rate),generationCaps:[1000,1e5,1e7,1e9,1e10].map(cap=>({cap}))};
 const U={RSMult:{isAvailableForPurchase:!locked,boughtAmount:bought,config:{cost:n=>new D(1e100*10**(10*n)),effect:n=>new D(2**n)}}};
 const calls=[];const w={Pelle:P,Currency:{realityShards:{value:new D(rs)}},PelleUpgrade:A,EndgameMilestone:{fasterGalaxies:{isReached:true}},player:{dilation:{active:true},challenge:{eternity:{current:0}}},isEndgameAvailable:()=>end};
 const context={w,dec:x=>new D(x),cmp:(x,op,y)=>new D(x)[op](y),resetAllowed:()=>true,Date,lastArmageddon:Date.now()-elapsed,lastReset:0,release:()=>calls.push('release'),perf2:{decision:x=>calls.push(x)},panel:x=>calls.push(x),call:(o,k,arg)=>{assert.equal(k,'armageddon');assert.equal(arg,true);calls.push(k);if(confirmGain)P.cel.remnants=P.cel.remnants.plus(P.remnantsGain)}};
 vm.createContext(context);vm.runInContext(patch,context);return {plan:()=>context.planGeneratorArmageddon(G,U,phase,5),run:()=>context.tryGeneratorArmageddon(G,U,phase,5),calls};
}
test('observed rates after imminent cap completed justify conservative shard purchase plan',()=>{const x=f();const p=x.plan();assert.equal(p.nowBuys,0);assert.equal(p.afterBuys,2);assert.equal(p.mult,4);assert.ok(p.estimatedSaved>10);assert.equal(x.run(),true);assert.equal(x.calls.filter(k=>k==='armageddon').length,1);assert.equal(x.run(),false);});
test('sacrifice, capped, early/finished phase, cooldown, unavailable upgrade, unmet retention, no gain, reward ready prevent reset',()=>{for(const opt of [{sacrifice:true},{capped:true},{phase:1},{phase:5},{elapsed:1000},{locked:true},{retain:false},{allowed:false},{gain:0},{end:true}]){const x=f(opt);assert.equal(x.run(),false);assert.equal(x.calls.length,0);}});
test('short remaining time, already affordable, low forecast improvement, imminent cap and zero rate prevent reset',()=>{for(const opt of [{rate:1e10},{rs:1e113},{next:1e49},{phase:3,generated:8.93e8},{rate:0},{next:1e90}]){const x=f(opt);assert.equal(x.run(),false);assert.equal(x.calls.length,0);}});
test('reset must confirm actual remnant increase',()=>{const x=f({confirmGain:false});assert.throws(x.run,/gain not confirmed/);});
