'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),{test}=require('node:test');
const code=fs.readFileSync(process.env.AD_CANDIDATE_FILE||require('node:path').join(__dirname,'candidate.js'),'utf8');
const patch=code.slice(code.indexOf('function postBEURG('),code.indexOf('function postGrowth('));
const f=new Function("function fixture(opt={}){\n class N{constructor(x){this.v=x instanceof N?x.v:x==='ee23'?1e23:Number(x)}eq(x){return this.v===new N(x).v}gt(x){return this.v>new N(x).v}gte(x){return this.v>=new N(x).v}sub(x){return new N(this.v-new N(x).v)}}\n let balance=opt.am??1e19,calls=0,post={at:0},cycle='c',ggReady=false,ggCalls=0,etaCalls=0;\n const p={breakEternityRebuyables:[1,1,1,1,1,opt.prior??1,opt.priorPower??1,opt.priorEP??1,opt.saveLevel??opt.level??0],break2:true,dilation:{active:true},challenge:{},celestials:{pelle:{galaxyGenerator:{phase:5}}},get antimatter(){return balance}};\n const ref=p,key=()=>cycle,safeNormal=()=>!opt.unsafe,D=x=>new N(x),am=()=>D(balance),saveGrowth=()=>!opt.storageFail,record=()=>{},logLinear=x=>D(x).v,estimateGrowth=()=>{etaCalls++;return opt.eta??null},POST_BEU15_KEYS=['antimatterMult'];\n const u={boughtAmount:opt.level??0,isRebuyable:true,cost:opt.cost??'ee23',get canBeBought(){return opt.can??(balance>=1e23)},purchase(){calls++;this.boughtAmount++;p.breakEternityRebuyables[8]++;if(opt.loseEP)p.breakEternityRebuyables[7]=0;if(opt.losePower)p.breakEternityRebuyables[6]=0;if(opt.losePrior)p.breakEternityRebuyables[5]=0;if(opt.spend)balance=0;return !opt.fail}};\n const amCurrency={get value(){return balance}};const gg={currency:amCurrency,boughtAmount:0,cost:1e15,get canBeBought(){return ggReady},purchase(){ggCalls++;this.boughtAmount++;balance-=this.cost;ggReady=false;return true}};\n const w={Currency:{antimatter:opt.wrongCurrency?{}:amCurrency},BreakEternityUpgrade:{galaxyScaleDelay:{boughtAmount:opt.apiPrior??opt.prior??1},infinityPowerConversion:{boughtAmount:opt.apiPower??opt.priorPower??1},epMultiplierDelay:{boughtAmount:opt.apiEP??opt.priorEP??1},replicantiGalaxyPower:u},DC:{E9E15:9e15},Pelle:{isDoomed:!opt.notDoom,hasGalaxyGenerator:true},AutomatorBackend:{isOn:false},GalaxyGenerator:{isCapped:false,sacrificeActive:false},GalaxyGeneratorUpgrades:{antimatterMult:gg},...Object.fromEntries(['Teresa','Effarig','Enslaved','V','Ra','Laitela'].map(k=>[k,{isRunning:false}]))};\n PATCH\n return {run:t=>postBEURG(w,p,t),calls:()=>calls,post,setAM:v=>balance=v,enableGG:()=>{ggReady=true},ggCalls:()=>ggCalls,etaCalls:()=>etaCalls};\n}".replace('PATCH',patch)+'return fixture')();
const cases=[["below cost",()=>f().run(0)==="pursuing"],["exact cost",()=>{let x=f({am:1e23});return x.run(0)==="acquired"&&x.calls()===1&&x.run(1)==="fallback"}],["already bought",()=>f({level:1}).run(0)==="fallback"],["unsafe",()=>f({unsafe:true,am:1e23}).run(0)==="fallback"],["not doomed",()=>f({notDoom:true}).run(0)==="fallback"],["wrong cost",()=>f({cost:1e19}).run(0)==="fallback"],["reward gate",()=>f({am:1}).run(0)==="fallback"],["timeout",()=>f().run(1800000)==="fallback"],["stall",()=>{let x=f();return [0,30000,60000].every(t=>x.run(t)==="pursuing")&&x.run(90000)==="fallback"&&x.run(91000)==="fallback"}],["eta",()=>{let x=f({eta:2e6});x.run(0);x.setAM(2e19);return x.run(30000)==="fallback"}],...["storageFail","spend","fail"].map(k=>[k,()=>{try{f({am:1e23,[k]:true}).run(0);return false}catch{return true}}])];
for(const [name,fn] of cases)test(name,()=>assert.equal(fn(),true));

test('affordable RG scaling at the exact 30-minute deadline does not purchase', () => {
  const state = f({ am: 1e23 });
  assert.equal(state.run(1800000), 'fallback');
  assert.equal(state.calls(), 0);
});

test('legacy completed growth checkpoint does not bypass the new RG scaling decision', () => {
  const start = code.indexOf('function postGrowth(');
  const end = code.indexOf('integrated.postGrowth=postGrowth;', start);
  assert.ok(start >= 0 && end > start, 'production postGrowth function must exist');
  const check = new Function(`
    let post = null, decisions = 0;
    const Date = { now: () => 60000 };
    const player = { break2: true, breakEternityRebuyables: [1, 1, 1, 1, 1, 1, 1, 1, 0] };
    const w = { player, Pelle: { isDoomed: true } };
    const CFG = { checkMs: 1000, maxPostMs: 1800000 };
    const safeNormal = () => true, am = () => 1e23, logAM = x => x;
    const loadGrowth = () => ({ at: 30000, done: true, reason: 'rate_not_improving' });
    const saveGrowth = () => true;
    const postBEURG = () => { decisions++; return 'pursuing'; };
    ${code.slice(code.indexOf('function chainLevels('),code.indexOf('function postGrowth('))}
    ${code.slice(start, end)}
    return { result: postGrowth(w, {}), decisions };
  `)();
  assert.deepEqual(check, { result: true, decisions: 1 });
});

test('API/save mismatch never purchases',()=>{const x=f({am:1e23,saveLevel:1});assert.equal(x.run(0),'fallback');assert.equal(x.calls(),0);});
test('invalid timestamp never purchases',()=>{for(const time of [-1,NaN,Infinity]){const x=f({am:1e23});assert.equal(x.run(time),'fallback');assert.equal(x.calls(),0);}});
function integratedFixture(saved,decision,now=60000){
 const start=code.indexOf('function postGrowth('),end=code.indexOf('integrated.postGrowth=postGrowth;',start);
 return new Function('saved','decision','now',`
 let post=null,decisions=0,writes=[],records=[];
 const Date={now:()=>now},player={break2:true,breakEternityRebuyables:[1,1,1,1,1,1,1,1,0]},w={player,Pelle:{isDoomed:true}};
 const CFG={checkMs:1000,maxPostMs:300000},safeNormal=()=>true,am=()=>1e23,logAM=x=>x,loadGrowth=()=>saved,saveGrowth=(phase,x)=>{writes.push(JSON.parse(JSON.stringify(x)));return true},record=(...x)=>records.push(x),postBEURG=()=>{decisions++;return decision};
 ${code.slice(code.indexOf('function chainLevels('),code.indexOf('function postGrowth('))}
 ${code.slice(start,end)}
 return {result:postGrowth(w,{}),decisions,post,writes,records};
 `)(saved,decision,now);
}
test('completed v4.3.15 checkpoint never reopens',()=>{let x=integratedFixture({at:30000,done:true,reason:'time_limit',beuRGDecisionVersion:1},'pursuing');assert.equal(x.result,false);assert.equal(x.decisions,0)});
test('legacy completed checkpoint past deadline never reopens',()=>{let x=integratedFixture({at:0,done:true,reason:'time_limit'},'pursuing',1800000);assert.equal(x.result,false);assert.equal(x.decisions,0)});
test('legacy unknown completion reason remains closed',()=>{let x=integratedFixture({at:30000,done:true,reason:null},'pursuing');assert.equal(x.result,false);assert.equal(x.decisions,0)});
test('acquired target persists completion for native reset gate',()=>{let x=integratedFixture({at:30000,done:false},'acquired');assert.equal(x.result,false);assert.equal(x.post.done,true);assert.equal(x.post.reason,'beu_rg_acquired');assert.equal(x.writes.at(-1).beuRGDecisionVersion,1);});
test('fallback after pursuit persists stopped state before normal time limit',()=>{let x=integratedFixture({at:0,done:false,beuRG:{at:0,base:1,last:1,flat:0}},'fallback',300000);assert.equal(x.result,false);assert.equal(x.post.beuRG.stopped,true);assert.equal(x.post.done,true);});

function resetFixture(level,expected,prior=1,power=1,ep=1){
 const start=code.indexOf('function validResetResult('),end=code.indexOf('function autoEndgame(',start);
 return new Function('level','expected','prior','power','ep',`
 const D=x=>({gte:y=>Number(x)>=Number(y?.n??y),gt:y=>Number(x)>Number(y?.n??y),plus:y=>({n:Number(x)+Number(y?.n??y)})});
 const resetRewardHistory=p=>p.records.recentEndgames[0];
 ${code.slice(code.indexOf('function chainLevels('),code.indexOf('function postGrowth('))}
 ${code.slice(start,end)}
 const p={endgames:2,breakEternityRebuyables:[1,1,1,1,1,prior,power,ep,level],records:{recentEndgames:[['1','2','3','4','1']]},endgame:{celestialPoints:13,doomedParticles:24}};
 return validResetResult({before:1,previous:['0'],balanceCP:10,expectedCP:3,balanceDP:20,expectedDP:4,...(expected===undefined?{} :{expectedBEURG:expected,expectedBEUEP:1,expectedBEUPower:1,expectedBEU16:1})},p);
 `)(level,expected,prior,power,ep);
}
test('legacy reward journal remains valid without RG scaling field',()=>assert.equal(resetFixture(0,undefined),true));
test('reward reset preserves acquired RG scaling level',()=>assert.equal(resetFixture(1,1),true));
test('reward reset with missing RG scaling fails validation even when rewards match',()=>assert.equal(resetFixture(0,1),false));
test('reward reset rejects malformed RG scaling checkpoint',()=>assert.equal(resetFixture(1,'1'),false));
test('pre-reset state mismatch is rejected before native reset',()=>{
 const start=code.indexOf('function autoEndgame('),end=code.indexOf('function fail(',start);
 const run=new Function(`
 const p={breakEternityRebuyables:[1,1,1,1,1,1,1,1,0]},ref=p,cycle='c',key=()=>cycle,safeNormal=()=>true,post={done:true,reason:'beu_rg_acquired'},integrated={resetReady:true};
 let called=0;const game={player:p,Pelle:{isDoomed:true},isEndgameAvailable:()=>true,BreakEternityUpgrade:{replicantiGalaxyPower:{boughtAmount:0}},Endgame:{hotkeyReset(){called++}}};
 ${code.slice(code.indexOf('function chainLevels('),code.indexOf('function postGrowth('))}
 ${code.slice(start,end)}
 try{autoEndgame();return {called,rejected:false}}catch(e){return {called,rejected:String(e.message).includes('스케일링 유예')}}
 `)();
 assert.deepEqual(run,{called:0,rejected:true});
});

test('missing previous milestone blocks RG scaling',()=>{const x=f({am:1e23,prior:0});assert.equal(x.run(0),'fallback');assert.equal(x.calls(),0)});
test('prior API and save mismatch blocks RG scaling',()=>{const x=f({am:1e23,apiPrior:0});assert.equal(x.run(0),'fallback');assert.equal(x.calls(),0)});
test('completed previous milestone is not reopened in same cycle',()=>{const x=integratedFixture({at:30000,done:true,reason:'beu_ep_acquired',beuEPDecisionVersion:1},'pursuing');assert.equal(x.result,false);assert.equal(x.decisions,0)});

test('new generator purchase resets growth trend before pessimistic ETA can stop it',()=>{const x=f({eta:2e6});assert.equal(x.run(0),'pursuing');x.setAM(2e19);x.enableGG();assert.equal(x.run(30000),'pursuing');assert.equal(x.ggCalls(),1);assert.equal(x.etaCalls(),0);assert.equal(x.post.beuRG.at,30000);assert.equal(x.post.beuRG.flat,0);x.setAM(3e19);assert.equal(x.run(60000),'fallback');assert.equal(x.etaCalls(),1)});
test('new purchase cannot extend hard 30-minute deadline',()=>{const x=f();assert.equal(x.run(0),'pursuing');x.enableGG();assert.equal(x.run(1800000),'fallback');assert.equal(x.ggCalls(),0);assert.equal(x.calls(),0)});
test('target purchase takes precedence over further generator purchases',()=>{const x=f({am:1e23});x.enableGG();assert.equal(x.run(1),'acquired');assert.equal(x.ggCalls(),0);assert.equal(x.calls(),1)});
test('generator currency identity mismatch prevents mutation',()=>{const x=f({am:1e19,wrongCurrency:true});x.enableGG();assert.equal(x.run(1),'pursuing');assert.equal(x.ggCalls(),0);});

test('target purchase must preserve previous BEU16 level',()=>{const x=f({am:1e23,losePrior:true});let rejected=false;try{x.run(1)}catch(e){rejected=String(e.message).includes('구매 검증 실패')}assert.equal(rejected,true);assert.equal(x.calls(),1)});
test('reset journal rejects loss of previous BEU16 even if target survives',()=>assert.equal(resetFixture(1,1,0),false));

test('missing prior power upgrade blocks RG target',()=>{const x=f({am:1e23,priorPower:0});assert.equal(x.run(0),'fallback');assert.equal(x.calls(),0)});
test('prior power API mismatch blocks RG target',()=>{const x=f({am:1e23,apiPower:0});assert.equal(x.run(0),'fallback');assert.equal(x.calls(),0)});
test('target purchase preserves prior power level',()=>{const x=f({am:1e23,losePower:true});let rejected=false;try{x.run(1)}catch(e){rejected=String(e.message).includes('구매 검증 실패')}assert.equal(rejected,true);assert.equal(x.calls(),1)});
test('reset journal rejects loss of previous power level',()=>assert.equal(resetFixture(1,1,1,0),false));

test('missing prior EP upgrade blocks RG target',()=>{const x=f({am:1e23,priorEP:0});assert.equal(x.run(0),'fallback');assert.equal(x.calls(),0)});
test('prior EP API mismatch blocks RG target',()=>{const x=f({am:1e23,apiEP:0});assert.equal(x.run(0),'fallback');assert.equal(x.calls(),0)});
test('target purchase preserves prior EP level',()=>{const x=f({am:1e23,loseEP:true});let rejected=false;try{x.run(1)}catch(e){rejected=String(e.message).includes('구매 검증 실패')}assert.equal(rejected,true);assert.equal(x.calls(),1)});
test('reset journal rejects loss of previous EP level',()=>assert.equal(resetFixture(1,1,1,1,0),false));
test('ordinary timeout persists its reason for subsequent checkpoint verification',()=>{const x=integratedFixture({at:0,done:false},'fallback',300000);assert.equal(x.post.reason,'time_limit');assert.equal(x.writes.at(-1).reason,'time_limit')});
