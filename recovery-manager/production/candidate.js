(() => {
  'use strict';
  if (window !== top || location.protocol !== 'https:' || location.hostname !== 'gyeol0710.github.io' ||
      !location.pathname.startsWith('/antimatter-dimensions-endgame-korean/') || '__AD_EE35_TAB_GATE__' in window) return;
  let tabState = 'checking';
  Object.defineProperty(window, '__AD_EE35_TAB_GATE__', {get: () => tabState});
  let locks;
  try { locks = navigator.locks; } catch (_) { tabState = 'unsupported'; return; }
  if (typeof locks?.request !== 'function') { tabState = 'unsupported'; return; }
  try {
    void locks.request('ad-kr-ee35-exclusive-v1', {ifAvailable: true, mode: 'exclusive'}, async lock => {
      if (!lock) { tabState = 'blocked'; return; }
      tabState = 'owner';
      window.addEventListener('storage', event => {
        const nativeKey=window.GameStorage?.localStorageKey;
        if(tabState==='owner'&&event.storageArea===window.localStorage&&
           (event.key===null||(typeof nativeKey==='string'&&event.key===nativeKey)))tabState='conflict';
      });
      try {
        /* AD Recovery Manager managed build. Source: AD_Endgame_Integrated_v4.3.txt. Do not edit generated file. */
(function(){
'use strict';
const game=window;
if(location.hostname!=='gyeol0710.github.io'||!location.pathname.startsWith('/antimatter-dimensions-endgame-korean/'))return;
const KEY='__AD_ENDGAME_INTEGRATED_V43__';
if(game[KEY])return;
if(game.__AD_ENDGAME_INTEGRATED_V40__||game.__AD_ENDGAME_INTEGRATED_V41__||game.__AD_ENDGAME_INTEGRATED_V42__){console.error('[AD v4.3] v4.0~v4.2 비활성화 후 새로고침');return;}
if(Object.keys(game).some(k=>/^__AD_ENDGAME_STEP[12]_V/.test(k)&&game[k]===true)){console.error('[AD v4.3] 기존 스크립트 비활성화 후 새로고침');return;}
game[KEY]=true;
const integrated={step1:null,step2:null,preReady:false,resetReady:false,paused:false,error:null};

const BEU_KEYS=['antimatterDimensionPow','infinityDimensionPow','timeDimensionPow','replicantiIntervalPow','tachyonParticlePow','galaxyScaleDelay','infinityPowerConversion','epMultiplierDelay','replicantiGalaxyPower','dilatedTimeMultiplier','doubleIPUncap','tgThresholdUncap','tesseractMultiplier','glyphSacrificeUncap'];
const PACK_KEYS=['teresaPack','effarigPack','enslavedPack','vPack','raPack','laitelaPack','pellePack'];
const CFG=Object.freeze({probeMs:30000,recheckMs:15000,postProbeMs:15000,maxPreMs:300000,maxPostMs:300000,firstMilestone:50,checkMs:1000});
let ref=null,cycle=null,pre=null,post=null,lastTick=0, busy=false, diagnostic=[], lastGrowth='', owned=[];
const SOURCE_VERSION='Korean Endgame master; source checked 2026-12-13';
let lastResearch=0,researchError=null,research={schema:1,cycles:[],aggregate:{},purchases:[],faults:[],storageError:null};
try{const old=JSON.parse(localStorage.getItem('AD-Integrated-v41-research')||'null');if(old?.schema===1&&Array.isArray(old.cycles)&&old.aggregate&&Array.isArray(old.purchases)&&Array.isArray(old.faults))research=old;}catch(e){researchError=String(e?.message||e);}
function record(type,detail={}){const row={at:new Date().toISOString(),cycle,type,...detail};diagnostic.push(row);if(diagnostic.length>300)diagnostic.shift();const log=game.Pelle?.isDoomed?integrated.step2?.log:integrated.step1?.log;log?.note(type,detail);try{localStorage.setItem('AD-Integrated-v4-diagnostics',JSON.stringify(diagnostic));}catch(e){console.warn('[AD v4] diagnostic storage',e);}}
try{const old=JSON.parse(localStorage.getItem('AD-Integrated-v4-diagnostics')||'[]');if(Array.isArray(old))diagnostic=old.slice(-300);}catch(e){}
function loadGrowth(phase){try{const x=JSON.parse(localStorage.getItem('AD-Integrated-v4-growth-'+phase)||'null');return x?.cycle===cycle&&Number.isFinite(x.at)?x:null;}catch(e){return null;}}
function saveGrowth(phase,x){try{localStorage.setItem('AD-Integrated-v4-growth-'+phase,JSON.stringify({cycle,at:x.at,done:x.done,reason:x.reason??null,...(phase==='post'?{beu16DecisionVersion:x.beu16DecisionVersion??null,...(x.beu16?{beu16:x.beu16}:{}),beuPowerDecisionVersion:x.beuPowerDecisionVersion??null,...(x.beuPower?{beuPower:x.beuPower}:{}),beuEPDecisionVersion:x.beuEPDecisionVersion??null,...(x.beuEP?{beuEP:x.beuEP}:{}),beuRGDecisionVersion:x.beuRGDecisionVersion??null,...(x.beuRG?{beuRG:x.beuRG}:{}),chainDecisionVersion:x.chainDecisionVersion??null,...(x.chain?{chain:x.chain}:{}),secondDecisionVersion:x.secondDecisionVersion??null,...(x.secondChain?{secondChain:x.secondChain}:{})}:{})}));return true;}catch(e){researchError='파밍 제한 저장 실패: '+String(e?.message||e);return false;}}
function key(p){return [p.records?.gameCreatedTime,p.records?.fullGameCompletions,p.endgames].map(String).join(':');}
function safeNormal(p){return !!p&&p.disablePostReality===false&&p.isGameEnd===false&&game.GameEnd?.creditsEverClosed!==true&&game.GameEnd?.removeAdditionalEnd!==true&&game.Alpha?.isRunning===false&&game.LHC?.voidRunning===false&&game.LHC?.nullifiedVoidRunning===false&&p.endgame?.overcharge?.isRunning===false;}
function safePre(p){return safeNormal(p)&&game.Pelle?.isDoomed===false&&!p.challenge?.normal?.current&&!p.challenge?.infinity?.current&&!p.challenge?.eternity?.current&&['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>game[k]?.isRunning===false)&&game.AutomatorBackend?.isOn!==true;}
function D(v){return new game.Decimal(v);}
function am(){return D(game.Currency.antimatter.value);}
function logAM(v){try{const d=D(v);if(!d.gt(10))return null;const a=D(d.log10());if(!a.gt(0))return null;const n=D(a.log10()).toNumber();return Number.isFinite(n)?n:null;}catch(e){return null;}}
function state(u){return u.isRebuyable===true?Number(String(u.boughtAmount)):u.isBought;}
function effectString(u){try{return u.effectValue==null?null:String(u.effectValue);}catch(e){return null;}}
function purchase(u,kind,k){
 if(kind==='BEU'&&game.Pelle?.isDoomed!==false)throw Error('파멸 상태 BEU 구매 차단');
 if(u.canBeBought!==true||typeof u.purchase!=='function')return false;
 const before=state(u),old=String(am()),cost=String(u.cost),effectBefore=effectString(u),snapshotBefore=researchSnapshot(false);
 if(u.isRebuyable===true?!Number.isSafeInteger(before):before!==false)throw Error(kind+' '+k+' 구매 전 상태 확인 실패');
 const result=u.purchase(),after=state(u);
 if(result!==true||(u.isRebuyable===true?after!==before+1:after!==true))throw Error(kind+' '+k+' 구매 확인 실패 (중복 재시도 금지)');
 const row={kind,id:k,before,after,cost,effectBefore,effectAfter:effectString(u),AMbefore:old,AMafter:String(am()),snapshotBefore,snapshotAfter:researchSnapshot(false),verified:'purchase_state_confirmed_not_causal'};
 bounded(research.purchases,{cycle,at:new Date().toISOString(),...row},120);const {snapshotBefore:unused1,snapshotAfter:unused2,...summary}=row;record('purchase_confirmed',summary);saveResearch(true);
 if(kind==='pack'&&game.Pelle?.isDoomed===true&&!am().gte(game.DC?.E9E15??'1e9000000000000000'))throw Error('확장팩 구매 후 엔드게임 보상 조건 미충족');
 return true;
}
function beuOptions(){if(!game.BreakEternityUpgrade||game.player.break2!==true)return [];return BEU_KEYS.map(k=>({k,u:game.BreakEternityUpgrade[k]})).filter(({u})=>u&&u.isAvailable!==false&&u.isCapped!==true&&(u.isRebuyable===true||u.isBought!==true)&&u.cost!=null).sort((a,b)=>D(a.u.cost).cmp(D(b.u.cost)));}
function packBuy(doomed){if(game.ExpansionPacks?.areUnlocked!==true||!game.ExpansionPack)return false;for(const k of PACK_KEYS){const u=game.ExpansionPack[k];if(!u||u.isUnlocked!==true||u.canBeBought!==true)continue;if(doomed&&!am().minus(u.cost).gte(game.DC?.E9E15??'1e9000000000000000'))continue;if(purchase(u,'pack',k))return true;}return false;}
function releasePre(){for(const [b,v,p] of owned.splice(0)){if(p===game.player&&b.isActive===false)b.isActive=v;}}
function holdPre(){for(const b of [game.Autobuyer?.reality,game.Autobuyer?.eternity,game.Autobuyer?.bigCrunch]){if(!b||typeof b.isActive!=='boolean')continue;if(!owned.some(x=>x[0]===b))owned.push([b,b.isActive,game.player]);if(b.isActive)b.isActive=false;if(b.isActive!==false)throw Error('AM 파밍 초기화 자동구매기 일시 중지 실패');}}
function bounded(a,v,n){a.push(v);if(a.length>n)a.splice(0,a.length-n);}
function optional(fn){try{const v=fn();return v==null?null:String(v).slice(0,160);}catch(e){return null;}}
function glyphInfo(g){return {type:g.type,level:optional(()=>g.level),effectiveLevel:optional(()=>game.getAdjustedGlyphLevel?.(g)),strength:optional(()=>g.strength),effects:optional(()=>g.effects),id:optional(()=>g.id),idx:optional(()=>g.idx)};}
function researchSnapshot(deep=true){const p=game.player;if(!p)return null;const c=p.celestials||{},e=p.endgame||{},g=p.reality?.glyphs||{},G=game.Glyphs;
 const out={rewardCP:optional(()=>game.Pelle?.isDoomed?game.gainedCelestialPoints?.():null),rewardDP:optional(()=>game.Pelle?.isDoomed?game.gainedDoomedParticles?.():null),AM:optional(()=>p.antimatter),IP:optional(()=>p.infinityPoints),EP:optional(()=>p.eternityPoints),RM:optional(()=>p.reality.realityMachines),iM:optional(()=>p.reality.imaginaryMachines),infinityPower:optional(()=>game.Currency.infinityPower.value),timeShards:optional(()=>game.Currency.timeShards.value),TT:optional(()=>p.timestudy.theorem),TP:optional(()=>p.dilation.tachyonParticles),DT:optional(()=>p.dilation.dilatedTime),dilation:p.dilation?.active,doom:game.Pelle?.isDoomed,galaxies:optional(()=>p.galaxies),replicantiGalaxies:optional(()=>p.replicanti.galaxies),tachyonGalaxies:optional(()=>p.dilation.totalTachyonGalaxies),generatedGalaxies:optional(()=>c.pelle.galaxyGenerator.generatedGalaxies),generator:{phase:optional(()=>c.pelle.galaxyGenerator.phase),spent:optional(()=>c.pelle.galaxyGenerator.spentGalaxies),rate:optional(()=>game.GalaxyGenerator?.gainPerSecond),cap:optional(()=>game.GalaxyGenerator?.generationCap),upgrades:Object.fromEntries(Object.entries(c.pelle?.rebuyables||{}).map(([k,v])=>[k,optional(()=>v)]))},rifts:Object.fromEntries(Object.entries(c.pelle?.rifts||{}).map(([k,v])=>[k,{fill:optional(()=>v.fill),reducedTo:optional(()=>v.reducedTo),active:v.active}])),continuum:optional(()=>game.Laitela.continuumActive),gameSpeed:optional(()=>game.getGameSpeedupFactor?.()),blackHoles:optional(()=>game.BlackHoles.arePaused),tesseracts:optional(()=>game.Tesseracts.bought),effectiveTesseracts:optional(()=>game.Tesseracts.effectiveCount),singularities:optional(()=>c.laitela.singularities),darkMatter:optional(()=>c.laitela.darkMatter),darkEnergy:optional(()=>c.laitela.darkEnergy),celestialMatter:optional(()=>e.celestialMatter),CP:optional(()=>e.celestialPoints),DP:optional(()=>e.doomedParticles),BEU:p.breakEternityRebuyables?.map(String),BEUOnce:Array.from(p.breakEternityUpgrades||[],String),packs:Array.from(e.expansionPacks?.boughtPacks||[],String),masteries:Array.from(p.endgameMasteries?.masteries||[],String),slots:optional(()=>G.activeSlotCount),glyphs:(g.active||[]).filter(Boolean).map(glyphInfo),ra:Object.fromEntries(Object.entries(c.ra?.pets||{}).map(([k,v])=>[k,{level:optional(()=>v.level),memories:optional(()=>v.memories),chunks:optional(()=>v.memoryChunks)}])),alchemy:c.ra?.alchemy?.map(a=>optional(()=>a.amount)),autobuyers:Object.fromEntries(['reality','eternity','bigCrunch','galaxy','dimboost','endgame'].map(k=>[k,optional(()=>game.Autobuyer[k].isActive)]))};
 if(deep){out.dimensions={};for(const k of ['AntimatterDimension','InfinityDimension','TimeDimension'])out.dimensions[k]=Array.from({length:8},(_,i)=>{let d;try{d=game[k]?.(i+1);}catch(e){}return {tier:i+1,amount:optional(()=>d.amount),bought:optional(()=>d.bought),multiplier:optional(()=>d.multiplier),production:optional(()=>d.productionPerSecond),cost:optional(()=>d.cost)};});out.glyphEffects=Object.fromEntries(['powerpow','powermult','powerbuy10','powerdimboost','infinitypow','infinityrate','timepow','timespeed','dilationpow','dilationDT','effarigblackhole','effarigforgotten','effarigdimensions','effarigantimatter','realitygalaxies','realityglyphlevel'].map(k=>[k,optional(()=>game.getAdjustedGlyphEffect?.(k))]));out.studies=Array.from(p.timestudy?.studies||[],String);out.BEUOptions=BEU_KEYS.map(k=>{const u=game.BreakEternityUpgrade?.[k];return {id:k,cost:optional(()=>u.cost),effect:optional(()=>u.effectValue),canBuy:optional(()=>u.canBeBought)};});out.glyphInventory=(g.inventory||[]).filter(Boolean).map(glyphInfo);}
 return out;
}
function researchCycle(){let r=research.cycles.find(x=>x.key===cycle);if(!r){r={key:cycle,samples:[],decisions:[],first:null,last:null,peakPreAM:null,peakPreLog:null};bounded(research.cycles,r,10);}return r;}
function saveResearch(force=false){try{const now=Date.now();if(!force&&now-lastResearch<15000)return;lastResearch=now;let raw=JSON.stringify(research);while(raw.length>750000){const r=research.cycles.find(x=>x.samples.length>1);if(r)r.samples.shift();else if(research.purchases.length>5)research.purchases.shift();else break;raw=JSON.stringify(research);}localStorage.setItem('AD-Integrated-v41-research',raw);researchError=null;}catch(e){researchError=String(e?.message||e);}}
let lastSampleAt=-Infinity,lastResearchStage='',researchCostMs=0;
function observeResearch(force=false){try{if(!game.player||!cycle)return;const n=Date.now(),stage=integrated.error?'fault':game.Pelle?.isDoomed?'2:'+integrated.step2?.detail():integrated.step1?.ready()?'1-B':'1-A:'+integrated.step1?.detail();if(!force&&(n-lastSampleAt<5000||(stage===lastResearchStage&&n-lastSampleAt<15000)))return;const t=performance.now(),r=researchCycle(),x={at:new Date().toISOString(),stage,observedOnly:true,state:researchSnapshot(true)};lastSampleAt=n;lastResearchStage=stage;bounded(r.samples,x,18);r.first??=x;r.last=x;researchCostMs=performance.now()-t;saveResearch();}catch(e){researchError=String(e?.message||e);}}
function decisionPre(reason,extra={}){const r=researchCycle(),x={at:new Date().toISOString(),reason,elapsedMs:pre?Math.max(0,Date.now()-pre.at):null,...extra};bounded(r.decisions,x,40);research.aggregate[reason]=(research.aggregate[reason]||0)+1;record('pre_decision',x);saveResearch(true);}
function preElapsed(now=Date.now()){return !pre?0:now<pre.at?CFG.maxPreMs:now-pre.at;}
function endPre(reason){releasePre();pre.done=true;pre.reason=reason;saveGrowth('pre',pre);integrated.preReady=true;lastGrowth='';decisionPre(reason,{AM:String(am()),peakAM:researchCycle().peakPreAM});observeResearch(true);}
function targetLabel(k){const ids=[11,12,13,14,15,16,22,23,24,25,31,32,33,34];return 'BEU'+(ids[BEU_KEYS.indexOf(k)]??'?');}
// Use both log10 and log10(log10) trends. Estimate only after a full observation window;
// reject nonpositive trends and use the slower positive estimate where both are available.
function logLinear(v){try{const x=D(v).log10();const n=D(x).toNumber();return Number.isFinite(n)&&n>0?n:null;}catch(e){return null;}}
function estimateGrowth(a,b,goal,ms){if(!(ms>0)||a==null||b==null||goal==null||!(a>0&&b>0&&goal>0)||!(b>a))return null;if(goal<=b)return 0;const linear=(goal-b)*ms/(b-a);const denom=Math.log10(b)-Math.log10(a);const expo=denom>0?(Math.log10(goal)-Math.log10(b))*ms/denom:Infinity;const eta=Math.max(linear,expo);return Number.isFinite(eta)?Math.max(0,eta):null;}
// Only equip EMPTY slots using the native API. No replacement, sacrifice, reset or test-induced respec.
function fillAMSlots(){const G=game.Glyphs,p=game.player;if(!Array.isArray(G?.active)||!Array.isArray(G.inventory)||!Number.isSafeInteger(G.activeSlotCount)||typeof G.equip!=='function'||G.activeSlotCount<1)return 0;
 let count=0;for(let slot=0;slot<G.activeSlotCount;slot++){if(G.active[slot]!==null)continue;const active=G.active.filter(Boolean),has=t=>active.some(g=>g.type===t),types=[...(!has('effarig')?['effarig']:[]),...(!has('reality')?['reality']:[]),p.dilation?.active?'dilation':'power','infinity'];let chosen=null;
 for(const t of types){const bit=t==='power'?16:t==='dilation'?7:t==='infinity'?12:t==='effarig'?26:null;const pool=G.inventory.filter(g=>g&&g.type===t&&Number(g.idx)>=Number(G.protectedSlots||0)&&(bit===null||((Number(g.effects)>>>0)&(1<<bit))!==0));pool.sort((a,b)=>{const bits=g=>[22,24,25,26].reduce((n,i)=>n+Number(((Number(g.effects)>>>0)&(1<<i))!==0),0);return (t==='effarig'?bits(b)-bits(a):0)||D(b.level).cmp(D(a.level))||Number(b.strength)-Number(a.strength);});if(pool.length){chosen=pool[0];break;}}
 if(!chosen)continue;G.equip(chosen,slot);if(G.active[slot]!==chosen)throw Error('AM 빈 슬롯 장착 확인 실패');count++;record('am_empty_slot_equipped',{slot,glyph:glyphInfo(chosen)});}
 return count;
}
function preTick(){const p=game.player,now=Date.now();if(!pre){const saved=loadGrowth('pre');pre={at:saved?.at??now,last:-Infinity,baseAt:now,base:logLinear(am()),done:saved?.done===true,reason:saved?.reason??null,flat:0,evalAt:now,eta:null,target:null,prepared:false,lastObserved:logLinear(am())};if(!saveGrowth('pre',pre)){endPre('budget_persistence_unavailable');return;}observeResearch(true);}
 if(pre.done){integrated.preReady=true;lastGrowth='';return;}
 if(!safePre(p)){integrated.preReady=false;releasePre();if(safeNormal(p)&&game.Pelle?.isDoomed===false&&game.AutomatorBackend?.isOn===false&&['Teresa','Effarig','Enslaved','V','Ra','Laitela'].some(k=>game[k]?.isRunning===true)&&!p.challenge?.normal?.current&&!p.challenge?.infinity?.current&&!p.challenge?.eternity?.current){endPre('special_reality_skip_optional_growth');return;}lastGrowth='스텝 1-B · 일반 현실/오토메이터 종료 대기';return;}
 if(preElapsed(now)>=CFG.maxPreMs){endPre('time_limit');return;}if(now-pre.last<CFG.checkMs)return;pre.last=now;
 const r=researchCycle(),current=logLinear(am());if(current!=null&&(r.peakPreLog==null||current>r.peakPreLog)){r.peakPreLog=current;r.peakPreAM=String(am());}
 const available=beuOptions(),ordered=chainTarget(p)||secondTarget(p);const options=ordered?available.filter(x=>x.k===ordered.key):available;const next=options.find(x=>x.u.canBeBought===true);
 if(next){const before=ordered?(ordered.series===2?secondLevels(p):chainLevels(p)):null;const matches=ordered?.series===2?secondMatches:chainMatches;if(ordered&&(!matches(game,p,before)||next.u.boughtAmount!==ordered.before||!D(next.u.cost).eq(D(ordered.cost))))throw Error('연속 목표 일반 현실 구매 전 확인 실패');if(purchase(next.u,'BEU',next.k)){if(ordered){before[ordered.slot]=ordered.level;if(!matches(game,p,before))throw Error('연속 목표 일반 현실 구매 후 보존 실패');}pre.base=logLinear(am());pre.baseAt=now;pre.evalAt=now;pre.flat=0;pre.eta=null;pre.target=null;pre.lastObserved=pre.base;}return;}
 if(!options.length){if(packBuy(false))return;endPre('no_supported_BEU_target');return;}
 holdPre();if(!pre.prepared){pre.prepared=true;const n=fillAMSlots();decisionPre('AM_strategy_observe',{addedGlyphs:n,glyphs:researchSnapshot(false)?.glyphs,dilation:p.dilation?.active});pre.base=logLinear(am());pre.baseAt=now;pre.evalAt=now;pre.lastObserved=pre.base;}
 if(!game.Laitela?.continuumActive&&typeof game.maxAll==='function')game.maxAll();
 // Safe native production purchases, no prestige requests and no CP/DP spending.
 if(typeof game.InfinityDimensions?.buyMax==='function')game.InfinityDimensions.buyMax();
 if(typeof game.maxAllTimeDimensions==='function')game.maxAllTimeDimensions();
 const curr=logLinear(am()),goal=logLinear(options[0].u.cost),dt=now-pre.baseAt;pre.target=ordered?.label??targetLabel(options[0].k);pre.goal=String(options[0].u.cost);lastGrowth='스텝 1-B · '+pre.target+' · 성장률 측정';
 if(dt>=CFG.probeMs&&now-pre.evalAt>=CFG.recheckMs){pre.evalAt=now;const eta=estimateGrowth(pre.base,curr,goal,dt);pre.eta=eta;pre.flat=eta==null||curr==null||pre.lastObserved==null||curr<=pre.lastObserved?pre.flat+1:0;pre.lastObserved=curr;const detail={target:pre.target,AM:String(am()),log10:curr,loglog:logAM(am()),goal,etaMs:eta,flat:pre.flat,budgetMs:Math.max(0,CFG.maxPreMs-preElapsed(now))};integrated.step1.log.diagnostic('BEU_growth',detail);decisionPre('growth_evaluated',detail);
 if(eta!==null&&eta>CFG.maxPreMs-preElapsed(now)){endPre('no_reachable_target_within_budget');return;}
 if(pre.flat>=3){endPre('growth_stalled_three_checks');return;}}
 if(pre.eta!=null)lastGrowth='스텝 1-B · '+pre.target+' · 예상 구매 '+Math.ceil(pre.eta/1000)+'초';
}

const POST_BEU15_WINDOW_MS=30000;
const POST_BEU15_KEYS=Object.freeze(['antimatterMult','IPMult','EPMult','additive','multiplicative']);
// Only in the validated post-eligibility window. Preserve the old pre-Pelle purchase guard.
function postBEU15(w,p,now){
 if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||
    p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||
    w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||
    p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||
    !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';
 if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=POST_BEU15_WINDOW_MS)return 'fallback';
 const u=w.BreakEternityUpgrade?.tachyonParticlePow, G=w.GalaxyGenerator, gate=w.DC?.E9E15;
 if(!u||u.isRebuyable!==true||u.boughtAmount!==0||typeof u.purchase!=='function'||
    gate==null||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';
 if(u.canBeBought===true){
    // In this pinned engine BEU15 checks affordability but does not spend AM.
    // Also refuse an unexpected cost/API before doing anything.
    if(u.cost==null||!D(u.cost).eq(D('ee19'))||!am().gte(u.cost))return 'fallback';
    if(!saveGrowth('post',post))throw Error('BEU15 구매 전 파밍 기록 저장 실패');
    const before=am(),ok=u.purchase();
    if(ok!==true||u.boughtAmount!==1||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('BEU15 구매 검증 실패 · 자동 재시도 차단');
    record('post_beu15_acquired',{level:u.boughtAmount,elapsedMs:now-post.at,AM:String(am())});
    return Number(p.endgames)<400?'finish':'acquired';
 }
 if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||
    p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';
 if(!saveGrowth('post',post))throw Error('은하 생성기 구매 전 파밍 기록 저장 실패');
 const counts={};
 for(const k of POST_BEU15_KEYS){
   const x=w.GalaxyGeneratorUpgrades[k];
   if(!x||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;
   for(let j=0;j<12&&x.canBeBought===true;j++){
     if(u.canBeBought===true)break;
     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;
     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;
     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;
     const ret=x.purchase(false);
     if(ret!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('BEU15 은하 생성기 구매 검증 실패: '+k);
     counts[k]=(counts[k]||0)+1;
   }
 }
 if(Object.keys(counts).length)record('post_beu15_generator',{counts,elapsedMs:now-post.at});
 return 'pursuing';
}
// First BEU16 goal, isolated from the existing BEU15 and reward paths.
function postBEU16(w,p,now){
 const u=w.BreakEternityUpgrade?.galaxyScaleDelay, gate=w.DC?.E9E15;
 if(!u||u.boughtAmount!==0||p.breakEternityRebuyables?.[5]!==0||p.breakEternityRebuyables?.[4]!==1)return 'fallback';
 if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';
 if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||
 p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||
 w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||
 p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||
 !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';
 if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||
 !D(u.cost).eq(D('ee20'))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';
 if(u.canBeBought===true&&am().gte(u.cost)){
   if(!saveGrowth('post',post))throw Error('BEU16 구매 전 기록 저장 실패');
   const before=am(),ok=u.purchase();
   if(ok!==true||u.boughtAmount!==1||p.breakEternityRebuyables?.[5]!==1||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('BEU16 구매 검증 실패 · 자동 재시도 차단');
   record('post_beu16_acquired',{level:1,AM:String(am()),elapsedMs:now-post.at});
   return 'acquired';
 }
 const G=w.GalaxyGenerator;
 if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';
 const curr=logLinear(am()),goal=logLinear(u.cost);
 if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';
 const t=post.beu16??(post.beu16={at:now,base:curr,last:curr,flat:0});
 if(t.stopped===true||now-post.at>=1800000)return 'fallback';
 if(now-t.at>=30000){
   const eta=estimateGrowth(t.base,curr,goal,now-t.at);
   t.flat=curr<=t.last? t.flat+1:0;
   record('post_beu16_growth',{AM:String(am()),etaMs:eta,flat:t.flat});
   t.at=now;t.base=curr;t.last=curr;
   if(t.flat>=3||eta!==null&&eta>1800000-(now-post.at)){t.stopped=true;saveGrowth('post',post);return 'fallback';}
 }
 if(!saveGrowth('post',post))throw Error('BEU16 성장 기록 저장 실패');
 const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};
 for(const k of POST_BEU15_KEYS){
   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];
   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;
   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){
     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;
     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;
     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;
     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('BEU16 은하 생성기 구매 검증 실패: '+k);
     counts[k]=(counts[k]||0)+1;
   }
 }
 if(Object.keys(counts).length)record('post_beu16_generator',{counts});
 return 'pursuing';
}
// First infinity power conversion milestone, only after BEU16 is retained.
function postBEUPower(w,p,now){
 const u=w.BreakEternityUpgrade?.infinityPowerConversion, gate=w.DC?.E9E15;
 if(!u||u.boughtAmount!==0||p.breakEternityRebuyables?.[6]!==0||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<1||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==p.breakEternityRebuyables[5])return 'fallback';
 if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';
 if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||
 p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||
 w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||
 p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||
 !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';
 if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||
 !D(u.cost).eq(D('ee21'))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';
 if(u.canBeBought===true&&am().gte(u.cost)){
   if(!saveGrowth('post',post))throw Error('힘의 축적 구매 전 기록 저장 실패');
   const prior=p.breakEternityRebuyables[5],before=am(),ok=u.purchase();
   if(ok!==true||u.boughtAmount!==1||p.breakEternityRebuyables?.[6]!==1||p.breakEternityRebuyables?.[5]!==prior||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==prior||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('힘의 축적 구매 검증 실패 · 자동 재시도 차단');
   record('post_beu_power_acquired',{level:1,AM:String(am()),elapsedMs:now-post.at});
   return 'acquired';
 }
 const G=w.GalaxyGenerator;
 if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';
 const curr=logLinear(am()),goal=logLinear(u.cost);
 if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';
 const t=post.beuPower??(post.beuPower={at:now,base:curr,last:curr,flat:0});
 if(t.stopped===true||now-post.at>=1800000)return 'fallback';
 if(!saveGrowth('post',post))throw Error('힘의 축적 성장 기록 저장 실패');
 const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};
 for(const k of POST_BEU15_KEYS){
   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];
   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;
   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){
     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;
     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;
     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;
     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('힘의 축적 은하 생성기 구매 검증 실패: '+k);
     counts[k]=(counts[k]||0)+1;
   }
 }
 const after=logLinear(am());
 if(after==null)throw Error('힘의 축적 성장 수치 확인 실패');
 if(Object.keys(counts).length){
   record('post_beu_power_generator',{counts,AM:String(am())});
   // A purchase changes the growth regime; do not extrapolate across it.
   t.at=now;t.base=after;t.last=after;t.flat=0;
 }else if(now-t.at>=30000){
   const eta=estimateGrowth(t.base,after,goal,now-t.at);
   t.flat=after<=t.last?t.flat+1:0;
   record('post_beu_power_growth',{AM:String(am()),etaMs:eta,flat:t.flat});
   t.at=now;t.base=after;t.last=after;
   if(t.flat>=3||eta!==null&&eta>1800000-(now-post.at)){t.stopped=true;if(!saveGrowth('post',post))throw Error('힘의 축적 중단 기록 저장 실패');return 'fallback';}
 }
 if(!saveGrowth('post',post))throw Error('힘의 축적 성장 결과 저장 실패');
 return 'pursuing';
}
// First EP cost-scaling milestone, after both preceding targets are retained.
function postBEUEP(w,p,now){
 const u=w.BreakEternityUpgrade?.epMultiplierDelay, gate=w.DC?.E9E15;
 if(!u||u.boughtAmount!==0||p.breakEternityRebuyables?.[7]!==0||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<1||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==p.breakEternityRebuyables[5])return 'fallback';
 if(!Number.isSafeInteger(p.breakEternityRebuyables?.[6])||p.breakEternityRebuyables[6]<1||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==p.breakEternityRebuyables[6])return 'fallback';
 if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';
 if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||
 p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||
 w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||
 p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||
 !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';
 if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||
 !D(u.cost).eq(D('ee22'))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';
 if(u.canBeBought===true&&am().gte(u.cost)){
   if(!saveGrowth('post',post))throw Error('소프트캡 방해 구매 전 기록 저장 실패');
   const prior=p.breakEternityRebuyables[5],priorPower=p.breakEternityRebuyables[6],before=am(),ok=u.purchase();
   if(ok!==true||u.boughtAmount!==1||p.breakEternityRebuyables?.[7]!==1||p.breakEternityRebuyables?.[5]!==prior||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==prior||p.breakEternityRebuyables?.[6]!==priorPower||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==priorPower||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('소프트캡 방해 구매 검증 실패 · 자동 재시도 차단');
   record('post_beu_ep_acquired',{level:1,AM:String(am()),elapsedMs:now-post.at});
   return 'acquired';
 }
 const G=w.GalaxyGenerator;
 if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';
 const curr=logLinear(am()),goal=logLinear(u.cost);
 if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';
 const t=post.beuEP??(post.beuEP={at:now,base:curr,last:curr,flat:0});
 if(t.stopped===true||now-post.at>=1800000)return 'fallback';
 if(!saveGrowth('post',post))throw Error('소프트캡 방해 성장 기록 저장 실패');
 const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};
 for(const k of POST_BEU15_KEYS){
   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];
   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;
   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){
     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;
     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;
     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;
     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('소프트캡 방해 은하 생성기 구매 검증 실패: '+k);
     counts[k]=(counts[k]||0)+1;
   }
 }
 const after=logLinear(am());
 if(after==null)throw Error('소프트캡 방해 성장 수치 확인 실패');
 if(Object.keys(counts).length){
   record('post_beu_ep_generator',{counts,AM:String(am())});
   // A purchase changes the growth regime; do not extrapolate across it.
   t.at=now;t.base=after;t.last=after;t.flat=0;
 }else if(now-t.at>=30000){
   const eta=estimateGrowth(t.base,after,goal,now-t.at);
   t.flat=after<=t.last?t.flat+1:0;
   record('post_beu_ep_growth',{AM:String(am()),etaMs:eta,flat:t.flat});
   t.at=now;t.base=after;t.last=after;
   if(t.flat>=3||eta!==null&&eta>1800000-(now-post.at)){t.stopped=true;if(!saveGrowth('post',post))throw Error('소프트캡 방해 중단 기록 저장 실패');return 'fallback';}
 }
 if(!saveGrowth('post',post))throw Error('소프트캡 방해 성장 결과 저장 실패');
 return 'pursuing';
}
// First replicated galaxy scaling milestone, preserving all three previous targets.
function postBEURG(w,p,now,target=null){
 const u=w.BreakEternityUpgrade?.[target?.key??'replicantiGalaxyPower'], gate=w.DC?.E9E15;
 if(!u||u.boughtAmount!==(target?.before??0)||p.breakEternityRebuyables?.[target?.id??8]!== (target?.before??0)||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<1||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==p.breakEternityRebuyables[5])return 'fallback';
 if(!Number.isSafeInteger(p.breakEternityRebuyables?.[6])||p.breakEternityRebuyables[6]<1||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==p.breakEternityRebuyables[6])return 'fallback';
 if(!Number.isSafeInteger(p.breakEternityRebuyables?.[7])||p.breakEternityRebuyables[7]<1||w.BreakEternityUpgrade?.epMultiplierDelay?.boughtAmount!==p.breakEternityRebuyables[7])return 'fallback';
 if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';
 if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||
 p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||
 w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||
 p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||
 !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';
 if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||
 !D(u.cost).eq(D(target?.cost??'ee23'))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';
 if(u.canBeBought===true&&am().gte(u.cost)){
   if(target){post.chain.pending={slot:target.slot,level:target.level};}
   if(!saveGrowth('post',post))throw Error('스케일링 유예 구매 전 기록 저장 실패');
   const prior=p.breakEternityRebuyables[5],priorPower=p.breakEternityRebuyables[6],priorEP=p.breakEternityRebuyables[7],before=am(),ok=u.purchase();
   if(ok!==true||u.boughtAmount!==(target?.level??1)||p.breakEternityRebuyables?.[target?.id??8]!== (target?.level??1)||p.breakEternityRebuyables?.[5]!==prior||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==prior||p.breakEternityRebuyables?.[6]!==priorPower||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==priorPower||p.breakEternityRebuyables?.[7]!==priorEP||w.BreakEternityUpgrade?.epMultiplierDelay?.boughtAmount!==priorEP||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('스케일링 유예 구매 검증 실패 · 자동 재시도 차단');
   if(target){
     const expected=post.chain.expected.slice();expected[target.slot]=target.level;
     if(!chainMatches(w,p,expected))throw Error('연속 목표 구매 후 기존 업그레이드 보존 실패');
     post.chain.expected=expected;post.chain.acquired++;post.chain.pending=null;post.chain.trend=null;
     if(!saveGrowth('post',post))throw Error('연속 목표 구매 완료 기록 저장 실패');
   }
   record('post_beu_'+(target?.event??'rg')+'_acquired',{level:target?.level??1,AM:String(am()),elapsedMs:now-post.at});
   return 'acquired';
 }
 const G=w.GalaxyGenerator;
 if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';
 const curr=logLinear(am()),goal=logLinear(u.cost);
 if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';
 const t=target?(post.chain.trend?.id===target.id?post.chain.trend:(post.chain.trend={id:target.id,at:now,base:curr,last:curr,flat:0})):(post.beuRG??(post.beuRG={at:now,base:curr,last:curr,flat:0}));
 if(t.stopped===true||now-post.at>=1800000)return 'fallback';
 if(!saveGrowth('post',post))throw Error('스케일링 유예 성장 기록 저장 실패');
 const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};
 for(const k of POST_BEU15_KEYS){
   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];
   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;
   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){
     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;
     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;
     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;
     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('스케일링 유예 은하 생성기 구매 검증 실패: '+k);
     counts[k]=(counts[k]||0)+1;
   }
 }
 const after=logLinear(am());
 if(after==null)throw Error('스케일링 유예 성장 수치 확인 실패');
 if(Object.keys(counts).length){
   record('post_beu_'+(target?.event??'rg')+'_generator',{counts,AM:String(am())});
   // A purchase changes the growth regime; do not extrapolate across it.
   t.at=now;t.base=after;t.last=after;t.flat=0;
 }else if(now-t.at>=30000){
   const eta=estimateGrowth(t.base,after,goal,now-t.at);
   t.flat=after<=t.last?t.flat+1:0;
   record('post_beu_'+(target?.event??'rg')+'_growth',{AM:String(am()),etaMs:eta,flat:t.flat});
   t.at=now;t.base=after;t.last=after;
   if(t.flat>=3||eta!==null&&eta>1800000-(now-post.at)){t.stopped=true;if(!saveGrowth('post',post))throw Error('스케일링 유예 중단 기록 저장 실패');return 'fallback';}
 }
 if(!saveGrowth('post',post))throw Error('스케일링 유예 성장 결과 저장 실패');
 return 'pursuing';
}
// The ordered three-stage milestone uses one shared budget per endgame.
function chainLevels(p){
 const a=p?.breakEternityRebuyables;
 if(!Array.isArray(a)||![0,5,6,7,8,9].every(i=>Number.isSafeInteger(a[i])&&a[i]>=0&&a[i]<=10))return null;
 if(a[0]<1||[5,6,7].some(i=>a[i]<1))return null;
 return [a[0],a[5],a[6],a[7],a[8],a[9]];
}
function chainTarget(p){
 const v=chainLevels(p);if(!v)return null;
 if(v[4]<1)return {id:8,key:'replicantiGalaxyPower',cost:'ee23',before:0,level:1,slot:4,label:'스케일링 유예',event:'rg'};
 if(v[5]<1)return {id:9,key:'dilatedTimeMultiplier',cost:'ee24',before:0,level:1,slot:5,label:'곱셈 증폭',event:'dt'};
 if(v[0]<2)return {id:0,key:'antimatterDimensionPow',cost:'ee25',before:1,level:2,slot:0,label:'반물질 거듭제곱 2회차',event:'ad2'};
 return null;
}
function chainMatches(w,p,v){
 const levels=chainLevels(p),keys=['antimatterDimensionPow','galaxyScaleDelay','infinityPowerConversion','epMultiplierDelay','replicantiGalaxyPower','dilatedTimeMultiplier'];
 return Array.isArray(v)&&v.length===6&&levels!=null&&v.every((x,i)=>Number.isSafeInteger(x)&&x>=0&&x<=10&&levels[i]===x&&w.BreakEternityUpgrade?.[keys[i]]?.boughtAmount===x);
}
function chainCheckpoint(w,p){
 const v=chainLevels(p);
 if(!post.chain){
   if(!v||!chainTarget(p))return null;
   if(!chainMatches(w,p,v))throw Error('연속 목표 API와 세이브 불일치');
   post.chain={expected:v,acquired:0,trend:null,pending:null};
   if(!saveGrowth('post',post))throw Error('연속 목표 시작 기록 저장 실패');
 }
 const c=post.chain;
 if(!c||!Array.isArray(c.expected)||c.expected.length!==6||!Number.isSafeInteger(c.acquired)||c.acquired<0||c.acquired>3)throw Error('연속 목표 기록 손상');
 if(c.trend!=null&&(![0,8,9].includes(c.trend.id)||!Number.isFinite(c.trend.at)||!Number.isFinite(c.trend.base)||!Number.isFinite(c.trend.last)||!Number.isSafeInteger(c.trend.flat)||c.trend.flat<0||c.trend.at<post.at))throw Error('연속 목표 성장 기록 손상');
 if(c.pending!=null){
   const q=c.pending,old=c.expected,after=old.slice();
   if(![0,4,5].includes(q.slot)||!Number.isSafeInteger(q.level)||q.level!==old[q.slot]+1||q.level!==(q.slot===0?2:1))throw Error('연속 목표 구매 예약 기록 손상');
   const first=old[4]<1?4:old[5]<1?5:old[0]<2?0:-1;
   if(first!==q.slot)throw Error('연속 목표 구매 순서 기록 불일치');
   after[q.slot]=q.level;
   if(chainMatches(w,p,after)){if(c.acquired>=3)throw Error('연속 목표 구매 횟수 기록 손상');c.expected=after;c.acquired++;c.trend=null;record('post_beu_chain_reconciled',{slot:q.slot,level:q.level});}
   else if(!chainMatches(w,p,old))throw Error('연속 목표 구매 복구 상태 불일치');
   c.pending=null;
   if(!saveGrowth('post',post))throw Error('연속 목표 복구 기록 저장 실패');
 }
 if(!chainMatches(w,p,c.expected))throw Error('연속 목표 보존 기록과 세이브 불일치');
 return c;
}
function postBEUChain(w,p,now){
 const c=chainCheckpoint(w,p);
 if(!c)return 'inactive';
 const target=chainTarget(p);
 if(!target)return 'complete';
 if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';
 const result=postBEURG(w,p,now,target);
 if(result==='acquired'){
   c.trend=null;
   if(!saveGrowth('post',post))throw Error('연속 목표 진행 기록 저장 실패');
   return chainTarget(p)?'pursuing':'complete';
 }
 return result;
}
// Optional no-reset purchases during generator growth. Never call a prestige or respec API here.
function supplementalSafe(w,p){
 return w.player===p&&p===ref&&key(p)===cycle&&safeNormal(p)&&w.Pelle?.isDoomed===true&&w.Pelle.hasGalaxyGenerator===true&&w.GalaxyGenerator?.sacrificeActive===false&&p.dilation?.active===true&&w.AutomatorBackend?.isOn===false&&w.Autobuyer?.endgame?.isActive!==true&&!p.challenge?.normal?.current&&!p.challenge?.infinity?.current&&!p.challenge?.eternity?.current&&!p.endgame?.respec&&!p.celestials?.teresa?.disCharge&&!p.endgame?.overcharge?.discharge?.infinite&&['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false);
}
function supplementalTesseracts(w,p){
 if(p.break!==true||!supplementalSafe(w,p)||w.Enslaved?.isCompleted!==true)return 0;
 const t=w.Tesseracts,ip=w.Currency?.infinityPoints;
 if(t?.canBuyTesseract!==true||typeof t.buyTesseract!=='function'||ip?.value==null||t.nextCost==null)return 0;
 const before=t.bought,balance=D(ip.value);
 if(!Number.isSafeInteger(before)||before<0||!D(t.nextCost).gt(0)||!balance.gte(t.nextCost))return 0;
 // Native single purchase is a threshold unlock, not an IP payment. Bound work per tick.
 for(let i=0;i<12&&t.canBuyTesseract===true;i++){
   const old=t.bought,cost=t.nextCost;
   if(!Number.isSafeInteger(old)||old<0||cost==null||!D(cost).gt(0)||!D(ip.value).gte(cost))break;
   t.buyTesseract();
   if(t.bought===old)break;
   if(t.bought!==old+1||!D(ip.value).eq(balance)||!supplementalSafe(w,p))throw Error('테서랙트 구매 검증 실패');
 }
 return t.bought-before;
}
function supplementalRSAllowed(w,p){
 if(w.EndgameMilestone?.fasterGalaxies?.isReached!==true||typeof w.EndgameUpgrade!=='function'||typeof w.EndgameMastery!=='function')return false;
 const a=w.EndgameUpgrade(6),b=w.EndgameUpgrade(14);
 if(!a||!b||[a,b].some(u=>u.hasPlayerLock!==false||u.isLockingMechanics!==false))return false;
 const stillPossible=u=>!(w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount>0&&u.isPossible===false);
 // Preserve both special unlock routes once the Endgame Upgrade system is available.
 const opened=w.EndgameMastery.endgameUpgrades?.isBought;
 if(opened!==false&&opened!==true)return false;
 if(opened&&[a,b].some(u=>stillPossible(u)&&u.isBought!==true&&u.isAvailableForPurchase!==true))return false;
 const rs=w.Currency?.realityShards?.value,gg=w.GalaxyGenerator?.galaxies;
 if(rs==null||gg==null)return false;
 // Do not spoil an imminent requirement even if its tab is not yet unlocked.
 if(stillPossible(a)&&a.isBought!==true&&a.isAvailableForPurchase!==true&&D(rs).gte('1e279'))return false;
 if(stillPossible(b)&&b.isBought!==true&&b.isAvailableForPurchase!==true&&D(gg).gte('1e39'))return false;
 return true;
}
function supplementalPostGrowth(w,p,allowRS=true){
 if(!supplementalSafe(w,p)||w.GalaxyGenerator?.isCapped!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5)return {};
 const gate=w.DC?.E9E15,C=w.Currency;
 if(gate==null||!am().gte(gate)||!D(p.antimatter).gte(gate)||!C)return {};
 const counts={},identity=()=>{if(!supplementalSafe(w,p)||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('추가 구매 후 엔드게임 보상 조건 손실');};
 const add=(k,n=1)=>{counts[k]=(counts[k]||0)+n;identity();};
 // At layered magnitudes multiplying by 0.01 may round to the original balance.
 const reserve=(currency,cost,factor=100)=>currency?.value!=null&&cost!=null&&D(cost).gt(0)&&D(currency.value).gt(cost)&&D(currency.value).gte(D(cost).times(factor))&&D(currency.value).sub(cost).gt(0);
 const t=supplementalTesseracts(w,p);if(t)add('tesseract',t);
 // Spend at most one percent of the starting shard balance per check (EM112 couples RS to DT).
 const rs=C.realityShards,rsStart=rs?.value==null?null:D(rs.value),rsFloor=rsStart?.times(0.99);
 if(allowRS&&rsFloor!=null&&supplementalRSAllowed(w,p)){
   const u=w.GalaxyGeneratorUpgrades?.RSMult;
   if(u&&u.currency===rs&&u.isAvailableForPurchase!==false&&u.isCapped!==true&&typeof u.purchase==='function'){
     for(let i=0;i<8&&u.canBeBought===true&&supplementalRSAllowed(w,p);i++){
       if(!reserve(rs,u.cost)||!D(rs.value).sub(u.cost).gte(rsFloor))break;
       const before=u.boughtAmount;
       if(!Number.isSafeInteger(before)||before<0)break;
       const ok=u.purchase(false);
       if(ok===false&&u.boughtAmount===before)break;
       if(ok!==true||u.boughtAmount!==before+1||!D(rs.value).gte(rsFloor))throw Error('현실 파편 은하 생성기 구매 검증 실패');
       add('RSMult');
     }
   }
 }
 // Capped Pelle rebuyables are normal; do not spend from CP/DP or purchase permanent unlocks here.
 for(const k of (allowRS?['antimatterDimensionMult','timeSpeedMult','glyphLevels','infConversion','galaxyPower']:[])){
   const u=w.PelleUpgrade?.[k];
   if(!u||u.currency!==rs||rsFloor==null||u.isAvailableForPurchase===false||u.isCapped===true||u.canBeBought!==true||typeof u.purchase!=='function'||!reserve(rs,u.cost)||!D(rs.value).sub(u.cost).gte(rsFloor))continue;
   const old=u.boughtAmount;if(!Number.isSafeInteger(old)||old<0)continue;
   const ok=u.purchase();
   if(ok===false&&u.boughtAmount===old)continue;
   if(ok!==true||u.boughtAmount!==old+1||!D(rs.value).gte(rsFloor))throw Error('Pelle 반복 구매 검증 실패: '+k);
   add('pelle_'+k);
 }
 // Do not call buyMax Infinity Dimensions: its native implementation may consume all IP.
 // Respect native special-mechanic locks before requesting single purchases.
 const ip=C.infinityPoints,ipFloor=ip?.value==null?null:D(ip.value).times(0.9);
 if(ipFloor!=null&&typeof w.ImaginaryUpgrade==='function'&&typeof w.DualityUpgrade==='function'&&w.ImaginaryUpgrade(15)?.isLockingMechanics===false&&w.DualityUpgrade(15)?.isLockingMechanics===false){
   for(const u of w.InfinityDimensions?.all??[]){
     if(u?.isUnlocked!==true||u.isAvailableForPurchase!==true||typeof u.buySingle!=='function'||u.baseAmount==null||!reserve(ip,u.cost,20)||!D(ip.value).sub(u.cost).gte(ipFloor))continue;
     const old=D(u.baseAmount),ok=u.buySingle();
     if(ok===false&&D(u.baseAmount).eq(old))continue;
     if(ok!==true||!D(u.baseAmount).eq(old.plus(10))||!D(ip.value).gte(ipFloor))throw Error('무한 차원 추가 구매 검증 실패');
     add('infinityDimension');
   }
 }
 if(ipFloor!=null&&w.Replicanti?.areUnlocked===true){
   for(const k of ['chance','interval','galaxies']){
     const u=w.ReplicantiUpgrade?.[k];
     if(u?.canBeBought!==true||u.isAvailableForPurchase===false||typeof u.purchase!=='function'||u.rawValue==null||!reserve(ip,u.cost,20)||!D(ip.value).sub(u.cost).gte(ipFloor))continue;
     const old=D(u.rawValue),cost=D(u.cost);u.purchase();
     if(D(u.rawValue).eq(old)&&D(u.cost).eq(cost))continue;
     if(!D(ip.value).gte(ipFloor)||!D(u.cost).gte(cost))throw Error('복제자 추가 구매 검증 실패: '+k);
     add('replicanti_'+k);
   }
 }
 const ep=C.eternityPoints,epFloor=ep?.value==null?null:D(ep.value).times(0.9);
 if(epFloor!=null&&typeof w.TimeDimension==='function'&&typeof w.buySingleTimeDimension==='function'&&typeof w.ImaginaryUpgrade==='function'&&typeof w.DualityUpgrade==='function'&&typeof w.RealityUpgrade==='function'&&w.ImaginaryUpgrade(15)?.isLockingMechanics===false&&w.DualityUpgrade(15)?.isLockingMechanics===false&&w.RealityUpgrade(13)?.isLockingMechanics===false){
   for(let i=8;i>=1;i--){
     const u=w.TimeDimension(i);
     if(u?.isUnlocked!==true||u.isAvailableForPurchase===false||u.bought==null||!reserve(ep,u.cost)||!D(ep.value).sub(u.cost).gte(epFloor))continue;
     const old=D(u.bought),ok=w.buySingleTimeDimension(i,true);
     if(ok===false&&D(u.bought).eq(old))continue;
     if(ok!==true||!D(u.bought).eq(old.plus(1))||!D(ep.value).gte(epFloor))throw Error('시간 차원 추가 구매 검증 실패');
     add('timeDimension');
   }
 }
 // Only below native primary scaling (bulk can override the requested limit above it).
 // Never purchase ID 2: its native implementation resets DT and tachyon galaxies.
 const dt=C.dilatedTime,dtFloor=dt?.value==null?null:D(dt.value).times(0.9);
 if(dtFloor!=null&&typeof w.buyDilationUpgrade==='function'){
   for(const [k,id] of [['dtGain',1],['dtGainPelle',11],['galaxyMultiplier',12],['tickspeedPower',13]]){
     if(id>=11&&w.PelleRifts?.paradox?.milestones?.[0]?.canBeApplied!==true)continue;
     const u=w.DilationUpgrade?.[k];
     if(u?.isAvailableForPurchase===false||u?.id!==id||u.canBeBought!==true||!Number.isSafeInteger(u.boughtAmount)||!reserve(dt,u.cost,20)||!D(u.cost).lt('1e5000')||!D(dt.value).sub(u.cost).gte(dtFloor))continue;
     const old=u.boughtAmount,tg=p.dilation?.totalTachyonGalaxies,tp=p.dilation?.tachyonParticles;
     if(tg==null||tp==null)continue;
     const oldTG=D(tg),oldTP=D(tp),ok=w.buyDilationUpgrade(id,1);
     if(ok===false&&u.boughtAmount===old)continue;
     if(ok!==true||u.boughtAmount!==old+1||!D(dt.value).gte(dtFloor)||!D(p.dilation.totalTachyonGalaxies).gte(oldTG)||!D(p.dilation.tachyonParticles).gte(oldTP))throw Error('팽창 추가 구매 검증 실패: '+k);
     add('dilation_'+k);
   }
 }
 if(Object.keys(counts).length)record('post_growth_supplemental',{counts,AM:String(am()),RS:rs?.value==null?null:String(rs.value),tesseracts:w.Tesseracts?.bought??null});
 return counts;
}
// Observe genuine net galaxy growth in wall-clock time. Do not infer AM recovery from DT/RS growth alone.
function secondGeneratorSample(w,now){
 const G=w.GalaxyGenerator;
 if(!Number.isFinite(now)||G?.isCapped!==false||G.sacrificeActive!==false||G.generatedGalaxies==null||G.spentGalaxies==null||G.galaxies==null)return null;
 const gen=D(G.generatedGalaxies),spent=D(G.spentGalaxies),balance=D(G.galaxies);
 if(!gen.isFinite()||!spent.isFinite()||!balance.isFinite()||gen.lt(0)||spent.lt(0)||balance.lt(0)||!gen.sub(spent).eq(balance))return null;
 return {at:now,generated:String(gen),spent:String(spent),balance:String(balance)};
}
function secondGeneratorWait(w,old,current,remaining){
 if(!old||!current||!Number.isFinite(remaining)||remaining<=0||!Number.isFinite(old.at)||!Number.isFinite(current.at)||current.at-old.at<25000||current.at-old.at>120000||
 !['generated','spent','balance'].every(k=>typeof old[k]==='string'&&old[k].length<=100))return null;
 const G=w.GalaxyGenerator,C=w.Currency?.galaxyGeneratorGalaxies;
 if(!C||C.value==null||!D(C.value).eq(current.balance)||G.gainPerSecond==null||!D(G.gainPerSecond).gt(0))return null;
 const prev=D(old.generated),prevSpent=D(old.spent),prevBalance=D(old.balance),gen=D(current.generated),balance=D(current.balance);
 if(!prev.isFinite()||!prevSpent.isFinite()||!prevBalance.isFinite()||prev.lt(0)||prevSpent.lt(0)||prevBalance.lt(0)||!prev.sub(prevSpent).eq(prevBalance)||!D(current.spent).eq(prevSpent)||!gen.gt(prev)||!balance.gt(prevBalance))return null;
 const rate=balance.sub(prevBalance).div((current.at-old.at)/1000);
 if(!rate.isFinite()||!rate.gt(0))return null;
 let best=null;
 for(const k of ['additive','multiplicative']){
   const u=w.GalaxyGeneratorUpgrades?.[k];
   if(!u||u.currency!==C||u.isAvailableForPurchase===false||u.isCapped===true||u.canBeBought!==false||u.cost==null||!Number.isSafeInteger(u.boughtAmount)||u.boughtAmount<0)continue;
   const cost=D(u.cost);
   if(!cost.isFinite()||!cost.gt(balance))continue;
   // Bound the decision by the observed *real-time* rate with a 4x slowdown allowance and 30s safety margin.
   const estimateMs=cost.sub(balance).div(rate).toNumber()*4000+30000;
   if(!Number.isFinite(estimateMs)||estimateMs>remaining)continue;
   if(best==null||estimateMs<best.estimateMs)best={key:k,level:u.boughtAmount,cost:String(cost),balance:String(balance),rate:String(rate),estimateMs,remainingMs:remaining};
 }
 return best;
}
// Read-only late Armageddon research. Never call armageddon from this planner.
function lateShardForecast(w,p,stage='late'){
 const phase=p.celestials?.pelle?.galaxyGenerator?.phase;
 const validPhase=stage==='late'?phase===5:stage==='early'&&Number.isSafeInteger(phase)&&phase>=2&&phase<5&&typeof w.isEndgameAvailable==='function'&&w.isEndgameAvailable()===false;
 if(!validPhase||!supplementalSafe(w,p)||!supplementalRSAllowed(w,p)||w.GalaxyGenerator?.isCapped!==false||w.Pelle?.canArmageddon!==true)return null;
 const P=w.Pelle,U=w.PelleUpgrade,rs=w.Currency?.realityShards,u=w.GalaxyGeneratorUpgrades?.RSMult;
 if(!['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'].every(k=>U?.[k]?.canBeApplied===true))return null;
 if(!u||u.currency!==rs||u.isAvailableForPurchase===false||u.isCapped===true||u.cost==null||!Number.isSafeInteger(u.boughtAmount)||u.boughtAmount<0||typeof u.config?.effect!=='function'||rs?.value==null||P.cel?.remnants==null||P.remnantsGain==null||P.realityShardGainPerSecond==null||P.nextRealityShardGain==null)return null;
 const old=D(P.cel.remnants),gain=D(P.remnantsGain),rate=D(P.realityShardGainPerSecond),next=D(P.nextRealityShardGain),cost=D(u.cost),balance=D(rs.value);
 if(![old,gain,rate,next,cost,balance].every(x=>x.isFinite())||!old.gt(0)||!gain.gt(0)||!rate.gt(0)||!cost.gt(0)||balance.lt(0)||!next.gte(rate.times(1e6)))return null;
 const a=w.EndgameUpgrade(6),b=w.EndgameUpgrade(14);
 const funds=next.times(5);
 if(a.isBought!==true&&a.isAvailableForPurchase!==true&&funds.gte('1e279'))return null;
 if(b.isBought!==true&&b.isAvailableForPurchase!==true&&D(w.GalaxyGenerator.galaxies).gte('1e39'))return null;
 let available=funds,buys=0;
 for(;buys<8;buys++){
   const price=cost.times(D('1e'+(10*buys)));
   if(!available.gte(price.times(100)))break;
   available=available.sub(price);
 }
 if(buys===0||balance.gte(cost.times(100)))return null;
 const mult=D(u.config.effect(u.boughtAmount+buys)).div(u.config.effect(u.boughtAmount));
 if(!mult.isFinite()||!mult.gt(1))return null;
 return {mode:'research_only',stage,phase,remnants:String(old),gain:String(gain),nextRemnants:String(old.plus(gain)),rate:String(rate),nextRate:String(next),firstCost:String(cost),projectedFiveGameSeconds:String(funds),projectedPurchases:buys,projectedPreCapMultiplier:String(mult),rewardRecoveryVerified:false};
}
// One late shard reset per cycle, with an independent durable pre-reset backup and recovery journal.
function shardJournalKey(){return 'AD-Integrated-v4-shard-journal';}
function shardBackupKey(){return 'AD-Integrated-v4-shard-backup';}
function readShardJournal(){
 const raw=localStorage.getItem(shardJournalKey());if(raw==null)return null;
 const j=JSON.parse(raw);
 if(!j||typeof j.cycle!=='string'||!['pending','recovering','complete'].includes(j.status))throw Error('현실 파편 복구 기록 손상');
 if(j.cycle!==cycle)return null;
 if(!Number.isFinite(j.at)||!Number.isFinite(j.deadline)||j.deadline<=j.at||j.deadline-j.at>600000||
 !Array.isArray(j.beu)||j.beu.length!==10||!secondLevels({breakEternityRebuyables:j.beu})||
 !Array.isArray(j.masteries)||!j.masteries.every(Number.isSafeInteger)||!Number.isSafeInteger(j.rsLevel)||j.rsLevel<0||
 !Number.isSafeInteger(j.minBuys)||j.minBuys<1||j.minBuys>8||
 !Number.isSafeInteger(j.tesseracts)||j.tesseracts<0||!j.gg||!j.rifts||!j.rebuyables||!j.retention||
 !['oldRemnants','nextRemnants','nextRate','cp','dp','tp'].every(k=>typeof j[k]==='string'&&D(j[k]).isFinite()&&D(j[k]).gte(0)))throw Error('현실 파편 복구 기록 불일치');
 return j;
}
function writeShardJournal(j){
 const raw=JSON.stringify(j);localStorage.setItem(shardJournalKey(),raw);
 if(localStorage.getItem(shardJournalKey())!==raw)throw Error('현실 파편 복구 기록 저장 실패');
}
function shardRetention(w,p){
 const c=p.celestials?.pelle,G=c?.galaxyGenerator,beu=secondLevels(p),masteries=p.endgameMasteries?.masteries,rs=w.GalaxyGeneratorUpgrades?.RSMult;
 if(!c||!G||G.unlocked!==true||G.phase!==5||G.sacrificeActive!==false||!beu||!secondMatches(w,p,beu)||!Array.isArray(masteries)||!masteries.every(Number.isSafeInteger)||
 !Number.isSafeInteger(p.celestials?.enslaved?.tesseracts)||p.celestials.enslaved.tesseracts<0||!Number.isSafeInteger(rs?.boughtAmount)||rs.boughtAmount<0||
 !c.rebuyables||!c.rifts||!p.dilation?.rebuyables||!Array.isArray(p.dilation?.studies)||!p.eternityChalls||
 p.reality?.respec===true||p.celestials?.ra?.disCharge===true||p.dilation?.tachyonParticles==null||p.endgame?.celestialPoints==null||p.endgame?.doomedParticles==null)return null;
 const rifts={};for(const k of ['vacuum','decay','chaos','recursion','paradox']){
   const v=c.rifts[k];if(!v||v.reducedTo!==2||v.active!==false||v.fill==null||!D(v.fill).isFinite()||D(v.fill).lt(0))return null;
   rifts[k]={reducedTo:v.reducedTo,fill:String(v.fill)};
 }
 const rebuyables={};for(const k of Object.keys(c.rebuyables)){const n=c.rebuyables[k];if(!Number.isSafeInteger(n)||n<0)return null;rebuyables[k]=n;}
 const retain=['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'];
 if(!retain.every(k=>w.PelleUpgrade?.[k]?.canBeApplied===true))return null;
 const high={};for(const k of ['totalEndgameAntimatter','totalInfinityPoints','totalEternityPoints']){
   const v=c.records?.[k];if(v==null||!D(v).isFinite()||D(v).lt(0))return null;high[k]=String(v);
 }
 return {beu:beu.slice(),masteries:masteries.slice(),tesseracts:p.celestials.enslaved.tesseracts,rsLevel:rs.boughtAmount,
 high,expectedIPUncap:p.breakEternityUpgrades?.has?.('doubleIPUncap')===true,
 cp:String(p.endgame.celestialPoints),dp:String(p.endgame.doomedParticles),tp:String(p.dilation.tachyonParticles),
 gg:{generated:String(G.generatedGalaxies),spent:String(G.spentGalaxies)},rifts,rebuyables,
 retention:{studies:p.dilation.studies.slice(),ec:{...p.eternityChalls},dilation:{...p.dilation.rebuyables}}};
}
function shardPreserved(w,p,j,immediate=false){
 if(w.player!==p||p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||!secondMatches(w,p,j.beu)||
 JSON.stringify(p.endgameMasteries?.masteries)!==JSON.stringify(j.masteries)||!D(p.endgame?.celestialPoints).eq(j.cp)||!D(p.endgame?.doomedParticles).eq(j.dp)||
 !D(p.dilation?.tachyonParticles).gte(j.tp)||p.celestials?.enslaved?.tesseracts<j.tesseracts)return false;
 const c=p.celestials.pelle,G=c.galaxyGenerator;
 if(j.high!=null&&!['totalEndgameAntimatter','totalInfinityPoints','totalEternityPoints'].every(k=>typeof j.high[k]==='string'&&D(j.high[k]).isFinite()&&D(c.records?.[k]).gte(j.high[k])))return false;
 if(j.expectedIPUncap===true&&p.breakEternityUpgrades?.has?.('doubleIPUncap')!==true)return false;
 if(G?.unlocked!==true||G.phase!==5||G.sacrificeActive!==false||!D(G.generatedGalaxies).gte(j.gg.generated)||!D(G.spentGalaxies).gte(j.gg.spent)||
 !D(c.remnants).gte(j.nextRemnants)||!D(w.Pelle.realityShardGainPerSecond).gte(D(j.nextRate).times(0.999999)))return false;
 if(!['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'].every(k=>w.PelleUpgrade?.[k]?.canBeApplied===true))return false;
 if(!j.retention.studies.every(k=>p.dilation.studies?.includes(k))||
 !Object.entries(j.retention.ec).every(([k,v])=>Number(p.eternityChalls?.[k])>=Number(v))||
 !Object.entries(j.retention.dilation).every(([k,v])=>Number(p.dilation.rebuyables?.[k])>=Number(v))||
 !Object.entries(j.rebuyables).every(([k,v])=>Number(c.rebuyables?.[k])>=v)||
 !Object.entries(j.rifts).every(([k,v])=>c.rifts?.[k]?.reducedTo===2&&(!immediate||D(c.rifts[k].fill).eq(v.fill))))return false;
 return true;
}
function startLateShardRecovery(w,p,now,target,forecast){
 if(readShardJournal()||!forecast||forecast.projectedPurchases<8||!Number.isFinite(now-post.at)||now-post.at<0||
 1800000-(now-post.at)<900000||!D(p.antimatter).gte('ee24')||!supplementalSafe(w,p)||!supplementalRSAllowed(w,p)||
 w.isEndgameAvailable?.()!==true||typeof w.Pelle?.armageddon!=='function'||w.GameSaveSerializer==null||
 w.Pelle.canArmageddon!==true||w.BreakEternityUpgrade?.[target.key]?.canBeBought!==false||!secondMatches(w,p,post.secondChain.expected))return false;
 const snap=shardRetention(w,p);if(!snap||!D(w.Pelle.cel.remnants).eq(forecast.remnants)||!D(w.Pelle.cel.remnants).plus(w.Pelle.remnantsGain).eq(forecast.nextRemnants)||!D(w.Pelle.nextRealityShardGain).eq(forecast.nextRate))return false;
 const S=w.GameSaveSerializer;
 if(typeof S.serialize!=='function'||typeof S.deserialize!=='function')return false;
 const raw=S.serialize(p),decoded=S.deserialize(raw);
 if(typeof raw!=='string'||!raw.startsWith('AntimatterDimensionsEndgameSavefileFormatAAB')||!raw.endsWith('EndOfSavefile')||!decoded||key(decoded)!==cycle||S.serialize(decoded)!==raw)throw Error('아마겟돈 전 백업 무결성 확인 실패');
 localStorage.setItem(shardBackupKey(),raw);
 if(localStorage.getItem(shardBackupKey())!==raw)throw Error('아마겟돈 전 백업 저장 실패');
 const j={cycle,status:'pending',at:now,deadline:Math.min(now+600000,post.at+1800000),target:target.id,...snap,
 oldRemnants:forecast.remnants,nextRemnants:forecast.nextRemnants,nextRate:forecast.nextRate,minBuys:4,
 beforeAM:String(am()),beforeIP:String(w.Currency.infinityPoints.value),beforeEP:String(w.Currency.eternityPoints.value)};
 if(!saveGrowth('post',post))throw Error('아마겟돈 전 목표 기록 저장 실패');
 writeShardJournal(j);record('post_beu_shard_reset_requested',{target:target.id,forecast,beforeAM:j.beforeAM,deadline:j.deadline});
 // Normal UI reset, no direct resource writes. Pending intent blocks a second execution even after reload.
 w.Pelle.armageddon(true);
 if(!shardPreserved(w,p,j,true)||w.isEndgameAvailable?.()!==true)throw Error('아마겟돈 후 보존 검증 실패 · 자동 재호출 차단');
 j.status='recovering';writeShardJournal(j);record('post_beu_shard_reset_confirmed',{target:j.target,remnants:String(w.Pelle.cel.remnants),rate:String(w.Pelle.realityShardGainPerSecond),AM:String(am())});
 return true;
}
function shardRecoveryState(w,p,now){
 let j=readShardJournal();if(!j)return null;
 if(j.status==='complete'){
   const v=secondLevels(p);if(!v||j.beu.some((n,i)=>v[i]<n)||!shardPreserved(w,p,{...j,beu:v})||w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount<j.rsLevel+j.minBuys)throw Error('완료된 현실 파편 복구 기록과 세이브 불일치');
   return null;
 }
 // A pending intent is never executed again. Reconcile only a matching post-reset state.
 if(!shardPreserved(w,p,j)||w.isEndgameAvailable?.()!==true||!supplementalSafe(w,p))throw Error('아마겟돈 복구 상태 확인 필요 · 자동 재호출 차단');
 if(j.status==='pending'){j.status='recovering';writeShardJournal(j);record('post_beu_shard_reset_reconciled',{target:j.target});}
 const gate=w.DC?.E9E15,C=w.Currency,u=w.GalaxyGeneratorUpgrades?.RSMult;
 const reward=gate!=null&&am().gte(gate)&&D(p.antimatter).gte(gate);
 if(now>=j.at&&reward&&u?.boughtAmount>=j.rsLevel+j.minBuys&&D(C.infinityPoints.value).gte('1e100')&&D(C.eternityPoints.value).gte('1e100')&&D(C.dilatedTime.value).gte('1e100')){
   j.status='complete';writeShardJournal(j);record('post_beu_shard_recovered',{target:j.target,elapsedMs:now-j.at,AM:String(am()),IP:String(C.infinityPoints.value),EP:String(C.eternityPoints.value),RS:String(C.realityShards.value),RSMult:u.boughtAmount,remnants:String(w.Pelle.cel.remnants)});
   // Clear stale pre-reset slope on the next post tick (including reload).
   return {done:true};
 }
 if(now<j.at||now>=j.deadline)throw Error('아마겟돈 보상/성장 복구 제한 초과 · 자동 초기화 차단 · 이전 세이브 보존');
 return {done:false};
}
// At ee30, permanent removal of the x2 IP cap can help subsequent IP growth.
function secondIPUncap(w,p,target){
 const c=post.secondChain,u=w.BreakEternityUpgrade?.doubleIPUncap,gate=w.DC?.E9E15;
 if(target.series===2&&target.id<5||!u||u.isBought===true||u.isRebuyable!==false||u.currency!==w.Currency?.antimatter||typeof p.breakEternityUpgrades?.has!=='function'||p.breakEternityUpgrades.has('doubleIPUncap')||u.cost==null||gate==null||!D(u.cost).eq('ee30')||u.canBeBought!==true||!am().gte(u.cost)||!am().gte(gate)||!secondMatches(w,p,c.expected))return false;
 c.oncePending=true;if(!saveGrowth('post',post))throw Error('증가한 무한 구매 전 기록 저장 실패');
 const before=am();
 if(u.purchase()!==true||u.isBought!==true||!p.breakEternityUpgrades.has('doubleIPUncap')||!secondMatches(w,p,c.expected)||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('증가한 무한 구매 검증 실패');
 c.oncePending=false;c.onceExpected=true;c.trend=null;
 if(!saveGrowth('post',post))throw Error('증가한 무한 구매 완료 기록 저장 실패');
 record('post_beu_ipuncap_acquired',{AM:String(am()),cost:'ee30'});return true;
}
function postBEUSecond(w,p,now,target){
 const u=w.BreakEternityUpgrade?.[target.key], gate=w.DC?.E9E15;
 if(!u||u.boughtAmount!==(target.before)||p.breakEternityRebuyables?.[target.id]!== (target.before)||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<1||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==p.breakEternityRebuyables[5])return 'fallback';
 if(!Number.isSafeInteger(p.breakEternityRebuyables?.[6])||p.breakEternityRebuyables[6]<1||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==p.breakEternityRebuyables[6])return 'fallback';
 if(!Number.isSafeInteger(p.breakEternityRebuyables?.[7])||p.breakEternityRebuyables[7]<1||w.BreakEternityUpgrade?.epMultiplierDelay?.boughtAmount!==p.breakEternityRebuyables[7])return 'fallback';
 if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';
 if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||
 p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||
 w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||
 p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||
 !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';
 if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||
 !D(u.cost).eq(D(target.cost))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';
 if(secondIPUncap(w,p,target))return 'pursuing';
 if(u.canBeBought===true&&am().gte(u.cost)){
   post.secondChain.pending={slot:target.id,level:target.level};
   if(!saveGrowth('post',post))throw Error('2회차 연속 목표 구매 전 기록 저장 실패');
   const before=am(),ok=u.purchase();
   if(ok!==true||u.boughtAmount!==(target.level)||p.breakEternityRebuyables?.[target.id]!== (target.level)||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('2회차 연속 목표 구매 검증 실패 · 자동 재시도 차단');
   {
     const expected=post.secondChain.expected.slice();expected[target.id]=target.level;
     if(!secondMatches(w,p,expected))throw Error('연속 목표 구매 후 기존 업그레이드 보존 실패');
     if(post.secondChain.acquired>=14)throw Error('2회차 구매 횟수 기록 손상');post.secondChain.expected=expected;post.secondChain.acquired++;post.secondChain.pending=null;post.secondChain.trend=null;
     if(!saveGrowth('post',post))throw Error('연속 목표 구매 완료 기록 저장 실패');
   }
   record('post_beu_'+(target.event)+'_acquired',{level:target.level,AM:String(am()),elapsedMs:now-post.at});
   return 'acquired';
 }
 const G=w.GalaxyGenerator;
 if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';
 const curr=logLinear(am()),goal=logLinear(u.cost);
 if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';
 const t=post.secondChain.trend?.id===target.id?post.secondChain.trend:(post.secondChain.trend={id:target.id,at:now,base:curr,last:curr,flat:0});
 const sj=readShardJournal();if(sj?.status==='complete'&&t.shardRecovered!==true){t.at=now;t.base=curr;t.last=curr;t.flat=0;t.gg=secondGeneratorSample(w,now);t.shardRecovered=true;}
 if(t.stopped===true||now-post.at>=1800000)return 'fallback';
 if(t.gg==null&&t.at===now)t.gg=secondGeneratorSample(w,now);
 if(!saveGrowth('post',post))throw Error('2회차 연속 목표 성장 기록 저장 실패');
 const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};
 for(const k of POST_BEU15_KEYS){
   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];
   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;
   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){
     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;
     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;
     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;
     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('2회차 연속 목표 은하 생성기 구매 검증 실패: '+k);
     counts[k]=(counts[k]||0)+1;
   }
 }
 const extra=u.canBeBought===true?{}:supplementalPostGrowth(w,p);
 const after=logLinear(am());
 if(after==null)throw Error('2회차 연속 목표 성장 수치 확인 실패');
 if(Object.keys(counts).length){
   record('post_beu_'+(target.event)+'_generator',{counts,AM:String(am())});
   // A purchase changes the growth regime; do not extrapolate across it.
   t.at=now;t.base=after;t.last=after;t.flat=0;t.gg=secondGeneratorSample(w,now);
 }else if(extra.tesseract||extra.RSMult){
   t.at=now;t.base=after;t.last=after;t.flat=0;t.gg=secondGeneratorSample(w,now);
 }else if(now-t.at>=30000){
   // AM is layered: report a local log-log slope, never use extrapolation alone to terminate.
   const a=Math.log10(t.base),b=Math.log10(after),g=Math.log10(goal);
   const eta=b>a?Math.max(0,(g-b)*(now-t.at)/(b-a)):null;
   const oldEta=estimateGrowth(t.base,after,goal,now-t.at);
   t.flat=after<=t.last?t.flat+1:0;
   record('post_beu_'+(target.event)+'_growth',{AM:String(am()),etaMs:eta,legacyEtaMs:oldEta,flat:t.flat,etaAdvisory:true,remainingMs:Math.max(0,1800000-(now-post.at))});
   const currentGG=secondGeneratorSample(w,now),oldGG=t.gg;
   t.at=now;t.base=after;t.last=after;t.gg=currentGG;
   if(t.flat>=1&&now-post.at<=900000&&!sj){const f=lateShardForecast(w,p);if(f&&startLateShardRecovery(w,p,now,target,f))return 'pursuing';}
   if(t.flat>=3){
     const remaining=1800000-(now-post.at),wait=secondGeneratorWait(w,oldGG,currentGG,remaining);
     if(t.shardForecastRecorded!==true){const forecast=lateShardForecast(w,p);if(forecast){record('post_beu_second_shard_forecast',{target:target.id,...forecast});t.shardForecastRecorded=true;}}
     if(wait){record('post_beu_second_wait_generator',{target:target.id,flat:t.flat,...wait});}
     else{t.stopped=true;if(!saveGrowth('post',post))throw Error('2회차 연속 목표 중단 기록 저장 실패');return 'fallback';}
   }
 }
 if(!saveGrowth('post',post))throw Error('2회차 연속 목표 성장 결과 저장 실패');
 return 'pursuing';
}
// Four second-level upgrades, retaining the complete ten-level BEU vector.
function secondLevels(p){
 const a=p?.breakEternityRebuyables;
 if(!Array.isArray(a)||a.length<10||!Array.from({length:10},(_,i)=>i).every(i=>Number.isSafeInteger(a[i])&&a[i]>=1&&a[i]<=10)||a[0]<2)return null;
 return a.slice(0,10);
}
function secondTargetFromLevels(v){
 if(!Array.isArray(v)||v.length!==10||!secondLevels({breakEternityRebuyables:v}))return null;
 const goals=[
 {id:1,key:'infinityDimensionPow',cost:'ee26',label:'무한 거듭제곱 2회차',event:'id2'},
 {id:2,key:'timeDimensionPow',cost:'ee27',label:'시간 거듭제곱 2회차',event:'td2'},
 {id:3,key:'replicantiIntervalPow',cost:'ee28',label:'복제 거듭제곱 2회차',event:'rep2'},
 {id:4,key:'tachyonParticlePow',cost:'ee29',label:'팽창 거듭제곱 2회차',event:'tp2'},
 {id:5,key:'galaxyScaleDelay',cost:'ee30',label:'은하의 효력 2회차',event:'ggdelay2'},
 {id:6,key:'infinityPowerConversion',cost:'ee31',label:'힘의 축적 2회차',event:'power2'},
 {id:7,key:'epMultiplierDelay',cost:'ee32',label:'소프트캡 방해 2회차',event:'epdelay2'},
 {id:8,key:'replicantiGalaxyPower',cost:'ee33',label:'스케일링 유예 2회차',event:'rg2'},
 {id:9,key:'dilatedTimeMultiplier',cost:'ee34',label:'곱셈 증폭 2회차',event:'dt2'}
 ];
 const t=goals.find(x=>v[x.id]===1);
 if(t)return {...t,before:1,level:2,slot:t.id,series:2};
 if(!v.every(n=>n>=2))return null;
 const third=[{id:0,key:'antimatterDimensionPow',cost:'ee35',label:'반물질 거듭제곱 3회차',event:'ad3'},...goals.slice(0,4).map((g,i)=>({...g,cost:'ee'+(36+i),label:g.label.replace('2회차','3회차'),event:g.event.replace('2','3')}))];
 const next=third.find(g=>v[g.id]===2);
 return next?{...next,before:2,level:3,slot:next.id,series:3}:null;
}
function secondTarget(p){return secondTargetFromLevels(secondLevels(p));}
function secondMatches(w,p,v){
 const a=secondLevels(p),keys=['antimatterDimensionPow','infinityDimensionPow','timeDimensionPow','replicantiIntervalPow','tachyonParticlePow','galaxyScaleDelay','infinityPowerConversion','epMultiplierDelay','replicantiGalaxyPower','dilatedTimeMultiplier'];
 return a!=null&&Array.isArray(v)&&v.length===10&&Array.from({length:10},(_,i)=>i).every(i=>Number.isSafeInteger(v[i])&&v[i]>=1&&v[i]<=10&&a[i]===v[i]&&w.BreakEternityUpgrade?.[keys[i]]?.boughtAmount===v[i]);
}
function secondCheckpoint(w,p){
 const v=secondLevels(p);
 if(!post.secondChain){
   if(!v||!secondTarget(p))return null;
   if(!secondMatches(w,p,v))throw Error('2회차 목표 API와 세이브 불일치');
   post.secondChain={expected:v,acquired:0,trend:null,pending:null};
   if(!saveGrowth('post',post))throw Error('2회차 목표 시작 기록 저장 실패');
 }
 const c=post.secondChain;
 if(!c||!Array.isArray(c.expected)||c.expected.length!==10||!secondLevels({breakEternityRebuyables:c.expected})||!Number.isSafeInteger(c.acquired)||c.acquired<0||c.acquired>14)throw Error('2회차 목표 기록 손상');
 if(c.oncePending===true||c.onceExpected===true){
   const u=w.BreakEternityUpgrade?.doubleIPUncap,actual=p.breakEternityUpgrades?.has?.('doubleIPUncap');
   if(typeof actual!=='boolean'||u?.isBought!==actual||c.onceExpected===true&&!actual)throw Error('증가한 무한 구매 보존 기록 불일치');
   if(c.oncePending===true){c.oncePending=false;c.onceExpected=actual;if(!saveGrowth('post',post))throw Error('증가한 무한 복구 기록 저장 실패');}
 }
 const t=secondTargetFromLevels(c.expected);
 if(c.trend!=null&&(!t||t.id!==c.trend.id||!Number.isFinite(c.trend.at)||!Number.isFinite(c.trend.base)||!Number.isFinite(c.trend.last)||!Number.isSafeInteger(c.trend.flat)||c.trend.flat<0||c.trend.at<post.at))throw Error('2회차 목표 성장 기록 손상');
 if(c.pending!=null){
   const q=c.pending,old=c.expected,after=old.slice();
   if(!t||q.slot!==t.id||q.level!==t.level||old[q.slot]!==t.before)throw Error('2회차 목표 구매 순서 기록 불일치');
   after[q.slot]=t.level;
   if(secondMatches(w,p,after)){
     if(c.acquired>=14)throw Error('2회차 구매 횟수 기록 손상');
     c.expected=after;c.acquired++;c.trend=null;record('post_beu_second_reconciled',{slot:q.slot,level:q.level});
   }else if(!secondMatches(w,p,old))throw Error('2회차 목표 구매 복구 상태 불일치');
   c.pending=null;
   if(!saveGrowth('post',post))throw Error('2회차 목표 복구 기록 저장 실패');
 }
 if(!secondMatches(w,p,c.expected))throw Error('2회차 목표 보존 기록과 세이브 불일치');
 return c;
}
function postSecondChain(w,p,now){
 const c=secondCheckpoint(w,p);
 if(!c)return 'inactive';
 const target=secondTarget(p);
 if(!target)return 'complete';
 if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';
 const result=postBEUSecond(w,p,now,target);
 if(result==='acquired'){
   c.trend=null;
   if(!saveGrowth('post',post))throw Error('2회차 목표 진행 기록 저장 실패');
   return secondTarget(p)?'pursuing':'complete';
 }
 return result;
}
// Isolated development route. The pre-existing reset fault remains active and durable.
const EE35_LOW_REWARD='영구 성장 및 실질 CP·DP 증가 없음 · 저보상 반복 초기화 차단';
const EE35_PROTECT_STOP='AD-DEV-ee35-protected-stop-v1';
let ee35ProtectedFailure=null;
// Report only reload safety. This does not release the general-entry lock.
function ee35UpdateHoldHealthy(w,p,fault){
 const cycleNow=key(p),r=readResetJournal(),count=Number(p.endgames);
 const g=w.GameStorage;
 return fault?.cycle===cycleNow&&fault.message===EE35_LOW_REWARD&&
   w.Pelle?.isDoomed===true&&w.Autobuyer?.endgame?.isActive===false&&
   Number.isSafeInteger(count)&&count>=400&&g?.saves?.[g.currentSlot]===p&&
   r?.status==='confirmed'&&Number.isSafeInteger(r.before)&&r.before>=0&&
   r.before<count&&r.after===count&&r.cycle===resetOrigin(cycleNow)+':'+r.before;
}
function ee35ProtectedContext(w,p){
 if(integrated.paused||integrated.error!==EE35_LOW_REWARD||w.player!==p||p!==ref||key(p)!==cycle||
    !supplementalSafe(w,p)||w.Autobuyer?.endgame?.isActive!==false||
    w.GameStorage?.saves?.[w.GameStorage.currentSlot]!==p)return null;
 const fault=localStorage.getItem('AD-Integrated-v4-fault'),reset=localStorage.getItem(RESET_JOURNAL);
 if(!fault||!reset)return null;
 const f=JSON.parse(fault),r=readResetJournal();
 if(f?.message!==EE35_LOW_REWARD||f.cycle!==cycle||r?.status!=='confirmed'||
    !Number.isSafeInteger(r.before)||r.before<0||!Number.isSafeInteger(r.after)||r.after<400||r.after<=r.before||
    String(r.after)!==String(p.endgames)||r.cycle===cycle||resetOrigin(r.cycle)!==resetOrigin(cycle)||
    r.cycle!==resetOrigin(cycle)+':'+r.before)return null;
 return {fault,reset};
}
function ee35ProtectedTick(w,p){
 integrated.resetReady=false;
 if(integrated.error!==EE35_LOW_REWARD)return;
 if(w.__AD_RECOVERY_PROTECTED_ACTIVATION_PENDING__!==undefined){
   lastGrowth='일반 진입 차단 유지 · 신규 버전 등록 확인 대기';
   return;
 }
 try{
   const held=localStorage.getItem(EE35_PROTECT_STOP);
   if(held){
     const h=JSON.parse(held);
     if(!h||typeof h.cycle!=='string'||typeof h.reason!=='string')throw Error('성장 중지 기록 확인 필요');
     if(h.cycle===cycle)ee35ProtectedFailure={cycle,reason:h.reason};
   }
   if(ee35ProtectedFailure?.cycle===cycle){lastGrowth='일반 진입 차단 유지 · 성장 중지: '+ee35ProtectedFailure.reason;return;}
   const initial=ee35ProtectedContext(w,p);
   if(!initial){lastGrowth='일반 진입 차단 유지 · 성장 조건 미확인';return;}
   const sameGuard=()=>{const c=ee35ProtectedContext(w,p);return !!c&&c.fault===initial.fault&&c.reset===initial.reset;};
   if(ee35Tick(w,p,Date.now(),sameGuard)!==true){lastGrowth='일반 진입 차단 유지 · 대상 세이브 아님';return;}
   lastGrowth='일반 진입 차단 유지 · '+lastGrowth.replace(/^일반 진입 차단 유지 · /,'');
 }catch(e){
   const reason=String(e?.message??e).slice(0,140);
   ee35ProtectedFailure={cycle,reason};
   try{localStorage.setItem(EE35_PROTECT_STOP,JSON.stringify(ee35ProtectedFailure));}catch(_){/* retain original reset fault regardless */}
   lastGrowth='일반 진입 차단 유지 · 성장 중지: '+reason;
 }
}

// Separate pre-purchase intent. Never use this as proof that a purchase completed.
let ee35FenceDB=null;
let ee35FenceState=null;
function ee35Fence(w,p,target){
 const slot=w.GameStorage.currentSlot;
 if(!Number.isSafeInteger(slot)||slot<0||slot>2||w.GameStorage.saves?.[slot]!==p)throw Error('ee35 구매 의도 슬롯 확인 실패');
 if(!target||typeof target.key!=='string'||!Number.isSafeInteger(target.level))throw Error('구매 의도 목표 확인 실패');
 const tag=target.key+':'+target.level,id=JSON.stringify([cycle,slot,tag]);
 if(ee35FenceState?.id===id)return ee35FenceState;
 const s={id,tag,phase:'read',fresh:false};ee35FenceState=s;
 try{
  if(!ee35FenceDB)ee35FenceDB=new Promise((resolve,reject)=>{
   const q=w.indexedDB.open('AD-safe-growth-intent-v2',1);
   q.onupgradeneeded=()=>q.result.createObjectStore('purchases');
   q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();resolve(q.result);};
   q.onerror=q.onblocked=()=>reject(Error('ee35 구매 의도 저장소 접근 실패'));
  });
  ee35FenceDB.then(db=>{
   s.db=db;
   const tx=db.transaction('purchases','readonly'),q=tx.objectStore('purchases').get(id);
   tx.oncomplete=()=>{s.phase=q.result===undefined?'clear':q.result?.id===id&&q.result?.target===tag?'armed':'error';};
   tx.onabort=tx.onerror=()=>{s.phase='error';};
  }).catch(()=>{s.phase='error';});
 }catch(e){s.phase='error';}
 return s;
}
function ee35AuthorizeOnce(s){
 if(s.phase==='clear'){
   s.phase='writing';
   try{
    const tx=s.db.transaction('purchases','readwrite',{durability:'strict'});
    if(tx.durability!=='strict'){tx.abort();throw Error('ee35 구매 의도의 엄격 저장 미지원');}
    tx.oncomplete=()=>{s.phase='armed';s.fresh=true;};
    tx.onabort=tx.onerror=()=>{s.phase='error';s.fresh=false;};
    tx.objectStore('purchases').add({id:s.id,target:s.tag},s.id);
   }catch(e){s.phase='error';throw e;}
   return false;
 }
 if(s.phase==='error')throw Error('ee35 구매 의도 저장 확인 실패');
 if(s.phase!=='armed'||!s.fresh)return false;
 s.fresh=false;
 return true;
}

// Persistent growth and confirmed milestone purchases are separate.
// Neither lane can invoke Endgame entry, Armageddon or a Reality Shard purchase.
const EE35_KEY='AD-safe-growth-v2';
function growthKey(p,slot){
 return EE35_KEY+':'+JSON.stringify([key(p),slot]);
}
let ee35ReadCache=null;
function growthSavedLevels(w,p,lv,wallet,minimum=null){
 try{
   const g=w.GameStorage,serializer=w.GameSaveSerializer,slot=g.currentSlot;
   if(!Number.isSafeInteger(slot)||slot<0||slot>2||g.saves?.[slot]!==p||typeof g.localStorageKey!=='string')return false;
   const raw=localStorage.getItem(g.localStorageKey);
   if(typeof raw!=='string'||!raw)return false;
   if(ee35ReadCache?.raw!==raw||ee35ReadCache?.serializer!==serializer)
     ee35ReadCache={raw,serializer,root:serializer.deserialize(raw)};
   const root=ee35ReadCache.root,disk=root?.saves?.[slot];
   return root?.current===slot&&!!disk&&key(disk)===key(p)&&lv?.length===10&&Array.isArray(disk.breakEternityRebuyables)&&
     lv.every((v,i)=>v===disk.breakEternityRebuyables[i])&&(minimum===null||D(disk.antimatter).gte(minimum))&&
     disk.endgame?.celestialPoints!=null&&disk.endgame?.doomedParticles!=null&&String(D(disk.endgame.celestialPoints))===wallet[0]&&String(D(disk.endgame.doomedParticles))===wallet[1];
 }catch(_){return false;}
}
function growthStore(key,j){
 const raw=JSON.stringify(j);localStorage.setItem(key,raw);
 if(localStorage.getItem(key)!==raw)throw Error('성장 기록 저장 확인 실패');
}
function ee35NativeSave(w,p,now){
 const s=w.GameStorage;
 if(s.canSave()!==true)throw Error('ee35 게임 저장 불가');
 const live=p.breakEternityRebuyables.slice(0,10),slot=s.currentSlot,serializer=w.GameSaveSerializer;
 if(!Number.isInteger(slot)||slot<0||slot>2||s.saves?.[slot]!==p||typeof serializer?.serialize!=='function')throw Error('ee35 활성 게임 슬롯 불일치');
 s.save(true);
 if(s.currentSlot!==slot||s.saves?.[slot]!==p)throw Error('ee35 저장 중 슬롯 변경');
 const raw=localStorage.getItem(s.localStorageKey);
 const expected=serializer.serialize({current:slot,saves:s.saves});
 // Matching AM/BEU is insufficient: an old slot may lack the generator purchases.
 if(typeof raw!=='string'||raw!==expected)throw Error('ee35 게임 저장 확인 실패 · 전체 슬롯 불일치');
 const root=serializer.deserialize(raw),d=root?.saves?.[slot];
 if(root?.current!==slot||!d||key(d)!==cycle||!Number.isSafeInteger(d.lastUpdate)||d.lastUpdate!==p.lastUpdate||d.lastUpdate<now-5000||d.lastUpdate>Date.now()||
   !live.every((v,i)=>v===d.breakEternityRebuyables?.[i])||!D(d.antimatter).eq(am()))throw Error('ee35 게임 저장 확인 실패');
}
function growthAuthorize(intent){
 try{return ee35AuthorizeOnce(intent);}
 catch(_){intent.phase='error';return false;}
}
function ee35Tick(w,p,now,protectedGuard=null){
 const lv=secondLevels(p);
 if(!protectedGuard&&(!lv||lv.some(n=>n<2)))return null;
 if(!lv||!secondMatches(w,p,lv))throw Error('성장 레벨 검증 실패');
 const endgames=String(p.endgames),slot=w.GameStorage?.currentSlot;
 let shardMultiplier=w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount;
 const wallet=[String(w.Currency.celestialPoints.value),String(w.Currency.doomedParticles.value)];
 const guard=()=>{
   if(p!==ref||key(p)!==cycle||(protectedGuard?!protectedGuard():Boolean(integrated.error))||integrated.paused||
      !supplementalSafe(w,p)||p.break2!==true||w.Autobuyer?.endgame?.isActive!==false||
      w.GalaxyGenerator?.isCapped!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||
      !Number.isSafeInteger(shardMultiplier)||shardMultiplier<0||w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount!==shardMultiplier||readShardJournal()||
      !Number.isSafeInteger(slot)||slot<0||slot>2||w.GameStorage?.currentSlot!==slot||w.GameStorage?.saves?.[slot]!==p||
      String(p.endgames)!==endgames||String(w.Currency.celestialPoints.value)!==wallet[0]||
      String(w.Currency.doomedParticles.value)!==wallet[1]||!w.DC?.E9E15||!am().gte(w.DC.E9E15)||!D(p.antimatter).gte(w.DC.E9E15))
       throw Error('안전 성장 보호 조건 미충족');
 };
 guard();
 if(!Number.isSafeInteger(now)||now<0)throw Error('성장 시계 불일치');
 if(w.GameStorage.canSave()!==true){lastGrowth='게임 저장 가능 상태 대기';return true;}
 // Legacy trial builds were not released. A previously interrupted marker must not be ignored.
 const legacy=localStorage.getItem('AD-DEV-ee35-v1');
 if(legacy){
   const l=JSON.parse(legacy);
   if(l?.cycle===cycle&&['setup','buy'].includes(l.phase))throw Error('이전 버전 미완료 구매 상태 확인 필요');
 }
 const journalKey=growthKey(p,slot),raw=localStorage.getItem(journalKey);
 const quoteOffers=()=>{const q=armOpportunity(w,p,D);return (q?.offers??[]).map(t=>({...t,label:t.key}));};
 const pendingTarget=(levels,raw)=>{
   if(!raw||!Number.isSafeInteger(raw.id)||raw.id<0||raw.id>=10||raw.key!==ARM_NATIVE_KEYS[raw.id]||
      raw.before!==levels[raw.id]||raw.level!==raw.before+1||raw.level>10||
      typeof raw.cost!=='string'||!D(raw.cost).eq('ee'+(15+raw.id+10*raw.before)))return null;
   return raw;
 };
 const blocked=t=>Array.isArray(j?.blocked)?j.blocked.includes(t.key+':'+t.level):j?.blocked===t.key+':'+t.level;
 const block=t=>{const b=Array.isArray(j.blocked)?j.blocked:(j.blocked?[j.blocked]:[]);j.blocked=[...new Set([...b,t.key+':'+t.level])];};
 const targetFor=()=>quoteOffers().find(t=>t.affordable&&!blocked(t))??null;
 const token=t=>t.key+':'+t.level;
 const snapshotTarget=t=>({id:t.id,key:t.key,cost:t.cost,level:t.level,before:t.before});
 let j=raw===null?null:JSON.parse(raw);
 if(raw!==null&&(!j||j.v!==2||j.cycle!==cycle||j.slot!==slot||!['setup','run','buy'].includes(j.phase)||
    ![j.last,j.res,j.gg,j.save].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=now&&n<=j.last)||
    !Array.isArray(j.levels)||!secondLevels({breakEternityRebuyables:j.levels})||
    JSON.stringify(j.wallet)!==JSON.stringify(wallet)))throw Error('성장 기록 또는 세이브 불일치');
 if(j?.phase==='setup')throw Error('초기 보강 저장 미확인 · 중복 구매 차단');
 if(j?.phase==='buy'){
   const pending=pendingTarget(j.levels,j.pending);
   if(!pending||JSON.stringify(j.pending)!==JSON.stringify(snapshotTarget(pending)))throw Error('구매 기록 검증 실패');
   const after=j.levels.slice();after[pending.id]=pending.level;
   if(secondMatches(w,p,after)&&growthSavedLevels(w,p,after,wallet,w.DC.E9E15)){
     j.levels=after;j.lastBought=pending.cost;
   }else if(secondMatches(w,p,j.levels)&&growthSavedLevels(w,p,j.levels,wallet)){
     // The native save is demonstrably still at the pre-purchase level.
     // Park only that purchase, and keep growing through reversible actions.
     block(pending);
   }else{
     lastGrowth=pending.cost+' 구매 결과 미확인 · 저장 확인 대기';
     return true;
   }
   j.pending=null;j.phase='run';ee35FenceState=null;growthStore(journalKey,j);
 }
 if(j&&!secondMatches(w,p,j.levels)){
   if(j.levels.some((v,i)=>lv[i]<v)||!growthSavedLevels(w,p,lv,wallet)){
     lastGrowth='변경된 강화의 저장 확인 대기';return true;
   }
   j.levels=lv;j.blocked=null;ee35FenceState=null;growthStore(journalKey,j);
 }
 if(j&&now-j.last<1000)return true;
 const U=w.GalaxyGeneratorUpgrades,C=w.Currency;
 const buy=(k,n,currency,budget=null)=>{
   // The native purchase method is not a substitute for the UI unlock check.
   if((k==='DTMult'||k==='remnantPow')&&
      (w.EndgameMilestone?.fasterGalaxies?.isReached!==true||w.DivinityMilestone?.firstDivine?.isReached!==true||
        (k==='remnantPow'&&w.DivinityMilestone?.divineDimensions?.isReached!==true)))return D(0);
   const x=U[k];if(x?.isAvailableForPurchase===false)return D(0);
   if(x?.currency!==currency||typeof x?.purchase!=='function')throw Error('ee35 생성기 API 불일치: '+k);
   let spent=D(0);
   for(let z=0;z<n&&x.canBeBought===true;z++){
     const v=x.boughtAmount,c=D(x.cost),available=D(currency.value);
     if(!Number.isSafeInteger(v)||!c.gt(0)||!available.gte(c))throw Error('ee35 구매 전 수치 불일치: '+k);
     if(budget!==null&&spent.plus(c).gt(budget))break;
     if(k==='antimatterMult'&&!available.sub(c).gte(w.DC.E9E15))break;
     if(x.purchase(false)!==true||x.boughtAmount!==v+1)throw Error('ee35 생성기 구매 실패: '+k);
     guard();spent=spent.plus(c);
   }
   return spent;
 };
 const resources=()=>{for(const [k,c] of [['EPMult','eternityPoints'],['IPMult','infinityPoints'],['antimatterMult','antimatter'],['DTMult','dilatedTime']])buy(k,12,C[c]);};
 const galaxies=(setup)=>{
   const c=C.galaxyGeneratorGalaxies,budget=D(w.GalaxyGenerator.galaxies).times(0.01),n=setup?3:12;
   const a=buy(setup?'additive':'multiplicative',n,c,budget);
   buy(setup?'multiplicative':'additive',n,c,budget.sub(a));
 };
 if(!j){
   // Do not initiate changes against a stale, missing or foreign native slot.
   if(!growthSavedLevels(w,p,lv,wallet)){lastGrowth='활성 저장 슬롯 확인 대기';return true;}
   j={v:2,cycle,slot,phase:'setup',levels:lv,wallet,last:now,res:now,gg:now,save:now,pending:null,blocked:null,lastBought:null};
   growthStore(journalKey,j);
   const t=targetFor();
   // If a milestone is already affordable, do not spend its antimatter on setup.
   if(!t||!am().gte(t.cost))resources();
   galaxies(true);buy('remnantPow',20,C.remnants,D(C.remnants.value).times(0.01));
   guard();ee35NativeSave(w,p,now);j.phase='run';growthStore(journalKey,j);
   lastGrowth='안전 성장 · 초기 보강 저장';return true;
 }
 const t=targetFor();
 let purchaseStatus='구매 가능 강화 자동 검토';
 if(t){
   const u=w.BreakEternityUpgrade?.[t.key];
   const native=u?.isRebuyable===true&&u.isAvailableForPurchase!==false&&typeof u?.purchase==='function'&&u.boughtAmount===t.before&&D(u.cost).eq(t.cost);
   if(!native)purchaseStatus=t.cost+' 구매 조건 미확인';
   else if(blocked(t))purchaseStatus=t.cost+' 자동 재구매 보류';
   else if(u.canBeBought===true&&am().minus(t.cost).gte(w.DC.E9E15)){
     const f=ee35Fence(w,p,t);
     if(f.phase==='armed'&&!f.fresh){
       block(t);ee35FenceState=null;growthStore(journalKey,j);
       purchaseStatus=t.cost+' 자동 재구매 보류';
     }else if(f.phase==='error'){
       purchaseStatus=t.cost+' 구매 의도 저장 실패 · 구매만 보류';
     }else if(growthAuthorize(f)){
       guard();
       const before=am(),after=lv.slice();after[t.id]=t.level;
       j.phase='buy';j.pending=snapshotTarget(t);j.last=now;growthStore(journalKey,j);
       try{
         if(u.purchase()!==true||!am().eq(before.minus(t.cost))||!secondMatches(w,p,after))throw Error('강화 구매 검증 실패');
         guard();ee35NativeSave(w,p,now);
         if(!growthSavedLevels(w,p,after,wallet,w.DC.E9E15))throw Error('강화 저장 검증 실패');
       }catch(_){
         lastGrowth=t.cost+' 구매·저장 결과 미확인 · 재구매 차단';return true;
       }
       j.levels=after;j.phase='run';j.pending=null;j.lastBought=t.cost;j.save=now;
       growthStore(journalKey,j);ee35FenceState=null;
       // End this transaction only; the next tick selects a new verified goal.
       const next=armOpportunity(w,p,D)?.target;
       lastGrowth=t.cost+' 구매·저장 완료 · 안전 성장 계속'+(next?' · 다음 '+next.cost:'');return true;
     }else purchaseStatus=t.cost+(f.phase==='error'?' 구매 의도 저장 실패 · 구매만 보류':' 구매 의도 저장 대기');
   }else purchaseStatus='다음 목표 '+t.cost+' '+t.label;
 }
 const resDue=now-j.res>=5000,ggDue=now-j.gg>=30000,saveDue=now-j.save>=30000;
 j.last=now;if(resDue)j.res=now;if(ggDue)j.gg=now;if(saveDue)j.save=now;
 growthStore(journalKey,j);
 if(resDue){
   if(t&&am().gte(t.cost)&&!blocked(t)) for(const [k,c] of [['EPMult','eternityPoints'],['IPMult','infinityPoints'],['DTMult','dilatedTime']])buy(k,12,C[c]);
   else resources();
 }
 if(ggDue){
   galaxies(false);
   // The generator can unlock another entry without an Endgame transition.
   buy('remnantPow',20,C.remnants,D(C.remnants.value).times(0.01));
   const rs=C.realityShards,u=U.RSMult;
   if(w.EndgameMilestone?.fasterGalaxies?.isReached===true&&u?.currency===rs&&
      u?.isAvailableForPurchase!==false&&typeof u?.config?.effect==='function'&&supplementalRSAllowed(w,p)){
     const initial=D(rs.value),budget=initial.times(0.01),floor=initial.times(0.99);
     let spent=D(0);
     for(let i=0;i<8&&u.canBeBought===true&&supplementalRSAllowed(w,p);i++){
       const cost=D(u.cost),effect=D(u.config.effect(shardMultiplier)),next=D(u.config.effect(shardMultiplier+1));
       if(!cost.gt(0)||!effect.gt(0)||!next.gte(effect.times(1.5))||
          spent.plus(cost).gt(budget)||!D(rs.value).sub(cost).gte(floor))break;
       const rate=D(w.GalaxyGenerator.gainPerSecond);
       if(!rate.gt(0))break;
       if(u.purchase(false)!==true||u.boughtAmount!==shardMultiplier+1||!D(rs.value).gte(floor)||
          !D(w.GalaxyGenerator.gainPerSecond).gt(rate))throw Error('현실 파편 강화 결과 검증 실패');
       shardMultiplier++;
       spent=spent.plus(cost);guard();
     }
   }
 }
 supplementalPostGrowth(w,p,false);guard();
 if(!secondMatches(w,p,lv))throw Error('성장 중 강화 레벨 변동');
 if(saveDue)ee35NativeSave(w,p,now);
 lastGrowth='안전 성장 계속 · '+(purchaseStatus||'다음 자동 구매 목표 검증 전');
 return true;
}

function postGrowth(w,log){const p=w.player;const route=ee35Tick(w,p,Date.now());if(route!==null)return route;if(!safeNormal(p)||!w.Pelle?.isDoomed)return false;if(!post){const saved=loadGrowth('post');post={at:saved?.at??Date.now(),last:0,done:saved?.done===true,beu16DecisionVersion:1,beuPowerDecisionVersion:1,beuEPDecisionVersion:1,beuRGDecisionVersion:1,chainDecisionVersion:1,chain:saved?.chain??null,secondDecisionVersion:1,secondChain:saved?.secondChain??null,beuRG:saved?.beuRG&&Number.isFinite(saved.beuRG.at)&&Number.isFinite(saved.beuRG.base)&&Number.isFinite(saved.beuRG.last)&&Number.isSafeInteger(saved.beuRG.flat)&&saved.beuRG.flat>=0?saved.beuRG:null,beuEP:saved?.beuEP&&Number.isFinite(saved.beuEP.at)&&Number.isFinite(saved.beuEP.base)&&Number.isFinite(saved.beuEP.last)&&Number.isSafeInteger(saved.beuEP.flat)&&saved.beuEP.flat>=0?saved.beuEP:null,beuPower:saved?.beuPower&&Number.isFinite(saved.beuPower.at)&&Number.isFinite(saved.beuPower.base)&&Number.isFinite(saved.beuPower.last)&&Number.isSafeInteger(saved.beuPower.flat)&&saved.beuPower.flat>=0?saved.beuPower:null,reason:saved?.reason??null,baseAt:Date.now(),base:logAM(am()),beu16:saved?.beu16&&Number.isFinite(saved.beu16.at)&&Number.isFinite(saved.beu16.base)&&Number.isFinite(saved.beu16.last)&&Number.isSafeInteger(saved.beu16.flat)&&saved.beu16.flat>=0?saved.beu16:null};if(post.done&&saved?.beu16DecisionVersion!==1&&saved?.beu16==null&&['rate_not_improving','time_limit','beu15_acquired_400_priority'].includes(saved?.reason)&&p.breakEternityRebuyables?.[4]===1&&p.breakEternityRebuyables?.[5]===0&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.beuPowerDecisionVersion!==1&&saved?.beuPower==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&Number.isSafeInteger(p.breakEternityRebuyables?.[5])&&p.breakEternityRebuyables[5]>=1&&p.breakEternityRebuyables?.[6]===0&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.beuEPDecisionVersion!==1&&saved?.beuEP==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&[5,6].every(i=>Number.isSafeInteger(p.breakEternityRebuyables?.[i])&&p.breakEternityRebuyables[i]>=1)&&p.breakEternityRebuyables?.[7]===0&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.beuRGDecisionVersion!==1&&saved?.beuRG==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&[5,6,7].every(i=>Number.isSafeInteger(p.breakEternityRebuyables?.[i])&&p.breakEternityRebuyables[i]>=1)&&p.breakEternityRebuyables?.[8]===0&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.chainDecisionVersion!==1&&saved?.chain==null&&['rate_not_improving','time_limit','beu_rg_acquired'].includes(saved?.reason)&&chainLevels(p)&&chainTarget(p)&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.secondDecisionVersion!==1&&saved?.secondChain==null&&saved?.chain==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&secondTarget(p)&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.secondDecisionVersion!==2&&saved?.secondChain==null&&saved?.chain==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&secondTarget(p)?.id>=5&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}// A v4.3.19 passive stop with all ten level-2 upgrades had no reachable route.
 // One new bounded window on migration only, after normal reset-journal verification and explicit retry if faulted.
 if(post.done&&saved?.secondDecisionVersion===2&&saved?.secondChain==null&&saved?.chain==null&&['rate_not_improving','time_limit'].includes(saved.reason)&&secondTarget(p)?.series===3&&Date.now()>=post.at){
   post.at=Date.now();post.done=false;post.reason=null;record('post_beu_third_migration',{oldAt:saved.at,newAt:post.at});
 }
 post.secondDecisionVersion=3;if(!saveGrowth('post',post))throw Error('파밍 상태 저장 실패');}if(post.done)return false;const now=Date.now();
 if(!post.chain&&(post.secondChain||secondTarget(p))){
   if(now-post.last<CFG.checkMs&&now>=post.at&&now-post.at<1800000)return true;
   post.last=now;
   const result=postSecondChain(w,p,now);
   if(result==='pursuing'){post.baseRate=null;post.baseAt=now;return true;}
   if(result==='complete'||result==='fallback'){
     post.done=true;post.reason=result==='complete'?'beu_second_complete':'beu_second_deferred';
     if(!saveGrowth('post',post))throw Error('2회차 목표 종료 기록 저장 실패');
     record('post_beu_second_end',{reason:post.reason,acquired:post.secondChain?.acquired??0,expected:post.secondChain?.expected??null});
     return false;
   }
 }

 if(post.chain||chainLevels(p)&&chainTarget(p)){
   if(now-post.last<CFG.checkMs&&now>=post.at&&now-post.at<1800000)return true;
   post.last=now;
   const result=postBEUChain(w,p,now);
   if(result==='pursuing'){post.baseRate=null;post.baseAt=now;return true;}
   if(result==='complete'||result==='fallback'){
     post.done=true;post.reason=result==='complete'?'beu_chain_complete':'beu_chain_deferred';
     if(!saveGrowth('post',post))throw Error('연속 목표 종료 기록 저장 실패');
     record('post_beu_chain_end',{reason:post.reason,acquired:post.chain?.acquired??0,expected:post.chain?.expected??null});
     return false;
   }
 }
if(now-post.last>=CFG.checkMs){const power=Number.isSafeInteger(p.breakEternityRebuyables?.[5])&&p.breakEternityRebuyables[5]>=1&&p.breakEternityRebuyables?.[6]===0;const ep=[5,6].every(i=>Number.isSafeInteger(p.breakEternityRebuyables?.[i])&&p.breakEternityRebuyables[i]>=1)&&p.breakEternityRebuyables?.[7]===0;const rg=[5,6,7].every(i=>Number.isSafeInteger(p.breakEternityRebuyables?.[i])&&p.breakEternityRebuyables[i]>=1)&&p.breakEternityRebuyables?.[8]===0;const goal=rg?postBEURG(w,p,now):ep?postBEUEP(w,p,now):power?postBEUPower(w,p,now):postBEU16(w,p,now);if(goal==='pursuing'||goal==='acquired'){post.last=now;post.baseRate=null;post.baseAt=now;if(goal==='acquired'){if(rg){post.beuRG=null;post.reason='beu_rg_acquired';}else if(ep){post.beuEP=null;post.reason='beu_ep_acquired';}else if(power){post.beuPower=null;post.reason='beu_power_acquired';}else{post.beu16=null;post.reason='beu16_acquired';}post.done=true;if(!saveGrowth('post',post))throw Error('BEU16 완료 기록 저장 실패');return false;}return true;}if(post.beuRG){post.beuRG.stopped=true;if(!saveGrowth('post',post))throw Error('스케일링 유예 중단 기록 저장 실패');}if(post.beuEP){post.beuEP.stopped=true;if(!saveGrowth('post',post))throw Error('소프트캡 방해 중단 기록 저장 실패');}if(post.beuPower){post.beuPower.stopped=true;if(!saveGrowth('post',post))throw Error('힘의 축적 중단 기록 저장 실패');}if(post.beu16){post.beu16.stopped=true;if(!saveGrowth('post',post))throw Error('BEU16 중단 기록 저장 실패');}}else if((post.beuRG&&!post.beuRG.stopped||post.beuEP&&!post.beuEP.stopped||post.beuPower&&!post.beuPower.stopped||post.beu16&&!post.beu16.stopped)&&now-post.at<1800000)return true;if(now-post.at>=CFG.maxPostMs){post.done=true;post.reason='time_limit';if(!saveGrowth('post',post))throw Error('파밍 종료 기록 저장 실패');record('post_growth_end',{reason:'time_limit'});return false;}if(now-post.last<CFG.checkMs)return true;post.last=now;
 const beu15=postBEU15(w,p,now);
 if(beu15==='pursuing')return true;
 if(beu15==='finish'){
   post.done=true;post.reason='beu15_acquired_400_priority';
   if(!saveGrowth('post',post))throw Error('BEU15 구매 후 파밍 기록 저장 실패');
   record('post_growth_end',{reason:post.reason});return false;
 }
 if(beu15==='acquired'){post.baseRate=null;post.baseAt=now;return true;}
 if(packBuy(true)){post.baseAt=now;post.base=logAM(am());return true;}if(Number(String(p.endgames))<CFG.firstMilestone){post.done=true;saveGrowth('post',post);record('post_growth_end',{reason:'milestone_50_priority'});return false;}
 // Only passive bonus test. Stop if no material improvement vs total cycle time; no extra reset.
 const cp=typeof w.gainedCelestialPoints==='function'?D(w.gainedCelestialPoints()):null,dp=typeof w.gainedDoomedParticles==='function'?D(w.gainedDoomedParticles()):null;
 if(!cp||!dp){post.done=true;saveGrowth('post',post);return false;}const real=Number(p.records?.thisEndgame?.realTime);if(!Number.isFinite(real)||real<=0){post.done=true;saveGrowth('post',post);return false;}
 const current=cp.plus(dp).div(real);if(!post.baseRate){post.baseRate=current;post.baseAt=now;return true;}if(now-post.baseAt>=CFG.postProbeMs){log.diagnostic('post_reward_growth',{CP:String(cp),DP:String(dp),realMs:real,rate:String(current)});if(!current.gt(post.baseRate.times(1.02))){post.done=true;post.reason='rate_not_improving';if(!saveGrowth('post',post))throw Error('파밍 종료 기록 저장 실패');record('post_growth_end',{reason:'rate_not_improving'});return false;}post.baseRate=current;post.baseAt=now;}return true;
}
integrated.postGrowth=postGrowth;
// The normal reward-bearing API is synchronous. A durable intent prevents repeating an
// uncertain reset, including reloads before the game's delayed native save.
const RESET_JOURNAL='AD-Integrated-v42-reset-journal';
let resetJournal=null,resetCheckedCycle=null;
function readResetJournal(){const raw=localStorage.getItem(RESET_JOURNAL);if(!raw)return null;const j=JSON.parse(raw);if(!j||typeof j.cycle!=='string'||!['pending','confirmed'].includes(j.status))throw Error('엔드게임 초기화 기록 손상');return j;}
function writeResetJournal(j){localStorage.setItem(RESET_JOURNAL,JSON.stringify(j));resetJournal=j;}
function resetOrigin(k){return k.split(':').slice(0,-1).join(':');}
function verifyResetJournal(p,allowRecovery=false){const j=readResetJournal();resetJournal=j;if(!j||resetOrigin(j.cycle)!==resetOrigin(key(p)))return;
 if(allowRecovery&&j.status==='pending'&&game.Pelle?.isDoomed===false&&validResetResult(j,p)){writeResetJournal({...j,status:'confirmed',after:Number(p.endgames),history:resetRewardHistory(p),confirmedAt:new Date().toISOString(),recovered:true,rewardAccounting:resetRewardAccounting(j,p)});record('auto_endgame_recovered',{previousCycle:j.cycle,after:Number(p.endgames)});return;}
 if(j.status==='pending'||j.cycle===key(p)||Number(p.endgames)<Number(j.after??j.before))throw Error('이전 자동 엔드게임 결과 확인 필요 · 보상 이력과 세이브 확인 후 수동 복구 (자동 재호출 차단)');
}
function resetRewardHistory(p){const h=p.records?.recentEndgames?.[0];return Array.isArray(h)?h.map(String):null;}
function validResetResult(j,p){const after=Number(p?.endgames),history=resetRewardHistory(p);if(!Number.isFinite(after)||!(after>j.before)||!history||history.length<5||JSON.stringify(history)===JSON.stringify(j.previous)||!D(history[2]).gte(0)||!D(history[3]).gte(0)||!D(history[4]).gt(0)||Math.abs((after-j.before)-Number(history[4]))>Math.max(1e-9,Math.abs(after)*Number.EPSILON*4))return false;
 // Native history recalculates gains AFTER currency is added, so at the cap the recorded reward can be smaller than the preview.
 const cp=p.endgame?.celestialPoints,dp=p.endgame?.doomedParticles;
 if(j.expectedBEU16!=null&&(!Number.isSafeInteger(j.expectedBEU16)||j.expectedBEU16<1||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<j.expectedBEU16))return false;
 if(j.expectedBEUPower!=null&&(!Number.isSafeInteger(j.expectedBEUPower)||j.expectedBEUPower<1||!Number.isSafeInteger(p.breakEternityRebuyables?.[6])||p.breakEternityRebuyables[6]<j.expectedBEUPower))return false;
 if(j.expectedBEUEP!=null&&(!Number.isSafeInteger(j.expectedBEUEP)||j.expectedBEUEP<1||!Number.isSafeInteger(p.breakEternityRebuyables?.[7])||p.breakEternityRebuyables[7]<j.expectedBEUEP))return false;
 if(j.expectedBEURG!=null&&(!Number.isSafeInteger(j.expectedBEURG)||j.expectedBEURG<1||!Number.isSafeInteger(p.breakEternityRebuyables?.[8])||p.breakEternityRebuyables[8]<j.expectedBEURG))return false;
 if(j.expectedBEUChain!=null){const v=chainLevels(p);if(!v||!Array.isArray(j.expectedBEUChain)||j.expectedBEUChain.length!==6||j.expectedBEUChain.some((x,i)=>!Number.isSafeInteger(x)||x<0||x>10||v[i]<x))return false;}
 if(j.expectedBEUSecond!=null){const v=secondLevels(p),e=j.expectedBEUSecond;if(!v||!Array.isArray(e)||e.length!==10||!secondLevels({breakEternityRebuyables:e})||Array.from({length:10},(_,i)=>i).some(i=>v[i]<e[i]))return false;}
 if(j.expectedIPUncap===true&&p.breakEternityUpgrades?.has?.('doubleIPUncap')!==true)return false;
 return cp!=null&&dp!=null&&D(cp).gte(D(j.balanceCP).plus(j.expectedCP))&&D(dp).gte(D(j.balanceDP).plus(j.expectedDP));
}
function resetRewardAccounting(j,p){
 const out={};for(const [k,balance,expected] of [['CP','celestialPoints','expectedCP'],['DP','doomedParticles','expectedDP']]){
   const prior=D(j['balance'+k]),after=D(p.endgame[balance]),gain=D(j[expected]),delta=after.sub(prior);
   const visible=after.gt(prior),representable=prior.plus(gain).gt(prior);
   out[k]={expected:String(gain),delta:String(delta),visible,classification:gain.eq(0)?'zero_expected':visible?'visible':representable?'unexpected_missing':'not_representable'};
 }
 return out;
}
function autoEndgame(){const p=game.player;if(!integrated.resetReady||integrated.error||integrated.paused)return false;
 if(!p||key(p)!==cycle||p!==ref||!safeNormal(p)||game.Pelle?.isDoomed!==true||game.isEndgameAvailable?.()!==true)return false;
 if(!post?.done)return false;
 const expectedBEUSecond=post.secondChain?secondCheckpoint(game,p).expected:(!post.chain?secondLevels(p):null);
 if(expectedBEUSecond&&!secondMatches(game,p,expectedBEUSecond))throw Error('2회차 목표 초기화 전 업그레이드 보존 확인 실패');
 const expectedBEUChain=post.chain?chainCheckpoint(game,p).expected:chainLevels(p);
 if(expectedBEUChain&&!chainMatches(game,p,expectedBEUChain))throw Error('연속 목표 초기화 전 업그레이드 보존 확인 실패');
 const expectedBEU16=['beu16_acquired','beu_power_acquired','beu_ep_acquired','beu_rg_acquired'].includes(post.reason)?p.breakEternityRebuyables?.[5]:null;
 const expectedBEUPower=['beu_power_acquired','beu_ep_acquired','beu_rg_acquired'].includes(post.reason)?p.breakEternityRebuyables?.[6]:null;
 const expectedBEUEP=['beu_ep_acquired','beu_rg_acquired'].includes(post.reason)?p.breakEternityRebuyables?.[7]:null;
 const expectedBEURG=post.reason==='beu_rg_acquired'?p.breakEternityRebuyables?.[8]:null;
 if(post.reason==='beu_rg_acquired'&&(!Number.isSafeInteger(expectedBEURG)||expectedBEURG<1||game.BreakEternityUpgrade?.replicantiGalaxyPower?.boughtAmount!==expectedBEURG))throw Error('스케일링 유예 구매 완료 기록과 현재 세이브 불일치 · 자동 초기화 차단');
 if(['beu_ep_acquired','beu_rg_acquired'].includes(post.reason)&&(!Number.isSafeInteger(expectedBEUEP)||expectedBEUEP<1||game.BreakEternityUpgrade?.epMultiplierDelay?.boughtAmount!==expectedBEUEP))throw Error('소프트캡 방해 구매 완료 기록과 현재 세이브 불일치 · 자동 초기화 차단');
 if(['beu_power_acquired','beu_ep_acquired','beu_rg_acquired'].includes(post.reason)&&(!Number.isSafeInteger(expectedBEUPower)||expectedBEUPower<1||game.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==expectedBEUPower))throw Error('힘의 축적 구매 완료 기록과 현재 세이브 불일치 · 자동 초기화 차단');
 if(['beu16_acquired','beu_power_acquired','beu_ep_acquired','beu_rg_acquired'].includes(post.reason)&&(!Number.isSafeInteger(expectedBEU16)||expectedBEU16<1||game.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==expectedBEU16))throw Error('BEU16 구매 완료 기록과 현재 세이브 불일치 · 자동 초기화 차단');
 if(game.AutomatorBackend?.isOn===true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||['Teresa','Effarig','Enslaved','V','Ra','Laitela'].some(k=>game[k]?.isRunning!==false))throw Error('엔드게임 자동 초기화 전 특수 현실/도전/오토메이터 확인 필요');
 if(p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true)throw Error('예약된 마스터리/충전 해제 확인 필요 · 자동 초기화 중지');
 if(game.Autobuyer?.endgame?.isActive===true)throw Error('게임 자체 엔드게임 자동구매기 충돌');
 const threshold=game.DC?.E9E15;if(threshold==null||p.antimatter==null||!D(p.antimatter).gte(threshold)||!am().gte(threshold))return false;
 if(typeof game.Endgame?.hotkeyReset!=='function'||typeof game.gainedCelestialPoints!=='function'||typeof game.gainedDoomedParticles!=='function')throw Error('정상 엔드게임 보상 API 확인 실패');
 const before=Number(p.endgames),cp=D(game.gainedCelestialPoints()),dp=D(game.gainedDoomedParticles()),previous=resetRewardHistory(p);
 if(!Number.isFinite(before)||before<0||!cp.gte(0)||!dp.gte(0)||!previous||p.endgame?.celestialPoints==null||p.endgame?.doomedParticles==null)throw Error('엔드게임 보상 또는 완료 이력 확인 실패');
 const sj=readShardJournal();if(sj&&sj.status!=='complete')throw Error('현실 파편 복구 미완료 · 자동 엔드게임 차단');
 // No reward-visible or permanent progress after the validated late route: stop instead of cycling indefinitely.
 const lateGoal=secondTarget(p),lateRoute=lateGoal?.series===3||lateGoal?.id>=5||(!lateGoal&&secondLevels(p)?.every(n=>n>=2));
 if(before>=400&&lateRoute&&(post.secondChain?.acquired??0)===0&&post.secondChain?.onceExpected!==true&&cp.gt(0)&&dp.gt(0)&&!D(p.endgame.celestialPoints).plus(cp).gt(p.endgame.celestialPoints)&&!D(p.endgame.doomedParticles).plus(dp).gt(p.endgame.doomedParticles)){record('post_reward_precision_blocked',{CP:String(cp),DP:String(dp),target:lateGoal?.key??null,AM:String(am())});throw Error('영구 성장 및 실질 CP·DP 증가 없음 · 저보상 반복 초기화 차단');}
 verifyResetJournal(p);
 const j={cycle,status:'pending',before,at:new Date().toISOString(),AM:String(p.antimatter),expectedCP:String(cp),expectedDP:String(dp),balanceCP:String(p.endgame.celestialPoints),balanceDP:String(p.endgame.doomedParticles),previous,...(expectedBEU16!=null?{expectedBEU16}:{}),...(expectedBEUPower!=null?{expectedBEUPower}:{}),...(expectedBEUEP!=null?{expectedBEUEP}:{}),...(expectedBEURG!=null?{expectedBEURG}:{}),...(expectedBEUChain!=null?{expectedBEUChain}:{}),...(expectedBEUSecond!=null?{expectedBEUSecond}:{}),...(p.breakEternityUpgrades?.has?.('doubleIPUncap')===true?{expectedIPUncap:true}:{})};
 // Do not mutate the save if durable intent cannot be recorded.
 writeResetJournal(j);integrated.resetReady=false;lastGrowth='엔드게임 보상 획득 중';
 record('auto_endgame_requested',j);integrated.step2.log.mark('auto_endgame_requested');integrated.step2.log.exportData();integrated.step1.log.exportData();saveResearch(true);
 monitorEnqueue('before_reset');
 const result=game.Endgame.hotkeyReset();const next=game.player,after=Number(next?.endgames),history=resetRewardHistory(next);
 if(result!==true||game.Pelle?.isDoomed!==false||!validResetResult(j,next))throw Error('자동 엔드게임 보상/횟수 확인 실패 · 자동 재호출 차단');
 const confirmed={...j,status:'confirmed',after,history,confirmedAt:new Date().toISOString()};
 // Completion and representable credited balance are different at very large balances.
 if(typeof D(next.endgame.celestialPoints).sub==='function')confirmed.rewardAccounting=resetRewardAccounting(j,next);writeResetJournal(confirmed);
 research.aggregate.auto_endgame_confirmed=(research.aggregate.auto_endgame_confirmed||0)+1;researchCycle().autoEndgame=confirmed;
 // Associate reset outcome with the old cycle in integrated diagnostics and the new cycle in native history.
 bounded(diagnostic,{at:confirmed.confirmedAt,cycle,type:'auto_endgame_confirmed',before,after,history},300);try{localStorage.setItem('AD-Integrated-v4-diagnostics',JSON.stringify(diagnostic));}catch(e){}saveResearch(true);
 lastGrowth='엔드게임 완료 · 다음 회차 준비';monitorEnqueue('after_reset');return true;
}
function fail(msg){if(integrated.error)return;integrated.error=String(msg);try{localStorage.setItem('AD-Integrated-v4-fault',JSON.stringify({cycle,message:integrated.error}));}catch(e){}try{releasePre();}catch(e){console.warn(e);}const detail={message:integrated.error,step:game.Pelle?.isDoomed?2:1,stage:game.Pelle?.isDoomed?integrated.step2?.detail():integrated.step1?.detail()};record('integrated_fault',detail);bounded(research.faults,{cycle,at:new Date().toISOString(),...detail},80);saveResearch(true);monitorEnqueue('fault');}
function cleanup(){releasePre();if(game.Pelle?.isDoomed)integrated.step2?.pause();else integrated.step1?.pause();}
function retry(){if(offlineRecoveryWait()||integrated.error===EE35_LOW_REWARD||window.__AD_EE35_TAB_GATE__!=='owner')return;try{resetCheckedCycle=null;verifyResetJournal(game.player,true);cleanup();integrated.step1?.retry();integrated.step2?.retry();if(pre&&!pre.done){const now=Date.now();pre.base=pre.lastObserved=logLinear(am());pre.baseAt=pre.evalAt=now;pre.flat=0;pre.eta=null;}integrated.error=null;integrated.paused=false;try{localStorage.removeItem('AD-Integrated-v4-fault');}catch(e){}record('manual_retry');}catch(e){integrated.error=null;fail(e?.message||e);}}
function exportAll(){try{const payload=performancePayload();const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='AD_Performance_Integrated_'+new Date().toISOString().replace(/[:.]/g,'-')+'.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);}catch(e){console.error('[AD v4] export',e);lastGrowth='TXT 내보내기 실패: '+String(e?.message||e);}}
// Extension-managed read-only telemetry bridge. The extension worker owns the loopback token.
let monitorState='확장 관리자 확인 중',monitorQueue=[],monitorBusy=false,monitorLast=-Infinity,monitorFull=-Infinity,monitorRetryAt=0,monitorDropped=0,monitorEnabled=false,monitorLastSaveAck=null,monitorLastNativeAck=null;
const monitorPending=new Map();
function monitorSave(){try{const S=game.GameSaveSerializer;if(typeof S?.serialize!=='function')throw Error('게임 세이브 직렬화 API 없음');const s=S.serialize(game.player);if(typeof s!=='string'||!s.startsWith('AntimatterDimensionsEndgameSavefileFormatAAB')||!s.endsWith('EndOfSavefile'))throw Error('세이브 형식 불일치');return {save:s,saveError:null};}catch(e){return {save:null,saveError:String(e?.message||e).slice(0,180)};}}
function performancePayload(){return {format:'AD integrated performance v4',version:AD_RECOVERY_SCRIPT_VERSION,source:SOURCE_VERSION,resetJournal,research:{...research,storageError:researchError,lastCollectionMs:researchCostMs},exportedAt:new Date().toISOString(),diagnostics:diagnostic,step1:integrated.step1?.log.exportData(),step2:integrated.step2?.log.exportData()};}
function monitorNativeSave(){try{const S=game.GameStorage;if(typeof S?.canSave!=='function'||typeof S?.save!=='function')throw Error('게임 기본 저장 API 없음');if(!S.canSave())throw Error('게임이 현재 저장을 허용하지 않음');S.save(true);const raw=localStorage.getItem(S.localStorageKey);if(typeof raw!=='string'||!raw.startsWith('AntimatterDimensionsEndgameSavefileFormat')||!raw.endsWith('EndOfSavefile'))throw Error('기본 저장 데이터 확인 실패');const serializer=game.GameSaveSerializer;const root=serializer.deserialize(raw);const savedPlayer=root?.saves?root.saves[root.current]:root;if(!savedPlayer||String(savedPlayer.endgames)!==String(game.player.endgames)||serializer.serialize(savedPlayer)!==serializer.serialize(game.player))throw Error('기본 저장 데이터 전체 무결성 불일치');return {nativeSaveWritten:true,nativeSaveError:null};}catch(e){return {nativeSaveWritten:false,nativeSaveError:String(e?.message||e).slice(0,180)};}}
function monitorBuild(event,full,nativeSave=null){const p=game.player;if(!p||!integrated.step1||!integrated.step2)return null;const doom=game.Pelle?.isDoomed===true,step=doom?integrated.step2:integrated.step1,raw=String(step?.detail()||'상태 확인');const status={at:new Date().toISOString(),endgames:String(p.endgames),cycle:key(p),doom,stage:lastGrowth||raw,paused:integrated.paused,error:integrated.error,eta:step?.log?.etaText?.(raw)||null,preRemainingMs:!doom&&pre&&!pre.done?Math.max(0,CFG.maxPreMs-preElapsed()):null,beuTarget:pre?.target??null,beuEtaMs:pre?.eta??null,resetStatus:resetJournal?.status??null,state:researchSnapshot(false),droppedEvents:monitorDropped};if(nativeSave){status.nativeSaveWritten=nativeSave.nativeSaveWritten;status.nativeSaveError=nativeSave.nativeSaveError;}const out={schema:1,version:'4.3',event,status};if(full){const s=monitorSave();out.save=s.save;status.saveError=s.saveError;try{out.performance=performancePayload();}catch(e){status.performanceError=String(e?.message||e).slice(0,180);}}return JSON.stringify(out);}
function monitorEnqueue(event,full=true){if(window.__AD_EE35_TAB_GATE__!=='owner'||!monitorEnabled||offlineRecoveryWait())return;try{const nativeSave=(event==='manual_backup'||event==='after_reset'||(event==='heartbeat'&&full))?monitorNativeSave():null;const body=monitorBuild(event,full,nativeSave);if(!body)return;monitorQueue=monitorQueue.filter(x=>x.event!=='heartbeat');if(monitorQueue.length>=12){monitorQueue.shift();monitorDropped++;}const item={event,body,full,nativeSave};monitorQueue.push(item);return item;}catch(e){monitorState='수집 실패: '+String(e?.message||e).slice(0,100);}}
function monitorFinish(id,result){const pending=monitorPending.get(id);if(!pending)return;monitorPending.delete(id);clearTimeout(pending.timer);monitorBusy=false;try{pending.item.armReceipt?.(result);}catch(_){}if(result?.ok===true&&result?.response?.ok===true){const i=monitorQueue.indexOf(pending.item);if(i>=0)monitorQueue.splice(i,1);const r=result.response;const now=new Date().toLocaleTimeString();const item=pending.item;if(r.saveWritten===true&&!r.saveError)monitorLastSaveAck=now;if(item.nativeSave?.nativeSaveWritten===true)monitorLastNativeAck=now;const recent=monitorLastSaveAck?' · 최근 세이브 '+monitorLastSaveAck:'';if(item.full){if(r.saveWritten!==true||r.performanceWritten!==true||r.saveError){monitorState='PC 전체 백업 미완료'+recent;monitorFull=-Infinity;}else if(item.nativeSave&&item.nativeSave.nativeSaveWritten!==true){monitorState='PC 외부 저장 완료 · 기본 저장 미확인 · '+now;monitorFull=-Infinity;}else{monitorState='PC 세이브·기록 저장 완료 · '+now+(item.nativeSave?' · 기본 저장 확인':'');}}else{monitorState='PC 상태 수신 · '+now+recent;}monitorRetryAt=0;}else{monitorState='PC 연결/저장 실패'+(result?.error?' · '+String(result.error).slice(0,60):'');monitorRetryAt=Date.now()+30000;}monitorSend();}
window.addEventListener('message',event=>{const d=event.data;if(event.source!==window||event.origin!==location.origin||d?.source!=='AD_RECOVERY_MANAGER')return;if(d.type==='CONFIG_STATUS'){monitorEnabled=d.connected===true;monitorState=monitorEnabled?'PC 백업 연결됨':'PC 백업 미연결';}else if(d.type==='TELEMETRY_RESULT'&&typeof d.id==='string'){monitorFinish(d.id,d.result);}else if(d.type==='MANUAL_BACKUP'){monitorEnqueue('manual_backup',true);monitorSend();}});
function monitorSend(){if(window.__AD_EE35_TAB_GATE__!=='owner'||offlineRecoveryWait()||!monitorEnabled||monitorBusy||!monitorQueue.length||Date.now()<monitorRetryAt)return;const item=monitorQueue[0],id=crypto.randomUUID();monitorBusy=true;const timer=setTimeout(()=>monitorFinish(id,{ok:false,error:'PC 응답 시간 초과'}),15000);monitorPending.set(id,{item,timer});window.postMessage({source:'AD_ENDGAME_V43',type:'TELEMETRY',id,body:item.body},location.origin);}
function monitorTick(){if(window.__AD_EE35_TAB_GATE__!=='owner'||!game.player||offlineRecoveryWait())return;const now=Date.now();if(monitorEnabled&&now-monitorLast>=30000){monitorLast=now;const full=now-monitorFull>=300000||monitorQueue.some(x=>x.event==='heartbeat'&&x.full);if(full)monitorFull=now;monitorEnqueue('heartbeat',full);}monitorSend();}
window.postMessage({source:'AD_ENDGAME_V43',type:'HELLO'},location.origin);

const PANEL_PREF='AD-Integrated-v41-panel';let panelPref={collapsed:false,detail:false,x:null,y:null};try{const q=JSON.parse(localStorage.getItem(PANEL_PREF)||'null');if(q&&typeof q==='object')panelPref={...panelPref,...q};}catch(e){}
function storePanel(){try{localStorage.setItem(PANEL_PREF,JSON.stringify(panelPref));}catch(e){}}
function fmtSecs(ms){if(!Number.isFinite(ms))return '계산 중';const sec=Math.max(0,Math.ceil(ms/1000));return Math.floor(sec/60)+'분 '+sec%60+'초';}
function ui(){let el=document.getElementById('ad-integrated-control');if(!el){el=document.createElement('div');el.id='ad-integrated-control';el.style.cssText='position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#202630;color:#e6edf3;padding:10px;border:1px solid #58a6ff;border-radius:8px;font:600 12px/1.5 sans-serif;width:310px;max-width:90vw;box-sizing:border-box;overflow-wrap:anywhere;';
 const head=document.createElement('div');head.id='ad41-head';head.style.cssText='display:flex;justify-content:space-between;cursor:move;touch-action:none;user-select:none;';const title=document.createElement('span');title.textContent='AD Endgame v4.3.34';title.setAttribute('title','자동 성장 · 이득 기반 아마겟돈');head.appendChild(title);const collapse=document.createElement('button');collapse.id='ad41-collapse';collapse.type='button';collapse.addEventListener('click',()=>{panelPref.collapsed=!panelPref.collapsed;storePanel();ui();});head.appendChild(collapse);el.appendChild(head);
 const txt=document.createElement('div');txt.id='ad-integrated-status';txt.style.whiteSpace='pre-line';el.appendChild(txt);
 const body=document.createElement('div');body.id='ad41-body';el.appendChild(body);const more=document.createElement('button');more.id='ad41-more';more.type='button';more.addEventListener('click',()=>{panelPref.detail=!panelPref.detail;storePanel();ui();});body.appendChild(more);const detail=document.createElement('div');detail.id='ad41-detail';detail.style.cssText='white-space:pre-wrap;font-weight:400;max-height:210px;overflow:auto;margin:4px 0;';body.appendChild(detail);
 const controls=document.createElement('div');controls.style.cssText='display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;';body.appendChild(controls);
 const arm=document.createElement('button');arm.id='ad43-arm-once';arm.type='button';arm.textContent='아마겟돈 이득 검토';arm.addEventListener('click',armAskOnce);controls.appendChild(arm);
 const armText=document.createElement('div');armText.id='ad43-arm-state';body.appendChild(armText);
 const shadow=document.createElement('div');shadow.id='ad43-arm-shadow';shadow.style.whiteSpace='pre-line';body.appendChild(shadow);
 for(const [id,label,fn] of [['ad41-pause','일시정지',()=>{if(offlineRecoveryWait()||integrated.error)return;if(integrated.paused)retry();else{integrated.paused=true;try{cleanup();record('manual_pause');}catch(e){fail(e?.message||e);}}ui();}],['ad41-export','성능 기록 TXT',exportAll],['ad41-retry','오류 재시도',()=>{retry();ui();}]]){const b=document.createElement('button');b.id=id;b.type='button';b.textContent=label;b.addEventListener('click',fn);controls.appendChild(b);}
 document.body.appendChild(el);let drag=null;head.addEventListener('pointerdown',e=>{if(e.target===collapse||e.button!==0)return;const rect=el.getBoundingClientRect();drag={dx:e.clientX-rect.left,dy:e.clientY-rect.top};head.setPointerCapture?.(e.pointerId);});head.addEventListener('pointermove',e=>{if(!drag)return;panelPref.x=Math.max(0,Math.min(innerWidth-el.offsetWidth,e.clientX-drag.dx));panelPref.y=Math.max(0,Math.min(innerHeight-el.offsetHeight,e.clientY-drag.dy));el.style.left=panelPref.x+'px';el.style.top=panelPref.y+'px';el.style.right='auto';el.style.bottom='auto';});for(const k of ['pointerup','pointercancel'])head.addEventListener(k,()=>{if(drag){drag=null;storePanel();}});
 }
 const $=id=>document.getElementById(id);const doomed=game.Pelle?.isDoomed===true,step=doomed?integrated.step2:integrated.step1,raw=String(step?.detail()||'상태 확인');const clean=raw.replace(/(?:총 )?남은 진행률 [0-9.]+%/g,'').replace(/—%/g,'준비 중').replace(/^[ ·|]+/,'').trim();const complete=doomed&&raw.includes('엔드게임 가능');const offlineWait=offlineRecoveryWait();const status=offlineWait?'오프라인 계산/게임 준비 대기':integrated.error?(integrated.error===EE35_LOW_REWARD&&lastGrowth.startsWith('일반 진입 차단 유지 · ')?lastGrowth:'검증 중지 · '+integrated.error):integrated.paused?'일시정지':lastGrowth.includes('구매·저장 완료')?lastGrowth:complete?'엔드게임 가능 · 자동 보상 확인':lastGrowth||(doomed?'': '스텝 1-A · ')+clean;
 const n=Number(String(game.player?.endgames)),milestones=[1,2,3,5,7,10,15,25,35,50,100,200,400,1000,1000000],next=milestones.find(x=>x>n);const eta=offlineWait||integrated.error||integrated.paused||complete||lastGrowth?'':step?.log?.etaText?.(raw)||'';
 const text=panelPref.collapsed&&!integrated.error?status+(eta?' | '+eta:''):'엔드게임 '+(Number.isFinite(n)?n:'—')+'회'+(next?' · 다음 '+next+'회':'')+'\n'+status+(eta?'\n'+eta:'')+(lastGrowth&&pre&&!pre.done?'\n추가 파밍 한도: '+fmtSecs(CFG.maxPreMs-preElapsed()):'')+(researchError?'\n기록 저장/수집 확인 필요':'')+'\nDrive: '+monitorState;
 $('ad-integrated-status').textContent=text;
 const mayRequestArm=doomed&&integrated.error===EE35_LOW_REWARD&&window.__AD_EE35_TAB_GATE__==='owner';
 let armOpen=false;try{armOpen=mayRequestArm&&armAllowedPlan(game.player)?.allowed;}catch(_){}
 $('ad43-arm-once').hidden=!armOpen;$('ad43-arm-once').disabled=armBusy||offlineWait;
 $('ad43-arm-shadow').textContent=mayRequestArm&&!offlineWait&&!armBusy&&!integrated.paused&&!ee35ProtectedFailure?armShadowText(game,game.player):'';
 $('ad43-arm-state').textContent=mayRequestArm?armNotice:'';$('ad41-collapse').textContent=panelPref.collapsed?'+':'−';$('ad41-body').style.display=panelPref.collapsed&&!integrated.error?'none':'';$('ad41-more').textContent=panelPref.detail?'상세 정보 ▲':'상세 정보 ▼';$('ad41-detail').style.display=panelPref.detail?'':'none';$('ad41-pause').textContent=integrated.paused?'재개':'일시정지';$('ad41-pause').disabled=offlineWait||!!integrated.error;$('ad41-retry').disabled=offlineWait||integrated.error===EE35_LOW_REWARD;$('ad41-retry').style.display=integrated.error?'':'none';el.style.borderColor=integrated.error?'#ff7777':integrated.paused?'#e2b55c':'#58a6ff';
 if(panelPref.detail){const r=research.cycles.find(x=>x.key===cycle);const x=r?.last?.state;$('ad41-detail').textContent=['AM: '+(x?.AM??'계산 중'),'글리프: '+(x?.glyphs?.map(g=>g.type+' '+g.level).join(', ')||'—'),'슬롯: '+(x?.slots??'—'),'다음 BEU: '+(pre?.target??'—'),'비용: '+(pre?.goal??'—'),'예상 구매: '+fmtSecs(pre?.eta),'최근 판단: '+(pre?.reason??r?.decisions?.at(-1)?.reason??'—'),'기록 처리: '+researchCostMs.toFixed(1)+'ms'].join('\n');}
 if(Number.isFinite(panelPref.x)&&Number.isFinite(panelPref.y)&&typeof innerWidth==='number'){el.style.left=Math.max(0,Math.min(innerWidth-el.offsetWidth,panelPref.x))+'px';el.style.top=Math.max(0,Math.min(innerHeight-el.offsetHeight,panelPref.y))+'px';el.style.right='auto';el.style.bottom='auto';}
}

// Read-only live comparison. These are shard-budget projections, not AM completion evidence.
const ARM_SHADOW_WINDOWS=Object.freeze([0,5,30,60,120]);
let armShadow=null;
function armShadowQuote(w,p,goal){
 const S=w.GameStorage,P=w.Pelle,G=w.GalaxyGenerator,U=w.GalaxyGeneratorUpgrades?.RSMult;
 const C=w.Currency?.realityShards,n=U?.boughtAmount,phase=p.celestials?.pelle?.galaxyGenerator?.phase;
 if(p!==w.player||S?.saves?.[S.currentSlot]!==p||S.canSave()!==true||!goal||
   p.disablePostReality!==false||w.DivinityMilestone?.firstDivine?.isReached!==false||
   w.DivinityMilestone?.divineDimensions?.isReached!==false||
   !w.DC?.E9E15||!D(w.Currency.antimatter.value).gte(w.DC.E9E15)||!D(p.antimatter).gte(w.DC.E9E15)||
   !supplementalSafe(w,p)||!supplementalRSAllowed(w,p)||phase!==5||G?.isCapped!==false||
   G.sacrificeActive!==false||P?.isDoomed!==true||P.hasGalaxyGenerator!==true||
   w.Autobuyer?.endgame?.isActive!==false||w.Autobuyer?.armageddon?.isActive===true||
   !['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'].every(k=>w.PelleUpgrade?.[k]?.canBeApplied===true)||
   !U||!C||U.currency!==C||U.isAvailableForPurchase===false||U.isCapped===true||!Number.isSafeInteger(n)||n<0||
   typeof U.config?.effect!=='function')return null;
 const target=w.BreakEternityUpgrade?.[goal.key];
 if(!target||!D(target.cost).eq(goal.cost)||target.canBeBought!==false||D(w.Currency.antimatter.value).gte(goal.cost))return null;
 const pool=D(C.value),stay=D(P.realityShardGainPerSecond),after=D(P.nextRealityShardGain);
 if(![pool,stay,after].every(x=>x.isFinite())||pool.lt(0)||!stay.gt(0)||after.lt(stay))return null;
 const costs=[];
 // Runtime cost getter ignores a supplied level. Use the pinned Korean fork formula,
 // and refuse the quote if its current native cost differs.
 for(let i=0;i<32;i++){
   const native=D('1e100').times(D('1e10').pow(n+i)),eff=D(U.config.effect(n+i)),next=D(U.config.effect(n+i+1));
   if(!native.isFinite()||!native.gt(0)||!eff.isFinite()||!eff.gt(0)||!next.isFinite()||
     !next.gte(eff.times(1.5))||(i===0&&!native.eq(U.cost))||(i>0&&!native.gt(costs.at(-1))))return null;
   costs.push(native);
 }
 const quote=balance=>{
   const budget=balance.times(0.01),floor=balance.times(0.99);
   let spent=D(0),left=balance,count=0;
   for(const c of costs){
    const rest=left.sub(c);
    if(spent.plus(c).gt(budget)||rest.lt(floor))break;
    spent=spent.plus(c);left=rest;count++;
   }
   return count;
 };
 const canReset=P.canArmageddon===true&&D(P.remnantsGain).gt(0)&&after.gt(stay);
 const rows=ARM_SHADOW_WINDOWS.map(t=>({
   t,stay:quote(pool.plus(stay.times(t))),
   now:canReset?quote(pool.plus(after.times(t))):null,
   // Ten seconds of current production first, then reset at the *same* quoted future rate.
   // This does not predict additional remnants earned while waiting, nor recovery or backup time.
   wait:canReset&&t>=10?quote(pool.plus(stay.times(10)).plus(after.times(t-10))):null
 }));
 return {target:goal.cost,n,firstCost:String(costs[0]),stayRate:String(stay),afterRate:canReset?String(after):null,rows};
}
function armShadowText(w,p){
 try{
   const slot=w.GameStorage?.currentSlot,now=Date.now(),goal=secondTarget(p),tag=goal?.cost;
   if(tag!=='ee35'){armShadow=null;return '';}
   if(document.hidden||w.GameStorage?.saves?.[slot]!==p||w.DivinityMilestone?.firstDivine?.isReached!==false||
     w.DivinityMilestone?.divineDimensions?.isReached!==false||w.Autobuyer?.armageddon?.isActive===true||
     w.Autobuyer?.endgame?.isActive!==false||!supplementalSafe(w,p)||!supplementalRSAllowed(w,p)){
     armShadow=null;return '';
   }
   if(!armShadow||armShadow.p!==p||armShadow.slot!==slot||armShadow.tag!==tag||armShadow.n!==w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount||
     armShadow.enabled!==(w.Pelle?.canArmageddon===true)||armShadow.at>now||now-armShadow.at>=5000){
     armShadow={p,slot,tag,at:now,n:w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount,enabled:w.Pelle?.canArmageddon===true,value:armShadowQuote(w,p,goal)};
   }
   if(!goal||w.BreakEternityUpgrade?.[goal.key]?.canBeBought===true||D(w.Currency.antimatter.value).gte(tag))return '';
   const q=armShadow.value;if(!q)return '';
   const line=q.rows.filter(r=>r.t===30||r.t===60).map(r=>r.t+' 생산초: '+r.stay+' / '+(r.now??'—')+' / '+(r.wait??'—')).join(' · ');
   return '파편 강화 1% 예산 예상 단계 수 (유지 / 지금 / 10초 뒤): '+line+
     '\n생산량: '+q.stayRate+' → '+(q.afterRate??'비교 불가')+'/생산초 · 한 차례 실제 구매 최대 8단계 · '+tag+' 구매 시간은 아님 · 자동 실행 안 함';
 }catch(_){armShadow=null;return '';}
}

function assessArmageddon(w, p, decimal, milestone) {
  const fail = reason => ({allowed:false,reason});
  const D = decimal;
  const ge = (a,b) => D(a).gte(b);
  const store=w.GameStorage, P=w.Pelle, G=w.GalaxyGenerator, U=w.GalaxyGeneratorUpgrades?.RSMult;
  const slot=store?.currentSlot;
  if(p!==w.player||!Number.isSafeInteger(slot)||slot<0||slot>2||store?.saves?.[slot]!==p||store?.canSave?.()!==true)return fail('활성 세이브 슬롯이 안전하지 않음');
  if(p.disablePostReality!==false||p.isGameEnd!==false||P?.isDoomed!==true||P?.hasGalaxyGenerator!==true||
     P?.canArmageddon!==true||typeof P.armageddon!=='function'||p.dilation?.active!==true||
     G?.isCapped!==false||G?.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5)return fail('펠레 후반 일반 성장 상태 아님');
  if(w.Autobuyer?.endgame?.isActive!==false||w.Autobuyer?.armageddon?.isActive===true||
     w.AutomatorBackend?.isOn!==false||w.Alpha?.isRunning!==false||
     w.LHC?.voidRunning!==false||w.LHC?.nullifiedVoidRunning!==false||
     p.endgame?.overcharge?.isRunning!==false||
     ['normal','infinity','eternity'].some(k=>p.challenge?.[k]?.current)||
     ['Teresa','Effarig','Enslaved','V','Ra','Laitela'].some(k=>w[k]?.isRunning!==false)||
     w.ui?.$viewModel?.modal?.progressBar!==undefined)return fail('도전·자동화·오프라인 시뮬레이션 경계');
  const keeps=['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'];
  if(!keeps.every(k=>w.PelleUpgrade?.[k]?.canBeApplied===true))return fail('아마겟돈 진행 보존 조건 미확인');
  const C=w.Currency;
  if(typeof milestone!=='string'||!/^ee\d+$/.test(milestone)||!w.DC?.E9E15||
     !ge(C?.antimatter?.value,w.DC.E9E15)||ge(C.antimatter.value,milestone))return fail('현재 반물질 기반 목표 미확인 또는 즉시 구매 가능');
  const remaining=D(milestone).log10().log10().sub(D(C.antimatter.value).log10().log10());
  if(!remaining.isFinite()||!remaining.gt(0))return fail('현재 구매 목표가 이미 도달됨');
  if(w.EndgameMilestone?.fasterGalaxies?.isReached!==true||!U||U.currency!==C?.realityShards||!Number.isSafeInteger(U.boughtAmount)||
     U.isAvailableForPurchase===false||typeof U.config?.effect!=='function')return fail('현실 파편 배율 구매 조건 미확인');
  if(typeof w.EndgameUpgrade!=='function'||typeof w.EndgameMastery!=='function')return fail('잠금 조건 확인 불가');
  if(!supplementalRSAllowed(w,p))return fail('영구 해금 조건 보호 중');
  const count=Number(p.endgames);
  const origin=[p.records?.gameCreatedTime,p.records?.fullGameCompletions].map(String).join(':');
  const cycle=origin+':'+String(p.endgames);
  if(!/^[0-9]+:[0-9]+:[0-9]+$/.test(cycle)||!Number.isSafeInteger(count)||count<400)return fail('세이브 회차 검증 실패');
  const price=D(U.cost),effect=D(U.config.effect(U.boughtAmount)),nextEffect=D(U.config.effect(U.boughtAmount+1));
  if(!price.isFinite()||!price.gt(0)||!effect.gt(0)||!ge(nextEffect,effect.times(1.5)))return fail('은하 생성 이득 근거 부족');
  const hold=D(C.realityShards.value), rate=D(P.realityShardGainPerSecond), future=D(P.nextRealityShardGain);
  const need=price.times(100);
  if(ge(hold,need))return fail('아마겟돈 없이 1% 안에서 파편 강화 구매 가능');
  if(!rate.isFinite()||!rate.gt(0)||!future.isFinite()||!future.gt(rate))
    return fail('파편 생산 증가 미확인');
  const remnants=D(C.remnants.value), gain=D(P.remnantsGain);
  // A positive gain need not double all prior Remnants. Other guards still require a real shard-upgrade advantage.
  if(!remnants.isFinite()||remnants.lt(0)||!gain.isFinite()||!gain.gt(0))return fail('확인된 잔재 이득 부족');
  return {allowed:true,cycle,slot,target:milestone,remnants:String(remnants),count:String(count),
    saved: {cp:String(C.celestialPoints.value),dp:String(C.doomedParticles.value),rsm:U.boughtAmount},
    price:String(price),rate:String(rate),future:String(future)};
}


// Each separately confirmed request owns a durable, non-reusable token. Only one unresolved action per slot.
let armBusy=false,armBackupWaiting=false,armBackupInvalid=false,armNotice='',armPersistent=null,armDB=null,armRecoveryLookup=null;
function armAttemptKey(scope,row) {
 return row.seq===undefined?scope:scope+':attempt:'+row.seq;
}
function armSeq(row) {
 const previous=row?.seq??0;
 return Number.isSafeInteger(previous)&&previous>=0&&previous<Number.MAX_SAFE_INTEGER?previous+1:null;
}
function armKey(p=game.player,slot=game.GameStorage?.currentSlot){
 return 'AD-Protected-Pelle-Armageddon-v1:'+JSON.stringify([key(p),slot]);
}
function readArmMarker(p=game.player){
 const raw=localStorage.getItem(armKey(p));
 if(raw===null)return null;
 const row=JSON.parse(raw);
 if(!row||row.cycle!==key(p)||row.slot!==game.GameStorage?.currentSlot||
    !['intent','recover','done'].includes(row.phase)||!Array.isArray(row.levels)||row.levels.length!==10||
    !row.levels.every(n=>Number.isSafeInteger(n)&&n>=1&&n<=10)||
    typeof row.cp!=='string'||typeof row.dp!=='string'||!Number.isSafeInteger(row.rsm)||
    typeof row.remnants!=='string'||!Number.isSafeInteger(row.at)||
    (row.seq!==undefined&&(!Number.isSafeInteger(row.seq)||row.seq<1)))throw Error('아마겟돈 저장 기록 불일치');
 return row;
}
function armWrite(p,row){
 const k=armKey(p),raw=JSON.stringify(row);
 localStorage.setItem(k,raw);
 if(localStorage.getItem(k)!==raw)throw Error('아마겟돈 기록 저장 실패');
}
function getArmDB(){
 if(!armDB)armDB=new Promise((resolve,reject)=>{
   const q=game.indexedDB.open('AD-protected-armageddon-v1',1);
   q.onupgradeneeded=()=>q.result.createObjectStore('runs');
   q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();resolve(q.result);};
   q.onerror=q.onblocked=()=>reject(Error('아마겟돈 기록 저장소 사용 불가'));
 });
 return armDB;
}
async function armSaveReceipt(id,row,newIntent=false){
 const db=await getArmDB();
 return new Promise(resolve=>{
   const tx=db.transaction('runs','readwrite',{durability:'strict'});
   if(tx.durability!=='strict'){tx.abort();resolve('storage');return;}
   const bucket=tx.objectStore('runs');
   const q=newIntent?bucket.add(row,id):bucket.put(row,id);
   tx.oncomplete=()=>resolve('written');
   tx.onabort=()=>resolve(q.error?.name==='ConstraintError'?'exists':'storage');
 });
}
function armContinuity(p,row,minimum,verifySaved=false){
 try{
  if(p!==game.player||!secondMatches(game,p,row.levels)||game.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount!==row.rsm||
     String(game.Currency.celestialPoints.value)!==row.cp||String(game.Currency.doomedParticles.value)!==row.dp||
     !D(game.Currency.remnants.value).gte(minimum))return false;
  const fault=localStorage.getItem('AD-Integrated-v4-fault'),journal=localStorage.getItem(RESET_JOURNAL);
  if(fault!==row.fault||journal!==row.journal)return false;
  if(!verifySaved)return true;
  const s=game.GameStorage,raw=localStorage.getItem(s.localStorageKey),reader=game.GameSaveSerializer;
  if(typeof raw!=='string'||!raw)return false;
  const root=reader.deserialize(raw),disk=root?.saves?.[row.slot];
  return Boolean(root?.current===row.slot&&disk&&key(disk)===row.cycle&&
    row.levels.every((v,i)=>disk.breakEternityRebuyables?.[i]===v)&&
    String(D(disk.endgame?.celestialPoints))===row.cp&&String(D(disk.endgame?.doomedParticles))===row.dp&&
    disk.celestials?.pelle?.rebuyables?.galaxyGeneratorRSMult===row.rsm&&D(disk.celestials?.pelle?.remnants).gte(minimum));
 } catch(_){return false;}
}
function armNativeSnapshot(p){
 const api=game.GameStorage,ser=game.GameSaveSerializer,slot=api?.currentSlot;
 if(!Number.isSafeInteger(slot)||api?.saves?.[slot]!==p||game.player!==p||api.canSave()!==true)return null;
 const verified=monitorNativeSave(),raw=localStorage.getItem(api.localStorageKey);
 if(verified.nativeSaveWritten!==true||typeof raw!=='string'||raw!==ser.serialize({current:slot,saves:api.saves}))return null;
 return raw;
}
function armBackupOnce(p,plan,remaining){
 return new Promise(resolve=>{
   if(!Number.isFinite(remaining)||remaining<250||!monitorEnabled||window.__AD_EE35_TAB_GATE__!=='owner'||offlineRecoveryWait()||
      game.player!==p||game.GameStorage?.currentSlot!==plan.slot){resolve(null);return;}
   const item=monitorEnqueue('manual_backup',true);
   if(armSaveBoundary&&!armSaveBoundary.sealAfterNativeSave()){resolve(null);return;}
   if(!item){resolve(null);return;}
   const withdraw=()=>{const i=monitorQueue.indexOf(item);if(i>=0)monitorQueue.splice(i,1);};
   const raw=localStorage.getItem(game.GameStorage.localStorageKey),ser=game.GameSaveSerializer;
   try{
    if(item.nativeSave?.nativeSaveWritten!==true){withdraw();resolve(null);return;}
    const body=JSON.parse(item.body);
    if(body.status?.cycle!==plan.cycle||typeof raw!=='string'||
       raw!==ser.serialize({current:plan.slot,saves:game.GameStorage.saves})||
       body.save!==ser.serialize(p)||!body.performance){withdraw();resolve(null);return;}
   }catch(_){withdraw();resolve(null);return;}
   const expires=Date.now()+remaining, expiresMono=performance.now()+remaining;
   let ended=false;
   const done=value=>{if(ended)return;ended=true;clearTimeout(timer);delete item.armReceipt;withdraw();resolve(value);};
   const timer=setTimeout(()=>done(null),remaining);
   item.armReceipt=result=>{
     const r=result?.response;
     done(Date.now()<=expires&&performance.now()<=expiresMono&&result?.ok===true&&r?.ok===true&&r.saveWritten===true&&r.performanceWritten===true&&
          !r.saveError?{raw,at:Date.now(),cycle:plan.cycle,slot:plan.slot}:null);
   };
   monitorSend();
 });
}
// Select the next native unlocked opportunity from current cost, not ee labels.
// A reachable purchase is always preferred over an Armageddon forecast.
const ARM_NATIVE_KEYS=['antimatterDimensionPow','infinityDimensionPow','timeDimensionPow','replicantiIntervalPow','tachyonParticlePow','galaxyScaleDelay','infinityPowerConversion','epMultiplierDelay','replicantiGalaxyPower','dilatedTimeMultiplier'];
function armOpportunity(w,p,D){
 try{
  if(p!==w.player||p.break2!==true||!Array.isArray(p.breakEternityRebuyables)||!w.DC?.E9E15)return null;
  const am=D(w.Currency.antimatter.value),offers=[];
  for(let id=0;id<ARM_NATIVE_KEYS.length;id++){
   const key=ARM_NATIVE_KEYS[id],u=w.BreakEternityUpgrade?.[key],n=p.breakEternityRebuyables[id];
   if(!u||!Number.isSafeInteger(n)||n<1||n>=10||u.boughtAmount!==n||u.isRebuyable!==true||u.isAvailableForPurchase!==true||u.isCapped===true||typeof u.purchase!=='function')continue;
   const cost=D(u.cost);if(!cost.isFinite()||!cost.gt(0))continue;
   offers.push({id,key,before:n,level:n+1,cost:String(cost),affordable:u.canBeBought===true&&am.minus(cost).gte(w.DC.E9E15)});
  }
  offers.sort((a,b)=>D(a.cost).cmp(b.cost)||a.id-b.id);
  if(offers.some(x=>x.affordable))return {action:'purchase',offers:offers.filter(x=>x.affordable)};
  return offers.length?{action:'forecast',target:offers[0],offers}:null;
 }catch(_){return null;}
}
function armNextSequence(marker){
 if(marker==null)return 1;
 if(marker.phase!=='done'||!Number.isSafeInteger(marker.seq)||marker.seq<1||marker.seq>=Number.MAX_SAFE_INTEGER)return null;
 return marker.seq+1;
}

function armAllowedPlan(p=game.player){
 try{
   if(!p||p!==ref||key(p)!==cycle||!ee35ProtectedContext(game,p)||
      window.__AD_EE35_TAB_GATE__!=='owner'||window.__AD_RECOVERY_PROTECTED_ACTIVATION_PENDING__!==undefined||
      offlineRecoveryWait()||sessionStorage.getItem('AD_RECOVERY_TRIAL_HOLD')==='1'||readShardJournal()||!monitorEnabled)return {allowed:false,reason:'일반 진입 차단·저장·백업 상태 미확인'};
   if(ee35ProtectedFailure?.cycle===cycle)return {allowed:false,reason:'성장 중지 기록 확인 필요'};
   const marker=readArmMarker(p);
   if((marker&&marker.phase!=='done')||armPersistent===armKey(p))return {allowed:false,reason:'아마겟돈 실행 또는 복구 기록 확인 필요'};
   if(armNextSequence(marker)===null)return {allowed:false,reason:'시도 번호 확인 불가'};
   const run=JSON.parse(localStorage.getItem(growthKey(p,game.GameStorage.currentSlot))||'null');
   if((run&&run.phase!=='run')||ee35FenceState?.phase==='writing'||ee35FenceState?.phase==='armed')
     return {allowed:false,reason:'성장 구매가 아직 저장되지 않음'};
   const lv=secondLevels(p),opportunity=armOpportunity(game,p,D),goal=opportunity?.target;
   if(!lv||!secondMatches(game,p,lv)||opportunity?.action!=='forecast'||!goal)return {allowed:false,reason:'현재 구매 가능 강화 우선 또는 확인된 목표 없음'};
   return {...assessArmageddon(game,p,D,goal.cost),seq:armNextSequence(marker),targetKey:goal.key,targetId:goal.id,targetLevel:goal.level};
 }catch(_){return {allowed:false,reason:'아마겟돈 안전 조건을 확인할 수 없음'};}
}
function armReadReceipt(id){
 return getArmDB().then(db=>new Promise((resolve,reject)=>{
   const q=db.transaction('runs','readonly').objectStore('runs').get(id);
   q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);
 }));
}
function reconcileArmIntent(p,row){
 const scope=armKey(p),id=armAttemptKey(scope,row);
 if(armRecoveryLookup===id)return;
 armRecoveryLookup=id;
 void armReadReceipt(id).then(r=>{
   const marker=readArmMarker(p);
   if(game.player!==p||window.__AD_EE35_TAB_GATE__!=='owner'||armKey(p)!==scope||
      !r||r.at!==row.at||r.cycle!==row.cycle||r.slot!==row.slot||r.seq!==row.seq||marker?.phase!=='intent'||marker.seq!==row.seq)return;
   if(r.phase==='recover'&&typeof r.result==='string'&&r.result&&
      typeof r.afterRemnants==='string'&&D(r.afterRemnants).gt(row.remnants)&&armContinuity(p,row,r.afterRemnants,true)){
      armWrite(p,{...row,phase:'recover',afterRemnants:r.afterRemnants});
   }else if(r.phase==='intent'&&typeof r.backup==='string'&&r.backup&&
      localStorage.getItem(game.GameStorage.localStorageKey)===r.backup&&armContinuity(p,row,row.remnants,true)){
      // The native disk is provably still the pre-action backup. Resume growth, never retry this intent.
      armWrite(p,{...row,phase:'done'});armPersistent=null;armNotice='이전 아마겟돈 미확정 · 재실행 없이 성장 재개';
   }
 }).catch(()=>{ /* Missing or unreadable evidence cannot authorize recovery. */ });
}
function armBarrier(p=game.player){
 if(armBusy&&armBackupWaiting){
   if(armSaveBoundary?.valid())return true;
   if(armOpportunity(game,p,D)?.action==='purchase')armBackupInvalid=true;
   return false;
 }
 if(armBusy){lastGrowth='일반 진입 차단 유지 · '+(armNotice||'아마겟돈 백업 확인 중');return true;}
 let row;
 try{row=readArmMarker(p);}catch(_){lastGrowth='일반 진입 차단 유지 · 아마겟돈 기록 확인 필요';return true;}
 if(!row||row.phase==='done')return false;
 integrated.resetReady=false;
 if(row.phase==='intent'){
   reconcileArmIntent(p,row);
   lastGrowth='일반 진입 차단 유지 · 아마겟돈 결과 미확인 / 자동 재실행 차단';
   return true;
 }
 if(!armContinuity(p,row,row.afterRemnants,true)||!game.DC?.E9E15||!am().gte(game.DC.E9E15)||
    !D(p.antimatter).gte(game.DC.E9E15)||!game.Pelle.isDoomed||p.dilation?.active!==true||game.GameStorage.canSave()!==true){
   lastGrowth='일반 진입 차단 유지 · 아마겟돈 후 반물질·저장 회복 대기';
   return true;
 }
 try{armWrite(p,{...row,phase:'done'});armPersistent=null;armNotice='아마겟돈 완료 · 안전 성장 재개';return false;}
 catch(_){lastGrowth='일반 진입 차단 유지 · 복구 기록 저장 실패';return true;}
}
function armReloadSafe(p){
 if(armBusy)return false;
 try{const row=readArmMarker(p);return !row||row.phase==='done';}catch(_){return false;}
}
// The ACK is for the exact disk snapshot. Only a monotonic, display-only
// counter in the active in-memory slot may advance while that ACK is in flight.
// The native player must never be modified by snapshot comparison.
function armBackupBoundary(ser, captured, disk, slot, saves) {
 try {
  if(typeof captured!=='string'||!captured||captured!==disk||!Number.isSafeInteger(slot)||slot<0||slot>2||!saves?.[slot])return null;
  const current={current:slot,saves}, active=saves[slot], before=ser.deserialize(captured);
  if(before?.current!==slot)return null;
  const b=before.saves?.[slot]?.news?.totalSeen,c=active.news?.totalSeen;
  if(ser.serialize(current)===captured)return {news:null};
  if(!Number.isSafeInteger(b)||b<0||!Number.isSafeInteger(c)||c<=b)return null;
  const masked={...active,news:{...active.news,totalSeen:b}};
  return ser.serialize({current:slot,saves:{...saves,[slot]:masked}})===captured?{news:c}:null;
 } catch(_){return null;}
}

function armReceiptBoundary(receipt){
 const api=game.GameStorage;
 return receipt&&receipt.slot===api?.currentSlot&&
   armBackupBoundary(game.GameSaveSerializer,receipt.raw,localStorage.getItem(api.localStorageKey),api.currentSlot,api.saves);
}
// Only normal forward progress in the same live slot may request a new backup.
// This never treats a stale receipt as consent to reset.
function armRefreshable(p,receipt){
 try{
   const api=game.GameStorage,ser=game.GameSaveSerializer,slot=api.currentSlot;
   const before=ser.deserialize(receipt.raw),disk=ser.deserialize(localStorage.getItem(api.localStorageKey));
   const old=before?.saves?.[slot],saved=disk?.saves?.[slot];
   if(receipt.slot!==slot||before?.current!==slot||disk?.current!==slot||api.saves?.[slot]!==p||
     !old||!saved||key(old)!==receipt.cycle||key(saved)!==receipt.cycle||key(p)!==receipt.cycle)return false;
   for(const other of new Set([...Object.keys(before.saves),...Object.keys(disk.saves),...Object.keys(api.saves)])){
     if(other===String(slot))continue;
     const clone=(x)=>ser.serialize({save:x?.[other]??null});
     if(clone(before.saves)!==clone(disk.saves)||clone(before.saves)!==clone(api.saves))return false;
   }
   const clock=p.lastUpdate, a=D(old.antimatter),b=D(saved.antimatter),c=D(p.antimatter);
   return Number.isSafeInteger(old.lastUpdate)&&Number.isSafeInteger(saved.lastUpdate)&&Number.isSafeInteger(clock)&&
     saved.lastUpdate>=old.lastUpdate&&clock>=saved.lastUpdate&&clock>old.lastUpdate&&
     a.isFinite()&&b.isFinite()&&c.isFinite()&&b.gte(a)&&c.gte(b);
 }catch(_){return false;}
}
async function armBackupFresh(p,plan,same,started,startedMono,within){
 for(let n=1;n<=3;n++){
   if(armBackupInvalid)throw Error('목표 구매 우선 · 백업 요청 취소');
   if(!within()||!same())throw Error('전체 백업 응답 또는 활성 슬롯 검증 실패');
   const remaining=7500-Math.max(Date.now()-started,performance.now()-startedMono);
   const receipt=await armBackupOnce(p,plan,remaining);
   if(armBackupInvalid)throw Error('목표 구매 우선 · 백업 요청 취소');
   if(!receipt||!within()||!same())throw Error('전체 백업 응답 또는 활성 슬롯 검증 실패: '+[!!receipt,within(),same(),armAllowedPlan(p).reason]);
   if(armReceiptBoundary(receipt))return receipt;
   if(n===3||!armRefreshable(p,receipt))throw Error('최신 세이브 백업 미확인 · 성장 계속');
   armNotice='성장분 포함한 최신 백업 재확인 · '+(n+1)+'/3';
 }
 throw Error('최신 세이브 백업 미확인 · 성장 계속');
}

/* Isolated development: only suspend the two native intervals which mutate the
 * active save during the final transaction. Forecasting never uses this lock.
 * All boundaries must still be checked by the original executor. */
function beginArmSaveBoundary(w,{clock=Date.now,mono=()=>performance.now(),schedule=setTimeout,unschedule=clearTimeout,limit=8000}={}){
 const p=w.player,S=w.GameStorage,G=w.GameIntervals,slot=S?.currentSlot;
 const entries=[G?.gameLoop,G?.save];
 if(!p||S?.saves?.[slot]!==p||S.canSave()!==true||!entries.every(e=>e?.isStarted===true&&typeof e.stop==='function'&&typeof e.start==='function'))return null;
 let ended=false,timer=null;
 const stopped=[],wall=clock(),start=mono();
 function close(){
  if(ended)return;
  ended=true;if(timer!==null)unschedule(timer);
  // Resume the intervals we actually stopped, never the whole registry.
  for(const e of stopped){try{if(!e.isStarted)e.start();}catch(err){console.error('[AD Armageddon] native interval resume failed',err);}}
 }
 function scope(){return !ended&&w.player===p&&S.currentSlot===slot&&S.saves[slot]===p&&S.canSave()===true&&clock()>=wall&&clock()-wall<limit&&mono()>=start&&mono()-start<limit&&stopped.length===2&&!entries[0].isStarted;}
 function valid(){return scope()&&!entries[1].isStarted;}
 function sealAfterNativeSave(){if(!scope())return false;if(entries[1].isStarted)entries[1].stop();return valid();}
 try{
  for(const e of entries){e.stop();stopped.push(e);}
  if(!valid()){close();return null;}
  timer=schedule(close,limit);
  return Object.freeze({valid,close,sealAfterNativeSave});
 }catch(_){close();return null;}
}

let armSaveBoundary=null;

function armAskOnce(event){
 if(event?.isTrusted!==true||armBusy)return;
 const p=game.player,plan=armAllowedPlan(p);
 if(!plan.allowed){armNotice=plan.reason;ui();return;}
 armNotice='최신 이득 계산 및 검증된 백업 필요';ui();
}
async function armExecuteOnce(p,plan,freshEvidence=null){
 if(armBusy||typeof freshEvidence!=='function'||!freshEvidence())return false;
 armBusy=true;armNotice='아마겟돈 전 전체 백업 대기';publishRecoveryHealth();ui();
 let id=null,intent=false,destructive=false;const scope=armKey(p);
 try{
   const row={cycle:plan.cycle,slot:plan.slot,seq:plan.seq,at:Date.now(),phase:'intent',remnants:plan.remnants,
      cp:plan.saved.cp,dp:plan.saved.dp,rsm:plan.saved.rsm,levels:secondLevels(p),
      fault:localStorage.getItem('AD-Integrated-v4-fault'),journal:localStorage.getItem(RESET_JOURNAL)};
   const same=()=>{
     const fresh=armAllowedPlan(p);
     return (!armSaveBoundary||armSaveBoundary.valid())&&(!freshEvidence||freshEvidence())&&fresh.allowed&&fresh.cycle===plan.cycle&&fresh.slot===plan.slot&&fresh.target===plan.target&&
       fresh.remnants===plan.remnants&&fresh.seq===plan.seq&&armContinuity(p,row,row.remnants);
   };
   if(!same())throw Error('백업 전 안전 조건 변경');
   armSaveBoundary=beginArmSaveBoundary(game);
   if(!armSaveBoundary)throw Error('기본 성장·저장 경계 미확인');
   armBackupInvalid=false;armBackupWaiting=true;
   const started=Date.now(),startedMono=performance.now();
   const within=()=>armSaveBoundary?.valid()===true&&Date.now()>=started&&Date.now()-started<7500&&performance.now()-startedMono<7500;
   const receipt=await armBackupFresh(p,plan,same,started,startedMono,within);
   armBackupWaiting=false;
   const boundary=()=>armReceiptBoundary(receipt);
   if(!within()||!boundary()||!same())throw Error('전체 백업 응답 또는 활성 슬롯 검증 실패');
   id=armAttemptKey(scope,row);
   const outcome=await armSaveReceipt(id,{...row,backup:receipt.raw,backupAt:receipt.at},true);
   if(outcome!=='written'){
      if(outcome==='exists')armPersistent=scope;
      throw Error(outcome==='exists'?'이미 실행 기록이 있어 재실행하지 않음':'실행 의도 저장 실패');
   }
   intent=true;
   const finalBoundary=boundary();
   if(!finalBoundary||!same()||!within()||Date.now()-receipt.at>18000){
     // The attempt token was reserved but the native action was never called.
     // Retire only if still observing the exact owning slot; otherwise fail closed.
     if(game.player===p&&armKey(p)===scope&&window.__AD_EE35_TAB_GATE__==='owner'&&
        await armSaveReceipt(id,{...row,phase:'cancelled'})==='written'&&
        game.player===p&&armKey(p)===scope&&window.__AD_EE35_TAB_GATE__==='owner'){
       armWrite(p,{...row,phase:'done'});intent=false;
     }
     throw Error('실행 직전 안전 조건 변경');
   }
   armWrite(p,row);armPersistent=scope;
   destructive=true;
   game.Pelle.armageddon(true);
   const current=game.player,afterRemnants=String(game.Currency.remnants.value);
   if(key(current)!==row.cycle||game.GameStorage?.currentSlot!==row.slot||
      (finalBoundary.news!==null&&current.news?.totalSeen!==finalBoundary.news)||
      !D(afterRemnants).gt(row.remnants)||!armContinuity(current,row,afterRemnants))
      throw Error('아마겟돈 결과 또는 일반 진입 차단 확인 실패');
   const raw=armNativeSnapshot(current);
   if(!raw||(finalBoundary.news!==null&&game.GameSaveSerializer.deserialize(raw)?.saves?.[row.slot]?.news?.totalSeen!==finalBoundary.news)||!armContinuity(current,row,afterRemnants,true))throw Error('아마겟돈 직후 전체 저장 확인 실패');
   const next={...row,phase:'recover',afterRemnants};
   if(await armSaveReceipt(id,{...next,backup:receipt.raw,backupAt:receipt.at,result:raw})!=='written')
      throw Error('아마겟돈 결과 기록 저장 실패');
   if(window.__AD_EE35_TAB_GATE__!=='owner'||game.player!==current||!armContinuity(current,row,afterRemnants,true))
     throw Error('결과 저장 후 게임 상태 변경 · 자동 재실행 차단');
   armWrite(current,next);
   armNotice='아마겟돈 1회 실행 · 반물질 회복 대기';
 }catch(e){
   if((intent||destructive)&&id)armPersistent=scope;
   armNotice=String(e?.message??e).slice(0,120)+(intent?' · 재시도 차단':'');
 }finally{armSaveBoundary?.close();armSaveBoundary=null;armBackupWaiting=false;armBusy=false;publishRecoveryHealth();ui();}
}

function offlineRecoveryWait(){const S=game.GameStorage;return typeof S?.canSave!=='function'||game.ui?.$viewModel?.modal?.progressBar!==undefined||(!S.canSave()&&S.canSave(true));}
function run(){if(window.__AD_EE35_TAB_GATE__!=='owner'){integrated.resetReady=false;return;}if(busy||!integrated.step1||!integrated.step2)return;busy=true;try{if(offlineRecoveryWait())return;const p=game.player;if(!p)return;const k=key(p);if(p!==ref||k!==cycle){owned=[];ref=p;cycle=k;pre=post=null;integrated.preReady=false;integrated.error=null;try{const f=JSON.parse(localStorage.getItem('AD-Integrated-v4-fault')||'null');if(f?.cycle===cycle)integrated.error=String(f.message);}catch(e){}lastGrowth='';lastSampleAt=-Infinity;lastResearchStage='';record('cycle_observed');}integrated.resetReady=false;if(integrated.paused||armBarrier(p))return;
 if(integrated.error!==EE35_LOW_REWARD){lastGrowth='확인된 저보상 보호 저장 상태 대기';return;}
 ee35ProtectedTick(game,p);
 autoArmController?.tick();
 }catch(e){console.error('[AD v4.3]',e);try{cleanup();}catch(clean){console.error('[AD cleanup]',clean);}fail(e?.message||e);}finally{busy=false;try{if(!offlineRecoveryWait()&&!integrated.paused&&game.player&&key(game.player)===cycle)observeResearch();ui();}catch(e){console.error('[AD UI]',e);}}}
    function createPerformanceLog(game, step, version) {
        const storageKey='AD-Endgame-Performance-v1-step'+step;
        const exportEvent='ad-endgame-performance-flush-v1';
        const MAX_CYCLES=10, MAX_SEGMENTS=4, MAX_EVENTS=160, MAX_SAMPLES=40;
        const now=()=>performance.now();
        const val=x=>x==null?null:String(x).slice(0,180);
        const list=x=>Array.isArray(x)?x.map(val):Object.prototype.toString.call(x)==='[object Set]'?Array.from(x,val):null;
        const nums=x=>x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k,v])=>typeof v==='number'||typeof v==='string'||typeof v==='boolean'||(v&&typeof v.log10==='function')).map(([k,v])=>[k,val(v)])):null;
        let data={schema:1,step,cycles:[]}, segment=null, group=null, playerRef=null, previous=null, lastSave=-Infinity, lastSample=-Infinity, urgent=false, storageError=null, failure=null;
        try { const raw=localStorage.getItem(storageKey);if(raw){const parsed=JSON.parse(raw);if(parsed.schema===1&&parsed.step===step&&Array.isArray(parsed.cycles))data=parsed;else storageError='이전 기록 형식 불일치';} } catch(e){storageError=String(e.message||e);}
        function safe(fn){try{return fn();}catch(e){failure=String(e?.message||e);return undefined;}}
        function persist(force=false){if(!force&&!urgent&&now()-lastSave<15000)return;lastSave=now();try{let raw=JSON.stringify(data);const all=data.cycles.flatMap(c=>c.segments);while(raw.length>360000){const oldest=all.find(s=>s.samples.length>1||s.events.length>8);if(!oldest)break;if(oldest.samples.length>1){const n=Math.min(10,oldest.samples.length-1);oldest.samples.splice(0,n);oldest.droppedSamples+=n;}else{const n=Math.min(20,oldest.events.length-8);oldest.events.splice(0,n);oldest.droppedEvents+=n;}raw=JSON.stringify(data);}localStorage.setItem(storageKey,raw);storageError=null;urgent=false;}catch(e){storageError=String(e?.message||e);urgent=false;}}
        function event(type, detail={}){if(!segment)return;const e={at:new Date().toISOString(),offsetMs:Math.round(now()-segment.monoStart),type,...detail};if(segment.events.length>=MAX_EVENTS){segment.events.shift();segment.droppedEvents++;}segment.events.push(e);}
        function history(p){const r=p.records||{};return Object.fromEntries(['recentInfinities','recentEternities','recentRealities','recentEndgames'].map(k=>[k,Array.isArray(r[k])?r[k].slice(0,10).map(list):null]));}
        function rewardRate(entry){try{const ms=Number(entry?.[1]);if(!Number.isFinite(ms)||ms<=0||typeof game.Decimal!=='function')return null;return {CPPerMinute:val(new game.Decimal(entry[2]).times(60000/ms)),DPPerMinute:val(new game.Decimal(entry[3]).times(60000/ms)),realMs:ms};}catch(e){return null;}}
        function snapshot(p){const r=p.records||{},c=p.celestials||{},pe=c.pelle||{},g=pe.galaxyGenerator||{},e=p.endgame||{},m=p.endgameMasteries||{};return {
            at:new Date().toISOString(),endgames:val(p.endgames),gameTime:val(r.thisEndgame?.time),gameRealMs:val(r.thisEndgame?.realTime),gameDoomMs:val(r.realTimeDoomed),
            AM:val(p.antimatter),IP:val(p.infinityPoints),EP:val(p.eternityPoints),RM:val(p.reality?.realityMachines),iM:val(p.reality?.imaginaryMachines),iMCap:val(p.reality?.iMCap),realities:val(p.realities),infinities:val(p.infinities),eternities:val(p.eternities),
            BEU:{active:p.break2===true,repeat:list(p.breakEternityRebuyables),once:list(p.breakEternityUpgrades)},packs:list(e.expansionPacks?.boughtPacks),CP:val(e.celestialPoints),DP:val(e.doomedParticles),celestialMatter:val(e.celestialMatter),masteries:list(m.masteries),permanentMasteries:list(m.permanentMasteries),masteryShop:{gg:val(m.ggBought),cp:val(m.cpBought),dp:val(m.dpBought)},endgameUpgrades:{bits:val(e.upgradeBits),rebuyables:nums(e.rebuyables),destructionUpgrades:list(e.pelleDestruction?.upgrades)},
            glyphs:p.reality?.glyphs?.active?.filter(Boolean).map(x=>({type:x.type,level:val(x.level)}))??null,glyphSac:nums(p.reality?.glyphs?.sac),glyphInventoryCount:p.reality?.glyphs?.inventory?.filter(Boolean).length??null,alchemy:c.ra?.alchemy?.map(x=>val(x.amount))??null,raLevels:Object.fromEntries(Object.entries(c.ra?.pets||{}).map(([k,v])=>[k,val(v.level)])),vGoals:list(c.v?.runUnlocks),IUbits:val(p.reality?.imaginaryUpgradeBits),darkMatter:val(c.laitela?.darkMatter),darkEnergy:val(c.laitela?.darkEnergy),singularities:val(c.laitela?.singularities),darkMatterMult:val(c.laitela?.darkMatterMult),
            EC:nums(p.eternityChalls),currentEC:val(p.challenge?.eternity?.current),TT:val(p.timestudy?.theorem),dilation:p.dilation?.active??null,TP:val(p.dilation?.tachyonParticles),DT:val(p.dilation?.dilatedTime),
            doomed:pe.doomed??null,strikeBits:val(pe.progressBits),remnants:val(pe.remnants),shards:val(pe.realityShards),doomAM:val(pe.records?.totalEndgameAntimatter),pelleUpgrades:list(pe.upgrades),pelleRepeat:nums(pe.rebuyables),rifts:Object.fromEntries(Object.entries(pe.rifts||{}).map(([k,v])=>[k,{fill:val(v.fill),reducedTo:val(v.reducedTo),active:v.active??null}])),generator:{phase:val(g.phase),generated:val(g.generatedGalaxies),spent:val(g.spentGalaxies),unlocked:g.unlocked??null,sacrifice:g.sacrificeActive??null},
            latestEndgame:Array.isArray(r.recentEndgames)?list(r.recentEndgames[0]):null,latestEndgameRate:rewardRate(r.recentEndgames?.[0])
        };}
        function key(p){return [p.records?.gameCreatedTime,p.records?.fullGameCompletions,p.endgames].map(String).join(':');}
        function closeInterval(t){if(!segment||!previous)return;const dt=Math.max(0,t-previous.t);if(dt>2000){segment.time.unobserved+=dt;return;}const bucket=previous.hidden?'hiddenObserved':previous.mode==='active'?'activeVisible':previous.mode==='manual'?'manualVisible':previous.mode==='complete'?'completeWaitVisible':previous.mode==='fault'?'faultVisible':'waitingVisible';segment.time[bucket]+=dt;const s=segment.stages[previous.stage]??(segment.stages[previous.stage]={activeVisible:0,otherObserved:0,visits:0});s[previous.mode==='active'&&!previous.hidden?'activeVisible':'otherObserved']+=dt;}
        function ensure(p){if(!p)return false;const k=key(p);if(segment&&group.key===k&&playerRef===p)return true;
            if(segment){closeInterval(now());event('segment_end',{reason:group.key===k?'player_replaced':'cycle_changed'});segment.endedAt=new Date().toISOString();previous=null;}
            const oldGroup=group;group=data.cycles.find(x=>x.key===k);if(!group){group={key:k,endgames:val(p.endgames),segments:[],droppedSegments:0};data.cycles.push(group);}else{data.cycles=data.cycles.filter(x=>x!==group);data.cycles.push(group);}while(data.cycles.length>MAX_CYCLES)data.cycles.shift();
            const start=snapshot(p);segment={version,startedAt:start.at,monoStart:now(),endedAt:null,start,last:start,time:{activeVisible:0,manualVisible:0,waitingVisible:0,completeWaitVisible:0,faultVisible:0,hiddenObserved:0,unobserved:0},stages:{},markers:{},actions:{},historyObserved:{},events:[],samples:[],droppedEvents:0,droppedSamples:0};
            if(group.segments.length>=MAX_SEGMENTS){group.segments.shift();group.droppedSegments++;}group.segments.push(segment);playerRef=p;previous=null;lastSample=-Infinity;lastHistory=history(p);
            event('segment_start',{reason:oldGroup?'cycle_or_player_change':'page_start_or_reload'});
            if(oldGroup&&oldGroup!==group)event('native_endgame_history_at_transition',{entry:start.latestEndgame,previousCycle:oldGroup.endgames,note:'May be a loaded save; verify continuity. Entry = game time, real ms, CP, DP, endgame multiplier.'});persist(true);return true;
        }
        let lastHistory=null;
        function histories(p){const current=history(p);if(!lastHistory){lastHistory=current;return;}for(const k of Object.keys(current)){const a=current[k],b=lastHistory[k];if(!a?.length||!b?.length)continue;const sa=a.map(x=>JSON.stringify(x)),sb=b.map(x=>JSON.stringify(x));if(sa[0]===sb[0])continue;let n=0;while(n<sa.length&&sa[n]!==sb[0])n++;const count=n===sa.length?1:n;segment.historyObserved[k]=(segment.historyObserved[k]||0)+count;event('native_history_change',{history:k,observedMinimum:count,latest:a[0],ambiguous:n===sa.length});}lastHistory=current;}
        function normalize(s){return String(s||'상태 확인').replace(/\s+/g,' ').replace(/\b\d+(?:\.\d+)?(?:e[+-]?\d+)?%/gi,'#%').replace(/\b\d+(?:\.\d+)?(?:e[+-]?\d+)?회/gi,'#회').replace(/\b\d+(?:\.\d+)?\/\d+\b/g,'#/#').replace(/\s+\|.*$/,'').slice(0,120);}
        function observe(p,mode,label){safe(()=>{if(!ensure(p))return;const t=now(),rawStage=normalize(label),stage=Object.keys(segment.stages).length>=160&&!segment.stages[rawStage]?'기타 단계':rawStage,hidden=document.hidden===true;closeInterval(t);const changed=!previous||previous.mode!==mode||previous.stage!==stage||previous.hidden!==hidden;if(changed){const bucket=stage;segment.stages[bucket]??={activeVisible:0,otherObserved:0,visits:0};segment.stages[bucket].visits++;event('stage',{mode,stage:bucket,hidden});previous={t,mode,stage:bucket,hidden};}else previous={t,mode,stage,hidden};
            if(urgent||t-lastSample>=10000||(changed&&t-lastSample>=1000)){histories(p);const s=snapshot(p);segment.last=s;if(segment.samples.length>=MAX_SAMPLES){segment.samples.shift();segment.droppedSamples++;}segment.samples.push({mode,stage,at:s.at,gameRealMs:s.gameRealMs,gameDoomMs:s.gameDoomMs,AM:s.AM,IP:s.IP,EP:s.EP,RM:s.RM,iM:s.iM,alchemy:s.alchemy,raLevels:s.raLevels,IUbits:s.IUbits,glyphSac:s.glyphSac,glyphs:s.glyphs,darkMatter:s.darkMatter,singularities:s.singularities,remnants:s.remnants,DT:s.DT,TP:s.TP,currentEC:s.currentEC,EC:s.EC,generator:s.generator,rifts:s.rifts});lastSample=t;}persist(false);});}
        function mark(name,detail={}){safe(()=>{if(!ensure(game.player))return;if(segment.markers[name])return;const m={at:new Date().toISOString(),offsetMs:Math.round(now()-segment.monoStart),beforeFirstObservation:!previous,stage:previous?.stage??null,...detail};segment.markers[name]=m;event('marker',{name,...detail});urgent=true;});}
        function invoke(name,fn,detail={}){safe(()=>{if(ensure(game.player)){const k=(previous?.stage||'초기')+' | '+name;const a=segment.actions[k]??(segment.actions[k]={attempts:0,returnedTrue:0,returnedFalse:0,other:0,errors:0});a.attempts++;}});let result;try{result=fn();}catch(e){safe(()=>{const k=(previous?.stage||'초기')+' | '+name;if(segment?.actions[k])segment.actions[k].errors++;event('action_error',{name,message:String(e?.message||e).slice(0,200)});});throw e;}safe(()=>{const k=(previous?.stage||'초기')+' | '+name,a=segment?.actions[k];if(a)a[result===true?'returnedTrue':result===false?'returnedFalse':'other']++;if(name!=='purchase')event('action_request',{name,result:typeof result==='boolean'?result:null,...detail});});return result;}
        function note(type,detail){safe(()=>{if(ensure(game.player)){event(type,detail);if(type==='fault'){segment.lastFault={at:new Date().toISOString(),...detail};persist(true);}}});}
        function install(){safe(()=>{document.addEventListener(exportEvent,()=>safe(()=>persist(true)));window.addEventListener('pagehide',()=>safe(()=>{if(previous){closeInterval(now());previous=null;}persist(true);}));document.addEventListener('visibilitychange',()=>safe(()=>{if(previous){const t=now();closeInterval(t);previous={...previous,t,hidden:document.hidden===true};}persist(true);}));
        });}

        // Read-only ETA based on full comparable measured runs; never controls gameplay.
        function profile(s){return JSON.stringify([s?.masteries?.slice().sort(),s?.permanentMasteries?.slice().sort(),s?.masteryShop,s?.endgameUpgrades,s?.CP,s?.DP,s?.BEU,s?.packs]);}
        function estimate(label){return safe(()=>{
            if(!segment||!group||playerRef!==game.player||group.key!==key(game.player))return null;
            const stage=normalize(label), current=segment.stages, samples=[];
            const stop=step===1?'step1_stopped':'step2_prestige_stop_confirmed';
            const origin=group.key.split(':').slice(0,-1).join(':');
            for(const c of data.cycles){
                if(c===group||c.key.split(':').slice(0,-1).join(':')!==origin||!Number.isFinite(Number(c.endgames))||Number(c.endgames)>=Number(group.endgames)||Number(group.endgames)-Number(c.endgames)>10||c.segments.length!==1||c.droppedSegments)continue;
                const h=c.segments[0],m=h.markers?.[stop],t=h.time||{};
                if(!m||m.beforeFirstObservation||h.start?.doomed!==false||h.start?.gameRealMs==null||!(Number(h.start.gameRealMs)>=0&&Number(h.start.gameRealMs)<=10000)||!(t.activeVisible>0)||t.manualVisible>0||t.faultVisible>0||t.hiddenObserved>0||t.unobserved>0||profile(h.start)!==profile(segment.start))continue;
                if(step===2&&!h.markers?.pelle_entry_confirmed)continue;
                const order=Object.keys(h.stages||{}).filter(k=>h.stages[k].activeVisible>0&&(step!==1||!k.includes('스텝 1-B')));
                const index=order.indexOf(stage);if(index<0)continue;
                let remaining=0, overrun=false;
                for(let i=0;i<order.length;i++){
                    const k=order[i],old=h.stages[k],cur=current[k];
                    // Earlier recurring stages may still be visited; earlier one-off stages are complete.
                    if(i<index&&(!cur||old.visits<=1||cur.visits>=old.visits))continue;
                    if(i!==index&&cur&&cur.visits>=old.visits&&i>index)continue;
                    const rest=old.activeVisible-(cur?.activeVisible||0);
                    if(i===index&&rest<=0)overrun=true;
                    remaining+=Math.max(0,rest);
                }
                samples.push({remaining,overrun,version:h.version});
            }
            if(!samples.length)return null;
            const values=samples.map(x=>x.remaining).sort((a,b)=>a-b),mid=Math.floor(values.length/2),ms=values.length%2?values[mid]:(values[mid-1]+values[mid])/2;
            const overrun=samples.every(x=>x.overrun);
            return {ms,overrun,n:samples.length,versions:[...new Set(samples.map(x=>x.version))]};
        });}
        let etaCache=null;
        function etaText(label){const k=String(game.player?.endgames)+'|'+normalize(label);if(etaCache?.player===game.player&&etaCache.key===k&&now()-etaCache.at<1000)return etaCache.text;const x=estimate(label);const text=etaFormat(x);etaCache={player:game.player,key:k,at:now(),text};return text;}
        function etaFormat(x){if(!x)return '예상 시간 계산 중';if(x.overrun||!(x.ms>0))return '예상 시간 재계산 중 (단계 지연)';const sec=Math.max(1,Math.ceil(x.ms/1000/5)*5);return '예상 남은 시간 약 '+(sec>=3600?Math.floor(sec/3600)+'시간 ':'')+(sec>=60?Math.floor(sec%3600/60)+'분 ':'')+sec%60+'초';}
        // Compact diagnostics survive trimming of detailed samples/events.
        function diagnostic(name,detail){safe(()=>{if(!ensure(game.player))return;segment.diagnostics??={};const d=segment.diagnostics[name]??(segment.diagnostics[name]={count:0,first:null,last:null});const t=now();if(d.last&&t-d.last.offsetMs-segment.monoStart<5000)return;const sample={offsetMs:Math.round(t-segment.monoStart),...(typeof detail==='function'?detail():detail)};d.count++;d.first??=sample;d.last=sample;});}
        function decision(name){safe(()=>{if(!ensure(game.player))return;segment.decisions??={};segment.decisions[name]=(segment.decisions[name]||0)+1;});}
        return {observe,mark,invoke,note,install,estimate,etaText,diagnostic,decision, exportData(){persist(true);return {step,version,storageError,telemetryError:failure,data};}};
    }


(function() {
    'use strict';

    const win = window;
    if (location.hostname !== 'gyeol0710.github.io' || !location.pathname.startsWith('/antimatter-dimensions-endgame-korean/')) return;

    const STEP1_INSTANCE='__AD_ENDGAME_STEP1_V335__';
    if(win[STEP1_INSTANCE]||win.__AD_ENDGAME_STEP1_V334__||win.__AD_ENDGAME_STEP1_V333__||win.__AD_ENDGAME_STEP1_V332__)return;
    win[STEP1_INSTANCE]=true;
    // Read-only telemetry: no game writes, no API monkeypatches, no network.
    const perf1=createPerformanceLog(win,1,'4.3/3.35');
    const RA = (function(){
    const CONFIG={target:25, minSwitchMs:15000, tickMs:250, buyInterval:1000};
    const TYPES={P:'power',I:'infinity',R:'replication',T:'time',D:'dilation',E:'effarig',Y:'reality'};
    const PETS=['teresa','effarig','enslaved','v'];
    const NAMES={teresa:'테레사',effarig:'에파리그',enslaved:'이름 없는 자들',v:'V'};
    const TREE='11,21,22,31,32,33,41,42,51,61,62,71,72,73,81,82,83,91,92,93,101,102,103,111,121,122,123,131,132,133,141,142,143,151,161,162,171,181,191,192,193,201,211,212,213,214,221,222,223,224,225,226,227,228,231,232,233,234|0';
    const STATE={running:false,status:'대기 중',focus:null,lastSwitch:0,lastBuy:0,lastAction:0,restore:[],note:'Stage 1·2 완료 후 자동 시작',warnings:{},steps:0};
    function parseDecimalParts(val) {
        if (val === null || val === undefined) return { m: NaN, e: NaN };
        if (typeof val === 'object' || typeof val === 'function') {
            if (val.sign === 0) return { m: 0, e: 0 };
            if (typeof val.mantissa === 'number' && typeof val.exponent === 'number' && Number.isFinite(val.mantissa) && Number.isFinite(val.exponent)) {
                return { m: val.mantissa, e: val.exponent };
            }
            // Explicit conversion via textual representation of the logarithm, never implicit coercion.
            if (typeof val.log10 === 'function') {
                const log = val.log10();
                const n = typeof log === 'number' ? log : Number(String(log));
                if (Number.isFinite(n)) return { m: Math.pow(10, n - Math.floor(n)), e: Math.floor(n) };
                if (n === Infinity || (typeof val.layer === 'number' && val.layer >= 2 && val.sign > 0 && val.mag > 0)) return { m: 1, e: Infinity };
            }
        }
        const text = String(val).trim();
        const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:e([+-]?\d+(?:\.\d+)?))?$/i.exec(text);
        if (!match) return { m: NaN, e: NaN };
        const m = Number(match[1]), e = Number(match[2] || 0);
        if (m === 0) return { m: 0, e: 0 };
        const shift = Math.floor(Math.log10(Math.abs(m)));
        return { m: m / Math.pow(10, shift), e: e + shift };
    }
    function getExp(val) {
        const {m,e} = parseDecimalParts(val);
        if (m === 0) return -Infinity;
        return m > 0 ? e + Math.log10(m) : NaN;
    }
    function getNum(val) {
        if (typeof val === 'number') return val;
        const {m,e} = parseDecimalParts(val);
        return m === 0 ? 0 : m * Math.pow(10,e);
    }
    function fmtDec(val) {
        if (val == null) return '확인 불가';
        const {m,e} = parseDecimalParts(val);
        if (Number.isNaN(m) || !Number.isFinite(e)) return String(val);
        if (m === 0) return '0';
        return e >= 0 && e < 6 ? (m * Math.pow(10,e)).toLocaleString('ko-KR',{maximumFractionDigits:2}) : `${m.toFixed(2)}e${e}`;
    }

    const pet=k=>win.Ra.pets[k];
    const level=k=>getNum(pet(k).level);
    const target=()=>Math.min(CONFIG.target,getNum(win.Ra.levelCap));
    function requireAPI(obj,key){if(typeof obj?.[key]!=='function')throw Error(key+' API 확인 필요');}
    function hold(obj,k,v){if(!obj||!(k in obj))return; if(!STATE.restore.some(x=>x[0]===obj&&x[1]===k))STATE.restore.push([obj,k,obj[k]]); if(obj[k]!==v)obj[k]=v;}
    function stop(reason){post.iu42WaitSince=null;stopAlchemyAuto();resetCapClock();resetPostClock();restoreGlyphAutoAdjust();if(post.iuRun?.id===24)iuFinalRestoreNegative();else releaseNegative();try{releaseIU15Lock();}catch(e){STATE.warnings.iu15Lock='IU35 잠금 복구 확인 필요: '+String(e.message||e);}STATE.running=false;STATE.status=reason;for(const [o,k,v] of STATE.restore.splice(0).reverse()){try{o[k]=v;}catch(e){console.warn(e);}} syncGlyphCleanup();render();}
    function safe(key,fn){try{fn();delete STATE.warnings[key];}catch(e){STATE.warnings[key]=String(e.message||e);}}
    function act(fn,ms=1500){if(Date.now()-STATE.lastAction<ms)return false;STATE.lastAction=Date.now();fn();return true;}
    function guard(){
        const p=win.player,A=win.AutomatorBackend;
        hold(win.Autobuyer?.reality,'isActive',false);if(!alchemyAutoOwns()){hold(A?.state,'repeat',false);hold(A?.state,'forceRestart',false);}
        hold(p.options,'retryCelestial',false);hold(p.reality,'respec',false);hold(p.celestials.ra,'disCharge',false);
        // Ordinary reality rewards use the game's enabled auto-clean. Keep manual cleanup
        // for explicit space checks and alchemy batches; targeted sacrifice suspends auto-clean.
        if(post.stage!=='희생 갱신 (최소 5초)')syncGlyphCleanup();
        // Shared dynamic filter owns selection settings.
        if(typeof p.reality.autoEC==='boolean')p.reality.autoEC=![4,12].includes(getNum(p.challenge?.eternity?.current));
        if(!alchemyAutoOwns()&&(A?.isOn===true||A?.isRunning===true)){requireAPI(A,'stop');A.stop();if(A.isOn===true||A.isRunning===true)throw Error('오토메이터 정지 실패');}
        if(win.BlackHoles?.arePaused===true){requireAPI(win.BlackHoles,'togglePause');win.BlackHoles.togglePause();}
        const en=p.celestials.enslaved;
        // Memory chunks need actual play, not stored real time. Keep storage disabled during farming.
        for(const k of ['isStoring','isStoringReal','autoStoreReal'])hold(en,k,false);
        syncPulse();
    }
    const active=()=>win.player.reality.glyphs.active.filter(g=>g&&g.type!=='companion');
    const inv=()=>win.player.reality.glyphs.inventory.filter(Boolean);
    const pool=()=>[...active(),...inv()];
    const cmp=(a,b)=>a===b?0:a>b?1:-1;
    const effects=g=>{const n=getNum(g.effects);return Number.isSafeInteger(n)?(n>>>0).toString(2).replace(/0/g,'').length:0;};
    const score=(a,b)=>cmp(getExp(b.level),getExp(a.level))||cmp(getNum(b.strength),getNum(a.strength));
    const erank=(a,b)=>cmp(Number(getNum(b.strength)>=3.5&&effects(b)>=7),Number(getNum(a.strength)>=3.5&&effects(a)>=7))||cmp(Number(getNum(b.strength)>=3.5),Number(getNum(a.strength)>=3.5))||score(a,b);
    const letters=gs=>gs.map(g=>Object.keys(TYPES).find(k=>TYPES[k]===g.type)||'?').join('');
    function preset(k){
        const hasE=pool().some(g=>g.type==='effarig');
        if(k==='teresa')return hasE?'EPIII':'PPIII';
        if(k==='effarig')return hasE?'EPIRT':'PIRTD';
        if(k==='enslaved')return 'RRRTT';
        if(k==='v')return getNum(win.Tesseracts?.bought)>=6?'RRIII':getExp(win.player.reality.imaginaryMachines)>=Math.log10(2e5)?'RRRII':'RRRRI';
        return 'PIRTD';
    }
    const comboMatch=(combo)=>letters(active()).split('').sort().join('')===combo.split('').sort().join('')&&(!combo.includes('E')||!pool().some(perfectEffarig)||active().some(perfectEffarig));
    function plannedCombo(k){const slots=getNum(win.Glyphs.activeSlotCount), c=win.player.reality.glyphs.active.filter(g=>g?.type==='companion').length;if(!Number.isSafeInteger(slots)||slots-c<5)throw Error('일반 글리프 슬롯 5개 필요');return preset(k);}
    function equip(combo){
        if(comboMatch(combo))return true;
        if(win.Ra.isRunning)throw Error('Ra 종료 후 글리프 교체 필요');
        const G=win.Glyphs, all=pool(), chosen=[];
        for(const c of combo){const t=TYPES[c],g=all.filter(g=>g.type===t&&!chosen.includes(g)).sort(t==='effarig'?erank:score)[0];if(!g)throw Error('글리프 부족: '+c);chosen.push(g);}
        if(win.player.reality.glyphs.active.some(g=>g?.type==='companion'))throw Error('동반자 글리프가 장착되어 있음: 수동 교체 필요');
        if(!waitGlyphSpace(active().length)){STATE.note='글리프 교체 공간 확보 대기 ('+getNum(G.freeInventorySpace)+'/'+active().length+')';return false;}
        requireAPI(G,'unequipAll');requireAPI(G,'equip');if(active().length)G.unequipAll(true);
        if(active().length)throw Error('글리프 해제 실패');
        for(let i=0;i<chosen.length;i++){if(!inv().includes(chosen[i]))throw Error('인벤토리에서 선택 글리프 확인 실패');G.equip(chosen[i],i);}
        if(!comboMatch(combo))throw Error('글리프 장착 검증 실패');syncGlyphCleanup();return true;
    }
    function resetOnly(){syncGlyphCleanup();requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));if(win.Ra.isRunning)throw Error('Ra 현실 종료 실패');}
    function enter(k,combo){
        cleanupExtras();
        const wasRunning=win.Ra.isRunning; if(wasRunning)resetOnly();
        if(!equip(combo))return false; if(!wasRunning)resetOnly();
        if(!comboMatch(combo))throw Error('초기화 후 글리프 변경됨');
        requireAPI(win.Ra,'initializeRun');win.Ra.initializeRun();if(win.Ra.isRunning!==true)throw Error('Ra 진입 실패');
        STATE.focus=k;STATE.lastSwitch=Date.now();STATE.steps++;STATE.note='Ra 진입: '+NAMES[k]+' / '+combo;return true;
    }
    function chooseFocus(){
        // Open the next pet as quickly as possible; then unlock key multipliers before maxing levels.
        const cap=target();
        for(const [k,l] of [['teresa',8],['effarig',8],['enslaved',8],['v',10],['teresa',10],['effarig',15],['enslaved',15],['teresa',15],['v',15]]){
            if(pet(k).isUnlocked===true&&level(k)<Math.min(l,cap))return k;
        }
        return PETS.find(k=>pet(k).isUnlocked===true&&level(k)<cap)||null;
    }
    function milestone(){
        const R=win.Ra;requireAPI(R,'checkForUnlocks');R.checkForUnlocks();
        // Buy affordable recollection/fragmentation first; respect only native caps.
        for(const k of PETS){const p=pet(k);if(p.isUnlocked!==true)continue;
            for(let i=0;i<20;i++){
                let bought=false;
                for(const [canKey,capKey,method] of [['canBuyMemoryUpgrade','memoryUpgradeCapped','purchaseMemoryUpgrade'],['canBuyChunkUpgrade','chunkUpgradeCapped','purchaseChunkUpgrade']]){
                    if(p[canKey]===true&&p[capKey]===false){requireAPI(p,method);p[method]();bought=true;}
                }
                if(!bought)break;
            }
            for(let i=0;i<10&&level(k)<target();i++){
                if(typeof p.memories?.gte==='function' ? !p.memories.gte(p.requiredMemories) : !(getExp(p.memories)>=getExp(p.requiredMemories)))break;
                const before=level(k);p.levelUp();if(level(k)<=before)break;
            }
        }
        R.checkForUnlocks();syncPulse();
    }
    function buy(group){for(const u of group?.all||[])if((group!==win.ImaginaryUpgrades||step1IUAllowed(u))&&u?.canBeBought===true&&typeof u.purchase==='function')u.purchase();}
    function buyTesseracts(){
        const T=win.Tesseracts;if(!T||typeof T.canBuyTesseract!=='boolean')throw Error('Tesseracts 구매 API 없음');
        if(T.canBuyTesseract!==true)return;
        const before=getNum(T.bought);
        if(typeof T.buyMaxTesseract==='function')T.buyMaxTesseract();
        if(getNum(T.bought)===before&&T.canBuyTesseract===true){requireAPI(T,'buyTesseract');T.buyTesseract();}
    }
    function restoreGlyphAutoAdjust(){
        const e=win.player?.celestials?.effarig;
        if(!e||typeof e.autoAdjustGlyphWeights!=='boolean')return;
        e.autoAdjustGlyphWeights=true;post.glyphWeightOverride=false;
        if(e.autoAdjustGlyphWeights!==true)STATE.warnings.glyphWeight='글리프 가중치 자동 조절 ON 복구 확인 필요';
        else delete STATE.warnings.glyphWeight;
    }
    function setManualGlyphWeight100(){
        const e=win.player?.celestials?.effarig,w=e?.glyphWeights;
        if(!e||typeof e.autoAdjustGlyphWeights!=='boolean'||!w)throw Error('글리프 가중치 API 확인 필요');
        for(const k of ['ep','repl','dt','eternities'])if(!(k in w))throw Error('글리프 가중치 '+k+' API 확인 필요');
        e.autoAdjustGlyphWeights=false;w.ep=100;w.repl=0;w.dt=0;w.eternities=0;post.glyphWeightOverride=true;
        if(e.autoAdjustGlyphWeights!==false||w.ep!==100||w.repl!==0||w.dt!==0||w.eternities!==0)throw Error('허수 업그레이드 12 가중치 설정 확인 실패');
    }
    function releaseHold(obj,key){const i=STATE.restore.findIndex(x=>x[0]===obj&&x[1]===key);if(i<0)return;const [o,k,v]=STATE.restore.splice(i,1)[0];try{o[k]=v;}catch(e){console.warn(e);}}
    function iu15IDBuyer(){const group=win.Autobuyer?.infinityDimension;if(typeof group==='function')return group(1);return group?.oneIndexed?.[1]||group?.[1]||null;}
    function saveIU15LockOwnership(owned){if(!iu15OwnershipKey)throw Error('IU35 잠금 복구 키 확인 필요');try{if(owned)localStorage.setItem(iu15OwnershipKey,'1');else localStorage.removeItem(iu15OwnershipKey);post.iu15LockOwned=owned;}catch(e){throw Error('IU35 잠금 복구 상태 저장 실패');}}
    function releaseIU15Lock(){if(!post.iu15LockOwned)return;const u=imaginaryUpgrade(15);if(u.hasPlayerLock===true){requireAPI(u,'setMechanicLock');u.setMechanicLock(false);if(u.hasPlayerLock!==false)throw Error('게임 잠금 해제 확인 실패');}saveIU15LockOwnership(false);}
    function iu15NoID1(){const value=win.player.requirementChecks?.reality?.maxID1;if(typeof value?.eq==='function')return value.eq(0);if(typeof value==='number'&&Number.isFinite(value))return value===0;throw Error('IU35 maxID1 Decimal 확인 필요');}
    function holdIU15Automation(){stopExistingAutomator();hold(win.Autobuyer?.reality,'isActive',false);hold(win.Autobuyer?.bigCrunch,'isActive',false);hold(win.Autobuyer?.eternity,'isActive',false);hold(win.player.options,'retryCelestial',false);hold(win.player.reality,'respec',false);const buyer=iu15IDBuyer();if(buyer){if(typeof buyer.isActive!=='boolean')throw Error('IU35 ID1 자동 구매기 상태 API 확인 필요');hold(buyer,'isActive',false);}}
    function ensureIU15Lock(u){if(u.isBought===true||u.isAvailableForPurchase===true){releaseIU15Lock();return false;}requireAPI(u,'setMechanicLock');if(u.hasPlayerLock!==true){u.setMechanicLock(true);if(u.hasPlayerLock!==true)throw Error('IU35 게임 잠금 설정 실패');try{saveIU15LockOwnership(true);}catch(e){u.setMechanicLock(false);throw e;}}if(u.hasPlayerLock!==true)throw Error('IU35 게임 잠금 설정 확인 실패');if(u.isPossible===true&&u.isLockingMechanics!==true)throw Error('IU35 ID 구매 잠금 동작 확인 실패');return true;}
    function waitForIU15Reality(){const pending=post.iu15Pending,reward=recentReward();if(!pending)return false;if(reward&&reward!==pending.reward){post.iu15Pending=null;if(!iu15NoID1()){STATE.status='허수 3행 · IU35 현실 재시도';STATE.note='현실 보상은 갱신됐지만 현재 현실의 ID1 기록이 0이 아님 · 자동 구매 차단 후 재시도';return true;}STATE.status='허수 3행 · IU35 현실 확인 완료';STATE.note='최근 현실 보상 갱신 및 ID1 미보유 확인';return false;}if(pending.failed===true){STATE.status='허수 3행 · IU35 확인 대기';STATE.note='최근 현실 보상 기록이 갱신되지 않아 추가 현실을 멈췄습니다 · 진단 확인';return true;}if(Date.now()-pending.at>=30000){pending.failed=true;STATE.status='허수 3행 · IU35 현실 확인 실패';STATE.note='30초 내 최근 현실 보상 갱신을 확인하지 못해 추가 현실을 멈췄습니다';return true;}STATE.status='허수 3행 · IU35 현실 완료 확인';STATE.note='ID1 없는 현실 요청 후 최근 보상 갱신 확인 중 '+Math.floor((Date.now()-pending.at)/1000)+'/30초';return true;}
    function requestIU15Reality(){if(win.GlyphSelection?.active===true){STATE.status='허수 3행 · IU35 글리프 선택 대기';STATE.note='열린 글리프 선택을 마친 뒤 ID1 없는 현실을 요청합니다';return;}if(win.isRealityAvailable?.()!==true){STATE.status='허수 3행 · IU35 현실 준비';STATE.note='IU35 게임 잠금 미리 설정 · ID1 자동 구매기 OFF · 현실 완료 조건 대기';return;}const upcoming=win.GlyphSelection?.upcomingGlyphs;if(!Array.isArray(upcoming)||upcoming.length===0){STATE.status='허수 3행 · IU35 글리프 후보 대기';STATE.note='현실 보상 글리프 후보가 준비되지 않아 현실을 실행하지 않았습니다';return;}const glyphIndex=upcoming.findIndex(g=>g&&typeof g==='object');if(glyphIndex<0){STATE.status='허수 3행 · IU35 글리프 후보 대기';STATE.note='선택 가능한 현실 글리프 후보가 없어 현실을 실행하지 않았습니다';return;}const reward=recentReward();if(!reward)throw Error('IU35 현실 보상 기록 API 확인 필요');requireAPI(win,'processManualReality');post.iu15Pending={at:Date.now(),reward,failed:false};try{perf1.invoke('manualRealityRequest',()=>win.processManualReality(false,glyphIndex));}catch(e){post.iu15Pending=null;throw e;}STATE.status='허수 3행 · IU35 현실 요청';STATE.note='IU35 게임 잠금 미리 설정 · 제1 무한 차원을 보유했던 현실 종료 후 새 현실 확인';}
    function handleIU15(u){if(u.isBought===true||u.isAvailableForPurchase===true){releaseIU15Lock();releaseHold(iu15IDBuyer(),'isActive');return false;}holdIU15Automation();if(!ensureIU15Lock(u)){STATE.status='허수 3행 · IU35 잠금 준비';STATE.note='게임 잠금 설정 대기';return true;}if(waitForIU15Reality())return true;let noID1=iu15NoID1();if(!noID1){requestIU15Reality();return true;}if(u.isPossible!==true){STATE.status='허수 3행 · IU35 조건 준비';STATE.note='ID1 미보유는 확인됨 · IU35 선행 조건 판정 대기';return true;}if(u.isLockingMechanics!==true)throw Error('IU35 ID 구매 잠금 동작 확인 실패');releaseHold(iu15IDBuyer(),'isActive');if(typeof win.maxAll==='function')win.maxAll();STATE.status='허수 3행 · IU35 반물질 조건';STATE.note='게임 IU35 잠금으로 ID 구매 차단 · 반물질 '+fmtDec(win.player.antimatter)+' / 1e1500000000000 도달 대기';return true;}
    function extras(){
        safe('테서랙트',buyTesseracts);
        if(Date.now()-STATE.lastBuy<CONFIG.buyInterval)return;STATE.lastBuy=Date.now();
        safe('허수 업그레이드',()=>{for(let i=0;i<5;i++)buy(win.ImaginaryUpgrades);});
        safe('무한 업그레이드 충전',()=>{if(!win.Ra.unlocks.chargedInfinityUpgrades.isUnlocked)return;
            for(const k of ['buy10Mult','galaxyBoost','dimboostMult','dim18mult','dim36mult','dim27mult','dim45mult','resetBoost','totalTimeMult','thisInfinityTimeMult','unspentIPMult','ipGen']){
                if(getNum(win.Ra.chargesLeft)<=0)break;const u=win.InfinityUpgrade?.[k];if(u?.canCharge===true)u.purchase();
            }
        });
        safe('블랙홀 위력',()=>{if(win.Ra.unlocks.blackHolePowerAutobuyers.isUnlocked!==true)return;
            const all=typeof win.BlackHole==='function'?[win.BlackHole(1),win.BlackHole(2)]:win.BlackHoles?.list||[];for(const b of all){const u=b?.powerUpgrade;if(b?.isUnlocked===true&&u?.isAffordable===true&&typeof u.purchase==='function')u.purchase();}
        });
    }
    function purchase(s){if(s?.isBought===false&&s.canBeBought===true)s.purchase(true);}
    function progress(focus){
        const T=win.TimeStudy,p=win.player; if(!T||!win.TimeStudyTree)throw Error('시간 연구 API 없음');
        const tree=new win.TimeStudyTree(TREE);win.TimeStudyTree.commitToGameState(tree.purchasedStudies);
        purchase(T.dilation);if(typeof T.timeDimension==='function')for(let i=5;i<=8;i++)purchase(T.timeDimension(i));
        // Ra V6+ Triads: normal API only; available ST and study prerequisites are respected.
        if(win.Ra.canBuyTriad===true&&typeof T.triad==='function')for(let i=1;i<=4;i++)safe('삼원 연구 '+i,()=>purchase(T.triad(i)));
        for(const group of [win.DilationUpgrade,win.RealityUpgrade,win.Perk])buy(group);
        // Prefer regular Eternities for EP. If a manual dilation was left running, exit normally.
        if(p.dilation.active===true&&win.Player?.canEternity===true){act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})));return;}
        if(win.Player?.canEternity===true&&typeof win.gainedEternityPoints==='function'){
            const g=getExp(win.gainedEternityPoints()),e=getExp(p.eternityPoints);if(g>e+1 && (focus==='teresa'||focus==='effarig'||e<4000))act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)));
        }
    }
    const BASE_TYPES=['power','infinity','replication','time','dilation','effarig'];
    const ALC_TARGET=25000;
    const ALC_CAP_MIN_MS=3000;
    const POST_SAC_MIN_MS=5000;
    const LAITELA_DIFFICULTY_GOAL=8;
    const SINGULARITY_CONDENSE_LIMIT=3;
    const SINGULARITY_MIN_CONDENSE_SECONDS=0.1;
    const SINGULARITY_MAX_CONDENSE_SECONDS=2;
    const ANNIHILATION_TARGET_MULTIPLIER=2e9;
    const ANNIHILATION_STEP_GAIN=1e8;
    const post={baseline:null,observedCount:null,clock:null,pending:null,glyphWeightPending:null,cycles:0,stage:'대기',goal:null,lastGoal:null,ready:false,hardStarted:false,negativeOwned:false,previousNegative:null,previousPause:null,previousPulse:null,laitelaInitialized:false,laitelaRuns:0,laitelaRunActive:false,singularityCondenses:0,glyphWeightOverride:false,glyphWeightLastFail:0,iu15Pending:null,iu15LockOwned:false,iuRun:null,iu42Boosted:false,iu42WaitSince:null};
    const hardCounts=()=>win.player.celestials.v.runUnlocks.slice(6,9).map(getNum);
    const hardComplete=()=>hardCounts().length===3&&hardCounts().every(n=>n>=5);
    const realityFull=()=>{const r=win.AlchemyResource?.reality;const cap=getNum(r?.cap),amount=getNum(r?.amount);return Number.isFinite(cap)&&cap>=ALC_TARGET&&amount>=cap;};
    const raReady=()=>PETS.every(k=>level(k)>=target())&&baseCapsReady()&&hasY()&&ySac()&&hasPerfectEffarig()&&effarigSacDone()&&reserve().every(x=>x.have>=x.need);
    const sacValue=t=>getExp(win.player.reality.glyphs.sac[t]);
    let checkpointKey=null,lastCheckpoint='',iu15OwnershipKey=null;
    // A native save may lag the auxiliary checkpoint after a crash. Only adopt an owned IU55 run when native prerequisites agree.
    function verifiedIU55Resume(saved){
        return saved?.iuRun?.id===25&&saved.ready===true&&saved.hardStarted===true&&saved.laitelaInitialized===true&&
            Number.isSafeInteger(saved.cycles)&&saved.cycles>0&&hardComplete()&&win.Laitela?.isRunning===true&&
            win.Laitela?.maxAllowedDimension===0&&win.Laitela?.isFullyDestabilized===true&&iuFinalGlyphs(25)&&
            [11,12,13,14,15,22,23,24].every(id=>imaginaryUpgrade(id).isBought===true)&&
            ['Teresa','Effarig','Enslaved','V','Ra','Alpha'].every(k=>win[k]?.isRunning===false)&&
            win.Pelle?.isDoomed===false&&win.player.disablePostReality===false;
    }
    function loadPostCheckpoint(){
        const r=win.player.records;const created=getNum(r?.gameCreatedTime),completed=getNum(r?.fullGameCompletions);
        if(!Number.isSafeInteger(created)||created<=0||!Number.isSafeInteger(completed)||completed<0)return;
        const endgames=getNum(win.player.endgames);
        if(!Number.isSafeInteger(endgames)||endgames<0)return;
        const key='AD-Endgame-3.32-post:'+created+':'+completed+':'+endgames;
        if(checkpointKey===key)return;
        checkpointKey=key;iu15OwnershipKey=key+':iu15-lock-owned';lastCheckpoint='';Object.assign(post,{baseline:null,cycles:0,ready:false,hardStarted:false,stage:'대기',lastGoal:null,lastObserved:undefined,laitelaInitialized:false,laitelaRuns:0,laitelaRunActive:false,singularityCondenses:0,glyphWeightPending:null,iu15Pending:null,iu15LockOwned:false,iuRun:null,iu42Boosted:false,iu42WaitSince:null});
        try{if(localStorage.getItem(iu15OwnershipKey)==='1'){if(imaginaryUpgrade(15).hasPlayerLock===true)post.iu15LockOwned=true;else localStorage.removeItem(iu15OwnershipKey);}}catch(e){STATE.warnings.iu15Lock='IU35 잠금 소유 상태 확인 실패';post.iu15LockOwned=false;}resetPostClock();
        try{const raw=localStorage.getItem(key);if(!raw)return;const saved=JSON.parse(raw);const baseline=Object.fromEntries(BASE_TYPES.map(t=>[t,Number(saved.baseline?.[t])]));const current=getNum(win.player.realities);
            if(!Number.isFinite(saved.count)||!Number.isFinite(current)||Object.values(baseline).some(Number.isNaN)||BASE_TYPES.some(t=>sacValue(t)<baseline[t]))return;
            if(saved.count>current&&!verifiedIU55Resume(saved))return;
            post.baseline=baseline;post.cycles=Number.isSafeInteger(saved.cycles)&&saved.cycles>=0?saved.cycles:0;post.ready=saved.ready===true&&post.cycles>0&&!missingSac().length;post.hardStarted=post.ready&&saved.hardStarted===true;post.laitelaInitialized=saved.laitelaInitialized===true;post.laitelaRuns=Number.isSafeInteger(saved.laitelaRuns)&&saved.laitelaRuns>=0?saved.laitelaRuns:0;post.laitelaRunActive=saved.laitelaRunActive===true;post.singularityCondenses=Number.isSafeInteger(saved.singularityCondenses)&&saved.singularityCondenses>=0&&saved.singularityCondenses<=SINGULARITY_CONDENSE_LIMIT?saved.singularityCondenses:0;post.stage=post.ready?'강화 V 준비':'희생 갱신 (최소 5초)';post.lastObserved=current;
            post.iu42Boosted=saved.iu42Boosted===true;post.iu42WaitSince=null;
            const challenge=saved.iuRun;
            if(challenge&&[22,23,24,25].includes(challenge.id)&&post.laitelaInitialized&&post.hardStarted){
                const b=challenge.negativeBefore;
                post.iuRun={id:challenge.id,negativeBefore:challenge.id===24&&b&&typeof b.paused==='boolean'&&typeof b.pulse==='boolean'&&typeof b.factor==='number'&&Number.isFinite(b.factor)&&b.factor>0?b:null};
            }
        }catch(e){STATE.warnings.checkpoint='진행 보조 기록 읽기 실패: 게임 상태로 재판정';}
    }
    function savePostCheckpoint(){if(!checkpointKey||!post.baseline)return;try{const count=getNum(win.player.realities);if(!Number.isFinite(count))return;const record=JSON.stringify({count,baseline:Object.fromEntries(BASE_TYPES.map(t=>[t,String(post.baseline[t])])),cycles:post.cycles,ready:post.ready,hardStarted:post.hardStarted,laitelaInitialized:post.laitelaInitialized,laitelaRuns:post.laitelaRuns,laitelaRunActive:post.laitelaRunActive,singularityCondenses:post.singularityCondenses,iuRun:post.iuRun,iu42Boosted:post.iu42Boosted});if(record!==lastCheckpoint){localStorage.setItem(checkpointKey,record);lastCheckpoint=record;}}catch(e){STATE.warnings.checkpoint='보조 기록 저장 실패: 게임 기록은 그대로 유지';}}
    const sacDone=t=>sacValue(t)>=100||(post.baseline!==null&&sacValue(t)>post.baseline[t]);
    const missingSac=()=>BASE_TYPES.filter(t=>!sacDone(t));
    function postInfo(){return {...post,rewardRef:undefined,pending:post.pending?.at??null,glyphWeightPending:post.glyphWeightPending?{at:post.glyphWeightPending.at,level:fmtDec(post.glyphWeightPending.level)}:null,iu15Pending:post.iu15Pending?{at:post.iu15Pending.at,elapsedMs:Date.now()-post.iu15Pending.at,failed:post.iu15Pending.failed===true}:null,checkpointAvailable:checkpointKey!==null,baseline:post.baseline&&Object.fromEntries(BASE_TYPES.map(t=>[t,String(post.baseline[t])])),missing:missingSac(),sacrifice:BASE_TYPES.map(t=>({type:t,value:fmtDec(win.player.reality.glyphs.sac[t]),done:sacDone(t)})),hardCounts:hardCounts(),realityFull:realityFull(),elapsedMs:post.elapsedMs??0,actualRealityMs:realAge(),recentRewardMs:getNum(recentReward()?.[1]),glyphs:letters(active()),maxGlyphs:String(win.player.requirementChecks?.reality?.maxGlyphs),slowestBH:String(win.player.requirementChecks?.reality?.slowestBH),negative:win.BlackHoles?.areNegative,tt:fmtDec(win.Currency?.timeTheorems?.value),laitela:{runs:post.laitelaRuns,targetDifficulty:LAITELA_DIFFICULTY_GOAL,runActive:post.laitelaRunActive,difficultyTier:getNum(win.Laitela?.difficultyTier),maxAllowedDimension:getNum(win.Laitela?.maxAllowedDimension),fullyDestabilized:win.Laitela?.isFullyDestabilized===true,entropy:fmtDec(win.player.celestials?.laitela?.entropy),unlockedDimensions:(win.DarkMatterDimensions?.all||[]).filter(d=>d?.isUnlocked===true).length,singularityCondenses:post.singularityCondenses,singularityCondenseLimit:SINGULARITY_CONDENSE_LIMIT}};}
    // Recent reality entries are replaced by the native reward path. The count may grow passively.
    const recentReward=()=>win.player.records?.recentRealities?.[0];
    function realAge(){const n=getNum(win.player.records?.thisReality?.realTime);if(!Number.isFinite(n)||n<0)throw Error('실제 현실 경과 시간 API 확인 필요');return n;}
    function resetPostClock(){post.observedCount=null;post.clock=null;post.pending=null;post.rewardRef=null;post.lastAge=null;post.elapsedMs=0;}
    function observeSlowRun(state,now,minMs){
        const age=realAge(), reward=recentReward();
        if(!reward)throw Error('최근 현실 보상 기록 API 확인 필요');
        const newReward=state.rewardRef!=null&&state.rewardRef!==reward;
        const reset=state.lastAge!=null&&age<state.lastAge;
        if(state.clock==null||newReward||reset)state.clock=now;
        state.rewardRef=reward;state.lastAge=age;
        const duration=Math.max(0,Math.min(age,now-state.clock));state.elapsedMs=duration;
        return {age,reward,newReward,reset,duration,eligible:duration>=minMs};
    }
    function confirmSlowReward(state,now,minMs){
        if(state.pending==null)return false;
        const reward=recentReward();
        if(reward&&reward!==state.pending.reward){
            const rewardMs=getNum(reward[1]);
            state.pending=null;state.clock=now;state.rewardRef=reward;state.lastAge=realAge();state.elapsedMs=0;
            return Number.isFinite(rewardMs)&&rewardMs>=minMs;
        }
        if(now-state.pending.at>15000)throw Error('현실 보상 완료 기록 미갱신: 진단 확인');
        return false;
    }
    function releaseNegative(){if(!post.negativeOwned)return;const p=win.player;try{p.blackHoleNegative=post.previousNegative;if(win.BlackHoles.arePaused!==post.previousPause)win.BlackHoles.togglePause();p.celestials.enslaved.isAutoReleasing=post.previousPulse;}finally{post.negativeOwned=false;}}
    function configureNegative(divisorExp=300){const p=win.player,B=win.BlackHoles;if(!B?.arePermanent||win.V?.isFlipped!==true)throw Error('강화 V 블랙홀 역전 해금 확인 필요');if(typeof p.blackHoleNegative!=='number')throw Error('블랙홀 역전 설정 타입 확인 필요');if(!post.negativeOwned){post.previousNegative=p.blackHoleNegative;post.previousPause=B.arePaused;post.previousPulse=p.celestials.enslaved.isAutoReleasing;post.negativeOwned=true;}p.celestials.enslaved.isAutoReleasing=false;p.celestials.enslaved.isStoring=false;p.celestials.enslaved.isStoringReal=false;const factor=Math.pow(10,-divisorExp);p.blackHoleNegative=win.V.isRunning&&B.areNegative?Math.min(p.blackHoleNegative,factor):factor;if(!B.arePaused)B.togglePause();if(B.areNegative!==true)throw Error('블랙홀 역전 실패');}
    function postSacTick(){
        stopCapAutomator();post.stage='희생 갱신 (최소 5초)';STATE.status='연금술 완료 · 글리프 희생 갱신';
        const p=win.player, H=win.GlyphSacrificeHandler, G=win.Glyphs, now=Date.now();
        if(!post.baseline){post.baseline=Object.fromEntries(BASE_TYPES.map(t=>[t,sacValue(t)]));if(Object.values(post.baseline).some(Number.isNaN))throw Error('희생 기준값 확인 필요');resetPostClock();}
        if(!missingSac().length&&post.cycles>0){post.ready=true;resetPostClock();STATE.note='6종 희생 갱신/효과 상한 확인';return true;}
        // Disable native cleanup during targeted sacrifice so a generated reward is not refined first.
        hold(p.reality,'autoAutoClean',false);
        const trash=win.AUTO_GLYPH_REJECT?.SACRIFICE;if(trash!==undefined)hold(p.reality.glyphs.filter,'trash',trash);
        for(const r of win.AlchemyReactions.all)if(r)r.isActive=false;
        const combo='ERRRD';if(!comboMatch(combo)){if(!equip(combo))return false;resetPostClock();hold(p.reality,'autoAutoClean',false);}
        if(confirmSlowReward(post,now,POST_SAC_MIN_MS))post.cycles++;
        const timer=observeSlowRun(post,now,POST_SAC_MIN_MS);
        const duration=timer.duration;STATE.note='고속 OFF | 현실 유지 '+(duration/1000).toFixed(1)+' / 5.0초 | 미갱신 '+missingSac().join(', ')+' | 현실 '+post.cycles+'회';
        if(post.pending!==null)return false;
        // Wait for an actual five-second reward run before sacrificing. Existing extras are also eligible thereafter.
        if(post.cycles>0&&now-Math.max(cleanStats.lastSac,alc.lastSac)>=2000){
            const candidates=extraGlyphs().filter(g=>missingSac().includes(g.type)).sort((a,b)=>cmp(sacValue(a.type),sacValue(b.type))||score(a,b));
            if(candidates.length&&H?.canSacrifice===true){const g=candidates[0];requireAPI(H,'sacrificeGlyph');const old=sacValue(g.type);H.sacrificeGlyph(g,true);alc.lastSac=cleanStats.lastSac=now;if(!inv().includes(g)){cleanStats.sacrificed++;cleanStats.last='갱신 희생 '+g.type;if(!(sacValue(g.type)>old)&&sacValue(g.type)<100)STATE.warnings.sac='희생량 증가 없음: 더 높은 글리프 필요';}return false;}
        }
        cleanupExtras(missingSac());
        if(win.isRealityAvailable?.()!==true){progress('effarig');purchase(win.TimeStudy.reality);return false;}
        if(duration<POST_SAC_MIN_MS||win.GlyphSelection?.active===true)return false;
        if(!waitGlyphSpace(1)){STATE.note+=' | 보상 공간 확보 대기';return false;}
        const choices=win.GlyphSelection?.upcomingGlyphs;if(!Array.isArray(choices)||!choices.length)throw Error('희생 파밍 현실 보상 후보 확인 필요');
        const missing=missingSac();const selection=choices.map((g,i)=>({g,i})).filter(x=>x.g&&BASE_TYPES.includes(x.g.type)).sort((a,b)=>Number(missing.includes(b.g.type))-Number(missing.includes(a.g.type))||cmp(sacValue(a.g.type),sacValue(b.g.type))||score(a.g,b.g))[0];
        if(!selection)throw Error('희생용 보상 후보 없음');
        requireAPI(win,'processManualReality');post.pending={at:now,reward:recentReward()};perf1.invoke('manualRealityRequest',()=>win.processManualReality(false,selection.i));
        if(confirmSlowReward(post,Date.now(),POST_SAC_MIN_MS))post.cycles++;
        return false;
    }
    function hardGoal(){const a=hardCounts();if(a.length!==3||a.some(x=>!Number.isFinite(x)))throw Error('강화 V 완료 기록 확인 실패');if(a[0]<5)return {id:6,name:'글리프를 위한 진혼곡',combo:'CCCCC',tier:5};if(a[1]<5)return {id:7,name:'목적지 이후',combo:'ERRPT',tier:5};if(a[2]<5)return {id:8,name:'셔터 글리프',combo:'YERRR',tier:5};return null;}
    function hardMatches(combo){return active().map(g=>g.type==='cursed'?'C':Object.keys(TYPES).find(k=>TYPES[k]===g.type)||'?').sort().join('')===combo.split('').sort().join('');}
    function hardEquip(combo){
        const G=win.Glyphs,need=combo.split('').filter(c=>c==='C').length;
        if(win.V.isRunning)throw Error('강화 V 글리프 변경은 현실 밖에서만 가능');
        if(win.player.reality.glyphs.active.some(g=>g?.type==='companion'))throw Error('동반자 글리프 수동 해제 필요');
        if(getNum(G.activeSlotCount)<combo.length)throw Error('강화 V 글리프 슬롯 부족');
        if(hardMatches(combo))return true;
        const missing=Math.max(0,need-pool().filter(g=>g.type==='cursed').length);
        const required=missing+active().length+1;
        if(!waitGlyphSpace(required)){STATE.note+='\n인벤토리 정리 중: 빈 슬롯 '+getNum(G.freeInventorySpace)+' / '+required+' · 여분 '+extraGlyphs().length+'개';return false;}
        for(let i=0;i<missing;i++){
            if(getNum(G.freeInventorySpace)<1)return false;
            const before=pool().filter(g=>g.type==='cursed').length;
            requireAPI(G,'giveCursedGlyph');G.giveCursedGlyph();
            if(pool().filter(g=>g.type==='cursed').length<=before){STATE.note+='\n저주받은 글리프 생성 미확인: 인벤토리 진단 필요';return false;}
        }
        const chosen=[];
        for(const c of combo){const t=c==='C'?'cursed':TYPES[c],g=pool().filter(g=>g.type===t&&!chosen.includes(g)).sort(t==='effarig'?erank:score)[0];if(!g)throw Error('강화 V 글리프 부족: '+c);chosen.push(g);}
        if(!waitGlyphSpace(active().length))return false;
        G.unequipAll(true);if(active().length)throw Error('글리프 해제 실패');
        chosen.forEach((g,i)=>G.equip(g,i));if(!hardMatches(combo))throw Error('강화 V 글리프 검증 실패');syncGlyphCleanup();return true;
    }
    function hardExit(){stopCapAutomator();requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));if(win.V.isRunning)throw Error('강화 V 정상 종료 실패');releaseNegative();}
    function timeStudy(id){if(typeof win.TimeStudy!=='function')throw Error('시간 연구 API 없음');const s=win.TimeStudy(id);if(typeof s?.isBought!=='boolean')throw Error('TS'+id+' 상태 API 확인 필요');return s;}
    function imaginaryUpgrade(id){const u=typeof win.ImaginaryUpgrade==='function'?win.ImaginaryUpgrade(id):(win.ImaginaryUpgrades?.all||[]).find(x=>getNum(x?.id)===id);if(typeof u?.isBought!=='boolean')throw Error('허수 업그레이드 '+id+' 상태 API 확인 필요');return u;}
    const IU_NAMES={11:'간섭의 의혹',12:'환상의 결과',13:'정보의 덧없음',14:'침입의 환상',15:'이상의 조작',16:'질량 없는 운동량',17:'카이랄 진동',18:'차원 대칭',19:'결정론적 복사',20:'진공 가속',21:'실존 제거',22:'완전 종결',23:'평면 정화',24:'절대 무효화',25:'편재하는 소멸',26:'특이점 비축',27:'긴급한 멸종',28:'연금술적 소멸',29:'은하 학살',30:'시작의 개시'};
    function imaginaryRequirement(u){try{const r=typeof u?.requirement==='function'?u.requirement():u?.requirement;return String(r||'조건 API 확인 필요').replace(/\s+/g,' ').trim();}catch(e){return '조건 API 확인 필요';}}
    function iuDisplayId(id){const n=getNum(id);return Number.isSafeInteger(n)&&n>=1&&n<=30?10*(Math.floor((n-1)/5)+1)+(n-1)%5+1:n;}
    function imaginaryLine(u){const name=IU_NAMES[u.id]||String(u.name||'');const state=u.canBeBought===true?'조건 충족 · iM 구매 가능':u.isAvailableForPurchase===true?'조건 충족 · iM 구매 대기':imaginaryRequirement(u);return 'IU'+iuDisplayId(u.id)+' '+name+': '+state;}
    function imaginarySummary(ids,limit=5){return ids.map(id=>{try{return imaginaryUpgrade(id);}catch(e){return null;}}).filter(u=>u&&u.isBought!==true).slice(0,limit).map(imaginaryLine);}
    function row3Summary(row){return row.filter(u=>u.isBought!==true).map(imaginaryLine).join('\n');}
    function imaginaryPurchaseStatus(){const all=(win.ImaginaryUpgrades?.all||[]).filter(u=>step1IUAllowed(u)&&typeof u.isBought==='boolean').sort((a,b)=>getNum(a.id)-getNum(b.id)),pending=all.filter(u=>u.isBought!==true),available=pending.filter(u=>u.canBeBought===true);return {bought:all.length-pending.length,total:all.length,pending:pending.length,available:available.length,availableItems:available.slice(0,3),next:pending[0]||null};}
    function laitelaFullyDestabilized(){const L=win.Laitela,max=getNum(L?.maxAllowedDimension);return L?.isFullyDestabilized===true||(Number.isFinite(max)&&max<=0);}
    function laitelaUpgradeStatus(){const u=imaginaryPurchaseStatus(),lines=u.availableItems.map(imaginaryLine),next=u.next?imaginaryLine(u.next):'모두 구매 완료';const iu19=imaginaryUpgrade(19),n=getNum(win.player.requirementChecks?.reality?.maxStudies);return '허수 업그레이드 '+u.bought+'/'+u.total+' · 구매 가능 '+u.available+(lines.length?'\n구매 대상: '+lines.join('\n'):'\n다음 조건: '+next)+(iu19.isBought===true?'':'\nIU44 시간 연구 '+(Number.isFinite(n)?n:'?')+'/8 · continuum '+fmtDec(win.Tickspeed?.continuumValue)+' / 3.85e6');}
    function readLaitelaAnnihilationInfo(){
        const L=win.Laitela,data=win.player?.auto?.annihilation,current=getNum(L?.darkMatterMult);
        if(!data||typeof data.multiplier!=='number'||typeof data.isActive!=='boolean'||!Number.isFinite(current)||current<0)return {available:false,active:false,current,target:ANNIHILATION_TARGET_MULTIPLIER};
        const remaining=ANNIHILATION_TARGET_MULTIPLIER-current;
        return {available:true,active:data.isActive,current,target:ANNIHILATION_TARGET_MULTIPLIER,remaining:Math.max(0,remaining),threshold:data.multiplier,reached:remaining<=0,data};
    }
    function setLaitelaAnnihilationTarget(){
        const info=readLaitelaAnnihilationInfo();if(!info.available)return info;
        if(info.reached){info.disabled=info.active;if(info.active)info.data.isActive=false;info.active=info.data.isActive;return info;}
        info.threshold=Math.max(1,Math.min(ANNIHILATION_STEP_GAIN,info.remaining));
        info.data.multiplier=info.threshold;
        if(info.data.multiplier!==info.threshold)return {...info,available:false};
        return info;
    }
    function laitelaAnnihilationStatus(info){
        if(!info?.available)return '자동 소멸 기준 API 확인 불가 · 현재 설정 유지';
        const current=fmtDec(info.current),target=fmtDec(info.target);
        if(info.reached)return '자동 소멸 '+(info.active?'OFF 전환':'OFF')+' · 목표 배율 ×'+target+' 도달 (현재 ×'+current+')';
        return '자동 소멸 '+(info.active?'ON':'OFF')+' · 총 배율 목표 ×'+target+' (현재 ×'+current+') · 다음 소멸 추가 기준 +'+fmtDec(info.threshold)+' / 남은 추가량 +'+fmtDec(info.remaining);
    }
    function leavePostReality(){requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));}
    function handleRow3Reality(){
        const row=[11,12,13,14,15].map(imaginaryUpgrade),u13=row[2],u14=row[3],u15=row[4];
        for(const u of row)if(u.isBought!==true&&u.canBeBought===true)u.purchase();
        if(win.Enslaved?.isRunning===true){
            post.stage='허수 3행 · 이름없는 현실';
            if(u13.isAvailableForPurchase===true){if(u13.canBeBought===true)u13.purchase();if(u13.isBought===true||u13.isAvailableForPurchase===true){leavePostReality();STATE.status='허수 3행 · 이름없는 현실 종료';STATE.note='IU33 조건 등록 완료 | 일반 현실로 복귀';return true;}}
            if(typeof win.maxAll==='function')win.maxAll();STATE.status='허수 3행 · 이름없는 현실';STATE.note=imaginaryRequirement(u13)+' | 투영 RM '+fmtDec(win.MachineHandler?.uncappedRM)+' | 조건 대기';return true;
        }
        if(win.EternityChallenge?.(5)?.isRunning===true){
            post.stage='허수 3행 · EC5';syncAutoEC();hold(win.Autobuyer?.bigCrunch,'isActive',false);hold(win.Autobuyer?.eternity,'isActive',false);
            if(u14.isAvailableForPurchase===true){if(u14.canBeBought===true)u14.purchase();if(u14.isBought===true||u14.isAvailableForPurchase===true){win.EternityChallenge(5).exit(false);syncAutoEC();releaseHold(win.Autobuyer?.bigCrunch,'isActive');releaseHold(win.Autobuyer?.eternity,'isActive');STATE.status='허수 3행 · EC5 종료';STATE.note='IU34 조건 등록 완료 | 일반 현실로 복귀';return true;}}
            if(typeof win.maxAll==='function')win.maxAll();STATE.status='허수 3행 · EC5';STATE.note=imaginaryRequirement(u14)+' | 현재 tickspeed/s '+fmtDec(win.Tickspeed?.perSecond);return true;
        }
        const u12=row[1];
        if(u12.isBought!==true&&u12.isAvailableForPurchase!==true){
            const levelNow=getNum(win.gainedGlyphLevel?.().actualLevel);
            if(post.glyphWeightLastFail&&Date.now()-post.glyphWeightLastFail<15000){STATE.status='허수 3행 · IU32 글리프 준비';STATE.note='EP 100 수동 예상 GL '+fmtDec(levelNow)+' / 9,000 | 15초 후 재확인';return true;}
            if(Date.now()-STATE.lastAction<1000){STATE.status='허수 3행 · IU32 글리프 준비';STATE.note='EP 가중치 100 예상 GL '+fmtDec(levelNow)+' 현실 준비';return true;}
            STATE.status='허수 3행 · IU32 글리프 조건';STATE.note='이번 현실에서 EP 가중치 100 · 자동 조절 OFF → GL 9,000 이상 생성 후 실제 보상 확인';
            if(win.GlyphSelection?.active===true){STATE.status='허수 3행 · IU32 글리프 선택 대기';STATE.note='열린 글리프 선택을 마친 뒤 실제 현실 보상을 진행합니다';return true;}
            if(win.isRealityAvailable?.()!==true){STATE.note='EP 100 글리프 레벨 조건 충족 대기 | 현실 완료 API가 아직 준비되지 않음';return true;}
            act(()=>{
                setManualGlyphWeight100();
                const fixedLevel=getNum(win.gainedGlyphLevel?.().actualLevel);
                if(!Number.isFinite(fixedLevel)||fixedLevel<9000){post.glyphWeightLastFail=Date.now();STATE.note='EP 100 수동 가중치 적용 후 GL '+fmtDec(fixedLevel)+' / 9,000 | 현실 미실행, 자동 조절 복구';restoreGlyphAutoAdjust();return;}
                const upcoming=win.GlyphSelection?.upcomingGlyphs;
                if(!Array.isArray(upcoming)||upcoming.length===0)throw Error('IU32 현실 보상 후보 확인 필요');
                const glyphIndex=upcoming.findIndex(g=>g&&typeof g==='object');
                if(glyphIndex<0)throw Error('IU32 현실 글리프 선택 인덱스 확인 필요');
                requireAPI(win,'processManualReality');
                const pending={at:Date.now(),reward:recentReward(),age:realAge(),level:fixedLevel};
                post.glyphWeightPending=pending;post.glyphWeightLastFail=0;
                perf1.invoke('manualRealityRequest',()=>win.processManualReality(false,glyphIndex));
                STATE.status='허수 3행 · IU32 현실 완료 확인';
                STATE.note='EP 100 · 예상 GL '+fmtDec(fixedLevel)+' | 실제 현실 보상 및 글리프 생성 확인 중';
            },1000);return true;
        }
        const u13NeedsRun=u13.isBought!==true&&u13.isAvailableForPurchase!==true;
        if(u13NeedsRun&&win.Enslaved?.isRunning!==true){
            if(win.Enslaved?.isCompleted!==true||win.Enslaved?.isUnlocked!==true){STATE.status='허수 3행 · IU33 대기';STATE.note=imaginaryRequirement(u13);return true;}
            if(['Teresa','Effarig','Laitela','V','Ra','Alpha'].some(k=>win[k]?.isRunning===true)){STATE.status='허수 3행 · 이름없는 현실 준비';STATE.note='현재 셀레스티얼 현실 종료 후 IU13을 시도합니다';return true;}
            post.stage='허수 3행 · 이름없는 현실';STATE.status=post.stage;STATE.note=imaginaryRequirement(u13);
            if(Date.now()-STATE.lastAction>=1000)act(()=>{requireAPI(win.Enslaved,'initializeRun');win.Enslaved.initializeRun();if(win.Enslaved.isRunning!==true)throw Error('이름없는 자 현실 진입 실패');},1000);return true;
        }
        const u14NeedsRun=u14.isBought!==true&&u14.isAvailableForPurchase!==true;
        if(u14NeedsRun){
            const ec=win.EternityChallenge(5),study=win.TimeStudy.eternityChallenge(5);
            if(study.isBought!==true&&study.canBeBought===true)study.purchase(true);
            if(ec.isUnlocked!==true){if(typeof win.TimeTheorems?.buyMax==='function')win.TimeTheorems.buyMax(true);STATE.status='허수 3행 · IU34 준비';STATE.note=imaginaryRequirement(u14)+' | EC5 연구 '+(study.isBought?'구매됨':'대기');return true;}
            post.stage='허수 3행 · EC5';STATE.status=post.stage;STATE.note=imaginaryRequirement(u14);
            if(Date.now()-STATE.lastAction>=1000)act(()=>{syncAutoEC(5);hold(win.Autobuyer?.bigCrunch,'isActive',false);hold(win.Autobuyer?.eternity,'isActive',false);if(ec.start(true)!==true&&!ec.isRunning)throw Error('EC5 진입 실패');},1000);return true;
        }
        if(row[0].isBought!==true&&row[0].isAvailableForPurchase!==true&&Number.isFinite(getNum(win.player.celestials.effarig.relicShards))&&getNum(win.player.celestials.effarig.relicShards)>=1e90){
            STATE.status='허수 3행 · IU31 확인';STATE.note='1e90 Relic Shards 도달 | 현실 완료 후 IU31 조건 판정';
            if(Date.now()-STATE.lastAction>=1000)act(leavePostReality,1000);return true;
        }
        if(row.slice(0,4).every(u=>u.isBought===true)&&handleIU15(u15))return true;
        const count=row.filter(u=>u.isBought===true).length;
        if(count<5){buyImaginaryBatch();const pending=row.find(u=>u.isBought!==true);STATE.status='강화 V 완료 · 허수 업그레이드 3행';const levelNow=getNum(win.gainedGlyphLevel?.().actualLevel);STATE.note='3행 '+count+'/5 | '+(pending?'다음: IU'+iuDisplayId(pending.id)+' '+(IU_NAMES[pending.id]||'')+'\n'+row3Summary(row):'구매 대기')+(u12.isBought!==true&&u12.isAvailableForPurchase!==true?'\n수동 EP100 예상 GL '+fmtDec(levelNow)+' / 9,000':'');return true;}
        return false;
    }
    function buyImaginaryBatch(){if(Date.now()-STATE.lastBuy<CONFIG.buyInterval)return 0;STATE.lastBuy=Date.now();const all=(win.ImaginaryUpgrades?.all||[]).filter(u=>step1IUAllowed(u)&&typeof u.isBought==='boolean'&&typeof u.purchase==='function');let bought=0;for(let pass=0;pass<=all.length;pass++){let changed=false;for(const u of all){if(u.isBought!==true&&u.canBeBought===true){u.purchase();if(u.isBought===true){bought++;changed=true;}}}if(!changed)break;}return bought;}
    function finishGlyphWeightReality(){
        const pending=post.glyphWeightPending;if(!pending)return false;
        const reward=recentReward();
        const completed=pending.reward!=null&&reward!==pending.reward;
        if(completed){
            const u12=imaginaryUpgrade(12),available=u12.isBought===true||u12.isAvailableForPurchase===true;
            post.glyphWeightPending=null;restoreGlyphAutoAdjust();
            if(available){post.glyphWeightLastFail=0;STATE.status='허수 3행 · IU32 현실 확인 완료';STATE.note='실제 현실 보상 갱신 · IU32 조건 등록 확인 · EP 가중치 자동 조절 ON';}
            else{post.glyphWeightLastFail=Date.now();STATE.status='허수 3행 · IU32 조건 재판정';STATE.note='현실 보상 갱신은 확인했지만 IU32 미해금 · 최고 기록 GL '+fmtDec(win.player.records?.bestReality?.glyphLevel)+' · 15초 후 조건 재확인';}
            return true;
        }
        if(Date.now()-pending.at>=15000){
            post.glyphWeightPending=null;post.glyphWeightLastFail=Date.now();restoreGlyphAutoAdjust();
            STATE.status='허수 3행 · IU32 현실 확인 실패';STATE.note='15초 내 현실 보상 갱신을 확인하지 못함 · 자동 조절 ON 복구 · 15초 뒤 재시도';return true;
        }
        STATE.status='허수 3행 · IU32 현실 완료 확인';STATE.note='EP 100 · 예상 GL '+fmtDec(pending.level)+' | 실제 현실 보상 확인 중 '+Math.floor((Date.now()-pending.at)/1000)+'/15초';
        return true;
    }
    function postVCompletionTick(){
        safe('테서랙트',buyTesseracts);
        const V=win.V;
        if(V.isRunning){STATE.status='강화 V 종료';STATE.note='완료된 강화 V 현실 정상 종료 대기';act(hardExit,1000);return;}
        if(finishGlyphWeightReality())return;
        if(!post.glyphWeightOverride)restoreGlyphAutoAdjust();
        if(win.Enslaved?.isRunning===true||win.EternityChallenge?.(5)?.isRunning===true){handleRow3Reality();return;}
        cleanupExtras();
        releaseNegative();if(win.BlackHoles.arePaused)win.BlackHoles.togglePause();syncPulse();
        const row3Complete=[11,12,13,14,15].every(id=>imaginaryUpgrade(id).isBought===true);
        // Triads reset each Reality. Never gate an already completed Lai'tela on temporary studies.
        // A full prerequisite tree is incompatible with IU44's <=8-study requirement.
        const skipTriadGate=row3Complete&&(laitelaFullyDestabilized()||imaginaryUpgrade(19).isBought!==true);
        if(!skipTriadGate){
            progress('effarig');
            const studies=[301,302,303,304].map(timeStudy);for(const s of studies)purchase(s);
            const studyCount=studies.filter(s=>s.isBought===true).length;
            if(studyCount<4){STATE.status='강화 V 완료 · TS301~304';STATE.note='시간 연구 '+studyCount+'/4 구매 | 공간 정리 '+fmtDec(win.V?.availableST)+' | 시간 정리 '+fmtDec(win.Currency?.timeTheorems?.value);if(typeof win.TimeTheorems?.buyMax==='function')win.TimeTheorems.buyMax(true);return;}
        }
        if(handleRow3Reality())return;
        post.stage='라이텔라';post.hardStarted=true;post.goal=null;
        if(!post.laitelaInitialized){post.laitelaInitialized=true;post.laitelaRuns=0;post.laitelaRunActive=false;post.singularityCondenses=0;savePostCheckpoint();}
        restoreGlyphAutoAdjust();
        laitelaTick();
    }
    function decimalChanged(after,before,relation){
        if(typeof after?.[relation]==='function')return after[relation](before);
        const a=getExp(after),b=getExp(before);return relation==='gt'?a>b:a<b;
    }
    function condenseLaitelaDarkEnergy(){
        if(post.singularityCondenses>=SINGULARITY_CONDENSE_LIMIT)return false;
        const S=win.Singularity,de=win.Currency?.darkEnergy,total=win.Currency?.singularities;
        if(!S||typeof S.capIsReached!=='boolean'||typeof S.perform!=='function'||!de||!total||de.value==null||total.value==null)throw Error('특이점 응축 API 확인 필요');
        if(S.capIsReached!==true)return false;
        const beforeEnergy=de.value,beforeTotal=total.value;
        S.perform();
        if(decimalChanged(total.value,beforeTotal,'gt')&&decimalChanged(de.value,beforeEnergy,'lt')){
            post.singularityCondenses++;savePostCheckpoint();return true;
        }
        return false;
    }
    function singularityAutoCondenseSeconds(S=win.Singularity){
        const base=getNum(S?.timePerCondense),delay=getNum(S?.timeDelayFromAuto),total=base+delay;
        return Number.isFinite(base)&&base>=0&&Number.isFinite(delay)&&delay>=0&&Number.isFinite(total)?total:NaN;
    }
    function singularityCapStatus(){
        try{
            const S=win.Singularity,total=singularityAutoCondenseSeconds(S),steps=getNum(win.player?.celestials?.laitela?.singularityCapIncreases);
            const auto=win.player?.auto?.singularity?.isActive===true&&win.SingularityMilestone?.autoCondense?.canBeApplied===true;
            const time=Number.isFinite(total)?(total<1?(total*1000).toFixed(1)+'ms':total.toFixed(2)+'s'):'?';
            const limit=auto&&Number.isFinite(total)&&total>SINGULARITY_MAX_CONDENSE_SECONDS&&steps===0?' · 상한 최저':auto&&Number.isFinite(total)&&total<SINGULARITY_MIN_CONDENSE_SECONDS&&steps>=50?' · 상한 최고':'';
            return '특이점 상한 '+(Number.isFinite(steps)?steps:'?')+'/50 | 자동 응축 '+(auto?'ON':'OFF')+' '+time+' (목표 100ms~2s)'+limit;
        }catch(e){return '특이점 상한/응축 시간 확인 실패';}
    }
    function adjustSingularityCapForAutoWindow(){
        const S=win.Singularity,L=win.Laitela,auto=win.player?.auto?.singularity?.isActive===true&&win.SingularityMilestone?.autoCondense?.canBeApplied===true;
        if(!S||typeof S.increaseCap!=='function'||typeof S.decreaseCap!=='function'||typeof S.capIsReached!=='boolean')throw Error('특이점 상한 API 확인 필요');
        if(!auto||L?.isRunning===true||S.capIsReached===true)return {changed:false};
        const current=singularityAutoCondenseSeconds(S),steps=getNum(win.player?.celestials?.laitela?.singularityCapIncreases);
        if(!Number.isFinite(current)||current<=0||!Number.isSafeInteger(steps)||steps<0)throw Error('특이점 응축 시간/상한 단계 확인 필요');
        if(current>SINGULARITY_MAX_CONDENSE_SECONDS){
            if(steps<=0||current/10<SINGULARITY_MIN_CONDENSE_SECONDS)return {changed:false,limited:true,direction:'감소'};
            const before=steps;S.decreaseCap();const after=getNum(win.player?.celestials?.laitela?.singularityCapIncreases);
            if(after!==before-1)throw Error('특이점 상한 감소 확인 실패');
            return {changed:true,direction:'감소',before,after,time:singularityAutoCondenseSeconds(S)};
        }
        if(current<SINGULARITY_MIN_CONDENSE_SECONDS){
            if(steps>=50||current*10>SINGULARITY_MAX_CONDENSE_SECONDS)return {changed:false,limited:true,direction:'증가'};
            const before=steps;S.increaseCap();const after=getNum(win.player?.celestials?.laitela?.singularityCapIncreases);
            if(after!==before+1)throw Error('특이점 상한 증가 확인 실패');
            return {changed:true,direction:'증가',before,after,time:singularityAutoCondenseSeconds(S)};
        }
        return {changed:false};
    }
    // IU42 (native ID 17): a native automatic condensation must yield at least 20 singularities.
    // Its condition is evaluated BEFORE condensation, so preserve the raised cap and DE for the native buyer.
    function iu42CapTick(now=Date.now()){
        const u=imaginaryUpgrade(17);
        if(u.isBought===true||u.isAvailableForPurchase===true){
            post.iu42WaitSince=null;post.iu42Boosted=false;
            if(u.isBought!==true&&u.canBeBought===true)u.purchase();
            return false;
        }
        const auto=win.player?.auto?.singularity?.isActive===true&&win.SingularityMilestone?.autoCondense?.canBeApplied===true;
        if(!auto){post.iu42WaitSince=null;return false;}
        if(post.iu42WaitSince===null)post.iu42WaitSince=now;
        if(!post.iu42Boosted&&now-post.iu42WaitSince>=5000){
            const S=win.Singularity,c=win.player?.celestials?.laitela;
            requireAPI(S,'increaseCap');
            const before=getNum(c?.singularityCapIncreases);
            if(!Number.isSafeInteger(before)||before<0||before>=Number.MAX_SAFE_INTEGER)throw Error('IU42 특이점 상한 단계 확인 필요');
            S.increaseCap();
            if(getNum(c.singularityCapIncreases)!==before+1)throw Error('IU42 특이점 상한 증가 확인 실패');
            post.iu42Boosted=true;savePostCheckpoint();
        }
        return true;
    }
    function iu42Status(){
        const u=imaginaryUpgrade(17);
        if(u.isBought===true)return 'IU42 구매 완료';
        if(u.isAvailableForPurchase===true)return 'IU42 조건 등록 · '+(u.canBeBought===true?'구매 가능':'iM 6e9 구매 대기');
        const auto=win.player?.auto?.singularity?.isActive===true&&win.SingularityMilestone?.autoCondense?.canBeApplied===true;
        const gain=fmtDec(win.Singularity?.singularitiesGained);
        return 'IU42 자동 응축 '+gain+'/20 · '+(!auto?'자동 응축 해금/ON 대기':post.iu42Boosted?'상한 1회 증가 완료 · 자동 응축 판정 대기':Math.min(5,Math.max(0,(Date.now()-(post.iu42WaitSince??Date.now()))/1000)).toFixed(1)+'/5초 대기');
    }
    // Screen coordinates IU52~55 map to native IDs 22~25. Never write requirement records or unlock bits.
    const IU_FINAL_GOALS={22:{run:'Effarig',combo:'CCCCD'},23:{run:'Ra',combo:'CYER'},24:{run:'Ra',combo:'EPIII'},25:{run:'Laitela',combo:'D'}};
    function iuFinalDone(u){return u.isBought===true||u.isAvailableForPurchase===true;}
    function iuFinalNext(){return [22,23,24,25].find(id=>imaginaryUpgrade(id).isBought!==true)||null;}
    function iuFinalGlyphs(id){const a=active(),n=a.filter(g=>g.type==='cursed').length;return id===22?n>=4&&a.length<=5:id===23?a.length-4*n<=0:id===24?hardMatches('EPIII'):id===25?a.length<=1:false;}
    function iuFinalGuard(id){
        const p=win.player,en=p.celestials.enslaved,A=win.AutomatorBackend;
        stopExistingAutomator();hold(win.Autobuyer?.reality,'isActive',false);hold(A?.state,'repeat',false);hold(A?.state,'forceRestart',false);
        hold(p.options,'retryCelestial',false);hold(p.reality,'respec',false);hold(p.celestials.ra,'disCharge',false);
        hold(en,'isStoring',false);hold(en,'isStoringReal',false);hold(en,'autoStoreReal',false);
        // Manual eternity decisions use the existing progress helper; don't let a timer reset galaxies.
        hold(win.Autobuyer?.eternity,'isActive',false);
        if(id===24){
            // Native auto-completions do not enter EC12; manual entry is blocked below.
            hold(p.reality,'autoEC',true);hold(win.Autobuyer?.galaxy,'isActive',true);hold(win.Autobuyer?.galaxy,'limitGalaxies',false);
        }
        else {syncAutoEC();if(win.BlackHoles?.arePaused===true)win.BlackHoles.togglePause();syncPulse();}
    }
    function iuFinalRestoreNegative(){
        const before=post.iuRun?.negativeBefore;
        if(!post.negativeOwned&&before&&win.BlackHoles?.areNegative===true){post.previousNegative=before.factor;post.previousPause=before.paused;post.previousPulse=before.pulse;post.negativeOwned=true;}
        releaseNegative();releaseHold(win.player.reality,'autoEC');releaseHold(win.Autobuyer?.galaxy,'limitGalaxies');releaseHold(win.Autobuyer?.galaxy,'isActive');
    }
    function iuFinalClear(){
        const id=post.iuRun?.id;
        if(id===24)iuFinalRestoreNegative();
        releaseHold(win.Autobuyer?.eternity,'isActive');releaseHold(win.Autobuyer?.bigCrunch,'isActive');
        post.iuRun=null;savePostCheckpoint();syncAutoEC();
    }
    function iuFinalEquip(id){
        if(activeRun())return false;
        const goal=IU_FINAL_GOALS[id];
        if(id===23){
            // One cursed (-3) + three ordinary (+3) glyphs satisfies maxGlyphs <= 0.
            // Fall back to an empty set if the recommended glyphs are unavailable.
            const a=pool(),slots=getNum(win.Glyphs?.activeSlotCount);
            if(slots>=4&&['reality','effarig','replication'].every(t=>a.some(g=>g.type===t)))return hardEquip(goal.combo);
            return hardEquip('');
        }
        return hardEquip(goal.combo);
    }
    let iu55ShopAt=-Infinity,iu55ShopRun=null;
    function iuFinalProgress(id){
        const p=win.player,T=win.TimeStudy;
        if(typeof win.maxAll==='function')win.maxAll();
        if(typeof win.TimeTheorems?.buyMax==='function')win.TimeTheorems.buyMax(true);
        if(id===25){
            // All dimensions are disabled at 8/8. Passive IP and D-glyph TT still work.
            // Native Eternity is necessary to collect projected EP; never reset the Reality for this.
            // Avoid rebuilding the entire research tree four times per second in the long passive EP phase.
            // Reality research and its prerequisites are still retried at the native 250 ms cadence.
            const t=Date.now(),run=post.iuRun;
            if(iu55ShopRun!==run||t-iu55ShopAt>=1000){
                iu55ShopRun=run;iu55ShopAt=t;
                buyFullStudiesAndUpgrades({dilation:true,reality:true});
            }
            purchase(T.dilation);if(typeof T.timeDimension==='function')for(let tier=5;tier<=8;tier++)purchase(T.timeDimension(tier));
            if(win.Ra.canBuyTriad===true&&typeof T.triad==='function')for(let i=1;i<=4;i++)purchase(T.triad(i));
            for(const studyId of [301,302,303,304])purchase(timeStudy(studyId));
            purchase(T.reality);
            perf1.diagnostic('IU55',()=>({IP:fmtDec(p.infinityPoints),EP:fmtDec(p.eternityPoints),maxEP:fmtDec(p.records?.thisReality?.maxEP),TT:fmtDec(win.Currency?.timeTheorems?.value),continuum:win.Laitela?.continuumActive===true,maxDimension:getNum(win.Laitela?.maxAllowedDimension),realityStudy:T.reality.isBought===true}));
            if(T.reality.isBought===true)return;
            const best=getExp(p.records?.thisReality?.maxEP),current=getExp(p.eternityPoints);
            // Once EP is sufficient, wait for studies/TT rather than resetting Eternity again.
            if(best>=4000)return;
            if(win.Player?.canEternity===true&&typeof win.gainedEternityPoints==='function'){
                const gain=getExp(win.gainedEternityPoints());
                if((best<4000&&gain>=4000)||gain>current+1){
                    requireAPI(win,'eternity');act(()=>{perf1.decision(gain>=4000?'IU55 EP 목표 영원':'IU55 EP 성장 영원');return perf1.invoke('eternityRequest',()=>win.eternity(false,true),{reason:'IU55',gainExp:gain,currentExp:current,bestExp:best});},1000);return;
                }
            }
            // Big Crunch only when it genuinely improves IP. Preserve the user's native buyer setting.
            if(win.Player?.canCrunch===true&&typeof win.gainedInfinityPoints==='function'&&getExp(win.gainedInfinityPoints())>getExp(p.infinityPoints)+1){
                requireAPI(win,'bigCrunchReset');act(()=>win.bigCrunchReset(true),1000);
            }
        }else{
            progress(id===24?'v':'effarig');
            purchase(T.reality);
            if(id===23&&typeof win.autoAdjustGlyphWeights==='function')win.autoAdjustGlyphWeights();
        }
    }
    function iuFinalStatus(id){
        const p=win.player,q=p.requirementChecks.reality;
        const current=id===22?'반물질 '+fmtDec(p.antimatter)+' / 1e150000000000 · 최대 글리프 '+String(q.maxGlyphs):id===23?'예상 GL '+fmtDec(win.gainedGlyphLevel?.().actualLevel)+' / 20,000 · 최대 글리프 '+String(q.maxGlyphs):id===24?'반물질 은하 '+fmtDec(p.galaxies)+' / 13,000 · 역전 '+String(q.slowestBH):'허용 차원 '+getNum(win.Laitela.maxAllowedDimension)+' · 최고 EP '+fmtDec(p.records.thisReality.maxEP)+'/1e4000 · 예상 EP '+fmtDec(win.gainedEternityPoints?.())+' · 현실 연구 '+(win.TimeStudy.reality.isBought?'완료':'대기')+' · TT '+fmtDec(win.Currency?.timeTheorems?.value);
        return current+' | 글리프 '+(active().map(g=>g.type==='cursed'?'C':Object.keys(TYPES).find(k=>TYPES[k]===g.type)||'?').join('')||'없음');
    }
    function handleIUFinal(){
        if(!laitelaFullyDestabilized())return false;
        const id=post.iuRun?.id??iuFinalNext();if(id===null)return false;
        const goal=IU_FINAL_GOALS[id],u=imaginaryUpgrade(id),run=activeRun(),label='IU'+iuDisplayId(id)+' '+IU_NAMES[id];
        STATE.status=label;STATE.note=imaginaryRequirement(u);
        if(run&&run!==goal.run){STATE.note+=' | 다른 셀레스티얼 현실 수동 종료 필요: '+run;return true;}
        if(iuFinalDone(u)){
            if(u.canBeBought===true)u.purchase();
            if(post.iuRun){
                // Only leave a challenge we started. Do not reset an unrelated manual Reality.
                if(run===goal.run){iuFinalGuard(id);act(()=>{leavePostReality();if(activeRun())throw Error(label+' 현실 종료 미확인');iuFinalClear();},1000);return true;}
                iuFinalClear();
            }
            STATE.note=u.isBought===true?'조건 등록 및 구매 완료':'조건 등록 완료 · 허수 머신 구매 대기';return true;
        }
        if(win.GlyphSelection?.active===true){STATE.note+=' | 글리프 선택 창 종료 대기';return true;}
        if(run===goal.run){
            if(!post.iuRun){STATE.note+=' | 수동 진입 현실: 자동 교체/초기화하지 않음';return true;}
            // A reload must preserve native requirement checks. Never repair them directly.
            if(id===24){
                if(!post.iuRun.negativeBefore)throw Error(label+' 역전 복구 정보 없음');
                if(!post.negativeOwned){const b=post.iuRun.negativeBefore;post.previousNegative=b.factor;post.previousPause=b.paused;post.previousPulse=b.pulse;post.negativeOwned=true;}
            }
            const q=win.player.requirementChecks.reality;
            if(!iuFinalGlyphs(id)||(id===22&&!(getNum(q.maxGlyphs)<-10))||(id===23&&!(getNum(q.maxGlyphs)<=0))||(id===24&&(!(getNum(q.slowestBH)<=1e-300)||win.BlackHoles?.areNegative!==true))||(id===25&&getNum(win.Laitela.maxAllowedDimension)!==0))throw Error(label+' 현재 현실 조건 위반: 중지 후 현실을 수동 종료하고 재개');
            iuFinalGuard(id);if(id===24){if(win.EternityChallenge?.(12)?.isRunning===true)throw Error(label+' EC12 진입 금지');configureNegative(300);}
            iuFinalProgress(id);STATE.note=iuFinalStatus(id);return true;
        }
        // If the owned Reality was externally ended, restore settings before starting again.
        if(post.iuRun){iuFinalClear();return true;}
        if(id===22){
            // Extended Effarig can trigger Endgame.resetNoReward(); never enter it automatically.
            const E=win.EffarigUnlock;
            if(E?.reality?.isUnlocked!==true||!E.extendRun||!E.endgame||(E.extendRun.isUnlocked===true&&E.endgame.isUnlocked!==true)){STATE.note+=' | 확장 에파리그/엔드게임 초기화 위험으로 자동 진입 보류';return true;}
        }
        if(id===24&&(!win.BlackHoles?.arePermanent||win.V?.isFlipped!==true)){STATE.note+=' | 영구 블랙홀 및 역전 해금 대기';return true;}
        if(id===25&&getNum(win.Laitela.maxAllowedDimension)!==0)return true;
        if(Date.now()-STATE.lastAction<1000)return true;
        if(!iuFinalEquip(id)){STATE.note+=' | 글리프 장착/공간 대기: '+goal.combo;return true;}
        if(!iuFinalGlyphs(id))throw Error(label+' 장착 조건 확인 실패');
        requireAPI(win[goal.run],'initializeRun');requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');
        const p=win.player;
        const before=id===24?{factor:p.blackHoleNegative,paused:win.BlackHoles.arePaused,pulse:p.celestials.enslaved.isAutoReleasing}:null;
        if(id===24&&(!Number.isFinite(before.factor)||before.factor<=0||typeof before.paused!=='boolean'||typeof before.pulse!=='boolean'))throw Error(label+' 블랙홀 복구 상태 확인 실패');
        // Capture ownership before mutation. A saved marker also allows safe reload of a challenge.
        post.iuRun={id,negativeBefore:before};savePostCheckpoint();
        iuFinalGuard(id);
        act(()=>{
            if(id===24){post.previousNegative=before.factor;post.previousPause=before.paused;post.previousPulse=before.pulse;post.negativeOwned=true;configureNegative(300);}
            leavePostReality();if(activeRun()||!iuFinalGlyphs(id))throw Error(label+' 초기화/글리프 확인 실패');
            const q=p.requirementChecks.reality;
            if(id===22&&!(getNum(q.maxGlyphs)<-10)||id===23&&!(getNum(q.maxGlyphs)<=0)||id===24&&!(getNum(q.slowestBH)<=1e-300))throw Error(label+' 초기화 후 조건 기록 확인 실패');
            win[goal.run].initializeRun();if(activeRun()!==goal.run)throw Error(label+' 현실 진입 확인 실패');
            STATE.note='전용 현실 진입 확인 · '+iuFinalStatus(id);
        },1000);return true;
    }
    function canResumePostIU(run){
        loadPostCheckpoint();if(post.hardStarted!==true||post.laitelaInitialized!==true||!hardComplete())return false;if(run==='Laitela'&&win.Laitela?.isRunning===true&&!laitelaFullyDestabilized()&&post.laitelaRunActive===true)return true;return laitelaFullyDestabilized()&&!!post.iuRun&&IU_FINAL_GOALS[post.iuRun.id]?.run===run;
    }
    // PelleTab.vue uses the actual amount >= 25,000 for EACH of 21 resources,
    // not the cap value and not IU61. Never write amounts, achievement flags or doom state.
    function pellePrepInfo(progressOnly=false){
        const resources=win.AlchemyResources?.all, rows=win.Achievements?.prePelleRows;
        if(!Array.isArray(resources)||resources.length!==21||!Array.isArray(rows)||!rows.length)
            throw Error('펠레 입장 조건 API 확인 필요 (연금술 21종/도전과제 행)');
        if(new Set(resources.map(r=>r?.id)).size!==21||rows.some(r=>!Array.isArray(r)))
            throw Error('펠레 연금술/도전과제 목록 확인 실패');
        const amounts=resources.map(r=>({resource:r,amount:getNum(r?.amount),cap:progressOnly?null:getNum(r?.cap)}));
        if(amounts.some(x=>!Number.isFinite(x.amount)||x.amount<0||(!progressOnly&&(!Number.isFinite(x.cap)||x.cap<0))))
            throw Error('펠레 연금술 수치 확인 필요');
        const missing=amounts.filter(x=>x.amount<ALC_TARGET);
        const achievements=rows.filter(row=>row.length>0&&row.every(a=>a?.isUnlocked===true)).length;
        return {amounts,missing,filled:amounts.length-missing.length,total:amounts.length,achievements,rows:rows.length,
            ready:missing.length===0&&achievements===rows.length&&win.Pelle?.isUnlocked===true&&step1EntryUnblocked()};
    }
    function pellePrepReactionPlan(info,capsOK){
        const reactions=win.AlchemyReactions?.all;
        if(!Array.isArray(reactions))throw Error('펠레 연금술 반응 API 확인 필요');
        const products=new Map(info.amounts.map(x=>[x.resource,x]));
        const list=reactions.filter(Boolean);
        if(list.length!==15||new Set(list.map(r=>r.product)).size!==15||list.some(r=>!products.has(r.product)||typeof r.isActive!=='boolean'))
            throw Error('펠레 연금술 반응 목록 확인 실패');
        // Only unfinished products react. A capped reagent consumed by another reaction
        // is refilled on the following tick. Never create a new Y while filling Pelle.
        return list.map(r=>({r,active:capsOK&&r.product.isUnlocked===true&&products.get(r.product).amount<ALC_TARGET}));
    }
    function pellePrepStatus(info){
        const missing=info.missing.slice().sort((a,b)=>a.amount-b.amount).slice(0,4)
            .map(x=>(x.resource.displayName||x.resource.name||x.resource.id)+' '+fmtDec(x.amount));
        return '펠레 입장 준비 · 도전과제 '+info.achievements+'/'+info.rows+' | 연금술 '+info.filled+'/'+info.total+
            (missing.length?' (미충전: '+missing.join(', ')+')':'')+' | 각 25,000 필요';
    }
    let lastPostDarkBuy=0;
    function postDarkMatterTick(){
        if(Date.now()-lastPostDarkBuy<CONFIG.buyInterval)return;
        lastPostDarkBuy=Date.now();
        const dims=win.DarkMatterDimensions?.all;
        if(!Array.isArray(dims))throw Error('암흑 물질 차원 API 확인 필요');
        // Independent of annihilation ON/OFF. Only buy when the native next-upgrade
        // affordability check is true; do not enable or disable any native autobuyer.
        for(const [flag,method] of [['canBuyInterval','buyManyInterval'],['canBuyPowerDM','buyManyPowerDM'],['canBuyPowerDE','buyManyPowerDE']]){
            for(const d of dims){if(d?.isUnlocked!==true)continue;
                if(typeof d[flag]!=='boolean')throw Error('암흑 물질 차원 구매 조건 '+flag+' 확인 필요');
                if(d[flag]===true){requireAPI(d,method);d[method](Infinity);}
            }
        }
    }
    function pellePrepTick(){
        if(win.Pelle?.isUnlocked!==true||imaginaryUpgrade(25).isBought!==true)return false;
        const info=pellePrepInfo();
        STATE.status=info.ready?'펠레 입장 조건 완료':'펠레 입장 준비 · 연금술 재충전';
        STATE.note=pellePrepStatus(info);
        // Never reset, equip or adjust reaction flags in a manually entered celestial run.
        const run=activeRun();if(run){stopAlchemyAuto();STATE.note+=' | '+run+' 현실 종료 후 재개';return true;}
        if(info.missing.length===0){
            stopAlchemyAuto();resetCapClock();
            for(const {r} of pellePrepReactionPlan(info,false))hold(r,'isActive',false);
            STATE.note+=info.ready?'\n펠레 입장 가능 · 스크립트 정지 후 수동 입장 (자동 파멸 금지)':'\n남은 도전과제 행 완료 필요 · 파밍 종료';
            return true;
        }
        if(win.GlyphSelection?.active===true){stopAlchemyAuto();STATE.note+=' | 글리프 선택 창 종료 대기';return true;}
        if(info.amounts.some(x=>x.resource.isUnlocked!==true)){stopAlchemyAuto();STATE.note+=' | 연금술 자원 해금 대기';return true;}
        guard();
        const capsOK=baseCapsReady();
        if(!capsOK)stopCapAutomator();else resetCapClock();
        for(const {r,active} of pellePrepReactionPlan(info,capsOK))hold(r,'isActive',active);
        refineBatch();
        const combo=pool().some(g=>g.type==='effarig')?'ERRRD':'RRRTD';
        if(!comboMatch(combo)){
            stopAlchemyAuto();
            if(!equip(combo)){STATE.note+=' | 글리프 교체 공간 확보 대기';return true;}
        }
        syncGlyphCleanup();
        if(getNum(win.Glyphs?.freeInventorySpace)<8){stopAlchemyAuto();discardOneExtra();STATE.note+=' | 보상 공간 확보 대기';return true;}
        // Existing native music shop and refinement keep the protected 27 glyphs.
        musicBatch();
        const after=pellePrepInfo();
        if(after.missing.length===0){
            stopAlchemyAuto();resetCapClock();for(const {r} of pellePrepReactionPlan(after,false))hold(r,'isActive',false);
            STATE.status=after.ready?'펠레 입장 조건 완료':'펠레 입장 준비 · 도전과제 대기';
            STATE.note=pellePrepStatus(after)+(after.ready?'\n스크립트 정지 후 수동 입장':'');return true;
        }
        hold(win.Autobuyer?.eternity,'isActive',false);
        if(!capsOK){capRealityTick();STATE.note=pellePrepStatus(after)+'\n'+STATE.note;return true;}
        const T=win.TimeStudy,tree=new win.TimeStudyTree(TREE);
        win.TimeStudyTree.commitToGameState(tree.purchasedStudies);purchase(T.dilation);
        if(typeof T.timeDimension==='function')for(let i=5;i<=8;i++)purchase(T.timeDimension(i));
        purchase(T.reality);for(const group of [win.DilationUpgrade,win.RealityUpgrade,win.Perk])buy(group);
        if(typeof win.autoAdjustGlyphWeights==='function')safe('글리프 가중치',()=>win.autoAdjustGlyphWeights());
        startAlchemyAuto();STATE.note=pellePrepStatus(after)+'\n연금술 반응 · 빠른 일반 현실 '+autoFarm.cycles+'회 | 글리프 '+combo;
        return true;
    }
    function laitelaTick(){
        const L=win.Laitela,c=win.player?.celestials?.laitela;
        if(!L||typeof L.isUnlocked!=='boolean'||!c)throw Error('라이텔라 현실 API 확인 필요');
        if(L.isUnlocked!==true){STATE.status='라이텔라 해금 대기';STATE.note='허수 업그레이드 15 구매 상태 확인';return;}
        post.stage='라이텔라';
        safe('테서랙트',buyTesseracts);
        restoreGlyphAutoAdjust();
        const iu42OwnsCap=iu42CapTick();
        if(!iu42OwnsCap)condenseLaitelaDarkEnergy();
        buyImaginaryBatch();
        // Do not lower the IU42 cap or steal the native automatic-condense event.
        const capAdjustment=iu42OwnsCap?{changed:false}:adjustSingularityCapForAutoWindow();
        if(capAdjustment.changed){STATE.status='특이점 상한 자동 '+capAdjustment.direction;STATE.note='상한 단계 '+capAdjustment.before+' → '+capAdjustment.after+' | 자동 응축 '+(capAdjustment.time<1?(capAdjustment.time*1000).toFixed(1)+'ms':capAdjustment.time.toFixed(2)+'s')+' | 목표 100ms~2s';return;}
        if(post.iuRun&&laitelaFullyDestabilized()){
            setLaitelaAnnihilationTarget();safe('암흑 물질 차원',postDarkMatterTick);
            handleIUFinal();return;
        }
        if(L.isRunning===true){
            if(!post.laitelaRunActive){post.laitelaRunActive=true;savePostCheckpoint();}
            requireAPI(L,'maxAllDMDimensions');L.maxAllDMDimensions(8);
            STATE.status='라이텔라 현실 '+post.laitelaRuns+'회 · 난이도 '+getNum(L.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL;
            STATE.note='암흑 물질 차원 최대 구매 | 글리프 '+glyphCombo(activeGlyphs())+' | 가중치 자동 조절 ON | 엔트로피 '+fmtDec(c.entropy)+' | 허용 최고 차원 '+getNum(L.maxAllowedDimension)+' | 30초 미만 완료 시 다음 난이도 해금\n'+laitelaUpgradeStatus();
            return;
        }
        if(post.laitelaRunActive){
            const entropy=getNum(c.entropy);
            if(Number.isFinite(entropy)&&entropy<0){post.laitelaRuns++;post.laitelaRunActive=false;savePostCheckpoint();if(!laitelaFullyDestabilized()){requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));STATE.status='라이텔라 다음 현실 준비';STATE.note='완료 '+post.laitelaRuns+'회 | 난이도 '+getNum(L.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL+' | 허용 최고 차원 '+getNum(L.maxAllowedDimension)+' | 30초 이내 완료까지 계속 시도';return;}}
            else{post.laitelaRunActive=false;STATE.note='완료 표식 없는 종료는 횟수에 넣지 않고 재개';}
        }
        if(laitelaFullyDestabilized()){
            const ann=setLaitelaAnnihilationTarget();STATE.status='라이텔라 완전 불안정화 완료 · IU/소멸 목표 감시';STATE.note='난이도 '+getNum(L.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL+' | 허용 최고 차원 0 | 현실 완료 '+post.laitelaRuns+'회 | 특이점 응축 '+post.singularityCondenses+'/'+SINGULARITY_CONDENSE_LIMIT+'\n'+laitelaAnnihilationStatus(ann)+'\n'+laitelaUpgradeStatus();
            safe('암흑 물질 차원',postDarkMatterTick);
            if(handleIUFinal())return;
            // Step 1 ends only when Pelle can actually be entered, never on IU counts.
            if(pellePrepTick())return;
            return;
        }
        // TS301-304 are acquired before the first Lai'tela Reality; do not require repurchasing them
        // after each Reality, because their prerequisite tree resets and can stall the completion loop.
        requireAPI(L,'maxAllDMDimensions');L.maxAllDMDimensions(8);
        if(['Teresa','Effarig','Enslaved','V','Ra','Alpha'].some(k=>win[k]?.isRunning===true))throw Error('라이텔라 진입 전 다른 셀레스티얼 현실 종료 필요');
        STATE.status='라이텔라 현실 준비 · 난이도 '+getNum(L.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL;
        const laitelaPreset=laitelaGlyphPresetName();
        if(!laitelaPreset){STATE.status='라이텔라 글리프 준비 대기';STATE.note='YDDDD (Reality+4 Dilation) 또는 YEDDD (Reality+Effarig+3 Dilation) 글리프 필요';return;}
        if(!equipBestPreset(laitelaPreset)){STATE.status='라이텔라 글리프 장착 대기';STATE.note='목표 '+laitelaPreset+' / 현재 '+glyphCombo(activeGlyphs())+' / 필요한 글리프·인벤토리 공간 확인';return;}
        STATE.note='암흑 물질 차원 최대 구매 | 글리프 '+laitelaPreset+' / '+glyphCombo(activeGlyphs())+' | 현실 완료 '+post.laitelaRuns+'회 | 허용 최고 차원 '+getNum(L.maxAllowedDimension)+' | 완전 불안정화까지 계속 진행\n'+laitelaUpgradeStatus();
        if(Date.now()-STATE.lastAction<1000)return;
        act(()=>{if(!equipBestPreset(laitelaPreset))throw Error('라이텔라 현실 초기화 후 글리프 확인 실패');post.laitelaRunActive=true;savePostCheckpoint();requireAPI(L,'initializeRun');if(typeof win.Decimal!=='function')throw Error('Decimal API 확인 필요');c.entropy=new win.Decimal(0);L.initializeRun();if(L.isRunning!==true)throw Error('라이텔라 현실 진입 확인 실패');},1000);
    }
    function hardTick(){
        const p=win.player,V=win.V;stopCapAutomator();hold(p.options,'retryCelestial',false);hold(p.reality,'respec',false);hold(win.Autobuyer?.reality,'isActive',false);hold(win.Autobuyer?.eternity,'isActive',false);hold(p.celestials.enslaved,'isStoring',false);hold(p.celestials.enslaved,'isStoringReal',false);hold(p.celestials.enslaved,'autoStoreReal',false);syncAutoEC();
        if(V.isFlipped!==true)throw Error('강화 V 해금 미확인');if(V.isRunning&&typeof V.checkForUnlocks==='function')V.checkForUnlocks();
        for(const r of win.AlchemyReactions?.all||[])if(r)r.isActive=false;const g=hardGoal();post.stage='강화 V';post.hardStarted=true;post.goal=g;
        if(!g){postVCompletionTick();return;}
        STATE.status='강화 V · '+g.name;STATE.note=hardCounts().map((x,i)=>['진혼곡','목적지 이후','셔터'][i]+' '+x+'/5').join(' | ')+'\n목표 '+g.combo+' / '+active().map(x=>x.type==='cursed'?'C':Object.keys(TYPES).find(k=>TYPES[k]===x.type)).join('')+' | 최종 목표 '+g.tier+'/5';
        // If the current run has a different loadout, end it before changing glyphs. A reload can reuse a valid run.
        if(V.isRunning&&(!hardMatches(g.combo)||(post.lastGoal!==null&&post.lastGoal!==g.id))){act(hardExit,1500);return;}
        if(!V.isRunning){cleanupExtras();if(win.Ra.isRunning){act(resetOnly,1000);return;}releaseNegative();if(g.id!==7){if(win.BlackHoles.arePaused)win.BlackHoles.togglePause();syncPulse();}if(!hardEquip(g.combo))return;if(g.id===7)configureNegative(300);if(act(()=>{perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));if(!hardMatches(g.combo))throw Error('강화 V 초기화 후 글리프 불일치');V.initializeRun();if(V.isRunning!==true)throw Error('강화 V 진입 실패');post.lastGoal=g.id;},1500))return;return;}
        post.lastGoal=g.id;syncGlyphCleanup();extras();
        if(g.id===7){const exp=300;configureNegative(exp);if(win.EternityChallenge?.(12)?.isRunning===true||(Date.now()-STATE.lastAction>2000&&p.requirementChecks.reality.slowestBH>Math.pow(10,-exp))){STATE.note+='\n역전 조건 위반 또는 불충족 → 새 현실';act(hardExit,1500);return;}if(getNum(win.Currency?.timeTheorems?.value)<400000){progress('effarig');if(typeof win.TimeTheorems?.buyMax==='function')win.TimeTheorems.buyMax(true);}STATE.note+='\n블랙홀 역전 /1e'+exp+' · 파동 OFF · TT '+fmtDec(win.Currency?.timeTheorems?.value)+' / 400,000';}
        else {releaseNegative();if(win.BlackHoles.arePaused)win.BlackHoles.togglePause();syncPulse();progress('effarig');purchase(win.TimeStudy.reality);if(g.id===8){if(typeof win.autoAdjustGlyphWeights==='function')safe('글리프 가중치',()=>win.autoAdjustGlyphWeights());if(win.TimeStudy.dilation?.isBought===true&&!p.dilation.active&&getExp(p.dilation.tachyonParticles)===-Infinity)act(()=>win.startDilatedEternity(true),2000);STATE.note+='\n획득 예정 GL '+fmtDec(win.gainedGlyphLevel?.().actualLevel)+' / 10,000';}else STATE.note+='\n현실 연구 해금 · 전체 현실 최대 글리프 '+String(p.requirementChecks.reality.maxGlyphs);}
        if(typeof V.checkForUnlocks==='function')V.checkForUnlocks();
    }
    const baseCapsReady=()=>BASE_TYPES.every(t=>getNum(win.AlchemyResource?.[t]?.cap)>=ALC_TARGET);
    function syncPulse(){
        const en=win.player.celestials.enslaved;
        if(level('enslaved')>=10&&win.Ra.unlocks?.autoPulseTime?.isUnlocked===true&&win.Enslaved?.canModifyGameTimeStorage===true){
            if(typeof en.isAutoReleasing==='boolean')en.isAutoReleasing=true;
        }
    }
    const ALC_MARK='// AD Stage 3 Alchemy Helper';
    const ALC_COMMANDS=[ALC_MARK,'// PPFast v3 흐름: 첫 완료 보정 후 빠른 Reality 반복','if total completions < 1 {','  studies purchase 11-62,antimatter,111,idle,151-181|10!','  eternity','}','studies purchase 11-62,time,111,idle,151-214,infinity,222,224,225,228,232,234','unlock dilation','studies nowait purchase 11-234','reality'].join('\n');
    const autoFarm={id:null,enabled:false,lastCount:null,cycles:0};
    function alchemyAutoOwns(){const A=win.AutomatorBackend;return autoFarm.enabled&&autoFarm.id!==null&&getNum(A?.state?.topLevelScript)===autoFarm.id;}
    function stopAlchemyAuto(){const A=win.AutomatorBackend;if(alchemyAutoOwns()&&(A?.isOn||A?.isRunning))A.stop();autoFarm.enabled=false;}
    function startAlchemyAuto(){
        if(!baseCapsReady())throw Error('기본 연금술 상한 25,000 미달: 고속 현실 금지');
        const A=win.AutomatorBackend,scripts=win.player.reality.automator.scripts;
        if(win.Player?.automatorUnlocked!==true||!A||!scripts)throw Error('연금술 오토메이터 API/해금 확인 필요');
        let entry=Object.values(scripts).find(x=>x.name==='AD Alchemy Helper'&&x.content?.startsWith(ALC_MARK));
        if(!entry){if(Object.keys(scripts).length>=20)throw Error('연금술 오토메이터 슬롯 필요');if(Object.values(scripts).reduce((n,x)=>n+(x.content?.length||0),0)+ALC_COMMANDS.length>60000)throw Error('오토메이터 전체 글자 제한 초과');requireAPI(A,'newScript');entry=A.newScript();entry.name='AD Alchemy Helper';}
        const id=getNum(entry.id);if(!Number.isSafeInteger(id))throw Error('연금술 오토메이터 ID 오류');
        if(scripts[id].content!==ALC_COMMANDS){if(A.isOn||A.isRunning)A.stop();requireAPI(A,'saveScript');A.saveScript(id,ALC_COMMANDS);}
        if(scripts[id].content!==ALC_COMMANDS)throw Error('연금술 오토메이터 저장 실패');
        autoFarm.id=id;autoFarm.enabled=true;
        hold(A.state,'repeat',true);hold(A.state,'forceRestart',false);
        if(A.isRunning!==true||getNum(A.state.topLevelScript)!==id){if(A.isOn||A.isRunning)A.stop();requireAPI(A,'start');A.start(id,win.AUTOMATOR_MODE?.RUN??2);if(A.isRunning!==true)throw Error('연금술 오토메이터 실행 실패');}
        const count=getNum(win.player.realities);if(autoFarm.lastCount!==null&&count>=autoFarm.lastCount)autoFarm.cycles+=count-autoFarm.lastCount;autoFarm.lastCount=count;
    }

    const alc={lastMusic:0,lastSac:0,lastReset:0,runStart:0,refined:0,musicBatches:0,musicGlyphs:0,musicStatus:'대기',resets:0,lastBest:0,lastMusicBest:0,note:'대기',lastRefine:null,capMode:'대기',capRealityCount:null,capStartedAt:null,capElapsedMs:0,capPendingAt:null,slowResets:0};
    const hasY=()=>pool().some(g=>g.type==='reality'&&getNum(g.level)>=ALC_TARGET);
    const ySac=()=>getExp(win.player.reality.glyphs.sac.reality)>-Infinity;
    function alchemyInfo(){
        const A=win.AlchemyResource, R=win.Ra;
        return {automator:{...autoFarm,on:win.AutomatorBackend?.isOn,line:win.AutomatorBackend?.currentLineNumber},cleanup:{...cleanStats,inventory:inventoryInfo()},pulse:win.player.celestials.enslaved.isAutoReleasing,unlocked:A?.reality?.isUnlocked,cap:fmtDec(R?.alchemyResourceCap),base:BASE_TYPES.map(t=>({type:t,cap:fmtDec(A?.[t]?.cap),amount:fmtDec(A?.[t]?.amount)})),reality:fmtDec(A?.reality?.amount),realityCap:fmtDec(A?.reality?.cap),actualRealityMs:getNum(win.player.records?.thisReality?.realTime),recentRewardMs:getNum(recentReward()?.[1]),freeInventorySpace:getNum(win.Glyphs?.freeInventorySpace),spares:extraGlyphs().length,realitySacrifice:fmtDec(win.player.reality.glyphs.sac.reality),hasY:hasY(),sacDone:ySac(),bestGlyph:fmtDec(win.player.records.bestReality.glyphLevel),autoClean:win.player.reality.autoAutoClean,protectedSlots:win.Glyphs?.protectedSlots,musicCost:fmtDec(win.PerkShopUpgrade?.fillMusicGlyph?.cost),perkPoints:fmtDec(win.Currency?.perkPoints?.value),...alc};
    }
    function safeAlcGlyphs(){return extraGlyphs().filter(g=>BASE_TYPES.includes(g.type));}
    function refineBatch(){cleanupExtras();alc.refined=cleanStats.refined;}
    function discardOneExtra(){const n=inv().length;cleanupExtras();cleanupMusicExtras();return inv().length<n;}
    // Music glyphs can survive ordinary autoClean. Only process native music glyphs
    // in normal inventory slots, never a reserved, equipped, or manually customized glyph.
    function cleanupMusicExtras(){
        const G=win.Glyphs,F=win.AutoGlyphProcessor,H=win.GlyphSacrificeHandler;
        const mode=win.AUTO_GLYPH_REJECT?.REFINE_TO_CAP,protectedSlots=getNum(G?.protectedSlots);
        if(!nativeFilter.enabled||H?.canSacrifice!==true||typeof F?.getRidOfGlyph!=='function'||mode===undefined||win.player.reality.glyphs.filter.trash!==mode||targetedSacrifice()||!Number.isSafeInteger(protectedSlots)||protectedSlots<0)return 0;
        const eligible=g=>BASE_TYPES.includes(g.type)&&g.fixedCosmetic==='music'&&g.color===undefined&&g.symbol===undefined&&Number.isSafeInteger(getNum(g.idx))&&getNum(g.idx)>=protectedSlots;
        let removed=0;
        for(const g of extraGlyphs().filter(eligible)){
            if(!inv().includes(g)||!eligible(g)||candidateIsReserved(g))continue;
            const gain=refineGain(g);if(!Number.isFinite(gain)||gain<0)continue;
            F.getRidOfGlyph(g);
            if(!inv().includes(g)){
                removed++;
                if(gain>0){cleanStats.refined++;cleanStats.last='음악 정제 '+g.type;}
                else{cleanStats.sacrificed++;cleanStats.last='음악 희생 '+g.type;cleanStats.lastSac=STATE.lastSacTime=Date.now();}
            }
        }
        alc.refined=cleanStats.refined;return removed;
    }
    function musicBatch(){
        const A=win.AlchemyResource,G=win.Glyphs,shop=win.PerkShopUpgrade;
        if(Date.now()-alc.lastMusic<3000)return;
        if(win.GlyphSelection?.active===true){alc.musicStatus='글리프 선택 대기';return;}
        if(!BASE_TYPES.some(t=>getNum(A[t].amount)<getNum(A[t].cap)||getNum(A[t].cap)<ALC_TARGET)){alc.musicStatus='기본 자원 충족';return;}
        if(win.TeresaUnlocks?.shop?.isUnlocked!==true||!nativeFilter.enabled||win.GlyphSacrificeHandler?.canSacrifice!==true||targetedSacrifice()){alc.musicStatus='상점/보호 정리 조건 대기';return;}
        cleanupMusicExtras();
        const free=getNum(G.freeInventorySpace),extras=extraGlyphs().length;
        if(!Number.isSafeInteger(free)||free<=8){alc.musicStatus='보상용 빈 슬롯 8개 확보 대기';return;}
        const canBuy=u=>u?.canBeBought===true&&u.isAvailableForPurchase===true&&u.isCapped!==true&&typeof u.purchase==='function';
        const bulk=shop?.fillMusicGlyph,single=shop?.musicGlyph;
        const useBulk=free>=15&&extras<5&&win.Ra.unlocks?.perkShopIncrease?.canBeApplied===true&&canBuy(bulk);
        if(!useBulk&&!canBuy(single)){alc.musicStatus='음악 글리프 구매 불가 (PP '+fmtDec(win.Currency?.perkPoints?.value)+')';return;}
        stopAlchemyAuto();alc.lastMusic=Date.now();let purchased=0;
        // Use the game's paid shop only. Single purchases leave eight reward slots free
        // even if ordinary extras cannot be cleaned. Never loop without a confirmed reward.
        const count=useBulk?1:Math.min(20,free-8),u=useBulk?bulk:single;
        for(let i=0;i<count;i++){
            if(!canBuy(u)||(!useBulk&&getNum(G.freeInventorySpace)<=8))break;
            const before=new Set(inv());u.purchase();
            const added=inv().filter(g=>!before.has(g));
            if(!added.length)break;
            purchased+=added.length;
        }
        if(purchased>0){alc.musicBatches++;alc.musicGlyphs+=purchased;refineBatch();cleanupMusicExtras();}
        alc.musicStatus=purchased>0?(useBulk?'일괄 ':'개별 ')+purchased+'개 구매 · 빈 슬롯 '+getNum(G.freeInventorySpace):'구매 후 신규 글리프 미확인';
    }
    function createY(amount){
        const A=win.AlchemyResource.reality,G=win.Glyphs;
        if(A.isUnlocked!==true||getNum(A.amount)<amount||amount<1||getNum(G.freeInventorySpace)<1)return null;
        requireAPI(win.GlyphGenerator,'realityGlyph');requireAPI(G,'addToInventory');requireAPI(win.Decimal,'floor');
        if(typeof win.ExpansionPack?.effarigPack?.isBought!=='boolean')throw Error('현실 글리프 제작 시 자원 소비 규칙 확인 필요');
        // Match RealityGlyphCreationModal: the native generator uses the entire current resource, and consumes it unless expansion permits reuse.
        const g=win.GlyphGenerator.realityGlyph(win.Decimal.floor(A.amount));G.addToInventory(g);
        if(!inv().includes(g))throw Error('현실 글리프 생성 검증 실패');
        if(!win.ExpansionPack.effarigPack.isBought||win.player.disablePostReality)A.amount=0;
        win.player.reality.glyphs.createdRealityGlyph=true;
        return g;
    }
    // Cap farming is deliberately JS-owned. A full three seconds of real elapsed time
    // is required after observing a new reality, not game time boosted by Black Holes.
    function stopCapAutomator(){
        stopAlchemyAuto();const A=win.AutomatorBackend;
        hold(A?.state,'repeat',false);hold(A?.state,'forceRestart',false);
        if(A?.isOn===true||A?.isRunning===true){requireAPI(A,'stop');A.stop();}
        if(A?.isOn===true||A?.isRunning===true)throw Error('상한 파밍 중 오토메이터 정지 실패');
        hold(win.Autobuyer?.reality,'isActive',false);
    }
    const capTimer={clock:null,lastAge:null,rewardRef:null,pending:null,elapsedMs:0};
    function resetCapClock(){Object.assign(alc,{capRealityCount:null,capStartedAt:null,capElapsedMs:0,capPendingAt:null});Object.assign(capTimer,{clock:null,lastAge:null,rewardRef:null,pending:null,elapsedMs:0});}
    function capRealityTick(){
        stopCapAutomator();alc.capMode='상한 파밍 (최소 3초)';
        const p=win.player, now=Date.now();
        if(confirmSlowReward(capTimer,now,ALC_CAP_MIN_MS))alc.slowResets++;
        const timer=observeSlowRun(capTimer,now,ALC_CAP_MIN_MS);
        alc.capElapsedMs=timer.duration;alc.capStartedAt=capTimer.clock;alc.capPendingAt=capTimer.pending?.at??null;
        alc.resets=alc.slowResets+autoFarm.cycles;
        STATE.note='6종 상한 확보 중 | 고속 OFF | 현실 유지 '+(timer.duration/1000).toFixed(1)+' / 3.0초 | 최고 글리프 '+fmtDec(p.records.bestReality.glyphLevel);
        if(capTimer.pending!==null)return;
        if(win.isRealityAvailable?.()!==true){progress('effarig');purchase(win.TimeStudy.reality);return;}
        if(!timer.eligible||win.GlyphSelection?.active===true)return;
        requireAPI(win,'autoReality');capTimer.pending={at:now,reward:recentReward()};perf1.invoke('autoRealityRequest',()=>win.autoReality());
        if(confirmSlowReward(capTimer,Date.now(),ALC_CAP_MIN_MS))alc.slowResets++;
    }
    function alchemyTick(){
        const A=win.AlchemyResource,R=win.Ra,G=win.Glyphs,H=win.GlyphSacrificeHandler,p=win.player;
        if(!A?.reality||A.reality.isUnlocked!==true||!Array.isArray(win.AlchemyReactions?.all))throw Error('연금술/현실 자원 API 또는 에파리그 Lv.25 확인 필요');
        STATE.status='연금술 · 현실 글리프';
        if(R.isRunning){stopAlchemyAuto();resetCapClock();STATE.note='Ra 기억 완료 → 일반 현실로 전환';act(resetOnly,1000);return false;}
        const autoMode=win.AUTO_GLYPH_REJECT?.REFINE_TO_CAP;
        if(autoMode!==undefined)p.reality.glyphs.filter.trash=autoMode;
        // Alchemy cap is native: only refinement can raise highestRefinementValue.
        const capsOK=baseCapsReady();
        if(!capsOK){stopCapAutomator();alc.capMode='상한 파밍 (최소 3초)';}
        else {resetCapClock();alc.capMode='고속 연금술 반응';}
        for(const r of win.AlchemyReactions.all)if(r)r.isActive=capsOK&&r.product.isUnlocked===true;
        if(capsOK&&hasY()&&ySac()&&realityFull()){stopAlchemyAuto();cleanupExtras();STATE.note='현실 글리프 확보 후 현실 연금술 최대 상한 재충전 완료';return true;}
        refineBatch();
        // Sacrifice an extra existing Y if possible; keep the qualifying Y and never delete a user-protected glyph.
        if(!ySac()&&Date.now()-Math.max(alc.lastSac,cleanStats.lastSac)>=2000&&H?.canSacrifice===true){
            const extra=extraGlyphs().find(g=>g.type==='reality');
            if(extra&&Date.now()-cleanStats.lastSac>=2000){stopAlchemyAuto();alc.lastSac=cleanStats.lastSac=Date.now();H.sacrificeGlyph(extra,true);return false;}
            if(extra)return false;
            if(getNum(A.reality.amount)>=1&&getNum(G.freeInventorySpace)>=1){
                stopAlchemyAuto();const y=createY(1);if(y){const spare=extraGlyphs().find(g=>g.type==='reality')||(!hasY()?y:null);if(spare){alc.lastSac=cleanStats.lastSac=STATE.lastSacTime=Date.now();H.sacrificeGlyph(spare,true);if(!ySac())throw Error('현실 글리프 희생 기록 확인 실패');}return false;}
            }
        }
        if(ySac()&&!hasY()&&getNum(A.reality.amount)>=ALC_TARGET&&getNum(G.freeInventorySpace)>=1){
            stopAlchemyAuto();createY(ALC_TARGET);syncGlyphCleanup();return false;
        }
        // Always preserve room for swapping glyphs and for the next reward; never fill an already-full inventory.
        const combo=pool().some(g=>g.type==='effarig')?'ERRRD':'RRRTD';
        if(getNum(G.freeInventorySpace)<(comboMatch(combo)?1:active().length+1)){stopAlchemyAuto();discardOneExtra();STATE.note='여분 글리프 정제/희생으로 공간 확보';return false;}
        if(!comboMatch(combo)){stopAlchemyAuto();if(!equip(combo))return false;}syncGlyphCleanup();
        // Fill once in a batch, then refine native glyphs. Repeat only when a useful refinement remains.
        const best=getNum(p.records.bestReality.glyphLevel);
        {const n=alc.musicBatches;musicBatch();if(alc.musicBatches>n)alc.lastMusicBest=best;}
        if(getNum(G.freeInventorySpace)<8){stopAlchemyAuto();discardOneExtra();STATE.note='음악 글리프 정제 및 공간 확보 (빈 슬롯 '+getNum(G.freeInventorySpace)+'/8, 여분 '+extraGlyphs().length+'개)';return false;}
        // Prepare research for both the controlled cap run and native fast reaction run.
        const T=win.TimeStudy;const tree=new win.TimeStudyTree(TREE);win.TimeStudyTree.commitToGameState(tree.purchasedStudies);purchase(T.dilation);if(typeof T.timeDimension==='function')for(let i=5;i<=8;i++)purchase(T.timeDimension(i));purchase(T.reality);
        for(const group of [win.DilationUpgrade,win.RealityUpgrade,win.Perk])buy(group);
        if(typeof win.autoAdjustGlyphWeights==='function')safe('글리프 가중치',()=>win.autoAdjustGlyphWeights());
        hold(win.Autobuyer?.eternity,'isActive',false);
        if(win.GlyphSelection?.active===true){stopAlchemyAuto();STATE.note='글리프 선택 창을 닫은 후 재개';return false;}
        if(!capsOK){capRealityTick();return false;}
        startAlchemyAuto();alc.resets=alc.slowResets+autoFarm.cycles;
        STATE.note='연금술 반응 활성'+' | 오토메이터 빠른 현실 ON | 현실 자원 '+fmtDec(A.reality.amount)+' / '+fmtDec(A.reality.cap)+' | Y 희생 '+(ySac()?'✓':'대기')+' | 최고 글리프 '+fmtDec(p.records.bestReality.glyphLevel);
        return false;
    }
    function reserve(){const a=pool(),rows=['P','I','R','T','D'].map(k=>({type:k,have:a.filter(g=>g.type===TYPES[k]&&getNum(g.strength)>=3.5).length,need:5}));rows.push({type:'E',have:a.filter(g=>g.type==='effarig'&&getNum(g.strength)>=3.5&&effects(g)>=7).length,need:1},{type:'Y',have:a.filter(g=>g.type==='reality'&&getExp(g.level)>=Math.log10(25000)).length,need:1});return rows;}
    function diagnosis(){try{const R=win.Ra;const result={version:'3.31 (Ra + Lai\'tela + IU52~55 + Pelle preparation)',status:STATE.status,focus:STATE.focus,raUnlocked:R.isUnlocked,raRunning:R.isRunning,cap:fmtDec(R.levelCap),target:target(),total:fmtDec(R.totalPetLevel),remembrance:R.petWithRemembrance,automator:win.AutomatorBackend?.isOn,autoEC:win.player.reality.autoEC,active:letters(active()),reserve:reserve(),effarigGlyph:effarigInfo(),pets:PETS.map(k=>{const p=pet(k);return {id:k,unlocked:p.isUnlocked,level:level(k),memories:fmtDec(p.memories),required:fmtDec(p.requiredMemories),recollection:{canBuy:p.canBuyMemoryUpgrade,capped:p.memoryUpgradeCapped,cost:fmtDec(p.memoryUpgradeCost)},fragmentation:{canBuy:p.canBuyChunkUpgrade,capped:p.chunkUpgradeCapped,cost:fmtDec(p.chunkUpgradeCost)},chunks:fmtDec(p.memoryChunks),perSecond:fmtDec(p.memoryChunksPerSecond),rawPerSecond:fmtDec(p.rawMemoryChunksPerSecond),milestones:p.unlocks.map(u=>({level:getNum(u.level),unlocked:u.isUnlocked,reward:String(u.reward)}))};}),warnings:STATE.warnings,alchemy:alchemyInfo(),postRa:postInfo(),pellePreparation:(()=>{try{const i=pellePrepInfo();return {filled:i.filled,total:i.total,achievements:i.achievements,rows:i.rows,ready:i.ready,missing:i.missing.map(x=>({name:x.resource.name,amount:x.amount,cap:x.cap}))};}catch(e){return {error:String(e.message||e)};}})(),resources:{EP:fmtDec(win.player.eternityPoints),IP:fmtDec(win.player.infinityPoints),RM:fmtDec(win.player.reality.realityMachines),shards:fmtDec(win.Effarig?.shardsGained),timeShards:fmtDec(win.Currency?.timeShards?.value),infinityPower:fmtDec(win.Currency?.infinityPower?.value)},api:{triad:typeof win.TimeStudy?.triad,blackHoleList:Array.isArray(win.BlackHoles?.list),alchemyResources:win.AlchemyResources?.all?.length,darkMatterDimensions:typeof win.Laitela?.maxAllDMDimensions,imaginaryUpgrade:typeof win.ImaginaryUpgrade}};return result;}catch(e){return {error:String(e.message||e)};}}
    function tick(){if(!STATE.running)return;try{
        const p=win.player,R=win.Ra;if(!p||!R)throw Error('게임 API 준비 안 됨');
        if(win.Pelle?.isDoomed===true||p.disablePostReality===true)throw Error('파멸/현실 제한 상태');
        if(R.isUnlocked!==true)throw Error('Ra 미해금: V 36/36 확인');
        loadPostCheckpoint();const observed=getNum(p.realities);if((post.lastObserved!==undefined&&observed<post.lastObserved)||(post.baseline&&BASE_TYPES.some(t=>sacValue(t)<post.baseline[t]))){post.baseline=null;post.ready=false;post.hardStarted=false;post.stage='대기';post.cycles=0;post.lastGoal=null;post.laitelaInitialized=false;post.laitelaRuns=0;post.laitelaRunActive=false;post.singularityCondenses=0;post.iuRun=null;post.iu42Boosted=false;post.iu42WaitSince=null;resetPostClock();}post.lastObserved=observed;
        if(post.hardStarted&&hardComplete()&&(post.laitelaInitialized||win.Laitela?.isRunning===true)){if(!post.laitelaInitialized)throw Error('라이텔라 자동화 체크포인트 확인 필요');laitelaTick();return;}
        if(post.hardStarted&&hardComplete()&&!post.laitelaInitialized){postVCompletionTick();return;}
        if(['Teresa','Effarig','Enslaved','Laitela','Alpha'].some(k=>win[k]?.isRunning===true))throw Error('다른 셀레스티얼 현실 실행 중: 먼저 종료');
        const ready=raReady();
        if(ready&&realityFull()&&(post.ready||post.hardStarted)){hardTick();return;}
        if(win.V.isRunning){STATE.status='강화 V 준비 · 선행 조건 재확인';act(hardExit,1000);return;}
        guard();extras();milestone();
        const eGoal=effarigGoal();
        if(eGoal==='sacrifice'&&spareGlyph('effarig')){
            stopAlchemyAuto();if(win.GlyphSacrificeHandler?.canSacrifice!==true)throw Error('E 글리프 희생 API/해금 상태 확인 필요');sacrificeSpare('effarig');
            STATE.status='에파리그 최초 희생';STATE.note='최고 E 글리프 1개 및 기본 25개 보호';return;
        }
        if(eGoal){
            stopAlchemyAuto();resetCapClock();STATE.status=eGoal==='perfect'?'E 글리프 100% · 7효과 파밍':'E 글리프 희생용 파밍';
            STATE.note='실제 현실 보상 선택 / 희생 기록 및 보존 대상 검증';
            if(R.isRunning){if(act(resetOnly,2000))STATE.lastSwitch=Date.now();return;}
            hold(win.Autobuyer?.eternity,'isActive',false);
            const combo=pool().some(g=>g.type==='effarig')?'EPIRT':'PIRTD';
            if(!equip(combo))return;progress('effarig');purchase(win.TimeStudy.reality);
            if(win.isRealityAvailable?.()===true)farmEffarigReward(eGoal);
            else if(win.TimeStudy.dilation?.isBought===true&&p.dilation.active!==true&&getExp(p.dilation.tachyonParticles)===-Infinity&&getExp(p.records.thisReality.maxEP)<4000&&Date.now()-STATE.lastAction>2000){act(()=>win.startDilatedEternity(true),2000);}
            return;
        }
        if(level('effarig')>=25&&!ySac()){alchemyTick();return;}
        const next=chooseFocus();if(!next){if(PETS.every(k=>level(k)>=target())){
            if(!raReady()||!realityFull()){post.stage='연금술 재충전';if(alchemyTick()&&!reserve().every(x=>x.have>=x.need))throw Error('글리프 27개 보존 확인 필요');return;}
            if(win.Ra.isRunning){act(resetOnly,1000);return;}
            if(postSacTick()){post.stage='강화 V 준비';syncGlyphCleanup();}return;
        }throw Error('다음 기억 해금 확인 필요');}
        stopAlchemyAuto();resetCapClock();const Rtarget=plannedCombo(next);
        // Give current run time to generate resources. Never reset just because reality is available.
        if(!R.isRunning || (!comboMatch(Rtarget)&&Date.now()-STATE.lastSwitch>=CONFIG.minSwitchMs)){
            STATE.status='글리프 준비 · '+NAMES[next];if(!enter(next,Rtarget))return;
        }else if(!R.isRunning){return;}
        // Remembrance follows actual selected target, even if the current combo is temporarily retained.
        if(R.remembrance.isUnlocked===true&&R.petWithRemembrance!==pet(next).name)R.petWithRemembrance=pet(next).name;
        STATE.focus=next;STATE.status='기억 육성 · '+NAMES[next];
        hold(win.Autobuyer?.eternity,'isActive',false);
        if(next==='v'||next==='enslaved')hold(win.Autobuyer?.bigCrunch,'isActive',false);
        else {const ab=win.Autobuyer?.bigCrunch;const original=STATE.restore.find(x=>x[0]===ab&&x[1]==='isActive');if(original)ab.isActive=original[2];}
        progress(next);
        STATE.note='글리프 '+letters(active())+' / 목표 '+Rtarget+' | 현실 자동 초기화 차단';
    }catch(e){STATE.note=String(e.message||e);console.error('[AD Ra]',e);stop('검증 중지');}finally{savePostCheckpoint();render();}}

    function view(){
        let rows=[];
        try{
            if(post.laitelaInitialized){
                const L=win.Laitela,iu=imaginaryPurchaseStatus();
                rows.push('라이텔라 완전 불안정화 '+(laitelaFullyDestabilized()?'완료':'진행 중')+' | 난이도 '+getNum(L?.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL+' | 허용 최고 차원 '+getNum(L?.maxAllowedDimension));
                rows.push('현실 완료 '+post.laitelaRuns+'회 | 암흑 물질 차원 '+(win.DarkMatterDimensions?.all||[]).filter(d=>d?.isUnlocked===true).length+'종 | 특이점 응축 '+post.singularityCondenses+'/'+SINGULARITY_CONDENSE_LIMIT);
                rows.push('허수 업그레이드 '+iu.bought+'/'+iu.total+' | 구매 가능 '+iu.available);
                if(imaginaryUpgrade(17).isBought!==true)rows.push(iu42Status());
                const waiting=iu.next;if(waiting&&waiting.id!==17&&waiting.id!==post.iuRun?.id)rows.push('다음 미구매: '+imaginaryLine(waiting));
                rows.push(singularityCapStatus());
                rows.push(laitelaAnnihilationStatus(readLaitelaAnnihilationInfo()));
            }else{
                rows=PETS.map(k=>NAMES[k]+' Lv.'+level(k)+'/'+target()+' | 조각/s '+fmtDec(pet(k).memoryChunksPerSecond));
                const r=reserve();rows.push('글리프 보존 '+r.reduce((n,x)=>n+Math.min(x.have,x.need),0)+'/27 / 여분 '+extraGlyphs().length+'개 / 자동정리 '+(win.player.reality.autoAutoClean?'ON':'OFF'));
                rows.push('E 최초 희생 '+(effarigSacDone()?'✓':'대기')+' / 100% 7효과 '+(hasPerfectEffarig()?'✓':'미확보'));
                if(STATE.status.includes('연금술')){rows.push('연금술 상한 '+BASE_TYPES.map(t=>t[0].toUpperCase()+':'+fmtDec(win.AlchemyResource?.[t]?.cap)).join(' '));rows.push('음악 구매 '+alc.musicGlyphs+'개 / 묶음 '+alc.musicBatches+' / 정제 '+alc.refined+' / 현실 '+alc.resets);}
            }
            if(STATE.status.includes('연금술')||STATE.status.includes('펠레 입장 준비'))rows.push('음악 글리프: '+alc.musicStatus);
        }catch(e){rows.push('현재 단계 정보 확인: '+e.message);}
        return {status:STATE.status,detail:[...rows,STATE.note,...Object.entries(STATE.warnings).map(([k,v])=>k+': '+v)].join('\n'),running:STATE.running};
    }
    function render(){} // The shared panel owns rendering.
    return {perfStatus:()=>STATE.status,sacrificePhase(){return post.stage==='희생 갱신 (최소 5초)'&&!post.ready;},sacrificeTypes(){return post.baseline?missingSac():[];},reset(internalOnly=false){if(!internalOnly)stop('초기화');resetPostClock();checkpointKey=null;iu15OwnershipKey=null;lastCheckpoint='';lastPostDarkBuy=0;Object.assign(post,{negativeOwned:false,previousNegative:null,previousPause:null,previousPulse:null});Object.assign(post,{baseline:null,cycles:0,ready:false,hardStarted:false,iu15Pending:null,iu15LockOwned:false,stage:'대기',lastGoal:null,lastObserved:undefined,laitelaInitialized:false,laitelaRuns:0,laitelaRunActive:false,singularityCondenses:0,glyphWeightPending:null,glyphWeightOverride:false,glyphWeightLastFail:0,iuRun:null,iu42Boosted:false,iu42WaitSince:null});Object.assign(STATE,{running:false,restore:[],focus:null,lastSwitch:0,lastBuy:0,lastAction:0,steps:0,warnings:{},note:'자동화 초기화'});Object.assign(autoFarm,{id:null,enabled:false,lastCount:null,cycles:0});Object.assign(alc,{lastMusic:0,lastSac:0,lastReset:0,runStart:0,refined:0,musicBatches:0,musicGlyphs:0,musicStatus:'대기',resets:0,lastBest:0,lastMusicBest:0,lastRefine:null,capMode:'대기',slowResets:0});resetCapClock();},start(){if(STATE.running)return;STATE.running=true;resetCapClock();STATE.lastSwitch=0;STATE.lastAction=0;STATE.status='Ra 준비';STATE.warnings={};},tick,stop,view,isRunning:()=>STATE.running,diagnosis,pellePrepInfo,canResumePostIU,canResumeV(){return raReady()&&win.V?.isFlipped===true;},protectsRow3EC5(){return STATE.running&&post.hardStarted&&!post.laitelaInitialized&&post.stage==='허수 3행 · EC5';}};
    })();
    let phase='stage12', handoffAt=0, exitRequested=false;
    const PRESET_GLYPHS = {
        "기본 현인도시": ["power", "infinity", "replication", "time", "dilation"],
        "테레사(현실)": ["replication", "replication", "replication", "time", "time"],
        "에파리그(현실)": ["power", "power", "power", "power", "time"],
        "이름없는자(현실)": ["power", "power", "power", "replication", "dilation"],
        "RM파밍": ["effarig", "replication", "replication", "power", "time"],
        "글리프파밍": ["effarig", "replication", "replication", "replication", "dilation"],
        "RM파밍(기본)": ["replication", "replication", "power", "time", "dilation"],
        "글리프파밍(기본)": ["replication", "replication", "replication", "time", "dilation"],
        "V(현실)": ["power", "replication", "replication", "time", "dilation"],
        "V(기사 DR)": ["dilation", "replication"],
        "V(기사 R)": ["replication"],
        "V(무글리프)": [],
        "V(반항성)": ["effarig", "replication", "dilation", "dilation", "dilation"],
        "V(반항성 기본)": ["replication", "replication", "dilation", "dilation", "dilation"],
        "V(치명적인 물질)": ["effarig", "power", "power", "power", "power"],
        "V(치명적인 물질 기본)": ["power", "power", "power", "power", "power"],
        "V(어린 소년)": ["effarig", "time", "time", "time", "time"],
        "V(어린 소년 기본)": ["power", "time", "time", "time", "time"],
        "V(영원한 햇살)": ["effarig", "replication", "replication", "replication", "time"],
        "V(영원한 햇살 기본)": ["replication", "replication", "replication", "time", "time"],
        "V(물질셉션)": ["effarig", "power", "dilation", "dilation", "dilation"],
        "V(물질셉션 기본)": ["power", "power", "dilation", "dilation", "dilation"],
        "라이텔라(YDDDD)": ["reality", "dilation", "dilation", "dilation", "dilation"],
        "라이텔라(YEDDD)": ["reality", "effarig", "dilation", "dilation", "dilation"]
    };

    const FULL_STUDY_TREE = "11,21,22,31,32,33,41,42,51,61,62,71,72,73,81,82,83,91,92,93,101,102,103,111,121,122,123,131,132,133,141,142,143,151,161,162,171,181,191,192,193,201,211,212,213,214,221,222,223,224,225,226,227,228,231,232,233,234|0";
    const EC12_STUDY_TREE = FULL_STUDY_TREE.split('|')[0].split(',').filter(id=>!['71','72','81','82','91','92','101','102'].includes(id)).join(',')+'|0';
    const SAC_ORDER = ["power", "infinity", "replication", "time", "dilation"];
    const GLYPH_LETTER={power:'P',infinity:'I',replication:'R',time:'T',dilation:'D',effarig:'E',reality:'Y',companion:'C'};
    // Keep enough of each type for every configured future preset, not just one of each.
    const GLYPH_RESERVE=Object.fromEntries(SAC_ORDER.map(t=>[t,5]));
    // Knight 6/6 is mandatory before other targets. Incidental game-awarded tiers are retained.
    const V_GOAL_ORDER=[0,1,2,5,4,3];
    const V_GOAL_NAMES=['글리프 기사','반항성','7개의 치명적인 물질','어린 소년','영원한 햇살','물질셉션'];
    const V_GOAL_PRESETS={1:['V(반항성)','V(반항성 기본)'],2:['V(치명적인 물질)','V(치명적인 물질 기본)'],3:['V(어린 소년)','V(어린 소년 기본)'],4:['V(영원한 햇살)','V(영원한 햇살 기본)'],5:['V(물질셉션)','V(물질셉션 기본)']};
    const V_AUTO_MARK='// AD V helper managed by Stage12';
    const V_AUTO_STUDIES='studies nowait purchase '+FULL_STUDY_TREE.split('|')[0];
    const IM_PURCHASE_INTERVAL=1000;
    const IM_PURCHASE_PASSES=5;

    const initialState = () => ({
        running: false,
        status: "[대기 중]",
        detail: "스텝 1 자동 시작 대기",
        realityStartTime: 0,
        lastSacTime: 0,
        firstRealityDone: false, firstPending: null,
        teresaDilation: false, normalDilationAttempted: false, vDilationAttempted: false,
        lastAction: 0, sacrificeStart: 0, lastRun: "", vEntryVerified: false,
        restore: [], baseline: null, firstReady: false,
        startupDone: false, automatorId: null, automatorNote: "준비 전",
        automatorStarted: false, automatorHeld: false, firstBaseline: null,
        startGlyphCount: 0, startGlyphTarget: 0, blackHoleDone: false, blackHolePurchases: 0,
        firstRecovery:false, firstProgressAt:0, firstBestEP:-Infinity, firstDilationExited:false,
        vGoal:null, vPreset:'', vCombo:'', vPhase:'', ecStartResult:'', glyphPreset:'', glyphNote:'', farmRecovery:false, farmBestEP:-Infinity, farmProgressAt:0, resetReason:'', lastResetAt:0, lastMilestone:'', firstAutomatorAllowed:false, vAutoId:null, vAutoMode:'', vAutoPrepAt:0, vAutoPrepGoal:null, lastSacType:'', lastIMCheck:0, imPurchases:0, tesseractPurchases:0, purchaseWarnings:{}, purchaseNote:""
    });
    const STATE=initialState();

    // Step 1 ends at Pelle eligibility; Step 2 owns optional Doom entry. The integrated controller owns guarded Endgame reset.
    function step1IUAllowed(u){const id=getNum(u?.id);return Number.isSafeInteger(id)&&id>=1&&id<=25;}
    function step1EntryUnblocked(){
        return win.Alpha?.isRunning===false&&win.LHC?.voidRunning===false&&
            win.LHC?.nullifiedVoidRunning===false&&win.player?.endgame?.overcharge?.isRunning===false;
    }
    function step1Remaining(info){
        if(info.ready)return 0;
        // Equal weight per required achievement row, alchemy resource, and Pelle unlock; not an ETA.
        const rows=win.Achievements.prePelleRows;
        const achieved=rows.reduce((sum,row)=>sum+(row.length?row.filter(a=>a?.isUnlocked===true).length/row.length:0),0);
        const alchemy=info.amounts.reduce((sum,x)=>sum+Math.min(1,Math.max(0,x.amount/25000)),0);
        const unlock=win.Pelle?.isUnlocked===true?1:0;
        const raw=100*(1-(achieved+alchemy+unlock)/(info.rows+info.total+1));
        return Math.min(100,Math.max(0.1,Math.ceil(raw*10)/10));
    }
    let step1RemainingValue=null,step1Cycle=null,step1Player=null,step1WasDoomed=false,step1Done=false,step1Fault=false,step1FaultMessage='';
    function createUI(){}
    function renderStatus(){}
    function beginStep1(){
        // Same initialization as the old start button, without touching game state.
        Object.assign(STATE,initialState());phase='stage12';handoffAt=0;exitRequested=false;
        STATE.running=true;STATE.status='[준비] 스텝 1';STATE.automatorNote='준비 중';
        STATE.lastAction=STATE.lastSacTime=STATE.realityStartTime=Date.now();
        STATE.firstProgressAt=STATE.farmProgressAt=STATE.lastResetAt=Date.now();
    }
    function haltStep1(reason){
        // Never touch a game in which this controller has not taken ownership.
        if(!STATE.running&&!RA.isRunning())return;
        STATE.running=false;
        try{if(RA.isRunning())RA.stop(reason);else stopExistingAutomator();}
        finally{restoreAutomation();syncGlyphCleanup();syncAutoEC();STATE.status=reason;}
    }
    function step1Boundary(p){
        // endgames > 0 is the native PlayerProgress.endgameUnlocked condition.
        // Do not automate the pre-Endgame game, Doom, or the reset/credits transition.
        return !!p&&getNum(p.endgames)>0&&p.disablePostReality===false&&p.isGameEnd===false&&
            win.Pelle?.isDoomed===false&&win.GameEnd?.removeAdditionalEnd!==true;
    }
    // Live handoff: Step 2 can enter Doom only after Step 1 has released its automation.
    win.__AD_ENDGAME_STEP1_HANDOFF__={ready(){
        if(!step1Done||step1Fault||STATE.running||RA.isRunning()||!step1Boundary(win.player))return false;
        if(step1Player!==win.player)return false;
        return integrated.preReady && !integrated.paused && !integrated.error && RA.pellePrepInfo(true).ready===true;
    }};
    function step1Tick(){
        try{
            const p=win.player;if(!p)return;
            const key=[String(p.records?.gameCreatedTime),String(p.records?.fullGameCompletions),String(p.endgames)].join(':');
            if(step1Cycle!==key||step1Player!==p||(step1WasDoomed&&win.Pelle?.isDoomed===false)){
                if(step1Cycle!==null){
                    // The new save is already live. Drop stale ownership without applying old settings to it.
                    restoreNativeFilter();RA.reset(true);Object.assign(STATE,initialState());
                    Object.assign(cleanStats,{refined:0,sacrificed:0,last:null,lastSac:0});
                    phase='stage12';handoffAt=0;exitRequested=false;
                }
                step1Player=p;step1Cycle=key;step1Done=false;step1Fault=false;step1FaultMessage='';step1RemainingValue=null;
            }
            step1WasDoomed=win.Pelle?.isDoomed===true;
            if(!step1Boundary(p)){haltStep1('스텝 1 범위 밖');step1RemainingValue=step1Done?0:null;return;}
            // Wait for game API initialization. Unknown values are never completion.
            if(!win.Ra||!win.V||!win.Glyphs||!win.AutomatorBackend||!Array.isArray(win.Achievements?.prePelleRows)||!Array.isArray(win.AlchemyResources?.all)||typeof win.Pelle?.isUnlocked!=='boolean')return;
            const info=RA.pellePrepInfo(true);
            if(info.ready){perf1.mark('pelle_ready_observed',{check:'before_controller'});step1Done=true;step1Fault=false;step1FaultMessage='';haltStep1('스텝 1 완료');perf1.mark('step1_stopped');return;}
            // If entry eligibility is later lost, resume from live state, not a stale completion flag.
            step1Done=false;
            if(step1Fault||!step1EntryUnblocked()){haltStep1('스텝 1 대기');return;}
            if(!STATE.running)beginStep1();
            controllerTick();
            if(!STATE.running){step1Fault=true;step1FaultMessage=String(STATE.detail||STATE.status||'상세 정보 없음');console.warn('[AD Step 1] 안전 중지:',STATE.status,STATE.detail);return;}
            const after=RA.pellePrepInfo(true);
            if(after.ready){perf1.mark('pelle_ready_observed',{check:'after_controller'});step1Done=true;haltStep1('스텝 1 완료');perf1.mark('step1_stopped');}
        }catch(e){
            step1Fault=true;step1FaultMessage=String(e?.message||e);console.error('[AD Step 1]',e);
            try{haltStep1('스텝 1 검증 중지');}catch(stopError){console.error('[AD Step 1 stop]',stopError);}
        }
    }

    // Unknown values must never be treated as successful conditions.
    function parseDecimalParts(val) {
        if (val === null || val === undefined) return { m: NaN, e: NaN };
        if (typeof val === 'object' || typeof val === 'function') {
            if (val.sign === 0) return { m: 0, e: 0 };
            if (typeof val.mantissa === 'number' && typeof val.exponent === 'number' && Number.isFinite(val.mantissa) && Number.isFinite(val.exponent)) {
                return { m: val.mantissa, e: val.exponent };
            }
            // Explicit conversion via textual representation of the logarithm, never implicit coercion.
            if (typeof val.log10 === 'function') {
                const log = val.log10();
                const n = typeof log === 'number' ? log : Number(String(log));
                if (Number.isFinite(n)) return { m: Math.pow(10, n - Math.floor(n)), e: Math.floor(n) };
                if (n === Infinity || (typeof val.layer === 'number' && val.layer >= 2 && val.sign > 0 && val.mag > 0)) return { m: 1, e: Infinity };
            }
        }
        const text = String(val).trim();
        const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:e([+-]?\d+(?:\.\d+)?))?$/i.exec(text);
        if (!match) return { m: NaN, e: NaN };
        const m = Number(match[1]), e = Number(match[2] || 0);
        if (m === 0) return { m: 0, e: 0 };
        const shift = Math.floor(Math.log10(Math.abs(m)));
        return { m: m / Math.pow(10, shift), e: e + shift };
    }
    function getExp(val) {
        const {m,e} = parseDecimalParts(val);
        if (m === 0) return -Infinity;
        return m > 0 ? e + Math.log10(m) : NaN;
    }
    function getNum(val) {
        if (typeof val === 'number') return val;
        const {m,e} = parseDecimalParts(val);
        return m === 0 ? 0 : m * Math.pow(10,e);
    }
    function fmtDec(val) {
        if (val == null) return '확인 불가';
        const {m,e} = parseDecimalParts(val);
        if (Number.isNaN(m) || !Number.isFinite(e)) return String(val);
        if (m === 0) return '0';
        return e >= 0 && e < 6 ? (m * Math.pow(10,e)).toLocaleString('ko-KR',{maximumFractionDigits:2}) : `${m.toFixed(2)}e${e}`;
    }
    const flag = (val, name) => { if (typeof val !== 'boolean') throw Error(`${name} 완료/해금 API 확인 필요`); return val; };
    const method = (obj, key) => { if (typeof obj?.[key] !== 'function') throw Error(`${key} API 없음 (F12 진단 필요)`); };
    const elapsed = () => Date.now() - STATE.lastAction;
    function act(fn, delay = 2000) { if (elapsed() < delay) return false; STATE.lastAction = Date.now(); fn(); return true; }
    function status(step, detail) { STATE.status = step; STATE.detail = detail; }
    function stopWith(step, detail) {
        STATE.running = false; try {stopExistingAutomator();} catch(e) {console.warn(e);} restoreAutomation(); syncGlyphCleanup();syncAutoEC(); status(step, detail);

    }
    function restoreAutomation() {
        for (const [obj, key, value] of STATE.restore.splice(0)) {
            try { obj[key] = value; } catch (e) { console.warn('[AD v2.30] 자동화 복원 실패',e); }
        }
    }
    function holdSetting(obj,key,value) {
        if(!obj || !(key in obj)) return;
        if(!STATE.restore.some(x=>x[0]===obj&&x[1]===key)) STATE.restore.push([obj,key,obj[key]]);
        obj[key]=value;
        if(obj[key]!==value) throw Error('설정 제어 실패: '+key);
    }
    // Auto-EC is independent of the Automator. Keep it enabled for preparation.
    // EC4/EC12 may fail when an automatic completion tightens their restriction.
    function syncAutoEC(enteringId = 0) {
        const p=win.player;
        if(!p?.reality || typeof p.reality.autoEC !== 'boolean')return;
        const current=getNum(p.challenge?.eternity?.current);
        const protectRow3EC5=(current===5||enteringId===5)&&phase==='ra'&&RA?.protectsRow3EC5?.()===true;
        const protectedEC = current===4 || current===12 || enteringId===4 || enteringId===12 || protectRow3EC5;
        p.reality.autoEC = !protectedEC;
    }
    // Fresh snapshots only: never cache glyph ranks across native purchases, cleanup or reset.
    function reserveForType(all,t){
        const same=all.filter(g=>g.type===t);
        if(SAC_ORDER.includes(t))return same.sort((a,b)=>Number(qualifies(b))-Number(qualifies(a))||score(a,b)).slice(0,5);
        if(t==='effarig')return same.sort((a,b)=>Number(perfectEffarig(b))-Number(perfectEffarig(a))||Number(qualifies(b))-Number(qualifies(a))||score(a,b)).slice(0,1);
        if(t==='reality')return same.sort(score).slice(0,1);
        return [];
    }
    function protectedReserve(candidate) {
        const all=[...activeGlyphs(),...invGlyphs()], keep=new Set();
        if(candidate&&!all.includes(candidate))all.push(candidate);
        for(const t of [...SAC_ORDER,'effarig','reality'])for(const g of reserveForType(all,t))keep.add(g);
        return keep;
    }
    function candidateIsReserved(candidate){
        const all=[...activeGlyphs(),...invGlyphs()];
        if(!all.includes(candidate))all.push(candidate);
        return reserveForType(all,candidate.type).includes(candidate);
    }
    // Only generated/sacrificable types are managed; companion/cursed and unknown types are untouched.
    const CLEAN_TYPES=[...SAC_ORDER,'effarig','reality'];
    const cleanStats={refined:0,sacrificed:0,last:null,lastSac:0};
    function extraGlyphs(keep=protectedReserve()){return invGlyphs().filter(g=>CLEAN_TYPES.includes(g.type)&&!keep.has(g));}
    function refineGain(g){
        if(g.type==='reality'||win.Ra?.unlocks?.unlockGlyphAlchemy?.isUnlocked!==true||win.AlchemyResource?.[g.type]?.isUnlocked!==true)return 0;
        const H=win.GlyphSacrificeHandler;
        return typeof H?.glyphRefinementGain==='function'?getNum(H.glyphRefinementGain(g)):0;
    }
    // Preserve 27 script reserves while letting the game perform all actual cleanup and removal.
    const nativeFilter={hooks:[],enabled:false,error:''};
    const cleanupExclusions=new Set();
    function targetedSacrifice(){return phase==='ra'&&RA.sacrificePhase();}
    function keepCandidate(g){
        if(!g||!CLEAN_TYPES.includes(g.type))return true;
        if(cleanupExclusions.has(g.type))return true;
        if(targetedSacrifice()&&RA.sacrificeTypes().includes(g.type))return true;
        return candidateIsReserved(g);
    }
    function installNativeFilter(){
        const F=win.AutoGlyphProcessor,G=win.Glyphs;
        if(nativeFilter.hooks.length&&nativeFilter.hooks.every(h=>h.obj[h.key]===h.wrapper))return true;
        if(nativeFilter.hooks.length)restoreNativeFilter();
        // Keep cleanup inside the game's own purge and autoClean APIs; only guard the script's 27 reserves.
        const entries=[[F,'wouldKeep'],[F,'pick'],[G,'isObjectivelyUseless']];
        if(entries.some(([obj,key])=>typeof obj?.[key]!=='function')){nativeFilter.error='필터/정리 API 없음';return false;}
        try{
            for(const [obj,key] of entries){
                const original=obj[key];let wrapper;
                if(key==='wouldKeep')wrapper=function(g){return STATE.running?keepCandidate(g):original.call(this,g);};
                else if(key==='isObjectivelyUseless')wrapper=function(g,threshold,inventoryIn){
                    if(STATE.running&&inventoryIn===undefined&&CLEAN_TYPES.includes(g?.type)&&keepCandidate(g))return false;
                    return original.call(this,g,threshold,inventoryIn);
                };
                if(key==='pick')wrapper=function(gs){
                    if(!STATE.running||!Array.isArray(gs)||!gs.length)return original.call(this,gs);
                    const upgrades=gs.filter(g=>CLEAN_TYPES.includes(g?.type)&&candidateIsReserved(g));
                    if(upgrades.length)return original.call(this,upgrades);
                    if(targetedSacrifice()){
                        const wanted=gs.filter(g=>RA.sacrificeTypes().includes(g?.type));
                        if(wanted.length)return original.call(this,wanted);
                    }
                    const candidates=gs.filter(g=>CLEAN_TYPES.includes(g?.type));
                    if(!candidates.length)return original.call(this,gs);
                    const sac=win.player.reality.glyphs.sac;
                    return candidates.slice().sort((a,b)=>{
                        const ra=refineGain(a),rb=refineGain(b);
                        if(ra!==rb&&(ra>0||rb>0)&&!targetedSacrifice())return rb>ra?1:-1;
                        const x=getExp(sac[a.type]),y=getExp(sac[b.type]);return (x===y?0:x<y?-1:1)||score(a,b);
                    })[0];
                };
                obj[key]=wrapper;if(obj[key]!==wrapper)throw Error(key+' 연결 실패');
                nativeFilter.hooks.push({obj,key,original,wrapper});
            }
            nativeFilter.error='';return true;
        }catch(e){restoreNativeFilter();nativeFilter.error=String(e.message||e);return false;}
    }
    function restoreNativeFilter(){
        for(const h of nativeFilter.hooks.splice(0).reverse())if(h.obj[h.key]===h.wrapper)h.obj[h.key]=h.original;
        nativeFilter.enabled=false;
    }
    function syncGlyphCleanup(){
        const p=win.player?.reality;if(!p)return false;
        if('applyFilterToPurge' in p)p.applyFilterToPurge=false;
        if(!STATE.running){restoreNativeFilter();p.autoAutoClean=false;return false;}
        const unlocked=win.EffarigUnlock?.glyphFilter?.isUnlocked===true;
        const f=p.glyphs?.filter;
        if(unlocked&&f){
            const mode=win.AUTO_GLYPH_SCORE?.SPECIFIED_EFFECT;
            if(mode!==undefined){f.select=mode;for(const t of [...SAC_ORDER,'effarig'])if(f.types?.[t]){const c=f.types[t];c.rarity=100;c.effectCount=t==='effarig'&&getNum(win.Ra?.pets?.effarig?.level)>=10?7:0;c.specifiedMask=0;}}
            const trash=targetedSacrifice()||win.Ra?.unlocks?.unlockGlyphAlchemy?.isUnlocked!==true?win.AUTO_GLYPH_REJECT?.SACRIFICE:win.AUTO_GLYPH_REJECT?.REFINE_TO_CAP;
            if(trash!==undefined)f.trash=trash;
        }
        const linked=installNativeFilter();
        nativeFilter.enabled=!!linked;
        const unlock=win.VUnlocks?.autoAutoClean;
        p.autoAutoClean=!!(linked&&unlocked&&(unlock?.canBeApplied===true||(unlock?.canBeApplied===undefined&&unlock?.isUnlocked===true))&&!targetedSacrifice());
        return p.autoAutoClean;
    }
    function inventoryInfo(){
        const G=win.Glyphs, keep=protectedReserve(), extras=extraGlyphs(keep);
        return {free:getNum(G?.freeInventorySpace),protectedSlots:getNum(G?.protectedSlots),inventory:invGlyphs().length,active:activeGlyphs().length,keep:keep.size,extras:extras.length,extraTypes:Object.fromEntries(CLEAN_TYPES.map(t=>[t,extras.filter(g=>g.type===t).length])),unknown:invGlyphs().filter(g=>!CLEAN_TYPES.includes(g.type)).map(g=>({type:g.type,idx:getNum(g.idx)})),autoClean:win.player.reality.autoAutoClean,nativeFilter:{linked:nativeFilter.enabled,error:nativeFilter.error,mode:win.player.reality.glyphs.filter?.select,trash:win.player.reality.glyphs.filter?.trash},remaining:extras.map(g=>({type:g.type,level:fmtDec(g.level),rarity:rarity(g),idx:getNum(g.idx)}))};
    }
    function cleanupExtras(exclude=[]){
        syncGlyphCleanup();
        if(targetedSacrifice())exclude=[...new Set([...exclude,...RA.sacrificeTypes()])];
        if(win.GlyphSacrificeHandler?.canSacrifice!==true||!nativeFilter.enabled)return;
        const G=win.Glyphs;
        const clean=G?.autoClean;
        if(typeof clean!=='function')return;
        const mode=win.player.reality.glyphs.filter?.trash;
        const targets=extraGlyphs().filter(g=>!exclude.includes(g.type)).map(g=>({glyph:g,gain:refineGain(g)}));
        cleanupExclusions.clear();for(const type of exclude)cleanupExclusions.add(type);
        try{clean.call(G);}finally{cleanupExclusions.clear();}
        const remaining=new Set(invGlyphs());
        for(const {glyph,gain} of targets){
            if(remaining.has(glyph))continue;
            const refined=mode===win.AUTO_GLYPH_REJECT?.REFINE||(mode===win.AUTO_GLYPH_REJECT?.REFINE_TO_CAP&&gain>0);
            if(refined){cleanStats.refined++;cleanStats.last='정제 '+glyph.type;}
            else{cleanStats.sacrificed++;cleanStats.last='희생 '+glyph.type;cleanStats.lastSac=STATE.lastSacTime=Date.now();}
        }
    }
    // Request enough normal inventory space before generating or unequipping glyphs.
    // Never change protected rows or move glyphs to protected slots.
    function waitGlyphSpace(required,exclude=[]){
        syncGlyphCleanup();
        const G=win.Glyphs;
        if(getNum(G?.freeInventorySpace)>=required)return true;
        cleanupExtras(exclude);
        return getNum(G?.freeInventorySpace)>=required;
    }
    function guardResetAutomation() {
        syncAutoEC();
        const ab=win.Autobuyer?.reality, a=win.AutomatorBackend?.state, p=win.player.reality;
        holdSetting(ab,'isActive',false);
        holdSetting(a,'repeat',activeRun()==='V' && STATE.vAutoMode==='maintain' && getNum(a?.topLevelScript)===STATE.vAutoId); holdSetting(a,'forceRestart',false);
        // The game auto-cleans after realities and on explicit inventory-space requests.
        syncGlyphCleanup(); holdSetting(p,'respec',false);
        // Shared dynamic filter owns selection settings.
        if(STATE.startupDone && activeRun()!=='V' && (!STATE.firstAutomatorAllowed || STATE.firstRealityDone)) stopExistingAutomator();
    }
    // Select an existing script without editing its contents or inventing an ID.
    function chooseAutomatorId() {
        const A = win.AutomatorBackend, a = win.player.reality?.automator;
        const scripts = a?.scripts || {};
        const valid = id => {
            const n = getNum(id);
            return Number.isSafeInteger(n) && n > 0 &&
                typeof scripts[n]?.content === 'string' && scripts[n].content.trim().length > 0 && !scripts[n].content.startsWith(V_AUTO_MARK) && !scripts[n].content.startsWith('// AD Stage 3 Alchemy Helper') ? n : null;
        };
        const active = A?.isOn === true || A?.isRunning === true;
        const candidates = active ? [a?.state?.topLevelScript, a?.state?.editorScript] :
            [a?.state?.editorScript, a?.state?.topLevelScript];
        for (const id of candidates) { const n = valid(id); if (n !== null) return n; }
        const ids = Object.keys(scripts).map(valid).filter(n => n !== null);
        return ids.length === 1 ? ids[0] : null;
    }
    function stopExistingAutomator() {
        const A = win.AutomatorBackend;
        if (!A || (A.isOn !== true && A.isRunning !== true)) return;
        method(A,'stop'); A.stop();
        if (A.isOn === true || A.isRunning === true) throw Error('기존 오토메이터 정지 실패');
    }
    function startSavedAutomator() {
        const A = win.AutomatorBackend;
        if (!A) { STATE.automatorNote='API 없음 - 통합 스크립트로 진행'; return; }
        if (STATE.automatorId === null) {
            STATE.automatorId = chooseAutomatorId();
            if (STATE.automatorId === null) { STATE.automatorNote='선택된 비어 있지 않은 스크립트 없음 - 통합 스크립트로 진행'; STATE.automatorAttempted=true; return; }
        }
        if (win.Player?.automatorUnlocked === false) { STATE.automatorNote='게임 내 해금 대기'; return; }
        method(A,'start');
        // start() defaults to RUN; explicit mode is a verified game enum.
        A.start(STATE.automatorId, win.AUTOMATOR_MODE?.RUN ?? 2);
        STATE.automatorStarted = A.isRunning === true;
        STATE.automatorNote = STATE.automatorStarted ?
            `재실행 완료 (${A.scriptName || STATE.automatorId})` : '재실행 실패 - 통합 스크립트로 진행 (진단 확인)';
        STATE.automatorAttempted = true;
    }
    function startup(run) {
        const p=win.player;
        // The initial Endgame save has 100 realities. Any verified earlier celestial completion or >100 realities proves the first step already happened.
        if(firstRealityVerified())STATE.firstRealityDone=true;
        if(STATE.firstRealityDone&&(blackHoleReady()||(run&&win.BlackHoles?.arePermanent===true))){STATE.blackHoleDone=true;if(run==='V')STATE.vEntryVerified=true;}
        if (!STATE.firstRealityDone && run) throw Error('첫 일반 현실 전 '+run+' 현실이 진행 중입니다. 일반 현실에서 시작해주세요.');
        STATE.automatorId = chooseAutomatorId();
        STATE.automatorAttempted = false;
        stopExistingAutomator();
        if (!run && !STATE.firstRealityDone) {
            const ownedTypes=[...activeGlyphs(),...invGlyphs()].map(g=>g.type);
            const absent=SAC_ORDER.filter(t=>!ownedTypes.includes(t));
            if(absent.length) throw Error('기본 글리프 미보유: '+absent.join(', ')+' / 5종 확보 후 다시 실행해주세요.');
            if(!equipBestPreset('기본 현인도시')) {if(!waitGlyphSpace(activeGlyphs().length+1)){status('[1/11] 글리프 교체 공간 확보 중',STATE.glyphNote);return;}throw Error('초기 기본 글리프 장착 확인 실패: '+STATE.glyphNote);}
            const types = activeGlyphs().map(g=>g.type);
            const missing = SAC_ORDER.filter(t=>!types.includes(t));
            STATE.startGlyphCount = 5-missing.length;
            STATE.startGlyphTarget = 5;
            if (missing.length) throw Error('기본 글리프 5종 장착 실패: '+missing.join(', ')+' / 슬롯 및 인벤토리 확인 필요. 오토메이터는 재실행하지 않았습니다.');
        }
        // Record BEFORE restarting: the existing Automator can finish a Reality between two 500ms ticks.
        STATE.firstBestEP=getExp(win.player.records.thisReality.maxEP); STATE.firstProgressAt=Date.now();
        STATE.firstBaseline = getNum(win.player.realities); STATE.firstRewardRef=p.records?.recentRealities?.[0];
        if (!Number.isFinite(STATE.firstBaseline)) throw Error('첫 일반 현실 기준 횟수 확인 실패');
        // Resume an already advanced save without forcing another ordinary Reality.
        if(firstRealityVerified()) STATE.firstRealityDone=true;
        const src=win.player.reality?.automator?.scripts?.[STATE.automatorId]?.content||'';
        const lines=src.split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith('//')&&!x.startsWith('#'));
        const known=lines.length>0 && /^reality$/i.test(lines.at(-1)) && lines.slice(0,-1).every(x=>/^(studies (respec|(?:nowait )?purchase [\d,\s-]+)|infinity|eternity|start dilation|pause \d+(?:ms|s))$/i.test(x));
        STATE.firstAutomatorAllowed=!STATE.firstRealityDone && known;
        if(STATE.firstAutomatorAllowed){if(!waitGlyphSpace(2)){status('[1/11] 보상 공간 확보 중','인벤토리 정리 대기');return;}startSavedAutomator();}
        else STATE.automatorNote='통합 스크립트 직접 제어 (기존 원본 유지)';
        STATE.startupDone = true;
        STATE.lastAction = Date.now();
        status('[1/11] 초기 준비 완료', `글리프 ${STATE.startGlyphCount}/${STATE.startGlyphTarget} 장착 확인${STATE.startGlyphTarget===0?' (보유 기본 글리프 없음 또는 슬롯 없음)':''}\n첫 일반 현실 기준: ${STATE.firstBaseline.toLocaleString()}회`);
    }
    // Only pause during goals that must not be reset by an independent script.
    // Never edit the Automator script; resume once when the protected stage has ended.
    function syncAutomator(protect) {
        if(protect || STATE.firstRealityDone || !STATE.firstAutomatorAllowed){
            stopExistingAutomator(); STATE.firstAutomatorAllowed=false; STATE.automatorHeld=true;
            STATE.automatorNote='통합 제어: 현실 반복/강제 재시작 OFF';
        }
    }
    function vHelperContent(mode){
        const commands=mode==='prepareDilation'?['infinity','eternity',V_AUTO_STUDIES,'start dilation','pause 1s']:
            mode==='prepare'?['infinity','eternity',V_AUTO_STUDIES,'pause 1s']:[V_AUTO_STUDIES,'pause 1s'];
        return [V_AUTO_MARK,...commands].join('\n');
    }
    function vHelper(mode){
        const A=win.AutomatorBackend, scripts=win.player.reality.automator.scripts;
        const content=vHelperContent(mode), repeat=mode==='maintain';
        if(!A || win.Player?.automatorUnlocked!==true)throw Error('V 보조 오토메이터 해금/API 확인 필요');
        let id=STATE.vAutoId;
        if(!scripts[id]?.content?.startsWith(V_AUTO_MARK)) {
            const entry=Object.values(scripts).find(x=>x.name==='AD V Helper'&&x.content?.startsWith(V_AUTO_MARK));
            id=entry?getNum(entry.id):null;
        }
        if(id===null){
            stopExistingAutomator();
            if(Object.keys(scripts).length>=20)throw Error('오토메이터 슬롯 20개 사용 중: 보조 스크립트 슬롯 필요');
            if(Object.values(scripts).reduce((sum,x)=>sum+(x.content?.length||0),0)+content.length>60000)throw Error('오토메이터 전체 글자 제한 초과');
            method(A,'newScript');method(A,'saveScript');
            const created=A.newScript();id=getNum(created.id);
            if(!Number.isSafeInteger(id)||!scripts[id])throw Error('V 보조 오토메이터 생성 확인 실패');
            created.name='AD V Helper'; A.saveScript(id,content);
        }else if(scripts[id].content!==content){
            stopExistingAutomator();method(A,'saveScript'); A.saveScript(id,content);
        }
        STATE.vAutoId=id; STATE.vAutoMode=mode;
        if(scripts[id].content!==content)throw Error('V 보조 오토메이터 저장 확인 실패');
        holdSetting(A.state,'repeat',repeat);holdSetting(A.state,'forceRestart',false);
        if(A.isRunning!==true || getNum(A.state.topLevelScript)!==id){
            stopExistingAutomator();method(A,'start'); A.start(id,win.AUTOMATOR_MODE?.RUN??2);
            if(A.isRunning!==true)throw Error('V 보조 오토메이터 실행 실패: 진단 확인');
        }
        STATE.automatorNote='V 보조 실행 중 ('+(repeat?'연구 지원 / 현실·영원 초기화 명령 없음':'초기 준비 1회')+')';
    }
    // Return true while the one-shot preparation is running. Subsequent control is direct.
    function prepareVAutomator(goal){
        const p=win.player,A=win.AutomatorBackend,C=win.EternityChallenge;
        if(goal.id===3){syncAutomator(true);STATE.automatorNote='어린 소년: 오토메이터 정지';return false;}
        const inEC=C?.isRunning===true || getNum(p.challenge.eternity.current)>0;
        const wantDilation=goal.id===0||goal.id===1||goal.id===5;
        // Never run an Eternity command after entering dilation or any EC.
        if(inEC||p.dilation.active===true){STATE.vAutoPrepGoal=goal.id;STATE.vAutoPrepAt=0;vHelper('maintain');return false;}
        if(STATE.vAutoPrepGoal!==goal.id){
            STATE.vAutoPrepGoal=goal.id;STATE.vAutoPrepAt=Date.now();
            vHelper(wantDilation?'prepareDilation':'prepare');return true;
        }
        if(STATE.vAutoPrepAt && Date.now()-STATE.vAutoPrepAt<6000 && A?.isRunning===true && getNum(A.state.topLevelScript)===STATE.vAutoId){
            STATE.automatorNote='V 보조 실행 중 (초기 준비 1회)';return true;
        }
        STATE.vAutoPrepAt=0;vHelper('maintain');return false;
    }
    function activeRun() {
        const runs = ['Teresa','Effarig','Enslaved','V','Ra','Laitela','Pelle','Alpha'].filter(n => win[n]?.isRunning === true);
        if (runs.length > 1) throw Error('셀레스티얼 현실 상태 충돌: '+runs.join(', '));
        return runs[0] || '';
    }
    const activeGlyphs = () => (win.player.reality.glyphs.active || []).filter(g => g && g.type !== 'companion');
    const invGlyphs = () => (win.player.reality.glyphs.inventory || []).filter(Boolean);
    const score = (a,b) => {
        const x=getExp(a.level), y=getExp(b.level);
        if (x!==y) return x>y ? -1:1;
        const u=getNum(a.strength),v=getNum(b.strength);
        return u===v ? 0 : u>v ? -1:1;
    };
    function glyphCombo(gs) {return gs.map(g=>GLYPH_LETTER[g.type]||g.type).join('');}
    function presetTarget(name) {
        const pool=[...activeGlyphs(),...invGlyphs()];
        const slots=getNum(win.Glyphs?.activeSlotCount);
        const companions=(win.player.reality.glyphs.active||[]).filter(g=>g?.type==='companion');
        if(!Number.isSafeInteger(slots)||slots<0) throw Error('글리프 슬롯 API 확인 필요');
        let resolved=name;
        if((name==='RM파밍'||name==='글리프파밍') && !pool.some(g=>g.type==='effarig')) resolved=name+'(기본)';
        if(!PRESET_GLYPHS[resolved]) throw Error('알 수 없는 글리프 조합: '+name);
        const target=PRESET_GLYPHS[resolved].slice(0,Math.max(0,slots-companions.length));
        return {resolved,target,pool,slots,companions};
    }
    function laitelaGlyphPresetName(){
        const pool=[...activeGlyphs(),...invGlyphs()],slots=getNum(win.Glyphs?.activeSlotCount),companions=(win.player.reality.glyphs.active||[]).filter(g=>g?.type==='companion').length;
        if(!Number.isSafeInteger(slots)||slots-companions<5)return '';
        const count=t=>pool.filter(g=>g.type===t).length;
        if(count('reality')>=1&&count('dilation')>=4)return '라이텔라(YDDDD)';
        if(count('reality')>=1&&count('effarig')>=1&&count('dilation')>=3)return '라이텔라(YEDDD)';
        return '';
    }
    function equipBestPreset(name) {
        const G=win.Glyphs, active=activeGlyphs();
        const {resolved,target,pool,slots,companions}=presetTarget(name);
        STATE.glyphPreset=resolved;
        const chosen=[];
        for(const t of target){
            const g=pool.filter(g=>g.type===t&&!chosen.includes(g)).sort(t==='effarig'?(a,b)=>Number(qualifies(b)&&effectCount(b)>=7)-Number(qualifies(a)&&effectCount(a)>=7)||effectCount(b)-effectCount(a)||score(a,b):score)[0];
            if(!g){STATE.glyphNote=resolved+' / '+(GLYPH_LETTER[t]||t)+' 부족, 기존 장착 유지';return false;}
            chosen.push(g);
        }
        const check=()=>{const now=activeGlyphs(); const ok=now.length===target.length&&now.map(g=>g.type).sort().join(',')===target.slice().sort().join(',');
            STATE.glyphNote=resolved+' '+glyphCombo(now)+' / 목표 '+target.map(t=>GLYPH_LETTER[t]||t).join('')+(ok?' ✓':' (장착 미완료)');return ok;};
        if(check())return true;
        // Do not swap inside a celestial Reality. Switch only before entry.
        if(activeRun())return false;
        if(active.length){
            if(companions.length){STATE.glyphNote+=' / 동반자 장착 상태 수동 확인';return false;}
            if(!waitGlyphSpace(active.length)){STATE.glyphNote+=' / 인벤토리 공간 확보 중';return false;}
            method(G,'unequipAll');G.unequipAll(true);
            if(activeGlyphs().length) return false;
        }
        method(G,'equip');
        for(const g of chosen){
            if(!invGlyphs().includes(g))continue;
            const idx=Array.from({length:slots},(_,i)=>i).find(i=>!win.player.reality.glyphs.active.some(a=>a&&getNum(a.idx)===i));
            if(idx===undefined)break;
            G.equip(g,idx);
        }
        const ok=check();syncGlyphCleanup();return ok;
    }
    function purchase(study) { if (study && study.isBought===false && study.canBeBought===true) { method(study,'purchase'); study.purchase(true); } }
    function buyFullStudiesAndUpgrades({dilation=true,reality=true,normal=true,spendRM=true,studyTree=FULL_STUDY_TREE}={}) {
        const T=win.TimeStudy;
        if (!T) throw Error('TimeStudy API 없음');
        if (normal && win.TimeStudyTree) {
            const tree=new win.TimeStudyTree(studyTree);
            win.TimeStudyTree.commitToGameState(tree.purchasedStudies);
        }
        if (dilation) {
            purchase(T.dilation);
            if (typeof T.timeDimension==='function') for(let tier=5;tier<=8;tier++) purchase(T.timeDimension(tier));
        }
        if (reality) purchase(T.reality);
        for (const group of [win.DilationUpgrade,...(spendRM?[win.RealityUpgrade]:[]),win.Perk]) {
            if (!group) continue;
            const items=Array.isArray(group.all)?group.all:Object.values(group);
            for(const item of items) if(item && item.canBeBought===true && typeof item.purchase==='function') item.purchase();
        }
        // Do not indiscriminately buy Effarig reward bits or other celestial unlocks.
    }
    function normalReadiness() {
        const T=win.TimeStudy,p=win.player;
        return {maxEP:fmtDec(p.records.thisReality.maxEP),maxEPExp:getExp(p.records.thisReality.maxEP),
            dilation:p.dilation.active===true,tp:fmtDec(p.dilation.tachyonParticles),
            studies:[T.dilation,...[5,6,7,8].map(i=>T.timeDimension(i)),T.reality].map((t,i)=>({name:['팽창','TD5','TD6','TD7','TD8','현실'][i],bought:t.isBought,canBuy:t.canBeBought,affordable:t.isAffordable})),
            tt:fmtDec(win.Currency?.timeTheorems?.value),firstPerk:win.Perk?.firstPerk?.isBought,
            achievementsMissing:Array.isArray(win.Achievements?.preReality)?win.Achievements.preReality.filter(a=>!a.isUnlocked).map(a=>String(a.id)):[],
            canEternity:win.Player?.canEternity,gainEP:typeof win.gainedEternityPoints==='function'?fmtDec(win.gainedEternityPoints()):'API 없음'};
    }
    function normalDetail() {
        const r=normalReadiness();
        return '최고 EP: '+r.maxEP+' / 1e4000\n시간팽창: '+(r.dilation?'활성':'일반')+' / TP: '+r.tp+'\n미구매 연구: '+(r.studies.filter(t=>!t.bought).map(t=>t.name).join(', ')||'없음')+' / TT: '+r.tt;
    }
    // The in-game script is started once as requested. If it is trapped in dilation,
    // hold it until a legitimate ordinary Reality completes, not just until the next tick.
    function normalProgress(kind) {
        const p=win.player, first=kind==='first';
        const holdKey=first?'firstRecovery':'farmRecovery', bestKey=first?'firstBestEP':'farmBestEP', timeKey=first?'firstProgressAt':'farmProgressAt';
        const best=getExp(p.records.thisReality.maxEP), now=Date.now();
        if(best>STATE[bestKey]+1){STATE[bestKey]=best;STATE[timeKey]=now;}
        const A=win.AutomatorBackend;
        const hasTP=getExp(p.dilation.tachyonParticles)>-Infinity && !Number.isNaN(getExp(p.dilation.tachyonParticles));
        const hasDT=getExp(p.dilation.dilatedTime)>-Infinity && !Number.isNaN(getExp(p.dilation.dilatedTime));
        const stalled=now-STATE[timeKey]>=10000;
        // Exit an already productive dilated run if the Reality EP gate is still closed.
        if(p.dilation.active===true && best<4000 && (hasTP||hasDT||stalled)) STATE[holdKey]=true;
        // Also take over if the Automator has stopped and has no way to make a Reality.
        if(A?.isRunning!==true && (stalled || STATE.firstRealityDone || !STATE.firstAutomatorAllowed)) STATE[holdKey]=true;
        if(stalled && !p.dilation.active && best<4000 && win.Player?.canEternity===true && typeof win.gainedEternityPoints==='function' && getExp(win.gainedEternityPoints())>=4000) STATE[holdKey]=true;
        syncAutomator(STATE[holdKey]);
        if(realityReady()) return false;
        if(!STATE[holdKey]) return false;
        if(p.dilation.active===true){
            method(win,'eternity');act(()=>{perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true}));if(p.dilation.active!==true){STATE.normalDilationAttempted=true;if(first)STATE.firstDilationExited=true;}},500);
            return true;
        }
        // If no TP exists, permit one initial entry and then exit on the following tick.
        // Never bounce back into dilation after the recovery exit.
        if(!STATE.normalDilationAttempted && !hasTP && !hasDT && win.TimeStudy.dilation?.isBought===true && !(first&&STATE.firstDilationExited)){
            if(initialDilation('normal'))return true;
        }
        // Ordinary eternity only when it improves EP substantially or crosses the goal;
        // do not reset every tick while the game is accumulating resources.
        if(win.Player?.canEternity===true && typeof win.gainedEternityPoints==='function'){
            const gain=getExp(win.gainedEternityPoints()), current=getExp(p.eternityPoints);
            if(gain>=4000 && best<4000 || gain>current+1) {
                method(win,'eternity');act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)),1500);return true;
            }
        }
        return false;
    }
    function realityReady() { method(win,'isRealityAvailable'); return flag(win.isRealityAvailable(),'isRealityAvailable'); }
    function doReality(reason='현재 단계 보상 확보', minMs=2000) {
        if(!realityReady() || Date.now()-STATE.lastResetAt<minMs) return false;
        if(!ensureGlyphSpace()) return false;
        method(win,'autoReality');
        return act(()=>{syncAutomator(true); STATE.resetReason=reason; STATE.lastResetAt=Date.now(); perf1.invoke('autoRealityRequest',()=>win.autoReality()); STATE.normalDilationAttempted=false; STATE.farmRecovery=false; STATE.farmBestEP=-Infinity; STATE.farmProgressAt=Date.now();},minMs);
    }
    function farmReality(reason, minMs=2000) {
        if(!realityReady()){normalProgress('farm');return false;}
        return doReality(reason,minMs);
    }
    function advanceEP(){
        if(win.Player?.canEternity===true && typeof win.gainedEternityPoints==='function') {
            const g=getExp(win.gainedEternityPoints()), e=getExp(win.player.eternityPoints);
            if(g>e+1) act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)),1000);
        }
    }
    function collectDT(){
        const p=win.player;
        if(getExp(p.records.thisReality.maxDT)>=320) return;
        if(p.dilation.active!==true){if(win.TimeStudy.dilation?.isBought===true)act(()=>win.startDilatedEternity(true),500);else advanceEP();return;}
        if(win.Player?.canEternity===true && typeof win.getTachyonGain==='function'){
            const gain=getExp(win.getTachyonGain(true)), current=getExp(p.dilation.tachyonParticles);
            if(gain>-Infinity && (current===-Infinity || gain>=current-0.3)) act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)),1000);
        }
    }

    // Black-hole gate: use the game's real upgrade APIs and permanent-state flags.
    // Do not set player.blackHole fields, upgrade counts, RM, or timers directly.
    function blackHoleStates() {
        const B=win.BlackHoles;
        if (!B) throw Error('BlackHoles API 없음 (진단 필요)');
        const list=typeof win.BlackHole==='function' ? [win.BlackHole(1),win.BlackHole(2)] : B.list;
        if (!Array.isArray(list)||list.length!==2||list.some(b=>!b)) throw Error('블랙홀 1·2 API 확인 필요');
        return list.map((b,i)=>{
            const unlocked=flag(b.isUnlocked,'블랙홀 '+(i+1)+' 해금');
            const permanent=flag(b.isPermanent,'블랙홀 '+(i+1)+' 영구 활성');
            const duty=getNum(b.dutyCycle), interval=getNum(b.interval), duration=getNum(b.duration);
            if (![duty,interval,duration].every(Number.isFinite)) throw Error('블랙홀 '+(i+1)+' 시간 API 확인 필요');
            return {b,id:i+1,unlocked,permanent,duty,interval,duration};
        });
    }
    function blackHoleReady(states=blackHoleStates()) {
        return states.every(x=>x.unlocked&&x.permanent&&x.interval===0) && win.BlackHoles.arePaused===false;
    }
    function blackHoleText(states) {
        return states.map(x=>`블랙홀 ${x.id}: ${!x.unlocked?'미해금':x.permanent?'영구 활성':'비활성 '+x.interval.toFixed(2)+'초 / 활성 '+(x.duty*100).toFixed(4)+'%'}`).join('\n');
    }
    function handleBlackHoleStage() {
        const B=win.BlackHoles;
        let states=blackHoleStates();
        if (blackHoleReady(states)) return true;
        // An ordinary Reality remains allowed for RM farming; celestial entry is not.
        syncAutomator(STATE.farmRecovery);
        if (!states[0].unlocked && B.canBeUnlocked===true) {method(B,'unlock'); B.unlock();}
        states=blackHoleStates();
        if (states[0].unlocked && !states[1].unlocked) {
            method(win,'RealityUpgrade'); const u=win.RealityUpgrade(20);
            if (!u) throw Error('현실 업그레이드 20 API 없음');
            if (u.isBought===false && u.canBeBought===true) {method(u,'purchase'); u.purchase();}
        }
        if (B.arePaused===true && B.areUnlocked===true) {method(B,'togglePause'); B.togglePause();}
        // Buy only the two time-related upgrades, cheapest first across both holes.
        // The normal single-purchase method is used in a bounded batch to preserve game accounting.
        let count=0;
        for (;count<48;count++) {
            states=blackHoleStates();
            const options=[];
            for (const x of states.filter(x=>x.unlocked&&!x.permanent)) {
                for (const key of ['intervalUpgrade','durationUpgrade']) {
                    const u=x.b[key]; method(u,'purchase');
                    if (flag(u.isAffordable,'블랙홀 '+x.id+' '+key+' 구매 가능')) {
                        const cost=getExp(u.cost);
                        if (Number.isNaN(cost)) throw Error('블랙홀 업그레이드 가격 확인 실패');
                        options.push({x,key,u,cost});
                    }
                }
            }
            if (!options.length) break;
            options.sort((a,b)=>a.cost===b.cost?(a.key===b.key?0:a.key==='intervalUpgrade'?-1:1):a.cost<b.cost?-1:1);
            const {u,x}=options[0]; const before=getNum(u.value);
            u.purchase();
            if (getNum(u.value)===before && !x.b.isPermanent) throw Error('블랙홀 '+x.id+' 시간 업그레이드 구매 후 수치 변경 없음');
            STATE.blackHolePurchases++;
        }
        states=blackHoleStates();
        if (blackHoleReady(states)) return true;
        const extra=!states[1].unlocked?'\n블랙홀 2: 현실 업그레이드 20 해금/구매 대기':'';
        status('[2/11] 블랙홀 시간 단축',blackHoleText(states)+extra+'\nRM: '+fmtDec(win.Currency.realityMachines.value)+' / 이번 실행 구매 '+STATE.blackHolePurchases+'회\n목표: 1·2 모두 영구 활성 (99.99% 이상)');
        // Avoid spending the RM budget on ordinary Reality upgrades while this gate is incomplete.
        // When all affordable time upgrades are exhausted, earn more RM in normal Reality.
        if (count<48 && !blackHoleReady(states)) {
            equipBestPreset('기본 현인도시');
            buyFullStudiesAndUpgrades({spendRM:false});
            if (!realityReady() && normalProgress('farm')) return false;
            if(doReality('블랙홀 시간 업그레이드 RM 부족')){STATE.farmRecovery=false;STATE.farmBestEP=-Infinity;STATE.farmProgressAt=Date.now();syncAutomator(false);}
        }
        return false;
    }
    function enterRun(name,preset) {
        cleanupExtras();
        if (activeRun()) throw Error('다른 현실이 실행 중입니다. 먼저 정상적으로 종료해주세요.');
        method(win,'beginProcessReality'); method(win,'getRealityProps'); method(win[name],'initializeRun');
        return act(()=>{
            if(!equipBestPreset(preset)) throw Error(name+' 진입 전 글리프 조합 미완료: '+STATE.glyphNote);
            
            const savedRespec=win.player.reality.respec;
            // A queued glyph respec would strip the verified loadout during the normal reset.
            if(savedRespec===true) win.player.reality.respec=false;
            try {perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));}
            finally {if(savedRespec===true) win.player.reality.respec=true;}
            if(!equipBestPreset(preset)) throw Error(name+' 초기화 후 글리프 조합 확인 실패: '+STATE.glyphNote);
            win[name].initializeRun();
            if (win[name].isRunning!==true) throw Error(name+' 진입 확인 실패');
            STATE.teresaDilation=false;
        });
    }
    function initialDilation(kind) {
        const p=win.player;
        const key=kind==='Teresa'?'teresaDilation':kind==='V'?'vDilationAttempted':'normalDilationAttempted';
        if (p.dilation.active===true) {
            STATE[key]=true;
            method(win,'eternity');
            act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})),500);
            return true;
        }
        if (!STATE[key] && win.TimeStudy.dilation?.isBought===true && getExp(p.dilation.tachyonParticles)<(kind==='Teresa'?10:0)) {
            method(win,'startDilatedEternity');
            act(()=>{ const ok=win.startDilatedEternity(true); if(ok===true || p.dilation.active===true) STATE[key]=true; },500);
            return true;
        }
        return false;
    }
    function pourTeresa(unlock) {
        if (unlock.isUnlocked===true) return;
        method(win.Teresa,'pourRM');
        if (getExp(win.Currency?.realityMachines?.value ?? win.player.reality.realityMachines)>-Infinity) win.Teresa.pourRM(0.5);
    }
    function lowestSac() {
        const sac=win.player.reality.glyphs.sac;
        const entries=SAC_ORDER.map(t=>({t,x:getExp(sac?.[t])}));
        if(entries.some(e=>Number.isNaN(e.x))) throw Error('글리프 희생치 확인 실패');
        return entries.sort((a,b)=>a.x===b.x?0:a.x<b.x?-1:1)[0];
    }
    function effectCount(g){
        const n=getNum(g.effects); if(!Number.isSafeInteger(n))return -1;
        if(typeof win.countValuesFromBitmask==='function') return getNum(win.countValuesFromBitmask(n));
        return (n>>>0).toString(2).replace(/0/g,'').length;
    }
    function rarity(g){return (getNum(g.strength)-1)*40;}
    function qualifies(g){return rarity(g)>=100-1e-8;}
    function reservePlan(){
        const pool=[...activeGlyphs(),...invGlyphs()];
        const rows=SAC_ORDER.map(t=>({type:t,need:5,have:pool.filter(g=>g.type===t&&qualifies(g)).length}));
        rows.push({type:'effarig',need:1,have:pool.filter(g=>g.type==='effarig'&&qualifies(g)&&effectCount(g)>=7).length});
        rows.push({type:'reality',need:1,have:pool.filter(g=>g.type==='reality'&&getExp(g.level)>=Math.log10(25000)).length});
        return {rows, total:rows.reduce((n,r)=>n+Math.min(r.have,r.need),0), ready:rows.every(r=>r.have>=r.need)};
    }
    function spareGlyph(t){
        return extraGlyphs().filter(g=>g.type===t).sort(score).reverse()[0];
    }
    function sacrificeSpare(t){
        if(Date.now()-Math.max(STATE.lastSacTime,STATE.sacrificeStart,cleanStats.lastSac)<2000)return false;
        const g=spareGlyph(t);if(!g || win.GlyphSacrificeHandler?.canSacrifice!==true)return false;
        method(win.GlyphSacrificeHandler,'sacrificeGlyph'); STATE.lastSacTime=cleanStats.lastSac=Date.now();
        win.GlyphSacrificeHandler.sacrificeGlyph(g,true);STATE.lastSacType=t;return true;
    }
    function sacrificeCandidates(types=SAC_ORDER){
        const sac=win.player.reality.glyphs.sac;
        return types.map(t=>({t,x:getExp(sac[t]),g:spareGlyph(t)}))
            .filter(e=>e.g&&!Number.isNaN(e.x)).sort((a,b)=>a.x===b.x?0:a.x<b.x?-1:1);
    }
    function handleGlyphSacrifice(){
        const next=sacrificeCandidates().find(e=>e.x<10);
        if(next)sacrificeSpare(next.t);
    }
    function effarigSacDone(){return getExp(win.player.reality.glyphs.sac.effarig)>-Infinity;}
    function perfectEffarig(g){return g?.type==='effarig'&&qualifies(g)&&effectCount(g)===7;}
    function hasPerfectEffarig(){return [...activeGlyphs(),...invGlyphs()].some(perfectEffarig);}
    function effarigGoal(){
        if(win.EffarigUnlock?.reality?.isUnlocked!==true)return null;
        if(!effarigSacDone())return 'sacrifice';
        if(getNum(win.Ra?.pets?.effarig?.level)>=10&&!hasPerfectEffarig()){if(win.Ra?.unlocks?.glyphEffectCount?.isUnlocked!==true)throw Error('Ra 에파리그 Lv.10 효과 해금 플래그 확인 필요');return 'perfect';}
        return null;
    }
    function effarigInfo(){
        return {goal:effarigGoal(),sacrifice:fmtDec(win.player.reality.glyphs.sac.effarig),sacDone:effarigSacDone(),perfect:hasPerfectEffarig(),effarigLevel:getNum(win.Ra?.pets?.effarig?.level),effectCountUnlocked:win.Ra?.unlocks?.glyphEffectCount?.isUnlocked,lastChoice:STATE.effarigChoice||null,owned:[...activeGlyphs(),...invGlyphs()].filter(g=>g.type==='effarig').map(g=>({level:fmtDec(g.level),rarity:rarity(g),effects:effectCount(g)}))};
    }
    function chooseReward(choices,goal){
        const rank=(a,b)=>Number(perfectEffarig(b))-Number(perfectEffarig(a))||effectCount(b)-effectCount(a)||rarity(b)-rarity(a)||score(a,b);
        const es=choices.map((g,i)=>({g,i})).filter(x=>x.g?.type==='effarig');
        if(es.length){es.sort((a,b)=>rank(a.g,b.g));return es[0];}
        const sac=win.player.reality.glyphs.sac;
        return choices.map((g,i)=>({g,i})).filter(x=>x.g&&SAC_ORDER.includes(x.g.type)).sort((a,b)=>{
            const x=getExp(sac[a.g.type]),y=getExp(sac[b.g.type]);return x===y?score(a.g,b.g):x<y?-1:1;
        })[0];
    }
    function farmEffarigReward(goal){
        if(!goal||!realityReady()||Date.now()-STATE.lastResetAt<2000)return false;
        if(win.GlyphSelection?.active===true)throw Error('글리프 선택창이 열려 있습니다. 닫고 재개해주세요.');
        if(!ensureGlyphSpace())return false;
        if(win.Perk?.firstPerk?.isEffectActive!==true)throw Error('첫 퍼크 해금 확인 필요');
        const choices=win.GlyphSelection?.upcomingGlyphs;
        if(!Array.isArray(choices)||!choices.length)throw Error('GlyphSelection.upcomingGlyphs API 확인 필요');
        const selected=chooseReward(choices,goal);
        if(!selected)throw Error('선택 가능한 글리프 확인 실패');
        // Preview and manual reward use the same seeded list. Never generate or edit a glyph directly.
        method(win,'processManualReality');
        const before=String(win.player.realities);
        STATE.lastResetAt=Date.now();STATE.effarigChoice={goal,type:selected.g.type,rarity:rarity(selected.g),effects:effectCount(selected.g),index:selected.i};
        perf1.invoke('manualRealityRequest',()=>win.processManualReality(false,selected.i));
        if(String(win.player.realities)===before)throw Error('보상 현실 실행 후 횟수 확인 실패: 진단 확인');
        STATE.normalDilationAttempted=false;STATE.farmRecovery=false;
        return true;
    }
    function ensureGlyphSpace(){
        const free=getNum(win.Glyphs?.freeInventorySpace);
        if(!Number.isFinite(free))throw Error('글리프 인벤토리 확인 실패');
        if(free>=6)return true;
        const next=sacrificeCandidates([...SAC_ORDER,'effarig'])[0];
        if(next){sacrificeSpare(next.t);return false;}
        status('[보존 대기] 글리프 인벤토리 부족','보존 대상 또는 특수 글리프만 남아 자동 희생을 중지했습니다. 인벤토리를 확인해주세요.');return false;
    }
    function milestonePlan(){
        const T=win.TeresaUnlocks,E=win.EffarigUnlock,N=win.Enslaved,U=win.ENSLAVED_UNLOCKS;
        const rows=[];
        for(const k of ['startEU','undo','run','epGen','shop','effarig'])rows.push({name:'Teresa '+k,done:T?.[k]?.isUnlocked===true});
        for(const k of ['adjuster','glyphFilter','setSaves','run','infinity','eternity','reality'])rows.push({name:'Effarig '+k,done:E?.[k]?.isUnlocked===true});
        if(U?.FREE_TICKSPEED_SOFTCAP&&N)rows.push({name:'Nameless 시간 차원 소프트캡',done:N.has(U.FREE_TICKSPEED_SOFTCAP)});
        if(U?.RUN&&N)rows.push({name:'Nameless 현실 해금',done:N.has(U.RUN)});
        for(const k of ['shardReduction','adPow','fastAutoEC','autoAutoClean','achievementBH','raUnlock'])rows.push({name:'V '+k,done:win.VUnlocks?.[k]?.isUnlocked===true});
        return rows;
    }
    function buyCelestialMilestones(){
        const T=win.TeresaUnlocks,E=win.EffarigUnlock,N=win.Enslaved,U=win.ENSLAVED_UNLOCKS;
        if(win.Teresa?.runCompleted===true && T?.effarig?.isUnlocked===false)pourTeresa(T.effarig);
        if(T?.effarig?.isUnlocked===true)for(const k of ['adjuster','glyphFilter','setSaves']){
            const u=E?.[k]; if(u?.isUnlocked===false&&getExp(win.player.celestials.effarig.relicShards)>=getExp(u.cost)&&typeof u.purchase==='function')u.purchase();
        }
        if(U?.FREE_TICKSPEED_SOFTCAP && N?.isUnlocked===true && N.canBuy(U.FREE_TICKSPEED_SOFTCAP)===true)N.buyUnlock(U.FREE_TICKSPEED_SOFTCAP);
        if(win.VUnlocks?.vAchievementUnlock?.isUnlocked===true && typeof win.V?.checkForUnlocks==='function')win.V.checkForUnlocks();
    }
    function prereqs() {
        const T=win.TeresaUnlocks,E=win.EffarigUnlock,N=win.Enslaved,U=win.ENSLAVED_UNLOCKS;
        const teresa=flag(win.Teresa?.isUnlocked,'Teresa.isUnlocked');
        const run=flag(T?.run?.isUnlocked,'TeresaUnlocks.run');
        const done=flag(win.Teresa?.runCompleted,'Teresa.runCompleted');
        const sac=lowestSac().x>=10;
        const shop=flag(T?.effarig?.isUnlocked,'TeresaUnlocks.effarig');
        const erun=flag(E?.run?.isUnlocked,'EffarigUnlock.run');
        const eDone=['infinity','eternity','reality'].every(k=>flag(E?.[k]?.isUnlocked,'EffarigUnlock.'+k));
        method(N,'has'); if(!U?.RUN) throw Error('ENSLAVED_UNLOCKS.RUN 없음');
        const nrun=flag(N.has(U.RUN),'Enslaved.has(RUN)');
        const nDone=flag(N.isCompleted,'Enslaved.isCompleted');
        const v=flag(win.VUnlocks?.vAchievementUnlock?.isUnlocked,'VUnlocks.vAchievementUnlock');
        return {teresa,run,done,sac,shop,erun,eDone,nrun,nDone,v};
    }
    function vConditions() {
        const cfg=win.GameDatabase?.celestials?.v?.mainUnlock;
        if(!cfg) throw Error('V 해금 조건 데이터 API 없음');
        return ['realities','realityMachines','eternities','infinities','dilatedTime','replicanti'].map(k=>{
            const c=cfg[k]; method(c,'resource'); method(c,'progress');
            const value=c.resource(), progress=getNum(c.progress());
            let req=c.requirement;
            if(k==='realities') {
                const reduced=win.EndgameMilestone?.vReduction?.isReached;
                if(reduced===true) req=100;
                else if(reduced!==false && progress>0 && Number.isFinite(progress)) {
                    const inferred=getNum(value)/progress;
                    if(Number.isFinite(inferred) && inferred>0) req=Math.round(inferred);
                }
            }
            if(Number.isNaN(progress)) throw Error('V '+k+' 게임 진행률 확인 실패');
            // The game progress already includes Endgame mastery and the correct current-Reality records.
            return {k,name:c.name,value,req,progress,ok:progress>=1};
        });
    }
    function tryUnlockV(cond=vConditions()) {
        if(win.VUnlocks?.vAchievementUnlock?.isUnlocked===true) return true;
        if(!cond.every(c=>c.ok) && win.V?.canUnlockCelestial!==true) return false;
        if(win.V?.canUnlockCelestial!==true) throw Error('V 조건 6/6이나 게임 해금 판정 불일치: 진단 확인');
        method(win.V,'unlockCelestial');
        // Unlock before any farming reset or RM spending can invalidate the live requirements.
        syncAutomator(true);
        win.V.unlockCelestial();
        if(win.VUnlocks?.vAchievementUnlock?.isUnlocked!==true) throw Error('V 해금 실행 후 완료 플래그 확인 실패: 진단 확인');
        return true;
    }
    function purchaseWarning(key,error) {
        const message=error?.message||String(error);
        if(STATE.purchaseWarnings[key]!==message)console.warn('[AD v2.30] '+key+': '+message);
        STATE.purchaseWarnings[key]=message;
    }
    function buyExtraUpgrades() {
        // Independent of the current stage, without changing tabs or calling any reset API.
        try {
            const T=win.Tesseracts;
            if(win.Enslaved?.isCompleted===true) {
                if(!T || typeof T.canBuyTesseract!=='boolean') throw Error('Tesseracts 구매 API 없음');
                if(T.canBuyTesseract===true) {
                    const before=getNum(T.bought);
                    if(typeof T.buyMaxTesseract==='function') T.buyMaxTesseract();
                    if(getNum(T.bought)===before && T.canBuyTesseract===true) {method(T,'buyTesseract'); T.buyTesseract();}
                    const after=getNum(T.bought);
                    if(Number.isFinite(before)&&Number.isFinite(after)&&after>before) STATE.tesseractPurchases+=after-before;
                }
            }
            delete STATE.purchaseWarnings.tesseract;
        } catch(e){purchaseWarning('tesseract',e);}
        const now=Date.now();
        if(now-STATE.lastIMCheck>=IM_PURCHASE_INTERVAL) {
            STATE.lastIMCheck=now;
            try {
                if(win.MachineHandler?.isIMUnlocked===true) {
                    const all=win.ImaginaryUpgrades?.all;
                    if(!Array.isArray(all)) throw Error('ImaginaryUpgrades.all API 없음');
                    const ordered=[...all].filter(step1IUAllowed).sort((a,b)=>Number(a.isRebuyable===true)-Number(b.isRebuyable===true));
                    for(let pass=0;pass<IM_PURCHASE_PASSES;pass++) {
                        let purchased=false;
                        for(const u of ordered) {
                            if(u.canBeBought!==true || typeof u.purchase!=='function') continue;
                            try {
                                if(u.purchase()===true){STATE.imPurchases++;purchased=true;}
                            } catch(e){purchaseWarning('imaginary '+String(u.id),e);}
                        }
                        if(!purchased)break;
                    }
                }
                delete STATE.purchaseWarnings.imaginary;
            } catch(e){purchaseWarning('imaginary',e);}
        }
        STATE.purchaseNote='테서랙트: '+fmtDec(win.Tesseracts?.bought)+'개 (+'+STATE.tesseractPurchases+') / 허수 구매 +'+STATE.imPurchases+(Object.keys(STATE.purchaseWarnings).length?' · 구매 경고: '+Object.keys(STATE.purchaseWarnings).join(', '):'');
    }
    function releaseSetting(obj,key){
        const i=STATE.restore.findIndex(x=>x[0]===obj&&x[1]===key);if(i<0)return;
        const [o,k,v]=STATE.restore.splice(i,1)[0];o[k]=v;
    }
    function vReset(reason){
        // A restart of the challenge, not a reward-bearing ordinary Reality.
        if(!activeRun() || activeRun()!=='V')return false;
        return act(()=>{syncAutomator(true);STATE.resetReason=reason;STATE.lastResetAt=Date.now();perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));},2000);
    }
    function vChallenge(id){
        const C=win.EternityChallenge, T=win.TimeStudy, p=win.player;
        if(typeof C!=='function'||typeof T?.eternityChallenge!=='function')throw Error('V EC'+id+' 연구 API 확인 필요');
        const ec=C(id);if(ec.isRunning===true)return true;
        if(C.isRunning===true){const current=C.current;if(typeof current?.exit!=='function')throw Error('EC 종료 API 없음');act(()=>current.exit(false),1000);return false;}
        if(id===5 && p.dilation.active!==true){STATE.ecStartResult='시간팽창 활성 확인 대기';return false;}
        if(id===12 && win.PlayerProgress?.dilationUnlocked?.()===true){STATE.ecStartResult='시간팽창 해금됨';return false;}
        if(ec.isUnlocked!==true){
            const unlocked=getNum(p.challenge.eternity.unlocked);
            if(unlocked>0 && unlocked!==id){
                method(win,'respecTimeStudies');act(()=>win.respecTimeStudies(true),1000);STATE.ecStartResult='다른 EC 연구 해제 중';return false;
            }
            const tree=new win.TimeStudyTree((id===12?EC12_STUDY_TREE:FULL_STUDY_TREE).replace(/\|0$/,'|'+id));
            win.TimeStudyTree.commitToGameState(tree.purchasedStudies);
            const study=T.eternityChallenge(id);
            if(ec.isUnlocked!==true&&study?.canBeBought===true&&typeof study.purchase==='function')study.purchase(true);
        }
        if(ec.isUnlocked===true){
            STATE.ecStartResult='EC'+id+' 해금 완료, 진입 시도';
            act(()=>{syncAutoEC(id);try{const ok=ec.start(true);STATE.ecStartResult='EC'+id+' start(): '+String(ok)+' / 실행: '+String(ec.isRunning);}finally{syncAutoEC();}},1000);
        }else STATE.ecStartResult='EC'+id+' 연구 구매 조건 대기';
        return ec.isRunning===true;
    }
    function vProtectResets(hold){
        for(const ab of [win.Autobuyer?.bigCrunch,win.Autobuyer?.galaxy]){
            if(hold)holdSetting(ab,'isActive',false);else releaseSetting(ab,'isActive');
        }
    }
    function vEC5(detail){
        const p=win.player,C=win.EternityChallenge,ec=C(5),T=win.TimeStudy;
        if(C.isRunning===true && ec.isRunning!==true){STATE.vPhase='다른 EC 종료';act(()=>C.current.exit(false),1000);}
        else if(ec.isRunning===true && p.dilation.active!==true){
            STATE.vPhase='잘못된 순서: EC5 종료 후 시간팽창부터 재진입';
            vProtectResets(false);act(()=>ec.exit(false),1000);
        }else if(p.dilation.active!==true){
            vProtectResets(false);
            STATE.vPhase='1. V 진입 확인 / 2. 시간팽창 연구 및 진입';
            buyFullStudiesAndUpgrades({reality:false});
            if(T.dilation.isBought===true){act(()=>{const ok=win.startDilatedEternity(true);STATE.ecStartResult='시간팽창 진입: '+String(ok)+' / 활성: '+String(p.dilation.active);if(p.dilation.active===true)holdSetting(win.Autobuyer?.eternity,'isActive',false);},500);}else {STATE.ecStartResult='시간팽창 연구 구매 대기 / canBuy: '+String(T.dilation.canBeBought)+' / TT: '+fmtDec(win.Currency?.timeTheorems?.value);advanceEP();}
        }else if(ec.isRunning!==true){
            // Keep dilation active. No ordinary Eternity between dilation and EC5.
            vProtectResets(false);
            STATE.vPhase='2. 시간팽창 활성 / 3. EC5 연구 및 진입';
            buyFullStudiesAndUpgrades({reality:false});
            vChallenge(5);
            if(ec.isRunning===true)vProtectResets(true);
        }else{
            // Both flags are now true: do not allow crunch/galaxy/eternity to reset boosts.
            vProtectResets(true);
            STATE.vPhase='4. V + 시간팽창 + EC5 확인 / 차원 가속 구매';
            const db=win.DimBoost;
            const count=getNum(db?.purchasedBoosts);
            if(!Number.isFinite(count)&&count!==Infinity)throw Error('차원 가속 수 조회 실패');
            if(count<56 && db?.canBeBought===true && db?.requirement?.isSatisfied===true){
                method(win,'requestDimensionBoost');act(()=>win.requestDimensionBoost(true),500);
            }
        }
        status('[11/11] V 물질셉션 · EC5',detail+'\n'+STATE.vPhase+'\n시간팽창: '+String(p.dilation.active)+' / EC5: '+String(ec.isRunning)+'\n차원 가속: '+fmtDec(win.DimBoost?.purchasedBoosts)+' / 56\n'+STATE.ecStartResult);
    }
    function vEC12(detail){
        const p=win.player,C=win.EternityChallenge,ec=C(12);
        syncAutomator(true);
        if(win.AutomatorBackend?.isOn===true || win.AutomatorBackend?.isRunning===true)throw Error('어린 소년: 오토메이터 정지 확인 실패');
        const dilation=win.PlayerProgress?.dilationUnlocked?.()===true || win.TimeStudy.dilation.isBought===true || p.dilation.active===true;
        if(dilation){STATE.vPhase='시간팽창 해금 감지: V 재진입 필요';status('[11/11] V 어린 소년 · 초기화',detail+'\n'+STATE.vPhase);vReset('V EC12 무팽창 조건');return;}
        if(ec.isRunning===true){
            // No further study imports or reset commands after EC12 starts.
            vProtectResets(true);STATE.vPhase='EC12 진행 / 오토메이터 정지 / AM 누적';
        }else{
            vProtectResets(false);STATE.vPhase='오토메이터 정지 / 시간 차원 경로 EC12 준비';
            if(p.timestudy.studies.some(id=>[71,72,81,82,91,92,101,102].includes(getNum(id)))){
                if(C.isRunning===true)act(()=>C.current.exit(false),1000);
                else {method(win,'respecTimeStudies');act(()=>win.respecTimeStudies(true),1000);}
                status('[11/11] V 어린 소년 · 연구 정리',detail+'\n반물질·무한 차원 경로 제거');return;
            }
            buyFullStudiesAndUpgrades({dilation:false,reality:false,studyTree:EC12_STUDY_TREE});
            vChallenge(12);
            if(ec.isRunning===true)vProtectResets(true);
            else if(ec.isUnlocked!==true && C.isRunning!==true)advanceEP();
        }
        status('[11/11] V 어린 소년 · EC12',detail+'\n'+STATE.vPhase+'\nEC12: '+String(ec.isRunning)+' / 시간팽창 해금: '+String(dilation)+'\nAM: '+fmtDec(p.antimatter)+' / 1e800000000\n영원 도전 자동 완료: '+(p.reality.autoEC?'ON':'OFF (도전 보호)')+'\n'+STATE.ecStartResult);
    }
    function vCounts(){return win.player.celestials.v.runUnlocks.slice(0,6).map(getNum);}
    function chooseVGoal(counts,hasE){
        const id=V_GOAL_ORDER.find(i=>counts[i]<6);
        if(id===undefined)return null;
        let preset;
        if(id===0) preset='V(무글리프)';
        else preset=V_GOAL_PRESETS[id][hasE?0:1];
        return {id,preset,name:V_GOAL_NAMES[id],target:PRESET_GLYPHS[preset]};
    }
    function vPresetMatches(target){
        const now=activeGlyphs();
        return now.length===target.length && now.map(g=>g.type).sort().join(',')===target.slice().sort().join(',');
    }
    function vGoalDetail(counts,goal){
        const names=counts.map((x,i)=>`${i===goal.id?'▶ ':'  '}${V_GOAL_NAMES[i]}: ${x}/6`);
        const combo=goal.target.map(t=>GLYPH_LETTER[t]).join('')||'무글리프 (0개)';
        return names.join('\n')+'\n목표 조합: '+combo+' / 현재: '+(glyphCombo(activeGlyphs())||'무글리프');
    }
    function runVGoals(counts,run){
        const p=win.player, C=win.EternityChallenge;
        // The game may award several tiers in one tick. Re-read actual records before switching.
        if(run==='V' && typeof win.V.checkForUnlocks==='function')win.V.checkForUnlocks();
        counts=vCounts();
        if(counts.length!==6||counts.some(x=>!Number.isFinite(x)))throw Error('V 업적 기록 확인 실패');
        const goal=chooseVGoal(counts,[...activeGlyphs(),...invGlyphs()].some(g=>g.type==='effarig'));
        if(!goal)return; // Main loop confirms completion and stops on the next tick.
        const previous=STATE.vGoal;
        if(previous!==goal.id){STATE.vPhase='';STATE.ecStartResult='';STATE.vAutoPrepGoal=null;STATE.vAutoPrepAt=0;}
        STATE.vGoal=goal.id;STATE.vPreset=goal.preset;STATE.vCombo=goal.target.map(t=>GLYPH_LETTER[t]).join('');
        const detail=vGoalDetail(counts,goal);
        const challenge=goal.id===2||goal.id===3||goal.id===5;
        if(challenge){if(goal.id===3||goal.id===5||C?.isRunning===true||p.dilation.active===true)holdSetting(win.Autobuyer?.eternity,'isActive',false);else releaseSetting(win.Autobuyer?.eternity,'isActive');}
        else {releaseSetting(win.Autobuyer?.eternity,'isActive');}
        if(goal.id!==3&&goal.id!==5)vProtectResets(false);
        // A glyph change must happen outside V. Do not destroy or sacrifice equipped glyphs.
        // Reset only when changing target or when the current glyph combination is incompatible.
        if(run==='V' && (!vPresetMatches(goal.target) || (previous!==null && previous!==goal.id))){
            status('[11/11] V '+goal.name+' 전환',detail+'\n현재 업적 기록 확인 → V 종료 → 글리프 교체');
            if(getNum(win.Glyphs?.freeInventorySpace)<activeGlyphs().length && !ensureGlyphSpace())return;
            vReset('V '+goal.name+' 전용 조합 준비');return;
        }
        if(!run){
            STATE.vAutoPrepGoal=null;STATE.vAutoPrepAt=0;
            status('[11/11] V '+goal.name+' 진입 준비',detail);
            const actual=presetTarget(goal.preset).target;
            if(actual.length!==goal.target.length){status('[11/11] V 글리프 슬롯 확인 필요',detail+'\n목표 조합에 필요한 슬롯 부족');return;}
            if(!vPresetMatches(goal.target) && getNum(win.Glyphs?.freeInventorySpace)<activeGlyphs().length && !ensureGlyphSpace())return;
            if(!equipBestPreset(goal.preset)){status('[11/11] V 글리프 장착 대기',detail+'\n'+STATE.glyphNote);return;}
            enterRun('V',goal.preset);return;
        }
        // No Reality reward/reset during a goal. The unlock record, not EP alone, advances the next goal.
        if(prepareVAutomator(goal)){status('[11/11] V '+goal.name+' 오토메이터 준비',detail+'\n무한·영원·연구 준비 1회 (최대 6초)');return;}
        if(goal.id===0){
            status('[11/11] V 글리프 기사 우선 진행',detail+'\n현실 연구 해금 후 실제 달성 기록 대기');
            buyFullStudiesAndUpgrades();
            if(p.dilation.active===true && getExp(p.records.thisReality.maxEP)<4000){act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})),500);return;}
            advanceEP();return;
        }
        if(goal.id===3){vEC12(detail);return;}
        if(goal.id===2){
            status('[11/11] V 7개의 치명적인 물질 · EC7',detail+'\nEC7 IP 목표');
            buyFullStudiesAndUpgrades({dilation:false,reality:false});
            if(vChallenge(7)&&win.Player?.canCrunch===true&&typeof win.gainedInfinityPoints==='function'&&getExp(win.gainedInfinityPoints())>getExp(p.infinityPoints)+1)act(()=>win.bigCrunchReset(true),1000);
            return;
        }
        if(goal.id===5){vEC5(detail);return;}
        if(C?.isRunning===true){act(()=>C.current.exit(false),1000);return;}
        buyFullStudiesAndUpgrades();
        status('[11/11] V '+goal.name,detail+'\n현실 초기화 없이 목표 누적');
        if(goal.id===1 && getExp(p.dilation.tachyonParticles)===-Infinity){collectDT();return;}
        if(p.dilation.active===true&&goal.id===4){act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})),500);return;}
        advanceEP();
    }
    function diagnose() {
        const read=fn=>{try{const v=fn();return v===undefined?'undefined':typeof v==='object'&&v!==null&&!Array.isArray(v)?String(v):v;}catch(e){return 'ERROR: '+e.message;}};
        const p=win.player;
        return {version:'3.19 (Stage12 v2.30 module)',url:location.href,status:STATE.status,firstRealityDone:STATE.firstRealityDone,activeRun:read(activeRun),
            blackHole:{done:STATE.blackHoleDone,purchases:STATE.blackHolePurchases,paused:read(()=>win.BlackHoles.arePaused),upgrade20:read(()=>win.RealityUpgrade(20).isBought),holes:read(()=>blackHoleStates().map(x=>({id:x.id,unlocked:x.unlocked,permanent:x.permanent,interval:x.interval,duration:x.duration,duty:x.duty,intervalCost:fmtDec(x.b.intervalUpgrade.cost),durationCost:fmtDec(x.b.durationUpgrade.cost),power:fmtDec(x.b.power)})))},
            startup:{done:STATE.startupDone,baseline:STATE.firstBaseline,selectedId:STATE.automatorId,glyphCount:STATE.startGlyphCount,glyphTarget:STATE.startGlyphTarget,note:STATE.automatorNote},
            normal:read(()=>JSON.stringify(normalReadiness())), recovery:{first:STATE.firstRecovery,farm:STATE.farmRecovery,firstDilationExited:STATE.firstDilationExited},
            reservePlan:read(reservePlan),effarigGlyph:read(effarigInfo),milestones:read(milestonePlan),resetReason:STATE.resetReason, sacrificePriority:read(()=>sacrificeCandidates().map(x=>({type:x.t,sac:fmtDec(p.reality.glyphs.sac[x.t])}))),lastSacType:STATE.lastSacType,vAutomator:{id:STATE.vAutoId,mode:STATE.vAutoMode,prepGoal:STATE.vAutoPrepGoal,content:read(()=>p.reality.automator.scripts[STATE.vAutoId]?.content)},
            vUnlockAPI:{reduced:read(()=>win.EndgameMilestone.vReduction.isReached),canUnlock:read(()=>win.V.canUnlockCelestial),unlocked:read(()=>win.VUnlocks.vAchievementUnlock.isUnlocked),unlockMethod:typeof win.V?.unlockCelestial},
            extraPurchases:{tesseracts:read(()=>win.Tesseracts.bought),canBuyTesseract:read(()=>win.Tesseracts.canBuyTesseract),buyMax:typeof win.Tesseracts?.buyMaxTesseract,tesseractPurchases:STATE.tesseractPurchases,imUnlocked:read(()=>win.MachineHandler.isIMUnlocked),im:read(()=>win.Currency.imaginaryMachines.value),imPurchases:STATE.imPurchases,imaginaryBuyable:read(()=>win.ImaginaryUpgrades.all.filter(u=>u.canBeBought===true).map(u=>String(u.id))),warnings:STATE.purchaseWarnings},
            vChallenge:read(()=>JSON.stringify({phase:STATE.vPhase,ecStartResult:STATE.ecStartResult,ecUnlocked:getNum(p.challenge.eternity.unlocked),ec5:win.EternityChallenge(5).isRunning,ec12:win.EternityChallenge(12).isRunning,ec5Study:win.TimeStudy.eternityChallenge(5).canBeBought,ec12Study:win.TimeStudy.eternityChallenge(12).canBeBought,dimBoost:fmtDec(win.DimBoost?.purchasedBoosts),dimBoostCanBuy:win.DimBoost?.canBeBought,dimBoostRequirement:win.DimBoost?.requirement?.isSatisfied,autoCrunch:win.Autobuyer?.bigCrunch?.isActive,autoGalaxy:win.Autobuyer?.galaxy?.isActive,autoEternity:win.Autobuyer?.eternity?.isActive,autoEC:p.reality.autoEC,automatorOn:win.AutomatorBackend?.isOn,studies:p.timestudy.studies.map(String),goal:STATE.vGoal,preset:STATE.vPreset,targetCombo:STATE.vCombo||'없음',actualCombo:glyphCombo(activeGlyphs()),order:V_GOAL_ORDER.map(i=>V_GOAL_NAMES[i]),current:getNum(p.challenge.eternity.current),dilation:p.dilation.active,studyDilation:win.TimeStudy.dilation.isBought,challengeStudyAPI:typeof win.TimeStudy.eternityChallenge,runRecords:p.celestials.v.runRecords.map(String)})),
            glyphPlan:{preset:STATE.glyphPreset,note:STATE.glyphNote,reserve:GLYPH_RESERVE,owned:read(()=>JSON.stringify(Object.fromEntries(SAC_ORDER.map(t=>[t,[...activeGlyphs(),...invGlyphs()].filter(g=>g.type===t).length]))))},
            automator:{currentCommand:read(()=>p.reality.automator.scripts[p.reality.automator.state.topLevelScript]?.content?.split(/\r?\n/)[getNum(win.AutomatorBackend.currentLineNumber)-1]),recentEvents:read(()=>win.AutomatorData?.eventLog?.slice(-5).map(e=>({line:e.line,message:e.message}))),unlocked:read(()=>win.Player.automatorUnlocked),isOn:read(()=>win.AutomatorBackend.isOn),running:read(()=>win.AutomatorBackend.isRunning),line:read(()=>win.AutomatorBackend.currentLineNumber),editorId:read(()=>p.reality.automator.state.editorScript),topId:read(()=>p.reality.automator.state.topLevelScript),scripts:read(()=>Object.values(p.reality.automator.scripts).map(a=>({id:String(a.id),name:a.name,length:a.content?.length})))},
            realities:read(()=>p.realities),ep:read(()=>p.eternityPoints),maxEP:read(()=>p.records.thisReality.maxEP),rm:read(()=>win.Currency.realityMachines.value),
            realityStudy:read(()=>win.TimeStudy.reality.isBought),realityStudyCanBuy:read(()=>win.TimeStudy.reality.canBeBought),realityAvailable:read(()=>win.isRealityAvailable()),
            functions:Object.fromEntries(['autoReality','processReality','beginProcessReality','getRealityProps','startDilatedEternity','eternity','bigCrunchReset','requestManualReality'].map(k=>[k,typeof win[k]])),
            checks:read(()=>JSON.stringify(prereqs())),sac:Object.fromEntries(SAC_ORDER.map(t=>[t,read(()=>p.reality.glyphs.sac[t])])),
            effarigStage:read(()=>win.Effarig.currentStage),teresaBestAM:read(()=>p.celestials.teresa.bestRunAM),storedMS:read(()=>p.celestials.enslaved.stored),
            glyphLevel:read(()=>p.records.bestReality.glyphLevel),glyphStrength:read(()=>p.records.bestReality.glyphStrength),
            v:read(()=>vConditions().map(c=>({name:c.name,value:fmtDec(c.value),target:fmtDec(c.req),progress:c.progress,ok:c.ok}))),vRunUnlocks:read(()=>p.celestials.v.runUnlocks),spaceTheorems:read(()=>win.V.spaceTheorems),
            glyphs:read(()=>activeGlyphs().map(g=>({type:g.type,level:fmtDec(g.level),strength:fmtDec(g.strength)})))};
    }
    function mainLoop() {
        createUI(); if(!STATE.running || !win.player) return;
        try {
            const p=win.player, run=activeRun();
            if(win.Pelle?.isDoomed===true || p.disablePostReality===true) throw Error('파멸 또는 현실 이후 기능 제한 상태: 일반 세이브에서 실행해주세요.');
            guardResetAutomation();
            buyExtraUpgrades();
            if(!STATE.startupDone){startup(run);return;}
            if(win.BlackHoles?.arePaused===true && typeof win.BlackHoles.togglePause==='function') win.BlackHoles.togglePause();
            if (!STATE.firstRealityDone) {
                if(run) throw Error('첫 일반 현실 전에 '+run+' 현실이 실행 중입니다. 수동 종료 후 일반 현실에서 다시 실행해주세요.');
                const count=fmtDec(p.realities), raw=String(p.realities);
                if(STATE.firstRewardRef&&p.records?.recentRealities?.[0]!==STATE.firstRewardRef&&p.records.recentRealities[0][4]==='') {
                    STATE.firstRealityDone=true; STATE.firstPending=null; STATE.firstRecovery=false; STATE.normalDilationAttempted=false; syncAutomator(false);
                    status('[1/11] 첫 일반 현실 완료', '현실 횟수 증가 확인. 다음 단계: 블랙홀 1·2 시간 단축.'); return;
                }
                if(STATE.firstPending!==null) {
                    status('[1/11] 첫 일반 현실 완료 확인 중','현실 횟수 증가 대기: '+count);
                    if(elapsed()>15000) throw Error('일반 현실 실행 후 횟수가 증가하지 않았습니다. 진단을 확인해주세요.'); return;
                }
                equipBestPreset('기본 현인도시'); buyFullStudiesAndUpgrades();
                const recovering=normalProgress('first');
                status('[1/11] 첫 일반 현실 '+(STATE.firstRecovery?'복구 중':'준비'),`현실 횟수: ${count}\n${normalDetail()}\n실행 가능: ${realityReady()?'예':'아니오'}${recovering?'\n시간팽창 종료 또는 일반 영원 처리 중':''}`);
                if(realityReady() && elapsed()>=2000 && doReality('첫 일반 현실 완료')) STATE.firstPending=raw;
                return;
            }
            // Before checking any celestial prerequisites, enforce the black-hole gate.
            // Enslaved temporarily disables BlackHole.isUnlocked during its own run; do not
            // re-check that transient state inside a verified celestial run.
            if (!run) {
                if (!blackHoleReady()) {
                    STATE.blackHoleDone=false;
                    if (!handleBlackHoleStage()) return;
                }
                if (!STATE.blackHoleDone) {
                    STATE.blackHoleDone=true; STATE.farmRecovery=false; syncAutomator(false);
                    status('[2/11] 블랙홀 영구 활성 완료',blackHoleText(blackHoleStates())+'\n다음 단계: 테레사');
                    return;
                }
            } else if (!STATE.blackHoleDone) {
                throw Error('블랙홀 1·2 영구 활성 확인 전 '+run+' 현실 진행 중. 일반 현실에서 재개해주세요.');
            }
            if(!run) buyCelestialMilestones();
            const c=prereqs();
            if(!run&&c.eDone&&!effarigSacDone()){
                syncAutomator(true);buyFullStudiesAndUpgrades();
                status('[7/11] 에파리그 최초 희생','E 글리프 희생 기록 확보 / 최고 E 1개 보호');
                if(spareGlyph('effarig')){if(win.GlyphSacrificeHandler?.canSacrifice!==true)throw Error('E 글리프 희생 API/해금 상태 확인 필요');sacrificeSpare('effarig');return;}
                equipBestPreset('글리프파밍');
                if(realityReady())farmEffarigReward('sacrifice');else normalProgress('farm');return;
            }
            // Every tick selects the earliest unmet stage; an active later run never bypasses it.
            const already36 = p.celestials.v.runUnlocks.slice(0,6).length===6 && p.celestials.v.runUnlocks.slice(0,6).every(x=>getNum(x)>=6);
            const stage=!c.teresa?2:!c.run?3:!c.done?4:!c.sac?5:!c.shop||!c.erun?6:!c.eDone?7:!c.nrun?8:!c.nDone?9:(!c.v || milestonePlan().filter(x=>!x.name.startsWith('V ')).some(x=>!x.done) || (!STATE.vEntryVerified && !already36 && run!=='V'))?10:11;
            const expected={4:'Teresa',7:'Effarig',9:'Enslaved',11:'V'}[stage];
            // A game may award a layer while the run is still active; stop rather than silently reset it.
            if(run && run!==expected) throw Error(`현재 ${run} 현실, 선행 ${stage}단계 미완료 또는 이전 현실 종료 대기. 수동 종료 후 재개해주세요.`);
            // V owns its own phase-specific Automator control; never stop its helper every tick.
            if(stage!==11 || run!=='V')syncAutomator(true);
            if(stage!==5) STATE.sacrificeStart=0;
            if(stage===2) { equipBestPreset('기본 현인도시');buyFullStudiesAndUpgrades();status('[3/11] 테레사 탭 해금','도전과제 147 또는 게임 마일스톤 해금 대기');farmReality('테레사 해금 파밍');return; }
            if(stage===3) { buyFullStudiesAndUpgrades();pourTeresa(win.TeresaUnlocks.run);status('[3/11] 테레사 현실 해금',`RM 주입량: ${fmtDec(win.Teresa.pouredAmount)} / 1e14`);if(getExp(win.Currency.realityMachines.value)<1)farmReality('테레사 주입 RM 부족');return; }
            if(stage===4) {
                if(!run){status('[4/11] 테레사 현실 진입 준비','선행 일반 현실 완료 확인');enterRun('Teresa','테레사(현실)');return;}
                buyFullStudiesAndUpgrades();
                if(initialDilation('Teresa')) {status('[4/11] 테레사 초기 TP 처리','1회만 진입 후 즉시 영원으로 종료');return;}
                status('[4/11] 테레사 현실 진행',`EP: ${fmtDec(p.eternityPoints)} / 1e4000\n현재 AM: ${fmtDec(p.antimatter)}`);if(realityReady())doReality('테레사 클리어');else advanceEP();return;
            }
            if(stage===5){
                if(!STATE.sacrificeStart) STATE.sacrificeStart=Date.now();
                equipBestPreset('기본 현인도시');buyFullStudiesAndUpgrades();handleGlyphSacrifice();
                const l=lowestSac();status('[5/11] 글리프 5종 희생',`최저: ${l.t} ${fmtDec(p.reality.glyphs.sac[l.t])} / 1e10\n기본 5종 각 5개 보호, 희생 최소 2초 간격`);if(!sacrificeCandidates().some(e=>e.x<10))farmReality('희생용 여분 글리프 확보');return;
            }
            if(stage===6){
                equipBestPreset('기본 현인도시');buyFullStudiesAndUpgrades();
                if(!c.shop) pourTeresa(win.TeresaUnlocks.effarig);
                else if(getExp(p.celestials.effarig.relicShards)>=getExp(win.EffarigUnlock.run.cost)) win.EffarigUnlock.run.purchase();
                status('[6/11] 에파리그 해금',`RM 주입: ${fmtDec(win.Teresa.pouredAmount)} / 1e24\n유물 파편: ${fmtDec(p.celestials.effarig.relicShards)} / 5e11`);if(!win.TeresaUnlocks.effarig.isUnlocked||!win.EffarigUnlock.run.isUnlocked)farmReality('에파리그 해금 자원 파밍');return;
            }
            if(stage===7){
                const e=win.EffarigUnlock;
                if(!run){status('[7/11] 에파리그 현실 진입','실제 무한·영원·현실 클리어 플래그 검사');enterRun('Effarig','에파리그(현실)');return;}
                const layer=getNum(win.Effarig.currentStage);
                status('[7/11] 에파리그 현실',`현재 단계: ${layer}/3\nEP: ${fmtDec(p.eternityPoints)}`);
                if(!e.infinity.isUnlocked){if(win.Player?.canCrunch===true && typeof win.bigCrunchReset==='function')act(()=>win.bigCrunchReset(true));return;}
                if(!e.eternity.isUnlocked){buyFullStudiesAndUpgrades({dilation:false,reality:false});if(win.Player?.canEternity===true)act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)));return;}
                buyFullStudiesAndUpgrades();if(realityReady())doReality('에파리그 현실 클리어');else advanceEP();return;
            }
            if(stage===8){
                const N=win.Enslaved,U=win.ENSLAVED_UNLOCKS.RUN;
                equipBestPreset('글리프파밍');buyFullStudiesAndUpgrades();
                if(N.canModifyGameTimeStorage===true && p.celestials.enslaved.isStoring===false)N.toggleStoreBlackHole();
                if(N.canBuy(U)===true){N.buyUnlock(U);return;}
                status('[8/11] 이름 없는 자들 현실 해금',`저장 시간: ${fmtDec(p.celestials.enslaved.stored)} ms / ${fmtDec(U.price)} ms\n최고 글리프 레벨: ${fmtDec(p.records.bestReality.glyphLevel)} / 5000\n희귀도: ${fmtDec((getNum(p.records.bestReality.glyphStrength)-1)*40)}% / 100%`);if(getExp(p.records.bestReality.glyphLevel)<Math.log10(5000)||getNum(p.records.bestReality.glyphStrength)<3.5)farmReality('이름 없는 자들 해금용 글리프 기록');return;
            }
            if(stage===9){
                if(!run){if(p.celestials.enslaved.isStoring===true && win.Enslaved.canModifyGameTimeStorage===true) win.Enslaved.toggleStoreBlackHole();status('[9/11] 이름 없는 자들 현실 진입','현실 구매 해금 확인');enterRun('Enslaved','이름없는자(현실)');return;}
                buyFullStudiesAndUpgrades();status('[9/11] 이름 없는 자들 현실',`EP: ${fmtDec(p.eternityPoints)} / 1e4000\n특수 균열이 필요한 경우 수동 조작 후 계속`);if(realityReady())doReality('이름 없는 자들 클리어');else advanceEP();return;
            }
            if(stage===10){
                // An already eligible save must unlock V before any milestone farming or glyph changes.
                if(!c.v) {
                    const live=vConditions();
                    if(live.every(x=>x.ok) || win.V?.canUnlockCelestial===true) {
                        tryUnlockV(live);
                        status('[10/11] V 해금 완료','게임 자체 6조건 충족 및 해금 플래그 확인. 선행 마일스톤 확인 후 도전 진입.');return;
                    }
                }
                const missingShop=['adjuster','glyphFilter','setSaves'].filter(k=>win.EffarigUnlock?.[k]?.isUnlocked===false);
                const N=win.Enslaved,U=win.ENSLAVED_UNLOCKS?.FREE_TICKSPEED_SOFTCAP;
                if(missingShop.length){equipBestPreset('기본 현인도시');buyFullStudiesAndUpgrades();status('[10/11] 선행 마일스톤 확보','Effarig 미해금: '+missingShop.join(', '));farmReality('에파리그 상점 마일스톤 파밍');return;}
                if(U&&N.has(U)===false){if(N.canModifyGameTimeStorage===true&&!p.celestials.enslaved.isStoring)N.toggleStoreBlackHole();status('[10/11] 선행 마일스톤 확보','이름 없는 자들 시간 차원 소프트캡: 저장 시간 확보 중');return;}
                if(c.v){STATE.vEntryVerified=true;status('[10/11] V 해금 확인','선행 마일스톤 완료. 기존 해금 기록을 사용하여 V 도전 진입.');return;}
                const cond=vConditions(), missing=cond.filter(x=>!x.ok);
                const farming=!cond[0].ok||!cond[1].ok;
                const preset=!cond[1].ok?'RM파밍':'기본 현인도시';
                if(!equipBestPreset(preset))throw Error('V 준비 글리프 장착 실패: '+STATE.glyphNote);
                buyFullStudiesAndUpgrades();
                status(`[10/11] V 해금 조건 (${6-missing.length}/6)`,cond.map(x=>`${x.ok?'✓':'✗'} ${x.name}: ${fmtDec(x.value)} / ${fmtDec(x.req)}`).join('\n')+'\n'+(farming?'현실 횟수/RM 부족: 통제된 반복':'단일 현실 보호: 현실 실행 금지')+'\n글리프 보존 '+reservePlan().total+'/27');
                if(p.celestials.enslaved.isStoring===true&&win.Enslaved.canModifyGameTimeStorage===true)win.Enslaved.toggleStoreBlackHole();
                if(farming){farmReality(!cond[0].ok?'V 현실 횟수 '+fmtDec(cond[0].req)+'회 파밍':'V RM 1e60 파밍');return;}
                if(missing.length){
                    if(p.celestials.enslaved.isStoring===true&&win.Enslaved.canModifyGameTimeStorage===true)win.Enslaved.toggleStoreBlackHole();
                    if(!cond.find(x=>x.k==='dilatedTime').ok)collectDT();
                    else if(p.dilation.active===true)act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})),500);
                    else advanceEP();
                    return;
                }
                tryUnlockV(); return;
            }
            // 11: actual six normal V achievements, not boosted space theorem total alone.
            const counts=p.celestials.v.runUnlocks.slice(0,6).map(getNum);
            if(counts.length!==6||counts.some(x=>!Number.isFinite(x)))throw Error('V 업적 기록 확인 실패');
            if(counts.every(x=>x>=6)){
                buyCelestialMilestones();const r=reservePlan(), m=milestonePlan().filter(x=>!x.done);
                status('[전환] V 기본 업적 36/36', 'Ra 해금 확인 중 / 글리프 보존 '+r.total+'/27');return;
            }
            runVGoals(counts,run);
        } catch(e) {console.error('[AD v2.30]',e);stopWith('[검증 중지]',e?.message||String(e));}
        // The controller renders once in its finally block.
    }
    function basicVComplete(){
        const a=win.player?.celestials?.v?.runUnlocks;
        return Array.isArray(a)&&a.length>=6&&a.slice(0,6).every(x=>getNum(x)>=6);
    }
    function firstRealityVerified(){
        const records=win.player?.records?.recentRealities;
        // Endgame starts at 100 realities; recent rewarded run records are stronger evidence than a changing total.
        return Array.isArray(records)&&records.some(r=>Array.isArray(r)&&getNum(r[1])>=0&&getNum(r[1])<Number.MAX_VALUE&&getExp(r[3])>=0&&getNum(r[5])>0);
    }
    function orderedStageGate(){
        if(!firstRealityVerified())return {ok:false,step:1,reason:'첫 일반 현실 실제 보상 기록 없음'};
        const holes=blackHoleStates();
        // A later challenge may temporarily pause the holes. Permanent upgrades are still retained.
        if(!holes.every(x=>x.permanent&&x.interval===0))return {ok:false,step:2,reason:'블랙홀 1·2 영구 활성 미완료'};
        const c=prereqs();
        const checks=[[3,c.teresa&&c.run,'테레사 해금'],[4,c.done,'테레사 현실'],[5,c.sac,'기본 5종 희생'],[6,c.shop&&c.erun,'에파리그 해금'],[7,c.eDone,'에파리그 현실 3단계'],[7,effarigSacDone(),'E 최초 희생'],[8,c.nrun,'이름 없는 자들 해금'],[9,c.nDone,'이름 없는 자들 완료'],[10,c.v,'V 해금'],[10,milestonePlan().filter(x=>!x.name.startsWith('V ')).every(x=>x.done),'선행 셀레스티얼 마일스톤'],[11,basicVComplete(),'기본 V 36/36']];
        const missing=checks.find(x=>!x[1]);return missing?{ok:false,step:missing[0],reason:missing[2]}:{ok:true,step:12,reason:'1~11단계 실제 완료 확인'};
    }
    function controllerTick(){
        if(!STATE.running||!win.player)return;
        try{
            if(win.Pelle?.isDoomed===true||win.player.disablePostReality===true)throw Error('파멸 또는 현실 제한 상태 · 기존 자동화 중지');
            syncGlyphCleanup();const gate=orderedStageGate();STATE.resumeGate=gate;
            if(phase==='ra'&&!gate.ok){RA.stop('선행 단계 재검사');phase='stage12';STATE.startupDone=false;STATE.firstRealityDone=false;STATE.blackHoleDone=false;STATE.vEntryVerified=false;handoffAt=0;exitRequested=false;}
            if(phase==='ra'){
                RA.tick();
                if(!RA.isRunning()){const v=RA.view();STATE.running=false;STATE.status='[Stage 3] '+v.status;STATE.detail=v.detail;}
                return;
            }
            // Verify actual six basic V records. Never infer completion from space theorem bonuses.
            if(!gate.ok){phase='stage12';const run=activeRun(),expected={4:'Teresa',7:'Effarig',9:'Enslaved',11:'V'}[gate.step];if(run&&run!==expected){stopExistingAutomator();holdSetting(win.Autobuyer?.reality,'isActive',false);holdSetting(win.player.options,'retryCelestial',false);holdSetting(win.player.reality,'respec',false);status('[선행 단계 복구] '+gate.step+'/11',gate.reason+' / '+run+' 현실 정상 종료 후 재개');if(elapsed()>=1500)act(()=>perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true))),1500);return;}mainLoop();return;}
            if(win.Pelle?.isDoomed===true||win.player.disablePostReality===true)throw Error('파멸 또는 현실 제한 상태');
            if(!basicVComplete())throw Error('V 완료 기록 변경: 다시 실행해주세요.');
            if(phase!=='handoff'){
                phase='handoff';handoffAt=Date.now();exitRequested=false;
                stopExistingAutomator();restoreAutomation();syncAutoEC();
            }
            // Keep reset sources disabled until Ra takes over. Preserve settings for manual stop.
            stopExistingAutomator();holdSetting(win.Autobuyer?.reality,'isActive',false);
            holdSetting(win.AutomatorBackend?.state,'repeat',false);holdSetting(win.AutomatorBackend?.state,'forceRestart',false);
            syncGlyphCleanup();
            const run=activeRun();
            if(run&&run!=='V'&&run!=='Ra'&&!RA.canResumePostIU(run))throw Error('다른 셀레스티얼 현실 실행 중: '+run);
            if(win.Ra?.isUnlocked!==true){
                if(typeof win.V?.checkForUnlocks==='function')win.V.checkForUnlocks();
                status('[전환] V 36/36 → Ra','Ra 해금 확인 중');
                if(win.Ra?.isUnlocked!==true){if(Date.now()-handoffAt>10000)throw Error('V 36/36이나 Ra 해금 미확인: 진단 확인');return;}
            }
            if(run==='V'&&!RA.canResumeV()){
                status('[전환] V 36/36 → Ra','V 현실 정상 종료 대기');
                if(!exitRequested){method(win,'beginProcessReality');method(win,'getRealityProps');holdSetting(win.player.reality,'respec',false);exitRequested=true;handoffAt=Date.now();perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));}
                else if(Date.now()-handoffAt>10000)throw Error('V 현실 종료 미확인: 진단 확인');
                return;
            }
            cleanupExtras();
            // Release Stage12 ownership before starting Ra; no second timer or panel.
            restoreAutomation();syncAutoEC();phase='ra';RA.start();RA.tick();
            if(!RA.isRunning()){const v=RA.view();STATE.running=false;STATE.status='[Stage 3] '+v.status;STATE.detail=v.detail;}
        }catch(e){console.error('[AD v3.33]',e);if(phase==='ra')RA.stop('검증 중지');stopWith('[검증 중지]',e?.message||String(e));}
        finally{if(!STATE.running)syncGlyphCleanup();}
    }
    let lastPerf1Fault='';
    function measuredStep1Tick(){
        step1Tick();
        try{
            const p=win.player;if(!p)return;
            const extra=step1Done&&!win.Pelle?.isDoomed&&pre&&!pre.done;
            const mode=step1Fault&&step1Boundary(p)?'fault':extra?'active':step1Done&&!win.Pelle?.isDoomed?'complete':STATE.running?'active':'waiting';
            const label=extra?'스텝 1-B · 영원 돌파':mode==='active'?(phase==='ra'?RA.perfStatus():STATE.status):mode==='fault'?'검증 중지':mode==='complete'?'펠레 진입 대기':'스텝 1 범위 밖 또는 준비 대기';
            perf1.observe(p,mode,label);
            if(mode==='fault'&&lastPerf1Fault!==step1FaultMessage){lastPerf1Fault=step1FaultMessage;perf1.note('fault',{stage:label,message:step1FaultMessage});}else if(mode!=='fault')lastPerf1Fault='';
        }catch(e){console.warn('[AD performance 1]',e);}finally{renderStatus();}
    }
    createUI(); perf1.install();
    integrated.step1={tick:measuredStep1Tick,log:perf1,ready:()=>step1Done&&!step1Fault&&step1Boundary(win.player)&&RA.pellePrepInfo(true).ready===true, fault:()=>step1Fault?step1FaultMessage:null, pause:()=>haltStep1('통합 자동화 일시정지'), retry(){step1Fault=false;step1FaultMessage='';}, detail:()=>phase==='ra'?RA.perfStatus():STATE.status};

})();

(function () {
    'use strict';
    const w = window;
    if (location.hostname !== 'gyeol0710.github.io' || !location.pathname.startsWith('/antimatter-dimensions-endgame-korean/')) return;
    const KEY = '__AD_ENDGAME_STEP2_V13__';
    if (w[KEY] || w.__AD_ENDGAME_STEP2_V12__ || w.__AD_ENDGAME_STEP2_V11__ || w.__AD_ENDGAME_STEP2_V10__ || w.__AD_ENDGAME_STEP2_V09__ || w.__AD_ENDGAME_STEP2_V08__ || w.__AD_ENDGAME_STEP2_V07__ || w.__AD_ENDGAME_STEP2_V06__ || w.__AD_ENDGAME_STEP2_V05__ || w.__AD_ENDGAME_STEP2_V01__ || w.__AD_ENDGAME_STEP2_V02__ || w.__AD_ENDGAME_STEP2_V03__ || w.__AD_ENDGAME_STEP2_V04__) return;
    // Read-only telemetry: no game writes, no API monkeypatches, no network.
    const perf2=createPerformanceLog(w,2,'4.3/1.3');
    let perf2Label='', perf2LastFault='', perf2GainIP=null, perf2GainEP=null;
    const TICK = 250, RESET_GAP = 800, BUY_GAP = 600, PANEL = 'ad-endgame-step2-panel';
    const enabled=true;
    let activePlayer=null, wasDoomed=false, pausedEC=null, nativeAutoOriginal=null, continuumOriginal=null, doomAttempted=false;
    const early = ['antimatterDimAutobuyers1','dimBoostAutobuyer','keepAutobuyers','antimatterDimAutobuyers2','galaxyAutobuyer','tickspeedAutobuyer'];
    const repeat = ['antimatterDimensionMult','galaxyPower','infConversion','glyphLevels','timeSpeedMult'];
    let lastReset = -Infinity, fault = false, cycle = null, lastLabel = '', lastBuy = -Infinity;
    const held = new Map(), ownedRifts = new Set();
    let ownedEC = null, retryEC = new Map(), lastArmageddon = -Infinity, autoECSeen = null, autoECAt = -Infinity;
    const DILATION_REMNANTS = 38000000;
    const EC_HELPER_NAME = 'AD Step2 EC Helper v0.5', EC_HELPER_MARK = '// AD Step2 EC helper v0.5';
    let ecHelper = null, helperUnavailable = false;
    function helperText(n,goal=null) {
        if(!Number.isInteger(n)||n<1||n>5) throw Error('EC helper target invalid');
        // Outside an EC, pending completions is NUMMAX. Guard against a normal eternity after failure.
        if(goal!==null && !/^[0-9]+(?:\.[0-9]+)?e[+]?[0-9]+$/i.test(goal)) throw Error('EC goal format invalid');
        const commands=goal===null?['wait pending completions >= '+n]:[
            'until pending completions >= '+n+' {', '  if pending IP >= '+goal+' {', '    infinity nowait', '  }', '  pause 0.05 seconds', '}'];
        return [EC_HELPER_MARK,...commands,'if pending completions <= 5 {','  eternity nowait','}'].join('\n');
    }
    function isHelper(raw) {
        if(raw?.name!==EC_HELPER_NAME || typeof raw.content!=='string') return false;
        const goal=raw.content.match(/if pending IP >= ([0-9]+(?:\.[0-9]+)?e[+]?[0-9]+) \{/i)?.[1]??null;
        return [1,2,3,4,5].some(n=>raw.content===helperText(n,goal));
    }
    function helperEntry() {
        const A=w.AutomatorBackend, raw=w.player?.reality?.automator?.scripts?.[A?.state?.topLevelScript];
        return isHelper(raw) ? raw : null;
    }
    function stopECHelper() {
        const A=w.AutomatorBackend,h=ecHelper; ecHelper=null;
        if(!A) return;
        if(helperEntry() && A.isOn) call(A,'stop');
        if(h && A.state?.topLevelScript===h.id) {
            A.state.repeat=h.repeat; A.state.forceRestart=h.forceRestart;
            if(h.previous!==h.id && w.player?.reality?.automator?.scripts?.[h.previous]) A.state.topLevelScript=h.previous;
        }
    }
    function startECHelper(ec) {
        if(helperUnavailable || !ec?.isRunning || ec.isFullyCompleted || ![11,12].includes(ec.id)) return false;
        const A=w.AutomatorBackend,scripts=w.player?.reality?.automator?.scripts;
        if(w.Player.automatorUnlocked!==true || w.EternityMilestone?.autobuyerEternity?.isReached!==true || !A?.state || !scripts) return false;
        if(ecHelper && A.isRunning && A.state.topLevelScript===ecHelper.id) return true;
        if(A.isOn) return false; // Never replace a user-owned running/paused script.
        const goal=String(ec.currentGoal??'');
        const content=helperText(ec.completions+1,/^[0-9]+(?:\.[0-9]+)?e[+]?[0-9]+$/i.test(goal)?goal:null);
        try {
            let entry=Object.values(scripts).find(isHelper);
            if(!entry) {
                if(Object.values(scripts).some(x=>x.name===EC_HELPER_NAME) || Object.keys(scripts).length>=20 || Object.values(scripts).reduce((n,x)=>n+(x.content?.length||0),0)+content.length>60000) return false;
                const created=call(A,'newScript'); created.name=EC_HELPER_NAME; entry=scripts[created.id];
            }
            if(!entry || !Number.isSafeInteger(entry.id)) return false;
            ecHelper={id:entry.id,previous:A.state.topLevelScript,repeat:A.state.repeat,forceRestart:A.state.forceRestart};
            if(entry.content!==content) call(A,'saveScript',entry.id,content);
            if(scripts[entry.id]?.content!==content || !A.findScript?.(entry.id)?.commands?.length) throw Error('EC helper compile unavailable');
            A.state.repeat=false; A.state.forceRestart=false;
            call(A,'start',entry.id,w.AUTOMATOR_MODE?.RUN??2);
            if(!A.isRunning || A.state.topLevelScript!==entry.id) throw Error('EC helper did not start');
            return true;
        } catch(e) { stopECHelper(); helperUnavailable=true; console.warn('[AD Step2] EC helper fallback',e); return false; }
    }
    function otherAutomatorActive() { const A=w.AutomatorBackend; return A?.isOn===true && !helperEntry(); }

    function dec(x) { if (typeof w.Decimal !== 'function') throw Error('Decimal API unavailable'); return new w.Decimal(x); }
    function cmp(x, op, y) {
        if (x == null) throw Error('Missing numeric value');
        const a = typeof x[op] === 'function' ? x : dec(x);
        if (typeof a[op] !== 'function') throw Error('Decimal comparison unavailable');
        const r = a[op](y);
        if (typeof r !== 'boolean') throw Error('Invalid Decimal comparison');
        return r;
    }
    function call(o, k, ...args) { if (typeof o?.[k] !== 'function') throw Error('Missing API: ' + k);
        if(k==='gainedInfinityPoints'||k==='gainedEternityPoints'){const r=o[k](...args);try{if(k==='gainedInfinityPoints')perf2GainIP={value:String(r),at:Date.now()};else perf2GainEP={value:String(r),at:Date.now()};}catch(e){}return r;}
        if(['bigCrunchResetRequest','eternity','armageddon','initializeRun','start','exit','purchase','startSacrifice'].includes(k)){
            let detail={};try{if(k!=='purchase'){detail={ec:w.player?.challenge?.eternity?.current??null,stage:faultStage};if(k==='bigCrunchResetRequest')detail.gainLastObserved=perf2GainIP;if(k==='eternity')detail.gainLastObserved=perf2GainEP;if(k==='armageddon')detail.gainBefore=String(w.Pelle?.remnantsGain??'');if(k==='bigCrunchResetRequest')detail.balanceBefore=String(w.Currency?.infinityPoints?.value??'');if(k==='eternity')detail.balanceBefore=String(w.Currency?.eternityPoints?.value??'');}}catch(e){}
            return perf2.invoke(k,()=>o[k](...args),detail);
        }return o[k](...args); }
    // Milestone estimate, not elapsed time. AM uses log10 of the exponent to span the native scale.
    function totalRemaining(){
        const P=w.Pelle,p=w.player,S=w.PelleStrikes;
        if(!p||typeof P?.isDoomed!=='boolean')return null;
        if(!P.isDoomed)return 100;
        try{
            const am=w.Currency?.antimatter?.value??p.antimatter, target=w.DC?.E9E15??'1e9000000000000000';
            const unlocked=typeof w.isEndgameAvailable==='function'&&w.isEndgameAvailable()===true;
            const reward=am!=null&&cmp(am,'gte',target);
            if(unlocked&&reward)return 0;
            const clamp=x=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):0;
            const strikes=['infinity','powerGalaxies','eternity','ECs','dilation'].filter(k=>S?.[k]?.hasStrike===true).length;
            const ec=typeof w.EternityChallenge==='function'?Array.from({length:12},(_,i)=>clamp(w.EternityChallenge(i+1)?.completions/5)).reduce((a,b)=>a+b,0)/12:0;
            const rifts=w.PelleRifts?.all;
            const fill=Array.isArray(rifts)&&rifts.length?rifts.reduce((a,r)=>a+clamp(r.percentage),0)/rifts.length:0;
            const phase=p.celestials?.pelle?.galaxyGenerator?.phase??0;
            const gg=P.hasGalaxyGenerator===true?1:0;
            let growth=0;
            if(reward)growth=1;
            else if(am!=null){const a=dec(am),t=dec(target);if(typeof a.log10==='function'&&typeof t.log10==='function'){
                const al=dec(a.log10()),tl=dec(t.log10());
                if(cmp(al,'gt',1)&&cmp(tl,'gt',1))growth=clamp(dec(al.log10()).toNumber()/dec(tl.log10()).toNumber());
            }}
            const done=5+20*strikes/5+20*ec+10*fill+10*gg+20*clamp(phase/5)+15*growth;
            return Math.max(0.1,Math.min(100,Math.ceil((100-done)*10)/10));
        }catch(e){return null;}
    }
    function tryDoomEntry(){
        const p=w.player,P=w.Pelle;
        if(!enabled||fault||doomAttempted||P?.isDoomed!==false||blocked(p)||!(Number(String(p.endgames))>0))return false;
        if(w.__AD_ENDGAME_STEP1_HANDOFF__?.ready()!==true||P.isUnlocked!==true||otherAutomatorActive())return false;
        const rows=w.Achievements?.prePelleRows, resources=w.AlchemyResources?.all, G=w.Glyphs;
        if(!Array.isArray(rows)||!rows.length||!rows.every(r=>r.length&&r.every(a=>a.isUnlocked===true))||!Array.isArray(resources)||resources.length!==21||!resources.every(r=>cmp(r.amount,'gte',25000)))return false;
        if(!Array.isArray(G?.active)||!Number.isFinite(G.freeInventorySpace))throw Error('펠레 진입 글리프 인벤토리 API 확인 실패');
        if(G.freeInventorySpace<G.active.filter(Boolean).length+5)throw Error('펠레 진입용 빈 글리프 공간 '+(G.active.filter(Boolean).length+5)+'개 필요 / 현재 '+G.freeInventorySpace+'개. 공간 확보 후 오류 재시도');
        if(P.isDoomed!==false||!integrated.preReady||integrated.error||integrated.paused)return false;
        doomAttempted=true;
        record('pelle_entry_requested_v41',{reason:pre?.reason??'already_ready',AM:String(am()),elapsedMs:preElapsed()});
        observeResearch(true);
        perf2.mark('pelle_entry_requested');
        call(P,'initializeRun');
        if(P.isDoomed!==true){throw Error('펠레 진입 실패: 게임 확인창 및 글리프 공간 확인');}
        perf2.mark('pelle_entry_confirmed');
        record('pelle_entry_confirmed_v41');
        // Prevent the native EC sequence from overtaking EC12 before our next tick.
        enforceECOrder();
        panel('스텝 2 · 펠레 진입 완료');return true;
    }
    function panel(label){perf2Label=label;}
    function renderChoice(){}
    function resetCycle(p,key) {
        perf2GainIP=perf2GainEP=null;perf2Label='';
        // Game getters point at the new save. Never restore previous save settings into it.
        held.clear();ownedRifts.clear();ownedEC=null;ecHelper=null;pausedEC=null;nativeAutoOriginal=null;continuumOriginal=null;
        helperUnavailable=false;doomAttempted=false;activePlayer=p;cycle=key;fault=false;lastReset=lastBuy=lastArmageddon=-Infinity;
        retryEC.clear();autoECSeen=null;autoECAt=-Infinity;lastDilationEntry=lastThreshold=lastGeneratorClick=-Infinity;
    }
    function activateContinuum(L) {
        if(L.continuumUnlocked===true&&!L.continuumActive) {
            if(!continuumOriginal)continuumOriginal={player:w.player,value:false};
            call(L,'setContinuum',true);
            if(!L.continuumActive)throw Error('Continuum activation not confirmed');
        }
    }
    function releaseModeSettings() {
        if(nativeAutoOriginal?.player===w.player && w.player.reality===nativeAutoOriginal.reality && w.player.reality.autoEC===nativeAutoOriginal.applied)
            w.player.reality.autoEC=nativeAutoOriginal.value;
        nativeAutoOriginal=null;
        if(continuumOriginal?.player===w.player && w.Laitela?.continuumActive===true && w.Laitela.continuumUnlocked===true)
            call(w.Laitela,'setContinuum',continuumOriginal.value);
        continuumOriginal=null;
    }
    function blocked(p) {
        return p.isGameEnd !== false || p.disablePostReality !== false || w.GameEnd?.removeAdditionalEnd === true || w.GameEnd?.creditsEverClosed === true ||
            w.Alpha?.isRunning !== false || w.LHC?.voidRunning !== false || w.LHC?.nullifiedVoidRunning !== false || p.endgame?.overcharge?.isRunning !== false;
    }
    function buy(u) {
        if (!u || u.canBeBought !== true) return false;
        return call(u,'purchase') === true;
    }
    // Only this preview's settings are restored; no currency or unlock record is written directly.
    function holdOff(b) {
        if (!b || typeof b.isActive !== 'boolean') return;
        if (!held.has(b)) held.set(b,b.isActive);
        if (b.isActive) b.isActive = false;
    }
    function release(keepPrestige=false) {
        for (const r of ownedRifts) {
            try { if (r.isActive) call(r,'toggle'); } catch (e) { console.warn('[AD Step 2] Rift restore',e); }
        }
        ownedRifts.clear();
        if(!keepPrestige) {
            for (const [b,v] of held) { try { if (b.isActive === false) b.isActive = v; } catch(e) { console.warn(e); } }
            held.clear();
        }
    }
    function checkpoint() {
        clearOwnedEC(); release();
        panel('스텝 2 · 균열 희생 및 복구 완료 · 세이브 필요');
    }
    function progress() {
        const S=w.PelleStrikes,U=w.PelleUpgrade;
        const bits=[w.Laitela.continuumActive===true,S.infinity.hasStrike===true,
            cmp(w.Pelle.cel.remnants,'gt',0),...early.map(k=>U[k]?.isBought===true),
            w.Autobuyer.bigCrunch.hasMaxedInterval===true,w.player.break===true,
            S.powerGalaxies.hasStrike===true,w.Replicanti?.areUnlocked===true,S.eternity.hasStrike===true];
        panel('스텝 2 · 첫 영원 준비 남은 진행률 '+(100*bits.filter(x=>!x).length/bits.length).toFixed(1)+'%');
    }
    function resetAllowed() { return Date.now()-lastReset>=RESET_GAP; }
    function crunch() {
        if (w.Player.canCrunch!==true || !resetAllowed()) return false;
        lastReset=Date.now(); call(w,'bigCrunchResetRequest',true); return true;
    }
    function shop() {
        const U=w.PelleUpgrade;
        // All permanent upgrades up through eternity/EC retention, not endgame currency shops.
        for (const k of [...early,'keepInfinityUpgrades','dimBoostResetsNothing','keepBreakInfinityUpgrades',
            'IDAutobuyers','keepInfinityChallenges','galaxyNoResetDimboost','replicantiAutobuyers',
            'replicantiGalaxyNoReset','eternitiesNoReset','timeStudiesNoReset','replicantiStayUnlocked',
            'keepEternityUpgrades','TDAutobuyers','keepEternityChallenges','replicantiGalaxyEM40','dilationUpgradesNoReset','tachyonParticlesNoReset']) buy(U[k]);
        for (const k of repeat) for(let n=0;n<50 && U[k]?.canBeBought===true;n++) {
            if (!buy(U[k])) break;
        }
    }
    function unlockBreak() {
        const b=w.Autobuyer.bigCrunch;
        if (typeof b.hasMaxedInterval!=='boolean' || typeof b.canBeUpgraded!=='boolean') throw Error('Crunch interval API unavailable');
        for(let n=0;n<32 && !b.hasMaxedInterval && b.canBeUpgraded;n++) {
            const before=b.interval;
            call(b,'upgradeInterval',false);
            if (!(b.interval<before)) break;
        }
        if (b.hasMaxedInterval && !w.player.break) {
            call(w,'breakInfinity');
            if (!w.player.break) throw Error('Break Infinity not confirmed');
        }
        return w.player.break===true;
    }
    function upgrades() {
        const I=w.InfinityUpgrade,B=w.BreakInfinityUpgrade;
        if (!Array.isArray(I?.all)||!Array.isArray(B?.all)) throw Error('Infinity upgrade API unavailable');
        if (w.player.break) buy(B.galaxyBoost);
        for(let pass=0;pass<4;pass++) for (const u of I.all) {
            if (u!==I.ipMult && u.isBought!==true) buy(u);
        }
        if (!w.player.break) return;
        for (const u of B.all) for(let n=0;n<24 && u.isBought!==true && u.canBeBought===true;n++) {
            if (!buy(u)) break;
        }
        // Leave high-cost IP multiplier purchases until the basic upgrades have been attempted.
        if (I.ipMult?.canBeBought===true && w.Player.canEternity!==true) call(I.ipMult,'buyMax');
    }
    function dimensions() {
        if (!w.Laitela.continuumActive && typeof w.maxAll==='function') w.maxAll();
        // Native request functions perform their own affordability/lock checks.
        if (w.DimBoost?.canBeBought===true && w.DimBoost.requirement?.isSatisfied===true &&
            typeof w.requestDimensionBoost==='function') w.requestDimensionBoost(true);
        if (w.Galaxy?.canBeBought===true && w.Galaxy.requirement?.isSatisfied===true &&
            typeof w.requestGalaxyReset==='function') w.requestGalaxyReset(true);
    }
    function fillRift(r,desired) {
        if (!r || typeof r.isActive!=='boolean' || typeof r.isMaxed!=='boolean') throw Error('Rift API unavailable');
        if (!desired || r.isMaxed || r.canBeApplied!==true) {
            if (ownedRifts.has(r) && r.isActive) call(r,'toggle');
            ownedRifts.delete(r); return;
        }
        if (!r.isActive && w.PelleRifts.all.filter(x=>x.isActive).length<2) {
            call(r,'toggle'); if (r.isActive) ownedRifts.add(r);
        }
    }
    function glyphs(preferred=null) {
        const G=w.Glyphs,P=w.Pelle;
        // No removal, replacement, deletion, sacrifice or inventory sorting in this preview.
        if (!G || !Number.isSafeInteger(G.activeSlotCount) || G.activeSlotCount<=0 || P.isDisabled('glyphs')) return;
        if (!Array.isArray(G.active)||!Array.isArray(G.inventory)) return;
        const desired=preferred ?? (w.PelleStrikes.eternity.hasStrike ? ['infinity','power','replication','time'] : ['infinity','power','replication']);
        for (const type of desired) {
            if (G.active.some(g=>g?.type===type) || P.isGlyphTypeDisabled(type)) continue;
            const slot=G.active.findIndex((g,i)=>i<G.activeSlotCount && g===null);
            if (slot<0) break;
            const g=G.inventory.filter(g=>g?.type===type).reduce((best,g)=>!best||cmp(g.level,'gt',best.level)?g:best,null);
            if (g) { call(G,'equip',g,slot); if (G.active[slot]!==g) break; }
        }
    }
    // Phase 2: use native purchase/strike checks, no direct currency or record changes.
    const studies = [11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,224,225,228,232,234];
    function phase2Ready() {
        return w.PelleStrikes.ECs?.hasStrike === true;
    }
    function phase2Progress(tt) {
        // This is only the current checkpoint, not the whole Endgame.
        const n=cmp(tt,'gte',115)?115:Math.max(0,Math.min(114,dec(tt).toNumber()));
        if (!Number.isFinite(n)) throw Error('TT progress unavailable');
        panel('스텝 2 · 균열 4 준비 남은 진행률 '+(100*(115-n)/115).toFixed(1)+'%');
    }
    function theoremBatch() {
        const T=w.TimeTheorems;
        if(typeof T?.totalPurchased!=='function'||typeof T.buyMax!=='function') throw Error('Time Theorem API unavailable');
        // Establish TD1 before TT purchase when the native gate requires it.
        if(typeof T.checkForBuying==='function' && !T.checkForBuying(true)) {
            call(w,'buySingleTimeDimension',1,true);
        }
        call(T,'buyMax',true);
    }
    function studyBatch() {
        if(typeof w.TimeStudy!=='function') throw Error('Time Study API unavailable');
        for(const id of studies) {
            const t=w.TimeStudy(id);
            if(t?.isBought===false && t.isAffordable===true && t.canBeBought===true) call(t,'purchase',true);
        }
    }
    function eternityGrowth(maxTier=4) {
        // Reserve EP for TT and use a bounded fraction for TDs, never spend all EP on dimensions.
        const E=w.EternityUpgrade;
        if(Array.isArray(E?.all)) for(const u of E.all) {
            if(u.isBought!==true && u.cost!=null && cmp(w.Currency.eternityPoints.value,'gte',dec(u.cost).times(10))) buy(u);
        }
        if(typeof w.TimeDimension!=='function'||typeof w.buyMaxTimeDimension!=='function') throw Error('Time Dimension API unavailable');
        for(let i=maxTier;i>=1;i--) if(w.TimeDimension(i)?.isUnlocked===true) call(w,'buyMaxTimeDimension',i,0.02,true);
    }
    function replicantiGrowth() {
        if(w.Replicanti?.areUnlocked===false) call(w.Replicanti,'unlock',false);
        if(w.Replicanti?.areUnlocked===true) {
            for(const k of ['chance','interval','galaxies']) {
                const u=w.ReplicantiUpgrade?.[k];
                for(let n=0;n<20 && u?.canBeBought===true;n++) {
                    const result=call(u,'purchase'); if(result===false) break;
                }
            }
        }
        if(Array.isArray(w.InfinityDimensions?.all)) {
            for(const d of w.InfinityDimensions.all) if(!d.isUnlocked) call(d,'unlock');
            call(w.InfinityDimensions,'buyMax');
        }
    }
    function phase2Rifts() {
        const R=w.PelleRifts;
        if(!Array.isArray(R?.all)||!R.vacuum||!R.decay||!R.chaos) throw Error('Rift API unavailable');
        const dp=R.decay.percentage,cp=R.chaos.percentage;
        if(!Number.isFinite(dp)||!Number.isFinite(cp)) throw Error('Rift progress unavailable');
        // Keep the first 20% of decay initially; after that let chaos charge concurrently.
        // IP is reserved for TT, infinity upgrades, and prestige, not vacuum in this phase.
        fillRift(R.vacuum,false);
        fillRift(R.decay,w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1));
        fillRift(R.chaos,cp<0.15 && (dp>=0.20 || (R.chaos.isActive && dp>0.10)));
    }
    function phase2Tick() {
        const S=w.PelleStrikes,T=w.TimeTheorems;
        if(typeof S.ECs?.hasStrike!=='boolean'||typeof T?.totalPurchased!=='function') throw Error('Rift 4 / TT API unavailable');
        if(phase2Ready()) { phase3Tick(); return; }
        // Native TT purchase triggers the fourth strike at 115 total purchased.
        if(Date.now()-lastBuy>=BUY_GAP) {
            lastBuy=Date.now();
            theoremBatch();
            if(phase2Ready()) { phase3Tick(); return; }
            studyBatch();
            shop(); unlockBreak(); upgrades(); replicantiGrowth(); eternityGrowth();
        }
        phase2Progress(T.totalPurchased());
        phase2Rifts(); glyphs();
        if(w.Player.canEternity===true && resetAllowed()) {
            const gain=call(w,'gainedEternityPoints'),ep=w.Currency.eternityPoints.value;
            if(cmp(gain,'gte',dec(ep).times(2)) || (Date.now()-lastReset>=10000 && cmp(gain,'gte',1))) {
                lastReset=Date.now(); call(w,'eternity',false,true); return;
            }
        }
        if(w.Player.canCrunch===true && resetAllowed()) {
            const gain=call(w,'gainedInfinityPoints'),ip=w.Currency.infinityPoints.value;
            if(cmp(gain,'gte',dec(ip).times(2)) || (Date.now()-lastReset>=8000 && cmp(gain,'gte',1))) { crunch(); return; }
        }
        dimensions();
    }
    // Phase 3: native dilation research + native remnant gate.
    function dilationReady() {
        return w.TimeStudy?.dilation?.isBought===true && w.Pelle?.canDilateInPelle===true;
    }
    function phase3Progress() {
        const P=w.Pelle,T=w.TimeStudy,tt=w.TimeTheorems.totalPurchased();
        const requirement=P.remnantRequirementForDilation ?? DILATION_REMNANTS;
        const ratio=(a,b)=>{if(cmp(a,'gte',b)) return 1; const n=dec(a).toNumber()/b; if(!Number.isFinite(n)) throw Error('Progress unavailable'); return Math.max(0,Math.min(1,n));};
        const rem=cmp(requirement,'gt',0)?ratio(P.cel.remnants,dec(requirement).toNumber()):1;
        const n=ratio(tt,12900), ec11=w.EternityChallenge(11), ec12=w.EternityChallenge(12);
        const ec=T.dilation.isBought||w.Perk?.bypassECDilation?.canBeApplied?1:(ec11.completions+ec12.completions)/10;
        const done=(rem+n+ec+Number(T.dilation.isBought))/4;
        panel('스텝 2 · 시간 팽창 준비 남은 진행률 '+(Math.max(0.1,100*(1-done))).toFixed(1)+'%');
    }
    function phase3Rifts(inEC=false) {
        const R=w.PelleRifts;
        const dp=R.decay.percentage,cp=R.chaos.percentage;
        if(!Number.isFinite(dp)||!Number.isFinite(cp)) throw Error('Rift progress unavailable');
        // Keep EP/IP for studies, prestige and dimension costs; pause drains during ECs.
        const ip=w.Currency.infinityPoints.value,ep=w.Currency.eternityPoints.value;
        const want={vacuum:!inEC && cmp(ip,'gte','1e20'),
            decay:!inEC && w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1),
            chaos:!inEC && !R.chaos.isMaxed && (dp>=0.20 || (R.chaos.isActive&&dp>0.10)),
            recursion:!inEC && cmp(ep,'gte','1e20') && (R.vacuum.isMaxed || R.chaos.percentage>=0.15)};
        const order=cp<0.15?['decay','chaos','vacuum','recursion']:
            !R.vacuum.isMaxed?['vacuum','decay','chaos','recursion']:['recursion','decay','chaos','vacuum'];
        const chosen=order.filter(k=>want[k] && !R[k].isMaxed && R[k].canBeApplied===true).slice(0,2);
        for(const k of order) if(!chosen.includes(k)) fillRift(R[k],false);
        for(const k of chosen) fillRift(R[k],true);
    }
    function armageddonForDilation() {
        const P=w.Pelle;
        if(P.canDilateInPelle===true || P.canArmageddon!==true || !resetAllowed() || Date.now()-lastArmageddon<30000) return false;
        const requirement=P.remnantRequirementForDilation ?? DILATION_REMNANTS;
        const before=dec(P.cel.remnants),gain=P.remnantsGain;
        // Reset only with full target achievable, or at least doubling remnants AND retaining studies/ECs.
        const enough=cmp(before.plus(gain),'gte',requirement);
        const retained=w.PelleUpgrade.timeStudiesNoReset?.isBought===true && w.PelleUpgrade.keepEternityChallenges?.isBought===true;
        if(!retained || (!enough && !cmp(gain,'gte',before))) return false;
        release(); lastReset=lastArmageddon=Date.now(); call(P,'armageddon',true);
        if(!cmp(P.cel.remnants,'gt',before)) throw Error('Armageddon gain not confirmed');
        return true;
    }
    const commonEC=[11,21,22,31,32,33,41,42,51,61,62];
    function ecTree(id) {
        const path=id===11?[71,81,91,101]:[73,83,93,103];
        const pace=id===6||id===11?[121,131,141]:id===12?[122,132,142]:[123,133,143];
        const tail=id===11?[191,192,193,211,212,213,214,222,223,225,228,231,233]:id===12?[191,192,193,211,212,213,214,222,224,226,228,232,234]:[191,192,193,201,211,212,213,214,222,224,225,228,232,234];
        return [...commonEC,...path,111,...pace,151,161,162,171,181,...tail];
    }
    function buyECStudies(id) {
        const T=w.TimeStudy,ecStudy=T.eternityChallenge(id);
        // Reserve its TT cost by buying only legal affordable prerequisites.
        for(const sid of ecTree(id)) {
            const t=T(sid);
            if(t?.isBought===false && t.canBeBought===true && t.isAffordable===true &&
                cmp(w.Currency.timeTheorems.value,'gte',dec(t.cost).plus(ecStudy.cost))) call(t,'purchase',true);
            if(ecStudy.canBeBought===true && ![4,11,12].includes(id)) break;
        }
    }
    const EC_ORDER=[1,2,3,5,7,9,10,12,6,8,4,11];
    function ecDone(id){return typeof w.EternityChallenge==='function'&&w.EternityChallenge(id)?.isFullyCompleted===true;}
    function beforeEC11Done(){return EC_ORDER.filter(id=>id!==11).every(ecDone);}
    function allECComplete(){return EC_ORDER.every(ecDone);}
    function setNativeAuto(value){
        const p=w.player,r=p?.reality;if(typeof r?.autoEC!=='boolean')return;
        if(r.autoEC!==value){if(!nativeAutoOriginal)nativeAutoOriginal={player:p,reality:r,value:r.autoEC,applied:value};
            nativeAutoOriginal.applied=value;r.autoEC=value;}
    }
    function enforceECOrder(){if(!ecDone(12)&&!ecDone(11))setNativeAuto(false);}
    function nativeAutoEC() {
        const p=w.player,P=w.Pelle;
        const allowed=P.isDisabled('autoec')===false || w.PellePerkUpgrade?.perkPEC1?.canBeApplied===true;
        if(!ecDone(12)&&!ecDone(11)){enforceECOrder();return false;}
        if(!allowed || typeof p.reality?.autoEC!=='boolean') return false;
        setNativeAuto(true);
        const n=w.EternityChallenges?.completions;
        if(!Number.isFinite(n)) return false;
        if(n!==autoECSeen) { autoECSeen=n; autoECAt=Date.now(); }
        const interval=w.EternityChallenges?.autoComplete?.interval;
        // Do not wait indefinitely for native auto-EC, or enter a restricted EC while it is on.
        if(n>=60) return true;
        return Number.isFinite(interval) && interval<=60000 && Date.now()-autoECAt<Math.max(10000,interval*2);
    }
    function tryEC() {
        if(!resetAllowed() || typeof w.EternityChallenge!=='function' || typeof w.TimeStudy?.eternityChallenge!=='function') return false;
        if(allECComplete())return false;
        const total=w.TimeTheorems.totalPurchased(), ids=EC_ORDER.filter(id=>![11,12].includes(id)||cmp(total,'gte',12900));
        const unlocked=w.player.challenge.eternity.unlocked;
        if(unlocked===11 && !beforeEC11Done() && w.Player.canEternity===true) {
            const old=w.player.respec; w.player.respec=true; lastReset=Date.now();
            try { if(call(w,'eternity',false,true)!==true) w.player.respec=old; } catch(e) {w.player.respec=old;throw e;}
            return true;
        }
        if(unlocked && ecDone(unlocked) && w.Player.canEternity===true){const old=w.player.respec;w.player.respec=true;lastReset=Date.now();try{if(call(w,'eternity',false,true)!==true)w.player.respec=old;}catch(e){w.player.respec=old;throw e;}return true;}
        if(unlocked && !ids.includes(unlocked)) return false;
        for(const id of unlocked?[unlocked]:ids) {
            const ec=w.EternityChallenge(id),t=w.TimeStudy.eternityChallenge(id);
            if(ec.isFullyCompleted || (retryEC.get(id)??-Infinity)>Date.now()) continue;
            if(id===11 && !beforeEC11Done()) continue;
            // Avoid repeated respecs before the native secondary resource requirement is met.
            if(!unlocked && ![11,12].includes(id) && t.isEntryGoalMet===false && w.Perk?.studyECRequirement?.isBought!==true)continue;
            // A legal reset refunds incompatible paths; do not directly modify study records.
            const incompatible=(id===11&&(w.TimeStudy(72).isBought||w.TimeStudy(73).isBought)) || (id===12&&(w.TimeStudy(71).isBought||w.TimeStudy(72).isBought)) || (id===6&&!w.TimeStudy(121).isBought&&(w.TimeStudy(122).isBought||w.TimeStudy(123).isBought)) || ([4,8].includes(id)&&!w.TimeStudy(123).isBought&&(w.TimeStudy(121).isBought||w.TimeStudy(122).isBought));
            if(incompatible) {
                if(w.Player.canEternity===true && !unlocked) {
                    const old=w.player.respec; w.player.respec=true; lastReset=Date.now();
                    try { if(call(w,'eternity',false,true)!==true) w.player.respec=old; } catch(e) {w.player.respec=old;throw e;}
                    return true;
                }
                continue;
            }
            if(!unlocked || id===4) buyECStudies(id);
            // TS181 generates real IP without a Crunch, including the final EC4 zero-infinity restriction.
            if(id===4 && w.TimeStudy(181)?.isBought!==true)continue;
            if(!t.isBought && t.canBeBought===true) call(t,'purchase',true);
            if(ec.isUnlocked===true) {
                phase3Rifts(true);
                lastReset=Date.now(); const before=ec.completions;
                if(call(ec,'start',true)===true && ec.isRunning===true) { ownedEC={id,before,at:Date.now(),autoEC:w.player.reality?.autoEC}; if(typeof w.player.reality?.autoEC==='boolean') w.player.reality.autoEC=false; return true; }
                retryEC.set(id,Date.now()+60000);
            }
        }
        return false;
    }
    function clearOwnedEC() {
        stopECHelper();
        if(ownedEC && typeof ownedEC.autoEC==='boolean' && w.player?.reality?.autoEC===false) w.player.reality.autoEC=ownedEC.autoEC;
        ownedEC=null;
        if(enabled&&w.Pelle?.isDoomed===true)enforceECOrder();
    }
    function ownedECTick() {
        if(!ownedEC) return false;
        const {id,before,at}=ownedEC,ec=w.EternityChallenge(id);
        if(!ec.isRunning) { if(ec.completions<=before){perf2.note('ec_unconfirmed_exit',{id,before,after:ec.completions});retryEC.set(id,Date.now()+120000);}else perf2.note('ec_completion_observed',{id,before,after:ec.completions}); clearOwnedEC(); return false; }
        phase3Rifts(true);
        if(id===4 && w.TimeStudy(181)?.isBought!==true)buyECStudies(4);
        const assisted=ec.canBeCompleted!==true && startECHelper(ec);
        panel('스텝 2 · EC'+id+' '+ec.completions+'/5'+(id===4?' · TS181 자동 IP':assisted?' · 오토메이터':''));
        if(ec.canBeCompleted===true && w.Player.canEternity===true) {
            // Direct fallback is authoritative when already eligible, including EC12's time limit.
            stopECHelper(); lastReset=Date.now(); call(w,'eternity',false,true);
            if(ec.completions<=before) throw Error('EC completion not confirmed');
            perf2.note('ec_completion_observed',{id,before,after:ec.completions});clearOwnedEC(); return true;
        }
        if(Date.now()-at>=(id===12?1200000:90000)) { perf2.note('ec_timeout',{id,before});stopECHelper(); call(ec,'exit',false); retryEC.set(id,Date.now()+120000); clearOwnedEC(); lastReset=Date.now(); return true; }
        if(Date.now()-lastBuy>=BUY_GAP) { lastBuy=Date.now(); unlockBreak(); upgrades(); replicantiGrowth(); eternityGrowth(); }
        if(w.Player.canCrunch===true) { const gain=call(w,'gainedInfinityPoints');
            const target=ec.currentGoal!=null && cmp(gain,'gte',ec.currentGoal);
            // Native helper checks the exact goal in the game loop; external crunches remain a fallback.
            const ec4Safe=id!==4||(w.TimeStudy(181)?.isBought!==true && ec.completions<4 && target && typeof w.gainedInfinities==='function' && w.Currency.infinities?.value!=null && typeof ec.config?.restriction==='function' && cmp(dec(w.Currency.infinities.value).plus(call(w,'gainedInfinities').round()),'lte',ec.config.restriction(ec.completions)));
            if(ec4Safe && ((target && id===12 && Date.now()-lastReset>=TICK) || (resetAllowed() && (target || cmp(gain,'gte',dec(w.Currency.infinityPoints.value).times(2)))))) {
                lastReset=Date.now(); call(w,'bigCrunchResetRequest',true);
            }
        }
        dimensions(); return true;
    }
    function resumeRestrictedEC() {
        const id=w.player.challenge?.eternity?.current;
        if(![4,6,8,11,12].includes(id) || ownedEC || !phase2Ready()) return false;
        const ec=w.EternityChallenge(id);
        if(ec.isRunning!==true) return false;
        // Even an eligible EC11 is deferred until all eleven other challenges are complete.
        if(id===11 && !beforeEC11Done()) {
            stopECHelper(); call(ec,'exit',false); lastReset=Date.now();
            if(ec.isRunning) throw Error('EC11 exit not confirmed');
            return true;
        }
        stopECHelper();
        ownedEC={id,before:ec.completions,at:Date.now(),autoEC:w.player.reality?.autoEC};
        if(typeof w.player.reality?.autoEC==='boolean') w.player.reality.autoEC=false;
        return false;
    }
    function phase3Tick() {
        if(ownedECTick()) return;
        if(dilationReady() && allECComplete()) { enterDilation(); return; }
        phase3Progress();
        if(Date.now()-lastBuy>=BUY_GAP) {
            lastBuy=Date.now(); shop(); unlockBreak(); upgrades(); replicantiGrowth(); eternityGrowth(); theoremBatch();
            const d=w.TimeStudy.dilation;
            if(allECComplete() && d.isBought!==true && d.canBeBought===true) call(d,'purchase',true);
            if(dilationReady() && allECComplete()) { enterDilation(); return; }
            if(armageddonForDilation()) return;
            nativeAutoEC();
            if(!allECComplete() && tryEC()) return;
            const preparingRestrictedEC=!allECComplete() && cmp(w.TimeTheorems.totalPurchased(),'gte',12900);
            if(!preparingRestrictedEC) { studyBatch();
            for(const id of [71,81,91,101,72,82,92,102,121,122,131,132,141,142,221,223,226,227,231,233]) { const t=w.TimeStudy(id); if(t?.isBought===false&&t.canBeBought===true&&t.isAffordable===true) call(t,'purchase',true); } }
        }
        phase3Rifts(); glyphs();
        if(w.Player.canEternity===true && resetAllowed()) {
            const gain=call(w,'gainedEternityPoints'),ep=w.Currency.eternityPoints.value;
            if(cmp(gain,'gte',dec(ep).times(2)) || (Date.now()-lastReset>=10000 && cmp(gain,'gte',1))) { lastReset=Date.now(); call(w,'eternity',false,true); return; }
        }
        if(w.Player.canCrunch===true && resetAllowed()) {
            const gain=call(w,'gainedInfinityPoints'),ip=w.Currency.infinityPoints.value;
            if(cmp(gain,'gte',dec(ip).times(2)) || (Date.now()-lastReset>=8000 && cmp(gain,'gte',1))) { crunch(); return; }
        }
        dimensions();
    }
    // Phase 4: Dilation -> native Galaxy Generator unlock. No direct resource/record writes.
    let lastDilationEntry=-Infinity, lastThreshold=-Infinity, lastGeneratorClick=-Infinity;
    function enterDilation() {
        if(w.player.dilation?.active===true || !dilationReady() || (!w.PelleStrikes.dilation?.hasStrike&&!allECComplete()) ||
            w.player.challenge?.eternity?.current || w.player.challenge?.normal?.current || w.player.challenge?.infinity?.current ||
            otherAutomatorActive() || !resetAllowed() || Date.now()-lastDilationEntry<3000) return false;
        // First strike 5 resets EP; buy permanent retention upgrades before entry when affordable.
        clearOwnedEC(); release(); holdOff(w.Autobuyer.bigCrunch); holdOff(w.Autobuyer.eternity);
        shop();
        lastDilationEntry=lastReset=Date.now();
        call(w,'startDilatedEternity',true);
        if(w.player.dilation?.active!==true || w.PelleStrikes.dilation?.hasStrike!==true) throw Error('Dilation entry not confirmed');
        panel('스텝 2 · 시간 팽창 진입'); return true;
    }
    function dilationPurchases() {
        const U=w.DilationUpgrade, C=w.Currency.dilatedTime;
        if(!U || !C || typeof w.buyDilationUpgrade!=='function') throw Error('Dilation upgrade API unavailable');
        // IDs 14/15 are SetPurchasableMechanicState, not rebuyables. The native bulk
        // function only recognizes IDs 4–10 as one-time, and throws on numeric costs for 14/15.
        for(const k of ['doubleGalaxies','tdMultReplicanti','ndMultDT','ipMultDT','timeStudySplit','dilationPenalty','ttGenerator','galaxyThresholdPelle','flatDilationMult']) {
            faultStage='팽창 일회성 구매 '+k;
            const u=U[k];
            if(!u || u.isBought===true || u.isAvailableForPurchase===false || (u.config?.pelleOnly===true && w.Pelle?.isDoomed!==true)) continue;
            if(u.canBeBought===true) {
                if(u.config?.rebuyable===true) throw Error('Unexpected rebuyable: '+k);
                const result=call(u,'purchase');
                if(result===true && u.isBought!==true) throw Error('Dilation purchase not confirmed: '+k);
            }
        }
        for(const k of ['dtGain','tachyonGain','dtGainPelle','galaxyMultiplier','tickspeedPower']) {
            faultStage='팽창 반복 구매 '+k;
            if(k==='tachyonGain' && w.PelleDestructionUpgrade?.x3TPUpgrade?.canBeApplied!==true) continue;
            const u=U[k]; if(!u || u.canBeBought!==true) continue;
            if(u.config?.rebuyable===false || ![1,3,11,12,13].includes(u.id)) throw Error('Unexpected dilation rebuyable ID: '+k);
            // Game may apply native bulk/scaling rules; bounded requests, never direct currency writes.
            for(let n=0;n<3 && u.canBeBought===true;n++) {
                const before=u.boughtAmount;
                if(call(w,'buyDilationUpgrade',u.id,32)!==true || u.boughtAmount===before) break;
            }
        }
        faultStage='팽창 은하 요구량 구매';
        const t=U.galaxyThreshold;
        // This upgrade resets tachyon galaxies and often DT. Preserve a reserve and don't spam it.
        if(t?.canBeBought===true && Date.now()-lastThreshold>=10000 && cmp(C.value,'gte',dec(t.cost).times(10)) &&
            !w.PelleRifts.paradox.isActive) {
            lastThreshold=Date.now(); call(w,'buyDilationUpgrade',t.id,1);
        }
    }
    function phase4Rifts() {
        const R=w.PelleRifts, C=w.Currency;
        if(!Array.isArray(R?.all) || !R.paradox || !R.recursion) throw Error('Dilation rift API unavailable');
        const dp=R.decay.percentage, cp=R.chaos.percentage;
        if(!Number.isFinite(dp)||!Number.isFinite(cp)) throw Error('Rift progress unavailable');
        // Save enough DT to bootstrap upgrades before activating the DT drain.
        const dtReady=cmp(C.tachyonParticles.value,'gt',0) && cmp(C.dilatedTime.value,'gte','1e6') &&
            (w.DilationUpgrade?.dtGain?.boughtAmount??0)>0;
        const want={vacuum:cmp(C.infinityPoints.value,'gte','1e20'),decay:w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1),
            chaos:dp>=0.2 || (R.chaos.isActive&&dp>0.10),recursion:cmp(C.eternityPoints.value,'gte','1e20'),paradox:dtReady};
        const order=cp<0.09?['decay','chaos','recursion','paradox','vacuum']:
            ['recursion','paradox','vacuum','decay','chaos'];
        const chosen=order.filter(k=>want[k] && !R[k].isMaxed && R[k].canBeApplied===true).slice(0,2);
        for(const k of order) if(!chosen.includes(k)) fillRift(R[k],false);
        for(const k of chosen) fillRift(R[k],true);
    }
    function generatorReady() {
        return w.player.dilation?.active===true && w.PelleStrikes.dilation?.hasStrike===true &&
            w.PelleRifts.recursion?.milestones?.[2]?.canBeApplied===true;
    }
    function tryGeneratorUnlock() {
        if(w.Pelle.hasGalaxyGenerator===true) return true;
        if(!generatorReady() || Date.now()-lastGeneratorClick<5000) return false;
        lastGeneratorClick=Date.now();
        // Verified Korean PelleGalaxyGeneratorPanel.vue native unlock button (not the sacrifice button).
        const buttons=Array.from(document.querySelectorAll?.('button.c-generator-unlock-button')??[]).filter(b=>!b.disabled && b.getAttribute('aria-disabled')!=='true' && b.getClientRects().length && b.textContent.trim().replace(/\s+/g,' ')==='은하 생성기 해금');
        if(buttons.length===1) buttons[0].click();
        else if(buttons.length===0 && typeof w.Tab?.celestials?.pelle?.show==='function') w.Tab.celestials.pelle.show();
        return w.Pelle.hasGalaxyGenerator===true;
    }
    function phase4Tick() {
        if(w.Pelle.hasGalaxyGenerator===true) return;
        if(w.player.dilation?.active!==true || w.PelleStrikes.dilation?.hasStrike!==true) return;
        const R=w.PelleRifts,C=w.Currency;
        if(!C?.tachyonParticles || !C.dilatedTime || !R?.recursion || !R.paradox) throw Error('Dilation state unavailable');
        // Already completed ECs are not revisited; no Armageddon during this checkpoint.
        if(tryGeneratorUnlock()) return;
        if(Date.now()-lastBuy>=BUY_GAP) {
            lastBuy=Date.now(); shop(); unlockBreak(); upgrades(); replicantiGrowth();
            eternityGrowth(8); theoremBatch(); studyBatch(); dilationPurchases();
        }
        // Preserve IPR; add D/T only if empty slots exist.
        glyphs(['dilation','time','infinity','power','replication']);
        phase4Rifts();
        if(w.Pelle.hasGalaxyGenerator===true) return;
        const tp=C.tachyonParticles.value,dt=C.dilatedTime.value;
        if(w.Player.canEternity===true && resetAllowed()) {
            const pending=call(w,'getTachyonGain',true), ep=call(w,'gainedEternityPoints');
            const tpWorth=cmp(pending,'gt',0) && (!cmp(tp,'gt',0) || cmp(pending,'gte',dec(tp).times(0.1)));
            if(tpWorth || cmp(ep,'gte',dec(C.eternityPoints.value).times(2)) || (Date.now()-lastReset>=10000&&cmp(ep,'gte',1))) {
                lastReset=Date.now(); call(w,'eternity',false,true); return;
            }
        }
        if(w.Player.canCrunch===true && resetAllowed()) {
            const gain=call(w,'gainedInfinityPoints');
            if(cmp(gain,'gte',dec(C.infinityPoints.value).times(2)) || (Date.now()-lastReset>=8000&&cmp(gain,'gte',1))) { crunch(); return; }
        }
        dimensions();
        if(generatorReady()) panel('스텝 2 · 은하 생성기 해금 확인 대기');
        else if(!cmp(tp,'gt',0)) panel('스텝 2 · 타키온 입자 확보 중');
        else panel('스텝 2 · 은하 생성기 준비 · 균열 4 '+(100*Math.max(0,Math.min(1,R.recursion.percentage))).toFixed(1)+'%');
    }

    // Phase 5: native Galaxy Generator purchases, cap sacrifice and automatic recovery.
    // Only the six upgrades visible at the user's Endgame/Divinity tier are considered.
    const GG_KEYS=['additive','multiplicative','antimatterMult','IPMult','EPMult','RSMult'];
    let faultStage='상태 확인';
    function stage(name, fn) {
        faultStage=name;
        return fn();
    }
    function faultText(e) {
        const message=String(e?.message??e??'Unknown error').replace(/\s+/g,' ').slice(0,160);
        return '스텝 2 · 검증 중지 · '+faultStage+' · '+message;
    }
    function generatorState() {
        const G=w.GalaxyGenerator, U=w.GalaxyGeneratorUpgrades, R=w.PelleRifts;
        const state=w.player?.celestials?.pelle?.galaxyGenerator;
        if(!G || !U || !Array.isArray(R?.all) || !Array.isArray(G.generationCaps) ||
            G.generationCaps.length!==5 || !Number.isInteger(state?.phase) ||
            state.phase<0 || state.phase>G.generationCaps.length ||
            typeof G.isCapped!=='boolean' || typeof G.sacrificeActive!=='boolean') throw Error('Galaxy Generator API unavailable');
        return {G,U,R,phase:state.phase,total:G.generationCaps.length};
    }
    function generatorPurchases(U) {
        for(const k of GG_KEYS) {
            if(k==='RSMult' && !supplementalRSAllowed(w,w.player)) continue;
            faultStage='은하 생성기 구매 '+k;
            const u=U[k];
            if(!u) throw Error('Generator upgrade unavailable: '+k);
            // Native locked/capped upgrades are normal. Do not evaluate currency or cost for those.
            if(u.isAvailableForPurchase===false || u.isCapped===true) continue;
            if(typeof u.canBeBought!=='boolean') throw Error('Generator affordability unavailable: '+k);
            if(!u.canBeBought) continue;
            if(!u.currency || !Number.isSafeInteger(u.boughtAmount) || u.boughtAmount<0) throw Error('Generator upgrade state invalid: '+k);
            for(let n=0;n<8 && u.canBeBought;n++) {
                const before=u.boughtAmount;
                // Use native Decimal currency comparison when available. Preserve the existing reserve.
                if(!(k==='additive' && before===0)) {
                    const reserve=dec(u.cost).times(k==='RSMult'?100:2);
                    const affordable=typeof u.currency.gte==='function'?u.currency.gte(reserve):cmp(u.currency.value,'gte',reserve);
                    if(typeof affordable!=='boolean') throw Error('Generator reserve check invalid: '+k);
                    if(!affordable) break;
                }
                const result=call(u,'purchase',false), after=u.boughtAmount;
                // Native false without a state change means the purchase was declined, not a corrupt save.
                if(result===false && after===before) break;
                if(result!==true || after!==before+1) throw Error('Generator purchase not confirmed: '+k);
            }
        }
    }
    function generatorRifts(R) {
        const dp=R.decay.percentage, cp=R.chaos.percentage;
        if(!Number.isFinite(dp)||!Number.isFinite(cp)) throw Error('Rift progress unavailable');
        const C=w.Currency;
        const ready={
            vacuum:cmp(C.infinityPoints.value,'gte','1e20'),
            decay:w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1),
            chaos:dp>=0.2 || (R.chaos.isActive && dp>0.10),
            recursion:cmp(C.eternityPoints.value,'gte','1e20'),
            paradox:cmp(C.tachyonParticles.value,'gt',0) && cmp(C.dilatedTime.value,'gte','1e6') &&
                (w.DilationUpgrade?.dtGain?.boughtAmount??0)>0
        };
        const order=cp<0.15?['decay','chaos','paradox','vacuum','recursion']:
            ['paradox','decay','chaos','vacuum','recursion'];
        // Do not drain currency into a rift whose effect is already being sacrificed.
        const chosen=order.filter(k=>ready[k] && R[k].reducedTo>=1 && !R[k].isMaxed &&
            R[k].canBeApplied===true).slice(0,2);
        for(const k of order) if(!chosen.includes(k)) fillRift(R[k],false);
        for(const k of chosen) fillRift(R[k],true);
    }
    function generatorSacrifice(G,R) {
        if(!G.capRift || !G.isCapped || G.sacrificeActive) return false;
        // Native vacuum sacrifice may unequip glyphs. Do not initiate if inventory cannot hold them.
        if(G.capRift===R.vacuum) {
            const glyph=w.Glyphs;
            if(!Array.isArray(glyph?.active)) throw Error('Glyph inventory API unavailable');
            const count=glyph.active.filter(Boolean).length;
            if(count && (!Number.isFinite(glyph.freeInventorySpace) || glyph.freeInventorySpace<count)) {
                panel('스텝 2 · 글리프 빈 공간 확보 필요'); return false;
            }
        }
        call(G,'startSacrifice');
        if(!G.sacrificeActive) throw Error('Galaxy sacrifice not confirmed');
        return true;
    }
    function generatorRecoveryDone(R) {
        return R.all.every(r=>typeof r.reducedTo==='number' && r.reducedTo>=2);
    }
    // AD v4.3.5: conservative shard-funded generator reset decision, using native cost/effect/forecast.
    function planGeneratorArmageddon(G,U,phase,total) {
        const P=w.Pelle,C=w.Currency,A=w.PelleUpgrade;
        if(phase<2 || phase>=total || G.sacrificeActive || G.isCapped || P.canArmageddon!==true ||
            !resetAllowed() || Date.now()-lastArmageddon<90000 || w.isEndgameAvailable()!==false ||
            w.EndgameMilestone?.fasterGalaxies?.isReached!==true || w.player.dilation?.active!==true ||
            w.player.challenge?.eternity?.current || !['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'].every(k=>A[k]?.canBeApplied===true)) return null;
        const u=U.RSMult;
        if(!u || u.isAvailableForPurchase===false || u.isCapped===true || !Number.isSafeInteger(u.boughtAmount) || u.boughtAmount<0 ||
            typeof u.config?.cost!=='function' || typeof u.config?.effect!=='function') return null;
        const current=dec(P.realityShardGainPerSecond), next=dec(P.nextRealityShardGain), balance=dec(C.realityShards.value);
        if(!cmp(next,'gt',0) || !cmp(next,'gte',current.times(1e6)) || !cmp(P.remnantsGain,'gt',0)) return null;
        const cap=dec(G.generationCaps[total-1].cap), remaining=cap.sub(G.generatedGalaxies), rate=dec(G.gainPerSecond);
        if(!cmp(remaining,'gt',0)||!cmp(rate,'gt',0)) return null;
        const beforeSec=remaining.div(rate).toNumber();
        if(!Number.isFinite(beforeSec)||beforeSec<=45) return null;
        const currentCapSec=dec(G.generationCaps[phase].cap).sub(G.generatedGalaxies).div(rate).toNumber();
        if(!Number.isFinite(currentCapSec)||currentCapSec<=2) return null;
        // Forecast only what can be purchased within 5s, with the shard-specific 100x reserve.
        // Ignore any retained balance after reset to avoid overestimating the benefit.
        function countAffordable(funds) {
            let n=0;
            for(;n<8;n++) {
                const cost=dec(u.cost??u.config.cost(u.boughtAmount)).times(dec('1e'+(10*n)));
                if(!cmp(cost,'gt',0)||!cmp(funds,'gte',cost.times(100))) break;
                funds=funds.sub(cost);
            }
            return n;
        }
        const nowBuys=countAffordable(balance.plus(current.times(5))), afterBuys=countAffordable(next.times(5));
        if(afterBuys<=nowBuys) return null;
        const mult=dec(u.config.effect(u.boughtAmount+afterBuys)).div(u.config.effect(u.boughtAmount+nowBuys)).toNumber();
        if(!Number.isFinite(mult)||mult<=1) return null;
        const estimatedSaved=beforeSec-beforeSec/mult-35;
        return estimatedSaved>10?{beforeSec,estimatedSaved,nowBuys,afterBuys,mult}:null;
    }
    function tryGeneratorArmageddon(G,U,phase,total) {
        let plan;
        try { plan=planGeneratorArmageddon(G,U,phase,total); } catch(e) { return false; }
        if(!plan) return false;
        const P=w.Pelle, before=dec(P.cel.remnants);
        perf2.decision('GG 아마겟돈 예상 순절약 '+Math.round(plan.estimatedSaved)+'초 / RS '+plan.afterBuys+'회');
        release(); lastReset=lastArmageddon=Date.now();
        call(P,'armageddon',true);
        if(!cmp(P.cel.remnants,'gt',before)) throw Error('Generator Armageddon gain not confirmed');
        panel('스텝 2 · 은하 생성기 현실 파편 가속');
        return true;
    }
    let earlyShardForecastCycle=null;
    function phase5Tick() {
        const shardRecovery=arguments[0]===true;
        const {G,U,R,phase,total}=stage('은하 생성기 상태',generatorState);
        perf2.mark('generator_phase_'+phase);
        perf2.diagnostic('GG_'+phase,()=>({generated:String(G.generatedGalaxies),balance:String(G.galaxies),cap:String(G.generationCap),rate:String(G.gainPerSecond),sacrifice:G.sacrificeActive,AM:String(w.player.antimatter),TP:String(w.player.dilation?.tachyonParticles),EP:String(w.player.eternityPoints)}));
        if(w.player.dilation?.active!==true) {
            if(!enterDilation()){release(); panel('스텝 2 · 시간 팽창 재진입 조건 대기');}
            return;
        }
        holdOff(w.Autobuyer.bigCrunch); holdOff(w.Autobuyer.eternity);
        activateContinuum(w.Laitela);
        // Sacrifice animation is driven by the game; do not restart it or spend currencies during it.
        if(G.sacrificeActive) {
            for(const r of [...ownedRifts]) fillRift(r,false);
            panel('스텝 2 · 균열 희생 '+(phase+1)+'/'+total); return;
        }
        if(phase<total && G.isCapped) {
            if(stage('균열 희생 '+(phase+1),()=>generatorSacrifice(G,R))) panel('스텝 2 · 균열 희생 '+(phase+1)+'/'+total);
            return;
        }
        // Observe the pre-reward opportunity without changing the existing reset policy.
        if(!shardRecovery&&earlyShardForecastCycle!==cycle){const forecast=lateShardForecast(w,w.player,'early');if(forecast){earlyShardForecastCycle=cycle;record('generator_early_shard_forecast',forecast);}}
        if(!shardRecovery&&stage('현실 파편 가속 검토',()=>supplementalRSAllowed(w,w.player)&&tryGeneratorArmageddon(G,U,phase,total))) return;
        if(Date.now()-lastBuy>=BUY_GAP) {
            lastBuy=Date.now();
            // Bootstrap generation even if the next reset or shop purchase would reduce ordinary galaxies.
            stage('테서랙트 추가 구매',()=>{const n=supplementalTesseracts(w,w.player);if(n)record('generator_tesseracts',{count:n,total:w.Tesseracts.bought});});
            stage('은하 생성기 구매',()=>generatorPurchases(U));
            stage('펠레 상점',shop); stage('무한 돌파',unlockBreak);
            stage('무한 업그레이드',upgrades); stage('복제자·무한 차원',replicantiGrowth);
            stage('시간 차원',()=>eternityGrowth(8)); stage('시간 정리',theoremBatch);
            stage('시간 연구',studyBatch); stage('팽창 업그레이드',dilationPurchases);
        }
        stage('글리프',()=>glyphs(['dilation','time','infinity','power','replication']));
        if(!shardRecovery)stage('균열 충전',()=>generatorRifts(R));
        faultStage='타키온·영원';
        const C=w.Currency,tp=C.tachyonParticles.value;
        if(w.Player.canEternity===true && resetAllowed()) {
            const pending=call(w,'getTachyonGain',true), ep=call(w,'gainedEternityPoints');
            const tpWorth=cmp(pending,'gt',0) && (!cmp(tp,'gt',0) || cmp(pending,'gte',dec(tp).times(0.1)));
            const epWorth=!tpWorth&&cmp(ep,'gte',dec(C.eternityPoints.value).times(2));
            if(tpWorth || epWorth || (Date.now()-lastReset>=10000 && cmp(ep,'gte',1))) {
                perf2.decision('GG'+phase+' 영원 '+(tpWorth?'TP 증가':epWorth?'EP 증가':'시간 경과 소량 EP'));
                lastReset=Date.now(); call(w,'eternity',false,true); return;
            }
        }
        faultStage='빅 크런치';
        if(w.Player.canCrunch===true && resetAllowed()) {
            const gain=call(w,'gainedInfinityPoints');
            const ipWorth=cmp(gain,'gte',dec(C.infinityPoints.value).times(2));
            if(ipWorth || (Date.now()-lastReset>=8000 && cmp(gain,'gte',1))) {
                perf2.decision('GG'+phase+' 빅 크런치 '+(ipWorth?'IP 증가':'시간 경과 소량 IP'));crunch(); return;
            }
        }
        stage('차원 구매',dimensions);
        faultStage='은하 생성기 진행률';
        if(phase===total) {
            const remaining=Math.max(0,Math.min(100,100*R.all.reduce((sum,r)=>sum+Math.max(0,2-r.reducedTo),0)/(2*R.all.length)));
            panel(generatorRecoveryDone(R)?'스텝 2 · 엔드게임 조건 파밍':'스텝 2 · 균열 복구 남은 진행률 '+remaining.toFixed(1)+'%');
        } else {
            panel('스텝 2 · 은하 생성기 상한 '+phase+'/'+total);
        }
    }

    function tick() {
        try {
            faultStage='상태 확인';
            const p=w.player,P=w.Pelle,S=w.PelleStrikes,U=w.PelleUpgrade,L=w.Laitela;
            if(!p){panel('');return;}
            const key=[p.records?.gameCreatedTime,p.records?.fullGameCompletions,p.endgames].map(String).join(':');
            if(cycle!==key||activePlayer!==p||(wasDoomed&&P?.isDoomed===false)) resetCycle(p,key);
            if(!wasDoomed&&P?.isDoomed===true)perf2.mark('pelle_entry_confirmed',{observed:true});
            wasDoomed=P?.isDoomed===true;
            if(P?.isDoomed!==true) {
                if(ownedEC||ecHelper||held.size||ownedRifts.size||nativeAutoOriginal||continuumOriginal){clearOwnedEC();release();releaseModeSettings();}
                if(fault)return;
                if(doomAttempted){panel('스텝 2 · 펠레 진입 실패 · 오류 재시도 필요');return;}
                if(tryDoomEntry())return;
                panel('스텝 2 · 펠레 진입 대기');return;
            }
            if(fault) return;
            if(typeof w.isEndgameAvailable!=='function') { panel('스텝 2 · —%'); return; }
            if(blocked(p)) { clearOwnedEC(); release(); releaseModeSettings(); panel('스텝 2 · —%'); return; }
            const recovery=shardRecoveryState(w,p,Date.now());
            if(recovery&&!recovery.done){
                clearOwnedEC();release(true);const A=w.Autobuyer;holdOff(A?.bigCrunch);holdOff(A?.eternity);holdOff(A?.dimboost);holdOff(A?.dimBoost);holdOff(A?.galaxy);
                phase5Tick(true);panel('스텝 2 · 현실 파편 강화 후 보상 복구');return;
            }
            if(w.isEndgameAvailable()===true) {
                perf2.mark('endgame_unlock_observed');
                try{const observedAM=w.Currency?.antimatter?.value??p.antimatter;if(observedAM!=null&&cmp(observedAM,'gte',w.DC?.E9E15??'1e9000000000000000'))perf2.mark('endgame_reward_condition_observed',{check:'before_cleanup'});}catch(e){}
                // Native unlock checks cumulative AM, but newEndgame grants rewards only for current AM >= E9E15.
                // Stop lower resets so rewards remain available for the integrated guarded Endgame reset.
                clearOwnedEC(); release(true);
                const A=w.Autobuyer;
                holdOff(A?.bigCrunch);holdOff(A?.eternity);holdOff(A?.dimboost);holdOff(A?.dimBoost);holdOff(A?.galaxy);
                const am=w.Currency?.antimatter?.value??p.antimatter;
                if(am==null||typeof w.Decimal!=='function'){panel('스텝 2 · 현재 반물질 확인 대기');return;}
                if(cmp(am,'gte',w.DC?.E9E15??'1e9000000000000000')) {
                    perf2.mark('endgame_reward_condition_observed');
                    if(integrated.postGrowth(w,perf2)){panel('스텝 2 · 추가 보상 성장');return;}
                    panel('스텝 2 · 엔드게임 가능 · 자동 초기화 준비');perf2.mark('step2_prestige_stop_confirmed');integrated.resetReady=true;return;
                }
                if(!w.Laitela?.continuumActive && typeof w.maxAll==='function')w.maxAll();
                panel('스텝 2 · 엔드게임 보상용 현재 반물질 확보 중');return;
            }
            if(!S?.infinity || !S.powerGalaxies || !S.eternity || !U || !L || !P.cel || !w.Player || !w.Autobuyer?.bigCrunch || typeof w.Decimal!=='function') { panel('스텝 2 · —%'); return; }
            if(otherAutomatorActive()) { clearOwnedEC(); release(); panel('스텝 2 · 기존 오토메이터 종료 대기'); return; }
            enforceECOrder();
            if(pausedEC){
                const e=w.EternityChallenge?.(pausedEC.id);
                if((pausedEC.id!==11||beforeEC11Done()) && p.challenge?.eternity?.current===pausedEC.id && e?.isRunning===true && e.completions===pausedEC.before){
                    ownedEC={id:pausedEC.id,before:e.completions,at:Date.now(),autoEC:p.reality?.autoEC};
                    if(typeof p.reality?.autoEC==='boolean')p.reality.autoEC=false;
                }
                pausedEC=null;
            }
            if(!p.challenge?.normal?.current && !p.challenge?.infinity?.current && resumeRestrictedEC()) return;
            if(p.challenge?.normal?.current || p.challenge?.infinity?.current || (p.challenge?.eternity?.current && ownedEC?.id!==p.challenge.eternity.current)) { release(); panel('스텝 2 · 도전 종료 대기'); return; }
            if(P.hasGalaxyGenerator===true) { phase5Tick(); return; }
            if(!early.every(k=>typeof U[k]?.isBought==='boolean')) throw Error('Pelle shop API unavailable');
            holdOff(w.Autobuyer.bigCrunch); holdOff(w.Autobuyer.eternity);
            activateContinuum(L);
            if (p.dilation?.active===true) { phase4Tick(); return; }
            if (S.dilation?.hasStrike===true || (phase2Ready() && dilationReady() && allECComplete())) {
                if (dilationReady()) enterDilation();
                else panel('스텝 2 · 시간 팽창 조건 확인 대기');
                return;
            }
            if(phase2Ready()) { phase3Tick(); return; }
            if(S.eternity.hasStrike===true) { phase2Tick(); return; }
            progress();
            if(!S.infinity.hasStrike) { if(!crunch()) dimensions(); return; }
            if(!cmp(P.cel.remnants,'gt',0)) {
                if(P.canArmageddon===true && cmp(P.remnantsGain,'gte',1) && resetAllowed()) {
                    lastReset=Date.now(); call(P,'armageddon',true);
                    if(!cmp(P.cel.remnants,'gt',0)) throw Error('First Armageddon not confirmed');
                } else if(!crunch()) dimensions();
                return;
            }
            // Never reset a second time for remnants before the requested checkpoint.
            if(w.Player.canEternity===true && resetAllowed()) {
                lastReset=Date.now(); call(w,'eternity',false,true);
                if(S.eternity.hasStrike!==true) throw Error('First Eternity not confirmed');
                return;
            }
            if(w.Player.canEternity===true) return; // preserve available EP/IP and wait for reset cooldown
            if(Date.now()-lastBuy>=BUY_GAP) {
                lastBuy=Date.now(); shop(); unlockBreak(); upgrades();
                if(p.break) {
                    if(w.Replicanti?.areUnlocked===false) call(w.Replicanti,'unlock',false);
                    if(w.Replicanti?.areUnlocked===true) {
                        for(const k of ['chance','interval','galaxies']) {
                            const u=w.ReplicantiUpgrade?.[k];
                            for(let n=0;n<20 && u?.canBeBought===true;n++) call(u,'purchase');
                        }
                    }
                    if(Array.isArray(w.InfinityDimensions?.all)) {
                        for(const d of w.InfinityDimensions.all) if(!d.isUnlocked) call(d,'unlock');
                        call(w.InfinityDimensions,'buyMax');
                    }
                }
            }
            if(w.Player.canEternity===true) return;
            const R=w.PelleRifts;
            if(!Array.isArray(R?.all)) throw Error('Pelle rift API unavailable');
            // Keep IP for Break and the second strike; let vacuum grow from earned IP afterwards.
            fillRift(R.vacuum,p.break===true && S.powerGalaxies.hasStrike===true && cmp(w.Currency.infinityPoints.value,'gte','1e20'));
            fillRift(R.decay,S.powerGalaxies.hasStrike===true && w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1));
            glyphs();
            // Crunch only when worthwhile; avoid resetting repeatedly for negligible gains.
            if(w.Player.canCrunch===true && resetAllowed()) {
                const gain=call(w,'gainedInfinityPoints'),ip=w.Currency.infinityPoints.value;
                const worthwhile=cmp(gain,'gte',dec(ip).times(2)) || (Date.now()-lastReset>=8000 && cmp(gain,'gte',1));
                if(!p.break || worthwhile) { crunch(); return; }
            }
            dimensions();
        } catch(e) {
            fault=true;
            const label=faultText(e);
            console.error('[AD Step 2 v1.1] Safety stop:',faultStage,e);
            try { clearOwnedEC(); } catch(cleanupError) { console.warn('[AD Step 2] EC cleanup',cleanupError); }
            try { const protect=w.Pelle?.isDoomed===true&&w.isEndgameAvailable?.()===true;release(protect);if(protect){const A=w.Autobuyer;for(const b of [A?.bigCrunch,A?.eternity,A?.dimboost,A?.dimBoost,A?.galaxy])holdOff(b);}else releaseModeSettings(); } catch(cleanupError) { console.warn('[AD Step 2] cleanup',cleanupError); }
            panel(label);
        }
    }
    w[KEY]=true;
    function measuredStep2Tick(){
        tick();
        try{const p=w.player;if(!p)return;
            const label=perf2Label||'상태 확인';
            const waiting=!w.Pelle?.isDoomed||label.includes('기존 오토메이터 종료 대기')||label.includes('도전 종료 대기')||label.includes('—%')||label.includes('글리프 빈 공간 확보 필요');
            const mode=fault?'fault':label.includes('엔드게임 가능')?'complete':waiting?'waiting':'active';
            perf2.observe(p,mode,label);panel(label);
            if(mode==='fault'&&perf2LastFault!==label){perf2LastFault=label;perf2.note('fault',{stage:faultStage,message:label});}else if(mode!=='fault')perf2LastFault='';
        }catch(e){console.warn('[AD performance 2]',e);}
    }
    perf2.install();renderChoice();
    integrated.step2={tick:measuredStep2Tick,log:perf2, fault:()=>fault?perf2Label:null, autoEntry:()=>enabled, pause(){if(ownedEC)pausedEC={id:ownedEC.id,before:ownedEC.before};clearOwnedEC();const protect=w.Pelle?.isDoomed===true&&w.isEndgameAvailable?.()===true;release(protect);if(protect){const A=w.Autobuyer;for(const b of [A?.bigCrunch,A?.eternity,A?.dimboost,A?.dimBoost,A?.galaxy])holdOff(b);}else releaseModeSettings();}, retry(){fault=false;doomAttempted=false;helperUnavailable=false;lastReset=lastBuy=-Infinity;retryEC.clear();}, detail:()=>perf2Label};
})();

// Independent recovery health signal. This reports runtime readiness, not game-strategy correctness.
const AD_RECOVERY_HEALTH_KEY='__AD_RECOVERY_HEALTH_V1__';
const AD_RECOVERY_SCRIPT_VERSION='4.3.34';
const AD_RECOVERY_TRIAL_HOLD=(()=>{try{return sessionStorage.getItem('AD_RECOVERY_TRIAL_HOLD')==='1';}catch(e){return false;}})();
const adRecoveryStartedAt=Date.now();
let adRecoveryReadySamples=0;
function publishRecoveryHealth(){
 try{
  const p=game.player;
  const ready=!!(p&&integrated.step1&&integrated.step2);
  adRecoveryReadySamples=ready?Math.min(60,adRecoveryReadySamples+1):0;
  const noChallenges=!!p&&!p.challenge?.normal?.current&&!p.challenge?.infinity?.current&&!p.challenge?.eternity?.current;
  const noCelestialRuns=['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>game[k]?.isRunning===false);
  let durableResetStatus=resetJournal?.status??null;
  try{const raw=localStorage.getItem(RESET_JOURNAL);if(raw){const saved=JSON.parse(raw);durableResetStatus=saved&&['pending','confirmed'].includes(saved.status)?saved.status:'unknown';}}catch(e){durableResetStatus='unknown';}
  let nativeSaveAllowed=false;try{nativeSaveAllowed=game.GameStorage?.canSave?.()===true;}catch(e){}
  let ee35CheckpointSafe=false;
  try {
    const activeFault=JSON.parse(localStorage.getItem('AD-Integrated-v4-fault')||'null');
    const slot=game.GameStorage?.currentSlot;
    const raw=localStorage.getItem(growthKey(p,slot));
    const phase=raw===null?null:JSON.parse(raw);
    const legacy=JSON.parse(localStorage.getItem('AD-DEV-ee35-v1')||'null');
    const hold=activeFault?.cycle===key(p);
    const expectedHold=hold&&ee35UpdateHoldHealthy(game,p,activeFault);
    const protectedPurchasePending=ee35FenceState&&
      (ee35FenceState.phase==='writing'||ee35FenceState.phase==='armed');
    ee35CheckpointSafe=(!hold||expectedHold)&&!protectedPurchasePending&&
      !(legacy?.cycle===key(p)&&['setup','buy'].includes(legacy.phase))&&
      (!integrated.error||(expectedHold&&integrated.error===EE35_LOW_REWARD))&&
      (raw===null||(phase?.cycle===key(p)&&phase.slot===slot&&phase.v===2&&phase.phase==='run'));
  }catch(e){ /* Unreadable markers are never safe to reload. */ }
  const safeToReload=window.__AD_EE35_TAB_GATE__==='owner'&&ready&&nativeSaveAllowed&&!busy&&!integrated.paused&&ee35CheckpointSafe&&armReloadSafe(p)&&durableResetStatus!=='pending'&&durableResetStatus!=='unknown'&&noChallenges&&noCelestialRuns&&game.AutomatorBackend?.isOn!==true&&game.Alpha?.isRunning!==true&&game.LHC?.voidRunning!==true&&game.LHC?.nullifiedVoidRunning!==true;
  const health={schema:1,scriptVersion:AD_RECOVERY_SCRIPT_VERSION,ready,bootReady:adRecoveryReadySamples>=30,readySamples:adRecoveryReadySamples,trialHold:AD_RECOVERY_TRIAL_HOLD,at:Date.now(),uptimeMs:Date.now()-adRecoveryStartedAt,endgames:p?String(p.endgames):null,cycle:p?key(p):null,doomed:game.Pelle?.isDoomed===true,busy,paused:integrated.paused===true,automationError:integrated.error?String(integrated.error).slice(0,180):null,resetStatus:durableResetStatus,nativeSaveAllowed,safeToReload};
  game[AD_RECOVERY_HEALTH_KEY]=health;
  window.postMessage({source:'AD_ENDGAME_V43',type:'HEALTH',health},location.origin);
 }catch(e){/* watchdog treats a missing health signal as unverified, never as safe */}
}
setInterval(publishRecoveryHealth,2000);


/* Automatic Armageddon; proof generated only in a confined sandbox. */
/* Development: bounds derived from actual native cloned trajectories, not fixed
 * AM thresholds. Exact categorical state and conservative numerical range.
 * Grid evidence is empirical, not a mathematical proof for unsampled states.
 * Do not enable production solely from this module. */
const ARM_ECON_NUM=['am','shards','after','gain','generated','ip','ep','dt'];
const ARM_ECON_FIXED=['remnants','stay','spent','levels','rebuy','rsm','phase','dilation','count','cp','dp','quote','stayQuote','tp','pUp','beu','challenges','rifts','strikes'];
function canonical(x){
 if(Array.isArray(x))return '['+x.map(canonical).join(',')+']';
 if(x!==null&&typeof x==='object')return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}';
 return JSON.stringify(x);
}
function validateEconomy(e,D){
 if(!e||Object.keys(e).length!==ARM_ECON_NUM.length+ARM_ECON_FIXED.length)return false;
 return ARM_ECON_FIXED.every(k=>Object.hasOwn(e,k))&&ARM_ECON_NUM.every(k=>typeof e[k]==='string'&&e[k].length<=80&&D(e[k]).isFinite()&&D(e[k]).gte(0));
}
function makeDriftEnvelope({anchors,trace},D){
 if(!Array.isArray(anchors)||anchors.length<3||!Array.isArray(trace)||trace.length<3)return null;
 if(!anchors.every((a,i)=>Number.isSafeInteger(a.t)&&a.t>=0&&(i===0?a.t===0:a.t>anchors[i-1].t)&&Array.isArray(a.rows)&&a.rows.length===3&&
   a.rows.every((row,j)=>Array.isArray(row)&&row.length===7&&row[0]===[5,30,60][j]&&row.slice(1).every(n=>Number.isSafeInteger(n)&&n>0&&n<=481)&&row[1]<481&&Math.min(...row.slice(2))-row[1]>=5)))return null;
 return makeDriftRegions(anchors,trace,D);
}
function makeDriftRegions(anchors,trace,D){
 if(!Array.isArray(anchors)||anchors.length<3||!anchors.every((a,i)=>Number.isSafeInteger(a.t)&&a.t>=0&&(i===0?a.t===0:a.t>anchors[i-1].t))||!Array.isArray(trace)||trace.length<3)return null;
 const end=anchors.at(-1).t;
 if(trace[0]?.t!==0||trace.at(-1)?.t!==end||!trace.every(({t,e},i)=>Number.isSafeInteger(t)&&t>=0&&(i===0||t>trace[i-1].t)&&validateEconomy(e,D)))return null;
 if(!anchors.every(a=>trace.some(x=>x.t===a.t)))return null;
 const signature=e=>canonical(Object.fromEntries(ARM_ECON_FIXED.map(k=>[k,e[k]])));
 const groups=[];for(const sample of trace){
  const sig=signature(sample.e),last=groups.at(-1);
  if(!last||last.sig!==sig)groups.push({sig,samples:[sample]});else last.samples.push(sample);
 }
 const region=samples=>{
  const fixed=Object.fromEntries(ARM_ECON_FIXED.map(k=>[k,samples[0].e[k]])),range={};
  for(const k of ARM_ECON_NUM){let lo=samples[0].e[k],hi=lo;for(const {e} of samples){if(D(e[k]).lt(lo))lo=e[k];if(D(e[k]).gt(hi))hi=e[k];}range[k]=[lo,hi];}
  return {fixed,range,from:samples[0].t,to:samples.at(-1).t};
 };
 const initial=region(groups[0].samples),regions=[];
 for(const group of groups){
  // A changed upgrade state is not accepted by interpolation alone: require
  // two actual profitable native anchor runs with exactly that state.
  const aa=anchors.filter(a=>group.samples.some(s=>s.t===a.t));
  if(aa.length<2)continue;
  const within=group.samples.filter(s=>s.t>=aa[0].t&&s.t<=aa.at(-1).t);
  regions.push(region(within));
 }
 return regions.length?{end,initial,regions,anchors}:null;
}
function inRegion(region,e,D){
 return region&&validateEconomy(e,D)&&ARM_ECON_FIXED.every(k=>canonical(e[k])===canonical(region.fixed[k]))&&
 ARM_ECON_NUM.every(k=>{const r=region.range[k];return Array.isArray(r)&&r.length===2&&D(e[k]).gte(r[0])&&D(e[k]).lte(r[1]);});
}
function economyInside(envelope,e,D){
 try{return !!envelope&&envelope.regions.some(r=>inRegion(r,e,D));}catch(_){return false;}
}

function createDriftPermit({D,clock=Date.now,mono=()=>performance.now(),verify,schema=3,envelopeBuilder=makeDriftEnvelope}){
 let token=null;
 function start(request,initial){
  if(token||!request||!/^[a-f0-9]{64}$/.test(request.journalHash??'')||!validateEconomy(initial,D))return false;
  token={request,initial:JSON.parse(JSON.stringify(initial)),wall:clock(),mono:mono(),used:false,proof:null};return true;
 }
 function scope(t,observation){
  const p=observation?.plan,r=t.request;
  return p?.allowed===true&&p.cycle===r.cycle&&p.slot===r.slot&&p.seq===r.seq&&p.target===r.target&&p.targetKey===r.targetKey&&p.targetId===r.targetId&&p.targetLevel===r.targetLevel&&observation.version===r.version;
 }
 async function accept(receipt,observe){
  const t=token;if(!t||t.used)return null;
  t.used=true;
  try{
   const p=receipt?.payload,r=t.request;
   if(!p||p.schema!==schema||!['nonce','cycle','slot','seq','target','targetKey','targetId','targetLevel','version','snapshotHash','journalHash'].every(k=>p[k]===r[k])||!scope(t,observe())||!await verify(receipt))throw Error('wrong proof');
   if(token!==t)throw Error('stale proof');
   const e=envelopeBuilder(p,D);
   if(!e||!inRegion(e.initial,t.initial,D))throw Error('insufficient native grid');
   t.proof=e;
   const valid=()=>{const x=observe();return token===t&&scope(t,x)&&clock()>=t.wall&&clock()-t.wall<=e.end*1000&&mono()>=t.mono&&mono()-t.mono<=e.end*1000&&economyInside(e,x.economy,D);};
   if(!valid())throw Error('state outside native envelope');
   let claimed=false;
   return {claim:()=>{if(claimed||!valid())return false;claimed=true;return true;},stillValid:valid,finish:()=>{if(token===t)token=null;}};
  }catch(_){if(token===t)token=null;return null;}
 }
 return {start,accept,cancel:()=>{token=null;}};
}
// Returns the first step where an uninterrupted eligible wait has matured.
function firstWaitCommit(signals,needed,lag,horizon){
 if(!Array.isArray(signals)||signals.some(x=>!Number.isFinite(x))||!Number.isSafeInteger(needed)||needed<1||!Number.isSafeInteger(lag)||lag<0||!Number.isSafeInteger(horizon)||horizon<0)throw Error('invalid wait evidence');
 let due=null;
 for(let k=1;k<=Math.min(horizon,signals.length);k++){
  if(signals[k-1]>=needed){if(due===null)due=k+lag;if(k>=due)return k;}
  else due=null;
 }return null;
}
// Local lab only. All simulation branches use opaque, network-restricted frames.
async function localBoundaryGrowthGrid(req,{lab,bootstrap,D,anchors=[0,60,120],concurrency=3,deadline=115000,makeEnvelope,signal,useLagPrefix=false,horizon=90,onWarm=()=>{}}){
 const root='https://gyeol0710.github.io/antimatter-dimensions-endgame-korean/';
 const start=performance.now(),target={id:req.targetId,key:req.targetKey,before:req.targetLevel-1,level:req.targetLevel,cost:req.target};
 const lags=[0,4,8],scenarios=['now','grow','wait1','wait2','wait1-r2','wait2-r2'];
 const cases=anchors.flatMap(w=>lags.map(lag=>({w,lag})));
 const captureTimes=useLagPrefix?[...new Set([...anchors,...cases.map(c=>c.w+c.lag)])].sort((a,b)=>a-b):anchors;
 const frames=new Set(); const progress=[];
 const escapeJSON=v=>JSON.stringify(v).replaceAll('<','\\u003c');
 let anchorInputs=null;
 const branch=async(c,scenario,cap)=>{
  if(signal?.aborted||performance.now()-start>=deadline)throw Error('deadline or cancelled');
  const nonce=crypto.randomUUID(),frame=document.createElement('iframe');
  frame.setAttribute('sandbox','allow-scripts');frame.style.display='none';
  const anchor=anchorInputs?.find(x=>x.t===c.w);
  const vars={__nonce:nonce,__input:anchor?.snapshot??req.snapshot,__script:lab,__target:target,__case:scenario,__seed:anchor?.seed??req.seed,__warm:anchor?0:c.w,__lag:c.lag,__cap:cap,__anchors:captureTimes,__growthHorizon:true,__boundaryPause:true};
  const header=Object.entries(vars).map(([k,v])=>'window.'+k+'='+escapeJSON(v)+';').join('');
  frame.srcdoc='<html><head><base href="'+root+'"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' \'unsafe-eval\' https://gyeol0710.github.io; style-src \'unsafe-inline\' https://gyeol0710.github.io; img-src data:; connect-src \'none\'"><script>'+header+bootstrap+'</script><script defer crossorigin="anonymous" integrity="sha256-rz6luZKk3ZQcANbI9Zcz7sZ4KSLhPteV2bkQOFV0oO0=" src="js/chunk-vendors.74999e84.js"></script><script defer crossorigin="anonymous" integrity="sha256-5xdAtk9s9RahKM+8dPkVKQ2uYUl3OH1l7vvEPW6OFfE=" src="js/app.3b58af9f.js"></script></head><body><div id="browser-warning"></div><div id="loading"></div><div id="ui"></div><div id="background-animations"></div><div id="snow"></div><div id="performance-stats"></div></body></html>';
  frames.add(frame);
  try{
   const row=await new Promise((resolve,reject)=>{
    const done=()=>{clearTimeout(timer);window.removeEventListener('message',recv);signal?.removeEventListener('abort',cancel);};
    const cancel=()=>{done();reject(Error('cancelled because game state changed'));};
    const recv=e=>{if(e.source!==frame.contentWindow||e.origin!=='null'||e.data?.nonce!==nonce||e.data?.source!=='FRAME_LAB')return;
     if(e.data.log){progress.push({w:c.w,lag:c.lag,scenario,log:e.data.log});if(progress.length>60)progress.shift();}
     if(e.data.ok||e.data.error){done();e.data.ok?resolve(e.data):reject(Error(e.data.error));}};
    const timer=setTimeout(()=>{done();reject(Error('frame deadline '+JSON.stringify({w:c.w,lag:c.lag,scenario,progress:progress.slice(-12)})));},Math.max(1,deadline-(performance.now()-start)));
    window.addEventListener('message',recv);signal?.addEventListener('abort',cancel,{once:true});if(signal?.aborted)cancel();else document.body.append(frame);
   });
   if(!row.seedVerified||!row.denied||!row.first.held||!row.last.held||row.entry!==0||row.first.count!==row.last.count||row.first.cp!==row.last.cp||row.first.dp!==row.last.dp||
      row.first.levels.some((v,i)=>row.last.levels[i]<v)||row.first.level!==target.before||row.first.cycle!==req.cycle||row.first.slot!==req.slot||
      row.elapsed!==cap||row.scenario!==scenario||row.lag!==c.lag)throw Error('invalid frame branch');
   progress.push({w:c.w,lag:c.lag,scenario,done:true,ms:Math.round(performance.now()-start)});return row;
  }finally{frame.remove();frames.delete(frame);}
 };
 async function pool(jobs,fn){let next=0;const out=[];let error;await Promise.all(Array.from({length:concurrency},async()=>{while(!error){const i=next++;if(i>=jobs.length)return;try{out[i]=await fn(jobs[i],i);}catch(e){error=e;}}}));if(error)throw error;return out;}


 try{
  const shared=await branch({w:anchors.at(-1),lag:0},'warmtrace',0);
  if(!Array.isArray(shared.anchorSnapshots)||shared.anchorSnapshots.length!==anchors.length||shared.anchorSnapshots.some((x,i)=>x.t!==anchors[i]||JSON.stringify(x.e)!==JSON.stringify(shared.trace.find(z=>z.t===x.t)?.e)))throw Error('warm trace invalid');
  anchorInputs=shared.anchorSnapshots;onWarm(anchorInputs);
  const jobs=anchors.flatMap(w=>[{c:{w,lag:0},s:'grow'},...lags.map(lag=>({c:{w,lag},s:'now'}))]);
  const data=await pool(jobs,j=>branch(j.c,j.s,horizon));
  const waits=[],elided=[];
  for(let i=0;i<anchors.length;i++){
    const g=data[i*4],w=anchors[i];
    if(!Array.isArray(g.waitSignals)||g.waitSignals.length!==horizon)throw Error('incomplete wait trace');
    for(let j=0;j<lags.length;j++){
      const lag=lags[j],r=data[i*4+1+j];
      if(JSON.stringify(r.first)!==JSON.stringify(g.first)||JSON.stringify(r.decisionState)!==JSON.stringify(g.decisionState)||JSON.stringify(r.decisionState)!==JSON.stringify(anchorInputs[i].e))throw Error('anchor state differs');
      for(const s of scenarios.slice(2)){
        // During the actual save/backup boundary the native loop is paused,
        // so once eligible, the wait route can commit after the lag.
        const min=s.startsWith('wait1')?1:2;
        const possible=g.waitSignals.slice(0,Math.max(0,horizon-lag)).some(x=>x>=min);
        if(possible)waits.push({c:{w,lag},s});else elided.push({w,lag,s});
      }
    }
  }
  const others=await pool(waits,j=>branch(j.c,j.s,horizon));
  const rows=[...data.map((r,i)=>({...r,w:jobs[i].c.w})),...others.map((r,i)=>({...r,w:waits[i].c.w}))];
  return {horizon,anchors,trace:shared.trace,elided,rows:rows.map(r=>({w:r.w,scenario:r.scenario,lag:r.lag,arms:r.arms,reached:r.reached,first:r.first,last:r.last,initial:r.decisionState,lastE:r.lastE,growthTrace:r.growthTrace}))};
 }finally{for(const frame of frames)frame.remove();}
}
// Isolated diagnostic: compare simultaneous native outcomes, not target-arrival forecasts.
// A rejected comparison is not permission to reset. Never use a single sample.
function growthDominance(a,b,D) {
 const cmp=(key)=>D(a[key]).gte(b[key]);
 const fields=['am','remnants','stay','shards','generated','ip','ep','dt','tp'];
 const equal=['count','cp','dp','phase','dilation','strikes','pUp','beu','challenges','rifts'];
 try{
  if(!a||!b||!fields.every(k=>typeof a[k]==='string'&&typeof b[k]==='string'&&D(a[k]).isFinite()&&D(b[k]).isFinite()&&D(a[k]).gte(0)&&D(b[k]).gte(0))||
     !equal.every(k=>JSON.stringify(a[k])===JSON.stringify(b[k]))||
     !Array.isArray(a.levels)||!Array.isArray(b.levels)||a.levels.length!==10||b.levels.length!==10||
     !a.levels.every((v,i)=>Number.isSafeInteger(v)&&Number.isSafeInteger(b.levels[i])&&v>=b.levels[i])||
     !a.rebuy||!b.rebuy||Object.keys(a.rebuy).length!==Object.keys(b.rebuy).length||
     !Object.entries(b.rebuy).every(([k,v])=>Number.isSafeInteger(v)&&Number.isSafeInteger(a.rebuy[k])&&a.rebuy[k]>=v)||
     !Number.isSafeInteger(a.rsm)||!Number.isSafeInteger(b.rsm)||a.rsm<b.rsm||
     typeof a.spent!=='string'||typeof b.spent!=='string'||!D(a.spent).isFinite()||!D(b.spent).isFinite())return {ok:false,reason:'invalid or permanent progression differs'};
  const lower=fields.filter(k=>!cmp(k));
  if(D(a.generated).minus(a.spent).lt(D(b.generated).minus(b.spent)))lower.push('net-generated');
  return {ok:!lower.length&&D(a.am).gt(b.am)&&a.rsm>b.rsm&&D(a.stay).gt(b.stay),lower};
 }catch(e){return {ok:false,reason:String(e)}}
}
function compareGrowthGrid(grid,D,{lags=[0,4,8],anchors=grid.anchors??[0]}={}){
 if(!Number.isSafeInteger(grid.horizon)||grid.horizon<20||!Array.isArray(grid.rows)||!Array.isArray(grid.elided))return {ok:false,reason:'incomplete matrix'};
 const alternatives=['wait1','wait2','wait1-r2','wait2-r2'],results=[];
 for(const w of anchors){
  const rs=grid.rows.filter(r=>r.w===w),g=rs.find(r=>r.scenario==='grow');
  if(rs.filter(r=>r.scenario==='grow').length!==1||new Set(rs.map(r=>r.scenario+':'+r.lag)).size!==rs.length||rs.some(r=>!r.first?.held||!r.last?.held||r.first.cp!==r.last.cp||r.first.dp!==r.last.dp||r.first.count!==r.last.count||!Array.isArray(r.growthTrace)||r.growthTrace.length!==grid.horizon/10||!r.growthTrace.every((x,i)=>x.t===(i+1)*10)||JSON.stringify(r.lastE)!==JSON.stringify(r.growthTrace.at(-1)?.e)))return {ok:false,reason:'invalid native growth record'};
  if(!g||g.arms!==0)return {ok:false,reason:'grow route absent'};
  for(const lag of lags){
   const now=rs.find(r=>r.scenario==='now'&&r.lag===lag);
   if(!now||now.arms!==1||JSON.stringify(now.initial)!==JSON.stringify(g.initial)||JSON.stringify(now.first)!==JSON.stringify(g.first))return {ok:false,reason:'now route not comparable'};
   const branches=[g];
   for(const s of alternatives){
    const a=rs.find(r=>r.scenario===s&&r.lag===lag);
    if(a){if(JSON.stringify(a.initial)!==JSON.stringify(g.initial)||JSON.stringify(a.first)!==JSON.stringify(g.first))return {ok:false,reason:'wait state differs'};branches.push(a);}
    else if(!grid.elided.some(x=>x.w===w&&x.lag===lag&&x.s===s))return {ok:false,reason:'wait route missing'};
   }
   // Both final and immediately preceding observations must dominate every route.
   const times=[grid.horizon-10,grid.horizon];
   const samples=times.map(t=>({t,results:branches.map(r=>{const a=now.growthTrace.find(x=>x.t===t)?.e,b=r.growthTrace.find(x=>x.t===t)?.e;return {route:r.scenario,...growthDominance(a,b,D)};})}));
   results.push({w,lag,ok:samples.every(x=>x.results.every(y=>y.ok)),samples,am:now.lastE.am,growAM:g.lastE.am,rsm:now.lastE.rsm,growRSM:g.lastE.rsm});
  }
 }
 return {ok:results.length===anchors.length*lags.length&&results.every(x=>x.ok),results};
}
// Decisive economics evidence still needs a fresh native region and exact
// one-use receipt. This is not interchangeable with a milestone-time proof.
function makeGrowthDriftEnvelope(p,D,regionBuilder=makeDriftRegions){
 if(p?.schema!==4||!Array.isArray(p.anchors)||p.anchors.length!==3||
    !p.anchors.every((t,i)=>Number.isSafeInteger(t)&&(i===0?t===0:t>p.anchors[i-1]))||
    !Array.isArray(p.trace)||!Array.isArray(p.rows)||!Array.isArray(p.elided))return null;
 const verified=compareGrowthGrid(p,D,{anchors:p.anchors,lags:[0,4,8]});
 if(!verified.ok)return null;
 // Require the common anchor state to be exactly the native trace at that anchor.
 for(const w of p.anchors){
  const state=p.trace.find(x=>x.t===w)?.e;
  if(!state||!p.rows.filter(r=>r.w===w).every(r=>JSON.stringify(r.initial)===JSON.stringify(state)))return null;
 }
 return regionBuilder(p.anchors.map(t=>({t})),p.trace,D);
}
/* Local development scheduler. A forecast never owns the growth loop.
 * The only entry into the native executor is a fresh, one-use proven receipt. */
function createAutoArmController({observe,capture,forecast,makeGate,execute,clock=()=>performance.now(),note=()=>{},fingerprint=()=>null,diagnostic=()=>{}}){
 let running=null,nextAt=0,disposed=false,lastCheck=-Infinity;
 const scope=p=>p?.allowed===true?[p.cycle,p.slot,p.seq,p.target,p.targetKey,p.targetId,p.targetLevel].join('|'):null;
 function log(s,d){try{diagnostic(s,d);}catch(_){}}
 function status(s){try{note(s);}catch(_){}}
 async function attempt(job){
  let gate,permit;
  try{
   const first=observe();if(scope(first.plan)!==job.scope)return;
   // Capture is synchronous; later digest/provider waits cannot silently replace it.
   log("capture",{scope:job.scope});const input=capture(first);
   const req=await input.request;
   if(disposed||job.abort.signal.aborted||running!==job||scope(observe().plan)!==job.scope)return;
   gate=makeGate(input);if(!gate.start(req,first.economy))return;
   const allowPredicted=signatures=>{if(running===job&&!job.abort.signal.aborted&&Array.isArray(signatures)&&signatures.every(x=>typeof x==='string'))job.predicted=new Set(signatures);};
   const proof=await forecast(req,input,job.abort.signal,allowPredicted);log("forecast",{proof:!!proof,aborted:job.abort.signal.aborted});
   if(disposed||job.abort.signal.aborted||running!==job||scope(observe().plan)!==job.scope||!proof){status('예측 불충분 · 성장 계속');return;}
   permit=await gate.accept(proof,observe);
   if(disposed||job.abort.signal.aborted||running!==job||!permit?.claim()){status('예측 상태 변경 · 성장 계속');return;}
   // Execution receives the same stillValid callback; its exact backup boundary
   // can abort independently if validation or an ordinary purchase changes state.
   job.committing=true;await execute(observe().plan,permit.stillValid);
   log('executor_return',{scope:job.scope});
  }catch(e){log('exception',String(e?.message??e).slice(0,500));status('자동 아마겟돈 검증 보류 · 성장 계속');}
  finally{permit?.finish();gate?.cancel();if(running===job){running=null;nextAt=clock()+(job.abort.signal.aborted?1000:30000);}}
 }
 function tick(){
  if(disposed)return;
  if(running){if(running.committing||clock()-lastCheck<1000)return;lastCheck=clock();
   try{const current=observe();if(scope(current.plan)!==running.scope||(fingerprint(current)!==running.fingerprint&&!running.predicted?.has(fingerprint(current)))){log("abort",{scope:scope(current.plan)!==running.scope,changed:Object.keys(current.economy??{}).filter(k=>JSON.stringify(current.economy[k])!==JSON.stringify(running.economy?.[k]))});running.abort.abort();}}catch(_){running.abort.abort();}
   return;
  }
  if(clock()<nextAt)return;
  let state;try{state=observe();}catch(_){return;}
  const current=scope(state.plan);if(!current)return;
  const job={scope:current,fingerprint:fingerprint(state),economy:state.economy,abort:new AbortController()};running=job;void attempt(job);
 }
 function dispose(){disposed=true;running?.abort.abort();running=null;}
 return {tick,dispose,active:()=>running!==null};
}
  const quote=rate=>{const budget=Currency.realityShards.value.plus(new Decimal(rate).times(30)).times(.01);let cost=GalaxyGeneratorUpgrades.RSMult.cost,spent=new Decimal(0),steps=0;while(steps<40&&spent.plus(cost).lte(budget)){spent=spent.plus(cost);cost=cost.times(1e10);steps++;}return GalaxyGeneratorUpgrades.RSMult.boughtAmount+steps;};
  function autoArmEconomy(){
 const dec=x=>String(x);
 const p=player,pe=p.celestials.pelle;
 return {
  am:dec(Currency.antimatter.value),remnants:dec(Currency.remnants.value),
  shards:dec(Currency.realityShards.value),stay:dec(Pelle.realityShardGainPerSecond),
  after:dec(Pelle.nextRealityShardGain),gain:dec(Pelle.remnantsGain),
  generated:dec(pe.galaxyGenerator.generatedGalaxies),spent:dec(pe.galaxyGenerator.spentGalaxies),
  levels:Array.from(p.breakEternityRebuyables),rebuy:{...pe.rebuyables},rsm:GalaxyGeneratorUpgrades.RSMult.boughtAmount,
  phase:pe.galaxyGenerator.phase,dilation:p.dilation.active,
  count:String(p.endgames),cp:dec(Currency.celestialPoints.value),dp:dec(Currency.doomedParticles.value),
  quote:quote(Pelle.nextRealityShardGain),stayQuote:quote(Pelle.realityShardGainPerSecond),
  ip:dec(Currency.infinityPoints.value),ep:dec(Currency.eternityPoints.value),
  dt:dec(Currency.dilatedTime.value),tp:dec(Currency.tachyonParticles.value),
  pUp:Array.from(pe.upgrades),beu:Array.from(p.breakEternityUpgrades),challenges:{...p.eternityChalls},
  rifts:Object.fromEntries(Object.entries(pe.rifts).map(([k,v])=>[k,{fill:dec(v.fill),reducedTo:v.reducedTo,active:v.active}])),
  strikes:pe.progressBits
 };
}

function armImpossibleGeneratorBudget(w,D,horizon){
 try{
  const p=w.player,u=w.GalaxyGeneratorUpgrades?.RSMult,rs=w.Currency?.realityShards;
  if(!p||w.Pelle?.isDoomed!==true||p.celestials?.pelle?.galaxyGenerator?.phase!==5||
     p.celestials?.pelle?.divinities!==0||w.DivinityMilestone?.divineDimensions?.isReached!==false||
     !u||u.currency!==rs||u.isAvailableForPurchase===false||u.isCapped===true||
     !Number.isSafeInteger(horizon)||horizon<1)return null;
  const balance=D(rs.value),rate=D(w.Pelle.nextRealityShardGain),cost=D(u.cost);
  if(![balance,rate,cost].every(x=>x.isFinite()&&x.gte(0))||!cost.gt(0))return null;
  // Native grid requires RSM growth for the immediate, zero-lag anchor.
  // One Armageddon fixes remnants until the locked divine milestone, and
  // the pinned game only adds shards at the resulting per-second rate.
  // Even twice the raw upper bound must be insufficient; no spend-limit
  // policy or successful proof is changed, and borderline cases simulate.
  const upper=balance.plus(rate.times(horizon));
  if(!upper.isFinite()||!cost.gt(upper.times(2)))return null;
  return {horizon,balance:String(balance),rate:String(rate),upper:String(upper),cost:String(cost),rsm:u.boughtAmount};
 }catch(_){return null;}
}

const autoArmController=(()=>{
const sandboxLab="(() => {\n  'use strict';\n  if (window===top || window.origin!=='null' || '__AD_EE35_TAB_GATE__' in window) return;\n  let tabState = 'checking';\n  Object.defineProperty(window, '__AD_EE35_TAB_GATE__', {get: () => tabState});\n  let locks;\n  try { locks = navigator.locks; } catch (_) { tabState = 'unsupported'; return; }\n  if (typeof locks?.request !== 'function') { tabState = 'unsupported'; return; }\n  try {\n    void locks.request('ad-kr-ee35-exclusive-v1', {ifAvailable: true, mode: 'exclusive'}, async lock => {\n      if (!lock) { tabState = 'blocked'; return; }\n      tabState = 'owner';\n      window.addEventListener('storage', event => {\n        const nativeKey=window.GameStorage?.localStorageKey;\n        if(tabState==='owner'&&event.storageArea===window.localStorage&&\n           (event.key===null||(typeof nativeKey==='string'&&event.key===nativeKey)))tabState='conflict';\n      });\n      try {\n        /* AD Recovery Manager managed build. Source: AD_Endgame_Integrated_v4.3.txt. Do not edit generated file. */\n(function(){\n'use strict';\nconst game=window;\nif(window===top||window.origin!=='null')return;\nconst KEY='__AD_ENDGAME_INTEGRATED_V43__';\nif(game[KEY])return;\nif(game.__AD_ENDGAME_INTEGRATED_V40__||game.__AD_ENDGAME_INTEGRATED_V41__||game.__AD_ENDGAME_INTEGRATED_V42__){console.error('[AD v4.3] v4.0~v4.2 \ube44\ud65c\uc131\ud654 \ud6c4 \uc0c8\ub85c\uace0\uce68');return;}\nif(Object.keys(game).some(k=>/^__AD_ENDGAME_STEP[12]_V/.test(k)&&game[k]===true)){console.error('[AD v4.3] \uae30\uc874 \uc2a4\ud06c\ub9bd\ud2b8 \ube44\ud65c\uc131\ud654 \ud6c4 \uc0c8\ub85c\uace0\uce68');return;}\ngame[KEY]=true;\nconst integrated={step1:null,step2:null,preReady:false,resetReady:false,paused:false,error:null};\n\nconst BEU_KEYS=['antimatterDimensionPow','infinityDimensionPow','timeDimensionPow','replicantiIntervalPow','tachyonParticlePow','galaxyScaleDelay','infinityPowerConversion','epMultiplierDelay','replicantiGalaxyPower','dilatedTimeMultiplier','doubleIPUncap','tgThresholdUncap','tesseractMultiplier','glyphSacrificeUncap'];\nconst PACK_KEYS=['teresaPack','effarigPack','enslavedPack','vPack','raPack','laitelaPack','pellePack'];\nconst CFG=Object.freeze({probeMs:30000,recheckMs:15000,postProbeMs:15000,maxPreMs:300000,maxPostMs:300000,firstMilestone:50,checkMs:1000});\nlet ref=null,cycle=null,pre=null,post=null,lastTick=0, busy=false, diagnostic=[], lastGrowth='', owned=[];\nconst SOURCE_VERSION='Korean Endgame master; source checked 2026-12-13';\nlet lastResearch=0,researchError=null,research={schema:1,cycles:[],aggregate:{},purchases:[],faults:[],storageError:null};\ntry{const old=JSON.parse(localStorage.getItem('AD-Integrated-v41-research')||'null');if(old?.schema===1&&Array.isArray(old.cycles)&&old.aggregate&&Array.isArray(old.purchases)&&Array.isArray(old.faults))research=old;}catch(e){researchError=String(e?.message||e);}\nfunction record(type,detail={}){const row={at:new Date().toISOString(),cycle,type,...detail};diagnostic.push(row);if(diagnostic.length>300)diagnostic.shift();const log=game.Pelle?.isDoomed?integrated.step2?.log:integrated.step1?.log;log?.note(type,detail);try{localStorage.setItem('AD-Integrated-v4-diagnostics',JSON.stringify(diagnostic));}catch(e){console.warn('[AD v4] diagnostic storage',e);}}\ntry{const old=JSON.parse(localStorage.getItem('AD-Integrated-v4-diagnostics')||'[]');if(Array.isArray(old))diagnostic=old.slice(-300);}catch(e){}\nfunction loadGrowth(phase){try{const x=JSON.parse(localStorage.getItem('AD-Integrated-v4-growth-'+phase)||'null');return x?.cycle===cycle&&Number.isFinite(x.at)?x:null;}catch(e){return null;}}\nfunction saveGrowth(phase,x){try{localStorage.setItem('AD-Integrated-v4-growth-'+phase,JSON.stringify({cycle,at:x.at,done:x.done,reason:x.reason??null,...(phase==='post'?{beu16DecisionVersion:x.beu16DecisionVersion??null,...(x.beu16?{beu16:x.beu16}:{}),beuPowerDecisionVersion:x.beuPowerDecisionVersion??null,...(x.beuPower?{beuPower:x.beuPower}:{}),beuEPDecisionVersion:x.beuEPDecisionVersion??null,...(x.beuEP?{beuEP:x.beuEP}:{}),beuRGDecisionVersion:x.beuRGDecisionVersion??null,...(x.beuRG?{beuRG:x.beuRG}:{}),chainDecisionVersion:x.chainDecisionVersion??null,...(x.chain?{chain:x.chain}:{}),secondDecisionVersion:x.secondDecisionVersion??null,...(x.secondChain?{secondChain:x.secondChain}:{})}:{})}));return true;}catch(e){researchError='\ud30c\ubc0d \uc81c\ud55c \uc800\uc7a5 \uc2e4\ud328: '+String(e?.message||e);return false;}}\nfunction key(p){return [p.records?.gameCreatedTime,p.records?.fullGameCompletions,p.endgames].map(String).join(':');}\nfunction safeNormal(p){return !!p&&p.disablePostReality===false&&p.isGameEnd===false&&game.GameEnd?.creditsEverClosed!==true&&game.GameEnd?.removeAdditionalEnd!==true&&game.Alpha?.isRunning===false&&game.LHC?.voidRunning===false&&game.LHC?.nullifiedVoidRunning===false&&p.endgame?.overcharge?.isRunning===false;}\nfunction safePre(p){return safeNormal(p)&&game.Pelle?.isDoomed===false&&!p.challenge?.normal?.current&&!p.challenge?.infinity?.current&&!p.challenge?.eternity?.current&&['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>game[k]?.isRunning===false)&&game.AutomatorBackend?.isOn!==true;}\nfunction D(v){return new game.Decimal(v);}\nfunction am(){return D(game.Currency.antimatter.value);}\nfunction logAM(v){try{const d=D(v);if(!d.gt(10))return null;const a=D(d.log10());if(!a.gt(0))return null;const n=D(a.log10()).toNumber();return Number.isFinite(n)?n:null;}catch(e){return null;}}\nfunction state(u){return u.isRebuyable===true?Number(String(u.boughtAmount)):u.isBought;}\nfunction effectString(u){try{return u.effectValue==null?null:String(u.effectValue);}catch(e){return null;}}\nfunction purchase(u,kind,k){\n if(kind==='BEU'&&game.Pelle?.isDoomed!==false)throw Error('\ud30c\uba78 \uc0c1\ud0dc BEU \uad6c\ub9e4 \ucc28\ub2e8');\n if(u.canBeBought!==true||typeof u.purchase!=='function')return false;\n const before=state(u),old=String(am()),cost=String(u.cost),effectBefore=effectString(u),snapshotBefore=researchSnapshot(false);\n if(u.isRebuyable===true?!Number.isSafeInteger(before):before!==false)throw Error(kind+' '+k+' \uad6c\ub9e4 \uc804 \uc0c1\ud0dc \ud655\uc778 \uc2e4\ud328');\n const result=u.purchase(),after=state(u);\n if(result!==true||(u.isRebuyable===true?after!==before+1:after!==true))throw Error(kind+' '+k+' \uad6c\ub9e4 \ud655\uc778 \uc2e4\ud328 (\uc911\ubcf5 \uc7ac\uc2dc\ub3c4 \uae08\uc9c0)');\n const row={kind,id:k,before,after,cost,effectBefore,effectAfter:effectString(u),AMbefore:old,AMafter:String(am()),snapshotBefore,snapshotAfter:researchSnapshot(false),verified:'purchase_state_confirmed_not_causal'};\n bounded(research.purchases,{cycle,at:new Date().toISOString(),...row},120);const {snapshotBefore:unused1,snapshotAfter:unused2,...summary}=row;record('purchase_confirmed',summary);saveResearch(true);\n if(kind==='pack'&&game.Pelle?.isDoomed===true&&!am().gte(game.DC?.E9E15??'1e9000000000000000'))throw Error('\ud655\uc7a5\ud329 \uad6c\ub9e4 \ud6c4 \uc5d4\ub4dc\uac8c\uc784 \ubcf4\uc0c1 \uc870\uac74 \ubbf8\ucda9\uc871');\n return true;\n}\nfunction beuOptions(){if(!game.BreakEternityUpgrade||game.player.break2!==true)return [];return BEU_KEYS.map(k=>({k,u:game.BreakEternityUpgrade[k]})).filter(({u})=>u&&u.isAvailable!==false&&u.isCapped!==true&&(u.isRebuyable===true||u.isBought!==true)&&u.cost!=null).sort((a,b)=>D(a.u.cost).cmp(D(b.u.cost)));}\nfunction packBuy(doomed){if(game.ExpansionPacks?.areUnlocked!==true||!game.ExpansionPack)return false;for(const k of PACK_KEYS){const u=game.ExpansionPack[k];if(!u||u.isUnlocked!==true||u.canBeBought!==true)continue;if(doomed&&!am().minus(u.cost).gte(game.DC?.E9E15??'1e9000000000000000'))continue;if(purchase(u,'pack',k))return true;}return false;}\nfunction releasePre(){for(const [b,v,p] of owned.splice(0)){if(p===game.player&&b.isActive===false)b.isActive=v;}}\nfunction holdPre(){for(const b of [game.Autobuyer?.reality,game.Autobuyer?.eternity,game.Autobuyer?.bigCrunch]){if(!b||typeof b.isActive!=='boolean')continue;if(!owned.some(x=>x[0]===b))owned.push([b,b.isActive,game.player]);if(b.isActive)b.isActive=false;if(b.isActive!==false)throw Error('AM \ud30c\ubc0d \ucd08\uae30\ud654 \uc790\ub3d9\uad6c\ub9e4\uae30 \uc77c\uc2dc \uc911\uc9c0 \uc2e4\ud328');}}\nfunction bounded(a,v,n){a.push(v);if(a.length>n)a.splice(0,a.length-n);}\nfunction optional(fn){try{const v=fn();return v==null?null:String(v).slice(0,160);}catch(e){return null;}}\nfunction glyphInfo(g){return {type:g.type,level:optional(()=>g.level),effectiveLevel:optional(()=>game.getAdjustedGlyphLevel?.(g)),strength:optional(()=>g.strength),effects:optional(()=>g.effects),id:optional(()=>g.id),idx:optional(()=>g.idx)};}\nfunction researchSnapshot(deep=true){const p=game.player;if(!p)return null;const c=p.celestials||{},e=p.endgame||{},g=p.reality?.glyphs||{},G=game.Glyphs;\n const out={rewardCP:optional(()=>game.Pelle?.isDoomed?game.gainedCelestialPoints?.():null),rewardDP:optional(()=>game.Pelle?.isDoomed?game.gainedDoomedParticles?.():null),AM:optional(()=>p.antimatter),IP:optional(()=>p.infinityPoints),EP:optional(()=>p.eternityPoints),RM:optional(()=>p.reality.realityMachines),iM:optional(()=>p.reality.imaginaryMachines),infinityPower:optional(()=>game.Currency.infinityPower.value),timeShards:optional(()=>game.Currency.timeShards.value),TT:optional(()=>p.timestudy.theorem),TP:optional(()=>p.dilation.tachyonParticles),DT:optional(()=>p.dilation.dilatedTime),dilation:p.dilation?.active,doom:game.Pelle?.isDoomed,galaxies:optional(()=>p.galaxies),replicantiGalaxies:optional(()=>p.replicanti.galaxies),tachyonGalaxies:optional(()=>p.dilation.totalTachyonGalaxies),generatedGalaxies:optional(()=>c.pelle.galaxyGenerator.generatedGalaxies),generator:{phase:optional(()=>c.pelle.galaxyGenerator.phase),spent:optional(()=>c.pelle.galaxyGenerator.spentGalaxies),rate:optional(()=>game.GalaxyGenerator?.gainPerSecond),cap:optional(()=>game.GalaxyGenerator?.generationCap),upgrades:Object.fromEntries(Object.entries(c.pelle?.rebuyables||{}).map(([k,v])=>[k,optional(()=>v)]))},rifts:Object.fromEntries(Object.entries(c.pelle?.rifts||{}).map(([k,v])=>[k,{fill:optional(()=>v.fill),reducedTo:optional(()=>v.reducedTo),active:v.active}])),continuum:optional(()=>game.Laitela.continuumActive),gameSpeed:optional(()=>game.getGameSpeedupFactor?.()),blackHoles:optional(()=>game.BlackHoles.arePaused),tesseracts:optional(()=>game.Tesseracts.bought),effectiveTesseracts:optional(()=>game.Tesseracts.effectiveCount),singularities:optional(()=>c.laitela.singularities),darkMatter:optional(()=>c.laitela.darkMatter),darkEnergy:optional(()=>c.laitela.darkEnergy),celestialMatter:optional(()=>e.celestialMatter),CP:optional(()=>e.celestialPoints),DP:optional(()=>e.doomedParticles),BEU:p.breakEternityRebuyables?.map(String),BEUOnce:Array.from(p.breakEternityUpgrades||[],String),packs:Array.from(e.expansionPacks?.boughtPacks||[],String),masteries:Array.from(p.endgameMasteries?.masteries||[],String),slots:optional(()=>G.activeSlotCount),glyphs:(g.active||[]).filter(Boolean).map(glyphInfo),ra:Object.fromEntries(Object.entries(c.ra?.pets||{}).map(([k,v])=>[k,{level:optional(()=>v.level),memories:optional(()=>v.memories),chunks:optional(()=>v.memoryChunks)}])),alchemy:c.ra?.alchemy?.map(a=>optional(()=>a.amount)),autobuyers:Object.fromEntries(['reality','eternity','bigCrunch','galaxy','dimboost','endgame'].map(k=>[k,optional(()=>game.Autobuyer[k].isActive)]))};\n if(deep){out.dimensions={};for(const k of ['AntimatterDimension','InfinityDimension','TimeDimension'])out.dimensions[k]=Array.from({length:8},(_,i)=>{let d;try{d=game[k]?.(i+1);}catch(e){}return {tier:i+1,amount:optional(()=>d.amount),bought:optional(()=>d.bought),multiplier:optional(()=>d.multiplier),production:optional(()=>d.productionPerSecond),cost:optional(()=>d.cost)};});out.glyphEffects=Object.fromEntries(['powerpow','powermult','powerbuy10','powerdimboost','infinitypow','infinityrate','timepow','timespeed','dilationpow','dilationDT','effarigblackhole','effarigforgotten','effarigdimensions','effarigantimatter','realitygalaxies','realityglyphlevel'].map(k=>[k,optional(()=>game.getAdjustedGlyphEffect?.(k))]));out.studies=Array.from(p.timestudy?.studies||[],String);out.BEUOptions=BEU_KEYS.map(k=>{const u=game.BreakEternityUpgrade?.[k];return {id:k,cost:optional(()=>u.cost),effect:optional(()=>u.effectValue),canBuy:optional(()=>u.canBeBought)};});out.glyphInventory=(g.inventory||[]).filter(Boolean).map(glyphInfo);}\n return out;\n}\nfunction researchCycle(){let r=research.cycles.find(x=>x.key===cycle);if(!r){r={key:cycle,samples:[],decisions:[],first:null,last:null,peakPreAM:null,peakPreLog:null};bounded(research.cycles,r,10);}return r;}\nfunction saveResearch(force=false){try{const now=Date.now();if(!force&&now-lastResearch<15000)return;lastResearch=now;let raw=JSON.stringify(research);while(raw.length>750000){const r=research.cycles.find(x=>x.samples.length>1);if(r)r.samples.shift();else if(research.purchases.length>5)research.purchases.shift();else break;raw=JSON.stringify(research);}localStorage.setItem('AD-Integrated-v41-research',raw);researchError=null;}catch(e){researchError=String(e?.message||e);}}\nlet lastSampleAt=-Infinity,lastResearchStage='',researchCostMs=0;\nfunction observeResearch(force=false){try{if(!game.player||!cycle)return;const n=Date.now(),stage=integrated.error?'fault':game.Pelle?.isDoomed?'2:'+integrated.step2?.detail():integrated.step1?.ready()?'1-B':'1-A:'+integrated.step1?.detail();if(!force&&(n-lastSampleAt<5000||(stage===lastResearchStage&&n-lastSampleAt<15000)))return;const t=performance.now(),r=researchCycle(),x={at:new Date().toISOString(),stage,observedOnly:true,state:researchSnapshot(true)};lastSampleAt=n;lastResearchStage=stage;bounded(r.samples,x,18);r.first??=x;r.last=x;researchCostMs=performance.now()-t;saveResearch();}catch(e){researchError=String(e?.message||e);}}\nfunction decisionPre(reason,extra={}){const r=researchCycle(),x={at:new Date().toISOString(),reason,elapsedMs:pre?Math.max(0,Date.now()-pre.at):null,...extra};bounded(r.decisions,x,40);research.aggregate[reason]=(research.aggregate[reason]||0)+1;record('pre_decision',x);saveResearch(true);}\nfunction preElapsed(now=Date.now()){return !pre?0:now<pre.at?CFG.maxPreMs:now-pre.at;}\nfunction endPre(reason){releasePre();pre.done=true;pre.reason=reason;saveGrowth('pre',pre);integrated.preReady=true;lastGrowth='';decisionPre(reason,{AM:String(am()),peakAM:researchCycle().peakPreAM});observeResearch(true);}\nfunction targetLabel(k){const ids=[11,12,13,14,15,16,22,23,24,25,31,32,33,34];return 'BEU'+(ids[BEU_KEYS.indexOf(k)]??'?');}\n// Use both log10 and log10(log10) trends. Estimate only after a full observation window;\n// reject nonpositive trends and use the slower positive estimate where both are available.\nfunction logLinear(v){try{const x=D(v).log10();const n=D(x).toNumber();return Number.isFinite(n)&&n>0?n:null;}catch(e){return null;}}\nfunction estimateGrowth(a,b,goal,ms){if(!(ms>0)||a==null||b==null||goal==null||!(a>0&&b>0&&goal>0)||!(b>a))return null;if(goal<=b)return 0;const linear=(goal-b)*ms/(b-a);const denom=Math.log10(b)-Math.log10(a);const expo=denom>0?(Math.log10(goal)-Math.log10(b))*ms/denom:Infinity;const eta=Math.max(linear,expo);return Number.isFinite(eta)?Math.max(0,eta):null;}\n// Only equip EMPTY slots using the native API. No replacement, sacrifice, reset or test-induced respec.\nfunction fillAMSlots(){const G=game.Glyphs,p=game.player;if(!Array.isArray(G?.active)||!Array.isArray(G.inventory)||!Number.isSafeInteger(G.activeSlotCount)||typeof G.equip!=='function'||G.activeSlotCount<1)return 0;\n let count=0;for(let slot=0;slot<G.activeSlotCount;slot++){if(G.active[slot]!==null)continue;const active=G.active.filter(Boolean),has=t=>active.some(g=>g.type===t),types=[...(!has('effarig')?['effarig']:[]),...(!has('reality')?['reality']:[]),p.dilation?.active?'dilation':'power','infinity'];let chosen=null;\n for(const t of types){const bit=t==='power'?16:t==='dilation'?7:t==='infinity'?12:t==='effarig'?26:null;const pool=G.inventory.filter(g=>g&&g.type===t&&Number(g.idx)>=Number(G.protectedSlots||0)&&(bit===null||((Number(g.effects)>>>0)&(1<<bit))!==0));pool.sort((a,b)=>{const bits=g=>[22,24,25,26].reduce((n,i)=>n+Number(((Number(g.effects)>>>0)&(1<<i))!==0),0);return (t==='effarig'?bits(b)-bits(a):0)||D(b.level).cmp(D(a.level))||Number(b.strength)-Number(a.strength);});if(pool.length){chosen=pool[0];break;}}\n if(!chosen)continue;G.equip(chosen,slot);if(G.active[slot]!==chosen)throw Error('AM \ube48 \uc2ac\ub86f \uc7a5\ucc29 \ud655\uc778 \uc2e4\ud328');count++;record('am_empty_slot_equipped',{slot,glyph:glyphInfo(chosen)});}\n return count;\n}\nfunction preTick(){const p=game.player,now=Date.now();if(!pre){const saved=loadGrowth('pre');pre={at:saved?.at??now,last:-Infinity,baseAt:now,base:logLinear(am()),done:saved?.done===true,reason:saved?.reason??null,flat:0,evalAt:now,eta:null,target:null,prepared:false,lastObserved:logLinear(am())};if(!saveGrowth('pre',pre)){endPre('budget_persistence_unavailable');return;}observeResearch(true);}\n if(pre.done){integrated.preReady=true;lastGrowth='';return;}\n if(!safePre(p)){integrated.preReady=false;releasePre();if(safeNormal(p)&&game.Pelle?.isDoomed===false&&game.AutomatorBackend?.isOn===false&&['Teresa','Effarig','Enslaved','V','Ra','Laitela'].some(k=>game[k]?.isRunning===true)&&!p.challenge?.normal?.current&&!p.challenge?.infinity?.current&&!p.challenge?.eternity?.current){endPre('special_reality_skip_optional_growth');return;}lastGrowth='\uc2a4\ud15d 1-B \u00b7 \uc77c\ubc18 \ud604\uc2e4/\uc624\ud1a0\uba54\uc774\ud130 \uc885\ub8cc \ub300\uae30';return;}\n if(preElapsed(now)>=CFG.maxPreMs){endPre('time_limit');return;}if(now-pre.last<CFG.checkMs)return;pre.last=now;\n const r=researchCycle(),current=logLinear(am());if(current!=null&&(r.peakPreLog==null||current>r.peakPreLog)){r.peakPreLog=current;r.peakPreAM=String(am());}\n const available=beuOptions(),ordered=chainTarget(p)||secondTarget(p);const options=ordered?available.filter(x=>x.k===ordered.key):available;const next=options.find(x=>x.u.canBeBought===true);\n if(next){const before=ordered?(ordered.series===2?secondLevels(p):chainLevels(p)):null;const matches=ordered?.series===2?secondMatches:chainMatches;if(ordered&&(!matches(game,p,before)||next.u.boughtAmount!==ordered.before||!D(next.u.cost).eq(D(ordered.cost))))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uc77c\ubc18 \ud604\uc2e4 \uad6c\ub9e4 \uc804 \ud655\uc778 \uc2e4\ud328');if(purchase(next.u,'BEU',next.k)){if(ordered){before[ordered.slot]=ordered.level;if(!matches(game,p,before))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uc77c\ubc18 \ud604\uc2e4 \uad6c\ub9e4 \ud6c4 \ubcf4\uc874 \uc2e4\ud328');}pre.base=logLinear(am());pre.baseAt=now;pre.evalAt=now;pre.flat=0;pre.eta=null;pre.target=null;pre.lastObserved=pre.base;}return;}\n if(!options.length){if(packBuy(false))return;endPre('no_supported_BEU_target');return;}\n holdPre();if(!pre.prepared){pre.prepared=true;const n=fillAMSlots();decisionPre('AM_strategy_observe',{addedGlyphs:n,glyphs:researchSnapshot(false)?.glyphs,dilation:p.dilation?.active});pre.base=logLinear(am());pre.baseAt=now;pre.evalAt=now;pre.lastObserved=pre.base;}\n if(!game.Laitela?.continuumActive&&typeof game.maxAll==='function')game.maxAll();\n // Safe native production purchases, no prestige requests and no CP/DP spending.\n if(typeof game.InfinityDimensions?.buyMax==='function')game.InfinityDimensions.buyMax();\n if(typeof game.maxAllTimeDimensions==='function')game.maxAllTimeDimensions();\n const curr=logLinear(am()),goal=logLinear(options[0].u.cost),dt=now-pre.baseAt;pre.target=ordered?.label??targetLabel(options[0].k);pre.goal=String(options[0].u.cost);lastGrowth='\uc2a4\ud15d 1-B \u00b7 '+pre.target+' \u00b7 \uc131\uc7a5\ub960 \uce21\uc815';\n if(dt>=CFG.probeMs&&now-pre.evalAt>=CFG.recheckMs){pre.evalAt=now;const eta=estimateGrowth(pre.base,curr,goal,dt);pre.eta=eta;pre.flat=eta==null||curr==null||pre.lastObserved==null||curr<=pre.lastObserved?pre.flat+1:0;pre.lastObserved=curr;const detail={target:pre.target,AM:String(am()),log10:curr,loglog:logAM(am()),goal,etaMs:eta,flat:pre.flat,budgetMs:Math.max(0,CFG.maxPreMs-preElapsed(now))};integrated.step1.log.diagnostic('BEU_growth',detail);decisionPre('growth_evaluated',detail);\n if(eta!==null&&eta>CFG.maxPreMs-preElapsed(now)){endPre('no_reachable_target_within_budget');return;}\n if(pre.flat>=3){endPre('growth_stalled_three_checks');return;}}\n if(pre.eta!=null)lastGrowth='\uc2a4\ud15d 1-B \u00b7 '+pre.target+' \u00b7 \uc608\uc0c1 \uad6c\ub9e4 '+Math.ceil(pre.eta/1000)+'\ucd08';\n}\n\nconst POST_BEU15_WINDOW_MS=30000;\nconst POST_BEU15_KEYS=Object.freeze(['antimatterMult','IPMult','EPMult','additive','multiplicative']);\n// Only in the validated post-eligibility window. Preserve the old pre-Pelle purchase guard.\nfunction postBEU15(w,p,now){\n if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||\n    p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||\n    w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||\n    p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||\n    !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';\n if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=POST_BEU15_WINDOW_MS)return 'fallback';\n const u=w.BreakEternityUpgrade?.tachyonParticlePow, G=w.GalaxyGenerator, gate=w.DC?.E9E15;\n if(!u||u.isRebuyable!==true||u.boughtAmount!==0||typeof u.purchase!=='function'||\n    gate==null||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';\n if(u.canBeBought===true){\n    // In this pinned engine BEU15 checks affordability but does not spend AM.\n    // Also refuse an unexpected cost/API before doing anything.\n    if(u.cost==null||!D(u.cost).eq(D('ee19'))||!am().gte(u.cost))return 'fallback';\n    if(!saveGrowth('post',post))throw Error('BEU15 \uad6c\ub9e4 \uc804 \ud30c\ubc0d \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n    const before=am(),ok=u.purchase();\n    if(ok!==true||u.boughtAmount!==1||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('BEU15 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328 \u00b7 \uc790\ub3d9 \uc7ac\uc2dc\ub3c4 \ucc28\ub2e8');\n    record('post_beu15_acquired',{level:u.boughtAmount,elapsedMs:now-post.at,AM:String(am())});\n    return Number(p.endgames)<400?'finish':'acquired';\n }\n if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||\n    p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';\n if(!saveGrowth('post',post))throw Error('\uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4 \uc804 \ud30c\ubc0d \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n const counts={};\n for(const k of POST_BEU15_KEYS){\n   const x=w.GalaxyGeneratorUpgrades[k];\n   if(!x||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;\n   for(let j=0;j<12&&x.canBeBought===true;j++){\n     if(u.canBeBought===true)break;\n     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;\n     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;\n     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;\n     const ret=x.purchase(false);\n     if(ret!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('BEU15 \uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328: '+k);\n     counts[k]=(counts[k]||0)+1;\n   }\n }\n if(Object.keys(counts).length)record('post_beu15_generator',{counts,elapsedMs:now-post.at});\n return 'pursuing';\n}\n// First BEU16 goal, isolated from the existing BEU15 and reward paths.\nfunction postBEU16(w,p,now){\n const u=w.BreakEternityUpgrade?.galaxyScaleDelay, gate=w.DC?.E9E15;\n if(!u||u.boughtAmount!==0||p.breakEternityRebuyables?.[5]!==0||p.breakEternityRebuyables?.[4]!==1)return 'fallback';\n if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';\n if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||\n p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||\n w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||\n p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||\n !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';\n if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||\n !D(u.cost).eq(D('ee20'))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';\n if(u.canBeBought===true&&am().gte(u.cost)){\n   if(!saveGrowth('post',post))throw Error('BEU16 \uad6c\ub9e4 \uc804 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   const before=am(),ok=u.purchase();\n   if(ok!==true||u.boughtAmount!==1||p.breakEternityRebuyables?.[5]!==1||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('BEU16 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328 \u00b7 \uc790\ub3d9 \uc7ac\uc2dc\ub3c4 \ucc28\ub2e8');\n   record('post_beu16_acquired',{level:1,AM:String(am()),elapsedMs:now-post.at});\n   return 'acquired';\n }\n const G=w.GalaxyGenerator;\n if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';\n const curr=logLinear(am()),goal=logLinear(u.cost);\n if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';\n const t=post.beu16??(post.beu16={at:now,base:curr,last:curr,flat:0});\n if(t.stopped===true||now-post.at>=1800000)return 'fallback';\n if(now-t.at>=30000){\n   const eta=estimateGrowth(t.base,curr,goal,now-t.at);\n   t.flat=curr<=t.last? t.flat+1:0;\n   record('post_beu16_growth',{AM:String(am()),etaMs:eta,flat:t.flat});\n   t.at=now;t.base=curr;t.last=curr;\n   if(t.flat>=3||eta!==null&&eta>1800000-(now-post.at)){t.stopped=true;saveGrowth('post',post);return 'fallback';}\n }\n if(!saveGrowth('post',post))throw Error('BEU16 \uc131\uc7a5 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};\n for(const k of POST_BEU15_KEYS){\n   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];\n   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;\n   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){\n     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;\n     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;\n     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;\n     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('BEU16 \uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328: '+k);\n     counts[k]=(counts[k]||0)+1;\n   }\n }\n if(Object.keys(counts).length)record('post_beu16_generator',{counts});\n return 'pursuing';\n}\n// First infinity power conversion milestone, only after BEU16 is retained.\nfunction postBEUPower(w,p,now){\n const u=w.BreakEternityUpgrade?.infinityPowerConversion, gate=w.DC?.E9E15;\n if(!u||u.boughtAmount!==0||p.breakEternityRebuyables?.[6]!==0||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<1||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==p.breakEternityRebuyables[5])return 'fallback';\n if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';\n if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||\n p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||\n w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||\n p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||\n !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';\n if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||\n !D(u.cost).eq(D('ee21'))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';\n if(u.canBeBought===true&&am().gte(u.cost)){\n   if(!saveGrowth('post',post))throw Error('\ud798\uc758 \ucd95\uc801 \uad6c\ub9e4 \uc804 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   const prior=p.breakEternityRebuyables[5],before=am(),ok=u.purchase();\n   if(ok!==true||u.boughtAmount!==1||p.breakEternityRebuyables?.[6]!==1||p.breakEternityRebuyables?.[5]!==prior||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==prior||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('\ud798\uc758 \ucd95\uc801 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328 \u00b7 \uc790\ub3d9 \uc7ac\uc2dc\ub3c4 \ucc28\ub2e8');\n   record('post_beu_power_acquired',{level:1,AM:String(am()),elapsedMs:now-post.at});\n   return 'acquired';\n }\n const G=w.GalaxyGenerator;\n if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';\n const curr=logLinear(am()),goal=logLinear(u.cost);\n if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';\n const t=post.beuPower??(post.beuPower={at:now,base:curr,last:curr,flat:0});\n if(t.stopped===true||now-post.at>=1800000)return 'fallback';\n if(!saveGrowth('post',post))throw Error('\ud798\uc758 \ucd95\uc801 \uc131\uc7a5 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};\n for(const k of POST_BEU15_KEYS){\n   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];\n   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;\n   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){\n     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;\n     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;\n     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;\n     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('\ud798\uc758 \ucd95\uc801 \uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328: '+k);\n     counts[k]=(counts[k]||0)+1;\n   }\n }\n const after=logLinear(am());\n if(after==null)throw Error('\ud798\uc758 \ucd95\uc801 \uc131\uc7a5 \uc218\uce58 \ud655\uc778 \uc2e4\ud328');\n if(Object.keys(counts).length){\n   record('post_beu_power_generator',{counts,AM:String(am())});\n   // A purchase changes the growth regime; do not extrapolate across it.\n   t.at=now;t.base=after;t.last=after;t.flat=0;\n }else if(now-t.at>=30000){\n   const eta=estimateGrowth(t.base,after,goal,now-t.at);\n   t.flat=after<=t.last?t.flat+1:0;\n   record('post_beu_power_growth',{AM:String(am()),etaMs:eta,flat:t.flat});\n   t.at=now;t.base=after;t.last=after;\n   if(t.flat>=3||eta!==null&&eta>1800000-(now-post.at)){t.stopped=true;if(!saveGrowth('post',post))throw Error('\ud798\uc758 \ucd95\uc801 \uc911\ub2e8 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');return 'fallback';}\n }\n if(!saveGrowth('post',post))throw Error('\ud798\uc758 \ucd95\uc801 \uc131\uc7a5 \uacb0\uacfc \uc800\uc7a5 \uc2e4\ud328');\n return 'pursuing';\n}\n// First EP cost-scaling milestone, after both preceding targets are retained.\nfunction postBEUEP(w,p,now){\n const u=w.BreakEternityUpgrade?.epMultiplierDelay, gate=w.DC?.E9E15;\n if(!u||u.boughtAmount!==0||p.breakEternityRebuyables?.[7]!==0||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<1||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==p.breakEternityRebuyables[5])return 'fallback';\n if(!Number.isSafeInteger(p.breakEternityRebuyables?.[6])||p.breakEternityRebuyables[6]<1||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==p.breakEternityRebuyables[6])return 'fallback';\n if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';\n if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||\n p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||\n w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||\n p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||\n !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';\n if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||\n !D(u.cost).eq(D('ee22'))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';\n if(u.canBeBought===true&&am().gte(u.cost)){\n   if(!saveGrowth('post',post))throw Error('\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 \uad6c\ub9e4 \uc804 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   const prior=p.breakEternityRebuyables[5],priorPower=p.breakEternityRebuyables[6],before=am(),ok=u.purchase();\n   if(ok!==true||u.boughtAmount!==1||p.breakEternityRebuyables?.[7]!==1||p.breakEternityRebuyables?.[5]!==prior||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==prior||p.breakEternityRebuyables?.[6]!==priorPower||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==priorPower||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328 \u00b7 \uc790\ub3d9 \uc7ac\uc2dc\ub3c4 \ucc28\ub2e8');\n   record('post_beu_ep_acquired',{level:1,AM:String(am()),elapsedMs:now-post.at});\n   return 'acquired';\n }\n const G=w.GalaxyGenerator;\n if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';\n const curr=logLinear(am()),goal=logLinear(u.cost);\n if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';\n const t=post.beuEP??(post.beuEP={at:now,base:curr,last:curr,flat:0});\n if(t.stopped===true||now-post.at>=1800000)return 'fallback';\n if(!saveGrowth('post',post))throw Error('\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 \uc131\uc7a5 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};\n for(const k of POST_BEU15_KEYS){\n   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];\n   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;\n   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){\n     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;\n     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;\n     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;\n     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 \uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328: '+k);\n     counts[k]=(counts[k]||0)+1;\n   }\n }\n const after=logLinear(am());\n if(after==null)throw Error('\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 \uc131\uc7a5 \uc218\uce58 \ud655\uc778 \uc2e4\ud328');\n if(Object.keys(counts).length){\n   record('post_beu_ep_generator',{counts,AM:String(am())});\n   // A purchase changes the growth regime; do not extrapolate across it.\n   t.at=now;t.base=after;t.last=after;t.flat=0;\n }else if(now-t.at>=30000){\n   const eta=estimateGrowth(t.base,after,goal,now-t.at);\n   t.flat=after<=t.last?t.flat+1:0;\n   record('post_beu_ep_growth',{AM:String(am()),etaMs:eta,flat:t.flat});\n   t.at=now;t.base=after;t.last=after;\n   if(t.flat>=3||eta!==null&&eta>1800000-(now-post.at)){t.stopped=true;if(!saveGrowth('post',post))throw Error('\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 \uc911\ub2e8 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');return 'fallback';}\n }\n if(!saveGrowth('post',post))throw Error('\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 \uc131\uc7a5 \uacb0\uacfc \uc800\uc7a5 \uc2e4\ud328');\n return 'pursuing';\n}\n// First replicated galaxy scaling milestone, preserving all three previous targets.\nfunction postBEURG(w,p,now,target=null){\n const u=w.BreakEternityUpgrade?.[target?.key??'replicantiGalaxyPower'], gate=w.DC?.E9E15;\n if(!u||u.boughtAmount!==(target?.before??0)||p.breakEternityRebuyables?.[target?.id??8]!== (target?.before??0)||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<1||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==p.breakEternityRebuyables[5])return 'fallback';\n if(!Number.isSafeInteger(p.breakEternityRebuyables?.[6])||p.breakEternityRebuyables[6]<1||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==p.breakEternityRebuyables[6])return 'fallback';\n if(!Number.isSafeInteger(p.breakEternityRebuyables?.[7])||p.breakEternityRebuyables[7]<1||w.BreakEternityUpgrade?.epMultiplierDelay?.boughtAmount!==p.breakEternityRebuyables[7])return 'fallback';\n if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';\n if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||\n p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||\n w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||\n p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||\n !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';\n if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||\n !D(u.cost).eq(D(target?.cost??'ee23'))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';\n if(u.canBeBought===true&&am().gte(u.cost)){\n   if(target){post.chain.pending={slot:target.slot,level:target.level};}\n   if(!saveGrowth('post',post))throw Error('\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 \uad6c\ub9e4 \uc804 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   const prior=p.breakEternityRebuyables[5],priorPower=p.breakEternityRebuyables[6],priorEP=p.breakEternityRebuyables[7],before=am(),ok=u.purchase();\n   if(ok!==true||u.boughtAmount!==(target?.level??1)||p.breakEternityRebuyables?.[target?.id??8]!== (target?.level??1)||p.breakEternityRebuyables?.[5]!==prior||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==prior||p.breakEternityRebuyables?.[6]!==priorPower||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==priorPower||p.breakEternityRebuyables?.[7]!==priorEP||w.BreakEternityUpgrade?.epMultiplierDelay?.boughtAmount!==priorEP||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328 \u00b7 \uc790\ub3d9 \uc7ac\uc2dc\ub3c4 \ucc28\ub2e8');\n   if(target){\n     const expected=post.chain.expected.slice();expected[target.slot]=target.level;\n     if(!chainMatches(w,p,expected))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \ud6c4 \uae30\uc874 \uc5c5\uadf8\ub808\uc774\ub4dc \ubcf4\uc874 \uc2e4\ud328');\n     post.chain.expected=expected;post.chain.acquired++;post.chain.pending=null;post.chain.trend=null;\n     if(!saveGrowth('post',post))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \uc644\ub8cc \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   }\n   record('post_beu_'+(target?.event??'rg')+'_acquired',{level:target?.level??1,AM:String(am()),elapsedMs:now-post.at});\n   return 'acquired';\n }\n const G=w.GalaxyGenerator;\n if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';\n const curr=logLinear(am()),goal=logLinear(u.cost);\n if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';\n const t=target?(post.chain.trend?.id===target.id?post.chain.trend:(post.chain.trend={id:target.id,at:now,base:curr,last:curr,flat:0})):(post.beuRG??(post.beuRG={at:now,base:curr,last:curr,flat:0}));\n if(t.stopped===true||now-post.at>=1800000)return 'fallback';\n if(!saveGrowth('post',post))throw Error('\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 \uc131\uc7a5 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};\n for(const k of POST_BEU15_KEYS){\n   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];\n   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;\n   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){\n     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;\n     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;\n     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;\n     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 \uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328: '+k);\n     counts[k]=(counts[k]||0)+1;\n   }\n }\n const after=logLinear(am());\n if(after==null)throw Error('\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 \uc131\uc7a5 \uc218\uce58 \ud655\uc778 \uc2e4\ud328');\n if(Object.keys(counts).length){\n   record('post_beu_'+(target?.event??'rg')+'_generator',{counts,AM:String(am())});\n   // A purchase changes the growth regime; do not extrapolate across it.\n   t.at=now;t.base=after;t.last=after;t.flat=0;\n }else if(now-t.at>=30000){\n   const eta=estimateGrowth(t.base,after,goal,now-t.at);\n   t.flat=after<=t.last?t.flat+1:0;\n   record('post_beu_'+(target?.event??'rg')+'_growth',{AM:String(am()),etaMs:eta,flat:t.flat});\n   t.at=now;t.base=after;t.last=after;\n   if(t.flat>=3||eta!==null&&eta>1800000-(now-post.at)){t.stopped=true;if(!saveGrowth('post',post))throw Error('\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 \uc911\ub2e8 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');return 'fallback';}\n }\n if(!saveGrowth('post',post))throw Error('\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 \uc131\uc7a5 \uacb0\uacfc \uc800\uc7a5 \uc2e4\ud328');\n return 'pursuing';\n}\n// The ordered three-stage milestone uses one shared budget per endgame.\nfunction chainLevels(p){\n const a=p?.breakEternityRebuyables;\n if(!Array.isArray(a)||![0,5,6,7,8,9].every(i=>Number.isSafeInteger(a[i])&&a[i]>=0&&a[i]<=10))return null;\n if(a[0]<1||[5,6,7].some(i=>a[i]<1))return null;\n return [a[0],a[5],a[6],a[7],a[8],a[9]];\n}\nfunction chainTarget(p){\n const v=chainLevels(p);if(!v)return null;\n if(v[4]<1)return {id:8,key:'replicantiGalaxyPower',cost:'ee23',before:0,level:1,slot:4,label:'\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608',event:'rg'};\n if(v[5]<1)return {id:9,key:'dilatedTimeMultiplier',cost:'ee24',before:0,level:1,slot:5,label:'\uacf1\uc148 \uc99d\ud3ed',event:'dt'};\n if(v[0]<2)return {id:0,key:'antimatterDimensionPow',cost:'ee25',before:1,level:2,slot:0,label:'\ubc18\ubb3c\uc9c8 \uac70\ub4ed\uc81c\uacf1 2\ud68c\ucc28',event:'ad2'};\n return null;\n}\nfunction chainMatches(w,p,v){\n const levels=chainLevels(p),keys=['antimatterDimensionPow','galaxyScaleDelay','infinityPowerConversion','epMultiplierDelay','replicantiGalaxyPower','dilatedTimeMultiplier'];\n return Array.isArray(v)&&v.length===6&&levels!=null&&v.every((x,i)=>Number.isSafeInteger(x)&&x>=0&&x<=10&&levels[i]===x&&w.BreakEternityUpgrade?.[keys[i]]?.boughtAmount===x);\n}\nfunction chainCheckpoint(w,p){\n const v=chainLevels(p);\n if(!post.chain){\n   if(!v||!chainTarget(p))return null;\n   if(!chainMatches(w,p,v))throw Error('\uc5f0\uc18d \ubaa9\ud45c API\uc640 \uc138\uc774\ube0c \ubd88\uc77c\uce58');\n   post.chain={expected:v,acquired:0,trend:null,pending:null};\n   if(!saveGrowth('post',post))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uc2dc\uc791 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n }\n const c=post.chain;\n if(!c||!Array.isArray(c.expected)||c.expected.length!==6||!Number.isSafeInteger(c.acquired)||c.acquired<0||c.acquired>3)throw Error('\uc5f0\uc18d \ubaa9\ud45c \uae30\ub85d \uc190\uc0c1');\n if(c.trend!=null&&(![0,8,9].includes(c.trend.id)||!Number.isFinite(c.trend.at)||!Number.isFinite(c.trend.base)||!Number.isFinite(c.trend.last)||!Number.isSafeInteger(c.trend.flat)||c.trend.flat<0||c.trend.at<post.at))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uc131\uc7a5 \uae30\ub85d \uc190\uc0c1');\n if(c.pending!=null){\n   const q=c.pending,old=c.expected,after=old.slice();\n   if(![0,4,5].includes(q.slot)||!Number.isSafeInteger(q.level)||q.level!==old[q.slot]+1||q.level!==(q.slot===0?2:1))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \uc608\uc57d \uae30\ub85d \uc190\uc0c1');\n   const first=old[4]<1?4:old[5]<1?5:old[0]<2?0:-1;\n   if(first!==q.slot)throw Error('\uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \uc21c\uc11c \uae30\ub85d \ubd88\uc77c\uce58');\n   after[q.slot]=q.level;\n   if(chainMatches(w,p,after)){if(c.acquired>=3)throw Error('\uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \ud69f\uc218 \uae30\ub85d \uc190\uc0c1');c.expected=after;c.acquired++;c.trend=null;record('post_beu_chain_reconciled',{slot:q.slot,level:q.level});}\n   else if(!chainMatches(w,p,old))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \ubcf5\uad6c \uc0c1\ud0dc \ubd88\uc77c\uce58');\n   c.pending=null;\n   if(!saveGrowth('post',post))throw Error('\uc5f0\uc18d \ubaa9\ud45c \ubcf5\uad6c \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n }\n if(!chainMatches(w,p,c.expected))throw Error('\uc5f0\uc18d \ubaa9\ud45c \ubcf4\uc874 \uae30\ub85d\uacfc \uc138\uc774\ube0c \ubd88\uc77c\uce58');\n return c;\n}\nfunction postBEUChain(w,p,now){\n const c=chainCheckpoint(w,p);\n if(!c)return 'inactive';\n const target=chainTarget(p);\n if(!target)return 'complete';\n if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';\n const result=postBEURG(w,p,now,target);\n if(result==='acquired'){\n   c.trend=null;\n   if(!saveGrowth('post',post))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uc9c4\ud589 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   return chainTarget(p)?'pursuing':'complete';\n }\n return result;\n}\n// Optional no-reset purchases during generator growth. Never call a prestige or respec API here.\nfunction supplementalSafe(w,p){\n return w.player===p&&p===ref&&key(p)===cycle&&safeNormal(p)&&w.Pelle?.isDoomed===true&&w.Pelle.hasGalaxyGenerator===true&&w.GalaxyGenerator?.sacrificeActive===false&&p.dilation?.active===true&&w.AutomatorBackend?.isOn===false&&w.Autobuyer?.endgame?.isActive!==true&&!p.challenge?.normal?.current&&!p.challenge?.infinity?.current&&!p.challenge?.eternity?.current&&!p.endgame?.respec&&!p.celestials?.teresa?.disCharge&&!p.endgame?.overcharge?.discharge?.infinite&&['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false);\n}\nfunction supplementalTesseracts(w,p){\n if(p.break!==true||!supplementalSafe(w,p)||w.Enslaved?.isCompleted!==true)return 0;\n const t=w.Tesseracts,ip=w.Currency?.infinityPoints;\n if(t?.canBuyTesseract!==true||typeof t.buyTesseract!=='function'||ip?.value==null||t.nextCost==null)return 0;\n const before=t.bought,balance=D(ip.value);\n if(!Number.isSafeInteger(before)||before<0||!D(t.nextCost).gt(0)||!balance.gte(t.nextCost))return 0;\n // Native single purchase is a threshold unlock, not an IP payment. Bound work per tick.\n for(let i=0;i<12&&t.canBuyTesseract===true;i++){\n   const old=t.bought,cost=t.nextCost;\n   if(!Number.isSafeInteger(old)||old<0||cost==null||!D(cost).gt(0)||!D(ip.value).gte(cost))break;\n   t.buyTesseract();\n   if(t.bought===old)break;\n   if(t.bought!==old+1||!D(ip.value).eq(balance)||!supplementalSafe(w,p))throw Error('\ud14c\uc11c\ub799\ud2b8 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328');\n }\n return t.bought-before;\n}\nfunction supplementalRSAllowed(w,p){\n if(w.EndgameMilestone?.fasterGalaxies?.isReached!==true||typeof w.EndgameUpgrade!=='function'||typeof w.EndgameMastery!=='function')return false;\n const a=w.EndgameUpgrade(6),b=w.EndgameUpgrade(14);\n if(!a||!b||[a,b].some(u=>u.hasPlayerLock!==false||u.isLockingMechanics!==false))return false;\n const stillPossible=u=>!(w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount>0&&u.isPossible===false);\n // Preserve both special unlock routes once the Endgame Upgrade system is available.\n const opened=w.EndgameMastery.endgameUpgrades?.isBought;\n if(opened!==false&&opened!==true)return false;\n if(opened&&[a,b].some(u=>stillPossible(u)&&u.isBought!==true&&u.isAvailableForPurchase!==true))return false;\n const rs=w.Currency?.realityShards?.value,gg=w.GalaxyGenerator?.galaxies;\n if(rs==null||gg==null)return false;\n // Do not spoil an imminent requirement even if its tab is not yet unlocked.\n if(stillPossible(a)&&a.isBought!==true&&a.isAvailableForPurchase!==true&&D(rs).gte('1e279'))return false;\n if(stillPossible(b)&&b.isBought!==true&&b.isAvailableForPurchase!==true&&D(gg).gte('1e39'))return false;\n return true;\n}\nfunction supplementalPostGrowth(w,p,allowRS=true){\n if(!supplementalSafe(w,p)||w.GalaxyGenerator?.isCapped!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5)return {};\n const gate=w.DC?.E9E15,C=w.Currency;\n if(gate==null||!am().gte(gate)||!D(p.antimatter).gte(gate)||!C)return {};\n const counts={},identity=()=>{if(!supplementalSafe(w,p)||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('\ucd94\uac00 \uad6c\ub9e4 \ud6c4 \uc5d4\ub4dc\uac8c\uc784 \ubcf4\uc0c1 \uc870\uac74 \uc190\uc2e4');};\n const add=(k,n=1)=>{counts[k]=(counts[k]||0)+n;identity();};\n // At layered magnitudes multiplying by 0.01 may round to the original balance.\n const reserve=(currency,cost,factor=100)=>currency?.value!=null&&cost!=null&&D(cost).gt(0)&&D(currency.value).gt(cost)&&D(currency.value).gte(D(cost).times(factor))&&D(currency.value).sub(cost).gt(0);\n const t=supplementalTesseracts(w,p);if(t)add('tesseract',t);\n // Spend at most one percent of the starting shard balance per check (EM112 couples RS to DT).\n const rs=C.realityShards,rsStart=rs?.value==null?null:D(rs.value),rsFloor=rsStart?.times(0.99);\n if(allowRS&&rsFloor!=null&&supplementalRSAllowed(w,p)){\n   const u=w.GalaxyGeneratorUpgrades?.RSMult;\n   if(u&&u.currency===rs&&u.isAvailableForPurchase!==false&&u.isCapped!==true&&typeof u.purchase==='function'){\n     for(let i=0;i<8&&u.canBeBought===true&&supplementalRSAllowed(w,p);i++){\n       if(!reserve(rs,u.cost)||!D(rs.value).sub(u.cost).gte(rsFloor))break;\n       const before=u.boughtAmount;\n       if(!Number.isSafeInteger(before)||before<0)break;\n       const ok=u.purchase(false);\n       if(ok===false&&u.boughtAmount===before)break;\n       if(ok!==true||u.boughtAmount!==before+1||!D(rs.value).gte(rsFloor))throw Error('\ud604\uc2e4 \ud30c\ud3b8 \uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328');\n       add('RSMult');\n     }\n   }\n }\n // Capped Pelle rebuyables are normal; do not spend from CP/DP or purchase permanent unlocks here.\n for(const k of (allowRS?['antimatterDimensionMult','timeSpeedMult','glyphLevels','infConversion','galaxyPower']:[])){\n   const u=w.PelleUpgrade?.[k];\n   if(!u||u.currency!==rs||rsFloor==null||u.isAvailableForPurchase===false||u.isCapped===true||u.canBeBought!==true||typeof u.purchase!=='function'||!reserve(rs,u.cost)||!D(rs.value).sub(u.cost).gte(rsFloor))continue;\n   const old=u.boughtAmount;if(!Number.isSafeInteger(old)||old<0)continue;\n   const ok=u.purchase();\n   if(ok===false&&u.boughtAmount===old)continue;\n   if(ok!==true||u.boughtAmount!==old+1||!D(rs.value).gte(rsFloor))throw Error('Pelle \ubc18\ubcf5 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328: '+k);\n   add('pelle_'+k);\n }\n // Do not call buyMax Infinity Dimensions: its native implementation may consume all IP.\n // Respect native special-mechanic locks before requesting single purchases.\n const ip=C.infinityPoints,ipFloor=ip?.value==null?null:D(ip.value).times(0.9);\n if(ipFloor!=null&&typeof w.ImaginaryUpgrade==='function'&&typeof w.DualityUpgrade==='function'&&w.ImaginaryUpgrade(15)?.isLockingMechanics===false&&w.DualityUpgrade(15)?.isLockingMechanics===false){\n   for(const u of w.InfinityDimensions?.all??[]){\n     if(u?.isUnlocked!==true||u.isAvailableForPurchase!==true||typeof u.buySingle!=='function'||u.baseAmount==null||!reserve(ip,u.cost,20)||!D(ip.value).sub(u.cost).gte(ipFloor))continue;\n     const old=D(u.baseAmount),ok=u.buySingle();\n     if(ok===false&&D(u.baseAmount).eq(old))continue;\n     if(ok!==true||!D(u.baseAmount).eq(old.plus(10))||!D(ip.value).gte(ipFloor))throw Error('\ubb34\ud55c \ucc28\uc6d0 \ucd94\uac00 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328');\n     add('infinityDimension');\n   }\n }\n if(ipFloor!=null&&w.Replicanti?.areUnlocked===true){\n   for(const k of ['chance','interval','galaxies']){\n     const u=w.ReplicantiUpgrade?.[k];\n     if(u?.canBeBought!==true||u.isAvailableForPurchase===false||typeof u.purchase!=='function'||u.rawValue==null||!reserve(ip,u.cost,20)||!D(ip.value).sub(u.cost).gte(ipFloor))continue;\n     const old=D(u.rawValue),cost=D(u.cost);u.purchase();\n     if(D(u.rawValue).eq(old)&&D(u.cost).eq(cost))continue;\n     if(!D(ip.value).gte(ipFloor)||!D(u.cost).gte(cost))throw Error('\ubcf5\uc81c\uc790 \ucd94\uac00 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328: '+k);\n     add('replicanti_'+k);\n   }\n }\n const ep=C.eternityPoints,epFloor=ep?.value==null?null:D(ep.value).times(0.9);\n if(epFloor!=null&&typeof w.TimeDimension==='function'&&typeof w.buySingleTimeDimension==='function'&&typeof w.ImaginaryUpgrade==='function'&&typeof w.DualityUpgrade==='function'&&typeof w.RealityUpgrade==='function'&&w.ImaginaryUpgrade(15)?.isLockingMechanics===false&&w.DualityUpgrade(15)?.isLockingMechanics===false&&w.RealityUpgrade(13)?.isLockingMechanics===false){\n   for(let i=8;i>=1;i--){\n     const u=w.TimeDimension(i);\n     if(u?.isUnlocked!==true||u.isAvailableForPurchase===false||u.bought==null||!reserve(ep,u.cost)||!D(ep.value).sub(u.cost).gte(epFloor))continue;\n     const old=D(u.bought),ok=w.buySingleTimeDimension(i,true);\n     if(ok===false&&D(u.bought).eq(old))continue;\n     if(ok!==true||!D(u.bought).eq(old.plus(1))||!D(ep.value).gte(epFloor))throw Error('\uc2dc\uac04 \ucc28\uc6d0 \ucd94\uac00 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328');\n     add('timeDimension');\n   }\n }\n // Only below native primary scaling (bulk can override the requested limit above it).\n // Never purchase ID 2: its native implementation resets DT and tachyon galaxies.\n const dt=C.dilatedTime,dtFloor=dt?.value==null?null:D(dt.value).times(0.9);\n if(dtFloor!=null&&typeof w.buyDilationUpgrade==='function'){\n   for(const [k,id] of [['dtGain',1],['dtGainPelle',11],['galaxyMultiplier',12],['tickspeedPower',13]]){\n     if(id>=11&&w.PelleRifts?.paradox?.milestones?.[0]?.canBeApplied!==true)continue;\n     const u=w.DilationUpgrade?.[k];\n     if(u?.isAvailableForPurchase===false||u?.id!==id||u.canBeBought!==true||!Number.isSafeInteger(u.boughtAmount)||!reserve(dt,u.cost,20)||!D(u.cost).lt('1e5000')||!D(dt.value).sub(u.cost).gte(dtFloor))continue;\n     const old=u.boughtAmount,tg=p.dilation?.totalTachyonGalaxies,tp=p.dilation?.tachyonParticles;\n     if(tg==null||tp==null)continue;\n     const oldTG=D(tg),oldTP=D(tp),ok=w.buyDilationUpgrade(id,1);\n     if(ok===false&&u.boughtAmount===old)continue;\n     if(ok!==true||u.boughtAmount!==old+1||!D(dt.value).gte(dtFloor)||!D(p.dilation.totalTachyonGalaxies).gte(oldTG)||!D(p.dilation.tachyonParticles).gte(oldTP))throw Error('\ud33d\ucc3d \ucd94\uac00 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328: '+k);\n     add('dilation_'+k);\n   }\n }\n if(Object.keys(counts).length)record('post_growth_supplemental',{counts,AM:String(am()),RS:rs?.value==null?null:String(rs.value),tesseracts:w.Tesseracts?.bought??null});\n return counts;\n}\n// Observe genuine net galaxy growth in wall-clock time. Do not infer AM recovery from DT/RS growth alone.\nfunction secondGeneratorSample(w,now){\n const G=w.GalaxyGenerator;\n if(!Number.isFinite(now)||G?.isCapped!==false||G.sacrificeActive!==false||G.generatedGalaxies==null||G.spentGalaxies==null||G.galaxies==null)return null;\n const gen=D(G.generatedGalaxies),spent=D(G.spentGalaxies),balance=D(G.galaxies);\n if(!gen.isFinite()||!spent.isFinite()||!balance.isFinite()||gen.lt(0)||spent.lt(0)||balance.lt(0)||!gen.sub(spent).eq(balance))return null;\n return {at:now,generated:String(gen),spent:String(spent),balance:String(balance)};\n}\nfunction secondGeneratorWait(w,old,current,remaining){\n if(!old||!current||!Number.isFinite(remaining)||remaining<=0||!Number.isFinite(old.at)||!Number.isFinite(current.at)||current.at-old.at<25000||current.at-old.at>120000||\n !['generated','spent','balance'].every(k=>typeof old[k]==='string'&&old[k].length<=100))return null;\n const G=w.GalaxyGenerator,C=w.Currency?.galaxyGeneratorGalaxies;\n if(!C||C.value==null||!D(C.value).eq(current.balance)||G.gainPerSecond==null||!D(G.gainPerSecond).gt(0))return null;\n const prev=D(old.generated),prevSpent=D(old.spent),prevBalance=D(old.balance),gen=D(current.generated),balance=D(current.balance);\n if(!prev.isFinite()||!prevSpent.isFinite()||!prevBalance.isFinite()||prev.lt(0)||prevSpent.lt(0)||prevBalance.lt(0)||!prev.sub(prevSpent).eq(prevBalance)||!D(current.spent).eq(prevSpent)||!gen.gt(prev)||!balance.gt(prevBalance))return null;\n const rate=balance.sub(prevBalance).div((current.at-old.at)/1000);\n if(!rate.isFinite()||!rate.gt(0))return null;\n let best=null;\n for(const k of ['additive','multiplicative']){\n   const u=w.GalaxyGeneratorUpgrades?.[k];\n   if(!u||u.currency!==C||u.isAvailableForPurchase===false||u.isCapped===true||u.canBeBought!==false||u.cost==null||!Number.isSafeInteger(u.boughtAmount)||u.boughtAmount<0)continue;\n   const cost=D(u.cost);\n   if(!cost.isFinite()||!cost.gt(balance))continue;\n   // Bound the decision by the observed *real-time* rate with a 4x slowdown allowance and 30s safety margin.\n   const estimateMs=cost.sub(balance).div(rate).toNumber()*4000+30000;\n   if(!Number.isFinite(estimateMs)||estimateMs>remaining)continue;\n   if(best==null||estimateMs<best.estimateMs)best={key:k,level:u.boughtAmount,cost:String(cost),balance:String(balance),rate:String(rate),estimateMs,remainingMs:remaining};\n }\n return best;\n}\n// Read-only late Armageddon research. Never call armageddon from this planner.\nfunction lateShardForecast(w,p,stage='late'){\n const phase=p.celestials?.pelle?.galaxyGenerator?.phase;\n const validPhase=stage==='late'?phase===5:stage==='early'&&Number.isSafeInteger(phase)&&phase>=2&&phase<5&&typeof w.isEndgameAvailable==='function'&&w.isEndgameAvailable()===false;\n if(!validPhase||!supplementalSafe(w,p)||!supplementalRSAllowed(w,p)||w.GalaxyGenerator?.isCapped!==false||w.Pelle?.canArmageddon!==true)return null;\n const P=w.Pelle,U=w.PelleUpgrade,rs=w.Currency?.realityShards,u=w.GalaxyGeneratorUpgrades?.RSMult;\n if(!['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'].every(k=>U?.[k]?.canBeApplied===true))return null;\n if(!u||u.currency!==rs||u.isAvailableForPurchase===false||u.isCapped===true||u.cost==null||!Number.isSafeInteger(u.boughtAmount)||u.boughtAmount<0||typeof u.config?.effect!=='function'||rs?.value==null||P.cel?.remnants==null||P.remnantsGain==null||P.realityShardGainPerSecond==null||P.nextRealityShardGain==null)return null;\n const old=D(P.cel.remnants),gain=D(P.remnantsGain),rate=D(P.realityShardGainPerSecond),next=D(P.nextRealityShardGain),cost=D(u.cost),balance=D(rs.value);\n if(![old,gain,rate,next,cost,balance].every(x=>x.isFinite())||!old.gt(0)||!gain.gt(0)||!rate.gt(0)||!cost.gt(0)||balance.lt(0)||!next.gte(rate.times(1e6)))return null;\n const a=w.EndgameUpgrade(6),b=w.EndgameUpgrade(14);\n const funds=next.times(5);\n if(a.isBought!==true&&a.isAvailableForPurchase!==true&&funds.gte('1e279'))return null;\n if(b.isBought!==true&&b.isAvailableForPurchase!==true&&D(w.GalaxyGenerator.galaxies).gte('1e39'))return null;\n let available=funds,buys=0;\n for(;buys<8;buys++){\n   const price=cost.times(D('1e'+(10*buys)));\n   if(!available.gte(price.times(100)))break;\n   available=available.sub(price);\n }\n if(buys===0||balance.gte(cost.times(100)))return null;\n const mult=D(u.config.effect(u.boughtAmount+buys)).div(u.config.effect(u.boughtAmount));\n if(!mult.isFinite()||!mult.gt(1))return null;\n return {mode:'research_only',stage,phase,remnants:String(old),gain:String(gain),nextRemnants:String(old.plus(gain)),rate:String(rate),nextRate:String(next),firstCost:String(cost),projectedFiveGameSeconds:String(funds),projectedPurchases:buys,projectedPreCapMultiplier:String(mult),rewardRecoveryVerified:false};\n}\n// One late shard reset per cycle, with an independent durable pre-reset backup and recovery journal.\nfunction shardJournalKey(){return 'AD-Integrated-v4-shard-journal';}\nfunction shardBackupKey(){return 'AD-Integrated-v4-shard-backup';}\nfunction readShardJournal(){\n const raw=localStorage.getItem(shardJournalKey());if(raw==null)return null;\n const j=JSON.parse(raw);\n if(!j||typeof j.cycle!=='string'||!['pending','recovering','complete'].includes(j.status))throw Error('\ud604\uc2e4 \ud30c\ud3b8 \ubcf5\uad6c \uae30\ub85d \uc190\uc0c1');\n if(j.cycle!==cycle)return null;\n if(!Number.isFinite(j.at)||!Number.isFinite(j.deadline)||j.deadline<=j.at||j.deadline-j.at>600000||\n !Array.isArray(j.beu)||j.beu.length!==10||!secondLevels({breakEternityRebuyables:j.beu})||\n !Array.isArray(j.masteries)||!j.masteries.every(Number.isSafeInteger)||!Number.isSafeInteger(j.rsLevel)||j.rsLevel<0||\n !Number.isSafeInteger(j.minBuys)||j.minBuys<1||j.minBuys>8||\n !Number.isSafeInteger(j.tesseracts)||j.tesseracts<0||!j.gg||!j.rifts||!j.rebuyables||!j.retention||\n !['oldRemnants','nextRemnants','nextRate','cp','dp','tp'].every(k=>typeof j[k]==='string'&&D(j[k]).isFinite()&&D(j[k]).gte(0)))throw Error('\ud604\uc2e4 \ud30c\ud3b8 \ubcf5\uad6c \uae30\ub85d \ubd88\uc77c\uce58');\n return j;\n}\nfunction writeShardJournal(j){\n const raw=JSON.stringify(j);localStorage.setItem(shardJournalKey(),raw);\n if(localStorage.getItem(shardJournalKey())!==raw)throw Error('\ud604\uc2e4 \ud30c\ud3b8 \ubcf5\uad6c \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n}\nfunction shardRetention(w,p){\n const c=p.celestials?.pelle,G=c?.galaxyGenerator,beu=secondLevels(p),masteries=p.endgameMasteries?.masteries,rs=w.GalaxyGeneratorUpgrades?.RSMult;\n if(!c||!G||G.unlocked!==true||G.phase!==5||G.sacrificeActive!==false||!beu||!secondMatches(w,p,beu)||!Array.isArray(masteries)||!masteries.every(Number.isSafeInteger)||\n !Number.isSafeInteger(p.celestials?.enslaved?.tesseracts)||p.celestials.enslaved.tesseracts<0||!Number.isSafeInteger(rs?.boughtAmount)||rs.boughtAmount<0||\n !c.rebuyables||!c.rifts||!p.dilation?.rebuyables||!Array.isArray(p.dilation?.studies)||!p.eternityChalls||\n p.reality?.respec===true||p.celestials?.ra?.disCharge===true||p.dilation?.tachyonParticles==null||p.endgame?.celestialPoints==null||p.endgame?.doomedParticles==null)return null;\n const rifts={};for(const k of ['vacuum','decay','chaos','recursion','paradox']){\n   const v=c.rifts[k];if(!v||v.reducedTo!==2||v.active!==false||v.fill==null||!D(v.fill).isFinite()||D(v.fill).lt(0))return null;\n   rifts[k]={reducedTo:v.reducedTo,fill:String(v.fill)};\n }\n const rebuyables={};for(const k of Object.keys(c.rebuyables)){const n=c.rebuyables[k];if(!Number.isSafeInteger(n)||n<0)return null;rebuyables[k]=n;}\n const retain=['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'];\n if(!retain.every(k=>w.PelleUpgrade?.[k]?.canBeApplied===true))return null;\n const high={};for(const k of ['totalEndgameAntimatter','totalInfinityPoints','totalEternityPoints']){\n   const v=c.records?.[k];if(v==null||!D(v).isFinite()||D(v).lt(0))return null;high[k]=String(v);\n }\n return {beu:beu.slice(),masteries:masteries.slice(),tesseracts:p.celestials.enslaved.tesseracts,rsLevel:rs.boughtAmount,\n high,expectedIPUncap:p.breakEternityUpgrades?.has?.('doubleIPUncap')===true,\n cp:String(p.endgame.celestialPoints),dp:String(p.endgame.doomedParticles),tp:String(p.dilation.tachyonParticles),\n gg:{generated:String(G.generatedGalaxies),spent:String(G.spentGalaxies)},rifts,rebuyables,\n retention:{studies:p.dilation.studies.slice(),ec:{...p.eternityChalls},dilation:{...p.dilation.rebuyables}}};\n}\nfunction shardPreserved(w,p,j,immediate=false){\n if(w.player!==p||p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||!secondMatches(w,p,j.beu)||\n JSON.stringify(p.endgameMasteries?.masteries)!==JSON.stringify(j.masteries)||!D(p.endgame?.celestialPoints).eq(j.cp)||!D(p.endgame?.doomedParticles).eq(j.dp)||\n !D(p.dilation?.tachyonParticles).gte(j.tp)||p.celestials?.enslaved?.tesseracts<j.tesseracts)return false;\n const c=p.celestials.pelle,G=c.galaxyGenerator;\n if(j.high!=null&&!['totalEndgameAntimatter','totalInfinityPoints','totalEternityPoints'].every(k=>typeof j.high[k]==='string'&&D(j.high[k]).isFinite()&&D(c.records?.[k]).gte(j.high[k])))return false;\n if(j.expectedIPUncap===true&&p.breakEternityUpgrades?.has?.('doubleIPUncap')!==true)return false;\n if(G?.unlocked!==true||G.phase!==5||G.sacrificeActive!==false||!D(G.generatedGalaxies).gte(j.gg.generated)||!D(G.spentGalaxies).gte(j.gg.spent)||\n !D(c.remnants).gte(j.nextRemnants)||!D(w.Pelle.realityShardGainPerSecond).gte(D(j.nextRate).times(0.999999)))return false;\n if(!['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'].every(k=>w.PelleUpgrade?.[k]?.canBeApplied===true))return false;\n if(!j.retention.studies.every(k=>p.dilation.studies?.includes(k))||\n !Object.entries(j.retention.ec).every(([k,v])=>Number(p.eternityChalls?.[k])>=Number(v))||\n !Object.entries(j.retention.dilation).every(([k,v])=>Number(p.dilation.rebuyables?.[k])>=Number(v))||\n !Object.entries(j.rebuyables).every(([k,v])=>Number(c.rebuyables?.[k])>=v)||\n !Object.entries(j.rifts).every(([k,v])=>c.rifts?.[k]?.reducedTo===2&&(!immediate||D(c.rifts[k].fill).eq(v.fill))))return false;\n return true;\n}\nfunction startLateShardRecovery(w,p,now,target,forecast){\n if(readShardJournal()||!forecast||forecast.projectedPurchases<8||!Number.isFinite(now-post.at)||now-post.at<0||\n 1800000-(now-post.at)<900000||!D(p.antimatter).gte('ee24')||!supplementalSafe(w,p)||!supplementalRSAllowed(w,p)||\n w.isEndgameAvailable?.()!==true||typeof w.Pelle?.armageddon!=='function'||w.GameSaveSerializer==null||\n w.Pelle.canArmageddon!==true||w.BreakEternityUpgrade?.[target.key]?.canBeBought!==false||!secondMatches(w,p,post.secondChain.expected))return false;\n const snap=shardRetention(w,p);if(!snap||!D(w.Pelle.cel.remnants).eq(forecast.remnants)||!D(w.Pelle.cel.remnants).plus(w.Pelle.remnantsGain).eq(forecast.nextRemnants)||!D(w.Pelle.nextRealityShardGain).eq(forecast.nextRate))return false;\n const S=w.GameSaveSerializer;\n if(typeof S.serialize!=='function'||typeof S.deserialize!=='function')return false;\n const raw=S.serialize(p),decoded=S.deserialize(raw);\n if(typeof raw!=='string'||!raw.startsWith('AntimatterDimensionsEndgameSavefileFormatAAB')||!raw.endsWith('EndOfSavefile')||!decoded||key(decoded)!==cycle||S.serialize(decoded)!==raw)throw Error('\uc544\ub9c8\uac9f\ub3c8 \uc804 \ubc31\uc5c5 \ubb34\uacb0\uc131 \ud655\uc778 \uc2e4\ud328');\n localStorage.setItem(shardBackupKey(),raw);\n if(localStorage.getItem(shardBackupKey())!==raw)throw Error('\uc544\ub9c8\uac9f\ub3c8 \uc804 \ubc31\uc5c5 \uc800\uc7a5 \uc2e4\ud328');\n const j={cycle,status:'pending',at:now,deadline:Math.min(now+600000,post.at+1800000),target:target.id,...snap,\n oldRemnants:forecast.remnants,nextRemnants:forecast.nextRemnants,nextRate:forecast.nextRate,minBuys:4,\n beforeAM:String(am()),beforeIP:String(w.Currency.infinityPoints.value),beforeEP:String(w.Currency.eternityPoints.value)};\n if(!saveGrowth('post',post))throw Error('\uc544\ub9c8\uac9f\ub3c8 \uc804 \ubaa9\ud45c \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n writeShardJournal(j);record('post_beu_shard_reset_requested',{target:target.id,forecast,beforeAM:j.beforeAM,deadline:j.deadline});\n // Normal UI reset, no direct resource writes. Pending intent blocks a second execution even after reload.\n w.Pelle.armageddon(true);\n if(!shardPreserved(w,p,j,true)||w.isEndgameAvailable?.()!==true)throw Error('\uc544\ub9c8\uac9f\ub3c8 \ud6c4 \ubcf4\uc874 \uac80\uc99d \uc2e4\ud328 \u00b7 \uc790\ub3d9 \uc7ac\ud638\ucd9c \ucc28\ub2e8');\n j.status='recovering';writeShardJournal(j);record('post_beu_shard_reset_confirmed',{target:j.target,remnants:String(w.Pelle.cel.remnants),rate:String(w.Pelle.realityShardGainPerSecond),AM:String(am())});\n return true;\n}\nfunction shardRecoveryState(w,p,now){\n let j=readShardJournal();if(!j)return null;\n if(j.status==='complete'){\n   const v=secondLevels(p);if(!v||j.beu.some((n,i)=>v[i]<n)||!shardPreserved(w,p,{...j,beu:v})||w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount<j.rsLevel+j.minBuys)throw Error('\uc644\ub8cc\ub41c \ud604\uc2e4 \ud30c\ud3b8 \ubcf5\uad6c \uae30\ub85d\uacfc \uc138\uc774\ube0c \ubd88\uc77c\uce58');\n   return null;\n }\n // A pending intent is never executed again. Reconcile only a matching post-reset state.\n if(!shardPreserved(w,p,j)||w.isEndgameAvailable?.()!==true||!supplementalSafe(w,p))throw Error('\uc544\ub9c8\uac9f\ub3c8 \ubcf5\uad6c \uc0c1\ud0dc \ud655\uc778 \ud544\uc694 \u00b7 \uc790\ub3d9 \uc7ac\ud638\ucd9c \ucc28\ub2e8');\n if(j.status==='pending'){j.status='recovering';writeShardJournal(j);record('post_beu_shard_reset_reconciled',{target:j.target});}\n const gate=w.DC?.E9E15,C=w.Currency,u=w.GalaxyGeneratorUpgrades?.RSMult;\n const reward=gate!=null&&am().gte(gate)&&D(p.antimatter).gte(gate);\n if(now>=j.at&&reward&&u?.boughtAmount>=j.rsLevel+j.minBuys&&D(C.infinityPoints.value).gte('1e100')&&D(C.eternityPoints.value).gte('1e100')&&D(C.dilatedTime.value).gte('1e100')){\n   j.status='complete';writeShardJournal(j);record('post_beu_shard_recovered',{target:j.target,elapsedMs:now-j.at,AM:String(am()),IP:String(C.infinityPoints.value),EP:String(C.eternityPoints.value),RS:String(C.realityShards.value),RSMult:u.boughtAmount,remnants:String(w.Pelle.cel.remnants)});\n   // Clear stale pre-reset slope on the next post tick (including reload).\n   return {done:true};\n }\n if(now<j.at||now>=j.deadline)throw Error('\uc544\ub9c8\uac9f\ub3c8 \ubcf4\uc0c1/\uc131\uc7a5 \ubcf5\uad6c \uc81c\ud55c \ucd08\uacfc \u00b7 \uc790\ub3d9 \ucd08\uae30\ud654 \ucc28\ub2e8 \u00b7 \uc774\uc804 \uc138\uc774\ube0c \ubcf4\uc874');\n return {done:false};\n}\n// At ee30, permanent removal of the x2 IP cap can help subsequent IP growth.\nfunction secondIPUncap(w,p,target){\n const c=post.secondChain,u=w.BreakEternityUpgrade?.doubleIPUncap,gate=w.DC?.E9E15;\n if(target.series===2&&target.id<5||!u||u.isBought===true||u.isRebuyable!==false||u.currency!==w.Currency?.antimatter||typeof p.breakEternityUpgrades?.has!=='function'||p.breakEternityUpgrades.has('doubleIPUncap')||u.cost==null||gate==null||!D(u.cost).eq('ee30')||u.canBeBought!==true||!am().gte(u.cost)||!am().gte(gate)||!secondMatches(w,p,c.expected))return false;\n c.oncePending=true;if(!saveGrowth('post',post))throw Error('\uc99d\uac00\ud55c \ubb34\ud55c \uad6c\ub9e4 \uc804 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n const before=am();\n if(u.purchase()!==true||u.isBought!==true||!p.breakEternityUpgrades.has('doubleIPUncap')||!secondMatches(w,p,c.expected)||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('\uc99d\uac00\ud55c \ubb34\ud55c \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328');\n c.oncePending=false;c.onceExpected=true;c.trend=null;\n if(!saveGrowth('post',post))throw Error('\uc99d\uac00\ud55c \ubb34\ud55c \uad6c\ub9e4 \uc644\ub8cc \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n record('post_beu_ipuncap_acquired',{AM:String(am()),cost:'ee30'});return true;\n}\nfunction postBEUSecond(w,p,now,target){\n const u=w.BreakEternityUpgrade?.[target.key], gate=w.DC?.E9E15;\n if(!u||u.boughtAmount!==(target.before)||p.breakEternityRebuyables?.[target.id]!== (target.before)||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<1||w.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==p.breakEternityRebuyables[5])return 'fallback';\n if(!Number.isSafeInteger(p.breakEternityRebuyables?.[6])||p.breakEternityRebuyables[6]<1||w.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==p.breakEternityRebuyables[6])return 'fallback';\n if(!Number.isSafeInteger(p.breakEternityRebuyables?.[7])||p.breakEternityRebuyables[7]<1||w.BreakEternityUpgrade?.epMultiplierDelay?.boughtAmount!==p.breakEternityRebuyables[7])return 'fallback';\n if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';\n if(p!==ref||key(p)!==cycle||!safeNormal(p)||w.Pelle?.isDoomed!==true||p.break2!==true||\n p.dilation?.active!==true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||\n w.AutomatorBackend?.isOn!==false||w.Autobuyer?.endgame?.isActive===true||\n p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true||\n !['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>w[k]?.isRunning===false))return 'fallback';\n if(gate==null||u.isRebuyable!==true||typeof u.purchase!=='function'||u.cost==null||\n !D(u.cost).eq(D(target.cost))||!D(u.cost).gt(gate)||!am().gte(gate)||!D(p.antimatter).gte(gate))return 'fallback';\n if(secondIPUncap(w,p,target))return 'pursuing';\n if(u.canBeBought===true&&am().gte(u.cost)){\n   post.secondChain.pending={slot:target.id,level:target.level};\n   if(!saveGrowth('post',post))throw Error('2\ud68c\ucc28 \uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \uc804 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   const before=am(),ok=u.purchase();\n   if(ok!==true||u.boughtAmount!==(target.level)||p.breakEternityRebuyables?.[target.id]!== (target.level)||!am().eq(before)||!D(p.antimatter).gte(gate))throw Error('2\ud68c\ucc28 \uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328 \u00b7 \uc790\ub3d9 \uc7ac\uc2dc\ub3c4 \ucc28\ub2e8');\n   {\n     const expected=post.secondChain.expected.slice();expected[target.id]=target.level;\n     if(!secondMatches(w,p,expected))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \ud6c4 \uae30\uc874 \uc5c5\uadf8\ub808\uc774\ub4dc \ubcf4\uc874 \uc2e4\ud328');\n     if(post.secondChain.acquired>=14)throw Error('2\ud68c\ucc28 \uad6c\ub9e4 \ud69f\uc218 \uae30\ub85d \uc190\uc0c1');post.secondChain.expected=expected;post.secondChain.acquired++;post.secondChain.pending=null;post.secondChain.trend=null;\n     if(!saveGrowth('post',post))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uad6c\ub9e4 \uc644\ub8cc \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   }\n   record('post_beu_'+(target.event)+'_acquired',{level:target.level,AM:String(am()),elapsedMs:now-post.at});\n   return 'acquired';\n }\n const G=w.GalaxyGenerator;\n if(w.Pelle.hasGalaxyGenerator!==true||G?.isCapped!==false||G.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||!w.GalaxyGeneratorUpgrades)return 'fallback';\n const curr=logLinear(am()),goal=logLinear(u.cost);\n if(curr==null||goal==null||!Number.isFinite(now-post.at)||now<post.at)return 'fallback';\n const t=post.secondChain.trend?.id===target.id?post.secondChain.trend:(post.secondChain.trend={id:target.id,at:now,base:curr,last:curr,flat:0});\n const sj=readShardJournal();if(sj?.status==='complete'&&t.shardRecovered!==true){t.at=now;t.base=curr;t.last=curr;t.flat=0;t.gg=secondGeneratorSample(w,now);t.shardRecovered=true;}\n if(t.stopped===true||now-post.at>=1800000)return 'fallback';\n if(t.gg==null&&t.at===now)t.gg=secondGeneratorSample(w,now);\n if(!saveGrowth('post',post))throw Error('2\ud68c\ucc28 \uc5f0\uc18d \ubaa9\ud45c \uc131\uc7a5 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n const counts={},currencyKeys={antimatterMult:'antimatter',IPMult:'infinityPoints',EPMult:'eternityPoints',additive:'galaxyGeneratorGalaxies',multiplicative:'galaxyGeneratorGalaxies'};\n for(const k of POST_BEU15_KEYS){\n   const x=w.GalaxyGeneratorUpgrades[k],expectedCurrency=w.Currency?.[currencyKeys[k]];\n   if(!x||!expectedCurrency||x.currency!==expectedCurrency||typeof x.purchase!=='function'||x.isAvailableForPurchase===false||x.isCapped===true)continue;\n   for(let j=0;j<12&&x.canBeBought===true&&u.canBeBought!==true;j++){\n     const before=x.boughtAmount,cost=x.cost,funds=x.currency?.value;\n     if(!Number.isSafeInteger(before)||before<0||cost==null||funds==null||!D(cost).gt(0)||!D(funds).gte(cost))break;\n     if(k==='antimatterMult'&&!am().sub(cost).gte(gate))break;\n     if(x.purchase(false)!==true||x.boughtAmount!==before+1||!am().gte(gate)||!D(p.antimatter).gte(gate))throw Error('2\ud68c\ucc28 \uc5f0\uc18d \ubaa9\ud45c \uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328: '+k);\n     counts[k]=(counts[k]||0)+1;\n   }\n }\n const extra=u.canBeBought===true?{}:supplementalPostGrowth(w,p);\n const after=logLinear(am());\n if(after==null)throw Error('2\ud68c\ucc28 \uc5f0\uc18d \ubaa9\ud45c \uc131\uc7a5 \uc218\uce58 \ud655\uc778 \uc2e4\ud328');\n if(Object.keys(counts).length){\n   record('post_beu_'+(target.event)+'_generator',{counts,AM:String(am())});\n   // A purchase changes the growth regime; do not extrapolate across it.\n   t.at=now;t.base=after;t.last=after;t.flat=0;t.gg=secondGeneratorSample(w,now);\n }else if(extra.tesseract||extra.RSMult){\n   t.at=now;t.base=after;t.last=after;t.flat=0;t.gg=secondGeneratorSample(w,now);\n }else if(now-t.at>=30000){\n   // AM is layered: report a local log-log slope, never use extrapolation alone to terminate.\n   const a=Math.log10(t.base),b=Math.log10(after),g=Math.log10(goal);\n   const eta=b>a?Math.max(0,(g-b)*(now-t.at)/(b-a)):null;\n   const oldEta=estimateGrowth(t.base,after,goal,now-t.at);\n   t.flat=after<=t.last?t.flat+1:0;\n   record('post_beu_'+(target.event)+'_growth',{AM:String(am()),etaMs:eta,legacyEtaMs:oldEta,flat:t.flat,etaAdvisory:true,remainingMs:Math.max(0,1800000-(now-post.at))});\n   const currentGG=secondGeneratorSample(w,now),oldGG=t.gg;\n   t.at=now;t.base=after;t.last=after;t.gg=currentGG;\n   if(t.flat>=1&&now-post.at<=900000&&!sj){const f=lateShardForecast(w,p);if(f&&startLateShardRecovery(w,p,now,target,f))return 'pursuing';}\n   if(t.flat>=3){\n     const remaining=1800000-(now-post.at),wait=secondGeneratorWait(w,oldGG,currentGG,remaining);\n     if(t.shardForecastRecorded!==true){const forecast=lateShardForecast(w,p);if(forecast){record('post_beu_second_shard_forecast',{target:target.id,...forecast});t.shardForecastRecorded=true;}}\n     if(wait){record('post_beu_second_wait_generator',{target:target.id,flat:t.flat,...wait});}\n     else{t.stopped=true;if(!saveGrowth('post',post))throw Error('2\ud68c\ucc28 \uc5f0\uc18d \ubaa9\ud45c \uc911\ub2e8 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');return 'fallback';}\n   }\n }\n if(!saveGrowth('post',post))throw Error('2\ud68c\ucc28 \uc5f0\uc18d \ubaa9\ud45c \uc131\uc7a5 \uacb0\uacfc \uc800\uc7a5 \uc2e4\ud328');\n return 'pursuing';\n}\n// Four second-level upgrades, retaining the complete ten-level BEU vector.\nfunction secondLevels(p){\n const a=p?.breakEternityRebuyables;\n if(!Array.isArray(a)||a.length<10||!Array.from({length:10},(_,i)=>i).every(i=>Number.isSafeInteger(a[i])&&a[i]>=1&&a[i]<=10)||a[0]<2)return null;\n return a.slice(0,10);\n}\nfunction secondTargetFromLevels(v){\n if(!Array.isArray(v)||v.length!==10||!secondLevels({breakEternityRebuyables:v}))return null;\n const goals=[\n {id:1,key:'infinityDimensionPow',cost:'ee26',label:'\ubb34\ud55c \uac70\ub4ed\uc81c\uacf1 2\ud68c\ucc28',event:'id2'},\n {id:2,key:'timeDimensionPow',cost:'ee27',label:'\uc2dc\uac04 \uac70\ub4ed\uc81c\uacf1 2\ud68c\ucc28',event:'td2'},\n {id:3,key:'replicantiIntervalPow',cost:'ee28',label:'\ubcf5\uc81c \uac70\ub4ed\uc81c\uacf1 2\ud68c\ucc28',event:'rep2'},\n {id:4,key:'tachyonParticlePow',cost:'ee29',label:'\ud33d\ucc3d \uac70\ub4ed\uc81c\uacf1 2\ud68c\ucc28',event:'tp2'},\n {id:5,key:'galaxyScaleDelay',cost:'ee30',label:'\uc740\ud558\uc758 \ud6a8\ub825 2\ud68c\ucc28',event:'ggdelay2'},\n {id:6,key:'infinityPowerConversion',cost:'ee31',label:'\ud798\uc758 \ucd95\uc801 2\ud68c\ucc28',event:'power2'},\n {id:7,key:'epMultiplierDelay',cost:'ee32',label:'\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 2\ud68c\ucc28',event:'epdelay2'},\n {id:8,key:'replicantiGalaxyPower',cost:'ee33',label:'\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 2\ud68c\ucc28',event:'rg2'},\n {id:9,key:'dilatedTimeMultiplier',cost:'ee34',label:'\uacf1\uc148 \uc99d\ud3ed 2\ud68c\ucc28',event:'dt2'}\n ];\n const t=goals.find(x=>v[x.id]===1);\n if(t)return {...t,before:1,level:2,slot:t.id,series:2};\n if(!v.every(n=>n>=2))return null;\n const third=[{id:0,key:'antimatterDimensionPow',cost:'ee35',label:'\ubc18\ubb3c\uc9c8 \uac70\ub4ed\uc81c\uacf1 3\ud68c\ucc28',event:'ad3'},...goals.slice(0,4).map((g,i)=>({...g,cost:'ee'+(36+i),label:g.label.replace('2\ud68c\ucc28','3\ud68c\ucc28'),event:g.event.replace('2','3')}))];\n const next=third.find(g=>v[g.id]===2);\n return next?{...next,before:2,level:3,slot:next.id,series:3}:null;\n}\nfunction secondTarget(p){return secondTargetFromLevels(secondLevels(p));}\nfunction secondMatches(w,p,v){\n const a=secondLevels(p),keys=['antimatterDimensionPow','infinityDimensionPow','timeDimensionPow','replicantiIntervalPow','tachyonParticlePow','galaxyScaleDelay','infinityPowerConversion','epMultiplierDelay','replicantiGalaxyPower','dilatedTimeMultiplier'];\n return a!=null&&Array.isArray(v)&&v.length===10&&Array.from({length:10},(_,i)=>i).every(i=>Number.isSafeInteger(v[i])&&v[i]>=1&&v[i]<=10&&a[i]===v[i]&&w.BreakEternityUpgrade?.[keys[i]]?.boughtAmount===v[i]);\n}\nfunction secondCheckpoint(w,p){\n const v=secondLevels(p);\n if(!post.secondChain){\n   if(!v||!secondTarget(p))return null;\n   if(!secondMatches(w,p,v))throw Error('2\ud68c\ucc28 \ubaa9\ud45c API\uc640 \uc138\uc774\ube0c \ubd88\uc77c\uce58');\n   post.secondChain={expected:v,acquired:0,trend:null,pending:null};\n   if(!saveGrowth('post',post))throw Error('2\ud68c\ucc28 \ubaa9\ud45c \uc2dc\uc791 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n }\n const c=post.secondChain;\n if(!c||!Array.isArray(c.expected)||c.expected.length!==10||!secondLevels({breakEternityRebuyables:c.expected})||!Number.isSafeInteger(c.acquired)||c.acquired<0||c.acquired>14)throw Error('2\ud68c\ucc28 \ubaa9\ud45c \uae30\ub85d \uc190\uc0c1');\n if(c.oncePending===true||c.onceExpected===true){\n   const u=w.BreakEternityUpgrade?.doubleIPUncap,actual=p.breakEternityUpgrades?.has?.('doubleIPUncap');\n   if(typeof actual!=='boolean'||u?.isBought!==actual||c.onceExpected===true&&!actual)throw Error('\uc99d\uac00\ud55c \ubb34\ud55c \uad6c\ub9e4 \ubcf4\uc874 \uae30\ub85d \ubd88\uc77c\uce58');\n   if(c.oncePending===true){c.oncePending=false;c.onceExpected=actual;if(!saveGrowth('post',post))throw Error('\uc99d\uac00\ud55c \ubb34\ud55c \ubcf5\uad6c \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');}\n }\n const t=secondTargetFromLevels(c.expected);\n if(c.trend!=null&&(!t||t.id!==c.trend.id||!Number.isFinite(c.trend.at)||!Number.isFinite(c.trend.base)||!Number.isFinite(c.trend.last)||!Number.isSafeInteger(c.trend.flat)||c.trend.flat<0||c.trend.at<post.at))throw Error('2\ud68c\ucc28 \ubaa9\ud45c \uc131\uc7a5 \uae30\ub85d \uc190\uc0c1');\n if(c.pending!=null){\n   const q=c.pending,old=c.expected,after=old.slice();\n   if(!t||q.slot!==t.id||q.level!==t.level||old[q.slot]!==t.before)throw Error('2\ud68c\ucc28 \ubaa9\ud45c \uad6c\ub9e4 \uc21c\uc11c \uae30\ub85d \ubd88\uc77c\uce58');\n   after[q.slot]=t.level;\n   if(secondMatches(w,p,after)){\n     if(c.acquired>=14)throw Error('2\ud68c\ucc28 \uad6c\ub9e4 \ud69f\uc218 \uae30\ub85d \uc190\uc0c1');\n     c.expected=after;c.acquired++;c.trend=null;record('post_beu_second_reconciled',{slot:q.slot,level:q.level});\n   }else if(!secondMatches(w,p,old))throw Error('2\ud68c\ucc28 \ubaa9\ud45c \uad6c\ub9e4 \ubcf5\uad6c \uc0c1\ud0dc \ubd88\uc77c\uce58');\n   c.pending=null;\n   if(!saveGrowth('post',post))throw Error('2\ud68c\ucc28 \ubaa9\ud45c \ubcf5\uad6c \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n }\n if(!secondMatches(w,p,c.expected))throw Error('2\ud68c\ucc28 \ubaa9\ud45c \ubcf4\uc874 \uae30\ub85d\uacfc \uc138\uc774\ube0c \ubd88\uc77c\uce58');\n return c;\n}\nfunction postSecondChain(w,p,now){\n const c=secondCheckpoint(w,p);\n if(!c)return 'inactive';\n const target=secondTarget(p);\n if(!target)return 'complete';\n if(!Number.isFinite(now-post.at)||now<post.at||now-post.at>=1800000)return 'fallback';\n const result=postBEUSecond(w,p,now,target);\n if(result==='acquired'){\n   c.trend=null;\n   if(!saveGrowth('post',post))throw Error('2\ud68c\ucc28 \ubaa9\ud45c \uc9c4\ud589 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   return secondTarget(p)?'pursuing':'complete';\n }\n return result;\n}\n// Isolated development route. The pre-existing reset fault remains active and durable.\nconst EE35_LOW_REWARD='\uc601\uad6c \uc131\uc7a5 \ubc0f \uc2e4\uc9c8 CP\u00b7DP \uc99d\uac00 \uc5c6\uc74c \u00b7 \uc800\ubcf4\uc0c1 \ubc18\ubcf5 \ucd08\uae30\ud654 \ucc28\ub2e8';\nconst EE35_PROTECT_STOP='AD-DEV-ee35-protected-stop-v1';\nlet ee35ProtectedFailure=null;\n// Report only reload safety. This does not release the general-entry lock.\nfunction ee35UpdateHoldHealthy(w,p,fault){\n const cycleNow=key(p),r=readResetJournal(),count=Number(p.endgames);\n const g=w.GameStorage;\n return fault?.cycle===cycleNow&&fault.message===EE35_LOW_REWARD&&\n   w.Pelle?.isDoomed===true&&w.Autobuyer?.endgame?.isActive===false&&\n   Number.isSafeInteger(count)&&count>=400&&g?.saves?.[g.currentSlot]===p&&\n   r?.status==='confirmed'&&Number.isSafeInteger(r.before)&&r.before>=0&&\n   r.before<count&&r.after===count&&r.cycle===resetOrigin(cycleNow)+':'+r.before;\n}\nfunction ee35ProtectedContext(w,p){\n if(integrated.paused||integrated.error!==EE35_LOW_REWARD||w.player!==p||p!==ref||key(p)!==cycle||\n    !supplementalSafe(w,p)||w.Autobuyer?.endgame?.isActive!==false||\n    w.GameStorage?.saves?.[w.GameStorage.currentSlot]!==p)return null;\n const fault=localStorage.getItem('AD-Integrated-v4-fault'),reset=localStorage.getItem(RESET_JOURNAL);\n if(!fault||!reset)return null;\n const f=JSON.parse(fault),r=readResetJournal();\n if(f?.message!==EE35_LOW_REWARD||f.cycle!==cycle||r?.status!=='confirmed'||\n    !Number.isSafeInteger(r.before)||r.before<0||!Number.isSafeInteger(r.after)||r.after<400||r.after<=r.before||\n    String(r.after)!==String(p.endgames)||r.cycle===cycle||resetOrigin(r.cycle)!==resetOrigin(cycle)||\n    r.cycle!==resetOrigin(cycle)+':'+r.before)return null;\n return {fault,reset};\n}\nfunction ee35ProtectedTick(w,p){\n integrated.resetReady=false;\n if(integrated.error!==EE35_LOW_REWARD)return;\n if(w.__AD_RECOVERY_PROTECTED_ACTIVATION_PENDING__!==undefined){\n   lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 \uc2e0\uaddc \ubc84\uc804 \ub4f1\ub85d \ud655\uc778 \ub300\uae30';\n   return;\n }\n try{\n   const held=localStorage.getItem(EE35_PROTECT_STOP);\n   if(held){\n     const h=JSON.parse(held);\n     if(!h||typeof h.cycle!=='string'||typeof h.reason!=='string')throw Error('\uc131\uc7a5 \uc911\uc9c0 \uae30\ub85d \ud655\uc778 \ud544\uc694');\n     if(h.cycle===cycle)ee35ProtectedFailure={cycle,reason:h.reason};\n   }\n   if(ee35ProtectedFailure?.cycle===cycle){lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 \uc131\uc7a5 \uc911\uc9c0: '+ee35ProtectedFailure.reason;return;}\n   const initial=ee35ProtectedContext(w,p);\n   if(!initial){lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 \uc131\uc7a5 \uc870\uac74 \ubbf8\ud655\uc778';return;}\n   const sameGuard=()=>{const c=ee35ProtectedContext(w,p);return !!c&&c.fault===initial.fault&&c.reset===initial.reset;};\n   if(ee35Tick(w,p,Date.now(),sameGuard)!==true){lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 \ub300\uc0c1 \uc138\uc774\ube0c \uc544\ub2d8';return;}\n   lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 '+lastGrowth.replace(/^\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 /,'');\n }catch(e){\n   const reason=String(e?.message??e).slice(0,140);\n   ee35ProtectedFailure={cycle,reason};\n   try{localStorage.setItem(EE35_PROTECT_STOP,JSON.stringify(ee35ProtectedFailure));}catch(_){/* retain original reset fault regardless */}\n   lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 \uc131\uc7a5 \uc911\uc9c0: '+reason;\n }\n}\n\n// Separate pre-purchase intent. Never use this as proof that a purchase completed.\nlet ee35FenceDB=null;\nlet ee35FenceState=null;\nfunction ee35Fence(w,p,target){\n const slot=w.GameStorage.currentSlot;\n if(!Number.isSafeInteger(slot)||slot<0||slot>2||w.GameStorage.saves?.[slot]!==p)throw Error('ee35 \uad6c\ub9e4 \uc758\ub3c4 \uc2ac\ub86f \ud655\uc778 \uc2e4\ud328');\n if(!target||typeof target.key!=='string'||!Number.isSafeInteger(target.level))throw Error('\uad6c\ub9e4 \uc758\ub3c4 \ubaa9\ud45c \ud655\uc778 \uc2e4\ud328');\n const tag=target.key+':'+target.level,id=JSON.stringify([cycle,slot,tag]);\n if(ee35FenceState?.id===id)return ee35FenceState;\n const s={id,tag,phase:'read',fresh:false};ee35FenceState=s;\n try{\n  if(!ee35FenceDB)ee35FenceDB=new Promise((resolve,reject)=>{\n   const q=w.indexedDB.open('AD-safe-growth-intent-v2',1);\n   q.onupgradeneeded=()=>q.result.createObjectStore('purchases');\n   q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();resolve(q.result);};\n   q.onerror=q.onblocked=()=>reject(Error('ee35 \uad6c\ub9e4 \uc758\ub3c4 \uc800\uc7a5\uc18c \uc811\uadfc \uc2e4\ud328'));\n  });\n  ee35FenceDB.then(db=>{\n   s.db=db;\n   const tx=db.transaction('purchases','readonly'),q=tx.objectStore('purchases').get(id);\n   tx.oncomplete=()=>{s.phase=q.result===undefined?'clear':q.result?.id===id&&q.result?.target===tag?'armed':'error';};\n   tx.onabort=tx.onerror=()=>{s.phase='error';};\n  }).catch(()=>{s.phase='error';});\n }catch(e){s.phase='error';}\n return s;\n}\nfunction ee35AuthorizeOnce(s){\n if(s.phase==='clear'){\n   s.phase='writing';\n   try{\n    const tx=s.db.transaction('purchases','readwrite',{durability:'strict'});\n    if(tx.durability!=='strict'){tx.abort();throw Error('ee35 \uad6c\ub9e4 \uc758\ub3c4\uc758 \uc5c4\uaca9 \uc800\uc7a5 \ubbf8\uc9c0\uc6d0');}\n    tx.oncomplete=()=>{s.phase='armed';s.fresh=true;};\n    tx.onabort=tx.onerror=()=>{s.phase='error';s.fresh=false;};\n    tx.objectStore('purchases').add({id:s.id,target:s.tag},s.id);\n   }catch(e){s.phase='error';throw e;}\n   return false;\n }\n if(s.phase==='error')throw Error('ee35 \uad6c\ub9e4 \uc758\ub3c4 \uc800\uc7a5 \ud655\uc778 \uc2e4\ud328');\n if(s.phase!=='armed'||!s.fresh)return false;\n s.fresh=false;\n return true;\n}\n\n// Persistent growth and confirmed milestone purchases are separate.\n// Neither lane can invoke Endgame entry, Armageddon or a Reality Shard purchase.\nconst EE35_KEY='AD-safe-growth-v2';\nfunction growthKey(p,slot){\n return EE35_KEY+':'+JSON.stringify([key(p),slot]);\n}\nlet ee35ReadCache=null;\nfunction growthSavedLevels(w,p,lv,wallet,minimum=null){\n try{\n   const g=w.GameStorage,serializer=w.GameSaveSerializer,slot=g.currentSlot;\n   if(!Number.isSafeInteger(slot)||slot<0||slot>2||g.saves?.[slot]!==p||typeof g.localStorageKey!=='string')return false;\n   const raw=localStorage.getItem(g.localStorageKey);\n   if(typeof raw!=='string'||!raw)return false;\n   if(ee35ReadCache?.raw!==raw||ee35ReadCache?.serializer!==serializer)\n     ee35ReadCache={raw,serializer,root:serializer.deserialize(raw)};\n   const root=ee35ReadCache.root,disk=root?.saves?.[slot];\n   return root?.current===slot&&!!disk&&key(disk)===key(p)&&lv?.length===10&&Array.isArray(disk.breakEternityRebuyables)&&\n     lv.every((v,i)=>v===disk.breakEternityRebuyables[i])&&(minimum===null||D(disk.antimatter).gte(minimum))&&\n     disk.endgame?.celestialPoints!=null&&disk.endgame?.doomedParticles!=null&&String(D(disk.endgame.celestialPoints))===wallet[0]&&String(D(disk.endgame.doomedParticles))===wallet[1];\n }catch(_){return false;}\n}\nfunction growthStore(key,j){\n const raw=JSON.stringify(j);localStorage.setItem(key,raw);\n if(localStorage.getItem(key)!==raw)throw Error('\uc131\uc7a5 \uae30\ub85d \uc800\uc7a5 \ud655\uc778 \uc2e4\ud328');\n}\nfunction ee35NativeSave(w,p,now){\n const s=w.GameStorage;\n if(s.canSave()!==true)throw Error('ee35 \uac8c\uc784 \uc800\uc7a5 \ubd88\uac00');\n const live=p.breakEternityRebuyables.slice(0,10),slot=s.currentSlot,serializer=w.GameSaveSerializer;\n if(!Number.isInteger(slot)||slot<0||slot>2||s.saves?.[slot]!==p||typeof serializer?.serialize!=='function')throw Error('ee35 \ud65c\uc131 \uac8c\uc784 \uc2ac\ub86f \ubd88\uc77c\uce58');\n s.save(true);\n if(s.currentSlot!==slot||s.saves?.[slot]!==p)throw Error('ee35 \uc800\uc7a5 \uc911 \uc2ac\ub86f \ubcc0\uacbd');\n const raw=localStorage.getItem(s.localStorageKey);\n const expected=serializer.serialize({current:slot,saves:s.saves});\n // Matching AM/BEU is insufficient: an old slot may lack the generator purchases.\n if(typeof raw!=='string'||raw!==expected)throw Error('ee35 \uac8c\uc784 \uc800\uc7a5 \ud655\uc778 \uc2e4\ud328 \u00b7 \uc804\uccb4 \uc2ac\ub86f \ubd88\uc77c\uce58');\n const root=serializer.deserialize(raw),d=root?.saves?.[slot];\n if(root?.current!==slot||!d||key(d)!==cycle||!Number.isSafeInteger(d.lastUpdate)||d.lastUpdate!==p.lastUpdate||d.lastUpdate<now-5000||d.lastUpdate>Date.now()||\n   !live.every((v,i)=>v===d.breakEternityRebuyables?.[i])||!D(d.antimatter).eq(am()))throw Error('ee35 \uac8c\uc784 \uc800\uc7a5 \ud655\uc778 \uc2e4\ud328');\n}\nfunction growthAuthorize(intent){\n try{return ee35AuthorizeOnce(intent);}\n catch(_){intent.phase='error';return false;}\n}\nfunction ee35Tick(w,p,now,protectedGuard=null){\n const lv=secondLevels(p);\n if(!protectedGuard&&(!lv||lv.some(n=>n<2)))return null;\n if(!lv||!secondMatches(w,p,lv))throw Error('\uc131\uc7a5 \ub808\ubca8 \uac80\uc99d \uc2e4\ud328');\n const endgames=String(p.endgames),slot=w.GameStorage?.currentSlot;\n let shardMultiplier=w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount;\n const wallet=[String(w.Currency.celestialPoints.value),String(w.Currency.doomedParticles.value)];\n const guard=()=>{\n   if(p!==ref||key(p)!==cycle||(protectedGuard?!protectedGuard():Boolean(integrated.error))||integrated.paused||\n      !supplementalSafe(w,p)||p.break2!==true||w.Autobuyer?.endgame?.isActive!==false||\n      w.GalaxyGenerator?.isCapped!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5||\n      !Number.isSafeInteger(shardMultiplier)||shardMultiplier<0||w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount!==shardMultiplier||readShardJournal()||\n      !Number.isSafeInteger(slot)||slot<0||slot>2||w.GameStorage?.currentSlot!==slot||w.GameStorage?.saves?.[slot]!==p||\n      String(p.endgames)!==endgames||String(w.Currency.celestialPoints.value)!==wallet[0]||\n      String(w.Currency.doomedParticles.value)!==wallet[1]||!w.DC?.E9E15||!am().gte(w.DC.E9E15)||!D(p.antimatter).gte(w.DC.E9E15))\n       throw Error('\uc548\uc804 \uc131\uc7a5 \ubcf4\ud638 \uc870\uac74 \ubbf8\ucda9\uc871');\n };\n guard();\n if(!Number.isSafeInteger(now)||now<0)throw Error('\uc131\uc7a5 \uc2dc\uacc4 \ubd88\uc77c\uce58');\n if(w.GameStorage.canSave()!==true){lastGrowth='\uac8c\uc784 \uc800\uc7a5 \uac00\ub2a5 \uc0c1\ud0dc \ub300\uae30';return true;}\n // Legacy trial builds were not released. A previously interrupted marker must not be ignored.\n const legacy=localStorage.getItem('AD-DEV-ee35-v1');\n if(legacy){\n   const l=JSON.parse(legacy);\n   if(l?.cycle===cycle&&['setup','buy'].includes(l.phase))throw Error('\uc774\uc804 \ubc84\uc804 \ubbf8\uc644\ub8cc \uad6c\ub9e4 \uc0c1\ud0dc \ud655\uc778 \ud544\uc694');\n }\n const journalKey=growthKey(p,slot),raw=localStorage.getItem(journalKey);\n const quoteOffers=()=>{const q=armOpportunity(w,p,D);return (q?.offers??[]).map(t=>({...t,label:t.key}));};\n const pendingTarget=(levels,raw)=>{\n   if(!raw||!Number.isSafeInteger(raw.id)||raw.id<0||raw.id>=10||raw.key!==ARM_NATIVE_KEYS[raw.id]||\n      raw.before!==levels[raw.id]||raw.level!==raw.before+1||raw.level>10||\n      typeof raw.cost!=='string'||!D(raw.cost).eq('ee'+(15+raw.id+10*raw.before)))return null;\n   return raw;\n };\n const blocked=t=>Array.isArray(j?.blocked)?j.blocked.includes(t.key+':'+t.level):j?.blocked===t.key+':'+t.level;\n const block=t=>{const b=Array.isArray(j.blocked)?j.blocked:(j.blocked?[j.blocked]:[]);j.blocked=[...new Set([...b,t.key+':'+t.level])];};\n const targetFor=()=>quoteOffers().find(t=>t.affordable&&!blocked(t))??null;\n const token=t=>t.key+':'+t.level;\n const snapshotTarget=t=>({id:t.id,key:t.key,cost:t.cost,level:t.level,before:t.before});\n let j=raw===null?null:JSON.parse(raw);\n if(raw!==null&&(!j||j.v!==2||j.cycle!==cycle||j.slot!==slot||!['setup','run','buy'].includes(j.phase)||\n    ![j.last,j.res,j.gg,j.save].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=now&&n<=j.last)||\n    !Array.isArray(j.levels)||!secondLevels({breakEternityRebuyables:j.levels})||\n    JSON.stringify(j.wallet)!==JSON.stringify(wallet)))throw Error('\uc131\uc7a5 \uae30\ub85d \ub610\ub294 \uc138\uc774\ube0c \ubd88\uc77c\uce58');\n if(j?.phase==='setup')throw Error('\ucd08\uae30 \ubcf4\uac15 \uc800\uc7a5 \ubbf8\ud655\uc778 \u00b7 \uc911\ubcf5 \uad6c\ub9e4 \ucc28\ub2e8');\n if(j?.phase==='buy'){\n   const pending=pendingTarget(j.levels,j.pending);\n   if(!pending||JSON.stringify(j.pending)!==JSON.stringify(snapshotTarget(pending)))throw Error('\uad6c\ub9e4 \uae30\ub85d \uac80\uc99d \uc2e4\ud328');\n   const after=j.levels.slice();after[pending.id]=pending.level;\n   if(secondMatches(w,p,after)&&growthSavedLevels(w,p,after,wallet,w.DC.E9E15)){\n     j.levels=after;j.lastBought=pending.cost;\n   }else if(secondMatches(w,p,j.levels)&&growthSavedLevels(w,p,j.levels,wallet)){\n     // The native save is demonstrably still at the pre-purchase level.\n     // Park only that purchase, and keep growing through reversible actions.\n     block(pending);\n   }else{\n     lastGrowth=pending.cost+' \uad6c\ub9e4 \uacb0\uacfc \ubbf8\ud655\uc778 \u00b7 \uc800\uc7a5 \ud655\uc778 \ub300\uae30';\n     return true;\n   }\n   j.pending=null;j.phase='run';ee35FenceState=null;growthStore(journalKey,j);\n }\n if(j&&!secondMatches(w,p,j.levels)){\n   if(j.levels.some((v,i)=>lv[i]<v)||!growthSavedLevels(w,p,lv,wallet)){\n     lastGrowth='\ubcc0\uacbd\ub41c \uac15\ud654\uc758 \uc800\uc7a5 \ud655\uc778 \ub300\uae30';return true;\n   }\n   j.levels=lv;j.blocked=null;ee35FenceState=null;growthStore(journalKey,j);\n }\n if(j&&now-j.last<1000)return true;\n const U=w.GalaxyGeneratorUpgrades,C=w.Currency;\n const buy=(k,n,currency,budget=null)=>{\n   // The native purchase method is not a substitute for the UI unlock check.\n   if((k==='DTMult'||k==='remnantPow')&&\n      (w.EndgameMilestone?.fasterGalaxies?.isReached!==true||w.DivinityMilestone?.firstDivine?.isReached!==true||\n        (k==='remnantPow'&&w.DivinityMilestone?.divineDimensions?.isReached!==true)))return D(0);\n   const x=U[k];if(x?.isAvailableForPurchase===false)return D(0);\n   if(x?.currency!==currency||typeof x?.purchase!=='function')throw Error('ee35 \uc0dd\uc131\uae30 API \ubd88\uc77c\uce58: '+k);\n   let spent=D(0);\n   for(let z=0;z<n&&x.canBeBought===true;z++){\n     const v=x.boughtAmount,c=D(x.cost),available=D(currency.value);\n     if(!Number.isSafeInteger(v)||!c.gt(0)||!available.gte(c))throw Error('ee35 \uad6c\ub9e4 \uc804 \uc218\uce58 \ubd88\uc77c\uce58: '+k);\n     if(budget!==null&&spent.plus(c).gt(budget))break;\n     if(k==='antimatterMult'&&!available.sub(c).gte(w.DC.E9E15))break;\n     if(x.purchase(false)!==true||x.boughtAmount!==v+1)throw Error('ee35 \uc0dd\uc131\uae30 \uad6c\ub9e4 \uc2e4\ud328: '+k);\n     guard();spent=spent.plus(c);\n   }\n   return spent;\n };\n const resources=()=>{for(const [k,c] of [['EPMult','eternityPoints'],['IPMult','infinityPoints'],['antimatterMult','antimatter'],['DTMult','dilatedTime']])buy(k,12,C[c]);};\n const galaxies=(setup)=>{\n   const c=C.galaxyGeneratorGalaxies,budget=D(w.GalaxyGenerator.galaxies).times(0.01),n=setup?3:12;\n   const a=buy(setup?'additive':'multiplicative',n,c,budget);\n   buy(setup?'multiplicative':'additive',n,c,budget.sub(a));\n };\n if(!j){\n   // Do not initiate changes against a stale, missing or foreign native slot.\n   if(!growthSavedLevels(w,p,lv,wallet)){lastGrowth='\ud65c\uc131 \uc800\uc7a5 \uc2ac\ub86f \ud655\uc778 \ub300\uae30';return true;}\n   j={v:2,cycle,slot,phase:'setup',levels:lv,wallet,last:now,res:now,gg:now,save:now,pending:null,blocked:null,lastBought:null};\n   growthStore(journalKey,j);\n   const t=targetFor();\n   // If a milestone is already affordable, do not spend its antimatter on setup.\n   if(!t||!am().gte(t.cost))resources();\n   galaxies(true);buy('remnantPow',20,C.remnants,D(C.remnants.value).times(0.01));\n   guard();ee35NativeSave(w,p,now);j.phase='run';growthStore(journalKey,j);\n   lastGrowth='\uc548\uc804 \uc131\uc7a5 \u00b7 \ucd08\uae30 \ubcf4\uac15 \uc800\uc7a5';return true;\n }\n const t=targetFor();\n let purchaseStatus='\uad6c\ub9e4 \uac00\ub2a5 \uac15\ud654 \uc790\ub3d9 \uac80\ud1a0';\n if(t){\n   const u=w.BreakEternityUpgrade?.[t.key];\n   const native=u?.isRebuyable===true&&u.isAvailableForPurchase!==false&&typeof u?.purchase==='function'&&u.boughtAmount===t.before&&D(u.cost).eq(t.cost);\n   if(!native)purchaseStatus=t.cost+' \uad6c\ub9e4 \uc870\uac74 \ubbf8\ud655\uc778';\n   else if(blocked(t))purchaseStatus=t.cost+' \uc790\ub3d9 \uc7ac\uad6c\ub9e4 \ubcf4\ub958';\n   else if(u.canBeBought===true&&am().minus(t.cost).gte(w.DC.E9E15)){\n     const f=ee35Fence(w,p,t);\n     if(f.phase==='armed'&&!f.fresh){\n       block(t);ee35FenceState=null;growthStore(journalKey,j);\n       purchaseStatus=t.cost+' \uc790\ub3d9 \uc7ac\uad6c\ub9e4 \ubcf4\ub958';\n     }else if(f.phase==='error'){\n       purchaseStatus=t.cost+' \uad6c\ub9e4 \uc758\ub3c4 \uc800\uc7a5 \uc2e4\ud328 \u00b7 \uad6c\ub9e4\ub9cc \ubcf4\ub958';\n     }else if(growthAuthorize(f)){\n       guard();\n       const before=am(),after=lv.slice();after[t.id]=t.level;\n       j.phase='buy';j.pending=snapshotTarget(t);j.last=now;growthStore(journalKey,j);\n       try{\n         if(u.purchase()!==true||!am().eq(before.minus(t.cost))||!secondMatches(w,p,after))throw Error('\uac15\ud654 \uad6c\ub9e4 \uac80\uc99d \uc2e4\ud328');\n         guard();ee35NativeSave(w,p,now);\n         if(!growthSavedLevels(w,p,after,wallet,w.DC.E9E15))throw Error('\uac15\ud654 \uc800\uc7a5 \uac80\uc99d \uc2e4\ud328');\n       }catch(_){\n         lastGrowth=t.cost+' \uad6c\ub9e4\u00b7\uc800\uc7a5 \uacb0\uacfc \ubbf8\ud655\uc778 \u00b7 \uc7ac\uad6c\ub9e4 \ucc28\ub2e8';return true;\n       }\n       j.levels=after;j.phase='run';j.pending=null;j.lastBought=t.cost;j.save=now;\n       growthStore(journalKey,j);ee35FenceState=null;\n       // End this transaction only; the next tick selects a new verified goal.\n       const next=armOpportunity(w,p,D)?.target;\n       lastGrowth=t.cost+' \uad6c\ub9e4\u00b7\uc800\uc7a5 \uc644\ub8cc \u00b7 \uc548\uc804 \uc131\uc7a5 \uacc4\uc18d'+(next?' \u00b7 \ub2e4\uc74c '+next.cost:'');return true;\n     }else purchaseStatus=t.cost+(f.phase==='error'?' \uad6c\ub9e4 \uc758\ub3c4 \uc800\uc7a5 \uc2e4\ud328 \u00b7 \uad6c\ub9e4\ub9cc \ubcf4\ub958':' \uad6c\ub9e4 \uc758\ub3c4 \uc800\uc7a5 \ub300\uae30');\n   }else purchaseStatus='\ub2e4\uc74c \ubaa9\ud45c '+t.cost+' '+t.label;\n }\n const resDue=now-j.res>=5000,ggDue=now-j.gg>=30000,saveDue=now-j.save>=30000;\n j.last=now;if(resDue)j.res=now;if(ggDue)j.gg=now;if(saveDue)j.save=now;\n growthStore(journalKey,j);\n if(resDue){\n   if(t&&am().gte(t.cost)&&!blocked(t)) for(const [k,c] of [['EPMult','eternityPoints'],['IPMult','infinityPoints'],['DTMult','dilatedTime']])buy(k,12,C[c]);\n   else resources();\n }\n if(ggDue){\n   galaxies(false);\n   // The generator can unlock another entry without an Endgame transition.\n   buy('remnantPow',20,C.remnants,D(C.remnants.value).times(0.01));\n   const rs=C.realityShards,u=U.RSMult;\n   if(w.EndgameMilestone?.fasterGalaxies?.isReached===true&&u?.currency===rs&&\n      u?.isAvailableForPurchase!==false&&typeof u?.config?.effect==='function'&&supplementalRSAllowed(w,p)){\n     const initial=D(rs.value),budget=initial.times(0.01),floor=initial.times(0.99);\n     let spent=D(0);\n     for(let i=0;i<8&&u.canBeBought===true&&supplementalRSAllowed(w,p);i++){\n       const cost=D(u.cost),effect=D(u.config.effect(shardMultiplier)),next=D(u.config.effect(shardMultiplier+1));\n       if(!cost.gt(0)||!effect.gt(0)||!next.gte(effect.times(1.5))||\n          spent.plus(cost).gt(budget)||!D(rs.value).sub(cost).gte(floor))break;\n       const rate=D(w.GalaxyGenerator.gainPerSecond);\n       if(!rate.gt(0))break;\n       if(u.purchase(false)!==true||u.boughtAmount!==shardMultiplier+1||!D(rs.value).gte(floor)||\n          !D(w.GalaxyGenerator.gainPerSecond).gt(rate))throw Error('\ud604\uc2e4 \ud30c\ud3b8 \uac15\ud654 \uacb0\uacfc \uac80\uc99d \uc2e4\ud328');\n       shardMultiplier++;\n       spent=spent.plus(cost);guard();\n     }\n   }\n }\n supplementalPostGrowth(w,p,false);guard();\n if(!secondMatches(w,p,lv))throw Error('\uc131\uc7a5 \uc911 \uac15\ud654 \ub808\ubca8 \ubcc0\ub3d9');\n if(saveDue)ee35NativeSave(w,p,now);\n lastGrowth='\uc548\uc804 \uc131\uc7a5 \uacc4\uc18d \u00b7 '+(purchaseStatus||'\ub2e4\uc74c \uc790\ub3d9 \uad6c\ub9e4 \ubaa9\ud45c \uac80\uc99d \uc804');\n return true;\n}\n\nfunction postGrowth(w,log){const p=w.player;const route=ee35Tick(w,p,Date.now());if(route!==null)return route;if(!safeNormal(p)||!w.Pelle?.isDoomed)return false;if(!post){const saved=loadGrowth('post');post={at:saved?.at??Date.now(),last:0,done:saved?.done===true,beu16DecisionVersion:1,beuPowerDecisionVersion:1,beuEPDecisionVersion:1,beuRGDecisionVersion:1,chainDecisionVersion:1,chain:saved?.chain??null,secondDecisionVersion:1,secondChain:saved?.secondChain??null,beuRG:saved?.beuRG&&Number.isFinite(saved.beuRG.at)&&Number.isFinite(saved.beuRG.base)&&Number.isFinite(saved.beuRG.last)&&Number.isSafeInteger(saved.beuRG.flat)&&saved.beuRG.flat>=0?saved.beuRG:null,beuEP:saved?.beuEP&&Number.isFinite(saved.beuEP.at)&&Number.isFinite(saved.beuEP.base)&&Number.isFinite(saved.beuEP.last)&&Number.isSafeInteger(saved.beuEP.flat)&&saved.beuEP.flat>=0?saved.beuEP:null,beuPower:saved?.beuPower&&Number.isFinite(saved.beuPower.at)&&Number.isFinite(saved.beuPower.base)&&Number.isFinite(saved.beuPower.last)&&Number.isSafeInteger(saved.beuPower.flat)&&saved.beuPower.flat>=0?saved.beuPower:null,reason:saved?.reason??null,baseAt:Date.now(),base:logAM(am()),beu16:saved?.beu16&&Number.isFinite(saved.beu16.at)&&Number.isFinite(saved.beu16.base)&&Number.isFinite(saved.beu16.last)&&Number.isSafeInteger(saved.beu16.flat)&&saved.beu16.flat>=0?saved.beu16:null};if(post.done&&saved?.beu16DecisionVersion!==1&&saved?.beu16==null&&['rate_not_improving','time_limit','beu15_acquired_400_priority'].includes(saved?.reason)&&p.breakEternityRebuyables?.[4]===1&&p.breakEternityRebuyables?.[5]===0&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.beuPowerDecisionVersion!==1&&saved?.beuPower==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&Number.isSafeInteger(p.breakEternityRebuyables?.[5])&&p.breakEternityRebuyables[5]>=1&&p.breakEternityRebuyables?.[6]===0&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.beuEPDecisionVersion!==1&&saved?.beuEP==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&[5,6].every(i=>Number.isSafeInteger(p.breakEternityRebuyables?.[i])&&p.breakEternityRebuyables[i]>=1)&&p.breakEternityRebuyables?.[7]===0&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.beuRGDecisionVersion!==1&&saved?.beuRG==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&[5,6,7].every(i=>Number.isSafeInteger(p.breakEternityRebuyables?.[i])&&p.breakEternityRebuyables[i]>=1)&&p.breakEternityRebuyables?.[8]===0&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.chainDecisionVersion!==1&&saved?.chain==null&&['rate_not_improving','time_limit','beu_rg_acquired'].includes(saved?.reason)&&chainLevels(p)&&chainTarget(p)&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.secondDecisionVersion!==1&&saved?.secondChain==null&&saved?.chain==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&secondTarget(p)&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}if(post.done&&saved?.secondDecisionVersion!==2&&saved?.secondChain==null&&saved?.chain==null&&['rate_not_improving','time_limit'].includes(saved?.reason)&&secondTarget(p)?.id>=5&&Date.now()>=post.at&&Date.now()-post.at<1800000){post.done=false;post.reason=null;}// A v4.3.19 passive stop with all ten level-2 upgrades had no reachable route.\n // One new bounded window on migration only, after normal reset-journal verification and explicit retry if faulted.\n if(post.done&&saved?.secondDecisionVersion===2&&saved?.secondChain==null&&saved?.chain==null&&['rate_not_improving','time_limit'].includes(saved.reason)&&secondTarget(p)?.series===3&&Date.now()>=post.at){\n   post.at=Date.now();post.done=false;post.reason=null;record('post_beu_third_migration',{oldAt:saved.at,newAt:post.at});\n }\n post.secondDecisionVersion=3;if(!saveGrowth('post',post))throw Error('\ud30c\ubc0d \uc0c1\ud0dc \uc800\uc7a5 \uc2e4\ud328');}if(post.done)return false;const now=Date.now();\n if(!post.chain&&(post.secondChain||secondTarget(p))){\n   if(now-post.last<CFG.checkMs&&now>=post.at&&now-post.at<1800000)return true;\n   post.last=now;\n   const result=postSecondChain(w,p,now);\n   if(result==='pursuing'){post.baseRate=null;post.baseAt=now;return true;}\n   if(result==='complete'||result==='fallback'){\n     post.done=true;post.reason=result==='complete'?'beu_second_complete':'beu_second_deferred';\n     if(!saveGrowth('post',post))throw Error('2\ud68c\ucc28 \ubaa9\ud45c \uc885\ub8cc \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n     record('post_beu_second_end',{reason:post.reason,acquired:post.secondChain?.acquired??0,expected:post.secondChain?.expected??null});\n     return false;\n   }\n }\n\n if(post.chain||chainLevels(p)&&chainTarget(p)){\n   if(now-post.last<CFG.checkMs&&now>=post.at&&now-post.at<1800000)return true;\n   post.last=now;\n   const result=postBEUChain(w,p,now);\n   if(result==='pursuing'){post.baseRate=null;post.baseAt=now;return true;}\n   if(result==='complete'||result==='fallback'){\n     post.done=true;post.reason=result==='complete'?'beu_chain_complete':'beu_chain_deferred';\n     if(!saveGrowth('post',post))throw Error('\uc5f0\uc18d \ubaa9\ud45c \uc885\ub8cc \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n     record('post_beu_chain_end',{reason:post.reason,acquired:post.chain?.acquired??0,expected:post.chain?.expected??null});\n     return false;\n   }\n }\nif(now-post.last>=CFG.checkMs){const power=Number.isSafeInteger(p.breakEternityRebuyables?.[5])&&p.breakEternityRebuyables[5]>=1&&p.breakEternityRebuyables?.[6]===0;const ep=[5,6].every(i=>Number.isSafeInteger(p.breakEternityRebuyables?.[i])&&p.breakEternityRebuyables[i]>=1)&&p.breakEternityRebuyables?.[7]===0;const rg=[5,6,7].every(i=>Number.isSafeInteger(p.breakEternityRebuyables?.[i])&&p.breakEternityRebuyables[i]>=1)&&p.breakEternityRebuyables?.[8]===0;const goal=rg?postBEURG(w,p,now):ep?postBEUEP(w,p,now):power?postBEUPower(w,p,now):postBEU16(w,p,now);if(goal==='pursuing'||goal==='acquired'){post.last=now;post.baseRate=null;post.baseAt=now;if(goal==='acquired'){if(rg){post.beuRG=null;post.reason='beu_rg_acquired';}else if(ep){post.beuEP=null;post.reason='beu_ep_acquired';}else if(power){post.beuPower=null;post.reason='beu_power_acquired';}else{post.beu16=null;post.reason='beu16_acquired';}post.done=true;if(!saveGrowth('post',post))throw Error('BEU16 \uc644\ub8cc \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');return false;}return true;}if(post.beuRG){post.beuRG.stopped=true;if(!saveGrowth('post',post))throw Error('\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 \uc911\ub2e8 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');}if(post.beuEP){post.beuEP.stopped=true;if(!saveGrowth('post',post))throw Error('\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 \uc911\ub2e8 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');}if(post.beuPower){post.beuPower.stopped=true;if(!saveGrowth('post',post))throw Error('\ud798\uc758 \ucd95\uc801 \uc911\ub2e8 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');}if(post.beu16){post.beu16.stopped=true;if(!saveGrowth('post',post))throw Error('BEU16 \uc911\ub2e8 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');}}else if((post.beuRG&&!post.beuRG.stopped||post.beuEP&&!post.beuEP.stopped||post.beuPower&&!post.beuPower.stopped||post.beu16&&!post.beu16.stopped)&&now-post.at<1800000)return true;if(now-post.at>=CFG.maxPostMs){post.done=true;post.reason='time_limit';if(!saveGrowth('post',post))throw Error('\ud30c\ubc0d \uc885\ub8cc \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');record('post_growth_end',{reason:'time_limit'});return false;}if(now-post.last<CFG.checkMs)return true;post.last=now;\n const beu15=postBEU15(w,p,now);\n if(beu15==='pursuing')return true;\n if(beu15==='finish'){\n   post.done=true;post.reason='beu15_acquired_400_priority';\n   if(!saveGrowth('post',post))throw Error('BEU15 \uad6c\ub9e4 \ud6c4 \ud30c\ubc0d \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   record('post_growth_end',{reason:post.reason});return false;\n }\n if(beu15==='acquired'){post.baseRate=null;post.baseAt=now;return true;}\n if(packBuy(true)){post.baseAt=now;post.base=logAM(am());return true;}if(Number(String(p.endgames))<CFG.firstMilestone){post.done=true;saveGrowth('post',post);record('post_growth_end',{reason:'milestone_50_priority'});return false;}\n // Only passive bonus test. Stop if no material improvement vs total cycle time; no extra reset.\n const cp=typeof w.gainedCelestialPoints==='function'?D(w.gainedCelestialPoints()):null,dp=typeof w.gainedDoomedParticles==='function'?D(w.gainedDoomedParticles()):null;\n if(!cp||!dp){post.done=true;saveGrowth('post',post);return false;}const real=Number(p.records?.thisEndgame?.realTime);if(!Number.isFinite(real)||real<=0){post.done=true;saveGrowth('post',post);return false;}\n const current=cp.plus(dp).div(real);if(!post.baseRate){post.baseRate=current;post.baseAt=now;return true;}if(now-post.baseAt>=CFG.postProbeMs){log.diagnostic('post_reward_growth',{CP:String(cp),DP:String(dp),realMs:real,rate:String(current)});if(!current.gt(post.baseRate.times(1.02))){post.done=true;post.reason='rate_not_improving';if(!saveGrowth('post',post))throw Error('\ud30c\ubc0d \uc885\ub8cc \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');record('post_growth_end',{reason:'rate_not_improving'});return false;}post.baseRate=current;post.baseAt=now;}return true;\n}\nintegrated.postGrowth=postGrowth;\n// The normal reward-bearing API is synchronous. A durable intent prevents repeating an\n// uncertain reset, including reloads before the game's delayed native save.\nconst RESET_JOURNAL='AD-Integrated-v42-reset-journal';\nlet resetJournal=null,resetCheckedCycle=null;\nfunction readResetJournal(){const raw=localStorage.getItem(RESET_JOURNAL);if(!raw)return null;const j=JSON.parse(raw);if(!j||typeof j.cycle!=='string'||!['pending','confirmed'].includes(j.status))throw Error('\uc5d4\ub4dc\uac8c\uc784 \ucd08\uae30\ud654 \uae30\ub85d \uc190\uc0c1');return j;}\nfunction writeResetJournal(j){localStorage.setItem(RESET_JOURNAL,JSON.stringify(j));resetJournal=j;}\nfunction resetOrigin(k){return k.split(':').slice(0,-1).join(':');}\nfunction verifyResetJournal(p,allowRecovery=false){const j=readResetJournal();resetJournal=j;if(!j||resetOrigin(j.cycle)!==resetOrigin(key(p)))return;\n if(allowRecovery&&j.status==='pending'&&game.Pelle?.isDoomed===false&&validResetResult(j,p)){writeResetJournal({...j,status:'confirmed',after:Number(p.endgames),history:resetRewardHistory(p),confirmedAt:new Date().toISOString(),recovered:true,rewardAccounting:resetRewardAccounting(j,p)});record('auto_endgame_recovered',{previousCycle:j.cycle,after:Number(p.endgames)});return;}\n if(j.status==='pending'||j.cycle===key(p)||Number(p.endgames)<Number(j.after??j.before))throw Error('\uc774\uc804 \uc790\ub3d9 \uc5d4\ub4dc\uac8c\uc784 \uacb0\uacfc \ud655\uc778 \ud544\uc694 \u00b7 \ubcf4\uc0c1 \uc774\ub825\uacfc \uc138\uc774\ube0c \ud655\uc778 \ud6c4 \uc218\ub3d9 \ubcf5\uad6c (\uc790\ub3d9 \uc7ac\ud638\ucd9c \ucc28\ub2e8)');\n}\nfunction resetRewardHistory(p){const h=p.records?.recentEndgames?.[0];return Array.isArray(h)?h.map(String):null;}\nfunction validResetResult(j,p){const after=Number(p?.endgames),history=resetRewardHistory(p);if(!Number.isFinite(after)||!(after>j.before)||!history||history.length<5||JSON.stringify(history)===JSON.stringify(j.previous)||!D(history[2]).gte(0)||!D(history[3]).gte(0)||!D(history[4]).gt(0)||Math.abs((after-j.before)-Number(history[4]))>Math.max(1e-9,Math.abs(after)*Number.EPSILON*4))return false;\n // Native history recalculates gains AFTER currency is added, so at the cap the recorded reward can be smaller than the preview.\n const cp=p.endgame?.celestialPoints,dp=p.endgame?.doomedParticles;\n if(j.expectedBEU16!=null&&(!Number.isSafeInteger(j.expectedBEU16)||j.expectedBEU16<1||!Number.isSafeInteger(p.breakEternityRebuyables?.[5])||p.breakEternityRebuyables[5]<j.expectedBEU16))return false;\n if(j.expectedBEUPower!=null&&(!Number.isSafeInteger(j.expectedBEUPower)||j.expectedBEUPower<1||!Number.isSafeInteger(p.breakEternityRebuyables?.[6])||p.breakEternityRebuyables[6]<j.expectedBEUPower))return false;\n if(j.expectedBEUEP!=null&&(!Number.isSafeInteger(j.expectedBEUEP)||j.expectedBEUEP<1||!Number.isSafeInteger(p.breakEternityRebuyables?.[7])||p.breakEternityRebuyables[7]<j.expectedBEUEP))return false;\n if(j.expectedBEURG!=null&&(!Number.isSafeInteger(j.expectedBEURG)||j.expectedBEURG<1||!Number.isSafeInteger(p.breakEternityRebuyables?.[8])||p.breakEternityRebuyables[8]<j.expectedBEURG))return false;\n if(j.expectedBEUChain!=null){const v=chainLevels(p);if(!v||!Array.isArray(j.expectedBEUChain)||j.expectedBEUChain.length!==6||j.expectedBEUChain.some((x,i)=>!Number.isSafeInteger(x)||x<0||x>10||v[i]<x))return false;}\n if(j.expectedBEUSecond!=null){const v=secondLevels(p),e=j.expectedBEUSecond;if(!v||!Array.isArray(e)||e.length!==10||!secondLevels({breakEternityRebuyables:e})||Array.from({length:10},(_,i)=>i).some(i=>v[i]<e[i]))return false;}\n if(j.expectedIPUncap===true&&p.breakEternityUpgrades?.has?.('doubleIPUncap')!==true)return false;\n return cp!=null&&dp!=null&&D(cp).gte(D(j.balanceCP).plus(j.expectedCP))&&D(dp).gte(D(j.balanceDP).plus(j.expectedDP));\n}\nfunction resetRewardAccounting(j,p){\n const out={};for(const [k,balance,expected] of [['CP','celestialPoints','expectedCP'],['DP','doomedParticles','expectedDP']]){\n   const prior=D(j['balance'+k]),after=D(p.endgame[balance]),gain=D(j[expected]),delta=after.sub(prior);\n   const visible=after.gt(prior),representable=prior.plus(gain).gt(prior);\n   out[k]={expected:String(gain),delta:String(delta),visible,classification:gain.eq(0)?'zero_expected':visible?'visible':representable?'unexpected_missing':'not_representable'};\n }\n return out;\n}\nfunction autoEndgame(){const p=game.player;if(!integrated.resetReady||integrated.error||integrated.paused)return false;\n if(!p||key(p)!==cycle||p!==ref||!safeNormal(p)||game.Pelle?.isDoomed!==true||game.isEndgameAvailable?.()!==true)return false;\n if(!post?.done)return false;\n const expectedBEUSecond=post.secondChain?secondCheckpoint(game,p).expected:(!post.chain?secondLevels(p):null);\n if(expectedBEUSecond&&!secondMatches(game,p,expectedBEUSecond))throw Error('2\ud68c\ucc28 \ubaa9\ud45c \ucd08\uae30\ud654 \uc804 \uc5c5\uadf8\ub808\uc774\ub4dc \ubcf4\uc874 \ud655\uc778 \uc2e4\ud328');\n const expectedBEUChain=post.chain?chainCheckpoint(game,p).expected:chainLevels(p);\n if(expectedBEUChain&&!chainMatches(game,p,expectedBEUChain))throw Error('\uc5f0\uc18d \ubaa9\ud45c \ucd08\uae30\ud654 \uc804 \uc5c5\uadf8\ub808\uc774\ub4dc \ubcf4\uc874 \ud655\uc778 \uc2e4\ud328');\n const expectedBEU16=['beu16_acquired','beu_power_acquired','beu_ep_acquired','beu_rg_acquired'].includes(post.reason)?p.breakEternityRebuyables?.[5]:null;\n const expectedBEUPower=['beu_power_acquired','beu_ep_acquired','beu_rg_acquired'].includes(post.reason)?p.breakEternityRebuyables?.[6]:null;\n const expectedBEUEP=['beu_ep_acquired','beu_rg_acquired'].includes(post.reason)?p.breakEternityRebuyables?.[7]:null;\n const expectedBEURG=post.reason==='beu_rg_acquired'?p.breakEternityRebuyables?.[8]:null;\n if(post.reason==='beu_rg_acquired'&&(!Number.isSafeInteger(expectedBEURG)||expectedBEURG<1||game.BreakEternityUpgrade?.replicantiGalaxyPower?.boughtAmount!==expectedBEURG))throw Error('\uc2a4\ucf00\uc77c\ub9c1 \uc720\uc608 \uad6c\ub9e4 \uc644\ub8cc \uae30\ub85d\uacfc \ud604\uc7ac \uc138\uc774\ube0c \ubd88\uc77c\uce58 \u00b7 \uc790\ub3d9 \ucd08\uae30\ud654 \ucc28\ub2e8');\n if(['beu_ep_acquired','beu_rg_acquired'].includes(post.reason)&&(!Number.isSafeInteger(expectedBEUEP)||expectedBEUEP<1||game.BreakEternityUpgrade?.epMultiplierDelay?.boughtAmount!==expectedBEUEP))throw Error('\uc18c\ud504\ud2b8\ucea1 \ubc29\ud574 \uad6c\ub9e4 \uc644\ub8cc \uae30\ub85d\uacfc \ud604\uc7ac \uc138\uc774\ube0c \ubd88\uc77c\uce58 \u00b7 \uc790\ub3d9 \ucd08\uae30\ud654 \ucc28\ub2e8');\n if(['beu_power_acquired','beu_ep_acquired','beu_rg_acquired'].includes(post.reason)&&(!Number.isSafeInteger(expectedBEUPower)||expectedBEUPower<1||game.BreakEternityUpgrade?.infinityPowerConversion?.boughtAmount!==expectedBEUPower))throw Error('\ud798\uc758 \ucd95\uc801 \uad6c\ub9e4 \uc644\ub8cc \uae30\ub85d\uacfc \ud604\uc7ac \uc138\uc774\ube0c \ubd88\uc77c\uce58 \u00b7 \uc790\ub3d9 \ucd08\uae30\ud654 \ucc28\ub2e8');\n if(['beu16_acquired','beu_power_acquired','beu_ep_acquired','beu_rg_acquired'].includes(post.reason)&&(!Number.isSafeInteger(expectedBEU16)||expectedBEU16<1||game.BreakEternityUpgrade?.galaxyScaleDelay?.boughtAmount!==expectedBEU16))throw Error('BEU16 \uad6c\ub9e4 \uc644\ub8cc \uae30\ub85d\uacfc \ud604\uc7ac \uc138\uc774\ube0c \ubd88\uc77c\uce58 \u00b7 \uc790\ub3d9 \ucd08\uae30\ud654 \ucc28\ub2e8');\n if(game.AutomatorBackend?.isOn===true||p.challenge?.normal?.current||p.challenge?.infinity?.current||p.challenge?.eternity?.current||['Teresa','Effarig','Enslaved','V','Ra','Laitela'].some(k=>game[k]?.isRunning!==false))throw Error('\uc5d4\ub4dc\uac8c\uc784 \uc790\ub3d9 \ucd08\uae30\ud654 \uc804 \ud2b9\uc218 \ud604\uc2e4/\ub3c4\uc804/\uc624\ud1a0\uba54\uc774\ud130 \ud655\uc778 \ud544\uc694');\n if(p.endgame?.respec===true||p.celestials?.teresa?.disCharge===true||p.endgame?.overcharge?.discharge?.infinite===true)throw Error('\uc608\uc57d\ub41c \ub9c8\uc2a4\ud130\ub9ac/\ucda9\uc804 \ud574\uc81c \ud655\uc778 \ud544\uc694 \u00b7 \uc790\ub3d9 \ucd08\uae30\ud654 \uc911\uc9c0');\n if(game.Autobuyer?.endgame?.isActive===true)throw Error('\uac8c\uc784 \uc790\uccb4 \uc5d4\ub4dc\uac8c\uc784 \uc790\ub3d9\uad6c\ub9e4\uae30 \ucda9\ub3cc');\n const threshold=game.DC?.E9E15;if(threshold==null||p.antimatter==null||!D(p.antimatter).gte(threshold)||!am().gte(threshold))return false;\n if(typeof game.Endgame?.hotkeyReset!=='function'||typeof game.gainedCelestialPoints!=='function'||typeof game.gainedDoomedParticles!=='function')throw Error('\uc815\uc0c1 \uc5d4\ub4dc\uac8c\uc784 \ubcf4\uc0c1 API \ud655\uc778 \uc2e4\ud328');\n const before=Number(p.endgames),cp=D(game.gainedCelestialPoints()),dp=D(game.gainedDoomedParticles()),previous=resetRewardHistory(p);\n if(!Number.isFinite(before)||before<0||!cp.gte(0)||!dp.gte(0)||!previous||p.endgame?.celestialPoints==null||p.endgame?.doomedParticles==null)throw Error('\uc5d4\ub4dc\uac8c\uc784 \ubcf4\uc0c1 \ub610\ub294 \uc644\ub8cc \uc774\ub825 \ud655\uc778 \uc2e4\ud328');\n const sj=readShardJournal();if(sj&&sj.status!=='complete')throw Error('\ud604\uc2e4 \ud30c\ud3b8 \ubcf5\uad6c \ubbf8\uc644\ub8cc \u00b7 \uc790\ub3d9 \uc5d4\ub4dc\uac8c\uc784 \ucc28\ub2e8');\n // No reward-visible or permanent progress after the validated late route: stop instead of cycling indefinitely.\n const lateGoal=secondTarget(p),lateRoute=lateGoal?.series===3||lateGoal?.id>=5||(!lateGoal&&secondLevels(p)?.every(n=>n>=2));\n if(before>=400&&lateRoute&&(post.secondChain?.acquired??0)===0&&post.secondChain?.onceExpected!==true&&cp.gt(0)&&dp.gt(0)&&!D(p.endgame.celestialPoints).plus(cp).gt(p.endgame.celestialPoints)&&!D(p.endgame.doomedParticles).plus(dp).gt(p.endgame.doomedParticles)){record('post_reward_precision_blocked',{CP:String(cp),DP:String(dp),target:lateGoal?.key??null,AM:String(am())});throw Error('\uc601\uad6c \uc131\uc7a5 \ubc0f \uc2e4\uc9c8 CP\u00b7DP \uc99d\uac00 \uc5c6\uc74c \u00b7 \uc800\ubcf4\uc0c1 \ubc18\ubcf5 \ucd08\uae30\ud654 \ucc28\ub2e8');}\n verifyResetJournal(p);\n const j={cycle,status:'pending',before,at:new Date().toISOString(),AM:String(p.antimatter),expectedCP:String(cp),expectedDP:String(dp),balanceCP:String(p.endgame.celestialPoints),balanceDP:String(p.endgame.doomedParticles),previous,...(expectedBEU16!=null?{expectedBEU16}:{}),...(expectedBEUPower!=null?{expectedBEUPower}:{}),...(expectedBEUEP!=null?{expectedBEUEP}:{}),...(expectedBEURG!=null?{expectedBEURG}:{}),...(expectedBEUChain!=null?{expectedBEUChain}:{}),...(expectedBEUSecond!=null?{expectedBEUSecond}:{}),...(p.breakEternityUpgrades?.has?.('doubleIPUncap')===true?{expectedIPUncap:true}:{})};\n // Do not mutate the save if durable intent cannot be recorded.\n writeResetJournal(j);integrated.resetReady=false;lastGrowth='\uc5d4\ub4dc\uac8c\uc784 \ubcf4\uc0c1 \ud68d\ub4dd \uc911';\n record('auto_endgame_requested',j);integrated.step2.log.mark('auto_endgame_requested');integrated.step2.log.exportData();integrated.step1.log.exportData();saveResearch(true);\n monitorEnqueue('before_reset');\n const result=game.Endgame.hotkeyReset();const next=game.player,after=Number(next?.endgames),history=resetRewardHistory(next);\n if(result!==true||game.Pelle?.isDoomed!==false||!validResetResult(j,next))throw Error('\uc790\ub3d9 \uc5d4\ub4dc\uac8c\uc784 \ubcf4\uc0c1/\ud69f\uc218 \ud655\uc778 \uc2e4\ud328 \u00b7 \uc790\ub3d9 \uc7ac\ud638\ucd9c \ucc28\ub2e8');\n const confirmed={...j,status:'confirmed',after,history,confirmedAt:new Date().toISOString()};\n // Completion and representable credited balance are different at very large balances.\n if(typeof D(next.endgame.celestialPoints).sub==='function')confirmed.rewardAccounting=resetRewardAccounting(j,next);writeResetJournal(confirmed);\n research.aggregate.auto_endgame_confirmed=(research.aggregate.auto_endgame_confirmed||0)+1;researchCycle().autoEndgame=confirmed;\n // Associate reset outcome with the old cycle in integrated diagnostics and the new cycle in native history.\n bounded(diagnostic,{at:confirmed.confirmedAt,cycle,type:'auto_endgame_confirmed',before,after,history},300);try{localStorage.setItem('AD-Integrated-v4-diagnostics',JSON.stringify(diagnostic));}catch(e){}saveResearch(true);\n lastGrowth='\uc5d4\ub4dc\uac8c\uc784 \uc644\ub8cc \u00b7 \ub2e4\uc74c \ud68c\ucc28 \uc900\ube44';monitorEnqueue('after_reset');return true;\n}\nfunction fail(msg){if(integrated.error)return;integrated.error=String(msg);try{localStorage.setItem('AD-Integrated-v4-fault',JSON.stringify({cycle,message:integrated.error}));}catch(e){}try{releasePre();}catch(e){console.warn(e);}const detail={message:integrated.error,step:game.Pelle?.isDoomed?2:1,stage:game.Pelle?.isDoomed?integrated.step2?.detail():integrated.step1?.detail()};record('integrated_fault',detail);bounded(research.faults,{cycle,at:new Date().toISOString(),...detail},80);saveResearch(true);monitorEnqueue('fault');}\nfunction cleanup(){releasePre();if(game.Pelle?.isDoomed)integrated.step2?.pause();else integrated.step1?.pause();}\nfunction retry(){if(offlineRecoveryWait()||integrated.error===EE35_LOW_REWARD||window.__AD_EE35_TAB_GATE__!=='owner')return;try{resetCheckedCycle=null;verifyResetJournal(game.player,true);cleanup();integrated.step1?.retry();integrated.step2?.retry();if(pre&&!pre.done){const now=Date.now();pre.base=pre.lastObserved=logLinear(am());pre.baseAt=pre.evalAt=now;pre.flat=0;pre.eta=null;}integrated.error=null;integrated.paused=false;try{localStorage.removeItem('AD-Integrated-v4-fault');}catch(e){}record('manual_retry');}catch(e){integrated.error=null;fail(e?.message||e);}}\nfunction exportAll(){try{const payload=performancePayload();const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='AD_Performance_Integrated_'+new Date().toISOString().replace(/[:.]/g,'-')+'.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);}catch(e){console.error('[AD v4] export',e);lastGrowth='TXT \ub0b4\ubcf4\ub0b4\uae30 \uc2e4\ud328: '+String(e?.message||e);}}\n// Extension-managed read-only telemetry bridge. The extension worker owns the loopback token.\nlet monitorState='\ud655\uc7a5 \uad00\ub9ac\uc790 \ud655\uc778 \uc911',monitorQueue=[],monitorBusy=false,monitorLast=-Infinity,monitorFull=-Infinity,monitorRetryAt=0,monitorDropped=0,monitorEnabled=false,monitorLastSaveAck=null,monitorLastNativeAck=null;\nconst monitorPending=new Map();\nfunction monitorSave(){try{const S=game.GameSaveSerializer;if(typeof S?.serialize!=='function')throw Error('\uac8c\uc784 \uc138\uc774\ube0c \uc9c1\ub82c\ud654 API \uc5c6\uc74c');const s=S.serialize(game.player);if(typeof s!=='string'||!s.startsWith('AntimatterDimensionsEndgameSavefileFormatAAB')||!s.endsWith('EndOfSavefile'))throw Error('\uc138\uc774\ube0c \ud615\uc2dd \ubd88\uc77c\uce58');return {save:s,saveError:null};}catch(e){return {save:null,saveError:String(e?.message||e).slice(0,180)};}}\nfunction performancePayload(){return {format:'AD integrated performance v4',version:AD_RECOVERY_SCRIPT_VERSION,source:SOURCE_VERSION,resetJournal,research:{...research,storageError:researchError,lastCollectionMs:researchCostMs},exportedAt:new Date().toISOString(),diagnostics:diagnostic,step1:integrated.step1?.log.exportData(),step2:integrated.step2?.log.exportData()};}\nfunction monitorNativeSave(){try{const S=game.GameStorage;if(typeof S?.canSave!=='function'||typeof S?.save!=='function')throw Error('\uac8c\uc784 \uae30\ubcf8 \uc800\uc7a5 API \uc5c6\uc74c');if(!S.canSave())throw Error('\uac8c\uc784\uc774 \ud604\uc7ac \uc800\uc7a5\uc744 \ud5c8\uc6a9\ud558\uc9c0 \uc54a\uc74c');S.save(true);const raw=localStorage.getItem(S.localStorageKey);if(typeof raw!=='string'||!raw.startsWith('AntimatterDimensionsEndgameSavefileFormat')||!raw.endsWith('EndOfSavefile'))throw Error('\uae30\ubcf8 \uc800\uc7a5 \ub370\uc774\ud130 \ud655\uc778 \uc2e4\ud328');const serializer=game.GameSaveSerializer;const root=serializer.deserialize(raw);const savedPlayer=root?.saves?root.saves[root.current]:root;if(!savedPlayer||String(savedPlayer.endgames)!==String(game.player.endgames)||serializer.serialize(savedPlayer)!==serializer.serialize(game.player))throw Error('\uae30\ubcf8 \uc800\uc7a5 \ub370\uc774\ud130 \uc804\uccb4 \ubb34\uacb0\uc131 \ubd88\uc77c\uce58');return {nativeSaveWritten:true,nativeSaveError:null};}catch(e){return {nativeSaveWritten:false,nativeSaveError:String(e?.message||e).slice(0,180)};}}\nfunction monitorBuild(event,full,nativeSave=null){const p=game.player;if(!p||!integrated.step1||!integrated.step2)return null;const doom=game.Pelle?.isDoomed===true,step=doom?integrated.step2:integrated.step1,raw=String(step?.detail()||'\uc0c1\ud0dc \ud655\uc778');const status={at:new Date().toISOString(),endgames:String(p.endgames),cycle:key(p),doom,stage:lastGrowth||raw,paused:integrated.paused,error:integrated.error,eta:step?.log?.etaText?.(raw)||null,preRemainingMs:!doom&&pre&&!pre.done?Math.max(0,CFG.maxPreMs-preElapsed()):null,beuTarget:pre?.target??null,beuEtaMs:pre?.eta??null,resetStatus:resetJournal?.status??null,state:researchSnapshot(false),droppedEvents:monitorDropped};if(nativeSave){status.nativeSaveWritten=nativeSave.nativeSaveWritten;status.nativeSaveError=nativeSave.nativeSaveError;}const out={schema:1,version:'4.3',event,status};if(full){const s=monitorSave();out.save=s.save;status.saveError=s.saveError;try{out.performance=performancePayload();}catch(e){status.performanceError=String(e?.message||e).slice(0,180);}}return JSON.stringify(out);}\nfunction monitorEnqueue(event,full=true){if(window.__AD_EE35_TAB_GATE__!=='owner'||!monitorEnabled||offlineRecoveryWait())return;try{const nativeSave=(event==='manual_backup'||event==='after_reset'||(event==='heartbeat'&&full))?monitorNativeSave():null;const body=monitorBuild(event,full,nativeSave);if(!body)return;monitorQueue=monitorQueue.filter(x=>x.event!=='heartbeat');if(monitorQueue.length>=12){monitorQueue.shift();monitorDropped++;}const item={event,body,full,nativeSave};monitorQueue.push(item);return item;}catch(e){monitorState='\uc218\uc9d1 \uc2e4\ud328: '+String(e?.message||e).slice(0,100);}}\nfunction monitorFinish(id,result){const pending=monitorPending.get(id);if(!pending)return;monitorPending.delete(id);clearTimeout(pending.timer);monitorBusy=false;try{pending.item.armReceipt?.(result);}catch(_){}if(result?.ok===true&&result?.response?.ok===true){const i=monitorQueue.indexOf(pending.item);if(i>=0)monitorQueue.splice(i,1);const r=result.response;const now=new Date().toLocaleTimeString();const item=pending.item;if(r.saveWritten===true&&!r.saveError)monitorLastSaveAck=now;if(item.nativeSave?.nativeSaveWritten===true)monitorLastNativeAck=now;const recent=monitorLastSaveAck?' \u00b7 \ucd5c\uadfc \uc138\uc774\ube0c '+monitorLastSaveAck:'';if(item.full){if(r.saveWritten!==true||r.performanceWritten!==true||r.saveError){monitorState='PC \uc804\uccb4 \ubc31\uc5c5 \ubbf8\uc644\ub8cc'+recent;monitorFull=-Infinity;}else if(item.nativeSave&&item.nativeSave.nativeSaveWritten!==true){monitorState='PC \uc678\ubd80 \uc800\uc7a5 \uc644\ub8cc \u00b7 \uae30\ubcf8 \uc800\uc7a5 \ubbf8\ud655\uc778 \u00b7 '+now;monitorFull=-Infinity;}else{monitorState='PC \uc138\uc774\ube0c\u00b7\uae30\ub85d \uc800\uc7a5 \uc644\ub8cc \u00b7 '+now+(item.nativeSave?' \u00b7 \uae30\ubcf8 \uc800\uc7a5 \ud655\uc778':'');}}else{monitorState='PC \uc0c1\ud0dc \uc218\uc2e0 \u00b7 '+now+recent;}monitorRetryAt=0;}else{monitorState='PC \uc5f0\uacb0/\uc800\uc7a5 \uc2e4\ud328'+(result?.error?' \u00b7 '+String(result.error).slice(0,60):'');monitorRetryAt=Date.now()+30000;}monitorSend();}\nwindow.addEventListener('message',event=>{const d=event.data;if(event.source!==window||event.origin!==location.origin||d?.source!=='AD_RECOVERY_MANAGER')return;if(d.type==='CONFIG_STATUS'){monitorEnabled=d.connected===true;monitorState=monitorEnabled?'PC \ubc31\uc5c5 \uc5f0\uacb0\ub428':'PC \ubc31\uc5c5 \ubbf8\uc5f0\uacb0';}else if(d.type==='TELEMETRY_RESULT'&&typeof d.id==='string'){monitorFinish(d.id,d.result);}else if(d.type==='MANUAL_BACKUP'){monitorEnqueue('manual_backup',true);monitorSend();}});\nfunction monitorSend(){if(window.__AD_EE35_TAB_GATE__!=='owner'||offlineRecoveryWait()||!monitorEnabled||monitorBusy||!monitorQueue.length||Date.now()<monitorRetryAt)return;const item=monitorQueue[0],id=crypto.randomUUID();monitorBusy=true;const timer=setTimeout(()=>monitorFinish(id,{ok:false,error:'PC \uc751\ub2f5 \uc2dc\uac04 \ucd08\uacfc'}),15000);monitorPending.set(id,{item,timer});window.postMessage({source:'AD_ENDGAME_V43',type:'TELEMETRY',id,body:item.body},'*');}\nfunction monitorTick(){if(window.__AD_EE35_TAB_GATE__!=='owner'||!game.player||offlineRecoveryWait())return;const now=Date.now();if(monitorEnabled&&now-monitorLast>=30000){monitorLast=now;const full=now-monitorFull>=300000||monitorQueue.some(x=>x.event==='heartbeat'&&x.full);if(full)monitorFull=now;monitorEnqueue('heartbeat',full);}monitorSend();}\nwindow.postMessage({source:'AD_ENDGAME_V43',type:'HELLO'},'*');\n\nconst PANEL_PREF='AD-Integrated-v41-panel';let panelPref={collapsed:false,detail:false,x:null,y:null};try{const q=JSON.parse(localStorage.getItem(PANEL_PREF)||'null');if(q&&typeof q==='object')panelPref={...panelPref,...q};}catch(e){}\nfunction storePanel(){try{localStorage.setItem(PANEL_PREF,JSON.stringify(panelPref));}catch(e){}}\nfunction fmtSecs(ms){if(!Number.isFinite(ms))return '\uacc4\uc0b0 \uc911';const sec=Math.max(0,Math.ceil(ms/1000));return Math.floor(sec/60)+'\ubd84 '+sec%60+'\ucd08';}\nfunction ui(){let el=document.getElementById('ad-integrated-control');if(!el){el=document.createElement('div');el.id='ad-integrated-control';el.style.cssText='position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#202630;color:#e6edf3;padding:10px;border:1px solid #58a6ff;border-radius:8px;font:600 12px/1.5 sans-serif;width:310px;max-width:90vw;box-sizing:border-box;overflow-wrap:anywhere;';\n const head=document.createElement('div');head.id='ad41-head';head.style.cssText='display:flex;justify-content:space-between;cursor:move;touch-action:none;user-select:none;';const title=document.createElement('span');title.textContent='AD Endgame v4.3.34';title.setAttribute('title','\uc790\ub3d9 \uc131\uc7a5 \u00b7 \uc774\ub4dd \uae30\ubc18 \uc544\ub9c8\uac9f\ub3c8');head.appendChild(title);const collapse=document.createElement('button');collapse.id='ad41-collapse';collapse.type='button';collapse.addEventListener('click',()=>{panelPref.collapsed=!panelPref.collapsed;storePanel();ui();});head.appendChild(collapse);el.appendChild(head);\n const txt=document.createElement('div');txt.id='ad-integrated-status';txt.style.whiteSpace='pre-line';el.appendChild(txt);\n const body=document.createElement('div');body.id='ad41-body';el.appendChild(body);const more=document.createElement('button');more.id='ad41-more';more.type='button';more.addEventListener('click',()=>{panelPref.detail=!panelPref.detail;storePanel();ui();});body.appendChild(more);const detail=document.createElement('div');detail.id='ad41-detail';detail.style.cssText='white-space:pre-wrap;font-weight:400;max-height:210px;overflow:auto;margin:4px 0;';body.appendChild(detail);\n const controls=document.createElement('div');controls.style.cssText='display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;';body.appendChild(controls);\n const arm=document.createElement('button');arm.id='ad43-arm-once';arm.type='button';arm.textContent='\uc544\ub9c8\uac9f\ub3c8 \uc774\ub4dd \uac80\ud1a0';arm.addEventListener('click',armAskOnce);controls.appendChild(arm);\n const armText=document.createElement('div');armText.id='ad43-arm-state';body.appendChild(armText);\n const shadow=document.createElement('div');shadow.id='ad43-arm-shadow';shadow.style.whiteSpace='pre-line';body.appendChild(shadow);\n for(const [id,label,fn] of [['ad41-pause','\uc77c\uc2dc\uc815\uc9c0',()=>{if(offlineRecoveryWait()||integrated.error)return;if(integrated.paused)retry();else{integrated.paused=true;try{cleanup();record('manual_pause');}catch(e){fail(e?.message||e);}}ui();}],['ad41-export','\uc131\ub2a5 \uae30\ub85d TXT',exportAll],['ad41-retry','\uc624\ub958 \uc7ac\uc2dc\ub3c4',()=>{retry();ui();}]]){const b=document.createElement('button');b.id=id;b.type='button';b.textContent=label;b.addEventListener('click',fn);controls.appendChild(b);}\n document.body.appendChild(el);let drag=null;head.addEventListener('pointerdown',e=>{if(e.target===collapse||e.button!==0)return;const rect=el.getBoundingClientRect();drag={dx:e.clientX-rect.left,dy:e.clientY-rect.top};head.setPointerCapture?.(e.pointerId);});head.addEventListener('pointermove',e=>{if(!drag)return;panelPref.x=Math.max(0,Math.min(innerWidth-el.offsetWidth,e.clientX-drag.dx));panelPref.y=Math.max(0,Math.min(innerHeight-el.offsetHeight,e.clientY-drag.dy));el.style.left=panelPref.x+'px';el.style.top=panelPref.y+'px';el.style.right='auto';el.style.bottom='auto';});for(const k of ['pointerup','pointercancel'])head.addEventListener(k,()=>{if(drag){drag=null;storePanel();}});\n }\n const $=id=>document.getElementById(id);const doomed=game.Pelle?.isDoomed===true,step=doomed?integrated.step2:integrated.step1,raw=String(step?.detail()||'\uc0c1\ud0dc \ud655\uc778');const clean=raw.replace(/(?:\ucd1d )?\ub0a8\uc740 \uc9c4\ud589\ub960 [0-9.]+%/g,'').replace(/\u2014%/g,'\uc900\ube44 \uc911').replace(/^[ \u00b7|]+/,'').trim();const complete=doomed&&raw.includes('\uc5d4\ub4dc\uac8c\uc784 \uac00\ub2a5');const offlineWait=offlineRecoveryWait();const status=offlineWait?'\uc624\ud504\ub77c\uc778 \uacc4\uc0b0/\uac8c\uc784 \uc900\ube44 \ub300\uae30':integrated.error?(integrated.error===EE35_LOW_REWARD&&lastGrowth.startsWith('\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 ')?lastGrowth:'\uac80\uc99d \uc911\uc9c0 \u00b7 '+integrated.error):integrated.paused?'\uc77c\uc2dc\uc815\uc9c0':lastGrowth.includes('\uad6c\ub9e4\u00b7\uc800\uc7a5 \uc644\ub8cc')?lastGrowth:complete?'\uc5d4\ub4dc\uac8c\uc784 \uac00\ub2a5 \u00b7 \uc790\ub3d9 \ubcf4\uc0c1 \ud655\uc778':lastGrowth||(doomed?'': '\uc2a4\ud15d 1-A \u00b7 ')+clean;\n const n=Number(String(game.player?.endgames)),milestones=[1,2,3,5,7,10,15,25,35,50,100,200,400,1000,1000000],next=milestones.find(x=>x>n);const eta=offlineWait||integrated.error||integrated.paused||complete||lastGrowth?'':step?.log?.etaText?.(raw)||'';\n const text=panelPref.collapsed&&!integrated.error?status+(eta?' | '+eta:''):'\uc5d4\ub4dc\uac8c\uc784 '+(Number.isFinite(n)?n:'\u2014')+'\ud68c'+(next?' \u00b7 \ub2e4\uc74c '+next+'\ud68c':'')+'\\n'+status+(eta?'\\n'+eta:'')+(lastGrowth&&pre&&!pre.done?'\\n\ucd94\uac00 \ud30c\ubc0d \ud55c\ub3c4: '+fmtSecs(CFG.maxPreMs-preElapsed()):'')+(researchError?'\\n\uae30\ub85d \uc800\uc7a5/\uc218\uc9d1 \ud655\uc778 \ud544\uc694':'')+'\\nDrive: '+monitorState;\n $('ad-integrated-status').textContent=text;\n const mayRequestArm=doomed&&integrated.error===EE35_LOW_REWARD&&window.__AD_EE35_TAB_GATE__==='owner';\n let armOpen=false;try{armOpen=mayRequestArm&&armAllowedPlan(game.player)?.allowed;}catch(_){}\n $('ad43-arm-once').hidden=!armOpen;$('ad43-arm-once').disabled=armBusy||offlineWait;\n $('ad43-arm-shadow').textContent=mayRequestArm&&!offlineWait&&!armBusy&&!integrated.paused&&!ee35ProtectedFailure?armShadowText(game,game.player):'';\n $('ad43-arm-state').textContent=mayRequestArm?armNotice:'';$('ad41-collapse').textContent=panelPref.collapsed?'+':'\u2212';$('ad41-body').style.display=panelPref.collapsed&&!integrated.error?'none':'';$('ad41-more').textContent=panelPref.detail?'\uc0c1\uc138 \uc815\ubcf4 \u25b2':'\uc0c1\uc138 \uc815\ubcf4 \u25bc';$('ad41-detail').style.display=panelPref.detail?'':'none';$('ad41-pause').textContent=integrated.paused?'\uc7ac\uac1c':'\uc77c\uc2dc\uc815\uc9c0';$('ad41-pause').disabled=offlineWait||!!integrated.error;$('ad41-retry').disabled=offlineWait||integrated.error===EE35_LOW_REWARD;$('ad41-retry').style.display=integrated.error?'':'none';el.style.borderColor=integrated.error?'#ff7777':integrated.paused?'#e2b55c':'#58a6ff';\n if(panelPref.detail){const r=research.cycles.find(x=>x.key===cycle);const x=r?.last?.state;$('ad41-detail').textContent=['AM: '+(x?.AM??'\uacc4\uc0b0 \uc911'),'\uae00\ub9ac\ud504: '+(x?.glyphs?.map(g=>g.type+' '+g.level).join(', ')||'\u2014'),'\uc2ac\ub86f: '+(x?.slots??'\u2014'),'\ub2e4\uc74c BEU: '+(pre?.target??'\u2014'),'\ube44\uc6a9: '+(pre?.goal??'\u2014'),'\uc608\uc0c1 \uad6c\ub9e4: '+fmtSecs(pre?.eta),'\ucd5c\uadfc \ud310\ub2e8: '+(pre?.reason??r?.decisions?.at(-1)?.reason??'\u2014'),'\uae30\ub85d \ucc98\ub9ac: '+researchCostMs.toFixed(1)+'ms'].join('\\n');}\n if(Number.isFinite(panelPref.x)&&Number.isFinite(panelPref.y)&&typeof innerWidth==='number'){el.style.left=Math.max(0,Math.min(innerWidth-el.offsetWidth,panelPref.x))+'px';el.style.top=Math.max(0,Math.min(innerHeight-el.offsetHeight,panelPref.y))+'px';el.style.right='auto';el.style.bottom='auto';}\n}\n\n// Read-only live comparison. These are shard-budget projections, not AM completion evidence.\nconst ARM_SHADOW_WINDOWS=Object.freeze([0,5,30,60,120]);\nlet armShadow=null;\nfunction armShadowQuote(w,p,goal){\n const S=w.GameStorage,P=w.Pelle,G=w.GalaxyGenerator,U=w.GalaxyGeneratorUpgrades?.RSMult;\n const C=w.Currency?.realityShards,n=U?.boughtAmount,phase=p.celestials?.pelle?.galaxyGenerator?.phase;\n if(p!==w.player||S?.saves?.[S.currentSlot]!==p||S.canSave()!==true||!goal||\n   p.disablePostReality!==false||w.DivinityMilestone?.firstDivine?.isReached!==false||\n   w.DivinityMilestone?.divineDimensions?.isReached!==false||\n   !w.DC?.E9E15||!D(w.Currency.antimatter.value).gte(w.DC.E9E15)||!D(p.antimatter).gte(w.DC.E9E15)||\n   !supplementalSafe(w,p)||!supplementalRSAllowed(w,p)||phase!==5||G?.isCapped!==false||\n   G.sacrificeActive!==false||P?.isDoomed!==true||P.hasGalaxyGenerator!==true||\n   w.Autobuyer?.endgame?.isActive!==false||w.Autobuyer?.armageddon?.isActive===true||\n   !['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'].every(k=>w.PelleUpgrade?.[k]?.canBeApplied===true)||\n   !U||!C||U.currency!==C||U.isAvailableForPurchase===false||U.isCapped===true||!Number.isSafeInteger(n)||n<0||\n   typeof U.config?.effect!=='function')return null;\n const target=w.BreakEternityUpgrade?.[goal.key];\n if(!target||!D(target.cost).eq(goal.cost)||target.canBeBought!==false||D(w.Currency.antimatter.value).gte(goal.cost))return null;\n const pool=D(C.value),stay=D(P.realityShardGainPerSecond),after=D(P.nextRealityShardGain);\n if(![pool,stay,after].every(x=>x.isFinite())||pool.lt(0)||!stay.gt(0)||after.lt(stay))return null;\n const costs=[];\n // Runtime cost getter ignores a supplied level. Use the pinned Korean fork formula,\n // and refuse the quote if its current native cost differs.\n for(let i=0;i<32;i++){\n   const native=D('1e100').times(D('1e10').pow(n+i)),eff=D(U.config.effect(n+i)),next=D(U.config.effect(n+i+1));\n   if(!native.isFinite()||!native.gt(0)||!eff.isFinite()||!eff.gt(0)||!next.isFinite()||\n     !next.gte(eff.times(1.5))||(i===0&&!native.eq(U.cost))||(i>0&&!native.gt(costs.at(-1))))return null;\n   costs.push(native);\n }\n const quote=balance=>{\n   const budget=balance.times(0.01),floor=balance.times(0.99);\n   let spent=D(0),left=balance,count=0;\n   for(const c of costs){\n    const rest=left.sub(c);\n    if(spent.plus(c).gt(budget)||rest.lt(floor))break;\n    spent=spent.plus(c);left=rest;count++;\n   }\n   return count;\n };\n const canReset=P.canArmageddon===true&&D(P.remnantsGain).gt(0)&&after.gt(stay);\n const rows=ARM_SHADOW_WINDOWS.map(t=>({\n   t,stay:quote(pool.plus(stay.times(t))),\n   now:canReset?quote(pool.plus(after.times(t))):null,\n   // Ten seconds of current production first, then reset at the *same* quoted future rate.\n   // This does not predict additional remnants earned while waiting, nor recovery or backup time.\n   wait:canReset&&t>=10?quote(pool.plus(stay.times(10)).plus(after.times(t-10))):null\n }));\n return {target:goal.cost,n,firstCost:String(costs[0]),stayRate:String(stay),afterRate:canReset?String(after):null,rows};\n}\nfunction armShadowText(w,p){\n try{\n   const slot=w.GameStorage?.currentSlot,now=Date.now(),goal=secondTarget(p),tag=goal?.cost;\n   if(tag!=='ee35'){armShadow=null;return '';}\n   if(document.hidden||w.GameStorage?.saves?.[slot]!==p||w.DivinityMilestone?.firstDivine?.isReached!==false||\n     w.DivinityMilestone?.divineDimensions?.isReached!==false||w.Autobuyer?.armageddon?.isActive===true||\n     w.Autobuyer?.endgame?.isActive!==false||!supplementalSafe(w,p)||!supplementalRSAllowed(w,p)){\n     armShadow=null;return '';\n   }\n   if(!armShadow||armShadow.p!==p||armShadow.slot!==slot||armShadow.tag!==tag||armShadow.n!==w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount||\n     armShadow.enabled!==(w.Pelle?.canArmageddon===true)||armShadow.at>now||now-armShadow.at>=5000){\n     armShadow={p,slot,tag,at:now,n:w.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount,enabled:w.Pelle?.canArmageddon===true,value:armShadowQuote(w,p,goal)};\n   }\n   if(!goal||w.BreakEternityUpgrade?.[goal.key]?.canBeBought===true||D(w.Currency.antimatter.value).gte(tag))return '';\n   const q=armShadow.value;if(!q)return '';\n   const line=q.rows.filter(r=>r.t===30||r.t===60).map(r=>r.t+' \uc0dd\uc0b0\ucd08: '+r.stay+' / '+(r.now??'\u2014')+' / '+(r.wait??'\u2014')).join(' \u00b7 ');\n   return '\ud30c\ud3b8 \uac15\ud654 1% \uc608\uc0b0 \uc608\uc0c1 \ub2e8\uacc4 \uc218 (\uc720\uc9c0 / \uc9c0\uae08 / 10\ucd08 \ub4a4): '+line+\n     '\\n\uc0dd\uc0b0\ub7c9: '+q.stayRate+' \u2192 '+(q.afterRate??'\ube44\uad50 \ubd88\uac00')+'/\uc0dd\uc0b0\ucd08 \u00b7 \ud55c \ucc28\ub840 \uc2e4\uc81c \uad6c\ub9e4 \ucd5c\ub300 8\ub2e8\uacc4 \u00b7 '+tag+' \uad6c\ub9e4 \uc2dc\uac04\uc740 \uc544\ub2d8 \u00b7 \uc790\ub3d9 \uc2e4\ud589 \uc548 \ud568';\n }catch(_){armShadow=null;return '';}\n}\n\nfunction assessArmageddon(w, p, decimal, milestone) {\n  const fail = reason => ({allowed:false,reason});\n  const D = decimal;\n  const ge = (a,b) => D(a).gte(b);\n  const store=w.GameStorage, P=w.Pelle, G=w.GalaxyGenerator, U=w.GalaxyGeneratorUpgrades?.RSMult;\n  const slot=store?.currentSlot;\n  if(p!==w.player||!Number.isSafeInteger(slot)||slot<0||slot>2||store?.saves?.[slot]!==p||store?.canSave?.()!==true)return fail('\ud65c\uc131 \uc138\uc774\ube0c \uc2ac\ub86f\uc774 \uc548\uc804\ud558\uc9c0 \uc54a\uc74c');\n  if(p.disablePostReality!==false||p.isGameEnd!==false||P?.isDoomed!==true||P?.hasGalaxyGenerator!==true||\n     P?.canArmageddon!==true||typeof P.armageddon!=='function'||p.dilation?.active!==true||\n     G?.isCapped!==false||G?.sacrificeActive!==false||p.celestials?.pelle?.galaxyGenerator?.phase!==5)return fail('\ud3a0\ub808 \ud6c4\ubc18 \uc77c\ubc18 \uc131\uc7a5 \uc0c1\ud0dc \uc544\ub2d8');\n  if(w.Autobuyer?.endgame?.isActive!==false||w.Autobuyer?.armageddon?.isActive===true||\n     w.AutomatorBackend?.isOn!==false||w.Alpha?.isRunning!==false||\n     w.LHC?.voidRunning!==false||w.LHC?.nullifiedVoidRunning!==false||\n     p.endgame?.overcharge?.isRunning!==false||\n     ['normal','infinity','eternity'].some(k=>p.challenge?.[k]?.current)||\n     ['Teresa','Effarig','Enslaved','V','Ra','Laitela'].some(k=>w[k]?.isRunning!==false)||\n     w.ui?.$viewModel?.modal?.progressBar!==undefined)return fail('\ub3c4\uc804\u00b7\uc790\ub3d9\ud654\u00b7\uc624\ud504\ub77c\uc778 \uc2dc\ubbac\ub808\uc774\uc158 \uacbd\uacc4');\n  const keeps=['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'];\n  if(!keeps.every(k=>w.PelleUpgrade?.[k]?.canBeApplied===true))return fail('\uc544\ub9c8\uac9f\ub3c8 \uc9c4\ud589 \ubcf4\uc874 \uc870\uac74 \ubbf8\ud655\uc778');\n  const C=w.Currency;\n  if(typeof milestone!=='string'||!/^ee\\d+$/.test(milestone)||!w.DC?.E9E15||\n     !ge(C?.antimatter?.value,w.DC.E9E15)||ge(C.antimatter.value,milestone))return fail('\ud604\uc7ac \ubc18\ubb3c\uc9c8 \uae30\ubc18 \ubaa9\ud45c \ubbf8\ud655\uc778 \ub610\ub294 \uc989\uc2dc \uad6c\ub9e4 \uac00\ub2a5');\n  const remaining=D(milestone).log10().log10().sub(D(C.antimatter.value).log10().log10());\n  if(!remaining.isFinite()||!remaining.gt(0))return fail('\ud604\uc7ac \uad6c\ub9e4 \ubaa9\ud45c\uac00 \uc774\ubbf8 \ub3c4\ub2ec\ub428');\n  if(w.EndgameMilestone?.fasterGalaxies?.isReached!==true||!U||U.currency!==C?.realityShards||!Number.isSafeInteger(U.boughtAmount)||\n     U.isAvailableForPurchase===false||typeof U.config?.effect!=='function')return fail('\ud604\uc2e4 \ud30c\ud3b8 \ubc30\uc728 \uad6c\ub9e4 \uc870\uac74 \ubbf8\ud655\uc778');\n  if(typeof w.EndgameUpgrade!=='function'||typeof w.EndgameMastery!=='function')return fail('\uc7a0\uae08 \uc870\uac74 \ud655\uc778 \ubd88\uac00');\n  if(!supplementalRSAllowed(w,p))return fail('\uc601\uad6c \ud574\uae08 \uc870\uac74 \ubcf4\ud638 \uc911');\n  const count=Number(p.endgames);\n  const origin=[p.records?.gameCreatedTime,p.records?.fullGameCompletions].map(String).join(':');\n  const cycle=origin+':'+String(p.endgames);\n  if(!/^[0-9]+:[0-9]+:[0-9]+$/.test(cycle)||!Number.isSafeInteger(count)||count<400)return fail('\uc138\uc774\ube0c \ud68c\ucc28 \uac80\uc99d \uc2e4\ud328');\n  const price=D(U.cost),effect=D(U.config.effect(U.boughtAmount)),nextEffect=D(U.config.effect(U.boughtAmount+1));\n  if(!price.isFinite()||!price.gt(0)||!effect.gt(0)||!ge(nextEffect,effect.times(1.5)))return fail('\uc740\ud558 \uc0dd\uc131 \uc774\ub4dd \uadfc\uac70 \ubd80\uc871');\n  const hold=D(C.realityShards.value), rate=D(P.realityShardGainPerSecond), future=D(P.nextRealityShardGain);\n  const need=price.times(100);\n  if(ge(hold,need))return fail('\uc544\ub9c8\uac9f\ub3c8 \uc5c6\uc774 1% \uc548\uc5d0\uc11c \ud30c\ud3b8 \uac15\ud654 \uad6c\ub9e4 \uac00\ub2a5');\n  if(!rate.isFinite()||!rate.gt(0)||!future.isFinite()||!future.gt(rate))\n    return fail('\ud30c\ud3b8 \uc0dd\uc0b0 \uc99d\uac00 \ubbf8\ud655\uc778');\n  const remnants=D(C.remnants.value), gain=D(P.remnantsGain);\n  // A positive gain need not double all prior Remnants. Other guards still require a real shard-upgrade advantage.\n  if(!remnants.isFinite()||remnants.lt(0)||!gain.isFinite()||!gain.gt(0))return fail('\ud655\uc778\ub41c \uc794\uc7ac \uc774\ub4dd \ubd80\uc871');\n  return {allowed:true,cycle,slot,target:milestone,remnants:String(remnants),count:String(count),\n    saved: {cp:String(C.celestialPoints.value),dp:String(C.doomedParticles.value),rsm:U.boughtAmount},\n    price:String(price),rate:String(rate),future:String(future)};\n}\n\n\n// Each separately confirmed request owns a durable, non-reusable token. Only one unresolved action per slot.\nlet armBusy=false,armBackupWaiting=false,armBackupInvalid=false,armNotice='',armPersistent=null,armDB=null,armRecoveryLookup=null;\nfunction armAttemptKey(scope,row) {\n return row.seq===undefined?scope:scope+':attempt:'+row.seq;\n}\nfunction armSeq(row) {\n const previous=row?.seq??0;\n return Number.isSafeInteger(previous)&&previous>=0&&previous<Number.MAX_SAFE_INTEGER?previous+1:null;\n}\nfunction armKey(p=game.player,slot=game.GameStorage?.currentSlot){\n return 'AD-Protected-Pelle-Armageddon-v1:'+JSON.stringify([key(p),slot]);\n}\nfunction readArmMarker(p=game.player){\n const raw=localStorage.getItem(armKey(p));\n if(raw===null)return null;\n const row=JSON.parse(raw);\n if(!row||row.cycle!==key(p)||row.slot!==game.GameStorage?.currentSlot||\n    !['intent','recover','done'].includes(row.phase)||!Array.isArray(row.levels)||row.levels.length!==10||\n    !row.levels.every(n=>Number.isSafeInteger(n)&&n>=1&&n<=10)||\n    typeof row.cp!=='string'||typeof row.dp!=='string'||!Number.isSafeInteger(row.rsm)||\n    typeof row.remnants!=='string'||!Number.isSafeInteger(row.at)||\n    (row.seq!==undefined&&(!Number.isSafeInteger(row.seq)||row.seq<1)))throw Error('\uc544\ub9c8\uac9f\ub3c8 \uc800\uc7a5 \uae30\ub85d \ubd88\uc77c\uce58');\n return row;\n}\nfunction armWrite(p,row){\n const k=armKey(p),raw=JSON.stringify(row);\n localStorage.setItem(k,raw);\n if(localStorage.getItem(k)!==raw)throw Error('\uc544\ub9c8\uac9f\ub3c8 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n}\nfunction getArmDB(){\n if(!armDB)armDB=new Promise((resolve,reject)=>{\n   const q=game.indexedDB.open('AD-protected-armageddon-v1',1);\n   q.onupgradeneeded=()=>q.result.createObjectStore('runs');\n   q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();resolve(q.result);};\n   q.onerror=q.onblocked=()=>reject(Error('\uc544\ub9c8\uac9f\ub3c8 \uae30\ub85d \uc800\uc7a5\uc18c \uc0ac\uc6a9 \ubd88\uac00'));\n });\n return armDB;\n}\nasync function armSaveReceipt(id,row,newIntent=false){\n const db=await getArmDB();\n return new Promise(resolve=>{\n   const tx=db.transaction('runs','readwrite',{durability:'strict'});\n   if(tx.durability!=='strict'){tx.abort();resolve('storage');return;}\n   const bucket=tx.objectStore('runs');\n   const q=newIntent?bucket.add(row,id):bucket.put(row,id);\n   tx.oncomplete=()=>resolve('written');\n   tx.onabort=()=>resolve(q.error?.name==='ConstraintError'?'exists':'storage');\n });\n}\nfunction armContinuity(p,row,minimum,verifySaved=false){\n try{\n  if(p!==game.player||!secondMatches(game,p,row.levels)||game.GalaxyGeneratorUpgrades?.RSMult?.boughtAmount!==row.rsm||\n     String(game.Currency.celestialPoints.value)!==row.cp||String(game.Currency.doomedParticles.value)!==row.dp||\n     !D(game.Currency.remnants.value).gte(minimum))return false;\n  const fault=localStorage.getItem('AD-Integrated-v4-fault'),journal=localStorage.getItem(RESET_JOURNAL);\n  if(fault!==row.fault||journal!==row.journal)return false;\n  if(!verifySaved)return true;\n  const s=game.GameStorage,raw=localStorage.getItem(s.localStorageKey),reader=game.GameSaveSerializer;\n  if(typeof raw!=='string'||!raw)return false;\n  const root=reader.deserialize(raw),disk=root?.saves?.[row.slot];\n  return Boolean(root?.current===row.slot&&disk&&key(disk)===row.cycle&&\n    row.levels.every((v,i)=>disk.breakEternityRebuyables?.[i]===v)&&\n    String(D(disk.endgame?.celestialPoints))===row.cp&&String(D(disk.endgame?.doomedParticles))===row.dp&&\n    disk.celestials?.pelle?.rebuyables?.galaxyGeneratorRSMult===row.rsm&&D(disk.celestials?.pelle?.remnants).gte(minimum));\n } catch(_){return false;}\n}\nfunction armNativeSnapshot(p){\n const api=game.GameStorage,ser=game.GameSaveSerializer,slot=api?.currentSlot;\n if(!Number.isSafeInteger(slot)||api?.saves?.[slot]!==p||game.player!==p||api.canSave()!==true)return null;\n const verified=monitorNativeSave(),raw=localStorage.getItem(api.localStorageKey);\n if(verified.nativeSaveWritten!==true||typeof raw!=='string'||raw!==ser.serialize({current:slot,saves:api.saves}))return null;\n return raw;\n}\nfunction armBackupOnce(p,plan,remaining){\n return new Promise(resolve=>{\n   if(!Number.isFinite(remaining)||remaining<250||!monitorEnabled||window.__AD_EE35_TAB_GATE__!=='owner'||offlineRecoveryWait()||\n      game.player!==p||game.GameStorage?.currentSlot!==plan.slot){resolve(null);return;}\n   const item=monitorEnqueue('manual_backup',true);\n   if(armSaveBoundary&&!armSaveBoundary.sealAfterNativeSave()){resolve(null);return;}\n   if(!item){resolve(null);return;}\n   const withdraw=()=>{const i=monitorQueue.indexOf(item);if(i>=0)monitorQueue.splice(i,1);};\n   const raw=localStorage.getItem(game.GameStorage.localStorageKey),ser=game.GameSaveSerializer;\n   try{\n    if(item.nativeSave?.nativeSaveWritten!==true){withdraw();resolve(null);return;}\n    const body=JSON.parse(item.body);\n    if(body.status?.cycle!==plan.cycle||typeof raw!=='string'||\n       raw!==ser.serialize({current:plan.slot,saves:game.GameStorage.saves})||\n       body.save!==ser.serialize(p)||!body.performance){withdraw();resolve(null);return;}\n   }catch(_){withdraw();resolve(null);return;}\n   const expires=Date.now()+remaining, expiresMono=performance.now()+remaining;\n   let ended=false;\n   const done=value=>{if(ended)return;ended=true;clearTimeout(timer);delete item.armReceipt;withdraw();resolve(value);};\n   const timer=setTimeout(()=>done(null),remaining);\n   item.armReceipt=result=>{\n     const r=result?.response;\n     done(Date.now()<=expires&&performance.now()<=expiresMono&&result?.ok===true&&r?.ok===true&&r.saveWritten===true&&r.performanceWritten===true&&\n          !r.saveError?{raw,at:Date.now(),cycle:plan.cycle,slot:plan.slot}:null);\n   };\n   monitorSend();\n });\n}\n// Select the next native unlocked opportunity from current cost, not ee labels.\n// A reachable purchase is always preferred over an Armageddon forecast.\nconst ARM_NATIVE_KEYS=['antimatterDimensionPow','infinityDimensionPow','timeDimensionPow','replicantiIntervalPow','tachyonParticlePow','galaxyScaleDelay','infinityPowerConversion','epMultiplierDelay','replicantiGalaxyPower','dilatedTimeMultiplier'];\nfunction armOpportunity(w,p,D){\n try{\n  if(p!==w.player||p.break2!==true||!Array.isArray(p.breakEternityRebuyables)||!w.DC?.E9E15)return null;\n  const am=D(w.Currency.antimatter.value),offers=[];\n  for(let id=0;id<ARM_NATIVE_KEYS.length;id++){\n   const key=ARM_NATIVE_KEYS[id],u=w.BreakEternityUpgrade?.[key],n=p.breakEternityRebuyables[id];\n   if(!u||!Number.isSafeInteger(n)||n<1||n>=10||u.boughtAmount!==n||u.isRebuyable!==true||u.isAvailableForPurchase!==true||u.isCapped===true||typeof u.purchase!=='function')continue;\n   const cost=D(u.cost);if(!cost.isFinite()||!cost.gt(0))continue;\n   offers.push({id,key,before:n,level:n+1,cost:String(cost),affordable:u.canBeBought===true&&am.minus(cost).gte(w.DC.E9E15)});\n  }\n  offers.sort((a,b)=>D(a.cost).cmp(b.cost)||a.id-b.id);\n  if(offers.some(x=>x.affordable))return {action:'purchase',offers:offers.filter(x=>x.affordable)};\n  return offers.length?{action:'forecast',target:offers[0],offers}:null;\n }catch(_){return null;}\n}\nfunction armNextSequence(marker){\n if(marker==null)return 1;\n if(marker.phase!=='done'||!Number.isSafeInteger(marker.seq)||marker.seq<1||marker.seq>=Number.MAX_SAFE_INTEGER)return null;\n return marker.seq+1;\n}\n\nfunction armAllowedPlan(p=game.player){\n try{\n   if(!p||p!==ref||key(p)!==cycle||!ee35ProtectedContext(game,p)||\n      window.__AD_EE35_TAB_GATE__!=='owner'||window.__AD_RECOVERY_PROTECTED_ACTIVATION_PENDING__!==undefined||\n      offlineRecoveryWait()||sessionStorage.getItem('AD_RECOVERY_TRIAL_HOLD')==='1'||readShardJournal()||!monitorEnabled)return {allowed:false,reason:'\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8\u00b7\uc800\uc7a5\u00b7\ubc31\uc5c5 \uc0c1\ud0dc \ubbf8\ud655\uc778'};\n   if(ee35ProtectedFailure?.cycle===cycle)return {allowed:false,reason:'\uc131\uc7a5 \uc911\uc9c0 \uae30\ub85d \ud655\uc778 \ud544\uc694'};\n   const marker=readArmMarker(p);\n   if((marker&&marker.phase!=='done')||armPersistent===armKey(p))return {allowed:false,reason:'\uc544\ub9c8\uac9f\ub3c8 \uc2e4\ud589 \ub610\ub294 \ubcf5\uad6c \uae30\ub85d \ud655\uc778 \ud544\uc694'};\n   if(armNextSequence(marker)===null)return {allowed:false,reason:'\uc2dc\ub3c4 \ubc88\ud638 \ud655\uc778 \ubd88\uac00'};\n   const run=JSON.parse(localStorage.getItem(growthKey(p,game.GameStorage.currentSlot))||'null');\n   if((run&&run.phase!=='run')||ee35FenceState?.phase==='writing'||ee35FenceState?.phase==='armed')\n     return {allowed:false,reason:'\uc131\uc7a5 \uad6c\ub9e4\uac00 \uc544\uc9c1 \uc800\uc7a5\ub418\uc9c0 \uc54a\uc74c'};\n   const lv=secondLevels(p),opportunity=armOpportunity(game,p,D),goal=opportunity?.target;\n   if(!lv||!secondMatches(game,p,lv)||opportunity?.action!=='forecast'||!goal)return {allowed:false,reason:'\ud604\uc7ac \uad6c\ub9e4 \uac00\ub2a5 \uac15\ud654 \uc6b0\uc120 \ub610\ub294 \ud655\uc778\ub41c \ubaa9\ud45c \uc5c6\uc74c'};\n   return {...assessArmageddon(game,p,D,goal.cost),seq:armNextSequence(marker),targetKey:goal.key,targetId:goal.id,targetLevel:goal.level};\n }catch(_){return {allowed:false,reason:'\uc544\ub9c8\uac9f\ub3c8 \uc548\uc804 \uc870\uac74\uc744 \ud655\uc778\ud560 \uc218 \uc5c6\uc74c'};}\n}\nfunction armReadReceipt(id){\n return getArmDB().then(db=>new Promise((resolve,reject)=>{\n   const q=db.transaction('runs','readonly').objectStore('runs').get(id);\n   q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);\n }));\n}\nfunction reconcileArmIntent(p,row){\n const scope=armKey(p),id=armAttemptKey(scope,row);\n if(armRecoveryLookup===id)return;\n armRecoveryLookup=id;\n void armReadReceipt(id).then(r=>{\n   const marker=readArmMarker(p);\n   if(game.player!==p||window.__AD_EE35_TAB_GATE__!=='owner'||armKey(p)!==scope||\n      !r||r.at!==row.at||r.cycle!==row.cycle||r.slot!==row.slot||r.seq!==row.seq||marker?.phase!=='intent'||marker.seq!==row.seq)return;\n   if(r.phase==='recover'&&typeof r.result==='string'&&r.result&&\n      typeof r.afterRemnants==='string'&&D(r.afterRemnants).gt(row.remnants)&&armContinuity(p,row,r.afterRemnants,true)){\n      armWrite(p,{...row,phase:'recover',afterRemnants:r.afterRemnants});\n   }else if(r.phase==='intent'&&typeof r.backup==='string'&&r.backup&&\n      localStorage.getItem(game.GameStorage.localStorageKey)===r.backup&&armContinuity(p,row,row.remnants,true)){\n      // The native disk is provably still the pre-action backup. Resume growth, never retry this intent.\n      armWrite(p,{...row,phase:'done'});armPersistent=null;armNotice='\uc774\uc804 \uc544\ub9c8\uac9f\ub3c8 \ubbf8\ud655\uc815 \u00b7 \uc7ac\uc2e4\ud589 \uc5c6\uc774 \uc131\uc7a5 \uc7ac\uac1c';\n   }\n }).catch(()=>{ /* Missing or unreadable evidence cannot authorize recovery. */ });\n}\nfunction armBarrier(p=game.player){\n if(armBusy&&armBackupWaiting){\n   if(armSaveBoundary?.valid())return true;\n   if(armOpportunity(game,p,D)?.action==='purchase')armBackupInvalid=true;\n   return false;\n }\n if(armBusy){lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 '+(armNotice||'\uc544\ub9c8\uac9f\ub3c8 \ubc31\uc5c5 \ud655\uc778 \uc911');return true;}\n let row;\n try{row=readArmMarker(p);}catch(_){lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 \uc544\ub9c8\uac9f\ub3c8 \uae30\ub85d \ud655\uc778 \ud544\uc694';return true;}\n if(!row||row.phase==='done')return false;\n integrated.resetReady=false;\n if(row.phase==='intent'){\n   reconcileArmIntent(p,row);\n   lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 \uc544\ub9c8\uac9f\ub3c8 \uacb0\uacfc \ubbf8\ud655\uc778 / \uc790\ub3d9 \uc7ac\uc2e4\ud589 \ucc28\ub2e8';\n   return true;\n }\n if(!armContinuity(p,row,row.afterRemnants,true)||!game.DC?.E9E15||!am().gte(game.DC.E9E15)||\n    !D(p.antimatter).gte(game.DC.E9E15)||!game.Pelle.isDoomed||p.dilation?.active!==true||game.GameStorage.canSave()!==true){\n   lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 \uc544\ub9c8\uac9f\ub3c8 \ud6c4 \ubc18\ubb3c\uc9c8\u00b7\uc800\uc7a5 \ud68c\ubcf5 \ub300\uae30';\n   return true;\n }\n try{armWrite(p,{...row,phase:'done'});armPersistent=null;armNotice='\uc544\ub9c8\uac9f\ub3c8 \uc644\ub8cc \u00b7 \uc548\uc804 \uc131\uc7a5 \uc7ac\uac1c';return false;}\n catch(_){lastGrowth='\uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \uc720\uc9c0 \u00b7 \ubcf5\uad6c \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328';return true;}\n}\nfunction armReloadSafe(p){\n if(armBusy)return false;\n try{const row=readArmMarker(p);return !row||row.phase==='done';}catch(_){return false;}\n}\n// The ACK is for the exact disk snapshot. Only a monotonic, display-only\n// counter in the active in-memory slot may advance while that ACK is in flight.\n// The native player must never be modified by snapshot comparison.\nfunction armBackupBoundary(ser, captured, disk, slot, saves) {\n try {\n  if(typeof captured!=='string'||!captured||captured!==disk||!Number.isSafeInteger(slot)||slot<0||slot>2||!saves?.[slot])return null;\n  const current={current:slot,saves}, active=saves[slot], before=ser.deserialize(captured);\n  if(before?.current!==slot)return null;\n  const b=before.saves?.[slot]?.news?.totalSeen,c=active.news?.totalSeen;\n  if(ser.serialize(current)===captured)return {news:null};\n  if(!Number.isSafeInteger(b)||b<0||!Number.isSafeInteger(c)||c<=b)return null;\n  const masked={...active,news:{...active.news,totalSeen:b}};\n  return ser.serialize({current:slot,saves:{...saves,[slot]:masked}})===captured?{news:c}:null;\n } catch(_){return null;}\n}\n\nfunction armReceiptBoundary(receipt){\n const api=game.GameStorage;\n return receipt&&receipt.slot===api?.currentSlot&&\n   armBackupBoundary(game.GameSaveSerializer,receipt.raw,localStorage.getItem(api.localStorageKey),api.currentSlot,api.saves);\n}\n// Only normal forward progress in the same live slot may request a new backup.\n// This never treats a stale receipt as consent to reset.\nfunction armRefreshable(p,receipt){\n try{\n   const api=game.GameStorage,ser=game.GameSaveSerializer,slot=api.currentSlot;\n   const before=ser.deserialize(receipt.raw),disk=ser.deserialize(localStorage.getItem(api.localStorageKey));\n   const old=before?.saves?.[slot],saved=disk?.saves?.[slot];\n   if(receipt.slot!==slot||before?.current!==slot||disk?.current!==slot||api.saves?.[slot]!==p||\n     !old||!saved||key(old)!==receipt.cycle||key(saved)!==receipt.cycle||key(p)!==receipt.cycle)return false;\n   for(const other of new Set([...Object.keys(before.saves),...Object.keys(disk.saves),...Object.keys(api.saves)])){\n     if(other===String(slot))continue;\n     const clone=(x)=>ser.serialize({save:x?.[other]??null});\n     if(clone(before.saves)!==clone(disk.saves)||clone(before.saves)!==clone(api.saves))return false;\n   }\n   const clock=p.lastUpdate, a=D(old.antimatter),b=D(saved.antimatter),c=D(p.antimatter);\n   return Number.isSafeInteger(old.lastUpdate)&&Number.isSafeInteger(saved.lastUpdate)&&Number.isSafeInteger(clock)&&\n     saved.lastUpdate>=old.lastUpdate&&clock>=saved.lastUpdate&&clock>old.lastUpdate&&\n     a.isFinite()&&b.isFinite()&&c.isFinite()&&b.gte(a)&&c.gte(b);\n }catch(_){return false;}\n}\nasync function armBackupFresh(p,plan,same,started,startedMono,within){\n for(let n=1;n<=3;n++){\n   if(armBackupInvalid)throw Error('\ubaa9\ud45c \uad6c\ub9e4 \uc6b0\uc120 \u00b7 \ubc31\uc5c5 \uc694\uccad \ucde8\uc18c');\n   if(!within()||!same())throw Error('\uc804\uccb4 \ubc31\uc5c5 \uc751\ub2f5 \ub610\ub294 \ud65c\uc131 \uc2ac\ub86f \uac80\uc99d \uc2e4\ud328');\n   const remaining=7500-Math.max(Date.now()-started,performance.now()-startedMono);\n   const receipt=await armBackupOnce(p,plan,remaining);\n   if(armBackupInvalid)throw Error('\ubaa9\ud45c \uad6c\ub9e4 \uc6b0\uc120 \u00b7 \ubc31\uc5c5 \uc694\uccad \ucde8\uc18c');\n   if(!receipt||!within()||!same())throw Error('\uc804\uccb4 \ubc31\uc5c5 \uc751\ub2f5 \ub610\ub294 \ud65c\uc131 \uc2ac\ub86f \uac80\uc99d \uc2e4\ud328: '+[!!receipt,within(),same(),armAllowedPlan(p).reason]);\n   if(armReceiptBoundary(receipt))return receipt;\n   if(n===3||!armRefreshable(p,receipt))throw Error('\ucd5c\uc2e0 \uc138\uc774\ube0c \ubc31\uc5c5 \ubbf8\ud655\uc778 \u00b7 \uc131\uc7a5 \uacc4\uc18d');\n   armNotice='\uc131\uc7a5\ubd84 \ud3ec\ud568\ud55c \ucd5c\uc2e0 \ubc31\uc5c5 \uc7ac\ud655\uc778 \u00b7 '+(n+1)+'/3';\n }\n throw Error('\ucd5c\uc2e0 \uc138\uc774\ube0c \ubc31\uc5c5 \ubbf8\ud655\uc778 \u00b7 \uc131\uc7a5 \uacc4\uc18d');\n}\n\n/* Isolated development: only suspend the two native intervals which mutate the\n * active save during the final transaction. Forecasting never uses this lock.\n * All boundaries must still be checked by the original executor. */\nfunction beginArmSaveBoundary(w,{clock=Date.now,mono=()=>performance.now(),schedule=setTimeout,unschedule=clearTimeout,limit=8000}={}){\n const p=w.player,S=w.GameStorage,G=w.GameIntervals,slot=S?.currentSlot;\n const entries=[G?.gameLoop,G?.save];\n if(!p||S?.saves?.[slot]!==p||S.canSave()!==true||!entries.every(e=>e?.isStarted===true&&typeof e.stop==='function'&&typeof e.start==='function'))return null;\n let ended=false,timer=null;\n const stopped=[],wall=clock(),start=mono();\n function close(){\n  if(ended)return;\n  ended=true;if(timer!==null)unschedule(timer);\n  // Resume the intervals we actually stopped, never the whole registry.\n  for(const e of stopped){try{if(!e.isStarted)e.start();}catch(err){console.error('[AD Armageddon] native interval resume failed',err);}}\n }\n function scope(){return !ended&&w.player===p&&S.currentSlot===slot&&S.saves[slot]===p&&S.canSave()===true&&clock()>=wall&&clock()-wall<limit&&mono()>=start&&mono()-start<limit&&stopped.length===2&&!entries[0].isStarted;}\n function valid(){return scope()&&!entries[1].isStarted;}\n function sealAfterNativeSave(){if(!scope())return false;if(entries[1].isStarted)entries[1].stop();return valid();}\n try{\n  for(const e of entries){e.stop();stopped.push(e);}\n  if(!valid()){close();return null;}\n  timer=schedule(close,limit);\n  return Object.freeze({valid,close,sealAfterNativeSave});\n }catch(_){close();return null;}\n}\n\nlet armSaveBoundary=null;\n\nfunction armAskOnce(event){\n if(event?.isTrusted!==true||armBusy)return;\n const p=game.player,plan=armAllowedPlan(p);\n if(!plan.allowed){armNotice=plan.reason;ui();return;}\n armNotice='\ucd5c\uc2e0 \uc774\ub4dd \uacc4\uc0b0 \ubc0f \uac80\uc99d\ub41c \ubc31\uc5c5 \ud544\uc694';ui();\n}\nasync function armExecuteOnce(p,plan,freshEvidence=null){\n if(armBusy||typeof freshEvidence!=='function'||!freshEvidence())return false;\n armBusy=true;armNotice='\uc544\ub9c8\uac9f\ub3c8 \uc804 \uc804\uccb4 \ubc31\uc5c5 \ub300\uae30';publishRecoveryHealth();ui();\n let id=null,intent=false,destructive=false;const scope=armKey(p);\n try{\n   const row={cycle:plan.cycle,slot:plan.slot,seq:plan.seq,at:Date.now(),phase:'intent',remnants:plan.remnants,\n      cp:plan.saved.cp,dp:plan.saved.dp,rsm:plan.saved.rsm,levels:secondLevels(p),\n      fault:localStorage.getItem('AD-Integrated-v4-fault'),journal:localStorage.getItem(RESET_JOURNAL)};\n   const same=()=>{\n     const fresh=armAllowedPlan(p);\n     return (!armSaveBoundary||armSaveBoundary.valid())&&(!freshEvidence||freshEvidence())&&fresh.allowed&&fresh.cycle===plan.cycle&&fresh.slot===plan.slot&&fresh.target===plan.target&&\n       fresh.remnants===plan.remnants&&fresh.seq===plan.seq&&armContinuity(p,row,row.remnants);\n   };\n   if(!same())throw Error('\ubc31\uc5c5 \uc804 \uc548\uc804 \uc870\uac74 \ubcc0\uacbd');\n   armSaveBoundary=beginArmSaveBoundary(game);\n   if(!armSaveBoundary)throw Error('\uae30\ubcf8 \uc131\uc7a5\u00b7\uc800\uc7a5 \uacbd\uacc4 \ubbf8\ud655\uc778');\n   armBackupInvalid=false;armBackupWaiting=true;\n   const started=Date.now(),startedMono=performance.now();\n   const within=()=>armSaveBoundary?.valid()===true&&Date.now()>=started&&Date.now()-started<7500&&performance.now()-startedMono<7500;\n   const receipt=await armBackupFresh(p,plan,same,started,startedMono,within);\n   armBackupWaiting=false;\n   const boundary=()=>armReceiptBoundary(receipt);\n   if(!within()||!boundary()||!same())throw Error('\uc804\uccb4 \ubc31\uc5c5 \uc751\ub2f5 \ub610\ub294 \ud65c\uc131 \uc2ac\ub86f \uac80\uc99d \uc2e4\ud328');\n   id=armAttemptKey(scope,row);\n   const outcome=await armSaveReceipt(id,{...row,backup:receipt.raw,backupAt:receipt.at},true);\n   if(outcome!=='written'){\n      if(outcome==='exists')armPersistent=scope;\n      throw Error(outcome==='exists'?'\uc774\ubbf8 \uc2e4\ud589 \uae30\ub85d\uc774 \uc788\uc5b4 \uc7ac\uc2e4\ud589\ud558\uc9c0 \uc54a\uc74c':'\uc2e4\ud589 \uc758\ub3c4 \uc800\uc7a5 \uc2e4\ud328');\n   }\n   intent=true;\n   const finalBoundary=boundary();\n   if(!finalBoundary||!same()||!within()||Date.now()-receipt.at>18000){\n     // The attempt token was reserved but the native action was never called.\n     // Retire only if still observing the exact owning slot; otherwise fail closed.\n     if(game.player===p&&armKey(p)===scope&&window.__AD_EE35_TAB_GATE__==='owner'&&\n        await armSaveReceipt(id,{...row,phase:'cancelled'})==='written'&&\n        game.player===p&&armKey(p)===scope&&window.__AD_EE35_TAB_GATE__==='owner'){\n       armWrite(p,{...row,phase:'done'});intent=false;\n     }\n     throw Error('\uc2e4\ud589 \uc9c1\uc804 \uc548\uc804 \uc870\uac74 \ubcc0\uacbd');\n   }\n   armWrite(p,row);armPersistent=scope;\n   destructive=true;\n   game.Pelle.armageddon(true);\n   const current=game.player,afterRemnants=String(game.Currency.remnants.value);\n   if(key(current)!==row.cycle||game.GameStorage?.currentSlot!==row.slot||\n      (finalBoundary.news!==null&&current.news?.totalSeen!==finalBoundary.news)||\n      !D(afterRemnants).gt(row.remnants)||!armContinuity(current,row,afterRemnants))\n      throw Error('\uc544\ub9c8\uac9f\ub3c8 \uacb0\uacfc \ub610\ub294 \uc77c\ubc18 \uc9c4\uc785 \ucc28\ub2e8 \ud655\uc778 \uc2e4\ud328');\n   const raw=armNativeSnapshot(current);\n   if(!raw||(finalBoundary.news!==null&&game.GameSaveSerializer.deserialize(raw)?.saves?.[row.slot]?.news?.totalSeen!==finalBoundary.news)||!armContinuity(current,row,afterRemnants,true))throw Error('\uc544\ub9c8\uac9f\ub3c8 \uc9c1\ud6c4 \uc804\uccb4 \uc800\uc7a5 \ud655\uc778 \uc2e4\ud328');\n   const next={...row,phase:'recover',afterRemnants};\n   if(await armSaveReceipt(id,{...next,backup:receipt.raw,backupAt:receipt.at,result:raw})!=='written')\n      throw Error('\uc544\ub9c8\uac9f\ub3c8 \uacb0\uacfc \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328');\n   if(window.__AD_EE35_TAB_GATE__!=='owner'||game.player!==current||!armContinuity(current,row,afterRemnants,true))\n     throw Error('\uacb0\uacfc \uc800\uc7a5 \ud6c4 \uac8c\uc784 \uc0c1\ud0dc \ubcc0\uacbd \u00b7 \uc790\ub3d9 \uc7ac\uc2e4\ud589 \ucc28\ub2e8');\n   armWrite(current,next);\n   armNotice='\uc544\ub9c8\uac9f\ub3c8 1\ud68c \uc2e4\ud589 \u00b7 \ubc18\ubb3c\uc9c8 \ud68c\ubcf5 \ub300\uae30';\n }catch(e){\n   if((intent||destructive)&&id)armPersistent=scope;\n   armNotice=String(e?.message??e).slice(0,120)+(intent?' \u00b7 \uc7ac\uc2dc\ub3c4 \ucc28\ub2e8':'');\n }finally{armSaveBoundary?.close();armSaveBoundary=null;armBackupWaiting=false;armBusy=false;publishRecoveryHealth();ui();}\n}\n\nfunction offlineRecoveryWait(){const S=game.GameStorage;return typeof S?.canSave!=='function'||game.ui?.$viewModel?.modal?.progressBar!==undefined||(!S.canSave()&&S.canSave(true));}\nfunction run(){if(window.__AD_EE35_TAB_GATE__!=='owner'){integrated.resetReady=false;return;}if(busy||!integrated.step1||!integrated.step2)return;busy=true;try{if(offlineRecoveryWait())return;const p=game.player;if(!p)return;const k=key(p);if(p!==ref||k!==cycle){owned=[];ref=p;cycle=k;pre=post=null;integrated.preReady=false;integrated.error=null;try{const f=JSON.parse(localStorage.getItem('AD-Integrated-v4-fault')||'null');if(f?.cycle===cycle)integrated.error=String(f.message);}catch(e){}lastGrowth='';lastSampleAt=-Infinity;lastResearchStage='';record('cycle_observed');}integrated.resetReady=false;if(integrated.paused||armBarrier(p))return;\n if(integrated.error!==EE35_LOW_REWARD){lastGrowth='\ud655\uc778\ub41c \uc800\ubcf4\uc0c1 \ubcf4\ud638 \uc800\uc7a5 \uc0c1\ud0dc \ub300\uae30';return;}\n ee35ProtectedTick(game,p);\n }catch(e){console.error('[AD v4.3]',e);try{cleanup();}catch(clean){console.error('[AD cleanup]',clean);}fail(e?.message||e);}finally{busy=false;try{if(!offlineRecoveryWait()&&!integrated.paused&&game.player&&key(game.player)===cycle)observeResearch();ui();}catch(e){console.error('[AD UI]',e);}}}\n    function createPerformanceLog(game, step, version) {\n        const storageKey='AD-Endgame-Performance-v1-step'+step;\n        const exportEvent='ad-endgame-performance-flush-v1';\n        const MAX_CYCLES=10, MAX_SEGMENTS=4, MAX_EVENTS=160, MAX_SAMPLES=40;\n        const now=()=>performance.now();\n        const val=x=>x==null?null:String(x).slice(0,180);\n        const list=x=>Array.isArray(x)?x.map(val):Object.prototype.toString.call(x)==='[object Set]'?Array.from(x,val):null;\n        const nums=x=>x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k,v])=>typeof v==='number'||typeof v==='string'||typeof v==='boolean'||(v&&typeof v.log10==='function')).map(([k,v])=>[k,val(v)])):null;\n        let data={schema:1,step,cycles:[]}, segment=null, group=null, playerRef=null, previous=null, lastSave=-Infinity, lastSample=-Infinity, urgent=false, storageError=null, failure=null;\n        try { const raw=localStorage.getItem(storageKey);if(raw){const parsed=JSON.parse(raw);if(parsed.schema===1&&parsed.step===step&&Array.isArray(parsed.cycles))data=parsed;else storageError='\uc774\uc804 \uae30\ub85d \ud615\uc2dd \ubd88\uc77c\uce58';} } catch(e){storageError=String(e.message||e);}\n        function safe(fn){try{return fn();}catch(e){failure=String(e?.message||e);return undefined;}}\n        function persist(force=false){if(!force&&!urgent&&now()-lastSave<15000)return;lastSave=now();try{let raw=JSON.stringify(data);const all=data.cycles.flatMap(c=>c.segments);while(raw.length>360000){const oldest=all.find(s=>s.samples.length>1||s.events.length>8);if(!oldest)break;if(oldest.samples.length>1){const n=Math.min(10,oldest.samples.length-1);oldest.samples.splice(0,n);oldest.droppedSamples+=n;}else{const n=Math.min(20,oldest.events.length-8);oldest.events.splice(0,n);oldest.droppedEvents+=n;}raw=JSON.stringify(data);}localStorage.setItem(storageKey,raw);storageError=null;urgent=false;}catch(e){storageError=String(e?.message||e);urgent=false;}}\n        function event(type, detail={}){if(!segment)return;const e={at:new Date().toISOString(),offsetMs:Math.round(now()-segment.monoStart),type,...detail};if(segment.events.length>=MAX_EVENTS){segment.events.shift();segment.droppedEvents++;}segment.events.push(e);}\n        function history(p){const r=p.records||{};return Object.fromEntries(['recentInfinities','recentEternities','recentRealities','recentEndgames'].map(k=>[k,Array.isArray(r[k])?r[k].slice(0,10).map(list):null]));}\n        function rewardRate(entry){try{const ms=Number(entry?.[1]);if(!Number.isFinite(ms)||ms<=0||typeof game.Decimal!=='function')return null;return {CPPerMinute:val(new game.Decimal(entry[2]).times(60000/ms)),DPPerMinute:val(new game.Decimal(entry[3]).times(60000/ms)),realMs:ms};}catch(e){return null;}}\n        function snapshot(p){const r=p.records||{},c=p.celestials||{},pe=c.pelle||{},g=pe.galaxyGenerator||{},e=p.endgame||{},m=p.endgameMasteries||{};return {\n            at:new Date().toISOString(),endgames:val(p.endgames),gameTime:val(r.thisEndgame?.time),gameRealMs:val(r.thisEndgame?.realTime),gameDoomMs:val(r.realTimeDoomed),\n            AM:val(p.antimatter),IP:val(p.infinityPoints),EP:val(p.eternityPoints),RM:val(p.reality?.realityMachines),iM:val(p.reality?.imaginaryMachines),iMCap:val(p.reality?.iMCap),realities:val(p.realities),infinities:val(p.infinities),eternities:val(p.eternities),\n            BEU:{active:p.break2===true,repeat:list(p.breakEternityRebuyables),once:list(p.breakEternityUpgrades)},packs:list(e.expansionPacks?.boughtPacks),CP:val(e.celestialPoints),DP:val(e.doomedParticles),celestialMatter:val(e.celestialMatter),masteries:list(m.masteries),permanentMasteries:list(m.permanentMasteries),masteryShop:{gg:val(m.ggBought),cp:val(m.cpBought),dp:val(m.dpBought)},endgameUpgrades:{bits:val(e.upgradeBits),rebuyables:nums(e.rebuyables),destructionUpgrades:list(e.pelleDestruction?.upgrades)},\n            glyphs:p.reality?.glyphs?.active?.filter(Boolean).map(x=>({type:x.type,level:val(x.level)}))??null,glyphSac:nums(p.reality?.glyphs?.sac),glyphInventoryCount:p.reality?.glyphs?.inventory?.filter(Boolean).length??null,alchemy:c.ra?.alchemy?.map(x=>val(x.amount))??null,raLevels:Object.fromEntries(Object.entries(c.ra?.pets||{}).map(([k,v])=>[k,val(v.level)])),vGoals:list(c.v?.runUnlocks),IUbits:val(p.reality?.imaginaryUpgradeBits),darkMatter:val(c.laitela?.darkMatter),darkEnergy:val(c.laitela?.darkEnergy),singularities:val(c.laitela?.singularities),darkMatterMult:val(c.laitela?.darkMatterMult),\n            EC:nums(p.eternityChalls),currentEC:val(p.challenge?.eternity?.current),TT:val(p.timestudy?.theorem),dilation:p.dilation?.active??null,TP:val(p.dilation?.tachyonParticles),DT:val(p.dilation?.dilatedTime),\n            doomed:pe.doomed??null,strikeBits:val(pe.progressBits),remnants:val(pe.remnants),shards:val(pe.realityShards),doomAM:val(pe.records?.totalEndgameAntimatter),pelleUpgrades:list(pe.upgrades),pelleRepeat:nums(pe.rebuyables),rifts:Object.fromEntries(Object.entries(pe.rifts||{}).map(([k,v])=>[k,{fill:val(v.fill),reducedTo:val(v.reducedTo),active:v.active??null}])),generator:{phase:val(g.phase),generated:val(g.generatedGalaxies),spent:val(g.spentGalaxies),unlocked:g.unlocked??null,sacrifice:g.sacrificeActive??null},\n            latestEndgame:Array.isArray(r.recentEndgames)?list(r.recentEndgames[0]):null,latestEndgameRate:rewardRate(r.recentEndgames?.[0])\n        };}\n        function key(p){return [p.records?.gameCreatedTime,p.records?.fullGameCompletions,p.endgames].map(String).join(':');}\n        function closeInterval(t){if(!segment||!previous)return;const dt=Math.max(0,t-previous.t);if(dt>2000){segment.time.unobserved+=dt;return;}const bucket=previous.hidden?'hiddenObserved':previous.mode==='active'?'activeVisible':previous.mode==='manual'?'manualVisible':previous.mode==='complete'?'completeWaitVisible':previous.mode==='fault'?'faultVisible':'waitingVisible';segment.time[bucket]+=dt;const s=segment.stages[previous.stage]??(segment.stages[previous.stage]={activeVisible:0,otherObserved:0,visits:0});s[previous.mode==='active'&&!previous.hidden?'activeVisible':'otherObserved']+=dt;}\n        function ensure(p){if(!p)return false;const k=key(p);if(segment&&group.key===k&&playerRef===p)return true;\n            if(segment){closeInterval(now());event('segment_end',{reason:group.key===k?'player_replaced':'cycle_changed'});segment.endedAt=new Date().toISOString();previous=null;}\n            const oldGroup=group;group=data.cycles.find(x=>x.key===k);if(!group){group={key:k,endgames:val(p.endgames),segments:[],droppedSegments:0};data.cycles.push(group);}else{data.cycles=data.cycles.filter(x=>x!==group);data.cycles.push(group);}while(data.cycles.length>MAX_CYCLES)data.cycles.shift();\n            const start=snapshot(p);segment={version,startedAt:start.at,monoStart:now(),endedAt:null,start,last:start,time:{activeVisible:0,manualVisible:0,waitingVisible:0,completeWaitVisible:0,faultVisible:0,hiddenObserved:0,unobserved:0},stages:{},markers:{},actions:{},historyObserved:{},events:[],samples:[],droppedEvents:0,droppedSamples:0};\n            if(group.segments.length>=MAX_SEGMENTS){group.segments.shift();group.droppedSegments++;}group.segments.push(segment);playerRef=p;previous=null;lastSample=-Infinity;lastHistory=history(p);\n            event('segment_start',{reason:oldGroup?'cycle_or_player_change':'page_start_or_reload'});\n            if(oldGroup&&oldGroup!==group)event('native_endgame_history_at_transition',{entry:start.latestEndgame,previousCycle:oldGroup.endgames,note:'May be a loaded save; verify continuity. Entry = game time, real ms, CP, DP, endgame multiplier.'});persist(true);return true;\n        }\n        let lastHistory=null;\n        function histories(p){const current=history(p);if(!lastHistory){lastHistory=current;return;}for(const k of Object.keys(current)){const a=current[k],b=lastHistory[k];if(!a?.length||!b?.length)continue;const sa=a.map(x=>JSON.stringify(x)),sb=b.map(x=>JSON.stringify(x));if(sa[0]===sb[0])continue;let n=0;while(n<sa.length&&sa[n]!==sb[0])n++;const count=n===sa.length?1:n;segment.historyObserved[k]=(segment.historyObserved[k]||0)+count;event('native_history_change',{history:k,observedMinimum:count,latest:a[0],ambiguous:n===sa.length});}lastHistory=current;}\n        function normalize(s){return String(s||'\uc0c1\ud0dc \ud655\uc778').replace(/\\s+/g,' ').replace(/\\b\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?%/gi,'#%').replace(/\\b\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?\ud68c/gi,'#\ud68c').replace(/\\b\\d+(?:\\.\\d+)?\\/\\d+\\b/g,'#/#').replace(/\\s+\\|.*$/,'').slice(0,120);}\n        function observe(p,mode,label){safe(()=>{if(!ensure(p))return;const t=now(),rawStage=normalize(label),stage=Object.keys(segment.stages).length>=160&&!segment.stages[rawStage]?'\uae30\ud0c0 \ub2e8\uacc4':rawStage,hidden=document.hidden===true;closeInterval(t);const changed=!previous||previous.mode!==mode||previous.stage!==stage||previous.hidden!==hidden;if(changed){const bucket=stage;segment.stages[bucket]??={activeVisible:0,otherObserved:0,visits:0};segment.stages[bucket].visits++;event('stage',{mode,stage:bucket,hidden});previous={t,mode,stage:bucket,hidden};}else previous={t,mode,stage,hidden};\n            if(urgent||t-lastSample>=10000||(changed&&t-lastSample>=1000)){histories(p);const s=snapshot(p);segment.last=s;if(segment.samples.length>=MAX_SAMPLES){segment.samples.shift();segment.droppedSamples++;}segment.samples.push({mode,stage,at:s.at,gameRealMs:s.gameRealMs,gameDoomMs:s.gameDoomMs,AM:s.AM,IP:s.IP,EP:s.EP,RM:s.RM,iM:s.iM,alchemy:s.alchemy,raLevels:s.raLevels,IUbits:s.IUbits,glyphSac:s.glyphSac,glyphs:s.glyphs,darkMatter:s.darkMatter,singularities:s.singularities,remnants:s.remnants,DT:s.DT,TP:s.TP,currentEC:s.currentEC,EC:s.EC,generator:s.generator,rifts:s.rifts});lastSample=t;}persist(false);});}\n        function mark(name,detail={}){safe(()=>{if(!ensure(game.player))return;if(segment.markers[name])return;const m={at:new Date().toISOString(),offsetMs:Math.round(now()-segment.monoStart),beforeFirstObservation:!previous,stage:previous?.stage??null,...detail};segment.markers[name]=m;event('marker',{name,...detail});urgent=true;});}\n        function invoke(name,fn,detail={}){safe(()=>{if(ensure(game.player)){const k=(previous?.stage||'\ucd08\uae30')+' | '+name;const a=segment.actions[k]??(segment.actions[k]={attempts:0,returnedTrue:0,returnedFalse:0,other:0,errors:0});a.attempts++;}});let result;try{result=fn();}catch(e){safe(()=>{const k=(previous?.stage||'\ucd08\uae30')+' | '+name;if(segment?.actions[k])segment.actions[k].errors++;event('action_error',{name,message:String(e?.message||e).slice(0,200)});});throw e;}safe(()=>{const k=(previous?.stage||'\ucd08\uae30')+' | '+name,a=segment?.actions[k];if(a)a[result===true?'returnedTrue':result===false?'returnedFalse':'other']++;if(name!=='purchase')event('action_request',{name,result:typeof result==='boolean'?result:null,...detail});});return result;}\n        function note(type,detail){safe(()=>{if(ensure(game.player)){event(type,detail);if(type==='fault'){segment.lastFault={at:new Date().toISOString(),...detail};persist(true);}}});}\n        function install(){safe(()=>{document.addEventListener(exportEvent,()=>safe(()=>persist(true)));window.addEventListener('pagehide',()=>safe(()=>{if(previous){closeInterval(now());previous=null;}persist(true);}));document.addEventListener('visibilitychange',()=>safe(()=>{if(previous){const t=now();closeInterval(t);previous={...previous,t,hidden:document.hidden===true};}persist(true);}));\n        });}\n\n        // Read-only ETA based on full comparable measured runs; never controls gameplay.\n        function profile(s){return JSON.stringify([s?.masteries?.slice().sort(),s?.permanentMasteries?.slice().sort(),s?.masteryShop,s?.endgameUpgrades,s?.CP,s?.DP,s?.BEU,s?.packs]);}\n        function estimate(label){return safe(()=>{\n            if(!segment||!group||playerRef!==game.player||group.key!==key(game.player))return null;\n            const stage=normalize(label), current=segment.stages, samples=[];\n            const stop=step===1?'step1_stopped':'step2_prestige_stop_confirmed';\n            const origin=group.key.split(':').slice(0,-1).join(':');\n            for(const c of data.cycles){\n                if(c===group||c.key.split(':').slice(0,-1).join(':')!==origin||!Number.isFinite(Number(c.endgames))||Number(c.endgames)>=Number(group.endgames)||Number(group.endgames)-Number(c.endgames)>10||c.segments.length!==1||c.droppedSegments)continue;\n                const h=c.segments[0],m=h.markers?.[stop],t=h.time||{};\n                if(!m||m.beforeFirstObservation||h.start?.doomed!==false||h.start?.gameRealMs==null||!(Number(h.start.gameRealMs)>=0&&Number(h.start.gameRealMs)<=10000)||!(t.activeVisible>0)||t.manualVisible>0||t.faultVisible>0||t.hiddenObserved>0||t.unobserved>0||profile(h.start)!==profile(segment.start))continue;\n                if(step===2&&!h.markers?.pelle_entry_confirmed)continue;\n                const order=Object.keys(h.stages||{}).filter(k=>h.stages[k].activeVisible>0&&(step!==1||!k.includes('\uc2a4\ud15d 1-B')));\n                const index=order.indexOf(stage);if(index<0)continue;\n                let remaining=0, overrun=false;\n                for(let i=0;i<order.length;i++){\n                    const k=order[i],old=h.stages[k],cur=current[k];\n                    // Earlier recurring stages may still be visited; earlier one-off stages are complete.\n                    if(i<index&&(!cur||old.visits<=1||cur.visits>=old.visits))continue;\n                    if(i!==index&&cur&&cur.visits>=old.visits&&i>index)continue;\n                    const rest=old.activeVisible-(cur?.activeVisible||0);\n                    if(i===index&&rest<=0)overrun=true;\n                    remaining+=Math.max(0,rest);\n                }\n                samples.push({remaining,overrun,version:h.version});\n            }\n            if(!samples.length)return null;\n            const values=samples.map(x=>x.remaining).sort((a,b)=>a-b),mid=Math.floor(values.length/2),ms=values.length%2?values[mid]:(values[mid-1]+values[mid])/2;\n            const overrun=samples.every(x=>x.overrun);\n            return {ms,overrun,n:samples.length,versions:[...new Set(samples.map(x=>x.version))]};\n        });}\n        let etaCache=null;\n        function etaText(label){const k=String(game.player?.endgames)+'|'+normalize(label);if(etaCache?.player===game.player&&etaCache.key===k&&now()-etaCache.at<1000)return etaCache.text;const x=estimate(label);const text=etaFormat(x);etaCache={player:game.player,key:k,at:now(),text};return text;}\n        function etaFormat(x){if(!x)return '\uc608\uc0c1 \uc2dc\uac04 \uacc4\uc0b0 \uc911';if(x.overrun||!(x.ms>0))return '\uc608\uc0c1 \uc2dc\uac04 \uc7ac\uacc4\uc0b0 \uc911 (\ub2e8\uacc4 \uc9c0\uc5f0)';const sec=Math.max(1,Math.ceil(x.ms/1000/5)*5);return '\uc608\uc0c1 \ub0a8\uc740 \uc2dc\uac04 \uc57d '+(sec>=3600?Math.floor(sec/3600)+'\uc2dc\uac04 ':'')+(sec>=60?Math.floor(sec%3600/60)+'\ubd84 ':'')+sec%60+'\ucd08';}\n        // Compact diagnostics survive trimming of detailed samples/events.\n        function diagnostic(name,detail){safe(()=>{if(!ensure(game.player))return;segment.diagnostics??={};const d=segment.diagnostics[name]??(segment.diagnostics[name]={count:0,first:null,last:null});const t=now();if(d.last&&t-d.last.offsetMs-segment.monoStart<5000)return;const sample={offsetMs:Math.round(t-segment.monoStart),...(typeof detail==='function'?detail():detail)};d.count++;d.first??=sample;d.last=sample;});}\n        function decision(name){safe(()=>{if(!ensure(game.player))return;segment.decisions??={};segment.decisions[name]=(segment.decisions[name]||0)+1;});}\n        return {observe,mark,invoke,note,install,estimate,etaText,diagnostic,decision, exportData(){persist(true);return {step,version,storageError,telemetryError:failure,data};}};\n    }\n\n\n(function() {\n    'use strict';\n\n    const win = window;\n    if(window===top||window.origin!=='null')return;\n\n    const STEP1_INSTANCE='__AD_ENDGAME_STEP1_V335__';\n    if(win[STEP1_INSTANCE]||win.__AD_ENDGAME_STEP1_V334__||win.__AD_ENDGAME_STEP1_V333__||win.__AD_ENDGAME_STEP1_V332__)return;\n    win[STEP1_INSTANCE]=true;\n    // Read-only telemetry: no game writes, no API monkeypatches, no network.\n    const perf1=createPerformanceLog(win,1,'4.3/3.35');\n    const RA = (function(){\n    const CONFIG={target:25, minSwitchMs:15000, tickMs:250, buyInterval:1000};\n    const TYPES={P:'power',I:'infinity',R:'replication',T:'time',D:'dilation',E:'effarig',Y:'reality'};\n    const PETS=['teresa','effarig','enslaved','v'];\n    const NAMES={teresa:'\ud14c\ub808\uc0ac',effarig:'\uc5d0\ud30c\ub9ac\uadf8',enslaved:'\uc774\ub984 \uc5c6\ub294 \uc790\ub4e4',v:'V'};\n    const TREE='11,21,22,31,32,33,41,42,51,61,62,71,72,73,81,82,83,91,92,93,101,102,103,111,121,122,123,131,132,133,141,142,143,151,161,162,171,181,191,192,193,201,211,212,213,214,221,222,223,224,225,226,227,228,231,232,233,234|0';\n    const STATE={running:false,status:'\ub300\uae30 \uc911',focus:null,lastSwitch:0,lastBuy:0,lastAction:0,restore:[],note:'Stage 1\u00b72 \uc644\ub8cc \ud6c4 \uc790\ub3d9 \uc2dc\uc791',warnings:{},steps:0};\n    function parseDecimalParts(val) {\n        if (val === null || val === undefined) return { m: NaN, e: NaN };\n        if (typeof val === 'object' || typeof val === 'function') {\n            if (val.sign === 0) return { m: 0, e: 0 };\n            if (typeof val.mantissa === 'number' && typeof val.exponent === 'number' && Number.isFinite(val.mantissa) && Number.isFinite(val.exponent)) {\n                return { m: val.mantissa, e: val.exponent };\n            }\n            // Explicit conversion via textual representation of the logarithm, never implicit coercion.\n            if (typeof val.log10 === 'function') {\n                const log = val.log10();\n                const n = typeof log === 'number' ? log : Number(String(log));\n                if (Number.isFinite(n)) return { m: Math.pow(10, n - Math.floor(n)), e: Math.floor(n) };\n                if (n === Infinity || (typeof val.layer === 'number' && val.layer >= 2 && val.sign > 0 && val.mag > 0)) return { m: 1, e: Infinity };\n            }\n        }\n        const text = String(val).trim();\n        const match = /^([+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+))(?:e([+-]?\\d+(?:\\.\\d+)?))?$/i.exec(text);\n        if (!match) return { m: NaN, e: NaN };\n        const m = Number(match[1]), e = Number(match[2] || 0);\n        if (m === 0) return { m: 0, e: 0 };\n        const shift = Math.floor(Math.log10(Math.abs(m)));\n        return { m: m / Math.pow(10, shift), e: e + shift };\n    }\n    function getExp(val) {\n        const {m,e} = parseDecimalParts(val);\n        if (m === 0) return -Infinity;\n        return m > 0 ? e + Math.log10(m) : NaN;\n    }\n    function getNum(val) {\n        if (typeof val === 'number') return val;\n        const {m,e} = parseDecimalParts(val);\n        return m === 0 ? 0 : m * Math.pow(10,e);\n    }\n    function fmtDec(val) {\n        if (val == null) return '\ud655\uc778 \ubd88\uac00';\n        const {m,e} = parseDecimalParts(val);\n        if (Number.isNaN(m) || !Number.isFinite(e)) return String(val);\n        if (m === 0) return '0';\n        return e >= 0 && e < 6 ? (m * Math.pow(10,e)).toLocaleString('ko-KR',{maximumFractionDigits:2}) : `${m.toFixed(2)}e${e}`;\n    }\n\n    const pet=k=>win.Ra.pets[k];\n    const level=k=>getNum(pet(k).level);\n    const target=()=>Math.min(CONFIG.target,getNum(win.Ra.levelCap));\n    function requireAPI(obj,key){if(typeof obj?.[key]!=='function')throw Error(key+' API \ud655\uc778 \ud544\uc694');}\n    function hold(obj,k,v){if(!obj||!(k in obj))return; if(!STATE.restore.some(x=>x[0]===obj&&x[1]===k))STATE.restore.push([obj,k,obj[k]]); if(obj[k]!==v)obj[k]=v;}\n    function stop(reason){post.iu42WaitSince=null;stopAlchemyAuto();resetCapClock();resetPostClock();restoreGlyphAutoAdjust();if(post.iuRun?.id===24)iuFinalRestoreNegative();else releaseNegative();try{releaseIU15Lock();}catch(e){STATE.warnings.iu15Lock='IU35 \uc7a0\uae08 \ubcf5\uad6c \ud655\uc778 \ud544\uc694: '+String(e.message||e);}STATE.running=false;STATE.status=reason;for(const [o,k,v] of STATE.restore.splice(0).reverse()){try{o[k]=v;}catch(e){console.warn(e);}} syncGlyphCleanup();render();}\n    function safe(key,fn){try{fn();delete STATE.warnings[key];}catch(e){STATE.warnings[key]=String(e.message||e);}}\n    function act(fn,ms=1500){if(Date.now()-STATE.lastAction<ms)return false;STATE.lastAction=Date.now();fn();return true;}\n    function guard(){\n        const p=win.player,A=win.AutomatorBackend;\n        hold(win.Autobuyer?.reality,'isActive',false);if(!alchemyAutoOwns()){hold(A?.state,'repeat',false);hold(A?.state,'forceRestart',false);}\n        hold(p.options,'retryCelestial',false);hold(p.reality,'respec',false);hold(p.celestials.ra,'disCharge',false);\n        // Ordinary reality rewards use the game's enabled auto-clean. Keep manual cleanup\n        // for explicit space checks and alchemy batches; targeted sacrifice suspends auto-clean.\n        if(post.stage!=='\ud76c\uc0dd \uac31\uc2e0 (\ucd5c\uc18c 5\ucd08)')syncGlyphCleanup();\n        // Shared dynamic filter owns selection settings.\n        if(typeof p.reality.autoEC==='boolean')p.reality.autoEC=![4,12].includes(getNum(p.challenge?.eternity?.current));\n        if(!alchemyAutoOwns()&&(A?.isOn===true||A?.isRunning===true)){requireAPI(A,'stop');A.stop();if(A.isOn===true||A.isRunning===true)throw Error('\uc624\ud1a0\uba54\uc774\ud130 \uc815\uc9c0 \uc2e4\ud328');}\n        if(win.BlackHoles?.arePaused===true){requireAPI(win.BlackHoles,'togglePause');win.BlackHoles.togglePause();}\n        const en=p.celestials.enslaved;\n        // Memory chunks need actual play, not stored real time. Keep storage disabled during farming.\n        for(const k of ['isStoring','isStoringReal','autoStoreReal'])hold(en,k,false);\n        syncPulse();\n    }\n    const active=()=>win.player.reality.glyphs.active.filter(g=>g&&g.type!=='companion');\n    const inv=()=>win.player.reality.glyphs.inventory.filter(Boolean);\n    const pool=()=>[...active(),...inv()];\n    const cmp=(a,b)=>a===b?0:a>b?1:-1;\n    const effects=g=>{const n=getNum(g.effects);return Number.isSafeInteger(n)?(n>>>0).toString(2).replace(/0/g,'').length:0;};\n    const score=(a,b)=>cmp(getExp(b.level),getExp(a.level))||cmp(getNum(b.strength),getNum(a.strength));\n    const erank=(a,b)=>cmp(Number(getNum(b.strength)>=3.5&&effects(b)>=7),Number(getNum(a.strength)>=3.5&&effects(a)>=7))||cmp(Number(getNum(b.strength)>=3.5),Number(getNum(a.strength)>=3.5))||score(a,b);\n    const letters=gs=>gs.map(g=>Object.keys(TYPES).find(k=>TYPES[k]===g.type)||'?').join('');\n    function preset(k){\n        const hasE=pool().some(g=>g.type==='effarig');\n        if(k==='teresa')return hasE?'EPIII':'PPIII';\n        if(k==='effarig')return hasE?'EPIRT':'PIRTD';\n        if(k==='enslaved')return 'RRRTT';\n        if(k==='v')return getNum(win.Tesseracts?.bought)>=6?'RRIII':getExp(win.player.reality.imaginaryMachines)>=Math.log10(2e5)?'RRRII':'RRRRI';\n        return 'PIRTD';\n    }\n    const comboMatch=(combo)=>letters(active()).split('').sort().join('')===combo.split('').sort().join('')&&(!combo.includes('E')||!pool().some(perfectEffarig)||active().some(perfectEffarig));\n    function plannedCombo(k){const slots=getNum(win.Glyphs.activeSlotCount), c=win.player.reality.glyphs.active.filter(g=>g?.type==='companion').length;if(!Number.isSafeInteger(slots)||slots-c<5)throw Error('\uc77c\ubc18 \uae00\ub9ac\ud504 \uc2ac\ub86f 5\uac1c \ud544\uc694');return preset(k);}\n    function equip(combo){\n        if(comboMatch(combo))return true;\n        if(win.Ra.isRunning)throw Error('Ra \uc885\ub8cc \ud6c4 \uae00\ub9ac\ud504 \uad50\uccb4 \ud544\uc694');\n        const G=win.Glyphs, all=pool(), chosen=[];\n        for(const c of combo){const t=TYPES[c],g=all.filter(g=>g.type===t&&!chosen.includes(g)).sort(t==='effarig'?erank:score)[0];if(!g)throw Error('\uae00\ub9ac\ud504 \ubd80\uc871: '+c);chosen.push(g);}\n        if(win.player.reality.glyphs.active.some(g=>g?.type==='companion'))throw Error('\ub3d9\ubc18\uc790 \uae00\ub9ac\ud504\uac00 \uc7a5\ucc29\ub418\uc5b4 \uc788\uc74c: \uc218\ub3d9 \uad50\uccb4 \ud544\uc694');\n        if(!waitGlyphSpace(active().length)){STATE.note='\uae00\ub9ac\ud504 \uad50\uccb4 \uacf5\uac04 \ud655\ubcf4 \ub300\uae30 ('+getNum(G.freeInventorySpace)+'/'+active().length+')';return false;}\n        requireAPI(G,'unequipAll');requireAPI(G,'equip');if(active().length)G.unequipAll(true);\n        if(active().length)throw Error('\uae00\ub9ac\ud504 \ud574\uc81c \uc2e4\ud328');\n        for(let i=0;i<chosen.length;i++){if(!inv().includes(chosen[i]))throw Error('\uc778\ubca4\ud1a0\ub9ac\uc5d0\uc11c \uc120\ud0dd \uae00\ub9ac\ud504 \ud655\uc778 \uc2e4\ud328');G.equip(chosen[i],i);}\n        if(!comboMatch(combo))throw Error('\uae00\ub9ac\ud504 \uc7a5\ucc29 \uac80\uc99d \uc2e4\ud328');syncGlyphCleanup();return true;\n    }\n    function resetOnly(){syncGlyphCleanup();requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));if(win.Ra.isRunning)throw Error('Ra \ud604\uc2e4 \uc885\ub8cc \uc2e4\ud328');}\n    function enter(k,combo){\n        cleanupExtras();\n        const wasRunning=win.Ra.isRunning; if(wasRunning)resetOnly();\n        if(!equip(combo))return false; if(!wasRunning)resetOnly();\n        if(!comboMatch(combo))throw Error('\ucd08\uae30\ud654 \ud6c4 \uae00\ub9ac\ud504 \ubcc0\uacbd\ub428');\n        requireAPI(win.Ra,'initializeRun');win.Ra.initializeRun();if(win.Ra.isRunning!==true)throw Error('Ra \uc9c4\uc785 \uc2e4\ud328');\n        STATE.focus=k;STATE.lastSwitch=Date.now();STATE.steps++;STATE.note='Ra \uc9c4\uc785: '+NAMES[k]+' / '+combo;return true;\n    }\n    function chooseFocus(){\n        // Open the next pet as quickly as possible; then unlock key multipliers before maxing levels.\n        const cap=target();\n        for(const [k,l] of [['teresa',8],['effarig',8],['enslaved',8],['v',10],['teresa',10],['effarig',15],['enslaved',15],['teresa',15],['v',15]]){\n            if(pet(k).isUnlocked===true&&level(k)<Math.min(l,cap))return k;\n        }\n        return PETS.find(k=>pet(k).isUnlocked===true&&level(k)<cap)||null;\n    }\n    function milestone(){\n        const R=win.Ra;requireAPI(R,'checkForUnlocks');R.checkForUnlocks();\n        // Buy affordable recollection/fragmentation first; respect only native caps.\n        for(const k of PETS){const p=pet(k);if(p.isUnlocked!==true)continue;\n            for(let i=0;i<20;i++){\n                let bought=false;\n                for(const [canKey,capKey,method] of [['canBuyMemoryUpgrade','memoryUpgradeCapped','purchaseMemoryUpgrade'],['canBuyChunkUpgrade','chunkUpgradeCapped','purchaseChunkUpgrade']]){\n                    if(p[canKey]===true&&p[capKey]===false){requireAPI(p,method);p[method]();bought=true;}\n                }\n                if(!bought)break;\n            }\n            for(let i=0;i<10&&level(k)<target();i++){\n                if(typeof p.memories?.gte==='function' ? !p.memories.gte(p.requiredMemories) : !(getExp(p.memories)>=getExp(p.requiredMemories)))break;\n                const before=level(k);p.levelUp();if(level(k)<=before)break;\n            }\n        }\n        R.checkForUnlocks();syncPulse();\n    }\n    function buy(group){for(const u of group?.all||[])if((group!==win.ImaginaryUpgrades||step1IUAllowed(u))&&u?.canBeBought===true&&typeof u.purchase==='function')u.purchase();}\n    function buyTesseracts(){\n        const T=win.Tesseracts;if(!T||typeof T.canBuyTesseract!=='boolean')throw Error('Tesseracts \uad6c\ub9e4 API \uc5c6\uc74c');\n        if(T.canBuyTesseract!==true)return;\n        const before=getNum(T.bought);\n        if(typeof T.buyMaxTesseract==='function')T.buyMaxTesseract();\n        if(getNum(T.bought)===before&&T.canBuyTesseract===true){requireAPI(T,'buyTesseract');T.buyTesseract();}\n    }\n    function restoreGlyphAutoAdjust(){\n        const e=win.player?.celestials?.effarig;\n        if(!e||typeof e.autoAdjustGlyphWeights!=='boolean')return;\n        e.autoAdjustGlyphWeights=true;post.glyphWeightOverride=false;\n        if(e.autoAdjustGlyphWeights!==true)STATE.warnings.glyphWeight='\uae00\ub9ac\ud504 \uac00\uc911\uce58 \uc790\ub3d9 \uc870\uc808 ON \ubcf5\uad6c \ud655\uc778 \ud544\uc694';\n        else delete STATE.warnings.glyphWeight;\n    }\n    function setManualGlyphWeight100(){\n        const e=win.player?.celestials?.effarig,w=e?.glyphWeights;\n        if(!e||typeof e.autoAdjustGlyphWeights!=='boolean'||!w)throw Error('\uae00\ub9ac\ud504 \uac00\uc911\uce58 API \ud655\uc778 \ud544\uc694');\n        for(const k of ['ep','repl','dt','eternities'])if(!(k in w))throw Error('\uae00\ub9ac\ud504 \uac00\uc911\uce58 '+k+' API \ud655\uc778 \ud544\uc694');\n        e.autoAdjustGlyphWeights=false;w.ep=100;w.repl=0;w.dt=0;w.eternities=0;post.glyphWeightOverride=true;\n        if(e.autoAdjustGlyphWeights!==false||w.ep!==100||w.repl!==0||w.dt!==0||w.eternities!==0)throw Error('\ud5c8\uc218 \uc5c5\uadf8\ub808\uc774\ub4dc 12 \uac00\uc911\uce58 \uc124\uc815 \ud655\uc778 \uc2e4\ud328');\n    }\n    function releaseHold(obj,key){const i=STATE.restore.findIndex(x=>x[0]===obj&&x[1]===key);if(i<0)return;const [o,k,v]=STATE.restore.splice(i,1)[0];try{o[k]=v;}catch(e){console.warn(e);}}\n    function iu15IDBuyer(){const group=win.Autobuyer?.infinityDimension;if(typeof group==='function')return group(1);return group?.oneIndexed?.[1]||group?.[1]||null;}\n    function saveIU15LockOwnership(owned){if(!iu15OwnershipKey)throw Error('IU35 \uc7a0\uae08 \ubcf5\uad6c \ud0a4 \ud655\uc778 \ud544\uc694');try{if(owned)localStorage.setItem(iu15OwnershipKey,'1');else localStorage.removeItem(iu15OwnershipKey);post.iu15LockOwned=owned;}catch(e){throw Error('IU35 \uc7a0\uae08 \ubcf5\uad6c \uc0c1\ud0dc \uc800\uc7a5 \uc2e4\ud328');}}\n    function releaseIU15Lock(){if(!post.iu15LockOwned)return;const u=imaginaryUpgrade(15);if(u.hasPlayerLock===true){requireAPI(u,'setMechanicLock');u.setMechanicLock(false);if(u.hasPlayerLock!==false)throw Error('\uac8c\uc784 \uc7a0\uae08 \ud574\uc81c \ud655\uc778 \uc2e4\ud328');}saveIU15LockOwnership(false);}\n    function iu15NoID1(){const value=win.player.requirementChecks?.reality?.maxID1;if(typeof value?.eq==='function')return value.eq(0);if(typeof value==='number'&&Number.isFinite(value))return value===0;throw Error('IU35 maxID1 Decimal \ud655\uc778 \ud544\uc694');}\n    function holdIU15Automation(){stopExistingAutomator();hold(win.Autobuyer?.reality,'isActive',false);hold(win.Autobuyer?.bigCrunch,'isActive',false);hold(win.Autobuyer?.eternity,'isActive',false);hold(win.player.options,'retryCelestial',false);hold(win.player.reality,'respec',false);const buyer=iu15IDBuyer();if(buyer){if(typeof buyer.isActive!=='boolean')throw Error('IU35 ID1 \uc790\ub3d9 \uad6c\ub9e4\uae30 \uc0c1\ud0dc API \ud655\uc778 \ud544\uc694');hold(buyer,'isActive',false);}}\n    function ensureIU15Lock(u){if(u.isBought===true||u.isAvailableForPurchase===true){releaseIU15Lock();return false;}requireAPI(u,'setMechanicLock');if(u.hasPlayerLock!==true){u.setMechanicLock(true);if(u.hasPlayerLock!==true)throw Error('IU35 \uac8c\uc784 \uc7a0\uae08 \uc124\uc815 \uc2e4\ud328');try{saveIU15LockOwnership(true);}catch(e){u.setMechanicLock(false);throw e;}}if(u.hasPlayerLock!==true)throw Error('IU35 \uac8c\uc784 \uc7a0\uae08 \uc124\uc815 \ud655\uc778 \uc2e4\ud328');if(u.isPossible===true&&u.isLockingMechanics!==true)throw Error('IU35 ID \uad6c\ub9e4 \uc7a0\uae08 \ub3d9\uc791 \ud655\uc778 \uc2e4\ud328');return true;}\n    function waitForIU15Reality(){const pending=post.iu15Pending,reward=recentReward();if(!pending)return false;if(reward&&reward!==pending.reward){post.iu15Pending=null;if(!iu15NoID1()){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \ud604\uc2e4 \uc7ac\uc2dc\ub3c4';STATE.note='\ud604\uc2e4 \ubcf4\uc0c1\uc740 \uac31\uc2e0\ub410\uc9c0\ub9cc \ud604\uc7ac \ud604\uc2e4\uc758 ID1 \uae30\ub85d\uc774 0\uc774 \uc544\ub2d8 \u00b7 \uc790\ub3d9 \uad6c\ub9e4 \ucc28\ub2e8 \ud6c4 \uc7ac\uc2dc\ub3c4';return true;}STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \ud604\uc2e4 \ud655\uc778 \uc644\ub8cc';STATE.note='\ucd5c\uadfc \ud604\uc2e4 \ubcf4\uc0c1 \uac31\uc2e0 \ubc0f ID1 \ubbf8\ubcf4\uc720 \ud655\uc778';return false;}if(pending.failed===true){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \ud655\uc778 \ub300\uae30';STATE.note='\ucd5c\uadfc \ud604\uc2e4 \ubcf4\uc0c1 \uae30\ub85d\uc774 \uac31\uc2e0\ub418\uc9c0 \uc54a\uc544 \ucd94\uac00 \ud604\uc2e4\uc744 \uba48\ucdc4\uc2b5\ub2c8\ub2e4 \u00b7 \uc9c4\ub2e8 \ud655\uc778';return true;}if(Date.now()-pending.at>=30000){pending.failed=true;STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \ud604\uc2e4 \ud655\uc778 \uc2e4\ud328';STATE.note='30\ucd08 \ub0b4 \ucd5c\uadfc \ud604\uc2e4 \ubcf4\uc0c1 \uac31\uc2e0\uc744 \ud655\uc778\ud558\uc9c0 \ubabb\ud574 \ucd94\uac00 \ud604\uc2e4\uc744 \uba48\ucdc4\uc2b5\ub2c8\ub2e4';return true;}STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \ud604\uc2e4 \uc644\ub8cc \ud655\uc778';STATE.note='ID1 \uc5c6\ub294 \ud604\uc2e4 \uc694\uccad \ud6c4 \ucd5c\uadfc \ubcf4\uc0c1 \uac31\uc2e0 \ud655\uc778 \uc911 '+Math.floor((Date.now()-pending.at)/1000)+'/30\ucd08';return true;}\n    function requestIU15Reality(){if(win.GlyphSelection?.active===true){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \uae00\ub9ac\ud504 \uc120\ud0dd \ub300\uae30';STATE.note='\uc5f4\ub9b0 \uae00\ub9ac\ud504 \uc120\ud0dd\uc744 \ub9c8\uce5c \ub4a4 ID1 \uc5c6\ub294 \ud604\uc2e4\uc744 \uc694\uccad\ud569\ub2c8\ub2e4';return;}if(win.isRealityAvailable?.()!==true){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \ud604\uc2e4 \uc900\ube44';STATE.note='IU35 \uac8c\uc784 \uc7a0\uae08 \ubbf8\ub9ac \uc124\uc815 \u00b7 ID1 \uc790\ub3d9 \uad6c\ub9e4\uae30 OFF \u00b7 \ud604\uc2e4 \uc644\ub8cc \uc870\uac74 \ub300\uae30';return;}const upcoming=win.GlyphSelection?.upcomingGlyphs;if(!Array.isArray(upcoming)||upcoming.length===0){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \uae00\ub9ac\ud504 \ud6c4\ubcf4 \ub300\uae30';STATE.note='\ud604\uc2e4 \ubcf4\uc0c1 \uae00\ub9ac\ud504 \ud6c4\ubcf4\uac00 \uc900\ube44\ub418\uc9c0 \uc54a\uc544 \ud604\uc2e4\uc744 \uc2e4\ud589\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4';return;}const glyphIndex=upcoming.findIndex(g=>g&&typeof g==='object');if(glyphIndex<0){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \uae00\ub9ac\ud504 \ud6c4\ubcf4 \ub300\uae30';STATE.note='\uc120\ud0dd \uac00\ub2a5\ud55c \ud604\uc2e4 \uae00\ub9ac\ud504 \ud6c4\ubcf4\uac00 \uc5c6\uc5b4 \ud604\uc2e4\uc744 \uc2e4\ud589\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4';return;}const reward=recentReward();if(!reward)throw Error('IU35 \ud604\uc2e4 \ubcf4\uc0c1 \uae30\ub85d API \ud655\uc778 \ud544\uc694');requireAPI(win,'processManualReality');post.iu15Pending={at:Date.now(),reward,failed:false};try{perf1.invoke('manualRealityRequest',()=>win.processManualReality(false,glyphIndex));}catch(e){post.iu15Pending=null;throw e;}STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \ud604\uc2e4 \uc694\uccad';STATE.note='IU35 \uac8c\uc784 \uc7a0\uae08 \ubbf8\ub9ac \uc124\uc815 \u00b7 \uc81c1 \ubb34\ud55c \ucc28\uc6d0\uc744 \ubcf4\uc720\ud588\ub358 \ud604\uc2e4 \uc885\ub8cc \ud6c4 \uc0c8 \ud604\uc2e4 \ud655\uc778';}\n    function handleIU15(u){if(u.isBought===true||u.isAvailableForPurchase===true){releaseIU15Lock();releaseHold(iu15IDBuyer(),'isActive');return false;}holdIU15Automation();if(!ensureIU15Lock(u)){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \uc7a0\uae08 \uc900\ube44';STATE.note='\uac8c\uc784 \uc7a0\uae08 \uc124\uc815 \ub300\uae30';return true;}if(waitForIU15Reality())return true;let noID1=iu15NoID1();if(!noID1){requestIU15Reality();return true;}if(u.isPossible!==true){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \uc870\uac74 \uc900\ube44';STATE.note='ID1 \ubbf8\ubcf4\uc720\ub294 \ud655\uc778\ub428 \u00b7 IU35 \uc120\ud589 \uc870\uac74 \ud310\uc815 \ub300\uae30';return true;}if(u.isLockingMechanics!==true)throw Error('IU35 ID \uad6c\ub9e4 \uc7a0\uae08 \ub3d9\uc791 \ud655\uc778 \uc2e4\ud328');releaseHold(iu15IDBuyer(),'isActive');if(typeof win.maxAll==='function')win.maxAll();STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU35 \ubc18\ubb3c\uc9c8 \uc870\uac74';STATE.note='\uac8c\uc784 IU35 \uc7a0\uae08\uc73c\ub85c ID \uad6c\ub9e4 \ucc28\ub2e8 \u00b7 \ubc18\ubb3c\uc9c8 '+fmtDec(win.player.antimatter)+' / 1e1500000000000 \ub3c4\ub2ec \ub300\uae30';return true;}\n    function extras(){\n        safe('\ud14c\uc11c\ub799\ud2b8',buyTesseracts);\n        if(Date.now()-STATE.lastBuy<CONFIG.buyInterval)return;STATE.lastBuy=Date.now();\n        safe('\ud5c8\uc218 \uc5c5\uadf8\ub808\uc774\ub4dc',()=>{for(let i=0;i<5;i++)buy(win.ImaginaryUpgrades);});\n        safe('\ubb34\ud55c \uc5c5\uadf8\ub808\uc774\ub4dc \ucda9\uc804',()=>{if(!win.Ra.unlocks.chargedInfinityUpgrades.isUnlocked)return;\n            for(const k of ['buy10Mult','galaxyBoost','dimboostMult','dim18mult','dim36mult','dim27mult','dim45mult','resetBoost','totalTimeMult','thisInfinityTimeMult','unspentIPMult','ipGen']){\n                if(getNum(win.Ra.chargesLeft)<=0)break;const u=win.InfinityUpgrade?.[k];if(u?.canCharge===true)u.purchase();\n            }\n        });\n        safe('\ube14\ub799\ud640 \uc704\ub825',()=>{if(win.Ra.unlocks.blackHolePowerAutobuyers.isUnlocked!==true)return;\n            const all=typeof win.BlackHole==='function'?[win.BlackHole(1),win.BlackHole(2)]:win.BlackHoles?.list||[];for(const b of all){const u=b?.powerUpgrade;if(b?.isUnlocked===true&&u?.isAffordable===true&&typeof u.purchase==='function')u.purchase();}\n        });\n    }\n    function purchase(s){if(s?.isBought===false&&s.canBeBought===true)s.purchase(true);}\n    function progress(focus){\n        const T=win.TimeStudy,p=win.player; if(!T||!win.TimeStudyTree)throw Error('\uc2dc\uac04 \uc5f0\uad6c API \uc5c6\uc74c');\n        const tree=new win.TimeStudyTree(TREE);win.TimeStudyTree.commitToGameState(tree.purchasedStudies);\n        purchase(T.dilation);if(typeof T.timeDimension==='function')for(let i=5;i<=8;i++)purchase(T.timeDimension(i));\n        // Ra V6+ Triads: normal API only; available ST and study prerequisites are respected.\n        if(win.Ra.canBuyTriad===true&&typeof T.triad==='function')for(let i=1;i<=4;i++)safe('\uc0bc\uc6d0 \uc5f0\uad6c '+i,()=>purchase(T.triad(i)));\n        for(const group of [win.DilationUpgrade,win.RealityUpgrade,win.Perk])buy(group);\n        // Prefer regular Eternities for EP. If a manual dilation was left running, exit normally.\n        if(p.dilation.active===true&&win.Player?.canEternity===true){act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})));return;}\n        if(win.Player?.canEternity===true&&typeof win.gainedEternityPoints==='function'){\n            const g=getExp(win.gainedEternityPoints()),e=getExp(p.eternityPoints);if(g>e+1 && (focus==='teresa'||focus==='effarig'||e<4000))act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)));\n        }\n    }\n    const BASE_TYPES=['power','infinity','replication','time','dilation','effarig'];\n    const ALC_TARGET=25000;\n    const ALC_CAP_MIN_MS=3000;\n    const POST_SAC_MIN_MS=5000;\n    const LAITELA_DIFFICULTY_GOAL=8;\n    const SINGULARITY_CONDENSE_LIMIT=3;\n    const SINGULARITY_MIN_CONDENSE_SECONDS=0.1;\n    const SINGULARITY_MAX_CONDENSE_SECONDS=2;\n    const ANNIHILATION_TARGET_MULTIPLIER=2e9;\n    const ANNIHILATION_STEP_GAIN=1e8;\n    const post={baseline:null,observedCount:null,clock:null,pending:null,glyphWeightPending:null,cycles:0,stage:'\ub300\uae30',goal:null,lastGoal:null,ready:false,hardStarted:false,negativeOwned:false,previousNegative:null,previousPause:null,previousPulse:null,laitelaInitialized:false,laitelaRuns:0,laitelaRunActive:false,singularityCondenses:0,glyphWeightOverride:false,glyphWeightLastFail:0,iu15Pending:null,iu15LockOwned:false,iuRun:null,iu42Boosted:false,iu42WaitSince:null};\n    const hardCounts=()=>win.player.celestials.v.runUnlocks.slice(6,9).map(getNum);\n    const hardComplete=()=>hardCounts().length===3&&hardCounts().every(n=>n>=5);\n    const realityFull=()=>{const r=win.AlchemyResource?.reality;const cap=getNum(r?.cap),amount=getNum(r?.amount);return Number.isFinite(cap)&&cap>=ALC_TARGET&&amount>=cap;};\n    const raReady=()=>PETS.every(k=>level(k)>=target())&&baseCapsReady()&&hasY()&&ySac()&&hasPerfectEffarig()&&effarigSacDone()&&reserve().every(x=>x.have>=x.need);\n    const sacValue=t=>getExp(win.player.reality.glyphs.sac[t]);\n    let checkpointKey=null,lastCheckpoint='',iu15OwnershipKey=null;\n    // A native save may lag the auxiliary checkpoint after a crash. Only adopt an owned IU55 run when native prerequisites agree.\n    function verifiedIU55Resume(saved){\n        return saved?.iuRun?.id===25&&saved.ready===true&&saved.hardStarted===true&&saved.laitelaInitialized===true&&\n            Number.isSafeInteger(saved.cycles)&&saved.cycles>0&&hardComplete()&&win.Laitela?.isRunning===true&&\n            win.Laitela?.maxAllowedDimension===0&&win.Laitela?.isFullyDestabilized===true&&iuFinalGlyphs(25)&&\n            [11,12,13,14,15,22,23,24].every(id=>imaginaryUpgrade(id).isBought===true)&&\n            ['Teresa','Effarig','Enslaved','V','Ra','Alpha'].every(k=>win[k]?.isRunning===false)&&\n            win.Pelle?.isDoomed===false&&win.player.disablePostReality===false;\n    }\n    function loadPostCheckpoint(){\n        const r=win.player.records;const created=getNum(r?.gameCreatedTime),completed=getNum(r?.fullGameCompletions);\n        if(!Number.isSafeInteger(created)||created<=0||!Number.isSafeInteger(completed)||completed<0)return;\n        const endgames=getNum(win.player.endgames);\n        if(!Number.isSafeInteger(endgames)||endgames<0)return;\n        const key='AD-Endgame-3.32-post:'+created+':'+completed+':'+endgames;\n        if(checkpointKey===key)return;\n        checkpointKey=key;iu15OwnershipKey=key+':iu15-lock-owned';lastCheckpoint='';Object.assign(post,{baseline:null,cycles:0,ready:false,hardStarted:false,stage:'\ub300\uae30',lastGoal:null,lastObserved:undefined,laitelaInitialized:false,laitelaRuns:0,laitelaRunActive:false,singularityCondenses:0,glyphWeightPending:null,iu15Pending:null,iu15LockOwned:false,iuRun:null,iu42Boosted:false,iu42WaitSince:null});\n        try{if(localStorage.getItem(iu15OwnershipKey)==='1'){if(imaginaryUpgrade(15).hasPlayerLock===true)post.iu15LockOwned=true;else localStorage.removeItem(iu15OwnershipKey);}}catch(e){STATE.warnings.iu15Lock='IU35 \uc7a0\uae08 \uc18c\uc720 \uc0c1\ud0dc \ud655\uc778 \uc2e4\ud328';post.iu15LockOwned=false;}resetPostClock();\n        try{const raw=localStorage.getItem(key);if(!raw)return;const saved=JSON.parse(raw);const baseline=Object.fromEntries(BASE_TYPES.map(t=>[t,Number(saved.baseline?.[t])]));const current=getNum(win.player.realities);\n            if(!Number.isFinite(saved.count)||!Number.isFinite(current)||Object.values(baseline).some(Number.isNaN)||BASE_TYPES.some(t=>sacValue(t)<baseline[t]))return;\n            if(saved.count>current&&!verifiedIU55Resume(saved))return;\n            post.baseline=baseline;post.cycles=Number.isSafeInteger(saved.cycles)&&saved.cycles>=0?saved.cycles:0;post.ready=saved.ready===true&&post.cycles>0&&!missingSac().length;post.hardStarted=post.ready&&saved.hardStarted===true;post.laitelaInitialized=saved.laitelaInitialized===true;post.laitelaRuns=Number.isSafeInteger(saved.laitelaRuns)&&saved.laitelaRuns>=0?saved.laitelaRuns:0;post.laitelaRunActive=saved.laitelaRunActive===true;post.singularityCondenses=Number.isSafeInteger(saved.singularityCondenses)&&saved.singularityCondenses>=0&&saved.singularityCondenses<=SINGULARITY_CONDENSE_LIMIT?saved.singularityCondenses:0;post.stage=post.ready?'\uac15\ud654 V \uc900\ube44':'\ud76c\uc0dd \uac31\uc2e0 (\ucd5c\uc18c 5\ucd08)';post.lastObserved=current;\n            post.iu42Boosted=saved.iu42Boosted===true;post.iu42WaitSince=null;\n            const challenge=saved.iuRun;\n            if(challenge&&[22,23,24,25].includes(challenge.id)&&post.laitelaInitialized&&post.hardStarted){\n                const b=challenge.negativeBefore;\n                post.iuRun={id:challenge.id,negativeBefore:challenge.id===24&&b&&typeof b.paused==='boolean'&&typeof b.pulse==='boolean'&&typeof b.factor==='number'&&Number.isFinite(b.factor)&&b.factor>0?b:null};\n            }\n        }catch(e){STATE.warnings.checkpoint='\uc9c4\ud589 \ubcf4\uc870 \uae30\ub85d \uc77d\uae30 \uc2e4\ud328: \uac8c\uc784 \uc0c1\ud0dc\ub85c \uc7ac\ud310\uc815';}\n    }\n    function savePostCheckpoint(){if(!checkpointKey||!post.baseline)return;try{const count=getNum(win.player.realities);if(!Number.isFinite(count))return;const record=JSON.stringify({count,baseline:Object.fromEntries(BASE_TYPES.map(t=>[t,String(post.baseline[t])])),cycles:post.cycles,ready:post.ready,hardStarted:post.hardStarted,laitelaInitialized:post.laitelaInitialized,laitelaRuns:post.laitelaRuns,laitelaRunActive:post.laitelaRunActive,singularityCondenses:post.singularityCondenses,iuRun:post.iuRun,iu42Boosted:post.iu42Boosted});if(record!==lastCheckpoint){localStorage.setItem(checkpointKey,record);lastCheckpoint=record;}}catch(e){STATE.warnings.checkpoint='\ubcf4\uc870 \uae30\ub85d \uc800\uc7a5 \uc2e4\ud328: \uac8c\uc784 \uae30\ub85d\uc740 \uadf8\ub300\ub85c \uc720\uc9c0';}}\n    const sacDone=t=>sacValue(t)>=100||(post.baseline!==null&&sacValue(t)>post.baseline[t]);\n    const missingSac=()=>BASE_TYPES.filter(t=>!sacDone(t));\n    function postInfo(){return {...post,rewardRef:undefined,pending:post.pending?.at??null,glyphWeightPending:post.glyphWeightPending?{at:post.glyphWeightPending.at,level:fmtDec(post.glyphWeightPending.level)}:null,iu15Pending:post.iu15Pending?{at:post.iu15Pending.at,elapsedMs:Date.now()-post.iu15Pending.at,failed:post.iu15Pending.failed===true}:null,checkpointAvailable:checkpointKey!==null,baseline:post.baseline&&Object.fromEntries(BASE_TYPES.map(t=>[t,String(post.baseline[t])])),missing:missingSac(),sacrifice:BASE_TYPES.map(t=>({type:t,value:fmtDec(win.player.reality.glyphs.sac[t]),done:sacDone(t)})),hardCounts:hardCounts(),realityFull:realityFull(),elapsedMs:post.elapsedMs??0,actualRealityMs:realAge(),recentRewardMs:getNum(recentReward()?.[1]),glyphs:letters(active()),maxGlyphs:String(win.player.requirementChecks?.reality?.maxGlyphs),slowestBH:String(win.player.requirementChecks?.reality?.slowestBH),negative:win.BlackHoles?.areNegative,tt:fmtDec(win.Currency?.timeTheorems?.value),laitela:{runs:post.laitelaRuns,targetDifficulty:LAITELA_DIFFICULTY_GOAL,runActive:post.laitelaRunActive,difficultyTier:getNum(win.Laitela?.difficultyTier),maxAllowedDimension:getNum(win.Laitela?.maxAllowedDimension),fullyDestabilized:win.Laitela?.isFullyDestabilized===true,entropy:fmtDec(win.player.celestials?.laitela?.entropy),unlockedDimensions:(win.DarkMatterDimensions?.all||[]).filter(d=>d?.isUnlocked===true).length,singularityCondenses:post.singularityCondenses,singularityCondenseLimit:SINGULARITY_CONDENSE_LIMIT}};}\n    // Recent reality entries are replaced by the native reward path. The count may grow passively.\n    const recentReward=()=>win.player.records?.recentRealities?.[0];\n    function realAge(){const n=getNum(win.player.records?.thisReality?.realTime);if(!Number.isFinite(n)||n<0)throw Error('\uc2e4\uc81c \ud604\uc2e4 \uacbd\uacfc \uc2dc\uac04 API \ud655\uc778 \ud544\uc694');return n;}\n    function resetPostClock(){post.observedCount=null;post.clock=null;post.pending=null;post.rewardRef=null;post.lastAge=null;post.elapsedMs=0;}\n    function observeSlowRun(state,now,minMs){\n        const age=realAge(), reward=recentReward();\n        if(!reward)throw Error('\ucd5c\uadfc \ud604\uc2e4 \ubcf4\uc0c1 \uae30\ub85d API \ud655\uc778 \ud544\uc694');\n        const newReward=state.rewardRef!=null&&state.rewardRef!==reward;\n        const reset=state.lastAge!=null&&age<state.lastAge;\n        if(state.clock==null||newReward||reset)state.clock=now;\n        state.rewardRef=reward;state.lastAge=age;\n        const duration=Math.max(0,Math.min(age,now-state.clock));state.elapsedMs=duration;\n        return {age,reward,newReward,reset,duration,eligible:duration>=minMs};\n    }\n    function confirmSlowReward(state,now,minMs){\n        if(state.pending==null)return false;\n        const reward=recentReward();\n        if(reward&&reward!==state.pending.reward){\n            const rewardMs=getNum(reward[1]);\n            state.pending=null;state.clock=now;state.rewardRef=reward;state.lastAge=realAge();state.elapsedMs=0;\n            return Number.isFinite(rewardMs)&&rewardMs>=minMs;\n        }\n        if(now-state.pending.at>15000)throw Error('\ud604\uc2e4 \ubcf4\uc0c1 \uc644\ub8cc \uae30\ub85d \ubbf8\uac31\uc2e0: \uc9c4\ub2e8 \ud655\uc778');\n        return false;\n    }\n    function releaseNegative(){if(!post.negativeOwned)return;const p=win.player;try{p.blackHoleNegative=post.previousNegative;if(win.BlackHoles.arePaused!==post.previousPause)win.BlackHoles.togglePause();p.celestials.enslaved.isAutoReleasing=post.previousPulse;}finally{post.negativeOwned=false;}}\n    function configureNegative(divisorExp=300){const p=win.player,B=win.BlackHoles;if(!B?.arePermanent||win.V?.isFlipped!==true)throw Error('\uac15\ud654 V \ube14\ub799\ud640 \uc5ed\uc804 \ud574\uae08 \ud655\uc778 \ud544\uc694');if(typeof p.blackHoleNegative!=='number')throw Error('\ube14\ub799\ud640 \uc5ed\uc804 \uc124\uc815 \ud0c0\uc785 \ud655\uc778 \ud544\uc694');if(!post.negativeOwned){post.previousNegative=p.blackHoleNegative;post.previousPause=B.arePaused;post.previousPulse=p.celestials.enslaved.isAutoReleasing;post.negativeOwned=true;}p.celestials.enslaved.isAutoReleasing=false;p.celestials.enslaved.isStoring=false;p.celestials.enslaved.isStoringReal=false;const factor=Math.pow(10,-divisorExp);p.blackHoleNegative=win.V.isRunning&&B.areNegative?Math.min(p.blackHoleNegative,factor):factor;if(!B.arePaused)B.togglePause();if(B.areNegative!==true)throw Error('\ube14\ub799\ud640 \uc5ed\uc804 \uc2e4\ud328');}\n    function postSacTick(){\n        stopCapAutomator();post.stage='\ud76c\uc0dd \uac31\uc2e0 (\ucd5c\uc18c 5\ucd08)';STATE.status='\uc5f0\uae08\uc220 \uc644\ub8cc \u00b7 \uae00\ub9ac\ud504 \ud76c\uc0dd \uac31\uc2e0';\n        const p=win.player, H=win.GlyphSacrificeHandler, G=win.Glyphs, now=Date.now();\n        if(!post.baseline){post.baseline=Object.fromEntries(BASE_TYPES.map(t=>[t,sacValue(t)]));if(Object.values(post.baseline).some(Number.isNaN))throw Error('\ud76c\uc0dd \uae30\uc900\uac12 \ud655\uc778 \ud544\uc694');resetPostClock();}\n        if(!missingSac().length&&post.cycles>0){post.ready=true;resetPostClock();STATE.note='6\uc885 \ud76c\uc0dd \uac31\uc2e0/\ud6a8\uacfc \uc0c1\ud55c \ud655\uc778';return true;}\n        // Disable native cleanup during targeted sacrifice so a generated reward is not refined first.\n        hold(p.reality,'autoAutoClean',false);\n        const trash=win.AUTO_GLYPH_REJECT?.SACRIFICE;if(trash!==undefined)hold(p.reality.glyphs.filter,'trash',trash);\n        for(const r of win.AlchemyReactions.all)if(r)r.isActive=false;\n        const combo='ERRRD';if(!comboMatch(combo)){if(!equip(combo))return false;resetPostClock();hold(p.reality,'autoAutoClean',false);}\n        if(confirmSlowReward(post,now,POST_SAC_MIN_MS))post.cycles++;\n        const timer=observeSlowRun(post,now,POST_SAC_MIN_MS);\n        const duration=timer.duration;STATE.note='\uace0\uc18d OFF | \ud604\uc2e4 \uc720\uc9c0 '+(duration/1000).toFixed(1)+' / 5.0\ucd08 | \ubbf8\uac31\uc2e0 '+missingSac().join(', ')+' | \ud604\uc2e4 '+post.cycles+'\ud68c';\n        if(post.pending!==null)return false;\n        // Wait for an actual five-second reward run before sacrificing. Existing extras are also eligible thereafter.\n        if(post.cycles>0&&now-Math.max(cleanStats.lastSac,alc.lastSac)>=2000){\n            const candidates=extraGlyphs().filter(g=>missingSac().includes(g.type)).sort((a,b)=>cmp(sacValue(a.type),sacValue(b.type))||score(a,b));\n            if(candidates.length&&H?.canSacrifice===true){const g=candidates[0];requireAPI(H,'sacrificeGlyph');const old=sacValue(g.type);H.sacrificeGlyph(g,true);alc.lastSac=cleanStats.lastSac=now;if(!inv().includes(g)){cleanStats.sacrificed++;cleanStats.last='\uac31\uc2e0 \ud76c\uc0dd '+g.type;if(!(sacValue(g.type)>old)&&sacValue(g.type)<100)STATE.warnings.sac='\ud76c\uc0dd\ub7c9 \uc99d\uac00 \uc5c6\uc74c: \ub354 \ub192\uc740 \uae00\ub9ac\ud504 \ud544\uc694';}return false;}\n        }\n        cleanupExtras(missingSac());\n        if(win.isRealityAvailable?.()!==true){progress('effarig');purchase(win.TimeStudy.reality);return false;}\n        if(duration<POST_SAC_MIN_MS||win.GlyphSelection?.active===true)return false;\n        if(!waitGlyphSpace(1)){STATE.note+=' | \ubcf4\uc0c1 \uacf5\uac04 \ud655\ubcf4 \ub300\uae30';return false;}\n        const choices=win.GlyphSelection?.upcomingGlyphs;if(!Array.isArray(choices)||!choices.length)throw Error('\ud76c\uc0dd \ud30c\ubc0d \ud604\uc2e4 \ubcf4\uc0c1 \ud6c4\ubcf4 \ud655\uc778 \ud544\uc694');\n        const missing=missingSac();const selection=choices.map((g,i)=>({g,i})).filter(x=>x.g&&BASE_TYPES.includes(x.g.type)).sort((a,b)=>Number(missing.includes(b.g.type))-Number(missing.includes(a.g.type))||cmp(sacValue(a.g.type),sacValue(b.g.type))||score(a.g,b.g))[0];\n        if(!selection)throw Error('\ud76c\uc0dd\uc6a9 \ubcf4\uc0c1 \ud6c4\ubcf4 \uc5c6\uc74c');\n        requireAPI(win,'processManualReality');post.pending={at:now,reward:recentReward()};perf1.invoke('manualRealityRequest',()=>win.processManualReality(false,selection.i));\n        if(confirmSlowReward(post,Date.now(),POST_SAC_MIN_MS))post.cycles++;\n        return false;\n    }\n    function hardGoal(){const a=hardCounts();if(a.length!==3||a.some(x=>!Number.isFinite(x)))throw Error('\uac15\ud654 V \uc644\ub8cc \uae30\ub85d \ud655\uc778 \uc2e4\ud328');if(a[0]<5)return {id:6,name:'\uae00\ub9ac\ud504\ub97c \uc704\ud55c \uc9c4\ud63c\uace1',combo:'CCCCC',tier:5};if(a[1]<5)return {id:7,name:'\ubaa9\uc801\uc9c0 \uc774\ud6c4',combo:'ERRPT',tier:5};if(a[2]<5)return {id:8,name:'\uc154\ud130 \uae00\ub9ac\ud504',combo:'YERRR',tier:5};return null;}\n    function hardMatches(combo){return active().map(g=>g.type==='cursed'?'C':Object.keys(TYPES).find(k=>TYPES[k]===g.type)||'?').sort().join('')===combo.split('').sort().join('');}\n    function hardEquip(combo){\n        const G=win.Glyphs,need=combo.split('').filter(c=>c==='C').length;\n        if(win.V.isRunning)throw Error('\uac15\ud654 V \uae00\ub9ac\ud504 \ubcc0\uacbd\uc740 \ud604\uc2e4 \ubc16\uc5d0\uc11c\ub9cc \uac00\ub2a5');\n        if(win.player.reality.glyphs.active.some(g=>g?.type==='companion'))throw Error('\ub3d9\ubc18\uc790 \uae00\ub9ac\ud504 \uc218\ub3d9 \ud574\uc81c \ud544\uc694');\n        if(getNum(G.activeSlotCount)<combo.length)throw Error('\uac15\ud654 V \uae00\ub9ac\ud504 \uc2ac\ub86f \ubd80\uc871');\n        if(hardMatches(combo))return true;\n        const missing=Math.max(0,need-pool().filter(g=>g.type==='cursed').length);\n        const required=missing+active().length+1;\n        if(!waitGlyphSpace(required)){STATE.note+='\\n\uc778\ubca4\ud1a0\ub9ac \uc815\ub9ac \uc911: \ube48 \uc2ac\ub86f '+getNum(G.freeInventorySpace)+' / '+required+' \u00b7 \uc5ec\ubd84 '+extraGlyphs().length+'\uac1c';return false;}\n        for(let i=0;i<missing;i++){\n            if(getNum(G.freeInventorySpace)<1)return false;\n            const before=pool().filter(g=>g.type==='cursed').length;\n            requireAPI(G,'giveCursedGlyph');G.giveCursedGlyph();\n            if(pool().filter(g=>g.type==='cursed').length<=before){STATE.note+='\\n\uc800\uc8fc\ubc1b\uc740 \uae00\ub9ac\ud504 \uc0dd\uc131 \ubbf8\ud655\uc778: \uc778\ubca4\ud1a0\ub9ac \uc9c4\ub2e8 \ud544\uc694';return false;}\n        }\n        const chosen=[];\n        for(const c of combo){const t=c==='C'?'cursed':TYPES[c],g=pool().filter(g=>g.type===t&&!chosen.includes(g)).sort(t==='effarig'?erank:score)[0];if(!g)throw Error('\uac15\ud654 V \uae00\ub9ac\ud504 \ubd80\uc871: '+c);chosen.push(g);}\n        if(!waitGlyphSpace(active().length))return false;\n        G.unequipAll(true);if(active().length)throw Error('\uae00\ub9ac\ud504 \ud574\uc81c \uc2e4\ud328');\n        chosen.forEach((g,i)=>G.equip(g,i));if(!hardMatches(combo))throw Error('\uac15\ud654 V \uae00\ub9ac\ud504 \uac80\uc99d \uc2e4\ud328');syncGlyphCleanup();return true;\n    }\n    function hardExit(){stopCapAutomator();requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));if(win.V.isRunning)throw Error('\uac15\ud654 V \uc815\uc0c1 \uc885\ub8cc \uc2e4\ud328');releaseNegative();}\n    function timeStudy(id){if(typeof win.TimeStudy!=='function')throw Error('\uc2dc\uac04 \uc5f0\uad6c API \uc5c6\uc74c');const s=win.TimeStudy(id);if(typeof s?.isBought!=='boolean')throw Error('TS'+id+' \uc0c1\ud0dc API \ud655\uc778 \ud544\uc694');return s;}\n    function imaginaryUpgrade(id){const u=typeof win.ImaginaryUpgrade==='function'?win.ImaginaryUpgrade(id):(win.ImaginaryUpgrades?.all||[]).find(x=>getNum(x?.id)===id);if(typeof u?.isBought!=='boolean')throw Error('\ud5c8\uc218 \uc5c5\uadf8\ub808\uc774\ub4dc '+id+' \uc0c1\ud0dc API \ud655\uc778 \ud544\uc694');return u;}\n    const IU_NAMES={11:'\uac04\uc12d\uc758 \uc758\ud639',12:'\ud658\uc0c1\uc758 \uacb0\uacfc',13:'\uc815\ubcf4\uc758 \ub367\uc5c6\uc74c',14:'\uce68\uc785\uc758 \ud658\uc0c1',15:'\uc774\uc0c1\uc758 \uc870\uc791',16:'\uc9c8\ub7c9 \uc5c6\ub294 \uc6b4\ub3d9\ub7c9',17:'\uce74\uc774\ub784 \uc9c4\ub3d9',18:'\ucc28\uc6d0 \ub300\uce6d',19:'\uacb0\uc815\ub860\uc801 \ubcf5\uc0ac',20:'\uc9c4\uacf5 \uac00\uc18d',21:'\uc2e4\uc874 \uc81c\uac70',22:'\uc644\uc804 \uc885\uacb0',23:'\ud3c9\uba74 \uc815\ud654',24:'\uc808\ub300 \ubb34\ud6a8\ud654',25:'\ud3b8\uc7ac\ud558\ub294 \uc18c\uba78',26:'\ud2b9\uc774\uc810 \ube44\ucd95',27:'\uae34\uae09\ud55c \uba78\uc885',28:'\uc5f0\uae08\uc220\uc801 \uc18c\uba78',29:'\uc740\ud558 \ud559\uc0b4',30:'\uc2dc\uc791\uc758 \uac1c\uc2dc'};\n    function imaginaryRequirement(u){try{const r=typeof u?.requirement==='function'?u.requirement():u?.requirement;return String(r||'\uc870\uac74 API \ud655\uc778 \ud544\uc694').replace(/\\s+/g,' ').trim();}catch(e){return '\uc870\uac74 API \ud655\uc778 \ud544\uc694';}}\n    function iuDisplayId(id){const n=getNum(id);return Number.isSafeInteger(n)&&n>=1&&n<=30?10*(Math.floor((n-1)/5)+1)+(n-1)%5+1:n;}\n    function imaginaryLine(u){const name=IU_NAMES[u.id]||String(u.name||'');const state=u.canBeBought===true?'\uc870\uac74 \ucda9\uc871 \u00b7 iM \uad6c\ub9e4 \uac00\ub2a5':u.isAvailableForPurchase===true?'\uc870\uac74 \ucda9\uc871 \u00b7 iM \uad6c\ub9e4 \ub300\uae30':imaginaryRequirement(u);return 'IU'+iuDisplayId(u.id)+' '+name+': '+state;}\n    function imaginarySummary(ids,limit=5){return ids.map(id=>{try{return imaginaryUpgrade(id);}catch(e){return null;}}).filter(u=>u&&u.isBought!==true).slice(0,limit).map(imaginaryLine);}\n    function row3Summary(row){return row.filter(u=>u.isBought!==true).map(imaginaryLine).join('\\n');}\n    function imaginaryPurchaseStatus(){const all=(win.ImaginaryUpgrades?.all||[]).filter(u=>step1IUAllowed(u)&&typeof u.isBought==='boolean').sort((a,b)=>getNum(a.id)-getNum(b.id)),pending=all.filter(u=>u.isBought!==true),available=pending.filter(u=>u.canBeBought===true);return {bought:all.length-pending.length,total:all.length,pending:pending.length,available:available.length,availableItems:available.slice(0,3),next:pending[0]||null};}\n    function laitelaFullyDestabilized(){const L=win.Laitela,max=getNum(L?.maxAllowedDimension);return L?.isFullyDestabilized===true||(Number.isFinite(max)&&max<=0);}\n    function laitelaUpgradeStatus(){const u=imaginaryPurchaseStatus(),lines=u.availableItems.map(imaginaryLine),next=u.next?imaginaryLine(u.next):'\ubaa8\ub450 \uad6c\ub9e4 \uc644\ub8cc';const iu19=imaginaryUpgrade(19),n=getNum(win.player.requirementChecks?.reality?.maxStudies);return '\ud5c8\uc218 \uc5c5\uadf8\ub808\uc774\ub4dc '+u.bought+'/'+u.total+' \u00b7 \uad6c\ub9e4 \uac00\ub2a5 '+u.available+(lines.length?'\\n\uad6c\ub9e4 \ub300\uc0c1: '+lines.join('\\n'):'\\n\ub2e4\uc74c \uc870\uac74: '+next)+(iu19.isBought===true?'':'\\nIU44 \uc2dc\uac04 \uc5f0\uad6c '+(Number.isFinite(n)?n:'?')+'/8 \u00b7 continuum '+fmtDec(win.Tickspeed?.continuumValue)+' / 3.85e6');}\n    function readLaitelaAnnihilationInfo(){\n        const L=win.Laitela,data=win.player?.auto?.annihilation,current=getNum(L?.darkMatterMult);\n        if(!data||typeof data.multiplier!=='number'||typeof data.isActive!=='boolean'||!Number.isFinite(current)||current<0)return {available:false,active:false,current,target:ANNIHILATION_TARGET_MULTIPLIER};\n        const remaining=ANNIHILATION_TARGET_MULTIPLIER-current;\n        return {available:true,active:data.isActive,current,target:ANNIHILATION_TARGET_MULTIPLIER,remaining:Math.max(0,remaining),threshold:data.multiplier,reached:remaining<=0,data};\n    }\n    function setLaitelaAnnihilationTarget(){\n        const info=readLaitelaAnnihilationInfo();if(!info.available)return info;\n        if(info.reached){info.disabled=info.active;if(info.active)info.data.isActive=false;info.active=info.data.isActive;return info;}\n        info.threshold=Math.max(1,Math.min(ANNIHILATION_STEP_GAIN,info.remaining));\n        info.data.multiplier=info.threshold;\n        if(info.data.multiplier!==info.threshold)return {...info,available:false};\n        return info;\n    }\n    function laitelaAnnihilationStatus(info){\n        if(!info?.available)return '\uc790\ub3d9 \uc18c\uba78 \uae30\uc900 API \ud655\uc778 \ubd88\uac00 \u00b7 \ud604\uc7ac \uc124\uc815 \uc720\uc9c0';\n        const current=fmtDec(info.current),target=fmtDec(info.target);\n        if(info.reached)return '\uc790\ub3d9 \uc18c\uba78 '+(info.active?'OFF \uc804\ud658':'OFF')+' \u00b7 \ubaa9\ud45c \ubc30\uc728 \u00d7'+target+' \ub3c4\ub2ec (\ud604\uc7ac \u00d7'+current+')';\n        return '\uc790\ub3d9 \uc18c\uba78 '+(info.active?'ON':'OFF')+' \u00b7 \ucd1d \ubc30\uc728 \ubaa9\ud45c \u00d7'+target+' (\ud604\uc7ac \u00d7'+current+') \u00b7 \ub2e4\uc74c \uc18c\uba78 \ucd94\uac00 \uae30\uc900 +'+fmtDec(info.threshold)+' / \ub0a8\uc740 \ucd94\uac00\ub7c9 +'+fmtDec(info.remaining);\n    }\n    function leavePostReality(){requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));}\n    function handleRow3Reality(){\n        const row=[11,12,13,14,15].map(imaginaryUpgrade),u13=row[2],u14=row[3],u15=row[4];\n        for(const u of row)if(u.isBought!==true&&u.canBeBought===true)u.purchase();\n        if(win.Enslaved?.isRunning===true){\n            post.stage='\ud5c8\uc218 3\ud589 \u00b7 \uc774\ub984\uc5c6\ub294 \ud604\uc2e4';\n            if(u13.isAvailableForPurchase===true){if(u13.canBeBought===true)u13.purchase();if(u13.isBought===true||u13.isAvailableForPurchase===true){leavePostReality();STATE.status='\ud5c8\uc218 3\ud589 \u00b7 \uc774\ub984\uc5c6\ub294 \ud604\uc2e4 \uc885\ub8cc';STATE.note='IU33 \uc870\uac74 \ub4f1\ub85d \uc644\ub8cc | \uc77c\ubc18 \ud604\uc2e4\ub85c \ubcf5\uadc0';return true;}}\n            if(typeof win.maxAll==='function')win.maxAll();STATE.status='\ud5c8\uc218 3\ud589 \u00b7 \uc774\ub984\uc5c6\ub294 \ud604\uc2e4';STATE.note=imaginaryRequirement(u13)+' | \ud22c\uc601 RM '+fmtDec(win.MachineHandler?.uncappedRM)+' | \uc870\uac74 \ub300\uae30';return true;\n        }\n        if(win.EternityChallenge?.(5)?.isRunning===true){\n            post.stage='\ud5c8\uc218 3\ud589 \u00b7 EC5';syncAutoEC();hold(win.Autobuyer?.bigCrunch,'isActive',false);hold(win.Autobuyer?.eternity,'isActive',false);\n            if(u14.isAvailableForPurchase===true){if(u14.canBeBought===true)u14.purchase();if(u14.isBought===true||u14.isAvailableForPurchase===true){win.EternityChallenge(5).exit(false);syncAutoEC();releaseHold(win.Autobuyer?.bigCrunch,'isActive');releaseHold(win.Autobuyer?.eternity,'isActive');STATE.status='\ud5c8\uc218 3\ud589 \u00b7 EC5 \uc885\ub8cc';STATE.note='IU34 \uc870\uac74 \ub4f1\ub85d \uc644\ub8cc | \uc77c\ubc18 \ud604\uc2e4\ub85c \ubcf5\uadc0';return true;}}\n            if(typeof win.maxAll==='function')win.maxAll();STATE.status='\ud5c8\uc218 3\ud589 \u00b7 EC5';STATE.note=imaginaryRequirement(u14)+' | \ud604\uc7ac tickspeed/s '+fmtDec(win.Tickspeed?.perSecond);return true;\n        }\n        const u12=row[1];\n        if(u12.isBought!==true&&u12.isAvailableForPurchase!==true){\n            const levelNow=getNum(win.gainedGlyphLevel?.().actualLevel);\n            if(post.glyphWeightLastFail&&Date.now()-post.glyphWeightLastFail<15000){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU32 \uae00\ub9ac\ud504 \uc900\ube44';STATE.note='EP 100 \uc218\ub3d9 \uc608\uc0c1 GL '+fmtDec(levelNow)+' / 9,000 | 15\ucd08 \ud6c4 \uc7ac\ud655\uc778';return true;}\n            if(Date.now()-STATE.lastAction<1000){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU32 \uae00\ub9ac\ud504 \uc900\ube44';STATE.note='EP \uac00\uc911\uce58 100 \uc608\uc0c1 GL '+fmtDec(levelNow)+' \ud604\uc2e4 \uc900\ube44';return true;}\n            STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU32 \uae00\ub9ac\ud504 \uc870\uac74';STATE.note='\uc774\ubc88 \ud604\uc2e4\uc5d0\uc11c EP \uac00\uc911\uce58 100 \u00b7 \uc790\ub3d9 \uc870\uc808 OFF \u2192 GL 9,000 \uc774\uc0c1 \uc0dd\uc131 \ud6c4 \uc2e4\uc81c \ubcf4\uc0c1 \ud655\uc778';\n            if(win.GlyphSelection?.active===true){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU32 \uae00\ub9ac\ud504 \uc120\ud0dd \ub300\uae30';STATE.note='\uc5f4\ub9b0 \uae00\ub9ac\ud504 \uc120\ud0dd\uc744 \ub9c8\uce5c \ub4a4 \uc2e4\uc81c \ud604\uc2e4 \ubcf4\uc0c1\uc744 \uc9c4\ud589\ud569\ub2c8\ub2e4';return true;}\n            if(win.isRealityAvailable?.()!==true){STATE.note='EP 100 \uae00\ub9ac\ud504 \ub808\ubca8 \uc870\uac74 \ucda9\uc871 \ub300\uae30 | \ud604\uc2e4 \uc644\ub8cc API\uac00 \uc544\uc9c1 \uc900\ube44\ub418\uc9c0 \uc54a\uc74c';return true;}\n            act(()=>{\n                setManualGlyphWeight100();\n                const fixedLevel=getNum(win.gainedGlyphLevel?.().actualLevel);\n                if(!Number.isFinite(fixedLevel)||fixedLevel<9000){post.glyphWeightLastFail=Date.now();STATE.note='EP 100 \uc218\ub3d9 \uac00\uc911\uce58 \uc801\uc6a9 \ud6c4 GL '+fmtDec(fixedLevel)+' / 9,000 | \ud604\uc2e4 \ubbf8\uc2e4\ud589, \uc790\ub3d9 \uc870\uc808 \ubcf5\uad6c';restoreGlyphAutoAdjust();return;}\n                const upcoming=win.GlyphSelection?.upcomingGlyphs;\n                if(!Array.isArray(upcoming)||upcoming.length===0)throw Error('IU32 \ud604\uc2e4 \ubcf4\uc0c1 \ud6c4\ubcf4 \ud655\uc778 \ud544\uc694');\n                const glyphIndex=upcoming.findIndex(g=>g&&typeof g==='object');\n                if(glyphIndex<0)throw Error('IU32 \ud604\uc2e4 \uae00\ub9ac\ud504 \uc120\ud0dd \uc778\ub371\uc2a4 \ud655\uc778 \ud544\uc694');\n                requireAPI(win,'processManualReality');\n                const pending={at:Date.now(),reward:recentReward(),age:realAge(),level:fixedLevel};\n                post.glyphWeightPending=pending;post.glyphWeightLastFail=0;\n                perf1.invoke('manualRealityRequest',()=>win.processManualReality(false,glyphIndex));\n                STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU32 \ud604\uc2e4 \uc644\ub8cc \ud655\uc778';\n                STATE.note='EP 100 \u00b7 \uc608\uc0c1 GL '+fmtDec(fixedLevel)+' | \uc2e4\uc81c \ud604\uc2e4 \ubcf4\uc0c1 \ubc0f \uae00\ub9ac\ud504 \uc0dd\uc131 \ud655\uc778 \uc911';\n            },1000);return true;\n        }\n        const u13NeedsRun=u13.isBought!==true&&u13.isAvailableForPurchase!==true;\n        if(u13NeedsRun&&win.Enslaved?.isRunning!==true){\n            if(win.Enslaved?.isCompleted!==true||win.Enslaved?.isUnlocked!==true){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU33 \ub300\uae30';STATE.note=imaginaryRequirement(u13);return true;}\n            if(['Teresa','Effarig','Laitela','V','Ra','Alpha'].some(k=>win[k]?.isRunning===true)){STATE.status='\ud5c8\uc218 3\ud589 \u00b7 \uc774\ub984\uc5c6\ub294 \ud604\uc2e4 \uc900\ube44';STATE.note='\ud604\uc7ac \uc140\ub808\uc2a4\ud2f0\uc5bc \ud604\uc2e4 \uc885\ub8cc \ud6c4 IU13\uc744 \uc2dc\ub3c4\ud569\ub2c8\ub2e4';return true;}\n            post.stage='\ud5c8\uc218 3\ud589 \u00b7 \uc774\ub984\uc5c6\ub294 \ud604\uc2e4';STATE.status=post.stage;STATE.note=imaginaryRequirement(u13);\n            if(Date.now()-STATE.lastAction>=1000)act(()=>{requireAPI(win.Enslaved,'initializeRun');win.Enslaved.initializeRun();if(win.Enslaved.isRunning!==true)throw Error('\uc774\ub984\uc5c6\ub294 \uc790 \ud604\uc2e4 \uc9c4\uc785 \uc2e4\ud328');},1000);return true;\n        }\n        const u14NeedsRun=u14.isBought!==true&&u14.isAvailableForPurchase!==true;\n        if(u14NeedsRun){\n            const ec=win.EternityChallenge(5),study=win.TimeStudy.eternityChallenge(5);\n            if(study.isBought!==true&&study.canBeBought===true)study.purchase(true);\n            if(ec.isUnlocked!==true){if(typeof win.TimeTheorems?.buyMax==='function')win.TimeTheorems.buyMax(true);STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU34 \uc900\ube44';STATE.note=imaginaryRequirement(u14)+' | EC5 \uc5f0\uad6c '+(study.isBought?'\uad6c\ub9e4\ub428':'\ub300\uae30');return true;}\n            post.stage='\ud5c8\uc218 3\ud589 \u00b7 EC5';STATE.status=post.stage;STATE.note=imaginaryRequirement(u14);\n            if(Date.now()-STATE.lastAction>=1000)act(()=>{syncAutoEC(5);hold(win.Autobuyer?.bigCrunch,'isActive',false);hold(win.Autobuyer?.eternity,'isActive',false);if(ec.start(true)!==true&&!ec.isRunning)throw Error('EC5 \uc9c4\uc785 \uc2e4\ud328');},1000);return true;\n        }\n        if(row[0].isBought!==true&&row[0].isAvailableForPurchase!==true&&Number.isFinite(getNum(win.player.celestials.effarig.relicShards))&&getNum(win.player.celestials.effarig.relicShards)>=1e90){\n            STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU31 \ud655\uc778';STATE.note='1e90 Relic Shards \ub3c4\ub2ec | \ud604\uc2e4 \uc644\ub8cc \ud6c4 IU31 \uc870\uac74 \ud310\uc815';\n            if(Date.now()-STATE.lastAction>=1000)act(leavePostReality,1000);return true;\n        }\n        if(row.slice(0,4).every(u=>u.isBought===true)&&handleIU15(u15))return true;\n        const count=row.filter(u=>u.isBought===true).length;\n        if(count<5){buyImaginaryBatch();const pending=row.find(u=>u.isBought!==true);STATE.status='\uac15\ud654 V \uc644\ub8cc \u00b7 \ud5c8\uc218 \uc5c5\uadf8\ub808\uc774\ub4dc 3\ud589';const levelNow=getNum(win.gainedGlyphLevel?.().actualLevel);STATE.note='3\ud589 '+count+'/5 | '+(pending?'\ub2e4\uc74c: IU'+iuDisplayId(pending.id)+' '+(IU_NAMES[pending.id]||'')+'\\n'+row3Summary(row):'\uad6c\ub9e4 \ub300\uae30')+(u12.isBought!==true&&u12.isAvailableForPurchase!==true?'\\n\uc218\ub3d9 EP100 \uc608\uc0c1 GL '+fmtDec(levelNow)+' / 9,000':'');return true;}\n        return false;\n    }\n    function buyImaginaryBatch(){if(Date.now()-STATE.lastBuy<CONFIG.buyInterval)return 0;STATE.lastBuy=Date.now();const all=(win.ImaginaryUpgrades?.all||[]).filter(u=>step1IUAllowed(u)&&typeof u.isBought==='boolean'&&typeof u.purchase==='function');let bought=0;for(let pass=0;pass<=all.length;pass++){let changed=false;for(const u of all){if(u.isBought!==true&&u.canBeBought===true){u.purchase();if(u.isBought===true){bought++;changed=true;}}}if(!changed)break;}return bought;}\n    function finishGlyphWeightReality(){\n        const pending=post.glyphWeightPending;if(!pending)return false;\n        const reward=recentReward();\n        const completed=pending.reward!=null&&reward!==pending.reward;\n        if(completed){\n            const u12=imaginaryUpgrade(12),available=u12.isBought===true||u12.isAvailableForPurchase===true;\n            post.glyphWeightPending=null;restoreGlyphAutoAdjust();\n            if(available){post.glyphWeightLastFail=0;STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU32 \ud604\uc2e4 \ud655\uc778 \uc644\ub8cc';STATE.note='\uc2e4\uc81c \ud604\uc2e4 \ubcf4\uc0c1 \uac31\uc2e0 \u00b7 IU32 \uc870\uac74 \ub4f1\ub85d \ud655\uc778 \u00b7 EP \uac00\uc911\uce58 \uc790\ub3d9 \uc870\uc808 ON';}\n            else{post.glyphWeightLastFail=Date.now();STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU32 \uc870\uac74 \uc7ac\ud310\uc815';STATE.note='\ud604\uc2e4 \ubcf4\uc0c1 \uac31\uc2e0\uc740 \ud655\uc778\ud588\uc9c0\ub9cc IU32 \ubbf8\ud574\uae08 \u00b7 \ucd5c\uace0 \uae30\ub85d GL '+fmtDec(win.player.records?.bestReality?.glyphLevel)+' \u00b7 15\ucd08 \ud6c4 \uc870\uac74 \uc7ac\ud655\uc778';}\n            return true;\n        }\n        if(Date.now()-pending.at>=15000){\n            post.glyphWeightPending=null;post.glyphWeightLastFail=Date.now();restoreGlyphAutoAdjust();\n            STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU32 \ud604\uc2e4 \ud655\uc778 \uc2e4\ud328';STATE.note='15\ucd08 \ub0b4 \ud604\uc2e4 \ubcf4\uc0c1 \uac31\uc2e0\uc744 \ud655\uc778\ud558\uc9c0 \ubabb\ud568 \u00b7 \uc790\ub3d9 \uc870\uc808 ON \ubcf5\uad6c \u00b7 15\ucd08 \ub4a4 \uc7ac\uc2dc\ub3c4';return true;\n        }\n        STATE.status='\ud5c8\uc218 3\ud589 \u00b7 IU32 \ud604\uc2e4 \uc644\ub8cc \ud655\uc778';STATE.note='EP 100 \u00b7 \uc608\uc0c1 GL '+fmtDec(pending.level)+' | \uc2e4\uc81c \ud604\uc2e4 \ubcf4\uc0c1 \ud655\uc778 \uc911 '+Math.floor((Date.now()-pending.at)/1000)+'/15\ucd08';\n        return true;\n    }\n    function postVCompletionTick(){\n        safe('\ud14c\uc11c\ub799\ud2b8',buyTesseracts);\n        const V=win.V;\n        if(V.isRunning){STATE.status='\uac15\ud654 V \uc885\ub8cc';STATE.note='\uc644\ub8cc\ub41c \uac15\ud654 V \ud604\uc2e4 \uc815\uc0c1 \uc885\ub8cc \ub300\uae30';act(hardExit,1000);return;}\n        if(finishGlyphWeightReality())return;\n        if(!post.glyphWeightOverride)restoreGlyphAutoAdjust();\n        if(win.Enslaved?.isRunning===true||win.EternityChallenge?.(5)?.isRunning===true){handleRow3Reality();return;}\n        cleanupExtras();\n        releaseNegative();if(win.BlackHoles.arePaused)win.BlackHoles.togglePause();syncPulse();\n        const row3Complete=[11,12,13,14,15].every(id=>imaginaryUpgrade(id).isBought===true);\n        // Triads reset each Reality. Never gate an already completed Lai'tela on temporary studies.\n        // A full prerequisite tree is incompatible with IU44's <=8-study requirement.\n        const skipTriadGate=row3Complete&&(laitelaFullyDestabilized()||imaginaryUpgrade(19).isBought!==true);\n        if(!skipTriadGate){\n            progress('effarig');\n            const studies=[301,302,303,304].map(timeStudy);for(const s of studies)purchase(s);\n            const studyCount=studies.filter(s=>s.isBought===true).length;\n            if(studyCount<4){STATE.status='\uac15\ud654 V \uc644\ub8cc \u00b7 TS301~304';STATE.note='\uc2dc\uac04 \uc5f0\uad6c '+studyCount+'/4 \uad6c\ub9e4 | \uacf5\uac04 \uc815\ub9ac '+fmtDec(win.V?.availableST)+' | \uc2dc\uac04 \uc815\ub9ac '+fmtDec(win.Currency?.timeTheorems?.value);if(typeof win.TimeTheorems?.buyMax==='function')win.TimeTheorems.buyMax(true);return;}\n        }\n        if(handleRow3Reality())return;\n        post.stage='\ub77c\uc774\ud154\ub77c';post.hardStarted=true;post.goal=null;\n        if(!post.laitelaInitialized){post.laitelaInitialized=true;post.laitelaRuns=0;post.laitelaRunActive=false;post.singularityCondenses=0;savePostCheckpoint();}\n        restoreGlyphAutoAdjust();\n        laitelaTick();\n    }\n    function decimalChanged(after,before,relation){\n        if(typeof after?.[relation]==='function')return after[relation](before);\n        const a=getExp(after),b=getExp(before);return relation==='gt'?a>b:a<b;\n    }\n    function condenseLaitelaDarkEnergy(){\n        if(post.singularityCondenses>=SINGULARITY_CONDENSE_LIMIT)return false;\n        const S=win.Singularity,de=win.Currency?.darkEnergy,total=win.Currency?.singularities;\n        if(!S||typeof S.capIsReached!=='boolean'||typeof S.perform!=='function'||!de||!total||de.value==null||total.value==null)throw Error('\ud2b9\uc774\uc810 \uc751\ucd95 API \ud655\uc778 \ud544\uc694');\n        if(S.capIsReached!==true)return false;\n        const beforeEnergy=de.value,beforeTotal=total.value;\n        S.perform();\n        if(decimalChanged(total.value,beforeTotal,'gt')&&decimalChanged(de.value,beforeEnergy,'lt')){\n            post.singularityCondenses++;savePostCheckpoint();return true;\n        }\n        return false;\n    }\n    function singularityAutoCondenseSeconds(S=win.Singularity){\n        const base=getNum(S?.timePerCondense),delay=getNum(S?.timeDelayFromAuto),total=base+delay;\n        return Number.isFinite(base)&&base>=0&&Number.isFinite(delay)&&delay>=0&&Number.isFinite(total)?total:NaN;\n    }\n    function singularityCapStatus(){\n        try{\n            const S=win.Singularity,total=singularityAutoCondenseSeconds(S),steps=getNum(win.player?.celestials?.laitela?.singularityCapIncreases);\n            const auto=win.player?.auto?.singularity?.isActive===true&&win.SingularityMilestone?.autoCondense?.canBeApplied===true;\n            const time=Number.isFinite(total)?(total<1?(total*1000).toFixed(1)+'ms':total.toFixed(2)+'s'):'?';\n            const limit=auto&&Number.isFinite(total)&&total>SINGULARITY_MAX_CONDENSE_SECONDS&&steps===0?' \u00b7 \uc0c1\ud55c \ucd5c\uc800':auto&&Number.isFinite(total)&&total<SINGULARITY_MIN_CONDENSE_SECONDS&&steps>=50?' \u00b7 \uc0c1\ud55c \ucd5c\uace0':'';\n            return '\ud2b9\uc774\uc810 \uc0c1\ud55c '+(Number.isFinite(steps)?steps:'?')+'/50 | \uc790\ub3d9 \uc751\ucd95 '+(auto?'ON':'OFF')+' '+time+' (\ubaa9\ud45c 100ms~2s)'+limit;\n        }catch(e){return '\ud2b9\uc774\uc810 \uc0c1\ud55c/\uc751\ucd95 \uc2dc\uac04 \ud655\uc778 \uc2e4\ud328';}\n    }\n    function adjustSingularityCapForAutoWindow(){\n        const S=win.Singularity,L=win.Laitela,auto=win.player?.auto?.singularity?.isActive===true&&win.SingularityMilestone?.autoCondense?.canBeApplied===true;\n        if(!S||typeof S.increaseCap!=='function'||typeof S.decreaseCap!=='function'||typeof S.capIsReached!=='boolean')throw Error('\ud2b9\uc774\uc810 \uc0c1\ud55c API \ud655\uc778 \ud544\uc694');\n        if(!auto||L?.isRunning===true||S.capIsReached===true)return {changed:false};\n        const current=singularityAutoCondenseSeconds(S),steps=getNum(win.player?.celestials?.laitela?.singularityCapIncreases);\n        if(!Number.isFinite(current)||current<=0||!Number.isSafeInteger(steps)||steps<0)throw Error('\ud2b9\uc774\uc810 \uc751\ucd95 \uc2dc\uac04/\uc0c1\ud55c \ub2e8\uacc4 \ud655\uc778 \ud544\uc694');\n        if(current>SINGULARITY_MAX_CONDENSE_SECONDS){\n            if(steps<=0||current/10<SINGULARITY_MIN_CONDENSE_SECONDS)return {changed:false,limited:true,direction:'\uac10\uc18c'};\n            const before=steps;S.decreaseCap();const after=getNum(win.player?.celestials?.laitela?.singularityCapIncreases);\n            if(after!==before-1)throw Error('\ud2b9\uc774\uc810 \uc0c1\ud55c \uac10\uc18c \ud655\uc778 \uc2e4\ud328');\n            return {changed:true,direction:'\uac10\uc18c',before,after,time:singularityAutoCondenseSeconds(S)};\n        }\n        if(current<SINGULARITY_MIN_CONDENSE_SECONDS){\n            if(steps>=50||current*10>SINGULARITY_MAX_CONDENSE_SECONDS)return {changed:false,limited:true,direction:'\uc99d\uac00'};\n            const before=steps;S.increaseCap();const after=getNum(win.player?.celestials?.laitela?.singularityCapIncreases);\n            if(after!==before+1)throw Error('\ud2b9\uc774\uc810 \uc0c1\ud55c \uc99d\uac00 \ud655\uc778 \uc2e4\ud328');\n            return {changed:true,direction:'\uc99d\uac00',before,after,time:singularityAutoCondenseSeconds(S)};\n        }\n        return {changed:false};\n    }\n    // IU42 (native ID 17): a native automatic condensation must yield at least 20 singularities.\n    // Its condition is evaluated BEFORE condensation, so preserve the raised cap and DE for the native buyer.\n    function iu42CapTick(now=Date.now()){\n        const u=imaginaryUpgrade(17);\n        if(u.isBought===true||u.isAvailableForPurchase===true){\n            post.iu42WaitSince=null;post.iu42Boosted=false;\n            if(u.isBought!==true&&u.canBeBought===true)u.purchase();\n            return false;\n        }\n        const auto=win.player?.auto?.singularity?.isActive===true&&win.SingularityMilestone?.autoCondense?.canBeApplied===true;\n        if(!auto){post.iu42WaitSince=null;return false;}\n        if(post.iu42WaitSince===null)post.iu42WaitSince=now;\n        if(!post.iu42Boosted&&now-post.iu42WaitSince>=5000){\n            const S=win.Singularity,c=win.player?.celestials?.laitela;\n            requireAPI(S,'increaseCap');\n            const before=getNum(c?.singularityCapIncreases);\n            if(!Number.isSafeInteger(before)||before<0||before>=Number.MAX_SAFE_INTEGER)throw Error('IU42 \ud2b9\uc774\uc810 \uc0c1\ud55c \ub2e8\uacc4 \ud655\uc778 \ud544\uc694');\n            S.increaseCap();\n            if(getNum(c.singularityCapIncreases)!==before+1)throw Error('IU42 \ud2b9\uc774\uc810 \uc0c1\ud55c \uc99d\uac00 \ud655\uc778 \uc2e4\ud328');\n            post.iu42Boosted=true;savePostCheckpoint();\n        }\n        return true;\n    }\n    function iu42Status(){\n        const u=imaginaryUpgrade(17);\n        if(u.isBought===true)return 'IU42 \uad6c\ub9e4 \uc644\ub8cc';\n        if(u.isAvailableForPurchase===true)return 'IU42 \uc870\uac74 \ub4f1\ub85d \u00b7 '+(u.canBeBought===true?'\uad6c\ub9e4 \uac00\ub2a5':'iM 6e9 \uad6c\ub9e4 \ub300\uae30');\n        const auto=win.player?.auto?.singularity?.isActive===true&&win.SingularityMilestone?.autoCondense?.canBeApplied===true;\n        const gain=fmtDec(win.Singularity?.singularitiesGained);\n        return 'IU42 \uc790\ub3d9 \uc751\ucd95 '+gain+'/20 \u00b7 '+(!auto?'\uc790\ub3d9 \uc751\ucd95 \ud574\uae08/ON \ub300\uae30':post.iu42Boosted?'\uc0c1\ud55c 1\ud68c \uc99d\uac00 \uc644\ub8cc \u00b7 \uc790\ub3d9 \uc751\ucd95 \ud310\uc815 \ub300\uae30':Math.min(5,Math.max(0,(Date.now()-(post.iu42WaitSince??Date.now()))/1000)).toFixed(1)+'/5\ucd08 \ub300\uae30');\n    }\n    // Screen coordinates IU52~55 map to native IDs 22~25. Never write requirement records or unlock bits.\n    const IU_FINAL_GOALS={22:{run:'Effarig',combo:'CCCCD'},23:{run:'Ra',combo:'CYER'},24:{run:'Ra',combo:'EPIII'},25:{run:'Laitela',combo:'D'}};\n    function iuFinalDone(u){return u.isBought===true||u.isAvailableForPurchase===true;}\n    function iuFinalNext(){return [22,23,24,25].find(id=>imaginaryUpgrade(id).isBought!==true)||null;}\n    function iuFinalGlyphs(id){const a=active(),n=a.filter(g=>g.type==='cursed').length;return id===22?n>=4&&a.length<=5:id===23?a.length-4*n<=0:id===24?hardMatches('EPIII'):id===25?a.length<=1:false;}\n    function iuFinalGuard(id){\n        const p=win.player,en=p.celestials.enslaved,A=win.AutomatorBackend;\n        stopExistingAutomator();hold(win.Autobuyer?.reality,'isActive',false);hold(A?.state,'repeat',false);hold(A?.state,'forceRestart',false);\n        hold(p.options,'retryCelestial',false);hold(p.reality,'respec',false);hold(p.celestials.ra,'disCharge',false);\n        hold(en,'isStoring',false);hold(en,'isStoringReal',false);hold(en,'autoStoreReal',false);\n        // Manual eternity decisions use the existing progress helper; don't let a timer reset galaxies.\n        hold(win.Autobuyer?.eternity,'isActive',false);\n        if(id===24){\n            // Native auto-completions do not enter EC12; manual entry is blocked below.\n            hold(p.reality,'autoEC',true);hold(win.Autobuyer?.galaxy,'isActive',true);hold(win.Autobuyer?.galaxy,'limitGalaxies',false);\n        }\n        else {syncAutoEC();if(win.BlackHoles?.arePaused===true)win.BlackHoles.togglePause();syncPulse();}\n    }\n    function iuFinalRestoreNegative(){\n        const before=post.iuRun?.negativeBefore;\n        if(!post.negativeOwned&&before&&win.BlackHoles?.areNegative===true){post.previousNegative=before.factor;post.previousPause=before.paused;post.previousPulse=before.pulse;post.negativeOwned=true;}\n        releaseNegative();releaseHold(win.player.reality,'autoEC');releaseHold(win.Autobuyer?.galaxy,'limitGalaxies');releaseHold(win.Autobuyer?.galaxy,'isActive');\n    }\n    function iuFinalClear(){\n        const id=post.iuRun?.id;\n        if(id===24)iuFinalRestoreNegative();\n        releaseHold(win.Autobuyer?.eternity,'isActive');releaseHold(win.Autobuyer?.bigCrunch,'isActive');\n        post.iuRun=null;savePostCheckpoint();syncAutoEC();\n    }\n    function iuFinalEquip(id){\n        if(activeRun())return false;\n        const goal=IU_FINAL_GOALS[id];\n        if(id===23){\n            // One cursed (-3) + three ordinary (+3) glyphs satisfies maxGlyphs <= 0.\n            // Fall back to an empty set if the recommended glyphs are unavailable.\n            const a=pool(),slots=getNum(win.Glyphs?.activeSlotCount);\n            if(slots>=4&&['reality','effarig','replication'].every(t=>a.some(g=>g.type===t)))return hardEquip(goal.combo);\n            return hardEquip('');\n        }\n        return hardEquip(goal.combo);\n    }\n    let iu55ShopAt=-Infinity,iu55ShopRun=null;\n    function iuFinalProgress(id){\n        const p=win.player,T=win.TimeStudy;\n        if(typeof win.maxAll==='function')win.maxAll();\n        if(typeof win.TimeTheorems?.buyMax==='function')win.TimeTheorems.buyMax(true);\n        if(id===25){\n            // All dimensions are disabled at 8/8. Passive IP and D-glyph TT still work.\n            // Native Eternity is necessary to collect projected EP; never reset the Reality for this.\n            // Avoid rebuilding the entire research tree four times per second in the long passive EP phase.\n            // Reality research and its prerequisites are still retried at the native 250 ms cadence.\n            const t=Date.now(),run=post.iuRun;\n            if(iu55ShopRun!==run||t-iu55ShopAt>=1000){\n                iu55ShopRun=run;iu55ShopAt=t;\n                buyFullStudiesAndUpgrades({dilation:true,reality:true});\n            }\n            purchase(T.dilation);if(typeof T.timeDimension==='function')for(let tier=5;tier<=8;tier++)purchase(T.timeDimension(tier));\n            if(win.Ra.canBuyTriad===true&&typeof T.triad==='function')for(let i=1;i<=4;i++)purchase(T.triad(i));\n            for(const studyId of [301,302,303,304])purchase(timeStudy(studyId));\n            purchase(T.reality);\n            perf1.diagnostic('IU55',()=>({IP:fmtDec(p.infinityPoints),EP:fmtDec(p.eternityPoints),maxEP:fmtDec(p.records?.thisReality?.maxEP),TT:fmtDec(win.Currency?.timeTheorems?.value),continuum:win.Laitela?.continuumActive===true,maxDimension:getNum(win.Laitela?.maxAllowedDimension),realityStudy:T.reality.isBought===true}));\n            if(T.reality.isBought===true)return;\n            const best=getExp(p.records?.thisReality?.maxEP),current=getExp(p.eternityPoints);\n            // Once EP is sufficient, wait for studies/TT rather than resetting Eternity again.\n            if(best>=4000)return;\n            if(win.Player?.canEternity===true&&typeof win.gainedEternityPoints==='function'){\n                const gain=getExp(win.gainedEternityPoints());\n                if((best<4000&&gain>=4000)||gain>current+1){\n                    requireAPI(win,'eternity');act(()=>{perf1.decision(gain>=4000?'IU55 EP \ubaa9\ud45c \uc601\uc6d0':'IU55 EP \uc131\uc7a5 \uc601\uc6d0');return perf1.invoke('eternityRequest',()=>win.eternity(false,true),{reason:'IU55',gainExp:gain,currentExp:current,bestExp:best});},1000);return;\n                }\n            }\n            // Big Crunch only when it genuinely improves IP. Preserve the user's native buyer setting.\n            if(win.Player?.canCrunch===true&&typeof win.gainedInfinityPoints==='function'&&getExp(win.gainedInfinityPoints())>getExp(p.infinityPoints)+1){\n                requireAPI(win,'bigCrunchReset');act(()=>win.bigCrunchReset(true),1000);\n            }\n        }else{\n            progress(id===24?'v':'effarig');\n            purchase(T.reality);\n            if(id===23&&typeof win.autoAdjustGlyphWeights==='function')win.autoAdjustGlyphWeights();\n        }\n    }\n    function iuFinalStatus(id){\n        const p=win.player,q=p.requirementChecks.reality;\n        const current=id===22?'\ubc18\ubb3c\uc9c8 '+fmtDec(p.antimatter)+' / 1e150000000000 \u00b7 \ucd5c\ub300 \uae00\ub9ac\ud504 '+String(q.maxGlyphs):id===23?'\uc608\uc0c1 GL '+fmtDec(win.gainedGlyphLevel?.().actualLevel)+' / 20,000 \u00b7 \ucd5c\ub300 \uae00\ub9ac\ud504 '+String(q.maxGlyphs):id===24?'\ubc18\ubb3c\uc9c8 \uc740\ud558 '+fmtDec(p.galaxies)+' / 13,000 \u00b7 \uc5ed\uc804 '+String(q.slowestBH):'\ud5c8\uc6a9 \ucc28\uc6d0 '+getNum(win.Laitela.maxAllowedDimension)+' \u00b7 \ucd5c\uace0 EP '+fmtDec(p.records.thisReality.maxEP)+'/1e4000 \u00b7 \uc608\uc0c1 EP '+fmtDec(win.gainedEternityPoints?.())+' \u00b7 \ud604\uc2e4 \uc5f0\uad6c '+(win.TimeStudy.reality.isBought?'\uc644\ub8cc':'\ub300\uae30')+' \u00b7 TT '+fmtDec(win.Currency?.timeTheorems?.value);\n        return current+' | \uae00\ub9ac\ud504 '+(active().map(g=>g.type==='cursed'?'C':Object.keys(TYPES).find(k=>TYPES[k]===g.type)||'?').join('')||'\uc5c6\uc74c');\n    }\n    function handleIUFinal(){\n        if(!laitelaFullyDestabilized())return false;\n        const id=post.iuRun?.id??iuFinalNext();if(id===null)return false;\n        const goal=IU_FINAL_GOALS[id],u=imaginaryUpgrade(id),run=activeRun(),label='IU'+iuDisplayId(id)+' '+IU_NAMES[id];\n        STATE.status=label;STATE.note=imaginaryRequirement(u);\n        if(run&&run!==goal.run){STATE.note+=' | \ub2e4\ub978 \uc140\ub808\uc2a4\ud2f0\uc5bc \ud604\uc2e4 \uc218\ub3d9 \uc885\ub8cc \ud544\uc694: '+run;return true;}\n        if(iuFinalDone(u)){\n            if(u.canBeBought===true)u.purchase();\n            if(post.iuRun){\n                // Only leave a challenge we started. Do not reset an unrelated manual Reality.\n                if(run===goal.run){iuFinalGuard(id);act(()=>{leavePostReality();if(activeRun())throw Error(label+' \ud604\uc2e4 \uc885\ub8cc \ubbf8\ud655\uc778');iuFinalClear();},1000);return true;}\n                iuFinalClear();\n            }\n            STATE.note=u.isBought===true?'\uc870\uac74 \ub4f1\ub85d \ubc0f \uad6c\ub9e4 \uc644\ub8cc':'\uc870\uac74 \ub4f1\ub85d \uc644\ub8cc \u00b7 \ud5c8\uc218 \uba38\uc2e0 \uad6c\ub9e4 \ub300\uae30';return true;\n        }\n        if(win.GlyphSelection?.active===true){STATE.note+=' | \uae00\ub9ac\ud504 \uc120\ud0dd \ucc3d \uc885\ub8cc \ub300\uae30';return true;}\n        if(run===goal.run){\n            if(!post.iuRun){STATE.note+=' | \uc218\ub3d9 \uc9c4\uc785 \ud604\uc2e4: \uc790\ub3d9 \uad50\uccb4/\ucd08\uae30\ud654\ud558\uc9c0 \uc54a\uc74c';return true;}\n            // A reload must preserve native requirement checks. Never repair them directly.\n            if(id===24){\n                if(!post.iuRun.negativeBefore)throw Error(label+' \uc5ed\uc804 \ubcf5\uad6c \uc815\ubcf4 \uc5c6\uc74c');\n                if(!post.negativeOwned){const b=post.iuRun.negativeBefore;post.previousNegative=b.factor;post.previousPause=b.paused;post.previousPulse=b.pulse;post.negativeOwned=true;}\n            }\n            const q=win.player.requirementChecks.reality;\n            if(!iuFinalGlyphs(id)||(id===22&&!(getNum(q.maxGlyphs)<-10))||(id===23&&!(getNum(q.maxGlyphs)<=0))||(id===24&&(!(getNum(q.slowestBH)<=1e-300)||win.BlackHoles?.areNegative!==true))||(id===25&&getNum(win.Laitela.maxAllowedDimension)!==0))throw Error(label+' \ud604\uc7ac \ud604\uc2e4 \uc870\uac74 \uc704\ubc18: \uc911\uc9c0 \ud6c4 \ud604\uc2e4\uc744 \uc218\ub3d9 \uc885\ub8cc\ud558\uace0 \uc7ac\uac1c');\n            iuFinalGuard(id);if(id===24){if(win.EternityChallenge?.(12)?.isRunning===true)throw Error(label+' EC12 \uc9c4\uc785 \uae08\uc9c0');configureNegative(300);}\n            iuFinalProgress(id);STATE.note=iuFinalStatus(id);return true;\n        }\n        // If the owned Reality was externally ended, restore settings before starting again.\n        if(post.iuRun){iuFinalClear();return true;}\n        if(id===22){\n            // Extended Effarig can trigger Endgame.resetNoReward(); never enter it automatically.\n            const E=win.EffarigUnlock;\n            if(E?.reality?.isUnlocked!==true||!E.extendRun||!E.endgame||(E.extendRun.isUnlocked===true&&E.endgame.isUnlocked!==true)){STATE.note+=' | \ud655\uc7a5 \uc5d0\ud30c\ub9ac\uadf8/\uc5d4\ub4dc\uac8c\uc784 \ucd08\uae30\ud654 \uc704\ud5d8\uc73c\ub85c \uc790\ub3d9 \uc9c4\uc785 \ubcf4\ub958';return true;}\n        }\n        if(id===24&&(!win.BlackHoles?.arePermanent||win.V?.isFlipped!==true)){STATE.note+=' | \uc601\uad6c \ube14\ub799\ud640 \ubc0f \uc5ed\uc804 \ud574\uae08 \ub300\uae30';return true;}\n        if(id===25&&getNum(win.Laitela.maxAllowedDimension)!==0)return true;\n        if(Date.now()-STATE.lastAction<1000)return true;\n        if(!iuFinalEquip(id)){STATE.note+=' | \uae00\ub9ac\ud504 \uc7a5\ucc29/\uacf5\uac04 \ub300\uae30: '+goal.combo;return true;}\n        if(!iuFinalGlyphs(id))throw Error(label+' \uc7a5\ucc29 \uc870\uac74 \ud655\uc778 \uc2e4\ud328');\n        requireAPI(win[goal.run],'initializeRun');requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');\n        const p=win.player;\n        const before=id===24?{factor:p.blackHoleNegative,paused:win.BlackHoles.arePaused,pulse:p.celestials.enslaved.isAutoReleasing}:null;\n        if(id===24&&(!Number.isFinite(before.factor)||before.factor<=0||typeof before.paused!=='boolean'||typeof before.pulse!=='boolean'))throw Error(label+' \ube14\ub799\ud640 \ubcf5\uad6c \uc0c1\ud0dc \ud655\uc778 \uc2e4\ud328');\n        // Capture ownership before mutation. A saved marker also allows safe reload of a challenge.\n        post.iuRun={id,negativeBefore:before};savePostCheckpoint();\n        iuFinalGuard(id);\n        act(()=>{\n            if(id===24){post.previousNegative=before.factor;post.previousPause=before.paused;post.previousPulse=before.pulse;post.negativeOwned=true;configureNegative(300);}\n            leavePostReality();if(activeRun()||!iuFinalGlyphs(id))throw Error(label+' \ucd08\uae30\ud654/\uae00\ub9ac\ud504 \ud655\uc778 \uc2e4\ud328');\n            const q=p.requirementChecks.reality;\n            if(id===22&&!(getNum(q.maxGlyphs)<-10)||id===23&&!(getNum(q.maxGlyphs)<=0)||id===24&&!(getNum(q.slowestBH)<=1e-300))throw Error(label+' \ucd08\uae30\ud654 \ud6c4 \uc870\uac74 \uae30\ub85d \ud655\uc778 \uc2e4\ud328');\n            win[goal.run].initializeRun();if(activeRun()!==goal.run)throw Error(label+' \ud604\uc2e4 \uc9c4\uc785 \ud655\uc778 \uc2e4\ud328');\n            STATE.note='\uc804\uc6a9 \ud604\uc2e4 \uc9c4\uc785 \ud655\uc778 \u00b7 '+iuFinalStatus(id);\n        },1000);return true;\n    }\n    function canResumePostIU(run){\n        loadPostCheckpoint();if(post.hardStarted!==true||post.laitelaInitialized!==true||!hardComplete())return false;if(run==='Laitela'&&win.Laitela?.isRunning===true&&!laitelaFullyDestabilized()&&post.laitelaRunActive===true)return true;return laitelaFullyDestabilized()&&!!post.iuRun&&IU_FINAL_GOALS[post.iuRun.id]?.run===run;\n    }\n    // PelleTab.vue uses the actual amount >= 25,000 for EACH of 21 resources,\n    // not the cap value and not IU61. Never write amounts, achievement flags or doom state.\n    function pellePrepInfo(progressOnly=false){\n        const resources=win.AlchemyResources?.all, rows=win.Achievements?.prePelleRows;\n        if(!Array.isArray(resources)||resources.length!==21||!Array.isArray(rows)||!rows.length)\n            throw Error('\ud3a0\ub808 \uc785\uc7a5 \uc870\uac74 API \ud655\uc778 \ud544\uc694 (\uc5f0\uae08\uc220 21\uc885/\ub3c4\uc804\uacfc\uc81c \ud589)');\n        if(new Set(resources.map(r=>r?.id)).size!==21||rows.some(r=>!Array.isArray(r)))\n            throw Error('\ud3a0\ub808 \uc5f0\uae08\uc220/\ub3c4\uc804\uacfc\uc81c \ubaa9\ub85d \ud655\uc778 \uc2e4\ud328');\n        const amounts=resources.map(r=>({resource:r,amount:getNum(r?.amount),cap:progressOnly?null:getNum(r?.cap)}));\n        if(amounts.some(x=>!Number.isFinite(x.amount)||x.amount<0||(!progressOnly&&(!Number.isFinite(x.cap)||x.cap<0))))\n            throw Error('\ud3a0\ub808 \uc5f0\uae08\uc220 \uc218\uce58 \ud655\uc778 \ud544\uc694');\n        const missing=amounts.filter(x=>x.amount<ALC_TARGET);\n        const achievements=rows.filter(row=>row.length>0&&row.every(a=>a?.isUnlocked===true)).length;\n        return {amounts,missing,filled:amounts.length-missing.length,total:amounts.length,achievements,rows:rows.length,\n            ready:missing.length===0&&achievements===rows.length&&win.Pelle?.isUnlocked===true&&step1EntryUnblocked()};\n    }\n    function pellePrepReactionPlan(info,capsOK){\n        const reactions=win.AlchemyReactions?.all;\n        if(!Array.isArray(reactions))throw Error('\ud3a0\ub808 \uc5f0\uae08\uc220 \ubc18\uc751 API \ud655\uc778 \ud544\uc694');\n        const products=new Map(info.amounts.map(x=>[x.resource,x]));\n        const list=reactions.filter(Boolean);\n        if(list.length!==15||new Set(list.map(r=>r.product)).size!==15||list.some(r=>!products.has(r.product)||typeof r.isActive!=='boolean'))\n            throw Error('\ud3a0\ub808 \uc5f0\uae08\uc220 \ubc18\uc751 \ubaa9\ub85d \ud655\uc778 \uc2e4\ud328');\n        // Only unfinished products react. A capped reagent consumed by another reaction\n        // is refilled on the following tick. Never create a new Y while filling Pelle.\n        return list.map(r=>({r,active:capsOK&&r.product.isUnlocked===true&&products.get(r.product).amount<ALC_TARGET}));\n    }\n    function pellePrepStatus(info){\n        const missing=info.missing.slice().sort((a,b)=>a.amount-b.amount).slice(0,4)\n            .map(x=>(x.resource.displayName||x.resource.name||x.resource.id)+' '+fmtDec(x.amount));\n        return '\ud3a0\ub808 \uc785\uc7a5 \uc900\ube44 \u00b7 \ub3c4\uc804\uacfc\uc81c '+info.achievements+'/'+info.rows+' | \uc5f0\uae08\uc220 '+info.filled+'/'+info.total+\n            (missing.length?' (\ubbf8\ucda9\uc804: '+missing.join(', ')+')':'')+' | \uac01 25,000 \ud544\uc694';\n    }\n    let lastPostDarkBuy=0;\n    function postDarkMatterTick(){\n        if(Date.now()-lastPostDarkBuy<CONFIG.buyInterval)return;\n        lastPostDarkBuy=Date.now();\n        const dims=win.DarkMatterDimensions?.all;\n        if(!Array.isArray(dims))throw Error('\uc554\ud751 \ubb3c\uc9c8 \ucc28\uc6d0 API \ud655\uc778 \ud544\uc694');\n        // Independent of annihilation ON/OFF. Only buy when the native next-upgrade\n        // affordability check is true; do not enable or disable any native autobuyer.\n        for(const [flag,method] of [['canBuyInterval','buyManyInterval'],['canBuyPowerDM','buyManyPowerDM'],['canBuyPowerDE','buyManyPowerDE']]){\n            for(const d of dims){if(d?.isUnlocked!==true)continue;\n                if(typeof d[flag]!=='boolean')throw Error('\uc554\ud751 \ubb3c\uc9c8 \ucc28\uc6d0 \uad6c\ub9e4 \uc870\uac74 '+flag+' \ud655\uc778 \ud544\uc694');\n                if(d[flag]===true){requireAPI(d,method);d[method](Infinity);}\n            }\n        }\n    }\n    function pellePrepTick(){\n        if(win.Pelle?.isUnlocked!==true||imaginaryUpgrade(25).isBought!==true)return false;\n        const info=pellePrepInfo();\n        STATE.status=info.ready?'\ud3a0\ub808 \uc785\uc7a5 \uc870\uac74 \uc644\ub8cc':'\ud3a0\ub808 \uc785\uc7a5 \uc900\ube44 \u00b7 \uc5f0\uae08\uc220 \uc7ac\ucda9\uc804';\n        STATE.note=pellePrepStatus(info);\n        // Never reset, equip or adjust reaction flags in a manually entered celestial run.\n        const run=activeRun();if(run){stopAlchemyAuto();STATE.note+=' | '+run+' \ud604\uc2e4 \uc885\ub8cc \ud6c4 \uc7ac\uac1c';return true;}\n        if(info.missing.length===0){\n            stopAlchemyAuto();resetCapClock();\n            for(const {r} of pellePrepReactionPlan(info,false))hold(r,'isActive',false);\n            STATE.note+=info.ready?'\\n\ud3a0\ub808 \uc785\uc7a5 \uac00\ub2a5 \u00b7 \uc2a4\ud06c\ub9bd\ud2b8 \uc815\uc9c0 \ud6c4 \uc218\ub3d9 \uc785\uc7a5 (\uc790\ub3d9 \ud30c\uba78 \uae08\uc9c0)':'\\n\ub0a8\uc740 \ub3c4\uc804\uacfc\uc81c \ud589 \uc644\ub8cc \ud544\uc694 \u00b7 \ud30c\ubc0d \uc885\ub8cc';\n            return true;\n        }\n        if(win.GlyphSelection?.active===true){stopAlchemyAuto();STATE.note+=' | \uae00\ub9ac\ud504 \uc120\ud0dd \ucc3d \uc885\ub8cc \ub300\uae30';return true;}\n        if(info.amounts.some(x=>x.resource.isUnlocked!==true)){stopAlchemyAuto();STATE.note+=' | \uc5f0\uae08\uc220 \uc790\uc6d0 \ud574\uae08 \ub300\uae30';return true;}\n        guard();\n        const capsOK=baseCapsReady();\n        if(!capsOK)stopCapAutomator();else resetCapClock();\n        for(const {r,active} of pellePrepReactionPlan(info,capsOK))hold(r,'isActive',active);\n        refineBatch();\n        const combo=pool().some(g=>g.type==='effarig')?'ERRRD':'RRRTD';\n        if(!comboMatch(combo)){\n            stopAlchemyAuto();\n            if(!equip(combo)){STATE.note+=' | \uae00\ub9ac\ud504 \uad50\uccb4 \uacf5\uac04 \ud655\ubcf4 \ub300\uae30';return true;}\n        }\n        syncGlyphCleanup();\n        if(getNum(win.Glyphs?.freeInventorySpace)<8){stopAlchemyAuto();discardOneExtra();STATE.note+=' | \ubcf4\uc0c1 \uacf5\uac04 \ud655\ubcf4 \ub300\uae30';return true;}\n        // Existing native music shop and refinement keep the protected 27 glyphs.\n        musicBatch();\n        const after=pellePrepInfo();\n        if(after.missing.length===0){\n            stopAlchemyAuto();resetCapClock();for(const {r} of pellePrepReactionPlan(after,false))hold(r,'isActive',false);\n            STATE.status=after.ready?'\ud3a0\ub808 \uc785\uc7a5 \uc870\uac74 \uc644\ub8cc':'\ud3a0\ub808 \uc785\uc7a5 \uc900\ube44 \u00b7 \ub3c4\uc804\uacfc\uc81c \ub300\uae30';\n            STATE.note=pellePrepStatus(after)+(after.ready?'\\n\uc2a4\ud06c\ub9bd\ud2b8 \uc815\uc9c0 \ud6c4 \uc218\ub3d9 \uc785\uc7a5':'');return true;\n        }\n        hold(win.Autobuyer?.eternity,'isActive',false);\n        if(!capsOK){capRealityTick();STATE.note=pellePrepStatus(after)+'\\n'+STATE.note;return true;}\n        const T=win.TimeStudy,tree=new win.TimeStudyTree(TREE);\n        win.TimeStudyTree.commitToGameState(tree.purchasedStudies);purchase(T.dilation);\n        if(typeof T.timeDimension==='function')for(let i=5;i<=8;i++)purchase(T.timeDimension(i));\n        purchase(T.reality);for(const group of [win.DilationUpgrade,win.RealityUpgrade,win.Perk])buy(group);\n        if(typeof win.autoAdjustGlyphWeights==='function')safe('\uae00\ub9ac\ud504 \uac00\uc911\uce58',()=>win.autoAdjustGlyphWeights());\n        startAlchemyAuto();STATE.note=pellePrepStatus(after)+'\\n\uc5f0\uae08\uc220 \ubc18\uc751 \u00b7 \ube60\ub978 \uc77c\ubc18 \ud604\uc2e4 '+autoFarm.cycles+'\ud68c | \uae00\ub9ac\ud504 '+combo;\n        return true;\n    }\n    function laitelaTick(){\n        const L=win.Laitela,c=win.player?.celestials?.laitela;\n        if(!L||typeof L.isUnlocked!=='boolean'||!c)throw Error('\ub77c\uc774\ud154\ub77c \ud604\uc2e4 API \ud655\uc778 \ud544\uc694');\n        if(L.isUnlocked!==true){STATE.status='\ub77c\uc774\ud154\ub77c \ud574\uae08 \ub300\uae30';STATE.note='\ud5c8\uc218 \uc5c5\uadf8\ub808\uc774\ub4dc 15 \uad6c\ub9e4 \uc0c1\ud0dc \ud655\uc778';return;}\n        post.stage='\ub77c\uc774\ud154\ub77c';\n        safe('\ud14c\uc11c\ub799\ud2b8',buyTesseracts);\n        restoreGlyphAutoAdjust();\n        const iu42OwnsCap=iu42CapTick();\n        if(!iu42OwnsCap)condenseLaitelaDarkEnergy();\n        buyImaginaryBatch();\n        // Do not lower the IU42 cap or steal the native automatic-condense event.\n        const capAdjustment=iu42OwnsCap?{changed:false}:adjustSingularityCapForAutoWindow();\n        if(capAdjustment.changed){STATE.status='\ud2b9\uc774\uc810 \uc0c1\ud55c \uc790\ub3d9 '+capAdjustment.direction;STATE.note='\uc0c1\ud55c \ub2e8\uacc4 '+capAdjustment.before+' \u2192 '+capAdjustment.after+' | \uc790\ub3d9 \uc751\ucd95 '+(capAdjustment.time<1?(capAdjustment.time*1000).toFixed(1)+'ms':capAdjustment.time.toFixed(2)+'s')+' | \ubaa9\ud45c 100ms~2s';return;}\n        if(post.iuRun&&laitelaFullyDestabilized()){\n            setLaitelaAnnihilationTarget();safe('\uc554\ud751 \ubb3c\uc9c8 \ucc28\uc6d0',postDarkMatterTick);\n            handleIUFinal();return;\n        }\n        if(L.isRunning===true){\n            if(!post.laitelaRunActive){post.laitelaRunActive=true;savePostCheckpoint();}\n            requireAPI(L,'maxAllDMDimensions');L.maxAllDMDimensions(8);\n            STATE.status='\ub77c\uc774\ud154\ub77c \ud604\uc2e4 '+post.laitelaRuns+'\ud68c \u00b7 \ub09c\uc774\ub3c4 '+getNum(L.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL;\n            STATE.note='\uc554\ud751 \ubb3c\uc9c8 \ucc28\uc6d0 \ucd5c\ub300 \uad6c\ub9e4 | \uae00\ub9ac\ud504 '+glyphCombo(activeGlyphs())+' | \uac00\uc911\uce58 \uc790\ub3d9 \uc870\uc808 ON | \uc5d4\ud2b8\ub85c\ud53c '+fmtDec(c.entropy)+' | \ud5c8\uc6a9 \ucd5c\uace0 \ucc28\uc6d0 '+getNum(L.maxAllowedDimension)+' | 30\ucd08 \ubbf8\ub9cc \uc644\ub8cc \uc2dc \ub2e4\uc74c \ub09c\uc774\ub3c4 \ud574\uae08\\n'+laitelaUpgradeStatus();\n            return;\n        }\n        if(post.laitelaRunActive){\n            const entropy=getNum(c.entropy);\n            if(Number.isFinite(entropy)&&entropy<0){post.laitelaRuns++;post.laitelaRunActive=false;savePostCheckpoint();if(!laitelaFullyDestabilized()){requireAPI(win,'beginProcessReality');requireAPI(win,'getRealityProps');perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));STATE.status='\ub77c\uc774\ud154\ub77c \ub2e4\uc74c \ud604\uc2e4 \uc900\ube44';STATE.note='\uc644\ub8cc '+post.laitelaRuns+'\ud68c | \ub09c\uc774\ub3c4 '+getNum(L.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL+' | \ud5c8\uc6a9 \ucd5c\uace0 \ucc28\uc6d0 '+getNum(L.maxAllowedDimension)+' | 30\ucd08 \uc774\ub0b4 \uc644\ub8cc\uae4c\uc9c0 \uacc4\uc18d \uc2dc\ub3c4';return;}}\n            else{post.laitelaRunActive=false;STATE.note='\uc644\ub8cc \ud45c\uc2dd \uc5c6\ub294 \uc885\ub8cc\ub294 \ud69f\uc218\uc5d0 \ub123\uc9c0 \uc54a\uace0 \uc7ac\uac1c';}\n        }\n        if(laitelaFullyDestabilized()){\n            const ann=setLaitelaAnnihilationTarget();STATE.status='\ub77c\uc774\ud154\ub77c \uc644\uc804 \ubd88\uc548\uc815\ud654 \uc644\ub8cc \u00b7 IU/\uc18c\uba78 \ubaa9\ud45c \uac10\uc2dc';STATE.note='\ub09c\uc774\ub3c4 '+getNum(L.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL+' | \ud5c8\uc6a9 \ucd5c\uace0 \ucc28\uc6d0 0 | \ud604\uc2e4 \uc644\ub8cc '+post.laitelaRuns+'\ud68c | \ud2b9\uc774\uc810 \uc751\ucd95 '+post.singularityCondenses+'/'+SINGULARITY_CONDENSE_LIMIT+'\\n'+laitelaAnnihilationStatus(ann)+'\\n'+laitelaUpgradeStatus();\n            safe('\uc554\ud751 \ubb3c\uc9c8 \ucc28\uc6d0',postDarkMatterTick);\n            if(handleIUFinal())return;\n            // Step 1 ends only when Pelle can actually be entered, never on IU counts.\n            if(pellePrepTick())return;\n            return;\n        }\n        // TS301-304 are acquired before the first Lai'tela Reality; do not require repurchasing them\n        // after each Reality, because their prerequisite tree resets and can stall the completion loop.\n        requireAPI(L,'maxAllDMDimensions');L.maxAllDMDimensions(8);\n        if(['Teresa','Effarig','Enslaved','V','Ra','Alpha'].some(k=>win[k]?.isRunning===true))throw Error('\ub77c\uc774\ud154\ub77c \uc9c4\uc785 \uc804 \ub2e4\ub978 \uc140\ub808\uc2a4\ud2f0\uc5bc \ud604\uc2e4 \uc885\ub8cc \ud544\uc694');\n        STATE.status='\ub77c\uc774\ud154\ub77c \ud604\uc2e4 \uc900\ube44 \u00b7 \ub09c\uc774\ub3c4 '+getNum(L.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL;\n        const laitelaPreset=laitelaGlyphPresetName();\n        if(!laitelaPreset){STATE.status='\ub77c\uc774\ud154\ub77c \uae00\ub9ac\ud504 \uc900\ube44 \ub300\uae30';STATE.note='YDDDD (Reality+4 Dilation) \ub610\ub294 YEDDD (Reality+Effarig+3 Dilation) \uae00\ub9ac\ud504 \ud544\uc694';return;}\n        if(!equipBestPreset(laitelaPreset)){STATE.status='\ub77c\uc774\ud154\ub77c \uae00\ub9ac\ud504 \uc7a5\ucc29 \ub300\uae30';STATE.note='\ubaa9\ud45c '+laitelaPreset+' / \ud604\uc7ac '+glyphCombo(activeGlyphs())+' / \ud544\uc694\ud55c \uae00\ub9ac\ud504\u00b7\uc778\ubca4\ud1a0\ub9ac \uacf5\uac04 \ud655\uc778';return;}\n        STATE.note='\uc554\ud751 \ubb3c\uc9c8 \ucc28\uc6d0 \ucd5c\ub300 \uad6c\ub9e4 | \uae00\ub9ac\ud504 '+laitelaPreset+' / '+glyphCombo(activeGlyphs())+' | \ud604\uc2e4 \uc644\ub8cc '+post.laitelaRuns+'\ud68c | \ud5c8\uc6a9 \ucd5c\uace0 \ucc28\uc6d0 '+getNum(L.maxAllowedDimension)+' | \uc644\uc804 \ubd88\uc548\uc815\ud654\uae4c\uc9c0 \uacc4\uc18d \uc9c4\ud589\\n'+laitelaUpgradeStatus();\n        if(Date.now()-STATE.lastAction<1000)return;\n        act(()=>{if(!equipBestPreset(laitelaPreset))throw Error('\ub77c\uc774\ud154\ub77c \ud604\uc2e4 \ucd08\uae30\ud654 \ud6c4 \uae00\ub9ac\ud504 \ud655\uc778 \uc2e4\ud328');post.laitelaRunActive=true;savePostCheckpoint();requireAPI(L,'initializeRun');if(typeof win.Decimal!=='function')throw Error('Decimal API \ud655\uc778 \ud544\uc694');c.entropy=new win.Decimal(0);L.initializeRun();if(L.isRunning!==true)throw Error('\ub77c\uc774\ud154\ub77c \ud604\uc2e4 \uc9c4\uc785 \ud655\uc778 \uc2e4\ud328');},1000);\n    }\n    function hardTick(){\n        const p=win.player,V=win.V;stopCapAutomator();hold(p.options,'retryCelestial',false);hold(p.reality,'respec',false);hold(win.Autobuyer?.reality,'isActive',false);hold(win.Autobuyer?.eternity,'isActive',false);hold(p.celestials.enslaved,'isStoring',false);hold(p.celestials.enslaved,'isStoringReal',false);hold(p.celestials.enslaved,'autoStoreReal',false);syncAutoEC();\n        if(V.isFlipped!==true)throw Error('\uac15\ud654 V \ud574\uae08 \ubbf8\ud655\uc778');if(V.isRunning&&typeof V.checkForUnlocks==='function')V.checkForUnlocks();\n        for(const r of win.AlchemyReactions?.all||[])if(r)r.isActive=false;const g=hardGoal();post.stage='\uac15\ud654 V';post.hardStarted=true;post.goal=g;\n        if(!g){postVCompletionTick();return;}\n        STATE.status='\uac15\ud654 V \u00b7 '+g.name;STATE.note=hardCounts().map((x,i)=>['\uc9c4\ud63c\uace1','\ubaa9\uc801\uc9c0 \uc774\ud6c4','\uc154\ud130'][i]+' '+x+'/5').join(' | ')+'\\n\ubaa9\ud45c '+g.combo+' / '+active().map(x=>x.type==='cursed'?'C':Object.keys(TYPES).find(k=>TYPES[k]===x.type)).join('')+' | \ucd5c\uc885 \ubaa9\ud45c '+g.tier+'/5';\n        // If the current run has a different loadout, end it before changing glyphs. A reload can reuse a valid run.\n        if(V.isRunning&&(!hardMatches(g.combo)||(post.lastGoal!==null&&post.lastGoal!==g.id))){act(hardExit,1500);return;}\n        if(!V.isRunning){cleanupExtras();if(win.Ra.isRunning){act(resetOnly,1000);return;}releaseNegative();if(g.id!==7){if(win.BlackHoles.arePaused)win.BlackHoles.togglePause();syncPulse();}if(!hardEquip(g.combo))return;if(g.id===7)configureNegative(300);if(act(()=>{perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));if(!hardMatches(g.combo))throw Error('\uac15\ud654 V \ucd08\uae30\ud654 \ud6c4 \uae00\ub9ac\ud504 \ubd88\uc77c\uce58');V.initializeRun();if(V.isRunning!==true)throw Error('\uac15\ud654 V \uc9c4\uc785 \uc2e4\ud328');post.lastGoal=g.id;},1500))return;return;}\n        post.lastGoal=g.id;syncGlyphCleanup();extras();\n        if(g.id===7){const exp=300;configureNegative(exp);if(win.EternityChallenge?.(12)?.isRunning===true||(Date.now()-STATE.lastAction>2000&&p.requirementChecks.reality.slowestBH>Math.pow(10,-exp))){STATE.note+='\\n\uc5ed\uc804 \uc870\uac74 \uc704\ubc18 \ub610\ub294 \ubd88\ucda9\uc871 \u2192 \uc0c8 \ud604\uc2e4';act(hardExit,1500);return;}if(getNum(win.Currency?.timeTheorems?.value)<400000){progress('effarig');if(typeof win.TimeTheorems?.buyMax==='function')win.TimeTheorems.buyMax(true);}STATE.note+='\\n\ube14\ub799\ud640 \uc5ed\uc804 /1e'+exp+' \u00b7 \ud30c\ub3d9 OFF \u00b7 TT '+fmtDec(win.Currency?.timeTheorems?.value)+' / 400,000';}\n        else {releaseNegative();if(win.BlackHoles.arePaused)win.BlackHoles.togglePause();syncPulse();progress('effarig');purchase(win.TimeStudy.reality);if(g.id===8){if(typeof win.autoAdjustGlyphWeights==='function')safe('\uae00\ub9ac\ud504 \uac00\uc911\uce58',()=>win.autoAdjustGlyphWeights());if(win.TimeStudy.dilation?.isBought===true&&!p.dilation.active&&getExp(p.dilation.tachyonParticles)===-Infinity)act(()=>win.startDilatedEternity(true),2000);STATE.note+='\\n\ud68d\ub4dd \uc608\uc815 GL '+fmtDec(win.gainedGlyphLevel?.().actualLevel)+' / 10,000';}else STATE.note+='\\n\ud604\uc2e4 \uc5f0\uad6c \ud574\uae08 \u00b7 \uc804\uccb4 \ud604\uc2e4 \ucd5c\ub300 \uae00\ub9ac\ud504 '+String(p.requirementChecks.reality.maxGlyphs);}\n        if(typeof V.checkForUnlocks==='function')V.checkForUnlocks();\n    }\n    const baseCapsReady=()=>BASE_TYPES.every(t=>getNum(win.AlchemyResource?.[t]?.cap)>=ALC_TARGET);\n    function syncPulse(){\n        const en=win.player.celestials.enslaved;\n        if(level('enslaved')>=10&&win.Ra.unlocks?.autoPulseTime?.isUnlocked===true&&win.Enslaved?.canModifyGameTimeStorage===true){\n            if(typeof en.isAutoReleasing==='boolean')en.isAutoReleasing=true;\n        }\n    }\n    const ALC_MARK='// AD Stage 3 Alchemy Helper';\n    const ALC_COMMANDS=[ALC_MARK,'// PPFast v3 \ud750\ub984: \uccab \uc644\ub8cc \ubcf4\uc815 \ud6c4 \ube60\ub978 Reality \ubc18\ubcf5','if total completions < 1 {','  studies purchase 11-62,antimatter,111,idle,151-181|10!','  eternity','}','studies purchase 11-62,time,111,idle,151-214,infinity,222,224,225,228,232,234','unlock dilation','studies nowait purchase 11-234','reality'].join('\\n');\n    const autoFarm={id:null,enabled:false,lastCount:null,cycles:0};\n    function alchemyAutoOwns(){const A=win.AutomatorBackend;return autoFarm.enabled&&autoFarm.id!==null&&getNum(A?.state?.topLevelScript)===autoFarm.id;}\n    function stopAlchemyAuto(){const A=win.AutomatorBackend;if(alchemyAutoOwns()&&(A?.isOn||A?.isRunning))A.stop();autoFarm.enabled=false;}\n    function startAlchemyAuto(){\n        if(!baseCapsReady())throw Error('\uae30\ubcf8 \uc5f0\uae08\uc220 \uc0c1\ud55c 25,000 \ubbf8\ub2ec: \uace0\uc18d \ud604\uc2e4 \uae08\uc9c0');\n        const A=win.AutomatorBackend,scripts=win.player.reality.automator.scripts;\n        if(win.Player?.automatorUnlocked!==true||!A||!scripts)throw Error('\uc5f0\uae08\uc220 \uc624\ud1a0\uba54\uc774\ud130 API/\ud574\uae08 \ud655\uc778 \ud544\uc694');\n        let entry=Object.values(scripts).find(x=>x.name==='AD Alchemy Helper'&&x.content?.startsWith(ALC_MARK));\n        if(!entry){if(Object.keys(scripts).length>=20)throw Error('\uc5f0\uae08\uc220 \uc624\ud1a0\uba54\uc774\ud130 \uc2ac\ub86f \ud544\uc694');if(Object.values(scripts).reduce((n,x)=>n+(x.content?.length||0),0)+ALC_COMMANDS.length>60000)throw Error('\uc624\ud1a0\uba54\uc774\ud130 \uc804\uccb4 \uae00\uc790 \uc81c\ud55c \ucd08\uacfc');requireAPI(A,'newScript');entry=A.newScript();entry.name='AD Alchemy Helper';}\n        const id=getNum(entry.id);if(!Number.isSafeInteger(id))throw Error('\uc5f0\uae08\uc220 \uc624\ud1a0\uba54\uc774\ud130 ID \uc624\ub958');\n        if(scripts[id].content!==ALC_COMMANDS){if(A.isOn||A.isRunning)A.stop();requireAPI(A,'saveScript');A.saveScript(id,ALC_COMMANDS);}\n        if(scripts[id].content!==ALC_COMMANDS)throw Error('\uc5f0\uae08\uc220 \uc624\ud1a0\uba54\uc774\ud130 \uc800\uc7a5 \uc2e4\ud328');\n        autoFarm.id=id;autoFarm.enabled=true;\n        hold(A.state,'repeat',true);hold(A.state,'forceRestart',false);\n        if(A.isRunning!==true||getNum(A.state.topLevelScript)!==id){if(A.isOn||A.isRunning)A.stop();requireAPI(A,'start');A.start(id,win.AUTOMATOR_MODE?.RUN??2);if(A.isRunning!==true)throw Error('\uc5f0\uae08\uc220 \uc624\ud1a0\uba54\uc774\ud130 \uc2e4\ud589 \uc2e4\ud328');}\n        const count=getNum(win.player.realities);if(autoFarm.lastCount!==null&&count>=autoFarm.lastCount)autoFarm.cycles+=count-autoFarm.lastCount;autoFarm.lastCount=count;\n    }\n\n    const alc={lastMusic:0,lastSac:0,lastReset:0,runStart:0,refined:0,musicBatches:0,musicGlyphs:0,musicStatus:'\ub300\uae30',resets:0,lastBest:0,lastMusicBest:0,note:'\ub300\uae30',lastRefine:null,capMode:'\ub300\uae30',capRealityCount:null,capStartedAt:null,capElapsedMs:0,capPendingAt:null,slowResets:0};\n    const hasY=()=>pool().some(g=>g.type==='reality'&&getNum(g.level)>=ALC_TARGET);\n    const ySac=()=>getExp(win.player.reality.glyphs.sac.reality)>-Infinity;\n    function alchemyInfo(){\n        const A=win.AlchemyResource, R=win.Ra;\n        return {automator:{...autoFarm,on:win.AutomatorBackend?.isOn,line:win.AutomatorBackend?.currentLineNumber},cleanup:{...cleanStats,inventory:inventoryInfo()},pulse:win.player.celestials.enslaved.isAutoReleasing,unlocked:A?.reality?.isUnlocked,cap:fmtDec(R?.alchemyResourceCap),base:BASE_TYPES.map(t=>({type:t,cap:fmtDec(A?.[t]?.cap),amount:fmtDec(A?.[t]?.amount)})),reality:fmtDec(A?.reality?.amount),realityCap:fmtDec(A?.reality?.cap),actualRealityMs:getNum(win.player.records?.thisReality?.realTime),recentRewardMs:getNum(recentReward()?.[1]),freeInventorySpace:getNum(win.Glyphs?.freeInventorySpace),spares:extraGlyphs().length,realitySacrifice:fmtDec(win.player.reality.glyphs.sac.reality),hasY:hasY(),sacDone:ySac(),bestGlyph:fmtDec(win.player.records.bestReality.glyphLevel),autoClean:win.player.reality.autoAutoClean,protectedSlots:win.Glyphs?.protectedSlots,musicCost:fmtDec(win.PerkShopUpgrade?.fillMusicGlyph?.cost),perkPoints:fmtDec(win.Currency?.perkPoints?.value),...alc};\n    }\n    function safeAlcGlyphs(){return extraGlyphs().filter(g=>BASE_TYPES.includes(g.type));}\n    function refineBatch(){cleanupExtras();alc.refined=cleanStats.refined;}\n    function discardOneExtra(){const n=inv().length;cleanupExtras();cleanupMusicExtras();return inv().length<n;}\n    // Music glyphs can survive ordinary autoClean. Only process native music glyphs\n    // in normal inventory slots, never a reserved, equipped, or manually customized glyph.\n    function cleanupMusicExtras(){\n        const G=win.Glyphs,F=win.AutoGlyphProcessor,H=win.GlyphSacrificeHandler;\n        const mode=win.AUTO_GLYPH_REJECT?.REFINE_TO_CAP,protectedSlots=getNum(G?.protectedSlots);\n        if(!nativeFilter.enabled||H?.canSacrifice!==true||typeof F?.getRidOfGlyph!=='function'||mode===undefined||win.player.reality.glyphs.filter.trash!==mode||targetedSacrifice()||!Number.isSafeInteger(protectedSlots)||protectedSlots<0)return 0;\n        const eligible=g=>BASE_TYPES.includes(g.type)&&g.fixedCosmetic==='music'&&g.color===undefined&&g.symbol===undefined&&Number.isSafeInteger(getNum(g.idx))&&getNum(g.idx)>=protectedSlots;\n        let removed=0;\n        for(const g of extraGlyphs().filter(eligible)){\n            if(!inv().includes(g)||!eligible(g)||candidateIsReserved(g))continue;\n            const gain=refineGain(g);if(!Number.isFinite(gain)||gain<0)continue;\n            F.getRidOfGlyph(g);\n            if(!inv().includes(g)){\n                removed++;\n                if(gain>0){cleanStats.refined++;cleanStats.last='\uc74c\uc545 \uc815\uc81c '+g.type;}\n                else{cleanStats.sacrificed++;cleanStats.last='\uc74c\uc545 \ud76c\uc0dd '+g.type;cleanStats.lastSac=STATE.lastSacTime=Date.now();}\n            }\n        }\n        alc.refined=cleanStats.refined;return removed;\n    }\n    function musicBatch(){\n        const A=win.AlchemyResource,G=win.Glyphs,shop=win.PerkShopUpgrade;\n        if(Date.now()-alc.lastMusic<3000)return;\n        if(win.GlyphSelection?.active===true){alc.musicStatus='\uae00\ub9ac\ud504 \uc120\ud0dd \ub300\uae30';return;}\n        if(!BASE_TYPES.some(t=>getNum(A[t].amount)<getNum(A[t].cap)||getNum(A[t].cap)<ALC_TARGET)){alc.musicStatus='\uae30\ubcf8 \uc790\uc6d0 \ucda9\uc871';return;}\n        if(win.TeresaUnlocks?.shop?.isUnlocked!==true||!nativeFilter.enabled||win.GlyphSacrificeHandler?.canSacrifice!==true||targetedSacrifice()){alc.musicStatus='\uc0c1\uc810/\ubcf4\ud638 \uc815\ub9ac \uc870\uac74 \ub300\uae30';return;}\n        cleanupMusicExtras();\n        const free=getNum(G.freeInventorySpace),extras=extraGlyphs().length;\n        if(!Number.isSafeInteger(free)||free<=8){alc.musicStatus='\ubcf4\uc0c1\uc6a9 \ube48 \uc2ac\ub86f 8\uac1c \ud655\ubcf4 \ub300\uae30';return;}\n        const canBuy=u=>u?.canBeBought===true&&u.isAvailableForPurchase===true&&u.isCapped!==true&&typeof u.purchase==='function';\n        const bulk=shop?.fillMusicGlyph,single=shop?.musicGlyph;\n        const useBulk=free>=15&&extras<5&&win.Ra.unlocks?.perkShopIncrease?.canBeApplied===true&&canBuy(bulk);\n        if(!useBulk&&!canBuy(single)){alc.musicStatus='\uc74c\uc545 \uae00\ub9ac\ud504 \uad6c\ub9e4 \ubd88\uac00 (PP '+fmtDec(win.Currency?.perkPoints?.value)+')';return;}\n        stopAlchemyAuto();alc.lastMusic=Date.now();let purchased=0;\n        // Use the game's paid shop only. Single purchases leave eight reward slots free\n        // even if ordinary extras cannot be cleaned. Never loop without a confirmed reward.\n        const count=useBulk?1:Math.min(20,free-8),u=useBulk?bulk:single;\n        for(let i=0;i<count;i++){\n            if(!canBuy(u)||(!useBulk&&getNum(G.freeInventorySpace)<=8))break;\n            const before=new Set(inv());u.purchase();\n            const added=inv().filter(g=>!before.has(g));\n            if(!added.length)break;\n            purchased+=added.length;\n        }\n        if(purchased>0){alc.musicBatches++;alc.musicGlyphs+=purchased;refineBatch();cleanupMusicExtras();}\n        alc.musicStatus=purchased>0?(useBulk?'\uc77c\uad04 ':'\uac1c\ubcc4 ')+purchased+'\uac1c \uad6c\ub9e4 \u00b7 \ube48 \uc2ac\ub86f '+getNum(G.freeInventorySpace):'\uad6c\ub9e4 \ud6c4 \uc2e0\uaddc \uae00\ub9ac\ud504 \ubbf8\ud655\uc778';\n    }\n    function createY(amount){\n        const A=win.AlchemyResource.reality,G=win.Glyphs;\n        if(A.isUnlocked!==true||getNum(A.amount)<amount||amount<1||getNum(G.freeInventorySpace)<1)return null;\n        requireAPI(win.GlyphGenerator,'realityGlyph');requireAPI(G,'addToInventory');requireAPI(win.Decimal,'floor');\n        if(typeof win.ExpansionPack?.effarigPack?.isBought!=='boolean')throw Error('\ud604\uc2e4 \uae00\ub9ac\ud504 \uc81c\uc791 \uc2dc \uc790\uc6d0 \uc18c\ube44 \uaddc\uce59 \ud655\uc778 \ud544\uc694');\n        // Match RealityGlyphCreationModal: the native generator uses the entire current resource, and consumes it unless expansion permits reuse.\n        const g=win.GlyphGenerator.realityGlyph(win.Decimal.floor(A.amount));G.addToInventory(g);\n        if(!inv().includes(g))throw Error('\ud604\uc2e4 \uae00\ub9ac\ud504 \uc0dd\uc131 \uac80\uc99d \uc2e4\ud328');\n        if(!win.ExpansionPack.effarigPack.isBought||win.player.disablePostReality)A.amount=0;\n        win.player.reality.glyphs.createdRealityGlyph=true;\n        return g;\n    }\n    // Cap farming is deliberately JS-owned. A full three seconds of real elapsed time\n    // is required after observing a new reality, not game time boosted by Black Holes.\n    function stopCapAutomator(){\n        stopAlchemyAuto();const A=win.AutomatorBackend;\n        hold(A?.state,'repeat',false);hold(A?.state,'forceRestart',false);\n        if(A?.isOn===true||A?.isRunning===true){requireAPI(A,'stop');A.stop();}\n        if(A?.isOn===true||A?.isRunning===true)throw Error('\uc0c1\ud55c \ud30c\ubc0d \uc911 \uc624\ud1a0\uba54\uc774\ud130 \uc815\uc9c0 \uc2e4\ud328');\n        hold(win.Autobuyer?.reality,'isActive',false);\n    }\n    const capTimer={clock:null,lastAge:null,rewardRef:null,pending:null,elapsedMs:0};\n    function resetCapClock(){Object.assign(alc,{capRealityCount:null,capStartedAt:null,capElapsedMs:0,capPendingAt:null});Object.assign(capTimer,{clock:null,lastAge:null,rewardRef:null,pending:null,elapsedMs:0});}\n    function capRealityTick(){\n        stopCapAutomator();alc.capMode='\uc0c1\ud55c \ud30c\ubc0d (\ucd5c\uc18c 3\ucd08)';\n        const p=win.player, now=Date.now();\n        if(confirmSlowReward(capTimer,now,ALC_CAP_MIN_MS))alc.slowResets++;\n        const timer=observeSlowRun(capTimer,now,ALC_CAP_MIN_MS);\n        alc.capElapsedMs=timer.duration;alc.capStartedAt=capTimer.clock;alc.capPendingAt=capTimer.pending?.at??null;\n        alc.resets=alc.slowResets+autoFarm.cycles;\n        STATE.note='6\uc885 \uc0c1\ud55c \ud655\ubcf4 \uc911 | \uace0\uc18d OFF | \ud604\uc2e4 \uc720\uc9c0 '+(timer.duration/1000).toFixed(1)+' / 3.0\ucd08 | \ucd5c\uace0 \uae00\ub9ac\ud504 '+fmtDec(p.records.bestReality.glyphLevel);\n        if(capTimer.pending!==null)return;\n        if(win.isRealityAvailable?.()!==true){progress('effarig');purchase(win.TimeStudy.reality);return;}\n        if(!timer.eligible||win.GlyphSelection?.active===true)return;\n        requireAPI(win,'autoReality');capTimer.pending={at:now,reward:recentReward()};perf1.invoke('autoRealityRequest',()=>win.autoReality());\n        if(confirmSlowReward(capTimer,Date.now(),ALC_CAP_MIN_MS))alc.slowResets++;\n    }\n    function alchemyTick(){\n        const A=win.AlchemyResource,R=win.Ra,G=win.Glyphs,H=win.GlyphSacrificeHandler,p=win.player;\n        if(!A?.reality||A.reality.isUnlocked!==true||!Array.isArray(win.AlchemyReactions?.all))throw Error('\uc5f0\uae08\uc220/\ud604\uc2e4 \uc790\uc6d0 API \ub610\ub294 \uc5d0\ud30c\ub9ac\uadf8 Lv.25 \ud655\uc778 \ud544\uc694');\n        STATE.status='\uc5f0\uae08\uc220 \u00b7 \ud604\uc2e4 \uae00\ub9ac\ud504';\n        if(R.isRunning){stopAlchemyAuto();resetCapClock();STATE.note='Ra \uae30\uc5b5 \uc644\ub8cc \u2192 \uc77c\ubc18 \ud604\uc2e4\ub85c \uc804\ud658';act(resetOnly,1000);return false;}\n        const autoMode=win.AUTO_GLYPH_REJECT?.REFINE_TO_CAP;\n        if(autoMode!==undefined)p.reality.glyphs.filter.trash=autoMode;\n        // Alchemy cap is native: only refinement can raise highestRefinementValue.\n        const capsOK=baseCapsReady();\n        if(!capsOK){stopCapAutomator();alc.capMode='\uc0c1\ud55c \ud30c\ubc0d (\ucd5c\uc18c 3\ucd08)';}\n        else {resetCapClock();alc.capMode='\uace0\uc18d \uc5f0\uae08\uc220 \ubc18\uc751';}\n        for(const r of win.AlchemyReactions.all)if(r)r.isActive=capsOK&&r.product.isUnlocked===true;\n        if(capsOK&&hasY()&&ySac()&&realityFull()){stopAlchemyAuto();cleanupExtras();STATE.note='\ud604\uc2e4 \uae00\ub9ac\ud504 \ud655\ubcf4 \ud6c4 \ud604\uc2e4 \uc5f0\uae08\uc220 \ucd5c\ub300 \uc0c1\ud55c \uc7ac\ucda9\uc804 \uc644\ub8cc';return true;}\n        refineBatch();\n        // Sacrifice an extra existing Y if possible; keep the qualifying Y and never delete a user-protected glyph.\n        if(!ySac()&&Date.now()-Math.max(alc.lastSac,cleanStats.lastSac)>=2000&&H?.canSacrifice===true){\n            const extra=extraGlyphs().find(g=>g.type==='reality');\n            if(extra&&Date.now()-cleanStats.lastSac>=2000){stopAlchemyAuto();alc.lastSac=cleanStats.lastSac=Date.now();H.sacrificeGlyph(extra,true);return false;}\n            if(extra)return false;\n            if(getNum(A.reality.amount)>=1&&getNum(G.freeInventorySpace)>=1){\n                stopAlchemyAuto();const y=createY(1);if(y){const spare=extraGlyphs().find(g=>g.type==='reality')||(!hasY()?y:null);if(spare){alc.lastSac=cleanStats.lastSac=STATE.lastSacTime=Date.now();H.sacrificeGlyph(spare,true);if(!ySac())throw Error('\ud604\uc2e4 \uae00\ub9ac\ud504 \ud76c\uc0dd \uae30\ub85d \ud655\uc778 \uc2e4\ud328');}return false;}\n            }\n        }\n        if(ySac()&&!hasY()&&getNum(A.reality.amount)>=ALC_TARGET&&getNum(G.freeInventorySpace)>=1){\n            stopAlchemyAuto();createY(ALC_TARGET);syncGlyphCleanup();return false;\n        }\n        // Always preserve room for swapping glyphs and for the next reward; never fill an already-full inventory.\n        const combo=pool().some(g=>g.type==='effarig')?'ERRRD':'RRRTD';\n        if(getNum(G.freeInventorySpace)<(comboMatch(combo)?1:active().length+1)){stopAlchemyAuto();discardOneExtra();STATE.note='\uc5ec\ubd84 \uae00\ub9ac\ud504 \uc815\uc81c/\ud76c\uc0dd\uc73c\ub85c \uacf5\uac04 \ud655\ubcf4';return false;}\n        if(!comboMatch(combo)){stopAlchemyAuto();if(!equip(combo))return false;}syncGlyphCleanup();\n        // Fill once in a batch, then refine native glyphs. Repeat only when a useful refinement remains.\n        const best=getNum(p.records.bestReality.glyphLevel);\n        {const n=alc.musicBatches;musicBatch();if(alc.musicBatches>n)alc.lastMusicBest=best;}\n        if(getNum(G.freeInventorySpace)<8){stopAlchemyAuto();discardOneExtra();STATE.note='\uc74c\uc545 \uae00\ub9ac\ud504 \uc815\uc81c \ubc0f \uacf5\uac04 \ud655\ubcf4 (\ube48 \uc2ac\ub86f '+getNum(G.freeInventorySpace)+'/8, \uc5ec\ubd84 '+extraGlyphs().length+'\uac1c)';return false;}\n        // Prepare research for both the controlled cap run and native fast reaction run.\n        const T=win.TimeStudy;const tree=new win.TimeStudyTree(TREE);win.TimeStudyTree.commitToGameState(tree.purchasedStudies);purchase(T.dilation);if(typeof T.timeDimension==='function')for(let i=5;i<=8;i++)purchase(T.timeDimension(i));purchase(T.reality);\n        for(const group of [win.DilationUpgrade,win.RealityUpgrade,win.Perk])buy(group);\n        if(typeof win.autoAdjustGlyphWeights==='function')safe('\uae00\ub9ac\ud504 \uac00\uc911\uce58',()=>win.autoAdjustGlyphWeights());\n        hold(win.Autobuyer?.eternity,'isActive',false);\n        if(win.GlyphSelection?.active===true){stopAlchemyAuto();STATE.note='\uae00\ub9ac\ud504 \uc120\ud0dd \ucc3d\uc744 \ub2eb\uc740 \ud6c4 \uc7ac\uac1c';return false;}\n        if(!capsOK){capRealityTick();return false;}\n        startAlchemyAuto();alc.resets=alc.slowResets+autoFarm.cycles;\n        STATE.note='\uc5f0\uae08\uc220 \ubc18\uc751 \ud65c\uc131'+' | \uc624\ud1a0\uba54\uc774\ud130 \ube60\ub978 \ud604\uc2e4 ON | \ud604\uc2e4 \uc790\uc6d0 '+fmtDec(A.reality.amount)+' / '+fmtDec(A.reality.cap)+' | Y \ud76c\uc0dd '+(ySac()?'\u2713':'\ub300\uae30')+' | \ucd5c\uace0 \uae00\ub9ac\ud504 '+fmtDec(p.records.bestReality.glyphLevel);\n        return false;\n    }\n    function reserve(){const a=pool(),rows=['P','I','R','T','D'].map(k=>({type:k,have:a.filter(g=>g.type===TYPES[k]&&getNum(g.strength)>=3.5).length,need:5}));rows.push({type:'E',have:a.filter(g=>g.type==='effarig'&&getNum(g.strength)>=3.5&&effects(g)>=7).length,need:1},{type:'Y',have:a.filter(g=>g.type==='reality'&&getExp(g.level)>=Math.log10(25000)).length,need:1});return rows;}\n    function diagnosis(){try{const R=win.Ra;const result={version:'3.31 (Ra + Lai\\'tela + IU52~55 + Pelle preparation)',status:STATE.status,focus:STATE.focus,raUnlocked:R.isUnlocked,raRunning:R.isRunning,cap:fmtDec(R.levelCap),target:target(),total:fmtDec(R.totalPetLevel),remembrance:R.petWithRemembrance,automator:win.AutomatorBackend?.isOn,autoEC:win.player.reality.autoEC,active:letters(active()),reserve:reserve(),effarigGlyph:effarigInfo(),pets:PETS.map(k=>{const p=pet(k);return {id:k,unlocked:p.isUnlocked,level:level(k),memories:fmtDec(p.memories),required:fmtDec(p.requiredMemories),recollection:{canBuy:p.canBuyMemoryUpgrade,capped:p.memoryUpgradeCapped,cost:fmtDec(p.memoryUpgradeCost)},fragmentation:{canBuy:p.canBuyChunkUpgrade,capped:p.chunkUpgradeCapped,cost:fmtDec(p.chunkUpgradeCost)},chunks:fmtDec(p.memoryChunks),perSecond:fmtDec(p.memoryChunksPerSecond),rawPerSecond:fmtDec(p.rawMemoryChunksPerSecond),milestones:p.unlocks.map(u=>({level:getNum(u.level),unlocked:u.isUnlocked,reward:String(u.reward)}))};}),warnings:STATE.warnings,alchemy:alchemyInfo(),postRa:postInfo(),pellePreparation:(()=>{try{const i=pellePrepInfo();return {filled:i.filled,total:i.total,achievements:i.achievements,rows:i.rows,ready:i.ready,missing:i.missing.map(x=>({name:x.resource.name,amount:x.amount,cap:x.cap}))};}catch(e){return {error:String(e.message||e)};}})(),resources:{EP:fmtDec(win.player.eternityPoints),IP:fmtDec(win.player.infinityPoints),RM:fmtDec(win.player.reality.realityMachines),shards:fmtDec(win.Effarig?.shardsGained),timeShards:fmtDec(win.Currency?.timeShards?.value),infinityPower:fmtDec(win.Currency?.infinityPower?.value)},api:{triad:typeof win.TimeStudy?.triad,blackHoleList:Array.isArray(win.BlackHoles?.list),alchemyResources:win.AlchemyResources?.all?.length,darkMatterDimensions:typeof win.Laitela?.maxAllDMDimensions,imaginaryUpgrade:typeof win.ImaginaryUpgrade}};return result;}catch(e){return {error:String(e.message||e)};}}\n    function tick(){if(!STATE.running)return;try{\n        const p=win.player,R=win.Ra;if(!p||!R)throw Error('\uac8c\uc784 API \uc900\ube44 \uc548 \ub428');\n        if(win.Pelle?.isDoomed===true||p.disablePostReality===true)throw Error('\ud30c\uba78/\ud604\uc2e4 \uc81c\ud55c \uc0c1\ud0dc');\n        if(R.isUnlocked!==true)throw Error('Ra \ubbf8\ud574\uae08: V 36/36 \ud655\uc778');\n        loadPostCheckpoint();const observed=getNum(p.realities);if((post.lastObserved!==undefined&&observed<post.lastObserved)||(post.baseline&&BASE_TYPES.some(t=>sacValue(t)<post.baseline[t]))){post.baseline=null;post.ready=false;post.hardStarted=false;post.stage='\ub300\uae30';post.cycles=0;post.lastGoal=null;post.laitelaInitialized=false;post.laitelaRuns=0;post.laitelaRunActive=false;post.singularityCondenses=0;post.iuRun=null;post.iu42Boosted=false;post.iu42WaitSince=null;resetPostClock();}post.lastObserved=observed;\n        if(post.hardStarted&&hardComplete()&&(post.laitelaInitialized||win.Laitela?.isRunning===true)){if(!post.laitelaInitialized)throw Error('\ub77c\uc774\ud154\ub77c \uc790\ub3d9\ud654 \uccb4\ud06c\ud3ec\uc778\ud2b8 \ud655\uc778 \ud544\uc694');laitelaTick();return;}\n        if(post.hardStarted&&hardComplete()&&!post.laitelaInitialized){postVCompletionTick();return;}\n        if(['Teresa','Effarig','Enslaved','Laitela','Alpha'].some(k=>win[k]?.isRunning===true))throw Error('\ub2e4\ub978 \uc140\ub808\uc2a4\ud2f0\uc5bc \ud604\uc2e4 \uc2e4\ud589 \uc911: \uba3c\uc800 \uc885\ub8cc');\n        const ready=raReady();\n        if(ready&&realityFull()&&(post.ready||post.hardStarted)){hardTick();return;}\n        if(win.V.isRunning){STATE.status='\uac15\ud654 V \uc900\ube44 \u00b7 \uc120\ud589 \uc870\uac74 \uc7ac\ud655\uc778';act(hardExit,1000);return;}\n        guard();extras();milestone();\n        const eGoal=effarigGoal();\n        if(eGoal==='sacrifice'&&spareGlyph('effarig')){\n            stopAlchemyAuto();if(win.GlyphSacrificeHandler?.canSacrifice!==true)throw Error('E \uae00\ub9ac\ud504 \ud76c\uc0dd API/\ud574\uae08 \uc0c1\ud0dc \ud655\uc778 \ud544\uc694');sacrificeSpare('effarig');\n            STATE.status='\uc5d0\ud30c\ub9ac\uadf8 \ucd5c\ucd08 \ud76c\uc0dd';STATE.note='\ucd5c\uace0 E \uae00\ub9ac\ud504 1\uac1c \ubc0f \uae30\ubcf8 25\uac1c \ubcf4\ud638';return;\n        }\n        if(eGoal){\n            stopAlchemyAuto();resetCapClock();STATE.status=eGoal==='perfect'?'E \uae00\ub9ac\ud504 100% \u00b7 7\ud6a8\uacfc \ud30c\ubc0d':'E \uae00\ub9ac\ud504 \ud76c\uc0dd\uc6a9 \ud30c\ubc0d';\n            STATE.note='\uc2e4\uc81c \ud604\uc2e4 \ubcf4\uc0c1 \uc120\ud0dd / \ud76c\uc0dd \uae30\ub85d \ubc0f \ubcf4\uc874 \ub300\uc0c1 \uac80\uc99d';\n            if(R.isRunning){if(act(resetOnly,2000))STATE.lastSwitch=Date.now();return;}\n            hold(win.Autobuyer?.eternity,'isActive',false);\n            const combo=pool().some(g=>g.type==='effarig')?'EPIRT':'PIRTD';\n            if(!equip(combo))return;progress('effarig');purchase(win.TimeStudy.reality);\n            if(win.isRealityAvailable?.()===true)farmEffarigReward(eGoal);\n            else if(win.TimeStudy.dilation?.isBought===true&&p.dilation.active!==true&&getExp(p.dilation.tachyonParticles)===-Infinity&&getExp(p.records.thisReality.maxEP)<4000&&Date.now()-STATE.lastAction>2000){act(()=>win.startDilatedEternity(true),2000);}\n            return;\n        }\n        if(level('effarig')>=25&&!ySac()){alchemyTick();return;}\n        const next=chooseFocus();if(!next){if(PETS.every(k=>level(k)>=target())){\n            if(!raReady()||!realityFull()){post.stage='\uc5f0\uae08\uc220 \uc7ac\ucda9\uc804';if(alchemyTick()&&!reserve().every(x=>x.have>=x.need))throw Error('\uae00\ub9ac\ud504 27\uac1c \ubcf4\uc874 \ud655\uc778 \ud544\uc694');return;}\n            if(win.Ra.isRunning){act(resetOnly,1000);return;}\n            if(postSacTick()){post.stage='\uac15\ud654 V \uc900\ube44';syncGlyphCleanup();}return;\n        }throw Error('\ub2e4\uc74c \uae30\uc5b5 \ud574\uae08 \ud655\uc778 \ud544\uc694');}\n        stopAlchemyAuto();resetCapClock();const Rtarget=plannedCombo(next);\n        // Give current run time to generate resources. Never reset just because reality is available.\n        if(!R.isRunning || (!comboMatch(Rtarget)&&Date.now()-STATE.lastSwitch>=CONFIG.minSwitchMs)){\n            STATE.status='\uae00\ub9ac\ud504 \uc900\ube44 \u00b7 '+NAMES[next];if(!enter(next,Rtarget))return;\n        }else if(!R.isRunning){return;}\n        // Remembrance follows actual selected target, even if the current combo is temporarily retained.\n        if(R.remembrance.isUnlocked===true&&R.petWithRemembrance!==pet(next).name)R.petWithRemembrance=pet(next).name;\n        STATE.focus=next;STATE.status='\uae30\uc5b5 \uc721\uc131 \u00b7 '+NAMES[next];\n        hold(win.Autobuyer?.eternity,'isActive',false);\n        if(next==='v'||next==='enslaved')hold(win.Autobuyer?.bigCrunch,'isActive',false);\n        else {const ab=win.Autobuyer?.bigCrunch;const original=STATE.restore.find(x=>x[0]===ab&&x[1]==='isActive');if(original)ab.isActive=original[2];}\n        progress(next);\n        STATE.note='\uae00\ub9ac\ud504 '+letters(active())+' / \ubaa9\ud45c '+Rtarget+' | \ud604\uc2e4 \uc790\ub3d9 \ucd08\uae30\ud654 \ucc28\ub2e8';\n    }catch(e){STATE.note=String(e.message||e);console.error('[AD Ra]',e);stop('\uac80\uc99d \uc911\uc9c0');}finally{savePostCheckpoint();render();}}\n\n    function view(){\n        let rows=[];\n        try{\n            if(post.laitelaInitialized){\n                const L=win.Laitela,iu=imaginaryPurchaseStatus();\n                rows.push('\ub77c\uc774\ud154\ub77c \uc644\uc804 \ubd88\uc548\uc815\ud654 '+(laitelaFullyDestabilized()?'\uc644\ub8cc':'\uc9c4\ud589 \uc911')+' | \ub09c\uc774\ub3c4 '+getNum(L?.difficultyTier)+'/'+LAITELA_DIFFICULTY_GOAL+' | \ud5c8\uc6a9 \ucd5c\uace0 \ucc28\uc6d0 '+getNum(L?.maxAllowedDimension));\n                rows.push('\ud604\uc2e4 \uc644\ub8cc '+post.laitelaRuns+'\ud68c | \uc554\ud751 \ubb3c\uc9c8 \ucc28\uc6d0 '+(win.DarkMatterDimensions?.all||[]).filter(d=>d?.isUnlocked===true).length+'\uc885 | \ud2b9\uc774\uc810 \uc751\ucd95 '+post.singularityCondenses+'/'+SINGULARITY_CONDENSE_LIMIT);\n                rows.push('\ud5c8\uc218 \uc5c5\uadf8\ub808\uc774\ub4dc '+iu.bought+'/'+iu.total+' | \uad6c\ub9e4 \uac00\ub2a5 '+iu.available);\n                if(imaginaryUpgrade(17).isBought!==true)rows.push(iu42Status());\n                const waiting=iu.next;if(waiting&&waiting.id!==17&&waiting.id!==post.iuRun?.id)rows.push('\ub2e4\uc74c \ubbf8\uad6c\ub9e4: '+imaginaryLine(waiting));\n                rows.push(singularityCapStatus());\n                rows.push(laitelaAnnihilationStatus(readLaitelaAnnihilationInfo()));\n            }else{\n                rows=PETS.map(k=>NAMES[k]+' Lv.'+level(k)+'/'+target()+' | \uc870\uac01/s '+fmtDec(pet(k).memoryChunksPerSecond));\n                const r=reserve();rows.push('\uae00\ub9ac\ud504 \ubcf4\uc874 '+r.reduce((n,x)=>n+Math.min(x.have,x.need),0)+'/27 / \uc5ec\ubd84 '+extraGlyphs().length+'\uac1c / \uc790\ub3d9\uc815\ub9ac '+(win.player.reality.autoAutoClean?'ON':'OFF'));\n                rows.push('E \ucd5c\ucd08 \ud76c\uc0dd '+(effarigSacDone()?'\u2713':'\ub300\uae30')+' / 100% 7\ud6a8\uacfc '+(hasPerfectEffarig()?'\u2713':'\ubbf8\ud655\ubcf4'));\n                if(STATE.status.includes('\uc5f0\uae08\uc220')){rows.push('\uc5f0\uae08\uc220 \uc0c1\ud55c '+BASE_TYPES.map(t=>t[0].toUpperCase()+':'+fmtDec(win.AlchemyResource?.[t]?.cap)).join(' '));rows.push('\uc74c\uc545 \uad6c\ub9e4 '+alc.musicGlyphs+'\uac1c / \ubb36\uc74c '+alc.musicBatches+' / \uc815\uc81c '+alc.refined+' / \ud604\uc2e4 '+alc.resets);}\n            }\n            if(STATE.status.includes('\uc5f0\uae08\uc220')||STATE.status.includes('\ud3a0\ub808 \uc785\uc7a5 \uc900\ube44'))rows.push('\uc74c\uc545 \uae00\ub9ac\ud504: '+alc.musicStatus);\n        }catch(e){rows.push('\ud604\uc7ac \ub2e8\uacc4 \uc815\ubcf4 \ud655\uc778: '+e.message);}\n        return {status:STATE.status,detail:[...rows,STATE.note,...Object.entries(STATE.warnings).map(([k,v])=>k+': '+v)].join('\\n'),running:STATE.running};\n    }\n    function render(){} // The shared panel owns rendering.\n    return {perfStatus:()=>STATE.status,sacrificePhase(){return post.stage==='\ud76c\uc0dd \uac31\uc2e0 (\ucd5c\uc18c 5\ucd08)'&&!post.ready;},sacrificeTypes(){return post.baseline?missingSac():[];},reset(internalOnly=false){if(!internalOnly)stop('\ucd08\uae30\ud654');resetPostClock();checkpointKey=null;iu15OwnershipKey=null;lastCheckpoint='';lastPostDarkBuy=0;Object.assign(post,{negativeOwned:false,previousNegative:null,previousPause:null,previousPulse:null});Object.assign(post,{baseline:null,cycles:0,ready:false,hardStarted:false,iu15Pending:null,iu15LockOwned:false,stage:'\ub300\uae30',lastGoal:null,lastObserved:undefined,laitelaInitialized:false,laitelaRuns:0,laitelaRunActive:false,singularityCondenses:0,glyphWeightPending:null,glyphWeightOverride:false,glyphWeightLastFail:0,iuRun:null,iu42Boosted:false,iu42WaitSince:null});Object.assign(STATE,{running:false,restore:[],focus:null,lastSwitch:0,lastBuy:0,lastAction:0,steps:0,warnings:{},note:'\uc790\ub3d9\ud654 \ucd08\uae30\ud654'});Object.assign(autoFarm,{id:null,enabled:false,lastCount:null,cycles:0});Object.assign(alc,{lastMusic:0,lastSac:0,lastReset:0,runStart:0,refined:0,musicBatches:0,musicGlyphs:0,musicStatus:'\ub300\uae30',resets:0,lastBest:0,lastMusicBest:0,lastRefine:null,capMode:'\ub300\uae30',slowResets:0});resetCapClock();},start(){if(STATE.running)return;STATE.running=true;resetCapClock();STATE.lastSwitch=0;STATE.lastAction=0;STATE.status='Ra \uc900\ube44';STATE.warnings={};},tick,stop,view,isRunning:()=>STATE.running,diagnosis,pellePrepInfo,canResumePostIU,canResumeV(){return raReady()&&win.V?.isFlipped===true;},protectsRow3EC5(){return STATE.running&&post.hardStarted&&!post.laitelaInitialized&&post.stage==='\ud5c8\uc218 3\ud589 \u00b7 EC5';}};\n    })();\n    let phase='stage12', handoffAt=0, exitRequested=false;\n    const PRESET_GLYPHS = {\n        \"\uae30\ubcf8 \ud604\uc778\ub3c4\uc2dc\": [\"power\", \"infinity\", \"replication\", \"time\", \"dilation\"],\n        \"\ud14c\ub808\uc0ac(\ud604\uc2e4)\": [\"replication\", \"replication\", \"replication\", \"time\", \"time\"],\n        \"\uc5d0\ud30c\ub9ac\uadf8(\ud604\uc2e4)\": [\"power\", \"power\", \"power\", \"power\", \"time\"],\n        \"\uc774\ub984\uc5c6\ub294\uc790(\ud604\uc2e4)\": [\"power\", \"power\", \"power\", \"replication\", \"dilation\"],\n        \"RM\ud30c\ubc0d\": [\"effarig\", \"replication\", \"replication\", \"power\", \"time\"],\n        \"\uae00\ub9ac\ud504\ud30c\ubc0d\": [\"effarig\", \"replication\", \"replication\", \"replication\", \"dilation\"],\n        \"RM\ud30c\ubc0d(\uae30\ubcf8)\": [\"replication\", \"replication\", \"power\", \"time\", \"dilation\"],\n        \"\uae00\ub9ac\ud504\ud30c\ubc0d(\uae30\ubcf8)\": [\"replication\", \"replication\", \"replication\", \"time\", \"dilation\"],\n        \"V(\ud604\uc2e4)\": [\"power\", \"replication\", \"replication\", \"time\", \"dilation\"],\n        \"V(\uae30\uc0ac DR)\": [\"dilation\", \"replication\"],\n        \"V(\uae30\uc0ac R)\": [\"replication\"],\n        \"V(\ubb34\uae00\ub9ac\ud504)\": [],\n        \"V(\ubc18\ud56d\uc131)\": [\"effarig\", \"replication\", \"dilation\", \"dilation\", \"dilation\"],\n        \"V(\ubc18\ud56d\uc131 \uae30\ubcf8)\": [\"replication\", \"replication\", \"dilation\", \"dilation\", \"dilation\"],\n        \"V(\uce58\uba85\uc801\uc778 \ubb3c\uc9c8)\": [\"effarig\", \"power\", \"power\", \"power\", \"power\"],\n        \"V(\uce58\uba85\uc801\uc778 \ubb3c\uc9c8 \uae30\ubcf8)\": [\"power\", \"power\", \"power\", \"power\", \"power\"],\n        \"V(\uc5b4\ub9b0 \uc18c\ub144)\": [\"effarig\", \"time\", \"time\", \"time\", \"time\"],\n        \"V(\uc5b4\ub9b0 \uc18c\ub144 \uae30\ubcf8)\": [\"power\", \"time\", \"time\", \"time\", \"time\"],\n        \"V(\uc601\uc6d0\ud55c \ud587\uc0b4)\": [\"effarig\", \"replication\", \"replication\", \"replication\", \"time\"],\n        \"V(\uc601\uc6d0\ud55c \ud587\uc0b4 \uae30\ubcf8)\": [\"replication\", \"replication\", \"replication\", \"time\", \"time\"],\n        \"V(\ubb3c\uc9c8\uc149\uc158)\": [\"effarig\", \"power\", \"dilation\", \"dilation\", \"dilation\"],\n        \"V(\ubb3c\uc9c8\uc149\uc158 \uae30\ubcf8)\": [\"power\", \"power\", \"dilation\", \"dilation\", \"dilation\"],\n        \"\ub77c\uc774\ud154\ub77c(YDDDD)\": [\"reality\", \"dilation\", \"dilation\", \"dilation\", \"dilation\"],\n        \"\ub77c\uc774\ud154\ub77c(YEDDD)\": [\"reality\", \"effarig\", \"dilation\", \"dilation\", \"dilation\"]\n    };\n\n    const FULL_STUDY_TREE = \"11,21,22,31,32,33,41,42,51,61,62,71,72,73,81,82,83,91,92,93,101,102,103,111,121,122,123,131,132,133,141,142,143,151,161,162,171,181,191,192,193,201,211,212,213,214,221,222,223,224,225,226,227,228,231,232,233,234|0\";\n    const EC12_STUDY_TREE = FULL_STUDY_TREE.split('|')[0].split(',').filter(id=>!['71','72','81','82','91','92','101','102'].includes(id)).join(',')+'|0';\n    const SAC_ORDER = [\"power\", \"infinity\", \"replication\", \"time\", \"dilation\"];\n    const GLYPH_LETTER={power:'P',infinity:'I',replication:'R',time:'T',dilation:'D',effarig:'E',reality:'Y',companion:'C'};\n    // Keep enough of each type for every configured future preset, not just one of each.\n    const GLYPH_RESERVE=Object.fromEntries(SAC_ORDER.map(t=>[t,5]));\n    // Knight 6/6 is mandatory before other targets. Incidental game-awarded tiers are retained.\n    const V_GOAL_ORDER=[0,1,2,5,4,3];\n    const V_GOAL_NAMES=['\uae00\ub9ac\ud504 \uae30\uc0ac','\ubc18\ud56d\uc131','7\uac1c\uc758 \uce58\uba85\uc801\uc778 \ubb3c\uc9c8','\uc5b4\ub9b0 \uc18c\ub144','\uc601\uc6d0\ud55c \ud587\uc0b4','\ubb3c\uc9c8\uc149\uc158'];\n    const V_GOAL_PRESETS={1:['V(\ubc18\ud56d\uc131)','V(\ubc18\ud56d\uc131 \uae30\ubcf8)'],2:['V(\uce58\uba85\uc801\uc778 \ubb3c\uc9c8)','V(\uce58\uba85\uc801\uc778 \ubb3c\uc9c8 \uae30\ubcf8)'],3:['V(\uc5b4\ub9b0 \uc18c\ub144)','V(\uc5b4\ub9b0 \uc18c\ub144 \uae30\ubcf8)'],4:['V(\uc601\uc6d0\ud55c \ud587\uc0b4)','V(\uc601\uc6d0\ud55c \ud587\uc0b4 \uae30\ubcf8)'],5:['V(\ubb3c\uc9c8\uc149\uc158)','V(\ubb3c\uc9c8\uc149\uc158 \uae30\ubcf8)']};\n    const V_AUTO_MARK='// AD V helper managed by Stage12';\n    const V_AUTO_STUDIES='studies nowait purchase '+FULL_STUDY_TREE.split('|')[0];\n    const IM_PURCHASE_INTERVAL=1000;\n    const IM_PURCHASE_PASSES=5;\n\n    const initialState = () => ({\n        running: false,\n        status: \"[\ub300\uae30 \uc911]\",\n        detail: \"\uc2a4\ud15d 1 \uc790\ub3d9 \uc2dc\uc791 \ub300\uae30\",\n        realityStartTime: 0,\n        lastSacTime: 0,\n        firstRealityDone: false, firstPending: null,\n        teresaDilation: false, normalDilationAttempted: false, vDilationAttempted: false,\n        lastAction: 0, sacrificeStart: 0, lastRun: \"\", vEntryVerified: false,\n        restore: [], baseline: null, firstReady: false,\n        startupDone: false, automatorId: null, automatorNote: \"\uc900\ube44 \uc804\",\n        automatorStarted: false, automatorHeld: false, firstBaseline: null,\n        startGlyphCount: 0, startGlyphTarget: 0, blackHoleDone: false, blackHolePurchases: 0,\n        firstRecovery:false, firstProgressAt:0, firstBestEP:-Infinity, firstDilationExited:false,\n        vGoal:null, vPreset:'', vCombo:'', vPhase:'', ecStartResult:'', glyphPreset:'', glyphNote:'', farmRecovery:false, farmBestEP:-Infinity, farmProgressAt:0, resetReason:'', lastResetAt:0, lastMilestone:'', firstAutomatorAllowed:false, vAutoId:null, vAutoMode:'', vAutoPrepAt:0, vAutoPrepGoal:null, lastSacType:'', lastIMCheck:0, imPurchases:0, tesseractPurchases:0, purchaseWarnings:{}, purchaseNote:\"\"\n    });\n    const STATE=initialState();\n\n    // Step 1 ends at Pelle eligibility; Step 2 owns optional Doom entry. The integrated controller owns guarded Endgame reset.\n    function step1IUAllowed(u){const id=getNum(u?.id);return Number.isSafeInteger(id)&&id>=1&&id<=25;}\n    function step1EntryUnblocked(){\n        return win.Alpha?.isRunning===false&&win.LHC?.voidRunning===false&&\n            win.LHC?.nullifiedVoidRunning===false&&win.player?.endgame?.overcharge?.isRunning===false;\n    }\n    function step1Remaining(info){\n        if(info.ready)return 0;\n        // Equal weight per required achievement row, alchemy resource, and Pelle unlock; not an ETA.\n        const rows=win.Achievements.prePelleRows;\n        const achieved=rows.reduce((sum,row)=>sum+(row.length?row.filter(a=>a?.isUnlocked===true).length/row.length:0),0);\n        const alchemy=info.amounts.reduce((sum,x)=>sum+Math.min(1,Math.max(0,x.amount/25000)),0);\n        const unlock=win.Pelle?.isUnlocked===true?1:0;\n        const raw=100*(1-(achieved+alchemy+unlock)/(info.rows+info.total+1));\n        return Math.min(100,Math.max(0.1,Math.ceil(raw*10)/10));\n    }\n    let step1RemainingValue=null,step1Cycle=null,step1Player=null,step1WasDoomed=false,step1Done=false,step1Fault=false,step1FaultMessage='';\n    function createUI(){}\n    function renderStatus(){}\n    function beginStep1(){\n        // Same initialization as the old start button, without touching game state.\n        Object.assign(STATE,initialState());phase='stage12';handoffAt=0;exitRequested=false;\n        STATE.running=true;STATE.status='[\uc900\ube44] \uc2a4\ud15d 1';STATE.automatorNote='\uc900\ube44 \uc911';\n        STATE.lastAction=STATE.lastSacTime=STATE.realityStartTime=Date.now();\n        STATE.firstProgressAt=STATE.farmProgressAt=STATE.lastResetAt=Date.now();\n    }\n    function haltStep1(reason){\n        // Never touch a game in which this controller has not taken ownership.\n        if(!STATE.running&&!RA.isRunning())return;\n        STATE.running=false;\n        try{if(RA.isRunning())RA.stop(reason);else stopExistingAutomator();}\n        finally{restoreAutomation();syncGlyphCleanup();syncAutoEC();STATE.status=reason;}\n    }\n    function step1Boundary(p){\n        // endgames > 0 is the native PlayerProgress.endgameUnlocked condition.\n        // Do not automate the pre-Endgame game, Doom, or the reset/credits transition.\n        return !!p&&getNum(p.endgames)>0&&p.disablePostReality===false&&p.isGameEnd===false&&\n            win.Pelle?.isDoomed===false&&win.GameEnd?.removeAdditionalEnd!==true;\n    }\n    // Live handoff: Step 2 can enter Doom only after Step 1 has released its automation.\n    win.__AD_ENDGAME_STEP1_HANDOFF__={ready(){\n        if(!step1Done||step1Fault||STATE.running||RA.isRunning()||!step1Boundary(win.player))return false;\n        if(step1Player!==win.player)return false;\n        return integrated.preReady && !integrated.paused && !integrated.error && RA.pellePrepInfo(true).ready===true;\n    }};\n    function step1Tick(){\n        try{\n            const p=win.player;if(!p)return;\n            const key=[String(p.records?.gameCreatedTime),String(p.records?.fullGameCompletions),String(p.endgames)].join(':');\n            if(step1Cycle!==key||step1Player!==p||(step1WasDoomed&&win.Pelle?.isDoomed===false)){\n                if(step1Cycle!==null){\n                    // The new save is already live. Drop stale ownership without applying old settings to it.\n                    restoreNativeFilter();RA.reset(true);Object.assign(STATE,initialState());\n                    Object.assign(cleanStats,{refined:0,sacrificed:0,last:null,lastSac:0});\n                    phase='stage12';handoffAt=0;exitRequested=false;\n                }\n                step1Player=p;step1Cycle=key;step1Done=false;step1Fault=false;step1FaultMessage='';step1RemainingValue=null;\n            }\n            step1WasDoomed=win.Pelle?.isDoomed===true;\n            if(!step1Boundary(p)){haltStep1('\uc2a4\ud15d 1 \ubc94\uc704 \ubc16');step1RemainingValue=step1Done?0:null;return;}\n            // Wait for game API initialization. Unknown values are never completion.\n            if(!win.Ra||!win.V||!win.Glyphs||!win.AutomatorBackend||!Array.isArray(win.Achievements?.prePelleRows)||!Array.isArray(win.AlchemyResources?.all)||typeof win.Pelle?.isUnlocked!=='boolean')return;\n            const info=RA.pellePrepInfo(true);\n            if(info.ready){perf1.mark('pelle_ready_observed',{check:'before_controller'});step1Done=true;step1Fault=false;step1FaultMessage='';haltStep1('\uc2a4\ud15d 1 \uc644\ub8cc');perf1.mark('step1_stopped');return;}\n            // If entry eligibility is later lost, resume from live state, not a stale completion flag.\n            step1Done=false;\n            if(step1Fault||!step1EntryUnblocked()){haltStep1('\uc2a4\ud15d 1 \ub300\uae30');return;}\n            if(!STATE.running)beginStep1();\n            controllerTick();\n            if(!STATE.running){step1Fault=true;step1FaultMessage=String(STATE.detail||STATE.status||'\uc0c1\uc138 \uc815\ubcf4 \uc5c6\uc74c');console.warn('[AD Step 1] \uc548\uc804 \uc911\uc9c0:',STATE.status,STATE.detail);return;}\n            const after=RA.pellePrepInfo(true);\n            if(after.ready){perf1.mark('pelle_ready_observed',{check:'after_controller'});step1Done=true;haltStep1('\uc2a4\ud15d 1 \uc644\ub8cc');perf1.mark('step1_stopped');}\n        }catch(e){\n            step1Fault=true;step1FaultMessage=String(e?.message||e);console.error('[AD Step 1]',e);\n            try{haltStep1('\uc2a4\ud15d 1 \uac80\uc99d \uc911\uc9c0');}catch(stopError){console.error('[AD Step 1 stop]',stopError);}\n        }\n    }\n\n    // Unknown values must never be treated as successful conditions.\n    function parseDecimalParts(val) {\n        if (val === null || val === undefined) return { m: NaN, e: NaN };\n        if (typeof val === 'object' || typeof val === 'function') {\n            if (val.sign === 0) return { m: 0, e: 0 };\n            if (typeof val.mantissa === 'number' && typeof val.exponent === 'number' && Number.isFinite(val.mantissa) && Number.isFinite(val.exponent)) {\n                return { m: val.mantissa, e: val.exponent };\n            }\n            // Explicit conversion via textual representation of the logarithm, never implicit coercion.\n            if (typeof val.log10 === 'function') {\n                const log = val.log10();\n                const n = typeof log === 'number' ? log : Number(String(log));\n                if (Number.isFinite(n)) return { m: Math.pow(10, n - Math.floor(n)), e: Math.floor(n) };\n                if (n === Infinity || (typeof val.layer === 'number' && val.layer >= 2 && val.sign > 0 && val.mag > 0)) return { m: 1, e: Infinity };\n            }\n        }\n        const text = String(val).trim();\n        const match = /^([+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+))(?:e([+-]?\\d+(?:\\.\\d+)?))?$/i.exec(text);\n        if (!match) return { m: NaN, e: NaN };\n        const m = Number(match[1]), e = Number(match[2] || 0);\n        if (m === 0) return { m: 0, e: 0 };\n        const shift = Math.floor(Math.log10(Math.abs(m)));\n        return { m: m / Math.pow(10, shift), e: e + shift };\n    }\n    function getExp(val) {\n        const {m,e} = parseDecimalParts(val);\n        if (m === 0) return -Infinity;\n        return m > 0 ? e + Math.log10(m) : NaN;\n    }\n    function getNum(val) {\n        if (typeof val === 'number') return val;\n        const {m,e} = parseDecimalParts(val);\n        return m === 0 ? 0 : m * Math.pow(10,e);\n    }\n    function fmtDec(val) {\n        if (val == null) return '\ud655\uc778 \ubd88\uac00';\n        const {m,e} = parseDecimalParts(val);\n        if (Number.isNaN(m) || !Number.isFinite(e)) return String(val);\n        if (m === 0) return '0';\n        return e >= 0 && e < 6 ? (m * Math.pow(10,e)).toLocaleString('ko-KR',{maximumFractionDigits:2}) : `${m.toFixed(2)}e${e}`;\n    }\n    const flag = (val, name) => { if (typeof val !== 'boolean') throw Error(`${name} \uc644\ub8cc/\ud574\uae08 API \ud655\uc778 \ud544\uc694`); return val; };\n    const method = (obj, key) => { if (typeof obj?.[key] !== 'function') throw Error(`${key} API \uc5c6\uc74c (F12 \uc9c4\ub2e8 \ud544\uc694)`); };\n    const elapsed = () => Date.now() - STATE.lastAction;\n    function act(fn, delay = 2000) { if (elapsed() < delay) return false; STATE.lastAction = Date.now(); fn(); return true; }\n    function status(step, detail) { STATE.status = step; STATE.detail = detail; }\n    function stopWith(step, detail) {\n        STATE.running = false; try {stopExistingAutomator();} catch(e) {console.warn(e);} restoreAutomation(); syncGlyphCleanup();syncAutoEC(); status(step, detail);\n\n    }\n    function restoreAutomation() {\n        for (const [obj, key, value] of STATE.restore.splice(0)) {\n            try { obj[key] = value; } catch (e) { console.warn('[AD v2.30] \uc790\ub3d9\ud654 \ubcf5\uc6d0 \uc2e4\ud328',e); }\n        }\n    }\n    function holdSetting(obj,key,value) {\n        if(!obj || !(key in obj)) return;\n        if(!STATE.restore.some(x=>x[0]===obj&&x[1]===key)) STATE.restore.push([obj,key,obj[key]]);\n        obj[key]=value;\n        if(obj[key]!==value) throw Error('\uc124\uc815 \uc81c\uc5b4 \uc2e4\ud328: '+key);\n    }\n    // Auto-EC is independent of the Automator. Keep it enabled for preparation.\n    // EC4/EC12 may fail when an automatic completion tightens their restriction.\n    function syncAutoEC(enteringId = 0) {\n        const p=win.player;\n        if(!p?.reality || typeof p.reality.autoEC !== 'boolean')return;\n        const current=getNum(p.challenge?.eternity?.current);\n        const protectRow3EC5=(current===5||enteringId===5)&&phase==='ra'&&RA?.protectsRow3EC5?.()===true;\n        const protectedEC = current===4 || current===12 || enteringId===4 || enteringId===12 || protectRow3EC5;\n        p.reality.autoEC = !protectedEC;\n    }\n    // Fresh snapshots only: never cache glyph ranks across native purchases, cleanup or reset.\n    function reserveForType(all,t){\n        const same=all.filter(g=>g.type===t);\n        if(SAC_ORDER.includes(t))return same.sort((a,b)=>Number(qualifies(b))-Number(qualifies(a))||score(a,b)).slice(0,5);\n        if(t==='effarig')return same.sort((a,b)=>Number(perfectEffarig(b))-Number(perfectEffarig(a))||Number(qualifies(b))-Number(qualifies(a))||score(a,b)).slice(0,1);\n        if(t==='reality')return same.sort(score).slice(0,1);\n        return [];\n    }\n    function protectedReserve(candidate) {\n        const all=[...activeGlyphs(),...invGlyphs()], keep=new Set();\n        if(candidate&&!all.includes(candidate))all.push(candidate);\n        for(const t of [...SAC_ORDER,'effarig','reality'])for(const g of reserveForType(all,t))keep.add(g);\n        return keep;\n    }\n    function candidateIsReserved(candidate){\n        const all=[...activeGlyphs(),...invGlyphs()];\n        if(!all.includes(candidate))all.push(candidate);\n        return reserveForType(all,candidate.type).includes(candidate);\n    }\n    // Only generated/sacrificable types are managed; companion/cursed and unknown types are untouched.\n    const CLEAN_TYPES=[...SAC_ORDER,'effarig','reality'];\n    const cleanStats={refined:0,sacrificed:0,last:null,lastSac:0};\n    function extraGlyphs(keep=protectedReserve()){return invGlyphs().filter(g=>CLEAN_TYPES.includes(g.type)&&!keep.has(g));}\n    function refineGain(g){\n        if(g.type==='reality'||win.Ra?.unlocks?.unlockGlyphAlchemy?.isUnlocked!==true||win.AlchemyResource?.[g.type]?.isUnlocked!==true)return 0;\n        const H=win.GlyphSacrificeHandler;\n        return typeof H?.glyphRefinementGain==='function'?getNum(H.glyphRefinementGain(g)):0;\n    }\n    // Preserve 27 script reserves while letting the game perform all actual cleanup and removal.\n    const nativeFilter={hooks:[],enabled:false,error:''};\n    const cleanupExclusions=new Set();\n    function targetedSacrifice(){return phase==='ra'&&RA.sacrificePhase();}\n    function keepCandidate(g){\n        if(!g||!CLEAN_TYPES.includes(g.type))return true;\n        if(cleanupExclusions.has(g.type))return true;\n        if(targetedSacrifice()&&RA.sacrificeTypes().includes(g.type))return true;\n        return candidateIsReserved(g);\n    }\n    function installNativeFilter(){\n        const F=win.AutoGlyphProcessor,G=win.Glyphs;\n        if(nativeFilter.hooks.length&&nativeFilter.hooks.every(h=>h.obj[h.key]===h.wrapper))return true;\n        if(nativeFilter.hooks.length)restoreNativeFilter();\n        // Keep cleanup inside the game's own purge and autoClean APIs; only guard the script's 27 reserves.\n        const entries=[[F,'wouldKeep'],[F,'pick'],[G,'isObjectivelyUseless']];\n        if(entries.some(([obj,key])=>typeof obj?.[key]!=='function')){nativeFilter.error='\ud544\ud130/\uc815\ub9ac API \uc5c6\uc74c';return false;}\n        try{\n            for(const [obj,key] of entries){\n                const original=obj[key];let wrapper;\n                if(key==='wouldKeep')wrapper=function(g){return STATE.running?keepCandidate(g):original.call(this,g);};\n                else if(key==='isObjectivelyUseless')wrapper=function(g,threshold,inventoryIn){\n                    if(STATE.running&&inventoryIn===undefined&&CLEAN_TYPES.includes(g?.type)&&keepCandidate(g))return false;\n                    return original.call(this,g,threshold,inventoryIn);\n                };\n                if(key==='pick')wrapper=function(gs){\n                    if(!STATE.running||!Array.isArray(gs)||!gs.length)return original.call(this,gs);\n                    const upgrades=gs.filter(g=>CLEAN_TYPES.includes(g?.type)&&candidateIsReserved(g));\n                    if(upgrades.length)return original.call(this,upgrades);\n                    if(targetedSacrifice()){\n                        const wanted=gs.filter(g=>RA.sacrificeTypes().includes(g?.type));\n                        if(wanted.length)return original.call(this,wanted);\n                    }\n                    const candidates=gs.filter(g=>CLEAN_TYPES.includes(g?.type));\n                    if(!candidates.length)return original.call(this,gs);\n                    const sac=win.player.reality.glyphs.sac;\n                    return candidates.slice().sort((a,b)=>{\n                        const ra=refineGain(a),rb=refineGain(b);\n                        if(ra!==rb&&(ra>0||rb>0)&&!targetedSacrifice())return rb>ra?1:-1;\n                        const x=getExp(sac[a.type]),y=getExp(sac[b.type]);return (x===y?0:x<y?-1:1)||score(a,b);\n                    })[0];\n                };\n                obj[key]=wrapper;if(obj[key]!==wrapper)throw Error(key+' \uc5f0\uacb0 \uc2e4\ud328');\n                nativeFilter.hooks.push({obj,key,original,wrapper});\n            }\n            nativeFilter.error='';return true;\n        }catch(e){restoreNativeFilter();nativeFilter.error=String(e.message||e);return false;}\n    }\n    function restoreNativeFilter(){\n        for(const h of nativeFilter.hooks.splice(0).reverse())if(h.obj[h.key]===h.wrapper)h.obj[h.key]=h.original;\n        nativeFilter.enabled=false;\n    }\n    function syncGlyphCleanup(){\n        const p=win.player?.reality;if(!p)return false;\n        if('applyFilterToPurge' in p)p.applyFilterToPurge=false;\n        if(!STATE.running){restoreNativeFilter();p.autoAutoClean=false;return false;}\n        const unlocked=win.EffarigUnlock?.glyphFilter?.isUnlocked===true;\n        const f=p.glyphs?.filter;\n        if(unlocked&&f){\n            const mode=win.AUTO_GLYPH_SCORE?.SPECIFIED_EFFECT;\n            if(mode!==undefined){f.select=mode;for(const t of [...SAC_ORDER,'effarig'])if(f.types?.[t]){const c=f.types[t];c.rarity=100;c.effectCount=t==='effarig'&&getNum(win.Ra?.pets?.effarig?.level)>=10?7:0;c.specifiedMask=0;}}\n            const trash=targetedSacrifice()||win.Ra?.unlocks?.unlockGlyphAlchemy?.isUnlocked!==true?win.AUTO_GLYPH_REJECT?.SACRIFICE:win.AUTO_GLYPH_REJECT?.REFINE_TO_CAP;\n            if(trash!==undefined)f.trash=trash;\n        }\n        const linked=installNativeFilter();\n        nativeFilter.enabled=!!linked;\n        const unlock=win.VUnlocks?.autoAutoClean;\n        p.autoAutoClean=!!(linked&&unlocked&&(unlock?.canBeApplied===true||(unlock?.canBeApplied===undefined&&unlock?.isUnlocked===true))&&!targetedSacrifice());\n        return p.autoAutoClean;\n    }\n    function inventoryInfo(){\n        const G=win.Glyphs, keep=protectedReserve(), extras=extraGlyphs(keep);\n        return {free:getNum(G?.freeInventorySpace),protectedSlots:getNum(G?.protectedSlots),inventory:invGlyphs().length,active:activeGlyphs().length,keep:keep.size,extras:extras.length,extraTypes:Object.fromEntries(CLEAN_TYPES.map(t=>[t,extras.filter(g=>g.type===t).length])),unknown:invGlyphs().filter(g=>!CLEAN_TYPES.includes(g.type)).map(g=>({type:g.type,idx:getNum(g.idx)})),autoClean:win.player.reality.autoAutoClean,nativeFilter:{linked:nativeFilter.enabled,error:nativeFilter.error,mode:win.player.reality.glyphs.filter?.select,trash:win.player.reality.glyphs.filter?.trash},remaining:extras.map(g=>({type:g.type,level:fmtDec(g.level),rarity:rarity(g),idx:getNum(g.idx)}))};\n    }\n    function cleanupExtras(exclude=[]){\n        syncGlyphCleanup();\n        if(targetedSacrifice())exclude=[...new Set([...exclude,...RA.sacrificeTypes()])];\n        if(win.GlyphSacrificeHandler?.canSacrifice!==true||!nativeFilter.enabled)return;\n        const G=win.Glyphs;\n        const clean=G?.autoClean;\n        if(typeof clean!=='function')return;\n        const mode=win.player.reality.glyphs.filter?.trash;\n        const targets=extraGlyphs().filter(g=>!exclude.includes(g.type)).map(g=>({glyph:g,gain:refineGain(g)}));\n        cleanupExclusions.clear();for(const type of exclude)cleanupExclusions.add(type);\n        try{clean.call(G);}finally{cleanupExclusions.clear();}\n        const remaining=new Set(invGlyphs());\n        for(const {glyph,gain} of targets){\n            if(remaining.has(glyph))continue;\n            const refined=mode===win.AUTO_GLYPH_REJECT?.REFINE||(mode===win.AUTO_GLYPH_REJECT?.REFINE_TO_CAP&&gain>0);\n            if(refined){cleanStats.refined++;cleanStats.last='\uc815\uc81c '+glyph.type;}\n            else{cleanStats.sacrificed++;cleanStats.last='\ud76c\uc0dd '+glyph.type;cleanStats.lastSac=STATE.lastSacTime=Date.now();}\n        }\n    }\n    // Request enough normal inventory space before generating or unequipping glyphs.\n    // Never change protected rows or move glyphs to protected slots.\n    function waitGlyphSpace(required,exclude=[]){\n        syncGlyphCleanup();\n        const G=win.Glyphs;\n        if(getNum(G?.freeInventorySpace)>=required)return true;\n        cleanupExtras(exclude);\n        return getNum(G?.freeInventorySpace)>=required;\n    }\n    function guardResetAutomation() {\n        syncAutoEC();\n        const ab=win.Autobuyer?.reality, a=win.AutomatorBackend?.state, p=win.player.reality;\n        holdSetting(ab,'isActive',false);\n        holdSetting(a,'repeat',activeRun()==='V' && STATE.vAutoMode==='maintain' && getNum(a?.topLevelScript)===STATE.vAutoId); holdSetting(a,'forceRestart',false);\n        // The game auto-cleans after realities and on explicit inventory-space requests.\n        syncGlyphCleanup(); holdSetting(p,'respec',false);\n        // Shared dynamic filter owns selection settings.\n        if(STATE.startupDone && activeRun()!=='V' && (!STATE.firstAutomatorAllowed || STATE.firstRealityDone)) stopExistingAutomator();\n    }\n    // Select an existing script without editing its contents or inventing an ID.\n    function chooseAutomatorId() {\n        const A = win.AutomatorBackend, a = win.player.reality?.automator;\n        const scripts = a?.scripts || {};\n        const valid = id => {\n            const n = getNum(id);\n            return Number.isSafeInteger(n) && n > 0 &&\n                typeof scripts[n]?.content === 'string' && scripts[n].content.trim().length > 0 && !scripts[n].content.startsWith(V_AUTO_MARK) && !scripts[n].content.startsWith('// AD Stage 3 Alchemy Helper') ? n : null;\n        };\n        const active = A?.isOn === true || A?.isRunning === true;\n        const candidates = active ? [a?.state?.topLevelScript, a?.state?.editorScript] :\n            [a?.state?.editorScript, a?.state?.topLevelScript];\n        for (const id of candidates) { const n = valid(id); if (n !== null) return n; }\n        const ids = Object.keys(scripts).map(valid).filter(n => n !== null);\n        return ids.length === 1 ? ids[0] : null;\n    }\n    function stopExistingAutomator() {\n        const A = win.AutomatorBackend;\n        if (!A || (A.isOn !== true && A.isRunning !== true)) return;\n        method(A,'stop'); A.stop();\n        if (A.isOn === true || A.isRunning === true) throw Error('\uae30\uc874 \uc624\ud1a0\uba54\uc774\ud130 \uc815\uc9c0 \uc2e4\ud328');\n    }\n    function startSavedAutomator() {\n        const A = win.AutomatorBackend;\n        if (!A) { STATE.automatorNote='API \uc5c6\uc74c - \ud1b5\ud569 \uc2a4\ud06c\ub9bd\ud2b8\ub85c \uc9c4\ud589'; return; }\n        if (STATE.automatorId === null) {\n            STATE.automatorId = chooseAutomatorId();\n            if (STATE.automatorId === null) { STATE.automatorNote='\uc120\ud0dd\ub41c \ube44\uc5b4 \uc788\uc9c0 \uc54a\uc740 \uc2a4\ud06c\ub9bd\ud2b8 \uc5c6\uc74c - \ud1b5\ud569 \uc2a4\ud06c\ub9bd\ud2b8\ub85c \uc9c4\ud589'; STATE.automatorAttempted=true; return; }\n        }\n        if (win.Player?.automatorUnlocked === false) { STATE.automatorNote='\uac8c\uc784 \ub0b4 \ud574\uae08 \ub300\uae30'; return; }\n        method(A,'start');\n        // start() defaults to RUN; explicit mode is a verified game enum.\n        A.start(STATE.automatorId, win.AUTOMATOR_MODE?.RUN ?? 2);\n        STATE.automatorStarted = A.isRunning === true;\n        STATE.automatorNote = STATE.automatorStarted ?\n            `\uc7ac\uc2e4\ud589 \uc644\ub8cc (${A.scriptName || STATE.automatorId})` : '\uc7ac\uc2e4\ud589 \uc2e4\ud328 - \ud1b5\ud569 \uc2a4\ud06c\ub9bd\ud2b8\ub85c \uc9c4\ud589 (\uc9c4\ub2e8 \ud655\uc778)';\n        STATE.automatorAttempted = true;\n    }\n    function startup(run) {\n        const p=win.player;\n        // The initial Endgame save has 100 realities. Any verified earlier celestial completion or >100 realities proves the first step already happened.\n        if(firstRealityVerified())STATE.firstRealityDone=true;\n        if(STATE.firstRealityDone&&(blackHoleReady()||(run&&win.BlackHoles?.arePermanent===true))){STATE.blackHoleDone=true;if(run==='V')STATE.vEntryVerified=true;}\n        if (!STATE.firstRealityDone && run) throw Error('\uccab \uc77c\ubc18 \ud604\uc2e4 \uc804 '+run+' \ud604\uc2e4\uc774 \uc9c4\ud589 \uc911\uc785\ub2c8\ub2e4. \uc77c\ubc18 \ud604\uc2e4\uc5d0\uc11c \uc2dc\uc791\ud574\uc8fc\uc138\uc694.');\n        STATE.automatorId = chooseAutomatorId();\n        STATE.automatorAttempted = false;\n        stopExistingAutomator();\n        if (!run && !STATE.firstRealityDone) {\n            const ownedTypes=[...activeGlyphs(),...invGlyphs()].map(g=>g.type);\n            const absent=SAC_ORDER.filter(t=>!ownedTypes.includes(t));\n            if(absent.length) throw Error('\uae30\ubcf8 \uae00\ub9ac\ud504 \ubbf8\ubcf4\uc720: '+absent.join(', ')+' / 5\uc885 \ud655\ubcf4 \ud6c4 \ub2e4\uc2dc \uc2e4\ud589\ud574\uc8fc\uc138\uc694.');\n            if(!equipBestPreset('\uae30\ubcf8 \ud604\uc778\ub3c4\uc2dc')) {if(!waitGlyphSpace(activeGlyphs().length+1)){status('[1/11] \uae00\ub9ac\ud504 \uad50\uccb4 \uacf5\uac04 \ud655\ubcf4 \uc911',STATE.glyphNote);return;}throw Error('\ucd08\uae30 \uae30\ubcf8 \uae00\ub9ac\ud504 \uc7a5\ucc29 \ud655\uc778 \uc2e4\ud328: '+STATE.glyphNote);}\n            const types = activeGlyphs().map(g=>g.type);\n            const missing = SAC_ORDER.filter(t=>!types.includes(t));\n            STATE.startGlyphCount = 5-missing.length;\n            STATE.startGlyphTarget = 5;\n            if (missing.length) throw Error('\uae30\ubcf8 \uae00\ub9ac\ud504 5\uc885 \uc7a5\ucc29 \uc2e4\ud328: '+missing.join(', ')+' / \uc2ac\ub86f \ubc0f \uc778\ubca4\ud1a0\ub9ac \ud655\uc778 \ud544\uc694. \uc624\ud1a0\uba54\uc774\ud130\ub294 \uc7ac\uc2e4\ud589\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4.');\n        }\n        // Record BEFORE restarting: the existing Automator can finish a Reality between two 500ms ticks.\n        STATE.firstBestEP=getExp(win.player.records.thisReality.maxEP); STATE.firstProgressAt=Date.now();\n        STATE.firstBaseline = getNum(win.player.realities); STATE.firstRewardRef=p.records?.recentRealities?.[0];\n        if (!Number.isFinite(STATE.firstBaseline)) throw Error('\uccab \uc77c\ubc18 \ud604\uc2e4 \uae30\uc900 \ud69f\uc218 \ud655\uc778 \uc2e4\ud328');\n        // Resume an already advanced save without forcing another ordinary Reality.\n        if(firstRealityVerified()) STATE.firstRealityDone=true;\n        const src=win.player.reality?.automator?.scripts?.[STATE.automatorId]?.content||'';\n        const lines=src.split(/\\r?\\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith('//')&&!x.startsWith('#'));\n        const known=lines.length>0 && /^reality$/i.test(lines.at(-1)) && lines.slice(0,-1).every(x=>/^(studies (respec|(?:nowait )?purchase [\\d,\\s-]+)|infinity|eternity|start dilation|pause \\d+(?:ms|s))$/i.test(x));\n        STATE.firstAutomatorAllowed=!STATE.firstRealityDone && known;\n        if(STATE.firstAutomatorAllowed){if(!waitGlyphSpace(2)){status('[1/11] \ubcf4\uc0c1 \uacf5\uac04 \ud655\ubcf4 \uc911','\uc778\ubca4\ud1a0\ub9ac \uc815\ub9ac \ub300\uae30');return;}startSavedAutomator();}\n        else STATE.automatorNote='\ud1b5\ud569 \uc2a4\ud06c\ub9bd\ud2b8 \uc9c1\uc811 \uc81c\uc5b4 (\uae30\uc874 \uc6d0\ubcf8 \uc720\uc9c0)';\n        STATE.startupDone = true;\n        STATE.lastAction = Date.now();\n        status('[1/11] \ucd08\uae30 \uc900\ube44 \uc644\ub8cc', `\uae00\ub9ac\ud504 ${STATE.startGlyphCount}/${STATE.startGlyphTarget} \uc7a5\ucc29 \ud655\uc778${STATE.startGlyphTarget===0?' (\ubcf4\uc720 \uae30\ubcf8 \uae00\ub9ac\ud504 \uc5c6\uc74c \ub610\ub294 \uc2ac\ub86f \uc5c6\uc74c)':''}\\n\uccab \uc77c\ubc18 \ud604\uc2e4 \uae30\uc900: ${STATE.firstBaseline.toLocaleString()}\ud68c`);\n    }\n    // Only pause during goals that must not be reset by an independent script.\n    // Never edit the Automator script; resume once when the protected stage has ended.\n    function syncAutomator(protect) {\n        if(protect || STATE.firstRealityDone || !STATE.firstAutomatorAllowed){\n            stopExistingAutomator(); STATE.firstAutomatorAllowed=false; STATE.automatorHeld=true;\n            STATE.automatorNote='\ud1b5\ud569 \uc81c\uc5b4: \ud604\uc2e4 \ubc18\ubcf5/\uac15\uc81c \uc7ac\uc2dc\uc791 OFF';\n        }\n    }\n    function vHelperContent(mode){\n        const commands=mode==='prepareDilation'?['infinity','eternity',V_AUTO_STUDIES,'start dilation','pause 1s']:\n            mode==='prepare'?['infinity','eternity',V_AUTO_STUDIES,'pause 1s']:[V_AUTO_STUDIES,'pause 1s'];\n        return [V_AUTO_MARK,...commands].join('\\n');\n    }\n    function vHelper(mode){\n        const A=win.AutomatorBackend, scripts=win.player.reality.automator.scripts;\n        const content=vHelperContent(mode), repeat=mode==='maintain';\n        if(!A || win.Player?.automatorUnlocked!==true)throw Error('V \ubcf4\uc870 \uc624\ud1a0\uba54\uc774\ud130 \ud574\uae08/API \ud655\uc778 \ud544\uc694');\n        let id=STATE.vAutoId;\n        if(!scripts[id]?.content?.startsWith(V_AUTO_MARK)) {\n            const entry=Object.values(scripts).find(x=>x.name==='AD V Helper'&&x.content?.startsWith(V_AUTO_MARK));\n            id=entry?getNum(entry.id):null;\n        }\n        if(id===null){\n            stopExistingAutomator();\n            if(Object.keys(scripts).length>=20)throw Error('\uc624\ud1a0\uba54\uc774\ud130 \uc2ac\ub86f 20\uac1c \uc0ac\uc6a9 \uc911: \ubcf4\uc870 \uc2a4\ud06c\ub9bd\ud2b8 \uc2ac\ub86f \ud544\uc694');\n            if(Object.values(scripts).reduce((sum,x)=>sum+(x.content?.length||0),0)+content.length>60000)throw Error('\uc624\ud1a0\uba54\uc774\ud130 \uc804\uccb4 \uae00\uc790 \uc81c\ud55c \ucd08\uacfc');\n            method(A,'newScript');method(A,'saveScript');\n            const created=A.newScript();id=getNum(created.id);\n            if(!Number.isSafeInteger(id)||!scripts[id])throw Error('V \ubcf4\uc870 \uc624\ud1a0\uba54\uc774\ud130 \uc0dd\uc131 \ud655\uc778 \uc2e4\ud328');\n            created.name='AD V Helper'; A.saveScript(id,content);\n        }else if(scripts[id].content!==content){\n            stopExistingAutomator();method(A,'saveScript'); A.saveScript(id,content);\n        }\n        STATE.vAutoId=id; STATE.vAutoMode=mode;\n        if(scripts[id].content!==content)throw Error('V \ubcf4\uc870 \uc624\ud1a0\uba54\uc774\ud130 \uc800\uc7a5 \ud655\uc778 \uc2e4\ud328');\n        holdSetting(A.state,'repeat',repeat);holdSetting(A.state,'forceRestart',false);\n        if(A.isRunning!==true || getNum(A.state.topLevelScript)!==id){\n            stopExistingAutomator();method(A,'start'); A.start(id,win.AUTOMATOR_MODE?.RUN??2);\n            if(A.isRunning!==true)throw Error('V \ubcf4\uc870 \uc624\ud1a0\uba54\uc774\ud130 \uc2e4\ud589 \uc2e4\ud328: \uc9c4\ub2e8 \ud655\uc778');\n        }\n        STATE.automatorNote='V \ubcf4\uc870 \uc2e4\ud589 \uc911 ('+(repeat?'\uc5f0\uad6c \uc9c0\uc6d0 / \ud604\uc2e4\u00b7\uc601\uc6d0 \ucd08\uae30\ud654 \uba85\ub839 \uc5c6\uc74c':'\ucd08\uae30 \uc900\ube44 1\ud68c')+')';\n    }\n    // Return true while the one-shot preparation is running. Subsequent control is direct.\n    function prepareVAutomator(goal){\n        const p=win.player,A=win.AutomatorBackend,C=win.EternityChallenge;\n        if(goal.id===3){syncAutomator(true);STATE.automatorNote='\uc5b4\ub9b0 \uc18c\ub144: \uc624\ud1a0\uba54\uc774\ud130 \uc815\uc9c0';return false;}\n        const inEC=C?.isRunning===true || getNum(p.challenge.eternity.current)>0;\n        const wantDilation=goal.id===0||goal.id===1||goal.id===5;\n        // Never run an Eternity command after entering dilation or any EC.\n        if(inEC||p.dilation.active===true){STATE.vAutoPrepGoal=goal.id;STATE.vAutoPrepAt=0;vHelper('maintain');return false;}\n        if(STATE.vAutoPrepGoal!==goal.id){\n            STATE.vAutoPrepGoal=goal.id;STATE.vAutoPrepAt=Date.now();\n            vHelper(wantDilation?'prepareDilation':'prepare');return true;\n        }\n        if(STATE.vAutoPrepAt && Date.now()-STATE.vAutoPrepAt<6000 && A?.isRunning===true && getNum(A.state.topLevelScript)===STATE.vAutoId){\n            STATE.automatorNote='V \ubcf4\uc870 \uc2e4\ud589 \uc911 (\ucd08\uae30 \uc900\ube44 1\ud68c)';return true;\n        }\n        STATE.vAutoPrepAt=0;vHelper('maintain');return false;\n    }\n    function activeRun() {\n        const runs = ['Teresa','Effarig','Enslaved','V','Ra','Laitela','Pelle','Alpha'].filter(n => win[n]?.isRunning === true);\n        if (runs.length > 1) throw Error('\uc140\ub808\uc2a4\ud2f0\uc5bc \ud604\uc2e4 \uc0c1\ud0dc \ucda9\ub3cc: '+runs.join(', '));\n        return runs[0] || '';\n    }\n    const activeGlyphs = () => (win.player.reality.glyphs.active || []).filter(g => g && g.type !== 'companion');\n    const invGlyphs = () => (win.player.reality.glyphs.inventory || []).filter(Boolean);\n    const score = (a,b) => {\n        const x=getExp(a.level), y=getExp(b.level);\n        if (x!==y) return x>y ? -1:1;\n        const u=getNum(a.strength),v=getNum(b.strength);\n        return u===v ? 0 : u>v ? -1:1;\n    };\n    function glyphCombo(gs) {return gs.map(g=>GLYPH_LETTER[g.type]||g.type).join('');}\n    function presetTarget(name) {\n        const pool=[...activeGlyphs(),...invGlyphs()];\n        const slots=getNum(win.Glyphs?.activeSlotCount);\n        const companions=(win.player.reality.glyphs.active||[]).filter(g=>g?.type==='companion');\n        if(!Number.isSafeInteger(slots)||slots<0) throw Error('\uae00\ub9ac\ud504 \uc2ac\ub86f API \ud655\uc778 \ud544\uc694');\n        let resolved=name;\n        if((name==='RM\ud30c\ubc0d'||name==='\uae00\ub9ac\ud504\ud30c\ubc0d') && !pool.some(g=>g.type==='effarig')) resolved=name+'(\uae30\ubcf8)';\n        if(!PRESET_GLYPHS[resolved]) throw Error('\uc54c \uc218 \uc5c6\ub294 \uae00\ub9ac\ud504 \uc870\ud569: '+name);\n        const target=PRESET_GLYPHS[resolved].slice(0,Math.max(0,slots-companions.length));\n        return {resolved,target,pool,slots,companions};\n    }\n    function laitelaGlyphPresetName(){\n        const pool=[...activeGlyphs(),...invGlyphs()],slots=getNum(win.Glyphs?.activeSlotCount),companions=(win.player.reality.glyphs.active||[]).filter(g=>g?.type==='companion').length;\n        if(!Number.isSafeInteger(slots)||slots-companions<5)return '';\n        const count=t=>pool.filter(g=>g.type===t).length;\n        if(count('reality')>=1&&count('dilation')>=4)return '\ub77c\uc774\ud154\ub77c(YDDDD)';\n        if(count('reality')>=1&&count('effarig')>=1&&count('dilation')>=3)return '\ub77c\uc774\ud154\ub77c(YEDDD)';\n        return '';\n    }\n    function equipBestPreset(name) {\n        const G=win.Glyphs, active=activeGlyphs();\n        const {resolved,target,pool,slots,companions}=presetTarget(name);\n        STATE.glyphPreset=resolved;\n        const chosen=[];\n        for(const t of target){\n            const g=pool.filter(g=>g.type===t&&!chosen.includes(g)).sort(t==='effarig'?(a,b)=>Number(qualifies(b)&&effectCount(b)>=7)-Number(qualifies(a)&&effectCount(a)>=7)||effectCount(b)-effectCount(a)||score(a,b):score)[0];\n            if(!g){STATE.glyphNote=resolved+' / '+(GLYPH_LETTER[t]||t)+' \ubd80\uc871, \uae30\uc874 \uc7a5\ucc29 \uc720\uc9c0';return false;}\n            chosen.push(g);\n        }\n        const check=()=>{const now=activeGlyphs(); const ok=now.length===target.length&&now.map(g=>g.type).sort().join(',')===target.slice().sort().join(',');\n            STATE.glyphNote=resolved+' '+glyphCombo(now)+' / \ubaa9\ud45c '+target.map(t=>GLYPH_LETTER[t]||t).join('')+(ok?' \u2713':' (\uc7a5\ucc29 \ubbf8\uc644\ub8cc)');return ok;};\n        if(check())return true;\n        // Do not swap inside a celestial Reality. Switch only before entry.\n        if(activeRun())return false;\n        if(active.length){\n            if(companions.length){STATE.glyphNote+=' / \ub3d9\ubc18\uc790 \uc7a5\ucc29 \uc0c1\ud0dc \uc218\ub3d9 \ud655\uc778';return false;}\n            if(!waitGlyphSpace(active.length)){STATE.glyphNote+=' / \uc778\ubca4\ud1a0\ub9ac \uacf5\uac04 \ud655\ubcf4 \uc911';return false;}\n            method(G,'unequipAll');G.unequipAll(true);\n            if(activeGlyphs().length) return false;\n        }\n        method(G,'equip');\n        for(const g of chosen){\n            if(!invGlyphs().includes(g))continue;\n            const idx=Array.from({length:slots},(_,i)=>i).find(i=>!win.player.reality.glyphs.active.some(a=>a&&getNum(a.idx)===i));\n            if(idx===undefined)break;\n            G.equip(g,idx);\n        }\n        const ok=check();syncGlyphCleanup();return ok;\n    }\n    function purchase(study) { if (study && study.isBought===false && study.canBeBought===true) { method(study,'purchase'); study.purchase(true); } }\n    function buyFullStudiesAndUpgrades({dilation=true,reality=true,normal=true,spendRM=true,studyTree=FULL_STUDY_TREE}={}) {\n        const T=win.TimeStudy;\n        if (!T) throw Error('TimeStudy API \uc5c6\uc74c');\n        if (normal && win.TimeStudyTree) {\n            const tree=new win.TimeStudyTree(studyTree);\n            win.TimeStudyTree.commitToGameState(tree.purchasedStudies);\n        }\n        if (dilation) {\n            purchase(T.dilation);\n            if (typeof T.timeDimension==='function') for(let tier=5;tier<=8;tier++) purchase(T.timeDimension(tier));\n        }\n        if (reality) purchase(T.reality);\n        for (const group of [win.DilationUpgrade,...(spendRM?[win.RealityUpgrade]:[]),win.Perk]) {\n            if (!group) continue;\n            const items=Array.isArray(group.all)?group.all:Object.values(group);\n            for(const item of items) if(item && item.canBeBought===true && typeof item.purchase==='function') item.purchase();\n        }\n        // Do not indiscriminately buy Effarig reward bits or other celestial unlocks.\n    }\n    function normalReadiness() {\n        const T=win.TimeStudy,p=win.player;\n        return {maxEP:fmtDec(p.records.thisReality.maxEP),maxEPExp:getExp(p.records.thisReality.maxEP),\n            dilation:p.dilation.active===true,tp:fmtDec(p.dilation.tachyonParticles),\n            studies:[T.dilation,...[5,6,7,8].map(i=>T.timeDimension(i)),T.reality].map((t,i)=>({name:['\ud33d\ucc3d','TD5','TD6','TD7','TD8','\ud604\uc2e4'][i],bought:t.isBought,canBuy:t.canBeBought,affordable:t.isAffordable})),\n            tt:fmtDec(win.Currency?.timeTheorems?.value),firstPerk:win.Perk?.firstPerk?.isBought,\n            achievementsMissing:Array.isArray(win.Achievements?.preReality)?win.Achievements.preReality.filter(a=>!a.isUnlocked).map(a=>String(a.id)):[],\n            canEternity:win.Player?.canEternity,gainEP:typeof win.gainedEternityPoints==='function'?fmtDec(win.gainedEternityPoints()):'API \uc5c6\uc74c'};\n    }\n    function normalDetail() {\n        const r=normalReadiness();\n        return '\ucd5c\uace0 EP: '+r.maxEP+' / 1e4000\\n\uc2dc\uac04\ud33d\ucc3d: '+(r.dilation?'\ud65c\uc131':'\uc77c\ubc18')+' / TP: '+r.tp+'\\n\ubbf8\uad6c\ub9e4 \uc5f0\uad6c: '+(r.studies.filter(t=>!t.bought).map(t=>t.name).join(', ')||'\uc5c6\uc74c')+' / TT: '+r.tt;\n    }\n    // The in-game script is started once as requested. If it is trapped in dilation,\n    // hold it until a legitimate ordinary Reality completes, not just until the next tick.\n    function normalProgress(kind) {\n        const p=win.player, first=kind==='first';\n        const holdKey=first?'firstRecovery':'farmRecovery', bestKey=first?'firstBestEP':'farmBestEP', timeKey=first?'firstProgressAt':'farmProgressAt';\n        const best=getExp(p.records.thisReality.maxEP), now=Date.now();\n        if(best>STATE[bestKey]+1){STATE[bestKey]=best;STATE[timeKey]=now;}\n        const A=win.AutomatorBackend;\n        const hasTP=getExp(p.dilation.tachyonParticles)>-Infinity && !Number.isNaN(getExp(p.dilation.tachyonParticles));\n        const hasDT=getExp(p.dilation.dilatedTime)>-Infinity && !Number.isNaN(getExp(p.dilation.dilatedTime));\n        const stalled=now-STATE[timeKey]>=10000;\n        // Exit an already productive dilated run if the Reality EP gate is still closed.\n        if(p.dilation.active===true && best<4000 && (hasTP||hasDT||stalled)) STATE[holdKey]=true;\n        // Also take over if the Automator has stopped and has no way to make a Reality.\n        if(A?.isRunning!==true && (stalled || STATE.firstRealityDone || !STATE.firstAutomatorAllowed)) STATE[holdKey]=true;\n        if(stalled && !p.dilation.active && best<4000 && win.Player?.canEternity===true && typeof win.gainedEternityPoints==='function' && getExp(win.gainedEternityPoints())>=4000) STATE[holdKey]=true;\n        syncAutomator(STATE[holdKey]);\n        if(realityReady()) return false;\n        if(!STATE[holdKey]) return false;\n        if(p.dilation.active===true){\n            method(win,'eternity');act(()=>{perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true}));if(p.dilation.active!==true){STATE.normalDilationAttempted=true;if(first)STATE.firstDilationExited=true;}},500);\n            return true;\n        }\n        // If no TP exists, permit one initial entry and then exit on the following tick.\n        // Never bounce back into dilation after the recovery exit.\n        if(!STATE.normalDilationAttempted && !hasTP && !hasDT && win.TimeStudy.dilation?.isBought===true && !(first&&STATE.firstDilationExited)){\n            if(initialDilation('normal'))return true;\n        }\n        // Ordinary eternity only when it improves EP substantially or crosses the goal;\n        // do not reset every tick while the game is accumulating resources.\n        if(win.Player?.canEternity===true && typeof win.gainedEternityPoints==='function'){\n            const gain=getExp(win.gainedEternityPoints()), current=getExp(p.eternityPoints);\n            if(gain>=4000 && best<4000 || gain>current+1) {\n                method(win,'eternity');act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)),1500);return true;\n            }\n        }\n        return false;\n    }\n    function realityReady() { method(win,'isRealityAvailable'); return flag(win.isRealityAvailable(),'isRealityAvailable'); }\n    function doReality(reason='\ud604\uc7ac \ub2e8\uacc4 \ubcf4\uc0c1 \ud655\ubcf4', minMs=2000) {\n        if(!realityReady() || Date.now()-STATE.lastResetAt<minMs) return false;\n        if(!ensureGlyphSpace()) return false;\n        method(win,'autoReality');\n        return act(()=>{syncAutomator(true); STATE.resetReason=reason; STATE.lastResetAt=Date.now(); perf1.invoke('autoRealityRequest',()=>win.autoReality()); STATE.normalDilationAttempted=false; STATE.farmRecovery=false; STATE.farmBestEP=-Infinity; STATE.farmProgressAt=Date.now();},minMs);\n    }\n    function farmReality(reason, minMs=2000) {\n        if(!realityReady()){normalProgress('farm');return false;}\n        return doReality(reason,minMs);\n    }\n    function advanceEP(){\n        if(win.Player?.canEternity===true && typeof win.gainedEternityPoints==='function') {\n            const g=getExp(win.gainedEternityPoints()), e=getExp(win.player.eternityPoints);\n            if(g>e+1) act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)),1000);\n        }\n    }\n    function collectDT(){\n        const p=win.player;\n        if(getExp(p.records.thisReality.maxDT)>=320) return;\n        if(p.dilation.active!==true){if(win.TimeStudy.dilation?.isBought===true)act(()=>win.startDilatedEternity(true),500);else advanceEP();return;}\n        if(win.Player?.canEternity===true && typeof win.getTachyonGain==='function'){\n            const gain=getExp(win.getTachyonGain(true)), current=getExp(p.dilation.tachyonParticles);\n            if(gain>-Infinity && (current===-Infinity || gain>=current-0.3)) act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)),1000);\n        }\n    }\n\n    // Black-hole gate: use the game's real upgrade APIs and permanent-state flags.\n    // Do not set player.blackHole fields, upgrade counts, RM, or timers directly.\n    function blackHoleStates() {\n        const B=win.BlackHoles;\n        if (!B) throw Error('BlackHoles API \uc5c6\uc74c (\uc9c4\ub2e8 \ud544\uc694)');\n        const list=typeof win.BlackHole==='function' ? [win.BlackHole(1),win.BlackHole(2)] : B.list;\n        if (!Array.isArray(list)||list.length!==2||list.some(b=>!b)) throw Error('\ube14\ub799\ud640 1\u00b72 API \ud655\uc778 \ud544\uc694');\n        return list.map((b,i)=>{\n            const unlocked=flag(b.isUnlocked,'\ube14\ub799\ud640 '+(i+1)+' \ud574\uae08');\n            const permanent=flag(b.isPermanent,'\ube14\ub799\ud640 '+(i+1)+' \uc601\uad6c \ud65c\uc131');\n            const duty=getNum(b.dutyCycle), interval=getNum(b.interval), duration=getNum(b.duration);\n            if (![duty,interval,duration].every(Number.isFinite)) throw Error('\ube14\ub799\ud640 '+(i+1)+' \uc2dc\uac04 API \ud655\uc778 \ud544\uc694');\n            return {b,id:i+1,unlocked,permanent,duty,interval,duration};\n        });\n    }\n    function blackHoleReady(states=blackHoleStates()) {\n        return states.every(x=>x.unlocked&&x.permanent&&x.interval===0) && win.BlackHoles.arePaused===false;\n    }\n    function blackHoleText(states) {\n        return states.map(x=>`\ube14\ub799\ud640 ${x.id}: ${!x.unlocked?'\ubbf8\ud574\uae08':x.permanent?'\uc601\uad6c \ud65c\uc131':'\ube44\ud65c\uc131 '+x.interval.toFixed(2)+'\ucd08 / \ud65c\uc131 '+(x.duty*100).toFixed(4)+'%'}`).join('\\n');\n    }\n    function handleBlackHoleStage() {\n        const B=win.BlackHoles;\n        let states=blackHoleStates();\n        if (blackHoleReady(states)) return true;\n        // An ordinary Reality remains allowed for RM farming; celestial entry is not.\n        syncAutomator(STATE.farmRecovery);\n        if (!states[0].unlocked && B.canBeUnlocked===true) {method(B,'unlock'); B.unlock();}\n        states=blackHoleStates();\n        if (states[0].unlocked && !states[1].unlocked) {\n            method(win,'RealityUpgrade'); const u=win.RealityUpgrade(20);\n            if (!u) throw Error('\ud604\uc2e4 \uc5c5\uadf8\ub808\uc774\ub4dc 20 API \uc5c6\uc74c');\n            if (u.isBought===false && u.canBeBought===true) {method(u,'purchase'); u.purchase();}\n        }\n        if (B.arePaused===true && B.areUnlocked===true) {method(B,'togglePause'); B.togglePause();}\n        // Buy only the two time-related upgrades, cheapest first across both holes.\n        // The normal single-purchase method is used in a bounded batch to preserve game accounting.\n        let count=0;\n        for (;count<48;count++) {\n            states=blackHoleStates();\n            const options=[];\n            for (const x of states.filter(x=>x.unlocked&&!x.permanent)) {\n                for (const key of ['intervalUpgrade','durationUpgrade']) {\n                    const u=x.b[key]; method(u,'purchase');\n                    if (flag(u.isAffordable,'\ube14\ub799\ud640 '+x.id+' '+key+' \uad6c\ub9e4 \uac00\ub2a5')) {\n                        const cost=getExp(u.cost);\n                        if (Number.isNaN(cost)) throw Error('\ube14\ub799\ud640 \uc5c5\uadf8\ub808\uc774\ub4dc \uac00\uaca9 \ud655\uc778 \uc2e4\ud328');\n                        options.push({x,key,u,cost});\n                    }\n                }\n            }\n            if (!options.length) break;\n            options.sort((a,b)=>a.cost===b.cost?(a.key===b.key?0:a.key==='intervalUpgrade'?-1:1):a.cost<b.cost?-1:1);\n            const {u,x}=options[0]; const before=getNum(u.value);\n            u.purchase();\n            if (getNum(u.value)===before && !x.b.isPermanent) throw Error('\ube14\ub799\ud640 '+x.id+' \uc2dc\uac04 \uc5c5\uadf8\ub808\uc774\ub4dc \uad6c\ub9e4 \ud6c4 \uc218\uce58 \ubcc0\uacbd \uc5c6\uc74c');\n            STATE.blackHolePurchases++;\n        }\n        states=blackHoleStates();\n        if (blackHoleReady(states)) return true;\n        const extra=!states[1].unlocked?'\\n\ube14\ub799\ud640 2: \ud604\uc2e4 \uc5c5\uadf8\ub808\uc774\ub4dc 20 \ud574\uae08/\uad6c\ub9e4 \ub300\uae30':'';\n        status('[2/11] \ube14\ub799\ud640 \uc2dc\uac04 \ub2e8\ucd95',blackHoleText(states)+extra+'\\nRM: '+fmtDec(win.Currency.realityMachines.value)+' / \uc774\ubc88 \uc2e4\ud589 \uad6c\ub9e4 '+STATE.blackHolePurchases+'\ud68c\\n\ubaa9\ud45c: 1\u00b72 \ubaa8\ub450 \uc601\uad6c \ud65c\uc131 (99.99% \uc774\uc0c1)');\n        // Avoid spending the RM budget on ordinary Reality upgrades while this gate is incomplete.\n        // When all affordable time upgrades are exhausted, earn more RM in normal Reality.\n        if (count<48 && !blackHoleReady(states)) {\n            equipBestPreset('\uae30\ubcf8 \ud604\uc778\ub3c4\uc2dc');\n            buyFullStudiesAndUpgrades({spendRM:false});\n            if (!realityReady() && normalProgress('farm')) return false;\n            if(doReality('\ube14\ub799\ud640 \uc2dc\uac04 \uc5c5\uadf8\ub808\uc774\ub4dc RM \ubd80\uc871')){STATE.farmRecovery=false;STATE.farmBestEP=-Infinity;STATE.farmProgressAt=Date.now();syncAutomator(false);}\n        }\n        return false;\n    }\n    function enterRun(name,preset) {\n        cleanupExtras();\n        if (activeRun()) throw Error('\ub2e4\ub978 \ud604\uc2e4\uc774 \uc2e4\ud589 \uc911\uc785\ub2c8\ub2e4. \uba3c\uc800 \uc815\uc0c1\uc801\uc73c\ub85c \uc885\ub8cc\ud574\uc8fc\uc138\uc694.');\n        method(win,'beginProcessReality'); method(win,'getRealityProps'); method(win[name],'initializeRun');\n        return act(()=>{\n            if(!equipBestPreset(preset)) throw Error(name+' \uc9c4\uc785 \uc804 \uae00\ub9ac\ud504 \uc870\ud569 \ubbf8\uc644\ub8cc: '+STATE.glyphNote);\n            \n            const savedRespec=win.player.reality.respec;\n            // A queued glyph respec would strip the verified loadout during the normal reset.\n            if(savedRespec===true) win.player.reality.respec=false;\n            try {perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));}\n            finally {if(savedRespec===true) win.player.reality.respec=true;}\n            if(!equipBestPreset(preset)) throw Error(name+' \ucd08\uae30\ud654 \ud6c4 \uae00\ub9ac\ud504 \uc870\ud569 \ud655\uc778 \uc2e4\ud328: '+STATE.glyphNote);\n            win[name].initializeRun();\n            if (win[name].isRunning!==true) throw Error(name+' \uc9c4\uc785 \ud655\uc778 \uc2e4\ud328');\n            STATE.teresaDilation=false;\n        });\n    }\n    function initialDilation(kind) {\n        const p=win.player;\n        const key=kind==='Teresa'?'teresaDilation':kind==='V'?'vDilationAttempted':'normalDilationAttempted';\n        if (p.dilation.active===true) {\n            STATE[key]=true;\n            method(win,'eternity');\n            act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})),500);\n            return true;\n        }\n        if (!STATE[key] && win.TimeStudy.dilation?.isBought===true && getExp(p.dilation.tachyonParticles)<(kind==='Teresa'?10:0)) {\n            method(win,'startDilatedEternity');\n            act(()=>{ const ok=win.startDilatedEternity(true); if(ok===true || p.dilation.active===true) STATE[key]=true; },500);\n            return true;\n        }\n        return false;\n    }\n    function pourTeresa(unlock) {\n        if (unlock.isUnlocked===true) return;\n        method(win.Teresa,'pourRM');\n        if (getExp(win.Currency?.realityMachines?.value ?? win.player.reality.realityMachines)>-Infinity) win.Teresa.pourRM(0.5);\n    }\n    function lowestSac() {\n        const sac=win.player.reality.glyphs.sac;\n        const entries=SAC_ORDER.map(t=>({t,x:getExp(sac?.[t])}));\n        if(entries.some(e=>Number.isNaN(e.x))) throw Error('\uae00\ub9ac\ud504 \ud76c\uc0dd\uce58 \ud655\uc778 \uc2e4\ud328');\n        return entries.sort((a,b)=>a.x===b.x?0:a.x<b.x?-1:1)[0];\n    }\n    function effectCount(g){\n        const n=getNum(g.effects); if(!Number.isSafeInteger(n))return -1;\n        if(typeof win.countValuesFromBitmask==='function') return getNum(win.countValuesFromBitmask(n));\n        return (n>>>0).toString(2).replace(/0/g,'').length;\n    }\n    function rarity(g){return (getNum(g.strength)-1)*40;}\n    function qualifies(g){return rarity(g)>=100-1e-8;}\n    function reservePlan(){\n        const pool=[...activeGlyphs(),...invGlyphs()];\n        const rows=SAC_ORDER.map(t=>({type:t,need:5,have:pool.filter(g=>g.type===t&&qualifies(g)).length}));\n        rows.push({type:'effarig',need:1,have:pool.filter(g=>g.type==='effarig'&&qualifies(g)&&effectCount(g)>=7).length});\n        rows.push({type:'reality',need:1,have:pool.filter(g=>g.type==='reality'&&getExp(g.level)>=Math.log10(25000)).length});\n        return {rows, total:rows.reduce((n,r)=>n+Math.min(r.have,r.need),0), ready:rows.every(r=>r.have>=r.need)};\n    }\n    function spareGlyph(t){\n        return extraGlyphs().filter(g=>g.type===t).sort(score).reverse()[0];\n    }\n    function sacrificeSpare(t){\n        if(Date.now()-Math.max(STATE.lastSacTime,STATE.sacrificeStart,cleanStats.lastSac)<2000)return false;\n        const g=spareGlyph(t);if(!g || win.GlyphSacrificeHandler?.canSacrifice!==true)return false;\n        method(win.GlyphSacrificeHandler,'sacrificeGlyph'); STATE.lastSacTime=cleanStats.lastSac=Date.now();\n        win.GlyphSacrificeHandler.sacrificeGlyph(g,true);STATE.lastSacType=t;return true;\n    }\n    function sacrificeCandidates(types=SAC_ORDER){\n        const sac=win.player.reality.glyphs.sac;\n        return types.map(t=>({t,x:getExp(sac[t]),g:spareGlyph(t)}))\n            .filter(e=>e.g&&!Number.isNaN(e.x)).sort((a,b)=>a.x===b.x?0:a.x<b.x?-1:1);\n    }\n    function handleGlyphSacrifice(){\n        const next=sacrificeCandidates().find(e=>e.x<10);\n        if(next)sacrificeSpare(next.t);\n    }\n    function effarigSacDone(){return getExp(win.player.reality.glyphs.sac.effarig)>-Infinity;}\n    function perfectEffarig(g){return g?.type==='effarig'&&qualifies(g)&&effectCount(g)===7;}\n    function hasPerfectEffarig(){return [...activeGlyphs(),...invGlyphs()].some(perfectEffarig);}\n    function effarigGoal(){\n        if(win.EffarigUnlock?.reality?.isUnlocked!==true)return null;\n        if(!effarigSacDone())return 'sacrifice';\n        if(getNum(win.Ra?.pets?.effarig?.level)>=10&&!hasPerfectEffarig()){if(win.Ra?.unlocks?.glyphEffectCount?.isUnlocked!==true)throw Error('Ra \uc5d0\ud30c\ub9ac\uadf8 Lv.10 \ud6a8\uacfc \ud574\uae08 \ud50c\ub798\uadf8 \ud655\uc778 \ud544\uc694');return 'perfect';}\n        return null;\n    }\n    function effarigInfo(){\n        return {goal:effarigGoal(),sacrifice:fmtDec(win.player.reality.glyphs.sac.effarig),sacDone:effarigSacDone(),perfect:hasPerfectEffarig(),effarigLevel:getNum(win.Ra?.pets?.effarig?.level),effectCountUnlocked:win.Ra?.unlocks?.glyphEffectCount?.isUnlocked,lastChoice:STATE.effarigChoice||null,owned:[...activeGlyphs(),...invGlyphs()].filter(g=>g.type==='effarig').map(g=>({level:fmtDec(g.level),rarity:rarity(g),effects:effectCount(g)}))};\n    }\n    function chooseReward(choices,goal){\n        const rank=(a,b)=>Number(perfectEffarig(b))-Number(perfectEffarig(a))||effectCount(b)-effectCount(a)||rarity(b)-rarity(a)||score(a,b);\n        const es=choices.map((g,i)=>({g,i})).filter(x=>x.g?.type==='effarig');\n        if(es.length){es.sort((a,b)=>rank(a.g,b.g));return es[0];}\n        const sac=win.player.reality.glyphs.sac;\n        return choices.map((g,i)=>({g,i})).filter(x=>x.g&&SAC_ORDER.includes(x.g.type)).sort((a,b)=>{\n            const x=getExp(sac[a.g.type]),y=getExp(sac[b.g.type]);return x===y?score(a.g,b.g):x<y?-1:1;\n        })[0];\n    }\n    function farmEffarigReward(goal){\n        if(!goal||!realityReady()||Date.now()-STATE.lastResetAt<2000)return false;\n        if(win.GlyphSelection?.active===true)throw Error('\uae00\ub9ac\ud504 \uc120\ud0dd\ucc3d\uc774 \uc5f4\ub824 \uc788\uc2b5\ub2c8\ub2e4. \ub2eb\uace0 \uc7ac\uac1c\ud574\uc8fc\uc138\uc694.');\n        if(!ensureGlyphSpace())return false;\n        if(win.Perk?.firstPerk?.isEffectActive!==true)throw Error('\uccab \ud37c\ud06c \ud574\uae08 \ud655\uc778 \ud544\uc694');\n        const choices=win.GlyphSelection?.upcomingGlyphs;\n        if(!Array.isArray(choices)||!choices.length)throw Error('GlyphSelection.upcomingGlyphs API \ud655\uc778 \ud544\uc694');\n        const selected=chooseReward(choices,goal);\n        if(!selected)throw Error('\uc120\ud0dd \uac00\ub2a5\ud55c \uae00\ub9ac\ud504 \ud655\uc778 \uc2e4\ud328');\n        // Preview and manual reward use the same seeded list. Never generate or edit a glyph directly.\n        method(win,'processManualReality');\n        const before=String(win.player.realities);\n        STATE.lastResetAt=Date.now();STATE.effarigChoice={goal,type:selected.g.type,rarity:rarity(selected.g),effects:effectCount(selected.g),index:selected.i};\n        perf1.invoke('manualRealityRequest',()=>win.processManualReality(false,selected.i));\n        if(String(win.player.realities)===before)throw Error('\ubcf4\uc0c1 \ud604\uc2e4 \uc2e4\ud589 \ud6c4 \ud69f\uc218 \ud655\uc778 \uc2e4\ud328: \uc9c4\ub2e8 \ud655\uc778');\n        STATE.normalDilationAttempted=false;STATE.farmRecovery=false;\n        return true;\n    }\n    function ensureGlyphSpace(){\n        const free=getNum(win.Glyphs?.freeInventorySpace);\n        if(!Number.isFinite(free))throw Error('\uae00\ub9ac\ud504 \uc778\ubca4\ud1a0\ub9ac \ud655\uc778 \uc2e4\ud328');\n        if(free>=6)return true;\n        const next=sacrificeCandidates([...SAC_ORDER,'effarig'])[0];\n        if(next){sacrificeSpare(next.t);return false;}\n        status('[\ubcf4\uc874 \ub300\uae30] \uae00\ub9ac\ud504 \uc778\ubca4\ud1a0\ub9ac \ubd80\uc871','\ubcf4\uc874 \ub300\uc0c1 \ub610\ub294 \ud2b9\uc218 \uae00\ub9ac\ud504\ub9cc \ub0a8\uc544 \uc790\ub3d9 \ud76c\uc0dd\uc744 \uc911\uc9c0\ud588\uc2b5\ub2c8\ub2e4. \uc778\ubca4\ud1a0\ub9ac\ub97c \ud655\uc778\ud574\uc8fc\uc138\uc694.');return false;\n    }\n    function milestonePlan(){\n        const T=win.TeresaUnlocks,E=win.EffarigUnlock,N=win.Enslaved,U=win.ENSLAVED_UNLOCKS;\n        const rows=[];\n        for(const k of ['startEU','undo','run','epGen','shop','effarig'])rows.push({name:'Teresa '+k,done:T?.[k]?.isUnlocked===true});\n        for(const k of ['adjuster','glyphFilter','setSaves','run','infinity','eternity','reality'])rows.push({name:'Effarig '+k,done:E?.[k]?.isUnlocked===true});\n        if(U?.FREE_TICKSPEED_SOFTCAP&&N)rows.push({name:'Nameless \uc2dc\uac04 \ucc28\uc6d0 \uc18c\ud504\ud2b8\ucea1',done:N.has(U.FREE_TICKSPEED_SOFTCAP)});\n        if(U?.RUN&&N)rows.push({name:'Nameless \ud604\uc2e4 \ud574\uae08',done:N.has(U.RUN)});\n        for(const k of ['shardReduction','adPow','fastAutoEC','autoAutoClean','achievementBH','raUnlock'])rows.push({name:'V '+k,done:win.VUnlocks?.[k]?.isUnlocked===true});\n        return rows;\n    }\n    function buyCelestialMilestones(){\n        const T=win.TeresaUnlocks,E=win.EffarigUnlock,N=win.Enslaved,U=win.ENSLAVED_UNLOCKS;\n        if(win.Teresa?.runCompleted===true && T?.effarig?.isUnlocked===false)pourTeresa(T.effarig);\n        if(T?.effarig?.isUnlocked===true)for(const k of ['adjuster','glyphFilter','setSaves']){\n            const u=E?.[k]; if(u?.isUnlocked===false&&getExp(win.player.celestials.effarig.relicShards)>=getExp(u.cost)&&typeof u.purchase==='function')u.purchase();\n        }\n        if(U?.FREE_TICKSPEED_SOFTCAP && N?.isUnlocked===true && N.canBuy(U.FREE_TICKSPEED_SOFTCAP)===true)N.buyUnlock(U.FREE_TICKSPEED_SOFTCAP);\n        if(win.VUnlocks?.vAchievementUnlock?.isUnlocked===true && typeof win.V?.checkForUnlocks==='function')win.V.checkForUnlocks();\n    }\n    function prereqs() {\n        const T=win.TeresaUnlocks,E=win.EffarigUnlock,N=win.Enslaved,U=win.ENSLAVED_UNLOCKS;\n        const teresa=flag(win.Teresa?.isUnlocked,'Teresa.isUnlocked');\n        const run=flag(T?.run?.isUnlocked,'TeresaUnlocks.run');\n        const done=flag(win.Teresa?.runCompleted,'Teresa.runCompleted');\n        const sac=lowestSac().x>=10;\n        const shop=flag(T?.effarig?.isUnlocked,'TeresaUnlocks.effarig');\n        const erun=flag(E?.run?.isUnlocked,'EffarigUnlock.run');\n        const eDone=['infinity','eternity','reality'].every(k=>flag(E?.[k]?.isUnlocked,'EffarigUnlock.'+k));\n        method(N,'has'); if(!U?.RUN) throw Error('ENSLAVED_UNLOCKS.RUN \uc5c6\uc74c');\n        const nrun=flag(N.has(U.RUN),'Enslaved.has(RUN)');\n        const nDone=flag(N.isCompleted,'Enslaved.isCompleted');\n        const v=flag(win.VUnlocks?.vAchievementUnlock?.isUnlocked,'VUnlocks.vAchievementUnlock');\n        return {teresa,run,done,sac,shop,erun,eDone,nrun,nDone,v};\n    }\n    function vConditions() {\n        const cfg=win.GameDatabase?.celestials?.v?.mainUnlock;\n        if(!cfg) throw Error('V \ud574\uae08 \uc870\uac74 \ub370\uc774\ud130 API \uc5c6\uc74c');\n        return ['realities','realityMachines','eternities','infinities','dilatedTime','replicanti'].map(k=>{\n            const c=cfg[k]; method(c,'resource'); method(c,'progress');\n            const value=c.resource(), progress=getNum(c.progress());\n            let req=c.requirement;\n            if(k==='realities') {\n                const reduced=win.EndgameMilestone?.vReduction?.isReached;\n                if(reduced===true) req=100;\n                else if(reduced!==false && progress>0 && Number.isFinite(progress)) {\n                    const inferred=getNum(value)/progress;\n                    if(Number.isFinite(inferred) && inferred>0) req=Math.round(inferred);\n                }\n            }\n            if(Number.isNaN(progress)) throw Error('V '+k+' \uac8c\uc784 \uc9c4\ud589\ub960 \ud655\uc778 \uc2e4\ud328');\n            // The game progress already includes Endgame mastery and the correct current-Reality records.\n            return {k,name:c.name,value,req,progress,ok:progress>=1};\n        });\n    }\n    function tryUnlockV(cond=vConditions()) {\n        if(win.VUnlocks?.vAchievementUnlock?.isUnlocked===true) return true;\n        if(!cond.every(c=>c.ok) && win.V?.canUnlockCelestial!==true) return false;\n        if(win.V?.canUnlockCelestial!==true) throw Error('V \uc870\uac74 6/6\uc774\ub098 \uac8c\uc784 \ud574\uae08 \ud310\uc815 \ubd88\uc77c\uce58: \uc9c4\ub2e8 \ud655\uc778');\n        method(win.V,'unlockCelestial');\n        // Unlock before any farming reset or RM spending can invalidate the live requirements.\n        syncAutomator(true);\n        win.V.unlockCelestial();\n        if(win.VUnlocks?.vAchievementUnlock?.isUnlocked!==true) throw Error('V \ud574\uae08 \uc2e4\ud589 \ud6c4 \uc644\ub8cc \ud50c\ub798\uadf8 \ud655\uc778 \uc2e4\ud328: \uc9c4\ub2e8 \ud655\uc778');\n        return true;\n    }\n    function purchaseWarning(key,error) {\n        const message=error?.message||String(error);\n        if(STATE.purchaseWarnings[key]!==message)console.warn('[AD v2.30] '+key+': '+message);\n        STATE.purchaseWarnings[key]=message;\n    }\n    function buyExtraUpgrades() {\n        // Independent of the current stage, without changing tabs or calling any reset API.\n        try {\n            const T=win.Tesseracts;\n            if(win.Enslaved?.isCompleted===true) {\n                if(!T || typeof T.canBuyTesseract!=='boolean') throw Error('Tesseracts \uad6c\ub9e4 API \uc5c6\uc74c');\n                if(T.canBuyTesseract===true) {\n                    const before=getNum(T.bought);\n                    if(typeof T.buyMaxTesseract==='function') T.buyMaxTesseract();\n                    if(getNum(T.bought)===before && T.canBuyTesseract===true) {method(T,'buyTesseract'); T.buyTesseract();}\n                    const after=getNum(T.bought);\n                    if(Number.isFinite(before)&&Number.isFinite(after)&&after>before) STATE.tesseractPurchases+=after-before;\n                }\n            }\n            delete STATE.purchaseWarnings.tesseract;\n        } catch(e){purchaseWarning('tesseract',e);}\n        const now=Date.now();\n        if(now-STATE.lastIMCheck>=IM_PURCHASE_INTERVAL) {\n            STATE.lastIMCheck=now;\n            try {\n                if(win.MachineHandler?.isIMUnlocked===true) {\n                    const all=win.ImaginaryUpgrades?.all;\n                    if(!Array.isArray(all)) throw Error('ImaginaryUpgrades.all API \uc5c6\uc74c');\n                    const ordered=[...all].filter(step1IUAllowed).sort((a,b)=>Number(a.isRebuyable===true)-Number(b.isRebuyable===true));\n                    for(let pass=0;pass<IM_PURCHASE_PASSES;pass++) {\n                        let purchased=false;\n                        for(const u of ordered) {\n                            if(u.canBeBought!==true || typeof u.purchase!=='function') continue;\n                            try {\n                                if(u.purchase()===true){STATE.imPurchases++;purchased=true;}\n                            } catch(e){purchaseWarning('imaginary '+String(u.id),e);}\n                        }\n                        if(!purchased)break;\n                    }\n                }\n                delete STATE.purchaseWarnings.imaginary;\n            } catch(e){purchaseWarning('imaginary',e);}\n        }\n        STATE.purchaseNote='\ud14c\uc11c\ub799\ud2b8: '+fmtDec(win.Tesseracts?.bought)+'\uac1c (+'+STATE.tesseractPurchases+') / \ud5c8\uc218 \uad6c\ub9e4 +'+STATE.imPurchases+(Object.keys(STATE.purchaseWarnings).length?' \u00b7 \uad6c\ub9e4 \uacbd\uace0: '+Object.keys(STATE.purchaseWarnings).join(', '):'');\n    }\n    function releaseSetting(obj,key){\n        const i=STATE.restore.findIndex(x=>x[0]===obj&&x[1]===key);if(i<0)return;\n        const [o,k,v]=STATE.restore.splice(i,1)[0];o[k]=v;\n    }\n    function vReset(reason){\n        // A restart of the challenge, not a reward-bearing ordinary Reality.\n        if(!activeRun() || activeRun()!=='V')return false;\n        return act(()=>{syncAutomator(true);STATE.resetReason=reason;STATE.lastResetAt=Date.now();perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));},2000);\n    }\n    function vChallenge(id){\n        const C=win.EternityChallenge, T=win.TimeStudy, p=win.player;\n        if(typeof C!=='function'||typeof T?.eternityChallenge!=='function')throw Error('V EC'+id+' \uc5f0\uad6c API \ud655\uc778 \ud544\uc694');\n        const ec=C(id);if(ec.isRunning===true)return true;\n        if(C.isRunning===true){const current=C.current;if(typeof current?.exit!=='function')throw Error('EC \uc885\ub8cc API \uc5c6\uc74c');act(()=>current.exit(false),1000);return false;}\n        if(id===5 && p.dilation.active!==true){STATE.ecStartResult='\uc2dc\uac04\ud33d\ucc3d \ud65c\uc131 \ud655\uc778 \ub300\uae30';return false;}\n        if(id===12 && win.PlayerProgress?.dilationUnlocked?.()===true){STATE.ecStartResult='\uc2dc\uac04\ud33d\ucc3d \ud574\uae08\ub428';return false;}\n        if(ec.isUnlocked!==true){\n            const unlocked=getNum(p.challenge.eternity.unlocked);\n            if(unlocked>0 && unlocked!==id){\n                method(win,'respecTimeStudies');act(()=>win.respecTimeStudies(true),1000);STATE.ecStartResult='\ub2e4\ub978 EC \uc5f0\uad6c \ud574\uc81c \uc911';return false;\n            }\n            const tree=new win.TimeStudyTree((id===12?EC12_STUDY_TREE:FULL_STUDY_TREE).replace(/\\|0$/,'|'+id));\n            win.TimeStudyTree.commitToGameState(tree.purchasedStudies);\n            const study=T.eternityChallenge(id);\n            if(ec.isUnlocked!==true&&study?.canBeBought===true&&typeof study.purchase==='function')study.purchase(true);\n        }\n        if(ec.isUnlocked===true){\n            STATE.ecStartResult='EC'+id+' \ud574\uae08 \uc644\ub8cc, \uc9c4\uc785 \uc2dc\ub3c4';\n            act(()=>{syncAutoEC(id);try{const ok=ec.start(true);STATE.ecStartResult='EC'+id+' start(): '+String(ok)+' / \uc2e4\ud589: '+String(ec.isRunning);}finally{syncAutoEC();}},1000);\n        }else STATE.ecStartResult='EC'+id+' \uc5f0\uad6c \uad6c\ub9e4 \uc870\uac74 \ub300\uae30';\n        return ec.isRunning===true;\n    }\n    function vProtectResets(hold){\n        for(const ab of [win.Autobuyer?.bigCrunch,win.Autobuyer?.galaxy]){\n            if(hold)holdSetting(ab,'isActive',false);else releaseSetting(ab,'isActive');\n        }\n    }\n    function vEC5(detail){\n        const p=win.player,C=win.EternityChallenge,ec=C(5),T=win.TimeStudy;\n        if(C.isRunning===true && ec.isRunning!==true){STATE.vPhase='\ub2e4\ub978 EC \uc885\ub8cc';act(()=>C.current.exit(false),1000);}\n        else if(ec.isRunning===true && p.dilation.active!==true){\n            STATE.vPhase='\uc798\ubabb\ub41c \uc21c\uc11c: EC5 \uc885\ub8cc \ud6c4 \uc2dc\uac04\ud33d\ucc3d\ubd80\ud130 \uc7ac\uc9c4\uc785';\n            vProtectResets(false);act(()=>ec.exit(false),1000);\n        }else if(p.dilation.active!==true){\n            vProtectResets(false);\n            STATE.vPhase='1. V \uc9c4\uc785 \ud655\uc778 / 2. \uc2dc\uac04\ud33d\ucc3d \uc5f0\uad6c \ubc0f \uc9c4\uc785';\n            buyFullStudiesAndUpgrades({reality:false});\n            if(T.dilation.isBought===true){act(()=>{const ok=win.startDilatedEternity(true);STATE.ecStartResult='\uc2dc\uac04\ud33d\ucc3d \uc9c4\uc785: '+String(ok)+' / \ud65c\uc131: '+String(p.dilation.active);if(p.dilation.active===true)holdSetting(win.Autobuyer?.eternity,'isActive',false);},500);}else {STATE.ecStartResult='\uc2dc\uac04\ud33d\ucc3d \uc5f0\uad6c \uad6c\ub9e4 \ub300\uae30 / canBuy: '+String(T.dilation.canBeBought)+' / TT: '+fmtDec(win.Currency?.timeTheorems?.value);advanceEP();}\n        }else if(ec.isRunning!==true){\n            // Keep dilation active. No ordinary Eternity between dilation and EC5.\n            vProtectResets(false);\n            STATE.vPhase='2. \uc2dc\uac04\ud33d\ucc3d \ud65c\uc131 / 3. EC5 \uc5f0\uad6c \ubc0f \uc9c4\uc785';\n            buyFullStudiesAndUpgrades({reality:false});\n            vChallenge(5);\n            if(ec.isRunning===true)vProtectResets(true);\n        }else{\n            // Both flags are now true: do not allow crunch/galaxy/eternity to reset boosts.\n            vProtectResets(true);\n            STATE.vPhase='4. V + \uc2dc\uac04\ud33d\ucc3d + EC5 \ud655\uc778 / \ucc28\uc6d0 \uac00\uc18d \uad6c\ub9e4';\n            const db=win.DimBoost;\n            const count=getNum(db?.purchasedBoosts);\n            if(!Number.isFinite(count)&&count!==Infinity)throw Error('\ucc28\uc6d0 \uac00\uc18d \uc218 \uc870\ud68c \uc2e4\ud328');\n            if(count<56 && db?.canBeBought===true && db?.requirement?.isSatisfied===true){\n                method(win,'requestDimensionBoost');act(()=>win.requestDimensionBoost(true),500);\n            }\n        }\n        status('[11/11] V \ubb3c\uc9c8\uc149\uc158 \u00b7 EC5',detail+'\\n'+STATE.vPhase+'\\n\uc2dc\uac04\ud33d\ucc3d: '+String(p.dilation.active)+' / EC5: '+String(ec.isRunning)+'\\n\ucc28\uc6d0 \uac00\uc18d: '+fmtDec(win.DimBoost?.purchasedBoosts)+' / 56\\n'+STATE.ecStartResult);\n    }\n    function vEC12(detail){\n        const p=win.player,C=win.EternityChallenge,ec=C(12);\n        syncAutomator(true);\n        if(win.AutomatorBackend?.isOn===true || win.AutomatorBackend?.isRunning===true)throw Error('\uc5b4\ub9b0 \uc18c\ub144: \uc624\ud1a0\uba54\uc774\ud130 \uc815\uc9c0 \ud655\uc778 \uc2e4\ud328');\n        const dilation=win.PlayerProgress?.dilationUnlocked?.()===true || win.TimeStudy.dilation.isBought===true || p.dilation.active===true;\n        if(dilation){STATE.vPhase='\uc2dc\uac04\ud33d\ucc3d \ud574\uae08 \uac10\uc9c0: V \uc7ac\uc9c4\uc785 \ud544\uc694';status('[11/11] V \uc5b4\ub9b0 \uc18c\ub144 \u00b7 \ucd08\uae30\ud654',detail+'\\n'+STATE.vPhase);vReset('V EC12 \ubb34\ud33d\ucc3d \uc870\uac74');return;}\n        if(ec.isRunning===true){\n            // No further study imports or reset commands after EC12 starts.\n            vProtectResets(true);STATE.vPhase='EC12 \uc9c4\ud589 / \uc624\ud1a0\uba54\uc774\ud130 \uc815\uc9c0 / AM \ub204\uc801';\n        }else{\n            vProtectResets(false);STATE.vPhase='\uc624\ud1a0\uba54\uc774\ud130 \uc815\uc9c0 / \uc2dc\uac04 \ucc28\uc6d0 \uacbd\ub85c EC12 \uc900\ube44';\n            if(p.timestudy.studies.some(id=>[71,72,81,82,91,92,101,102].includes(getNum(id)))){\n                if(C.isRunning===true)act(()=>C.current.exit(false),1000);\n                else {method(win,'respecTimeStudies');act(()=>win.respecTimeStudies(true),1000);}\n                status('[11/11] V \uc5b4\ub9b0 \uc18c\ub144 \u00b7 \uc5f0\uad6c \uc815\ub9ac',detail+'\\n\ubc18\ubb3c\uc9c8\u00b7\ubb34\ud55c \ucc28\uc6d0 \uacbd\ub85c \uc81c\uac70');return;\n            }\n            buyFullStudiesAndUpgrades({dilation:false,reality:false,studyTree:EC12_STUDY_TREE});\n            vChallenge(12);\n            if(ec.isRunning===true)vProtectResets(true);\n            else if(ec.isUnlocked!==true && C.isRunning!==true)advanceEP();\n        }\n        status('[11/11] V \uc5b4\ub9b0 \uc18c\ub144 \u00b7 EC12',detail+'\\n'+STATE.vPhase+'\\nEC12: '+String(ec.isRunning)+' / \uc2dc\uac04\ud33d\ucc3d \ud574\uae08: '+String(dilation)+'\\nAM: '+fmtDec(p.antimatter)+' / 1e800000000\\n\uc601\uc6d0 \ub3c4\uc804 \uc790\ub3d9 \uc644\ub8cc: '+(p.reality.autoEC?'ON':'OFF (\ub3c4\uc804 \ubcf4\ud638)')+'\\n'+STATE.ecStartResult);\n    }\n    function vCounts(){return win.player.celestials.v.runUnlocks.slice(0,6).map(getNum);}\n    function chooseVGoal(counts,hasE){\n        const id=V_GOAL_ORDER.find(i=>counts[i]<6);\n        if(id===undefined)return null;\n        let preset;\n        if(id===0) preset='V(\ubb34\uae00\ub9ac\ud504)';\n        else preset=V_GOAL_PRESETS[id][hasE?0:1];\n        return {id,preset,name:V_GOAL_NAMES[id],target:PRESET_GLYPHS[preset]};\n    }\n    function vPresetMatches(target){\n        const now=activeGlyphs();\n        return now.length===target.length && now.map(g=>g.type).sort().join(',')===target.slice().sort().join(',');\n    }\n    function vGoalDetail(counts,goal){\n        const names=counts.map((x,i)=>`${i===goal.id?'\u25b6 ':'  '}${V_GOAL_NAMES[i]}: ${x}/6`);\n        const combo=goal.target.map(t=>GLYPH_LETTER[t]).join('')||'\ubb34\uae00\ub9ac\ud504 (0\uac1c)';\n        return names.join('\\n')+'\\n\ubaa9\ud45c \uc870\ud569: '+combo+' / \ud604\uc7ac: '+(glyphCombo(activeGlyphs())||'\ubb34\uae00\ub9ac\ud504');\n    }\n    function runVGoals(counts,run){\n        const p=win.player, C=win.EternityChallenge;\n        // The game may award several tiers in one tick. Re-read actual records before switching.\n        if(run==='V' && typeof win.V.checkForUnlocks==='function')win.V.checkForUnlocks();\n        counts=vCounts();\n        if(counts.length!==6||counts.some(x=>!Number.isFinite(x)))throw Error('V \uc5c5\uc801 \uae30\ub85d \ud655\uc778 \uc2e4\ud328');\n        const goal=chooseVGoal(counts,[...activeGlyphs(),...invGlyphs()].some(g=>g.type==='effarig'));\n        if(!goal)return; // Main loop confirms completion and stops on the next tick.\n        const previous=STATE.vGoal;\n        if(previous!==goal.id){STATE.vPhase='';STATE.ecStartResult='';STATE.vAutoPrepGoal=null;STATE.vAutoPrepAt=0;}\n        STATE.vGoal=goal.id;STATE.vPreset=goal.preset;STATE.vCombo=goal.target.map(t=>GLYPH_LETTER[t]).join('');\n        const detail=vGoalDetail(counts,goal);\n        const challenge=goal.id===2||goal.id===3||goal.id===5;\n        if(challenge){if(goal.id===3||goal.id===5||C?.isRunning===true||p.dilation.active===true)holdSetting(win.Autobuyer?.eternity,'isActive',false);else releaseSetting(win.Autobuyer?.eternity,'isActive');}\n        else {releaseSetting(win.Autobuyer?.eternity,'isActive');}\n        if(goal.id!==3&&goal.id!==5)vProtectResets(false);\n        // A glyph change must happen outside V. Do not destroy or sacrifice equipped glyphs.\n        // Reset only when changing target or when the current glyph combination is incompatible.\n        if(run==='V' && (!vPresetMatches(goal.target) || (previous!==null && previous!==goal.id))){\n            status('[11/11] V '+goal.name+' \uc804\ud658',detail+'\\n\ud604\uc7ac \uc5c5\uc801 \uae30\ub85d \ud655\uc778 \u2192 V \uc885\ub8cc \u2192 \uae00\ub9ac\ud504 \uad50\uccb4');\n            if(getNum(win.Glyphs?.freeInventorySpace)<activeGlyphs().length && !ensureGlyphSpace())return;\n            vReset('V '+goal.name+' \uc804\uc6a9 \uc870\ud569 \uc900\ube44');return;\n        }\n        if(!run){\n            STATE.vAutoPrepGoal=null;STATE.vAutoPrepAt=0;\n            status('[11/11] V '+goal.name+' \uc9c4\uc785 \uc900\ube44',detail);\n            const actual=presetTarget(goal.preset).target;\n            if(actual.length!==goal.target.length){status('[11/11] V \uae00\ub9ac\ud504 \uc2ac\ub86f \ud655\uc778 \ud544\uc694',detail+'\\n\ubaa9\ud45c \uc870\ud569\uc5d0 \ud544\uc694\ud55c \uc2ac\ub86f \ubd80\uc871');return;}\n            if(!vPresetMatches(goal.target) && getNum(win.Glyphs?.freeInventorySpace)<activeGlyphs().length && !ensureGlyphSpace())return;\n            if(!equipBestPreset(goal.preset)){status('[11/11] V \uae00\ub9ac\ud504 \uc7a5\ucc29 \ub300\uae30',detail+'\\n'+STATE.glyphNote);return;}\n            enterRun('V',goal.preset);return;\n        }\n        // No Reality reward/reset during a goal. The unlock record, not EP alone, advances the next goal.\n        if(prepareVAutomator(goal)){status('[11/11] V '+goal.name+' \uc624\ud1a0\uba54\uc774\ud130 \uc900\ube44',detail+'\\n\ubb34\ud55c\u00b7\uc601\uc6d0\u00b7\uc5f0\uad6c \uc900\ube44 1\ud68c (\ucd5c\ub300 6\ucd08)');return;}\n        if(goal.id===0){\n            status('[11/11] V \uae00\ub9ac\ud504 \uae30\uc0ac \uc6b0\uc120 \uc9c4\ud589',detail+'\\n\ud604\uc2e4 \uc5f0\uad6c \ud574\uae08 \ud6c4 \uc2e4\uc81c \ub2ec\uc131 \uae30\ub85d \ub300\uae30');\n            buyFullStudiesAndUpgrades();\n            if(p.dilation.active===true && getExp(p.records.thisReality.maxEP)<4000){act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})),500);return;}\n            advanceEP();return;\n        }\n        if(goal.id===3){vEC12(detail);return;}\n        if(goal.id===2){\n            status('[11/11] V 7\uac1c\uc758 \uce58\uba85\uc801\uc778 \ubb3c\uc9c8 \u00b7 EC7',detail+'\\nEC7 IP \ubaa9\ud45c');\n            buyFullStudiesAndUpgrades({dilation:false,reality:false});\n            if(vChallenge(7)&&win.Player?.canCrunch===true&&typeof win.gainedInfinityPoints==='function'&&getExp(win.gainedInfinityPoints())>getExp(p.infinityPoints)+1)act(()=>win.bigCrunchReset(true),1000);\n            return;\n        }\n        if(goal.id===5){vEC5(detail);return;}\n        if(C?.isRunning===true){act(()=>C.current.exit(false),1000);return;}\n        buyFullStudiesAndUpgrades();\n        status('[11/11] V '+goal.name,detail+'\\n\ud604\uc2e4 \ucd08\uae30\ud654 \uc5c6\uc774 \ubaa9\ud45c \ub204\uc801');\n        if(goal.id===1 && getExp(p.dilation.tachyonParticles)===-Infinity){collectDT();return;}\n        if(p.dilation.active===true&&goal.id===4){act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})),500);return;}\n        advanceEP();\n    }\n    function diagnose() {\n        const read=fn=>{try{const v=fn();return v===undefined?'undefined':typeof v==='object'&&v!==null&&!Array.isArray(v)?String(v):v;}catch(e){return 'ERROR: '+e.message;}};\n        const p=win.player;\n        return {version:'3.19 (Stage12 v2.30 module)',url:location.href,status:STATE.status,firstRealityDone:STATE.firstRealityDone,activeRun:read(activeRun),\n            blackHole:{done:STATE.blackHoleDone,purchases:STATE.blackHolePurchases,paused:read(()=>win.BlackHoles.arePaused),upgrade20:read(()=>win.RealityUpgrade(20).isBought),holes:read(()=>blackHoleStates().map(x=>({id:x.id,unlocked:x.unlocked,permanent:x.permanent,interval:x.interval,duration:x.duration,duty:x.duty,intervalCost:fmtDec(x.b.intervalUpgrade.cost),durationCost:fmtDec(x.b.durationUpgrade.cost),power:fmtDec(x.b.power)})))},\n            startup:{done:STATE.startupDone,baseline:STATE.firstBaseline,selectedId:STATE.automatorId,glyphCount:STATE.startGlyphCount,glyphTarget:STATE.startGlyphTarget,note:STATE.automatorNote},\n            normal:read(()=>JSON.stringify(normalReadiness())), recovery:{first:STATE.firstRecovery,farm:STATE.farmRecovery,firstDilationExited:STATE.firstDilationExited},\n            reservePlan:read(reservePlan),effarigGlyph:read(effarigInfo),milestones:read(milestonePlan),resetReason:STATE.resetReason, sacrificePriority:read(()=>sacrificeCandidates().map(x=>({type:x.t,sac:fmtDec(p.reality.glyphs.sac[x.t])}))),lastSacType:STATE.lastSacType,vAutomator:{id:STATE.vAutoId,mode:STATE.vAutoMode,prepGoal:STATE.vAutoPrepGoal,content:read(()=>p.reality.automator.scripts[STATE.vAutoId]?.content)},\n            vUnlockAPI:{reduced:read(()=>win.EndgameMilestone.vReduction.isReached),canUnlock:read(()=>win.V.canUnlockCelestial),unlocked:read(()=>win.VUnlocks.vAchievementUnlock.isUnlocked),unlockMethod:typeof win.V?.unlockCelestial},\n            extraPurchases:{tesseracts:read(()=>win.Tesseracts.bought),canBuyTesseract:read(()=>win.Tesseracts.canBuyTesseract),buyMax:typeof win.Tesseracts?.buyMaxTesseract,tesseractPurchases:STATE.tesseractPurchases,imUnlocked:read(()=>win.MachineHandler.isIMUnlocked),im:read(()=>win.Currency.imaginaryMachines.value),imPurchases:STATE.imPurchases,imaginaryBuyable:read(()=>win.ImaginaryUpgrades.all.filter(u=>u.canBeBought===true).map(u=>String(u.id))),warnings:STATE.purchaseWarnings},\n            vChallenge:read(()=>JSON.stringify({phase:STATE.vPhase,ecStartResult:STATE.ecStartResult,ecUnlocked:getNum(p.challenge.eternity.unlocked),ec5:win.EternityChallenge(5).isRunning,ec12:win.EternityChallenge(12).isRunning,ec5Study:win.TimeStudy.eternityChallenge(5).canBeBought,ec12Study:win.TimeStudy.eternityChallenge(12).canBeBought,dimBoost:fmtDec(win.DimBoost?.purchasedBoosts),dimBoostCanBuy:win.DimBoost?.canBeBought,dimBoostRequirement:win.DimBoost?.requirement?.isSatisfied,autoCrunch:win.Autobuyer?.bigCrunch?.isActive,autoGalaxy:win.Autobuyer?.galaxy?.isActive,autoEternity:win.Autobuyer?.eternity?.isActive,autoEC:p.reality.autoEC,automatorOn:win.AutomatorBackend?.isOn,studies:p.timestudy.studies.map(String),goal:STATE.vGoal,preset:STATE.vPreset,targetCombo:STATE.vCombo||'\uc5c6\uc74c',actualCombo:glyphCombo(activeGlyphs()),order:V_GOAL_ORDER.map(i=>V_GOAL_NAMES[i]),current:getNum(p.challenge.eternity.current),dilation:p.dilation.active,studyDilation:win.TimeStudy.dilation.isBought,challengeStudyAPI:typeof win.TimeStudy.eternityChallenge,runRecords:p.celestials.v.runRecords.map(String)})),\n            glyphPlan:{preset:STATE.glyphPreset,note:STATE.glyphNote,reserve:GLYPH_RESERVE,owned:read(()=>JSON.stringify(Object.fromEntries(SAC_ORDER.map(t=>[t,[...activeGlyphs(),...invGlyphs()].filter(g=>g.type===t).length]))))},\n            automator:{currentCommand:read(()=>p.reality.automator.scripts[p.reality.automator.state.topLevelScript]?.content?.split(/\\r?\\n/)[getNum(win.AutomatorBackend.currentLineNumber)-1]),recentEvents:read(()=>win.AutomatorData?.eventLog?.slice(-5).map(e=>({line:e.line,message:e.message}))),unlocked:read(()=>win.Player.automatorUnlocked),isOn:read(()=>win.AutomatorBackend.isOn),running:read(()=>win.AutomatorBackend.isRunning),line:read(()=>win.AutomatorBackend.currentLineNumber),editorId:read(()=>p.reality.automator.state.editorScript),topId:read(()=>p.reality.automator.state.topLevelScript),scripts:read(()=>Object.values(p.reality.automator.scripts).map(a=>({id:String(a.id),name:a.name,length:a.content?.length})))},\n            realities:read(()=>p.realities),ep:read(()=>p.eternityPoints),maxEP:read(()=>p.records.thisReality.maxEP),rm:read(()=>win.Currency.realityMachines.value),\n            realityStudy:read(()=>win.TimeStudy.reality.isBought),realityStudyCanBuy:read(()=>win.TimeStudy.reality.canBeBought),realityAvailable:read(()=>win.isRealityAvailable()),\n            functions:Object.fromEntries(['autoReality','processReality','beginProcessReality','getRealityProps','startDilatedEternity','eternity','bigCrunchReset','requestManualReality'].map(k=>[k,typeof win[k]])),\n            checks:read(()=>JSON.stringify(prereqs())),sac:Object.fromEntries(SAC_ORDER.map(t=>[t,read(()=>p.reality.glyphs.sac[t])])),\n            effarigStage:read(()=>win.Effarig.currentStage),teresaBestAM:read(()=>p.celestials.teresa.bestRunAM),storedMS:read(()=>p.celestials.enslaved.stored),\n            glyphLevel:read(()=>p.records.bestReality.glyphLevel),glyphStrength:read(()=>p.records.bestReality.glyphStrength),\n            v:read(()=>vConditions().map(c=>({name:c.name,value:fmtDec(c.value),target:fmtDec(c.req),progress:c.progress,ok:c.ok}))),vRunUnlocks:read(()=>p.celestials.v.runUnlocks),spaceTheorems:read(()=>win.V.spaceTheorems),\n            glyphs:read(()=>activeGlyphs().map(g=>({type:g.type,level:fmtDec(g.level),strength:fmtDec(g.strength)})))};\n    }\n    function mainLoop() {\n        createUI(); if(!STATE.running || !win.player) return;\n        try {\n            const p=win.player, run=activeRun();\n            if(win.Pelle?.isDoomed===true || p.disablePostReality===true) throw Error('\ud30c\uba78 \ub610\ub294 \ud604\uc2e4 \uc774\ud6c4 \uae30\ub2a5 \uc81c\ud55c \uc0c1\ud0dc: \uc77c\ubc18 \uc138\uc774\ube0c\uc5d0\uc11c \uc2e4\ud589\ud574\uc8fc\uc138\uc694.');\n            guardResetAutomation();\n            buyExtraUpgrades();\n            if(!STATE.startupDone){startup(run);return;}\n            if(win.BlackHoles?.arePaused===true && typeof win.BlackHoles.togglePause==='function') win.BlackHoles.togglePause();\n            if (!STATE.firstRealityDone) {\n                if(run) throw Error('\uccab \uc77c\ubc18 \ud604\uc2e4 \uc804\uc5d0 '+run+' \ud604\uc2e4\uc774 \uc2e4\ud589 \uc911\uc785\ub2c8\ub2e4. \uc218\ub3d9 \uc885\ub8cc \ud6c4 \uc77c\ubc18 \ud604\uc2e4\uc5d0\uc11c \ub2e4\uc2dc \uc2e4\ud589\ud574\uc8fc\uc138\uc694.');\n                const count=fmtDec(p.realities), raw=String(p.realities);\n                if(STATE.firstRewardRef&&p.records?.recentRealities?.[0]!==STATE.firstRewardRef&&p.records.recentRealities[0][4]==='') {\n                    STATE.firstRealityDone=true; STATE.firstPending=null; STATE.firstRecovery=false; STATE.normalDilationAttempted=false; syncAutomator(false);\n                    status('[1/11] \uccab \uc77c\ubc18 \ud604\uc2e4 \uc644\ub8cc', '\ud604\uc2e4 \ud69f\uc218 \uc99d\uac00 \ud655\uc778. \ub2e4\uc74c \ub2e8\uacc4: \ube14\ub799\ud640 1\u00b72 \uc2dc\uac04 \ub2e8\ucd95.'); return;\n                }\n                if(STATE.firstPending!==null) {\n                    status('[1/11] \uccab \uc77c\ubc18 \ud604\uc2e4 \uc644\ub8cc \ud655\uc778 \uc911','\ud604\uc2e4 \ud69f\uc218 \uc99d\uac00 \ub300\uae30: '+count);\n                    if(elapsed()>15000) throw Error('\uc77c\ubc18 \ud604\uc2e4 \uc2e4\ud589 \ud6c4 \ud69f\uc218\uac00 \uc99d\uac00\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4. \uc9c4\ub2e8\uc744 \ud655\uc778\ud574\uc8fc\uc138\uc694.'); return;\n                }\n                equipBestPreset('\uae30\ubcf8 \ud604\uc778\ub3c4\uc2dc'); buyFullStudiesAndUpgrades();\n                const recovering=normalProgress('first');\n                status('[1/11] \uccab \uc77c\ubc18 \ud604\uc2e4 '+(STATE.firstRecovery?'\ubcf5\uad6c \uc911':'\uc900\ube44'),`\ud604\uc2e4 \ud69f\uc218: ${count}\\n${normalDetail()}\\n\uc2e4\ud589 \uac00\ub2a5: ${realityReady()?'\uc608':'\uc544\ub2c8\uc624'}${recovering?'\\n\uc2dc\uac04\ud33d\ucc3d \uc885\ub8cc \ub610\ub294 \uc77c\ubc18 \uc601\uc6d0 \ucc98\ub9ac \uc911':''}`);\n                if(realityReady() && elapsed()>=2000 && doReality('\uccab \uc77c\ubc18 \ud604\uc2e4 \uc644\ub8cc')) STATE.firstPending=raw;\n                return;\n            }\n            // Before checking any celestial prerequisites, enforce the black-hole gate.\n            // Enslaved temporarily disables BlackHole.isUnlocked during its own run; do not\n            // re-check that transient state inside a verified celestial run.\n            if (!run) {\n                if (!blackHoleReady()) {\n                    STATE.blackHoleDone=false;\n                    if (!handleBlackHoleStage()) return;\n                }\n                if (!STATE.blackHoleDone) {\n                    STATE.blackHoleDone=true; STATE.farmRecovery=false; syncAutomator(false);\n                    status('[2/11] \ube14\ub799\ud640 \uc601\uad6c \ud65c\uc131 \uc644\ub8cc',blackHoleText(blackHoleStates())+'\\n\ub2e4\uc74c \ub2e8\uacc4: \ud14c\ub808\uc0ac');\n                    return;\n                }\n            } else if (!STATE.blackHoleDone) {\n                throw Error('\ube14\ub799\ud640 1\u00b72 \uc601\uad6c \ud65c\uc131 \ud655\uc778 \uc804 '+run+' \ud604\uc2e4 \uc9c4\ud589 \uc911. \uc77c\ubc18 \ud604\uc2e4\uc5d0\uc11c \uc7ac\uac1c\ud574\uc8fc\uc138\uc694.');\n            }\n            if(!run) buyCelestialMilestones();\n            const c=prereqs();\n            if(!run&&c.eDone&&!effarigSacDone()){\n                syncAutomator(true);buyFullStudiesAndUpgrades();\n                status('[7/11] \uc5d0\ud30c\ub9ac\uadf8 \ucd5c\ucd08 \ud76c\uc0dd','E \uae00\ub9ac\ud504 \ud76c\uc0dd \uae30\ub85d \ud655\ubcf4 / \ucd5c\uace0 E 1\uac1c \ubcf4\ud638');\n                if(spareGlyph('effarig')){if(win.GlyphSacrificeHandler?.canSacrifice!==true)throw Error('E \uae00\ub9ac\ud504 \ud76c\uc0dd API/\ud574\uae08 \uc0c1\ud0dc \ud655\uc778 \ud544\uc694');sacrificeSpare('effarig');return;}\n                equipBestPreset('\uae00\ub9ac\ud504\ud30c\ubc0d');\n                if(realityReady())farmEffarigReward('sacrifice');else normalProgress('farm');return;\n            }\n            // Every tick selects the earliest unmet stage; an active later run never bypasses it.\n            const already36 = p.celestials.v.runUnlocks.slice(0,6).length===6 && p.celestials.v.runUnlocks.slice(0,6).every(x=>getNum(x)>=6);\n            const stage=!c.teresa?2:!c.run?3:!c.done?4:!c.sac?5:!c.shop||!c.erun?6:!c.eDone?7:!c.nrun?8:!c.nDone?9:(!c.v || milestonePlan().filter(x=>!x.name.startsWith('V ')).some(x=>!x.done) || (!STATE.vEntryVerified && !already36 && run!=='V'))?10:11;\n            const expected={4:'Teresa',7:'Effarig',9:'Enslaved',11:'V'}[stage];\n            // A game may award a layer while the run is still active; stop rather than silently reset it.\n            if(run && run!==expected) throw Error(`\ud604\uc7ac ${run} \ud604\uc2e4, \uc120\ud589 ${stage}\ub2e8\uacc4 \ubbf8\uc644\ub8cc \ub610\ub294 \uc774\uc804 \ud604\uc2e4 \uc885\ub8cc \ub300\uae30. \uc218\ub3d9 \uc885\ub8cc \ud6c4 \uc7ac\uac1c\ud574\uc8fc\uc138\uc694.`);\n            // V owns its own phase-specific Automator control; never stop its helper every tick.\n            if(stage!==11 || run!=='V')syncAutomator(true);\n            if(stage!==5) STATE.sacrificeStart=0;\n            if(stage===2) { equipBestPreset('\uae30\ubcf8 \ud604\uc778\ub3c4\uc2dc');buyFullStudiesAndUpgrades();status('[3/11] \ud14c\ub808\uc0ac \ud0ed \ud574\uae08','\ub3c4\uc804\uacfc\uc81c 147 \ub610\ub294 \uac8c\uc784 \ub9c8\uc77c\uc2a4\ud1a4 \ud574\uae08 \ub300\uae30');farmReality('\ud14c\ub808\uc0ac \ud574\uae08 \ud30c\ubc0d');return; }\n            if(stage===3) { buyFullStudiesAndUpgrades();pourTeresa(win.TeresaUnlocks.run);status('[3/11] \ud14c\ub808\uc0ac \ud604\uc2e4 \ud574\uae08',`RM \uc8fc\uc785\ub7c9: ${fmtDec(win.Teresa.pouredAmount)} / 1e14`);if(getExp(win.Currency.realityMachines.value)<1)farmReality('\ud14c\ub808\uc0ac \uc8fc\uc785 RM \ubd80\uc871');return; }\n            if(stage===4) {\n                if(!run){status('[4/11] \ud14c\ub808\uc0ac \ud604\uc2e4 \uc9c4\uc785 \uc900\ube44','\uc120\ud589 \uc77c\ubc18 \ud604\uc2e4 \uc644\ub8cc \ud655\uc778');enterRun('Teresa','\ud14c\ub808\uc0ac(\ud604\uc2e4)');return;}\n                buyFullStudiesAndUpgrades();\n                if(initialDilation('Teresa')) {status('[4/11] \ud14c\ub808\uc0ac \ucd08\uae30 TP \ucc98\ub9ac','1\ud68c\ub9cc \uc9c4\uc785 \ud6c4 \uc989\uc2dc \uc601\uc6d0\uc73c\ub85c \uc885\ub8cc');return;}\n                status('[4/11] \ud14c\ub808\uc0ac \ud604\uc2e4 \uc9c4\ud589',`EP: ${fmtDec(p.eternityPoints)} / 1e4000\\n\ud604\uc7ac AM: ${fmtDec(p.antimatter)}`);if(realityReady())doReality('\ud14c\ub808\uc0ac \ud074\ub9ac\uc5b4');else advanceEP();return;\n            }\n            if(stage===5){\n                if(!STATE.sacrificeStart) STATE.sacrificeStart=Date.now();\n                equipBestPreset('\uae30\ubcf8 \ud604\uc778\ub3c4\uc2dc');buyFullStudiesAndUpgrades();handleGlyphSacrifice();\n                const l=lowestSac();status('[5/11] \uae00\ub9ac\ud504 5\uc885 \ud76c\uc0dd',`\ucd5c\uc800: ${l.t} ${fmtDec(p.reality.glyphs.sac[l.t])} / 1e10\\n\uae30\ubcf8 5\uc885 \uac01 5\uac1c \ubcf4\ud638, \ud76c\uc0dd \ucd5c\uc18c 2\ucd08 \uac04\uaca9`);if(!sacrificeCandidates().some(e=>e.x<10))farmReality('\ud76c\uc0dd\uc6a9 \uc5ec\ubd84 \uae00\ub9ac\ud504 \ud655\ubcf4');return;\n            }\n            if(stage===6){\n                equipBestPreset('\uae30\ubcf8 \ud604\uc778\ub3c4\uc2dc');buyFullStudiesAndUpgrades();\n                if(!c.shop) pourTeresa(win.TeresaUnlocks.effarig);\n                else if(getExp(p.celestials.effarig.relicShards)>=getExp(win.EffarigUnlock.run.cost)) win.EffarigUnlock.run.purchase();\n                status('[6/11] \uc5d0\ud30c\ub9ac\uadf8 \ud574\uae08',`RM \uc8fc\uc785: ${fmtDec(win.Teresa.pouredAmount)} / 1e24\\n\uc720\ubb3c \ud30c\ud3b8: ${fmtDec(p.celestials.effarig.relicShards)} / 5e11`);if(!win.TeresaUnlocks.effarig.isUnlocked||!win.EffarigUnlock.run.isUnlocked)farmReality('\uc5d0\ud30c\ub9ac\uadf8 \ud574\uae08 \uc790\uc6d0 \ud30c\ubc0d');return;\n            }\n            if(stage===7){\n                const e=win.EffarigUnlock;\n                if(!run){status('[7/11] \uc5d0\ud30c\ub9ac\uadf8 \ud604\uc2e4 \uc9c4\uc785','\uc2e4\uc81c \ubb34\ud55c\u00b7\uc601\uc6d0\u00b7\ud604\uc2e4 \ud074\ub9ac\uc5b4 \ud50c\ub798\uadf8 \uac80\uc0ac');enterRun('Effarig','\uc5d0\ud30c\ub9ac\uadf8(\ud604\uc2e4)');return;}\n                const layer=getNum(win.Effarig.currentStage);\n                status('[7/11] \uc5d0\ud30c\ub9ac\uadf8 \ud604\uc2e4',`\ud604\uc7ac \ub2e8\uacc4: ${layer}/3\\nEP: ${fmtDec(p.eternityPoints)}`);\n                if(!e.infinity.isUnlocked){if(win.Player?.canCrunch===true && typeof win.bigCrunchReset==='function')act(()=>win.bigCrunchReset(true));return;}\n                if(!e.eternity.isUnlocked){buyFullStudiesAndUpgrades({dilation:false,reality:false});if(win.Player?.canEternity===true)act(()=>perf1.invoke('eternityRequest',()=>win.eternity(false,true)));return;}\n                buyFullStudiesAndUpgrades();if(realityReady())doReality('\uc5d0\ud30c\ub9ac\uadf8 \ud604\uc2e4 \ud074\ub9ac\uc5b4');else advanceEP();return;\n            }\n            if(stage===8){\n                const N=win.Enslaved,U=win.ENSLAVED_UNLOCKS.RUN;\n                equipBestPreset('\uae00\ub9ac\ud504\ud30c\ubc0d');buyFullStudiesAndUpgrades();\n                if(N.canModifyGameTimeStorage===true && p.celestials.enslaved.isStoring===false)N.toggleStoreBlackHole();\n                if(N.canBuy(U)===true){N.buyUnlock(U);return;}\n                status('[8/11] \uc774\ub984 \uc5c6\ub294 \uc790\ub4e4 \ud604\uc2e4 \ud574\uae08',`\uc800\uc7a5 \uc2dc\uac04: ${fmtDec(p.celestials.enslaved.stored)} ms / ${fmtDec(U.price)} ms\\n\ucd5c\uace0 \uae00\ub9ac\ud504 \ub808\ubca8: ${fmtDec(p.records.bestReality.glyphLevel)} / 5000\\n\ud76c\uadc0\ub3c4: ${fmtDec((getNum(p.records.bestReality.glyphStrength)-1)*40)}% / 100%`);if(getExp(p.records.bestReality.glyphLevel)<Math.log10(5000)||getNum(p.records.bestReality.glyphStrength)<3.5)farmReality('\uc774\ub984 \uc5c6\ub294 \uc790\ub4e4 \ud574\uae08\uc6a9 \uae00\ub9ac\ud504 \uae30\ub85d');return;\n            }\n            if(stage===9){\n                if(!run){if(p.celestials.enslaved.isStoring===true && win.Enslaved.canModifyGameTimeStorage===true) win.Enslaved.toggleStoreBlackHole();status('[9/11] \uc774\ub984 \uc5c6\ub294 \uc790\ub4e4 \ud604\uc2e4 \uc9c4\uc785','\ud604\uc2e4 \uad6c\ub9e4 \ud574\uae08 \ud655\uc778');enterRun('Enslaved','\uc774\ub984\uc5c6\ub294\uc790(\ud604\uc2e4)');return;}\n                buyFullStudiesAndUpgrades();status('[9/11] \uc774\ub984 \uc5c6\ub294 \uc790\ub4e4 \ud604\uc2e4',`EP: ${fmtDec(p.eternityPoints)} / 1e4000\\n\ud2b9\uc218 \uade0\uc5f4\uc774 \ud544\uc694\ud55c \uacbd\uc6b0 \uc218\ub3d9 \uc870\uc791 \ud6c4 \uacc4\uc18d`);if(realityReady())doReality('\uc774\ub984 \uc5c6\ub294 \uc790\ub4e4 \ud074\ub9ac\uc5b4');else advanceEP();return;\n            }\n            if(stage===10){\n                // An already eligible save must unlock V before any milestone farming or glyph changes.\n                if(!c.v) {\n                    const live=vConditions();\n                    if(live.every(x=>x.ok) || win.V?.canUnlockCelestial===true) {\n                        tryUnlockV(live);\n                        status('[10/11] V \ud574\uae08 \uc644\ub8cc','\uac8c\uc784 \uc790\uccb4 6\uc870\uac74 \ucda9\uc871 \ubc0f \ud574\uae08 \ud50c\ub798\uadf8 \ud655\uc778. \uc120\ud589 \ub9c8\uc77c\uc2a4\ud1a4 \ud655\uc778 \ud6c4 \ub3c4\uc804 \uc9c4\uc785.');return;\n                    }\n                }\n                const missingShop=['adjuster','glyphFilter','setSaves'].filter(k=>win.EffarigUnlock?.[k]?.isUnlocked===false);\n                const N=win.Enslaved,U=win.ENSLAVED_UNLOCKS?.FREE_TICKSPEED_SOFTCAP;\n                if(missingShop.length){equipBestPreset('\uae30\ubcf8 \ud604\uc778\ub3c4\uc2dc');buyFullStudiesAndUpgrades();status('[10/11] \uc120\ud589 \ub9c8\uc77c\uc2a4\ud1a4 \ud655\ubcf4','Effarig \ubbf8\ud574\uae08: '+missingShop.join(', '));farmReality('\uc5d0\ud30c\ub9ac\uadf8 \uc0c1\uc810 \ub9c8\uc77c\uc2a4\ud1a4 \ud30c\ubc0d');return;}\n                if(U&&N.has(U)===false){if(N.canModifyGameTimeStorage===true&&!p.celestials.enslaved.isStoring)N.toggleStoreBlackHole();status('[10/11] \uc120\ud589 \ub9c8\uc77c\uc2a4\ud1a4 \ud655\ubcf4','\uc774\ub984 \uc5c6\ub294 \uc790\ub4e4 \uc2dc\uac04 \ucc28\uc6d0 \uc18c\ud504\ud2b8\ucea1: \uc800\uc7a5 \uc2dc\uac04 \ud655\ubcf4 \uc911');return;}\n                if(c.v){STATE.vEntryVerified=true;status('[10/11] V \ud574\uae08 \ud655\uc778','\uc120\ud589 \ub9c8\uc77c\uc2a4\ud1a4 \uc644\ub8cc. \uae30\uc874 \ud574\uae08 \uae30\ub85d\uc744 \uc0ac\uc6a9\ud558\uc5ec V \ub3c4\uc804 \uc9c4\uc785.');return;}\n                const cond=vConditions(), missing=cond.filter(x=>!x.ok);\n                const farming=!cond[0].ok||!cond[1].ok;\n                const preset=!cond[1].ok?'RM\ud30c\ubc0d':'\uae30\ubcf8 \ud604\uc778\ub3c4\uc2dc';\n                if(!equipBestPreset(preset))throw Error('V \uc900\ube44 \uae00\ub9ac\ud504 \uc7a5\ucc29 \uc2e4\ud328: '+STATE.glyphNote);\n                buyFullStudiesAndUpgrades();\n                status(`[10/11] V \ud574\uae08 \uc870\uac74 (${6-missing.length}/6)`,cond.map(x=>`${x.ok?'\u2713':'\u2717'} ${x.name}: ${fmtDec(x.value)} / ${fmtDec(x.req)}`).join('\\n')+'\\n'+(farming?'\ud604\uc2e4 \ud69f\uc218/RM \ubd80\uc871: \ud1b5\uc81c\ub41c \ubc18\ubcf5':'\ub2e8\uc77c \ud604\uc2e4 \ubcf4\ud638: \ud604\uc2e4 \uc2e4\ud589 \uae08\uc9c0')+'\\n\uae00\ub9ac\ud504 \ubcf4\uc874 '+reservePlan().total+'/27');\n                if(p.celestials.enslaved.isStoring===true&&win.Enslaved.canModifyGameTimeStorage===true)win.Enslaved.toggleStoreBlackHole();\n                if(farming){farmReality(!cond[0].ok?'V \ud604\uc2e4 \ud69f\uc218 '+fmtDec(cond[0].req)+'\ud68c \ud30c\ubc0d':'V RM 1e60 \ud30c\ubc0d');return;}\n                if(missing.length){\n                    if(p.celestials.enslaved.isStoring===true&&win.Enslaved.canModifyGameTimeStorage===true)win.Enslaved.toggleStoreBlackHole();\n                    if(!cond.find(x=>x.k==='dilatedTime').ok)collectDT();\n                    else if(p.dilation.active===true)act(()=>perf1.invoke('dilationSwitchRequest',()=>win.eternity(false,true,{switchingDilation:true})),500);\n                    else advanceEP();\n                    return;\n                }\n                tryUnlockV(); return;\n            }\n            // 11: actual six normal V achievements, not boosted space theorem total alone.\n            const counts=p.celestials.v.runUnlocks.slice(0,6).map(getNum);\n            if(counts.length!==6||counts.some(x=>!Number.isFinite(x)))throw Error('V \uc5c5\uc801 \uae30\ub85d \ud655\uc778 \uc2e4\ud328');\n            if(counts.every(x=>x>=6)){\n                buyCelestialMilestones();const r=reservePlan(), m=milestonePlan().filter(x=>!x.done);\n                status('[\uc804\ud658] V \uae30\ubcf8 \uc5c5\uc801 36/36', 'Ra \ud574\uae08 \ud655\uc778 \uc911 / \uae00\ub9ac\ud504 \ubcf4\uc874 '+r.total+'/27');return;\n            }\n            runVGoals(counts,run);\n        } catch(e) {console.error('[AD v2.30]',e);stopWith('[\uac80\uc99d \uc911\uc9c0]',e?.message||String(e));}\n        // The controller renders once in its finally block.\n    }\n    function basicVComplete(){\n        const a=win.player?.celestials?.v?.runUnlocks;\n        return Array.isArray(a)&&a.length>=6&&a.slice(0,6).every(x=>getNum(x)>=6);\n    }\n    function firstRealityVerified(){\n        const records=win.player?.records?.recentRealities;\n        // Endgame starts at 100 realities; recent rewarded run records are stronger evidence than a changing total.\n        return Array.isArray(records)&&records.some(r=>Array.isArray(r)&&getNum(r[1])>=0&&getNum(r[1])<Number.MAX_VALUE&&getExp(r[3])>=0&&getNum(r[5])>0);\n    }\n    function orderedStageGate(){\n        if(!firstRealityVerified())return {ok:false,step:1,reason:'\uccab \uc77c\ubc18 \ud604\uc2e4 \uc2e4\uc81c \ubcf4\uc0c1 \uae30\ub85d \uc5c6\uc74c'};\n        const holes=blackHoleStates();\n        // A later challenge may temporarily pause the holes. Permanent upgrades are still retained.\n        if(!holes.every(x=>x.permanent&&x.interval===0))return {ok:false,step:2,reason:'\ube14\ub799\ud640 1\u00b72 \uc601\uad6c \ud65c\uc131 \ubbf8\uc644\ub8cc'};\n        const c=prereqs();\n        const checks=[[3,c.teresa&&c.run,'\ud14c\ub808\uc0ac \ud574\uae08'],[4,c.done,'\ud14c\ub808\uc0ac \ud604\uc2e4'],[5,c.sac,'\uae30\ubcf8 5\uc885 \ud76c\uc0dd'],[6,c.shop&&c.erun,'\uc5d0\ud30c\ub9ac\uadf8 \ud574\uae08'],[7,c.eDone,'\uc5d0\ud30c\ub9ac\uadf8 \ud604\uc2e4 3\ub2e8\uacc4'],[7,effarigSacDone(),'E \ucd5c\ucd08 \ud76c\uc0dd'],[8,c.nrun,'\uc774\ub984 \uc5c6\ub294 \uc790\ub4e4 \ud574\uae08'],[9,c.nDone,'\uc774\ub984 \uc5c6\ub294 \uc790\ub4e4 \uc644\ub8cc'],[10,c.v,'V \ud574\uae08'],[10,milestonePlan().filter(x=>!x.name.startsWith('V ')).every(x=>x.done),'\uc120\ud589 \uc140\ub808\uc2a4\ud2f0\uc5bc \ub9c8\uc77c\uc2a4\ud1a4'],[11,basicVComplete(),'\uae30\ubcf8 V 36/36']];\n        const missing=checks.find(x=>!x[1]);return missing?{ok:false,step:missing[0],reason:missing[2]}:{ok:true,step:12,reason:'1~11\ub2e8\uacc4 \uc2e4\uc81c \uc644\ub8cc \ud655\uc778'};\n    }\n    function controllerTick(){\n        if(!STATE.running||!win.player)return;\n        try{\n            if(win.Pelle?.isDoomed===true||win.player.disablePostReality===true)throw Error('\ud30c\uba78 \ub610\ub294 \ud604\uc2e4 \uc81c\ud55c \uc0c1\ud0dc \u00b7 \uae30\uc874 \uc790\ub3d9\ud654 \uc911\uc9c0');\n            syncGlyphCleanup();const gate=orderedStageGate();STATE.resumeGate=gate;\n            if(phase==='ra'&&!gate.ok){RA.stop('\uc120\ud589 \ub2e8\uacc4 \uc7ac\uac80\uc0ac');phase='stage12';STATE.startupDone=false;STATE.firstRealityDone=false;STATE.blackHoleDone=false;STATE.vEntryVerified=false;handoffAt=0;exitRequested=false;}\n            if(phase==='ra'){\n                RA.tick();\n                if(!RA.isRunning()){const v=RA.view();STATE.running=false;STATE.status='[Stage 3] '+v.status;STATE.detail=v.detail;}\n                return;\n            }\n            // Verify actual six basic V records. Never infer completion from space theorem bonuses.\n            if(!gate.ok){phase='stage12';const run=activeRun(),expected={4:'Teresa',7:'Effarig',9:'Enslaved',11:'V'}[gate.step];if(run&&run!==expected){stopExistingAutomator();holdSetting(win.Autobuyer?.reality,'isActive',false);holdSetting(win.player.options,'retryCelestial',false);holdSetting(win.player.reality,'respec',false);status('[\uc120\ud589 \ub2e8\uacc4 \ubcf5\uad6c] '+gate.step+'/11',gate.reason+' / '+run+' \ud604\uc2e4 \uc815\uc0c1 \uc885\ub8cc \ud6c4 \uc7ac\uac1c');if(elapsed()>=1500)act(()=>perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true))),1500);return;}mainLoop();return;}\n            if(win.Pelle?.isDoomed===true||win.player.disablePostReality===true)throw Error('\ud30c\uba78 \ub610\ub294 \ud604\uc2e4 \uc81c\ud55c \uc0c1\ud0dc');\n            if(!basicVComplete())throw Error('V \uc644\ub8cc \uae30\ub85d \ubcc0\uacbd: \ub2e4\uc2dc \uc2e4\ud589\ud574\uc8fc\uc138\uc694.');\n            if(phase!=='handoff'){\n                phase='handoff';handoffAt=Date.now();exitRequested=false;\n                stopExistingAutomator();restoreAutomation();syncAutoEC();\n            }\n            // Keep reset sources disabled until Ra takes over. Preserve settings for manual stop.\n            stopExistingAutomator();holdSetting(win.Autobuyer?.reality,'isActive',false);\n            holdSetting(win.AutomatorBackend?.state,'repeat',false);holdSetting(win.AutomatorBackend?.state,'forceRestart',false);\n            syncGlyphCleanup();\n            const run=activeRun();\n            if(run&&run!=='V'&&run!=='Ra'&&!RA.canResumePostIU(run))throw Error('\ub2e4\ub978 \uc140\ub808\uc2a4\ud2f0\uc5bc \ud604\uc2e4 \uc2e4\ud589 \uc911: '+run);\n            if(win.Ra?.isUnlocked!==true){\n                if(typeof win.V?.checkForUnlocks==='function')win.V.checkForUnlocks();\n                status('[\uc804\ud658] V 36/36 \u2192 Ra','Ra \ud574\uae08 \ud655\uc778 \uc911');\n                if(win.Ra?.isUnlocked!==true){if(Date.now()-handoffAt>10000)throw Error('V 36/36\uc774\ub098 Ra \ud574\uae08 \ubbf8\ud655\uc778: \uc9c4\ub2e8 \ud655\uc778');return;}\n            }\n            if(run==='V'&&!RA.canResumeV()){\n                status('[\uc804\ud658] V 36/36 \u2192 Ra','V \ud604\uc2e4 \uc815\uc0c1 \uc885\ub8cc \ub300\uae30');\n                if(!exitRequested){method(win,'beginProcessReality');method(win,'getRealityProps');holdSetting(win.player.reality,'respec',false);exitRequested=true;handoffAt=Date.now();perf1.invoke('realityRequest',()=>win.beginProcessReality(win.getRealityProps(true)));}\n                else if(Date.now()-handoffAt>10000)throw Error('V \ud604\uc2e4 \uc885\ub8cc \ubbf8\ud655\uc778: \uc9c4\ub2e8 \ud655\uc778');\n                return;\n            }\n            cleanupExtras();\n            // Release Stage12 ownership before starting Ra; no second timer or panel.\n            restoreAutomation();syncAutoEC();phase='ra';RA.start();RA.tick();\n            if(!RA.isRunning()){const v=RA.view();STATE.running=false;STATE.status='[Stage 3] '+v.status;STATE.detail=v.detail;}\n        }catch(e){console.error('[AD v3.33]',e);if(phase==='ra')RA.stop('\uac80\uc99d \uc911\uc9c0');stopWith('[\uac80\uc99d \uc911\uc9c0]',e?.message||String(e));}\n        finally{if(!STATE.running)syncGlyphCleanup();}\n    }\n    let lastPerf1Fault='';\n    function measuredStep1Tick(){\n        step1Tick();\n        try{\n            const p=win.player;if(!p)return;\n            const extra=step1Done&&!win.Pelle?.isDoomed&&pre&&!pre.done;\n            const mode=step1Fault&&step1Boundary(p)?'fault':extra?'active':step1Done&&!win.Pelle?.isDoomed?'complete':STATE.running?'active':'waiting';\n            const label=extra?'\uc2a4\ud15d 1-B \u00b7 \uc601\uc6d0 \ub3cc\ud30c':mode==='active'?(phase==='ra'?RA.perfStatus():STATE.status):mode==='fault'?'\uac80\uc99d \uc911\uc9c0':mode==='complete'?'\ud3a0\ub808 \uc9c4\uc785 \ub300\uae30':'\uc2a4\ud15d 1 \ubc94\uc704 \ubc16 \ub610\ub294 \uc900\ube44 \ub300\uae30';\n            perf1.observe(p,mode,label);\n            if(mode==='fault'&&lastPerf1Fault!==step1FaultMessage){lastPerf1Fault=step1FaultMessage;perf1.note('fault',{stage:label,message:step1FaultMessage});}else if(mode!=='fault')lastPerf1Fault='';\n        }catch(e){console.warn('[AD performance 1]',e);}finally{renderStatus();}\n    }\n    createUI(); perf1.install();\n    integrated.step1={tick:measuredStep1Tick,log:perf1,ready:()=>step1Done&&!step1Fault&&step1Boundary(win.player)&&RA.pellePrepInfo(true).ready===true, fault:()=>step1Fault?step1FaultMessage:null, pause:()=>haltStep1('\ud1b5\ud569 \uc790\ub3d9\ud654 \uc77c\uc2dc\uc815\uc9c0'), retry(){step1Fault=false;step1FaultMessage='';}, detail:()=>phase==='ra'?RA.perfStatus():STATE.status};\n\n})();\n\n(function () {\n    'use strict';\n    const w = window;\n    if(window===top||window.origin!=='null')return;\n    const KEY = '__AD_ENDGAME_STEP2_V13__';\n    if (w[KEY] || w.__AD_ENDGAME_STEP2_V12__ || w.__AD_ENDGAME_STEP2_V11__ || w.__AD_ENDGAME_STEP2_V10__ || w.__AD_ENDGAME_STEP2_V09__ || w.__AD_ENDGAME_STEP2_V08__ || w.__AD_ENDGAME_STEP2_V07__ || w.__AD_ENDGAME_STEP2_V06__ || w.__AD_ENDGAME_STEP2_V05__ || w.__AD_ENDGAME_STEP2_V01__ || w.__AD_ENDGAME_STEP2_V02__ || w.__AD_ENDGAME_STEP2_V03__ || w.__AD_ENDGAME_STEP2_V04__) return;\n    // Read-only telemetry: no game writes, no API monkeypatches, no network.\n    const perf2=createPerformanceLog(w,2,'4.3/1.3');\n    let perf2Label='', perf2LastFault='', perf2GainIP=null, perf2GainEP=null;\n    const TICK = 250, RESET_GAP = 800, BUY_GAP = 600, PANEL = 'ad-endgame-step2-panel';\n    const enabled=true;\n    let activePlayer=null, wasDoomed=false, pausedEC=null, nativeAutoOriginal=null, continuumOriginal=null, doomAttempted=false;\n    const early = ['antimatterDimAutobuyers1','dimBoostAutobuyer','keepAutobuyers','antimatterDimAutobuyers2','galaxyAutobuyer','tickspeedAutobuyer'];\n    const repeat = ['antimatterDimensionMult','galaxyPower','infConversion','glyphLevels','timeSpeedMult'];\n    let lastReset = -Infinity, fault = false, cycle = null, lastLabel = '', lastBuy = -Infinity;\n    const held = new Map(), ownedRifts = new Set();\n    let ownedEC = null, retryEC = new Map(), lastArmageddon = -Infinity, autoECSeen = null, autoECAt = -Infinity;\n    const DILATION_REMNANTS = 38000000;\n    const EC_HELPER_NAME = 'AD Step2 EC Helper v0.5', EC_HELPER_MARK = '// AD Step2 EC helper v0.5';\n    let ecHelper = null, helperUnavailable = false;\n    function helperText(n,goal=null) {\n        if(!Number.isInteger(n)||n<1||n>5) throw Error('EC helper target invalid');\n        // Outside an EC, pending completions is NUMMAX. Guard against a normal eternity after failure.\n        if(goal!==null && !/^[0-9]+(?:\\.[0-9]+)?e[+]?[0-9]+$/i.test(goal)) throw Error('EC goal format invalid');\n        const commands=goal===null?['wait pending completions >= '+n]:[\n            'until pending completions >= '+n+' {', '  if pending IP >= '+goal+' {', '    infinity nowait', '  }', '  pause 0.05 seconds', '}'];\n        return [EC_HELPER_MARK,...commands,'if pending completions <= 5 {','  eternity nowait','}'].join('\\n');\n    }\n    function isHelper(raw) {\n        if(raw?.name!==EC_HELPER_NAME || typeof raw.content!=='string') return false;\n        const goal=raw.content.match(/if pending IP >= ([0-9]+(?:\\.[0-9]+)?e[+]?[0-9]+) \\{/i)?.[1]??null;\n        return [1,2,3,4,5].some(n=>raw.content===helperText(n,goal));\n    }\n    function helperEntry() {\n        const A=w.AutomatorBackend, raw=w.player?.reality?.automator?.scripts?.[A?.state?.topLevelScript];\n        return isHelper(raw) ? raw : null;\n    }\n    function stopECHelper() {\n        const A=w.AutomatorBackend,h=ecHelper; ecHelper=null;\n        if(!A) return;\n        if(helperEntry() && A.isOn) call(A,'stop');\n        if(h && A.state?.topLevelScript===h.id) {\n            A.state.repeat=h.repeat; A.state.forceRestart=h.forceRestart;\n            if(h.previous!==h.id && w.player?.reality?.automator?.scripts?.[h.previous]) A.state.topLevelScript=h.previous;\n        }\n    }\n    function startECHelper(ec) {\n        if(helperUnavailable || !ec?.isRunning || ec.isFullyCompleted || ![11,12].includes(ec.id)) return false;\n        const A=w.AutomatorBackend,scripts=w.player?.reality?.automator?.scripts;\n        if(w.Player.automatorUnlocked!==true || w.EternityMilestone?.autobuyerEternity?.isReached!==true || !A?.state || !scripts) return false;\n        if(ecHelper && A.isRunning && A.state.topLevelScript===ecHelper.id) return true;\n        if(A.isOn) return false; // Never replace a user-owned running/paused script.\n        const goal=String(ec.currentGoal??'');\n        const content=helperText(ec.completions+1,/^[0-9]+(?:\\.[0-9]+)?e[+]?[0-9]+$/i.test(goal)?goal:null);\n        try {\n            let entry=Object.values(scripts).find(isHelper);\n            if(!entry) {\n                if(Object.values(scripts).some(x=>x.name===EC_HELPER_NAME) || Object.keys(scripts).length>=20 || Object.values(scripts).reduce((n,x)=>n+(x.content?.length||0),0)+content.length>60000) return false;\n                const created=call(A,'newScript'); created.name=EC_HELPER_NAME; entry=scripts[created.id];\n            }\n            if(!entry || !Number.isSafeInteger(entry.id)) return false;\n            ecHelper={id:entry.id,previous:A.state.topLevelScript,repeat:A.state.repeat,forceRestart:A.state.forceRestart};\n            if(entry.content!==content) call(A,'saveScript',entry.id,content);\n            if(scripts[entry.id]?.content!==content || !A.findScript?.(entry.id)?.commands?.length) throw Error('EC helper compile unavailable');\n            A.state.repeat=false; A.state.forceRestart=false;\n            call(A,'start',entry.id,w.AUTOMATOR_MODE?.RUN??2);\n            if(!A.isRunning || A.state.topLevelScript!==entry.id) throw Error('EC helper did not start');\n            return true;\n        } catch(e) { stopECHelper(); helperUnavailable=true; console.warn('[AD Step2] EC helper fallback',e); return false; }\n    }\n    function otherAutomatorActive() { const A=w.AutomatorBackend; return A?.isOn===true && !helperEntry(); }\n\n    function dec(x) { if (typeof w.Decimal !== 'function') throw Error('Decimal API unavailable'); return new w.Decimal(x); }\n    function cmp(x, op, y) {\n        if (x == null) throw Error('Missing numeric value');\n        const a = typeof x[op] === 'function' ? x : dec(x);\n        if (typeof a[op] !== 'function') throw Error('Decimal comparison unavailable');\n        const r = a[op](y);\n        if (typeof r !== 'boolean') throw Error('Invalid Decimal comparison');\n        return r;\n    }\n    function call(o, k, ...args) { if (typeof o?.[k] !== 'function') throw Error('Missing API: ' + k);\n        if(k==='gainedInfinityPoints'||k==='gainedEternityPoints'){const r=o[k](...args);try{if(k==='gainedInfinityPoints')perf2GainIP={value:String(r),at:Date.now()};else perf2GainEP={value:String(r),at:Date.now()};}catch(e){}return r;}\n        if(['bigCrunchResetRequest','eternity','armageddon','initializeRun','start','exit','purchase','startSacrifice'].includes(k)){\n            let detail={};try{if(k!=='purchase'){detail={ec:w.player?.challenge?.eternity?.current??null,stage:faultStage};if(k==='bigCrunchResetRequest')detail.gainLastObserved=perf2GainIP;if(k==='eternity')detail.gainLastObserved=perf2GainEP;if(k==='armageddon')detail.gainBefore=String(w.Pelle?.remnantsGain??'');if(k==='bigCrunchResetRequest')detail.balanceBefore=String(w.Currency?.infinityPoints?.value??'');if(k==='eternity')detail.balanceBefore=String(w.Currency?.eternityPoints?.value??'');}}catch(e){}\n            return perf2.invoke(k,()=>o[k](...args),detail);\n        }return o[k](...args); }\n    // Milestone estimate, not elapsed time. AM uses log10 of the exponent to span the native scale.\n    function totalRemaining(){\n        const P=w.Pelle,p=w.player,S=w.PelleStrikes;\n        if(!p||typeof P?.isDoomed!=='boolean')return null;\n        if(!P.isDoomed)return 100;\n        try{\n            const am=w.Currency?.antimatter?.value??p.antimatter, target=w.DC?.E9E15??'1e9000000000000000';\n            const unlocked=typeof w.isEndgameAvailable==='function'&&w.isEndgameAvailable()===true;\n            const reward=am!=null&&cmp(am,'gte',target);\n            if(unlocked&&reward)return 0;\n            const clamp=x=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):0;\n            const strikes=['infinity','powerGalaxies','eternity','ECs','dilation'].filter(k=>S?.[k]?.hasStrike===true).length;\n            const ec=typeof w.EternityChallenge==='function'?Array.from({length:12},(_,i)=>clamp(w.EternityChallenge(i+1)?.completions/5)).reduce((a,b)=>a+b,0)/12:0;\n            const rifts=w.PelleRifts?.all;\n            const fill=Array.isArray(rifts)&&rifts.length?rifts.reduce((a,r)=>a+clamp(r.percentage),0)/rifts.length:0;\n            const phase=p.celestials?.pelle?.galaxyGenerator?.phase??0;\n            const gg=P.hasGalaxyGenerator===true?1:0;\n            let growth=0;\n            if(reward)growth=1;\n            else if(am!=null){const a=dec(am),t=dec(target);if(typeof a.log10==='function'&&typeof t.log10==='function'){\n                const al=dec(a.log10()),tl=dec(t.log10());\n                if(cmp(al,'gt',1)&&cmp(tl,'gt',1))growth=clamp(dec(al.log10()).toNumber()/dec(tl.log10()).toNumber());\n            }}\n            const done=5+20*strikes/5+20*ec+10*fill+10*gg+20*clamp(phase/5)+15*growth;\n            return Math.max(0.1,Math.min(100,Math.ceil((100-done)*10)/10));\n        }catch(e){return null;}\n    }\n    function tryDoomEntry(){\n        const p=w.player,P=w.Pelle;\n        if(!enabled||fault||doomAttempted||P?.isDoomed!==false||blocked(p)||!(Number(String(p.endgames))>0))return false;\n        if(w.__AD_ENDGAME_STEP1_HANDOFF__?.ready()!==true||P.isUnlocked!==true||otherAutomatorActive())return false;\n        const rows=w.Achievements?.prePelleRows, resources=w.AlchemyResources?.all, G=w.Glyphs;\n        if(!Array.isArray(rows)||!rows.length||!rows.every(r=>r.length&&r.every(a=>a.isUnlocked===true))||!Array.isArray(resources)||resources.length!==21||!resources.every(r=>cmp(r.amount,'gte',25000)))return false;\n        if(!Array.isArray(G?.active)||!Number.isFinite(G.freeInventorySpace))throw Error('\ud3a0\ub808 \uc9c4\uc785 \uae00\ub9ac\ud504 \uc778\ubca4\ud1a0\ub9ac API \ud655\uc778 \uc2e4\ud328');\n        if(G.freeInventorySpace<G.active.filter(Boolean).length+5)throw Error('\ud3a0\ub808 \uc9c4\uc785\uc6a9 \ube48 \uae00\ub9ac\ud504 \uacf5\uac04 '+(G.active.filter(Boolean).length+5)+'\uac1c \ud544\uc694 / \ud604\uc7ac '+G.freeInventorySpace+'\uac1c. \uacf5\uac04 \ud655\ubcf4 \ud6c4 \uc624\ub958 \uc7ac\uc2dc\ub3c4');\n        if(P.isDoomed!==false||!integrated.preReady||integrated.error||integrated.paused)return false;\n        doomAttempted=true;\n        record('pelle_entry_requested_v41',{reason:pre?.reason??'already_ready',AM:String(am()),elapsedMs:preElapsed()});\n        observeResearch(true);\n        perf2.mark('pelle_entry_requested');\n        call(P,'initializeRun');\n        if(P.isDoomed!==true){throw Error('\ud3a0\ub808 \uc9c4\uc785 \uc2e4\ud328: \uac8c\uc784 \ud655\uc778\ucc3d \ubc0f \uae00\ub9ac\ud504 \uacf5\uac04 \ud655\uc778');}\n        perf2.mark('pelle_entry_confirmed');\n        record('pelle_entry_confirmed_v41');\n        // Prevent the native EC sequence from overtaking EC12 before our next tick.\n        enforceECOrder();\n        panel('\uc2a4\ud15d 2 \u00b7 \ud3a0\ub808 \uc9c4\uc785 \uc644\ub8cc');return true;\n    }\n    function panel(label){perf2Label=label;}\n    function renderChoice(){}\n    function resetCycle(p,key) {\n        perf2GainIP=perf2GainEP=null;perf2Label='';\n        // Game getters point at the new save. Never restore previous save settings into it.\n        held.clear();ownedRifts.clear();ownedEC=null;ecHelper=null;pausedEC=null;nativeAutoOriginal=null;continuumOriginal=null;\n        helperUnavailable=false;doomAttempted=false;activePlayer=p;cycle=key;fault=false;lastReset=lastBuy=lastArmageddon=-Infinity;\n        retryEC.clear();autoECSeen=null;autoECAt=-Infinity;lastDilationEntry=lastThreshold=lastGeneratorClick=-Infinity;\n    }\n    function activateContinuum(L) {\n        if(L.continuumUnlocked===true&&!L.continuumActive) {\n            if(!continuumOriginal)continuumOriginal={player:w.player,value:false};\n            call(L,'setContinuum',true);\n            if(!L.continuumActive)throw Error('Continuum activation not confirmed');\n        }\n    }\n    function releaseModeSettings() {\n        if(nativeAutoOriginal?.player===w.player && w.player.reality===nativeAutoOriginal.reality && w.player.reality.autoEC===nativeAutoOriginal.applied)\n            w.player.reality.autoEC=nativeAutoOriginal.value;\n        nativeAutoOriginal=null;\n        if(continuumOriginal?.player===w.player && w.Laitela?.continuumActive===true && w.Laitela.continuumUnlocked===true)\n            call(w.Laitela,'setContinuum',continuumOriginal.value);\n        continuumOriginal=null;\n    }\n    function blocked(p) {\n        return p.isGameEnd !== false || p.disablePostReality !== false || w.GameEnd?.removeAdditionalEnd === true || w.GameEnd?.creditsEverClosed === true ||\n            w.Alpha?.isRunning !== false || w.LHC?.voidRunning !== false || w.LHC?.nullifiedVoidRunning !== false || p.endgame?.overcharge?.isRunning !== false;\n    }\n    function buy(u) {\n        if (!u || u.canBeBought !== true) return false;\n        return call(u,'purchase') === true;\n    }\n    // Only this preview's settings are restored; no currency or unlock record is written directly.\n    function holdOff(b) {\n        if (!b || typeof b.isActive !== 'boolean') return;\n        if (!held.has(b)) held.set(b,b.isActive);\n        if (b.isActive) b.isActive = false;\n    }\n    function release(keepPrestige=false) {\n        for (const r of ownedRifts) {\n            try { if (r.isActive) call(r,'toggle'); } catch (e) { console.warn('[AD Step 2] Rift restore',e); }\n        }\n        ownedRifts.clear();\n        if(!keepPrestige) {\n            for (const [b,v] of held) { try { if (b.isActive === false) b.isActive = v; } catch(e) { console.warn(e); } }\n            held.clear();\n        }\n    }\n    function checkpoint() {\n        clearOwnedEC(); release();\n        panel('\uc2a4\ud15d 2 \u00b7 \uade0\uc5f4 \ud76c\uc0dd \ubc0f \ubcf5\uad6c \uc644\ub8cc \u00b7 \uc138\uc774\ube0c \ud544\uc694');\n    }\n    function progress() {\n        const S=w.PelleStrikes,U=w.PelleUpgrade;\n        const bits=[w.Laitela.continuumActive===true,S.infinity.hasStrike===true,\n            cmp(w.Pelle.cel.remnants,'gt',0),...early.map(k=>U[k]?.isBought===true),\n            w.Autobuyer.bigCrunch.hasMaxedInterval===true,w.player.break===true,\n            S.powerGalaxies.hasStrike===true,w.Replicanti?.areUnlocked===true,S.eternity.hasStrike===true];\n        panel('\uc2a4\ud15d 2 \u00b7 \uccab \uc601\uc6d0 \uc900\ube44 \ub0a8\uc740 \uc9c4\ud589\ub960 '+(100*bits.filter(x=>!x).length/bits.length).toFixed(1)+'%');\n    }\n    function resetAllowed() { return Date.now()-lastReset>=RESET_GAP; }\n    function crunch() {\n        if (w.Player.canCrunch!==true || !resetAllowed()) return false;\n        lastReset=Date.now(); call(w,'bigCrunchResetRequest',true); return true;\n    }\n    function shop() {\n        const U=w.PelleUpgrade;\n        // All permanent upgrades up through eternity/EC retention, not endgame currency shops.\n        for (const k of [...early,'keepInfinityUpgrades','dimBoostResetsNothing','keepBreakInfinityUpgrades',\n            'IDAutobuyers','keepInfinityChallenges','galaxyNoResetDimboost','replicantiAutobuyers',\n            'replicantiGalaxyNoReset','eternitiesNoReset','timeStudiesNoReset','replicantiStayUnlocked',\n            'keepEternityUpgrades','TDAutobuyers','keepEternityChallenges','replicantiGalaxyEM40','dilationUpgradesNoReset','tachyonParticlesNoReset']) buy(U[k]);\n        for (const k of repeat) for(let n=0;n<50 && U[k]?.canBeBought===true;n++) {\n            if (!buy(U[k])) break;\n        }\n    }\n    function unlockBreak() {\n        const b=w.Autobuyer.bigCrunch;\n        if (typeof b.hasMaxedInterval!=='boolean' || typeof b.canBeUpgraded!=='boolean') throw Error('Crunch interval API unavailable');\n        for(let n=0;n<32 && !b.hasMaxedInterval && b.canBeUpgraded;n++) {\n            const before=b.interval;\n            call(b,'upgradeInterval',false);\n            if (!(b.interval<before)) break;\n        }\n        if (b.hasMaxedInterval && !w.player.break) {\n            call(w,'breakInfinity');\n            if (!w.player.break) throw Error('Break Infinity not confirmed');\n        }\n        return w.player.break===true;\n    }\n    function upgrades() {\n        const I=w.InfinityUpgrade,B=w.BreakInfinityUpgrade;\n        if (!Array.isArray(I?.all)||!Array.isArray(B?.all)) throw Error('Infinity upgrade API unavailable');\n        if (w.player.break) buy(B.galaxyBoost);\n        for(let pass=0;pass<4;pass++) for (const u of I.all) {\n            if (u!==I.ipMult && u.isBought!==true) buy(u);\n        }\n        if (!w.player.break) return;\n        for (const u of B.all) for(let n=0;n<24 && u.isBought!==true && u.canBeBought===true;n++) {\n            if (!buy(u)) break;\n        }\n        // Leave high-cost IP multiplier purchases until the basic upgrades have been attempted.\n        if (I.ipMult?.canBeBought===true && w.Player.canEternity!==true) call(I.ipMult,'buyMax');\n    }\n    function dimensions() {\n        if (!w.Laitela.continuumActive && typeof w.maxAll==='function') w.maxAll();\n        // Native request functions perform their own affordability/lock checks.\n        if (w.DimBoost?.canBeBought===true && w.DimBoost.requirement?.isSatisfied===true &&\n            typeof w.requestDimensionBoost==='function') w.requestDimensionBoost(true);\n        if (w.Galaxy?.canBeBought===true && w.Galaxy.requirement?.isSatisfied===true &&\n            typeof w.requestGalaxyReset==='function') w.requestGalaxyReset(true);\n    }\n    function fillRift(r,desired) {\n        if (!r || typeof r.isActive!=='boolean' || typeof r.isMaxed!=='boolean') throw Error('Rift API unavailable');\n        if (!desired || r.isMaxed || r.canBeApplied!==true) {\n            if (ownedRifts.has(r) && r.isActive) call(r,'toggle');\n            ownedRifts.delete(r); return;\n        }\n        if (!r.isActive && w.PelleRifts.all.filter(x=>x.isActive).length<2) {\n            call(r,'toggle'); if (r.isActive) ownedRifts.add(r);\n        }\n    }\n    function glyphs(preferred=null) {\n        const G=w.Glyphs,P=w.Pelle;\n        // No removal, replacement, deletion, sacrifice or inventory sorting in this preview.\n        if (!G || !Number.isSafeInteger(G.activeSlotCount) || G.activeSlotCount<=0 || P.isDisabled('glyphs')) return;\n        if (!Array.isArray(G.active)||!Array.isArray(G.inventory)) return;\n        const desired=preferred ?? (w.PelleStrikes.eternity.hasStrike ? ['infinity','power','replication','time'] : ['infinity','power','replication']);\n        for (const type of desired) {\n            if (G.active.some(g=>g?.type===type) || P.isGlyphTypeDisabled(type)) continue;\n            const slot=G.active.findIndex((g,i)=>i<G.activeSlotCount && g===null);\n            if (slot<0) break;\n            const g=G.inventory.filter(g=>g?.type===type).reduce((best,g)=>!best||cmp(g.level,'gt',best.level)?g:best,null);\n            if (g) { call(G,'equip',g,slot); if (G.active[slot]!==g) break; }\n        }\n    }\n    // Phase 2: use native purchase/strike checks, no direct currency or record changes.\n    const studies = [11,21,22,31,32,33,41,42,51,61,62,73,83,93,103,111,123,133,143,151,161,162,171,181,191,192,193,201,211,212,213,214,222,224,225,228,232,234];\n    function phase2Ready() {\n        return w.PelleStrikes.ECs?.hasStrike === true;\n    }\n    function phase2Progress(tt) {\n        // This is only the current checkpoint, not the whole Endgame.\n        const n=cmp(tt,'gte',115)?115:Math.max(0,Math.min(114,dec(tt).toNumber()));\n        if (!Number.isFinite(n)) throw Error('TT progress unavailable');\n        panel('\uc2a4\ud15d 2 \u00b7 \uade0\uc5f4 4 \uc900\ube44 \ub0a8\uc740 \uc9c4\ud589\ub960 '+(100*(115-n)/115).toFixed(1)+'%');\n    }\n    function theoremBatch() {\n        const T=w.TimeTheorems;\n        if(typeof T?.totalPurchased!=='function'||typeof T.buyMax!=='function') throw Error('Time Theorem API unavailable');\n        // Establish TD1 before TT purchase when the native gate requires it.\n        if(typeof T.checkForBuying==='function' && !T.checkForBuying(true)) {\n            call(w,'buySingleTimeDimension',1,true);\n        }\n        call(T,'buyMax',true);\n    }\n    function studyBatch() {\n        if(typeof w.TimeStudy!=='function') throw Error('Time Study API unavailable');\n        for(const id of studies) {\n            const t=w.TimeStudy(id);\n            if(t?.isBought===false && t.isAffordable===true && t.canBeBought===true) call(t,'purchase',true);\n        }\n    }\n    function eternityGrowth(maxTier=4) {\n        // Reserve EP for TT and use a bounded fraction for TDs, never spend all EP on dimensions.\n        const E=w.EternityUpgrade;\n        if(Array.isArray(E?.all)) for(const u of E.all) {\n            if(u.isBought!==true && u.cost!=null && cmp(w.Currency.eternityPoints.value,'gte',dec(u.cost).times(10))) buy(u);\n        }\n        if(typeof w.TimeDimension!=='function'||typeof w.buyMaxTimeDimension!=='function') throw Error('Time Dimension API unavailable');\n        for(let i=maxTier;i>=1;i--) if(w.TimeDimension(i)?.isUnlocked===true) call(w,'buyMaxTimeDimension',i,0.02,true);\n    }\n    function replicantiGrowth() {\n        if(w.Replicanti?.areUnlocked===false) call(w.Replicanti,'unlock',false);\n        if(w.Replicanti?.areUnlocked===true) {\n            for(const k of ['chance','interval','galaxies']) {\n                const u=w.ReplicantiUpgrade?.[k];\n                for(let n=0;n<20 && u?.canBeBought===true;n++) {\n                    const result=call(u,'purchase'); if(result===false) break;\n                }\n            }\n        }\n        if(Array.isArray(w.InfinityDimensions?.all)) {\n            for(const d of w.InfinityDimensions.all) if(!d.isUnlocked) call(d,'unlock');\n            call(w.InfinityDimensions,'buyMax');\n        }\n    }\n    function phase2Rifts() {\n        const R=w.PelleRifts;\n        if(!Array.isArray(R?.all)||!R.vacuum||!R.decay||!R.chaos) throw Error('Rift API unavailable');\n        const dp=R.decay.percentage,cp=R.chaos.percentage;\n        if(!Number.isFinite(dp)||!Number.isFinite(cp)) throw Error('Rift progress unavailable');\n        // Keep the first 20% of decay initially; after that let chaos charge concurrently.\n        // IP is reserved for TT, infinity upgrades, and prestige, not vacuum in this phase.\n        fillRift(R.vacuum,false);\n        fillRift(R.decay,w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1));\n        fillRift(R.chaos,cp<0.15 && (dp>=0.20 || (R.chaos.isActive && dp>0.10)));\n    }\n    function phase2Tick() {\n        const S=w.PelleStrikes,T=w.TimeTheorems;\n        if(typeof S.ECs?.hasStrike!=='boolean'||typeof T?.totalPurchased!=='function') throw Error('Rift 4 / TT API unavailable');\n        if(phase2Ready()) { phase3Tick(); return; }\n        // Native TT purchase triggers the fourth strike at 115 total purchased.\n        if(Date.now()-lastBuy>=BUY_GAP) {\n            lastBuy=Date.now();\n            theoremBatch();\n            if(phase2Ready()) { phase3Tick(); return; }\n            studyBatch();\n            shop(); unlockBreak(); upgrades(); replicantiGrowth(); eternityGrowth();\n        }\n        phase2Progress(T.totalPurchased());\n        phase2Rifts(); glyphs();\n        if(w.Player.canEternity===true && resetAllowed()) {\n            const gain=call(w,'gainedEternityPoints'),ep=w.Currency.eternityPoints.value;\n            if(cmp(gain,'gte',dec(ep).times(2)) || (Date.now()-lastReset>=10000 && cmp(gain,'gte',1))) {\n                lastReset=Date.now(); call(w,'eternity',false,true); return;\n            }\n        }\n        if(w.Player.canCrunch===true && resetAllowed()) {\n            const gain=call(w,'gainedInfinityPoints'),ip=w.Currency.infinityPoints.value;\n            if(cmp(gain,'gte',dec(ip).times(2)) || (Date.now()-lastReset>=8000 && cmp(gain,'gte',1))) { crunch(); return; }\n        }\n        dimensions();\n    }\n    // Phase 3: native dilation research + native remnant gate.\n    function dilationReady() {\n        return w.TimeStudy?.dilation?.isBought===true && w.Pelle?.canDilateInPelle===true;\n    }\n    function phase3Progress() {\n        const P=w.Pelle,T=w.TimeStudy,tt=w.TimeTheorems.totalPurchased();\n        const requirement=P.remnantRequirementForDilation ?? DILATION_REMNANTS;\n        const ratio=(a,b)=>{if(cmp(a,'gte',b)) return 1; const n=dec(a).toNumber()/b; if(!Number.isFinite(n)) throw Error('Progress unavailable'); return Math.max(0,Math.min(1,n));};\n        const rem=cmp(requirement,'gt',0)?ratio(P.cel.remnants,dec(requirement).toNumber()):1;\n        const n=ratio(tt,12900), ec11=w.EternityChallenge(11), ec12=w.EternityChallenge(12);\n        const ec=T.dilation.isBought||w.Perk?.bypassECDilation?.canBeApplied?1:(ec11.completions+ec12.completions)/10;\n        const done=(rem+n+ec+Number(T.dilation.isBought))/4;\n        panel('\uc2a4\ud15d 2 \u00b7 \uc2dc\uac04 \ud33d\ucc3d \uc900\ube44 \ub0a8\uc740 \uc9c4\ud589\ub960 '+(Math.max(0.1,100*(1-done))).toFixed(1)+'%');\n    }\n    function phase3Rifts(inEC=false) {\n        const R=w.PelleRifts;\n        const dp=R.decay.percentage,cp=R.chaos.percentage;\n        if(!Number.isFinite(dp)||!Number.isFinite(cp)) throw Error('Rift progress unavailable');\n        // Keep EP/IP for studies, prestige and dimension costs; pause drains during ECs.\n        const ip=w.Currency.infinityPoints.value,ep=w.Currency.eternityPoints.value;\n        const want={vacuum:!inEC && cmp(ip,'gte','1e20'),\n            decay:!inEC && w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1),\n            chaos:!inEC && !R.chaos.isMaxed && (dp>=0.20 || (R.chaos.isActive&&dp>0.10)),\n            recursion:!inEC && cmp(ep,'gte','1e20') && (R.vacuum.isMaxed || R.chaos.percentage>=0.15)};\n        const order=cp<0.15?['decay','chaos','vacuum','recursion']:\n            !R.vacuum.isMaxed?['vacuum','decay','chaos','recursion']:['recursion','decay','chaos','vacuum'];\n        const chosen=order.filter(k=>want[k] && !R[k].isMaxed && R[k].canBeApplied===true).slice(0,2);\n        for(const k of order) if(!chosen.includes(k)) fillRift(R[k],false);\n        for(const k of chosen) fillRift(R[k],true);\n    }\n    function armageddonForDilation() {\n        const P=w.Pelle;\n        if(P.canDilateInPelle===true || P.canArmageddon!==true || !resetAllowed() || Date.now()-lastArmageddon<30000) return false;\n        const requirement=P.remnantRequirementForDilation ?? DILATION_REMNANTS;\n        const before=dec(P.cel.remnants),gain=P.remnantsGain;\n        // Reset only with full target achievable, or at least doubling remnants AND retaining studies/ECs.\n        const enough=cmp(before.plus(gain),'gte',requirement);\n        const retained=w.PelleUpgrade.timeStudiesNoReset?.isBought===true && w.PelleUpgrade.keepEternityChallenges?.isBought===true;\n        if(!retained || (!enough && !cmp(gain,'gte',before))) return false;\n        release(); lastReset=lastArmageddon=Date.now(); call(P,'armageddon',true);\n        if(!cmp(P.cel.remnants,'gt',before)) throw Error('Armageddon gain not confirmed');\n        return true;\n    }\n    const commonEC=[11,21,22,31,32,33,41,42,51,61,62];\n    function ecTree(id) {\n        const path=id===11?[71,81,91,101]:[73,83,93,103];\n        const pace=id===6||id===11?[121,131,141]:id===12?[122,132,142]:[123,133,143];\n        const tail=id===11?[191,192,193,211,212,213,214,222,223,225,228,231,233]:id===12?[191,192,193,211,212,213,214,222,224,226,228,232,234]:[191,192,193,201,211,212,213,214,222,224,225,228,232,234];\n        return [...commonEC,...path,111,...pace,151,161,162,171,181,...tail];\n    }\n    function buyECStudies(id) {\n        const T=w.TimeStudy,ecStudy=T.eternityChallenge(id);\n        // Reserve its TT cost by buying only legal affordable prerequisites.\n        for(const sid of ecTree(id)) {\n            const t=T(sid);\n            if(t?.isBought===false && t.canBeBought===true && t.isAffordable===true &&\n                cmp(w.Currency.timeTheorems.value,'gte',dec(t.cost).plus(ecStudy.cost))) call(t,'purchase',true);\n            if(ecStudy.canBeBought===true && ![4,11,12].includes(id)) break;\n        }\n    }\n    const EC_ORDER=[1,2,3,5,7,9,10,12,6,8,4,11];\n    function ecDone(id){return typeof w.EternityChallenge==='function'&&w.EternityChallenge(id)?.isFullyCompleted===true;}\n    function beforeEC11Done(){return EC_ORDER.filter(id=>id!==11).every(ecDone);}\n    function allECComplete(){return EC_ORDER.every(ecDone);}\n    function setNativeAuto(value){\n        const p=w.player,r=p?.reality;if(typeof r?.autoEC!=='boolean')return;\n        if(r.autoEC!==value){if(!nativeAutoOriginal)nativeAutoOriginal={player:p,reality:r,value:r.autoEC,applied:value};\n            nativeAutoOriginal.applied=value;r.autoEC=value;}\n    }\n    function enforceECOrder(){if(!ecDone(12)&&!ecDone(11))setNativeAuto(false);}\n    function nativeAutoEC() {\n        const p=w.player,P=w.Pelle;\n        const allowed=P.isDisabled('autoec')===false || w.PellePerkUpgrade?.perkPEC1?.canBeApplied===true;\n        if(!ecDone(12)&&!ecDone(11)){enforceECOrder();return false;}\n        if(!allowed || typeof p.reality?.autoEC!=='boolean') return false;\n        setNativeAuto(true);\n        const n=w.EternityChallenges?.completions;\n        if(!Number.isFinite(n)) return false;\n        if(n!==autoECSeen) { autoECSeen=n; autoECAt=Date.now(); }\n        const interval=w.EternityChallenges?.autoComplete?.interval;\n        // Do not wait indefinitely for native auto-EC, or enter a restricted EC while it is on.\n        if(n>=60) return true;\n        return Number.isFinite(interval) && interval<=60000 && Date.now()-autoECAt<Math.max(10000,interval*2);\n    }\n    function tryEC() {\n        if(!resetAllowed() || typeof w.EternityChallenge!=='function' || typeof w.TimeStudy?.eternityChallenge!=='function') return false;\n        if(allECComplete())return false;\n        const total=w.TimeTheorems.totalPurchased(), ids=EC_ORDER.filter(id=>![11,12].includes(id)||cmp(total,'gte',12900));\n        const unlocked=w.player.challenge.eternity.unlocked;\n        if(unlocked===11 && !beforeEC11Done() && w.Player.canEternity===true) {\n            const old=w.player.respec; w.player.respec=true; lastReset=Date.now();\n            try { if(call(w,'eternity',false,true)!==true) w.player.respec=old; } catch(e) {w.player.respec=old;throw e;}\n            return true;\n        }\n        if(unlocked && ecDone(unlocked) && w.Player.canEternity===true){const old=w.player.respec;w.player.respec=true;lastReset=Date.now();try{if(call(w,'eternity',false,true)!==true)w.player.respec=old;}catch(e){w.player.respec=old;throw e;}return true;}\n        if(unlocked && !ids.includes(unlocked)) return false;\n        for(const id of unlocked?[unlocked]:ids) {\n            const ec=w.EternityChallenge(id),t=w.TimeStudy.eternityChallenge(id);\n            if(ec.isFullyCompleted || (retryEC.get(id)??-Infinity)>Date.now()) continue;\n            if(id===11 && !beforeEC11Done()) continue;\n            // Avoid repeated respecs before the native secondary resource requirement is met.\n            if(!unlocked && ![11,12].includes(id) && t.isEntryGoalMet===false && w.Perk?.studyECRequirement?.isBought!==true)continue;\n            // A legal reset refunds incompatible paths; do not directly modify study records.\n            const incompatible=(id===11&&(w.TimeStudy(72).isBought||w.TimeStudy(73).isBought)) || (id===12&&(w.TimeStudy(71).isBought||w.TimeStudy(72).isBought)) || (id===6&&!w.TimeStudy(121).isBought&&(w.TimeStudy(122).isBought||w.TimeStudy(123).isBought)) || ([4,8].includes(id)&&!w.TimeStudy(123).isBought&&(w.TimeStudy(121).isBought||w.TimeStudy(122).isBought));\n            if(incompatible) {\n                if(w.Player.canEternity===true && !unlocked) {\n                    const old=w.player.respec; w.player.respec=true; lastReset=Date.now();\n                    try { if(call(w,'eternity',false,true)!==true) w.player.respec=old; } catch(e) {w.player.respec=old;throw e;}\n                    return true;\n                }\n                continue;\n            }\n            if(!unlocked || id===4) buyECStudies(id);\n            // TS181 generates real IP without a Crunch, including the final EC4 zero-infinity restriction.\n            if(id===4 && w.TimeStudy(181)?.isBought!==true)continue;\n            if(!t.isBought && t.canBeBought===true) call(t,'purchase',true);\n            if(ec.isUnlocked===true) {\n                phase3Rifts(true);\n                lastReset=Date.now(); const before=ec.completions;\n                if(call(ec,'start',true)===true && ec.isRunning===true) { ownedEC={id,before,at:Date.now(),autoEC:w.player.reality?.autoEC}; if(typeof w.player.reality?.autoEC==='boolean') w.player.reality.autoEC=false; return true; }\n                retryEC.set(id,Date.now()+60000);\n            }\n        }\n        return false;\n    }\n    function clearOwnedEC() {\n        stopECHelper();\n        if(ownedEC && typeof ownedEC.autoEC==='boolean' && w.player?.reality?.autoEC===false) w.player.reality.autoEC=ownedEC.autoEC;\n        ownedEC=null;\n        if(enabled&&w.Pelle?.isDoomed===true)enforceECOrder();\n    }\n    function ownedECTick() {\n        if(!ownedEC) return false;\n        const {id,before,at}=ownedEC,ec=w.EternityChallenge(id);\n        if(!ec.isRunning) { if(ec.completions<=before){perf2.note('ec_unconfirmed_exit',{id,before,after:ec.completions});retryEC.set(id,Date.now()+120000);}else perf2.note('ec_completion_observed',{id,before,after:ec.completions}); clearOwnedEC(); return false; }\n        phase3Rifts(true);\n        if(id===4 && w.TimeStudy(181)?.isBought!==true)buyECStudies(4);\n        const assisted=ec.canBeCompleted!==true && startECHelper(ec);\n        panel('\uc2a4\ud15d 2 \u00b7 EC'+id+' '+ec.completions+'/5'+(id===4?' \u00b7 TS181 \uc790\ub3d9 IP':assisted?' \u00b7 \uc624\ud1a0\uba54\uc774\ud130':''));\n        if(ec.canBeCompleted===true && w.Player.canEternity===true) {\n            // Direct fallback is authoritative when already eligible, including EC12's time limit.\n            stopECHelper(); lastReset=Date.now(); call(w,'eternity',false,true);\n            if(ec.completions<=before) throw Error('EC completion not confirmed');\n            perf2.note('ec_completion_observed',{id,before,after:ec.completions});clearOwnedEC(); return true;\n        }\n        if(Date.now()-at>=(id===12?1200000:90000)) { perf2.note('ec_timeout',{id,before});stopECHelper(); call(ec,'exit',false); retryEC.set(id,Date.now()+120000); clearOwnedEC(); lastReset=Date.now(); return true; }\n        if(Date.now()-lastBuy>=BUY_GAP) { lastBuy=Date.now(); unlockBreak(); upgrades(); replicantiGrowth(); eternityGrowth(); }\n        if(w.Player.canCrunch===true) { const gain=call(w,'gainedInfinityPoints');\n            const target=ec.currentGoal!=null && cmp(gain,'gte',ec.currentGoal);\n            // Native helper checks the exact goal in the game loop; external crunches remain a fallback.\n            const ec4Safe=id!==4||(w.TimeStudy(181)?.isBought!==true && ec.completions<4 && target && typeof w.gainedInfinities==='function' && w.Currency.infinities?.value!=null && typeof ec.config?.restriction==='function' && cmp(dec(w.Currency.infinities.value).plus(call(w,'gainedInfinities').round()),'lte',ec.config.restriction(ec.completions)));\n            if(ec4Safe && ((target && id===12 && Date.now()-lastReset>=TICK) || (resetAllowed() && (target || cmp(gain,'gte',dec(w.Currency.infinityPoints.value).times(2)))))) {\n                lastReset=Date.now(); call(w,'bigCrunchResetRequest',true);\n            }\n        }\n        dimensions(); return true;\n    }\n    function resumeRestrictedEC() {\n        const id=w.player.challenge?.eternity?.current;\n        if(![4,6,8,11,12].includes(id) || ownedEC || !phase2Ready()) return false;\n        const ec=w.EternityChallenge(id);\n        if(ec.isRunning!==true) return false;\n        // Even an eligible EC11 is deferred until all eleven other challenges are complete.\n        if(id===11 && !beforeEC11Done()) {\n            stopECHelper(); call(ec,'exit',false); lastReset=Date.now();\n            if(ec.isRunning) throw Error('EC11 exit not confirmed');\n            return true;\n        }\n        stopECHelper();\n        ownedEC={id,before:ec.completions,at:Date.now(),autoEC:w.player.reality?.autoEC};\n        if(typeof w.player.reality?.autoEC==='boolean') w.player.reality.autoEC=false;\n        return false;\n    }\n    function phase3Tick() {\n        if(ownedECTick()) return;\n        if(dilationReady() && allECComplete()) { enterDilation(); return; }\n        phase3Progress();\n        if(Date.now()-lastBuy>=BUY_GAP) {\n            lastBuy=Date.now(); shop(); unlockBreak(); upgrades(); replicantiGrowth(); eternityGrowth(); theoremBatch();\n            const d=w.TimeStudy.dilation;\n            if(allECComplete() && d.isBought!==true && d.canBeBought===true) call(d,'purchase',true);\n            if(dilationReady() && allECComplete()) { enterDilation(); return; }\n            if(armageddonForDilation()) return;\n            nativeAutoEC();\n            if(!allECComplete() && tryEC()) return;\n            const preparingRestrictedEC=!allECComplete() && cmp(w.TimeTheorems.totalPurchased(),'gte',12900);\n            if(!preparingRestrictedEC) { studyBatch();\n            for(const id of [71,81,91,101,72,82,92,102,121,122,131,132,141,142,221,223,226,227,231,233]) { const t=w.TimeStudy(id); if(t?.isBought===false&&t.canBeBought===true&&t.isAffordable===true) call(t,'purchase',true); } }\n        }\n        phase3Rifts(); glyphs();\n        if(w.Player.canEternity===true && resetAllowed()) {\n            const gain=call(w,'gainedEternityPoints'),ep=w.Currency.eternityPoints.value;\n            if(cmp(gain,'gte',dec(ep).times(2)) || (Date.now()-lastReset>=10000 && cmp(gain,'gte',1))) { lastReset=Date.now(); call(w,'eternity',false,true); return; }\n        }\n        if(w.Player.canCrunch===true && resetAllowed()) {\n            const gain=call(w,'gainedInfinityPoints'),ip=w.Currency.infinityPoints.value;\n            if(cmp(gain,'gte',dec(ip).times(2)) || (Date.now()-lastReset>=8000 && cmp(gain,'gte',1))) { crunch(); return; }\n        }\n        dimensions();\n    }\n    // Phase 4: Dilation -> native Galaxy Generator unlock. No direct resource/record writes.\n    let lastDilationEntry=-Infinity, lastThreshold=-Infinity, lastGeneratorClick=-Infinity;\n    function enterDilation() {\n        if(w.player.dilation?.active===true || !dilationReady() || (!w.PelleStrikes.dilation?.hasStrike&&!allECComplete()) ||\n            w.player.challenge?.eternity?.current || w.player.challenge?.normal?.current || w.player.challenge?.infinity?.current ||\n            otherAutomatorActive() || !resetAllowed() || Date.now()-lastDilationEntry<3000) return false;\n        // First strike 5 resets EP; buy permanent retention upgrades before entry when affordable.\n        clearOwnedEC(); release(); holdOff(w.Autobuyer.bigCrunch); holdOff(w.Autobuyer.eternity);\n        shop();\n        lastDilationEntry=lastReset=Date.now();\n        call(w,'startDilatedEternity',true);\n        if(w.player.dilation?.active!==true || w.PelleStrikes.dilation?.hasStrike!==true) throw Error('Dilation entry not confirmed');\n        panel('\uc2a4\ud15d 2 \u00b7 \uc2dc\uac04 \ud33d\ucc3d \uc9c4\uc785'); return true;\n    }\n    function dilationPurchases() {\n        const U=w.DilationUpgrade, C=w.Currency.dilatedTime;\n        if(!U || !C || typeof w.buyDilationUpgrade!=='function') throw Error('Dilation upgrade API unavailable');\n        // IDs 14/15 are SetPurchasableMechanicState, not rebuyables. The native bulk\n        // function only recognizes IDs 4\u201310 as one-time, and throws on numeric costs for 14/15.\n        for(const k of ['doubleGalaxies','tdMultReplicanti','ndMultDT','ipMultDT','timeStudySplit','dilationPenalty','ttGenerator','galaxyThresholdPelle','flatDilationMult']) {\n            faultStage='\ud33d\ucc3d \uc77c\ud68c\uc131 \uad6c\ub9e4 '+k;\n            const u=U[k];\n            if(!u || u.isBought===true || u.isAvailableForPurchase===false || (u.config?.pelleOnly===true && w.Pelle?.isDoomed!==true)) continue;\n            if(u.canBeBought===true) {\n                if(u.config?.rebuyable===true) throw Error('Unexpected rebuyable: '+k);\n                const result=call(u,'purchase');\n                if(result===true && u.isBought!==true) throw Error('Dilation purchase not confirmed: '+k);\n            }\n        }\n        for(const k of ['dtGain','tachyonGain','dtGainPelle','galaxyMultiplier','tickspeedPower']) {\n            faultStage='\ud33d\ucc3d \ubc18\ubcf5 \uad6c\ub9e4 '+k;\n            if(k==='tachyonGain' && w.PelleDestructionUpgrade?.x3TPUpgrade?.canBeApplied!==true) continue;\n            const u=U[k]; if(!u || u.canBeBought!==true) continue;\n            if(u.config?.rebuyable===false || ![1,3,11,12,13].includes(u.id)) throw Error('Unexpected dilation rebuyable ID: '+k);\n            // Game may apply native bulk/scaling rules; bounded requests, never direct currency writes.\n            for(let n=0;n<3 && u.canBeBought===true;n++) {\n                const before=u.boughtAmount;\n                if(call(w,'buyDilationUpgrade',u.id,32)!==true || u.boughtAmount===before) break;\n            }\n        }\n        faultStage='\ud33d\ucc3d \uc740\ud558 \uc694\uad6c\ub7c9 \uad6c\ub9e4';\n        const t=U.galaxyThreshold;\n        // This upgrade resets tachyon galaxies and often DT. Preserve a reserve and don't spam it.\n        if(t?.canBeBought===true && Date.now()-lastThreshold>=10000 && cmp(C.value,'gte',dec(t.cost).times(10)) &&\n            !w.PelleRifts.paradox.isActive) {\n            lastThreshold=Date.now(); call(w,'buyDilationUpgrade',t.id,1);\n        }\n    }\n    function phase4Rifts() {\n        const R=w.PelleRifts, C=w.Currency;\n        if(!Array.isArray(R?.all) || !R.paradox || !R.recursion) throw Error('Dilation rift API unavailable');\n        const dp=R.decay.percentage, cp=R.chaos.percentage;\n        if(!Number.isFinite(dp)||!Number.isFinite(cp)) throw Error('Rift progress unavailable');\n        // Save enough DT to bootstrap upgrades before activating the DT drain.\n        const dtReady=cmp(C.tachyonParticles.value,'gt',0) && cmp(C.dilatedTime.value,'gte','1e6') &&\n            (w.DilationUpgrade?.dtGain?.boughtAmount??0)>0;\n        const want={vacuum:cmp(C.infinityPoints.value,'gte','1e20'),decay:w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1),\n            chaos:dp>=0.2 || (R.chaos.isActive&&dp>0.10),recursion:cmp(C.eternityPoints.value,'gte','1e20'),paradox:dtReady};\n        const order=cp<0.09?['decay','chaos','recursion','paradox','vacuum']:\n            ['recursion','paradox','vacuum','decay','chaos'];\n        const chosen=order.filter(k=>want[k] && !R[k].isMaxed && R[k].canBeApplied===true).slice(0,2);\n        for(const k of order) if(!chosen.includes(k)) fillRift(R[k],false);\n        for(const k of chosen) fillRift(R[k],true);\n    }\n    function generatorReady() {\n        return w.player.dilation?.active===true && w.PelleStrikes.dilation?.hasStrike===true &&\n            w.PelleRifts.recursion?.milestones?.[2]?.canBeApplied===true;\n    }\n    function tryGeneratorUnlock() {\n        if(w.Pelle.hasGalaxyGenerator===true) return true;\n        if(!generatorReady() || Date.now()-lastGeneratorClick<5000) return false;\n        lastGeneratorClick=Date.now();\n        // Verified Korean PelleGalaxyGeneratorPanel.vue native unlock button (not the sacrifice button).\n        const buttons=Array.from(document.querySelectorAll?.('button.c-generator-unlock-button')??[]).filter(b=>!b.disabled && b.getAttribute('aria-disabled')!=='true' && b.getClientRects().length && b.textContent.trim().replace(/\\s+/g,' ')==='\uc740\ud558 \uc0dd\uc131\uae30 \ud574\uae08');\n        if(buttons.length===1) buttons[0].click();\n        else if(buttons.length===0 && typeof w.Tab?.celestials?.pelle?.show==='function') w.Tab.celestials.pelle.show();\n        return w.Pelle.hasGalaxyGenerator===true;\n    }\n    function phase4Tick() {\n        if(w.Pelle.hasGalaxyGenerator===true) return;\n        if(w.player.dilation?.active!==true || w.PelleStrikes.dilation?.hasStrike!==true) return;\n        const R=w.PelleRifts,C=w.Currency;\n        if(!C?.tachyonParticles || !C.dilatedTime || !R?.recursion || !R.paradox) throw Error('Dilation state unavailable');\n        // Already completed ECs are not revisited; no Armageddon during this checkpoint.\n        if(tryGeneratorUnlock()) return;\n        if(Date.now()-lastBuy>=BUY_GAP) {\n            lastBuy=Date.now(); shop(); unlockBreak(); upgrades(); replicantiGrowth();\n            eternityGrowth(8); theoremBatch(); studyBatch(); dilationPurchases();\n        }\n        // Preserve IPR; add D/T only if empty slots exist.\n        glyphs(['dilation','time','infinity','power','replication']);\n        phase4Rifts();\n        if(w.Pelle.hasGalaxyGenerator===true) return;\n        const tp=C.tachyonParticles.value,dt=C.dilatedTime.value;\n        if(w.Player.canEternity===true && resetAllowed()) {\n            const pending=call(w,'getTachyonGain',true), ep=call(w,'gainedEternityPoints');\n            const tpWorth=cmp(pending,'gt',0) && (!cmp(tp,'gt',0) || cmp(pending,'gte',dec(tp).times(0.1)));\n            if(tpWorth || cmp(ep,'gte',dec(C.eternityPoints.value).times(2)) || (Date.now()-lastReset>=10000&&cmp(ep,'gte',1))) {\n                lastReset=Date.now(); call(w,'eternity',false,true); return;\n            }\n        }\n        if(w.Player.canCrunch===true && resetAllowed()) {\n            const gain=call(w,'gainedInfinityPoints');\n            if(cmp(gain,'gte',dec(C.infinityPoints.value).times(2)) || (Date.now()-lastReset>=8000&&cmp(gain,'gte',1))) { crunch(); return; }\n        }\n        dimensions();\n        if(generatorReady()) panel('\uc2a4\ud15d 2 \u00b7 \uc740\ud558 \uc0dd\uc131\uae30 \ud574\uae08 \ud655\uc778 \ub300\uae30');\n        else if(!cmp(tp,'gt',0)) panel('\uc2a4\ud15d 2 \u00b7 \ud0c0\ud0a4\uc628 \uc785\uc790 \ud655\ubcf4 \uc911');\n        else panel('\uc2a4\ud15d 2 \u00b7 \uc740\ud558 \uc0dd\uc131\uae30 \uc900\ube44 \u00b7 \uade0\uc5f4 4 '+(100*Math.max(0,Math.min(1,R.recursion.percentage))).toFixed(1)+'%');\n    }\n\n    // Phase 5: native Galaxy Generator purchases, cap sacrifice and automatic recovery.\n    // Only the six upgrades visible at the user's Endgame/Divinity tier are considered.\n    const GG_KEYS=['additive','multiplicative','antimatterMult','IPMult','EPMult','RSMult'];\n    let faultStage='\uc0c1\ud0dc \ud655\uc778';\n    function stage(name, fn) {\n        faultStage=name;\n        return fn();\n    }\n    function faultText(e) {\n        const message=String(e?.message??e??'Unknown error').replace(/\\s+/g,' ').slice(0,160);\n        return '\uc2a4\ud15d 2 \u00b7 \uac80\uc99d \uc911\uc9c0 \u00b7 '+faultStage+' \u00b7 '+message;\n    }\n    function generatorState() {\n        const G=w.GalaxyGenerator, U=w.GalaxyGeneratorUpgrades, R=w.PelleRifts;\n        const state=w.player?.celestials?.pelle?.galaxyGenerator;\n        if(!G || !U || !Array.isArray(R?.all) || !Array.isArray(G.generationCaps) ||\n            G.generationCaps.length!==5 || !Number.isInteger(state?.phase) ||\n            state.phase<0 || state.phase>G.generationCaps.length ||\n            typeof G.isCapped!=='boolean' || typeof G.sacrificeActive!=='boolean') throw Error('Galaxy Generator API unavailable');\n        return {G,U,R,phase:state.phase,total:G.generationCaps.length};\n    }\n    function generatorPurchases(U) {\n        for(const k of GG_KEYS) {\n            if(k==='RSMult' && !supplementalRSAllowed(w,w.player)) continue;\n            faultStage='\uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4 '+k;\n            const u=U[k];\n            if(!u) throw Error('Generator upgrade unavailable: '+k);\n            // Native locked/capped upgrades are normal. Do not evaluate currency or cost for those.\n            if(u.isAvailableForPurchase===false || u.isCapped===true) continue;\n            if(typeof u.canBeBought!=='boolean') throw Error('Generator affordability unavailable: '+k);\n            if(!u.canBeBought) continue;\n            if(!u.currency || !Number.isSafeInteger(u.boughtAmount) || u.boughtAmount<0) throw Error('Generator upgrade state invalid: '+k);\n            for(let n=0;n<8 && u.canBeBought;n++) {\n                const before=u.boughtAmount;\n                // Use native Decimal currency comparison when available. Preserve the existing reserve.\n                if(!(k==='additive' && before===0)) {\n                    const reserve=dec(u.cost).times(k==='RSMult'?100:2);\n                    const affordable=typeof u.currency.gte==='function'?u.currency.gte(reserve):cmp(u.currency.value,'gte',reserve);\n                    if(typeof affordable!=='boolean') throw Error('Generator reserve check invalid: '+k);\n                    if(!affordable) break;\n                }\n                const result=call(u,'purchase',false), after=u.boughtAmount;\n                // Native false without a state change means the purchase was declined, not a corrupt save.\n                if(result===false && after===before) break;\n                if(result!==true || after!==before+1) throw Error('Generator purchase not confirmed: '+k);\n            }\n        }\n    }\n    function generatorRifts(R) {\n        const dp=R.decay.percentage, cp=R.chaos.percentage;\n        if(!Number.isFinite(dp)||!Number.isFinite(cp)) throw Error('Rift progress unavailable');\n        const C=w.Currency;\n        const ready={\n            vacuum:cmp(C.infinityPoints.value,'gte','1e20'),\n            decay:w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1),\n            chaos:dp>=0.2 || (R.chaos.isActive && dp>0.10),\n            recursion:cmp(C.eternityPoints.value,'gte','1e20'),\n            paradox:cmp(C.tachyonParticles.value,'gt',0) && cmp(C.dilatedTime.value,'gte','1e6') &&\n                (w.DilationUpgrade?.dtGain?.boughtAmount??0)>0\n        };\n        const order=cp<0.15?['decay','chaos','paradox','vacuum','recursion']:\n            ['paradox','decay','chaos','vacuum','recursion'];\n        // Do not drain currency into a rift whose effect is already being sacrificed.\n        const chosen=order.filter(k=>ready[k] && R[k].reducedTo>=1 && !R[k].isMaxed &&\n            R[k].canBeApplied===true).slice(0,2);\n        for(const k of order) if(!chosen.includes(k)) fillRift(R[k],false);\n        for(const k of chosen) fillRift(R[k],true);\n    }\n    function generatorSacrifice(G,R) {\n        if(!G.capRift || !G.isCapped || G.sacrificeActive) return false;\n        // Native vacuum sacrifice may unequip glyphs. Do not initiate if inventory cannot hold them.\n        if(G.capRift===R.vacuum) {\n            const glyph=w.Glyphs;\n            if(!Array.isArray(glyph?.active)) throw Error('Glyph inventory API unavailable');\n            const count=glyph.active.filter(Boolean).length;\n            if(count && (!Number.isFinite(glyph.freeInventorySpace) || glyph.freeInventorySpace<count)) {\n                panel('\uc2a4\ud15d 2 \u00b7 \uae00\ub9ac\ud504 \ube48 \uacf5\uac04 \ud655\ubcf4 \ud544\uc694'); return false;\n            }\n        }\n        call(G,'startSacrifice');\n        if(!G.sacrificeActive) throw Error('Galaxy sacrifice not confirmed');\n        return true;\n    }\n    function generatorRecoveryDone(R) {\n        return R.all.every(r=>typeof r.reducedTo==='number' && r.reducedTo>=2);\n    }\n    // AD v4.3.5: conservative shard-funded generator reset decision, using native cost/effect/forecast.\n    function planGeneratorArmageddon(G,U,phase,total) {\n        const P=w.Pelle,C=w.Currency,A=w.PelleUpgrade;\n        if(phase<2 || phase>=total || G.sacrificeActive || G.isCapped || P.canArmageddon!==true ||\n            !resetAllowed() || Date.now()-lastArmageddon<90000 || w.isEndgameAvailable()!==false ||\n            w.EndgameMilestone?.fasterGalaxies?.isReached!==true || w.player.dilation?.active!==true ||\n            w.player.challenge?.eternity?.current || !['timeStudiesNoReset','keepEternityChallenges','dilationUpgradesNoReset','tachyonParticlesNoReset'].every(k=>A[k]?.canBeApplied===true)) return null;\n        const u=U.RSMult;\n        if(!u || u.isAvailableForPurchase===false || u.isCapped===true || !Number.isSafeInteger(u.boughtAmount) || u.boughtAmount<0 ||\n            typeof u.config?.cost!=='function' || typeof u.config?.effect!=='function') return null;\n        const current=dec(P.realityShardGainPerSecond), next=dec(P.nextRealityShardGain), balance=dec(C.realityShards.value);\n        if(!cmp(next,'gt',0) || !cmp(next,'gte',current.times(1e6)) || !cmp(P.remnantsGain,'gt',0)) return null;\n        const cap=dec(G.generationCaps[total-1].cap), remaining=cap.sub(G.generatedGalaxies), rate=dec(G.gainPerSecond);\n        if(!cmp(remaining,'gt',0)||!cmp(rate,'gt',0)) return null;\n        const beforeSec=remaining.div(rate).toNumber();\n        if(!Number.isFinite(beforeSec)||beforeSec<=45) return null;\n        const currentCapSec=dec(G.generationCaps[phase].cap).sub(G.generatedGalaxies).div(rate).toNumber();\n        if(!Number.isFinite(currentCapSec)||currentCapSec<=2) return null;\n        // Forecast only what can be purchased within 5s, with the shard-specific 100x reserve.\n        // Ignore any retained balance after reset to avoid overestimating the benefit.\n        function countAffordable(funds) {\n            let n=0;\n            for(;n<8;n++) {\n                const cost=dec(u.cost??u.config.cost(u.boughtAmount)).times(dec('1e'+(10*n)));\n                if(!cmp(cost,'gt',0)||!cmp(funds,'gte',cost.times(100))) break;\n                funds=funds.sub(cost);\n            }\n            return n;\n        }\n        const nowBuys=countAffordable(balance.plus(current.times(5))), afterBuys=countAffordable(next.times(5));\n        if(afterBuys<=nowBuys) return null;\n        const mult=dec(u.config.effect(u.boughtAmount+afterBuys)).div(u.config.effect(u.boughtAmount+nowBuys)).toNumber();\n        if(!Number.isFinite(mult)||mult<=1) return null;\n        const estimatedSaved=beforeSec-beforeSec/mult-35;\n        return estimatedSaved>10?{beforeSec,estimatedSaved,nowBuys,afterBuys,mult}:null;\n    }\n    function tryGeneratorArmageddon(G,U,phase,total) {\n        let plan;\n        try { plan=planGeneratorArmageddon(G,U,phase,total); } catch(e) { return false; }\n        if(!plan) return false;\n        const P=w.Pelle, before=dec(P.cel.remnants);\n        perf2.decision('GG \uc544\ub9c8\uac9f\ub3c8 \uc608\uc0c1 \uc21c\uc808\uc57d '+Math.round(plan.estimatedSaved)+'\ucd08 / RS '+plan.afterBuys+'\ud68c');\n        release(); lastReset=lastArmageddon=Date.now();\n        call(P,'armageddon',true);\n        if(!cmp(P.cel.remnants,'gt',before)) throw Error('Generator Armageddon gain not confirmed');\n        panel('\uc2a4\ud15d 2 \u00b7 \uc740\ud558 \uc0dd\uc131\uae30 \ud604\uc2e4 \ud30c\ud3b8 \uac00\uc18d');\n        return true;\n    }\n    let earlyShardForecastCycle=null;\n    function phase5Tick() {\n        const shardRecovery=arguments[0]===true;\n        const {G,U,R,phase,total}=stage('\uc740\ud558 \uc0dd\uc131\uae30 \uc0c1\ud0dc',generatorState);\n        perf2.mark('generator_phase_'+phase);\n        perf2.diagnostic('GG_'+phase,()=>({generated:String(G.generatedGalaxies),balance:String(G.galaxies),cap:String(G.generationCap),rate:String(G.gainPerSecond),sacrifice:G.sacrificeActive,AM:String(w.player.antimatter),TP:String(w.player.dilation?.tachyonParticles),EP:String(w.player.eternityPoints)}));\n        if(w.player.dilation?.active!==true) {\n            if(!enterDilation()){release(); panel('\uc2a4\ud15d 2 \u00b7 \uc2dc\uac04 \ud33d\ucc3d \uc7ac\uc9c4\uc785 \uc870\uac74 \ub300\uae30');}\n            return;\n        }\n        holdOff(w.Autobuyer.bigCrunch); holdOff(w.Autobuyer.eternity);\n        activateContinuum(w.Laitela);\n        // Sacrifice animation is driven by the game; do not restart it or spend currencies during it.\n        if(G.sacrificeActive) {\n            for(const r of [...ownedRifts]) fillRift(r,false);\n            panel('\uc2a4\ud15d 2 \u00b7 \uade0\uc5f4 \ud76c\uc0dd '+(phase+1)+'/'+total); return;\n        }\n        if(phase<total && G.isCapped) {\n            if(stage('\uade0\uc5f4 \ud76c\uc0dd '+(phase+1),()=>generatorSacrifice(G,R))) panel('\uc2a4\ud15d 2 \u00b7 \uade0\uc5f4 \ud76c\uc0dd '+(phase+1)+'/'+total);\n            return;\n        }\n        // Observe the pre-reward opportunity without changing the existing reset policy.\n        if(!shardRecovery&&earlyShardForecastCycle!==cycle){const forecast=lateShardForecast(w,w.player,'early');if(forecast){earlyShardForecastCycle=cycle;record('generator_early_shard_forecast',forecast);}}\n        if(!shardRecovery&&stage('\ud604\uc2e4 \ud30c\ud3b8 \uac00\uc18d \uac80\ud1a0',()=>supplementalRSAllowed(w,w.player)&&tryGeneratorArmageddon(G,U,phase,total))) return;\n        if(Date.now()-lastBuy>=BUY_GAP) {\n            lastBuy=Date.now();\n            // Bootstrap generation even if the next reset or shop purchase would reduce ordinary galaxies.\n            stage('\ud14c\uc11c\ub799\ud2b8 \ucd94\uac00 \uad6c\ub9e4',()=>{const n=supplementalTesseracts(w,w.player);if(n)record('generator_tesseracts',{count:n,total:w.Tesseracts.bought});});\n            stage('\uc740\ud558 \uc0dd\uc131\uae30 \uad6c\ub9e4',()=>generatorPurchases(U));\n            stage('\ud3a0\ub808 \uc0c1\uc810',shop); stage('\ubb34\ud55c \ub3cc\ud30c',unlockBreak);\n            stage('\ubb34\ud55c \uc5c5\uadf8\ub808\uc774\ub4dc',upgrades); stage('\ubcf5\uc81c\uc790\u00b7\ubb34\ud55c \ucc28\uc6d0',replicantiGrowth);\n            stage('\uc2dc\uac04 \ucc28\uc6d0',()=>eternityGrowth(8)); stage('\uc2dc\uac04 \uc815\ub9ac',theoremBatch);\n            stage('\uc2dc\uac04 \uc5f0\uad6c',studyBatch); stage('\ud33d\ucc3d \uc5c5\uadf8\ub808\uc774\ub4dc',dilationPurchases);\n        }\n        stage('\uae00\ub9ac\ud504',()=>glyphs(['dilation','time','infinity','power','replication']));\n        if(!shardRecovery)stage('\uade0\uc5f4 \ucda9\uc804',()=>generatorRifts(R));\n        faultStage='\ud0c0\ud0a4\uc628\u00b7\uc601\uc6d0';\n        const C=w.Currency,tp=C.tachyonParticles.value;\n        if(w.Player.canEternity===true && resetAllowed()) {\n            const pending=call(w,'getTachyonGain',true), ep=call(w,'gainedEternityPoints');\n            const tpWorth=cmp(pending,'gt',0) && (!cmp(tp,'gt',0) || cmp(pending,'gte',dec(tp).times(0.1)));\n            const epWorth=!tpWorth&&cmp(ep,'gte',dec(C.eternityPoints.value).times(2));\n            if(tpWorth || epWorth || (Date.now()-lastReset>=10000 && cmp(ep,'gte',1))) {\n                perf2.decision('GG'+phase+' \uc601\uc6d0 '+(tpWorth?'TP \uc99d\uac00':epWorth?'EP \uc99d\uac00':'\uc2dc\uac04 \uacbd\uacfc \uc18c\ub7c9 EP'));\n                lastReset=Date.now(); call(w,'eternity',false,true); return;\n            }\n        }\n        faultStage='\ube45 \ud06c\ub7f0\uce58';\n        if(w.Player.canCrunch===true && resetAllowed()) {\n            const gain=call(w,'gainedInfinityPoints');\n            const ipWorth=cmp(gain,'gte',dec(C.infinityPoints.value).times(2));\n            if(ipWorth || (Date.now()-lastReset>=8000 && cmp(gain,'gte',1))) {\n                perf2.decision('GG'+phase+' \ube45 \ud06c\ub7f0\uce58 '+(ipWorth?'IP \uc99d\uac00':'\uc2dc\uac04 \uacbd\uacfc \uc18c\ub7c9 IP'));crunch(); return;\n            }\n        }\n        stage('\ucc28\uc6d0 \uad6c\ub9e4',dimensions);\n        faultStage='\uc740\ud558 \uc0dd\uc131\uae30 \uc9c4\ud589\ub960';\n        if(phase===total) {\n            const remaining=Math.max(0,Math.min(100,100*R.all.reduce((sum,r)=>sum+Math.max(0,2-r.reducedTo),0)/(2*R.all.length)));\n            panel(generatorRecoveryDone(R)?'\uc2a4\ud15d 2 \u00b7 \uc5d4\ub4dc\uac8c\uc784 \uc870\uac74 \ud30c\ubc0d':'\uc2a4\ud15d 2 \u00b7 \uade0\uc5f4 \ubcf5\uad6c \ub0a8\uc740 \uc9c4\ud589\ub960 '+remaining.toFixed(1)+'%');\n        } else {\n            panel('\uc2a4\ud15d 2 \u00b7 \uc740\ud558 \uc0dd\uc131\uae30 \uc0c1\ud55c '+phase+'/'+total);\n        }\n    }\n\n    function tick() {\n        try {\n            faultStage='\uc0c1\ud0dc \ud655\uc778';\n            const p=w.player,P=w.Pelle,S=w.PelleStrikes,U=w.PelleUpgrade,L=w.Laitela;\n            if(!p){panel('');return;}\n            const key=[p.records?.gameCreatedTime,p.records?.fullGameCompletions,p.endgames].map(String).join(':');\n            if(cycle!==key||activePlayer!==p||(wasDoomed&&P?.isDoomed===false)) resetCycle(p,key);\n            if(!wasDoomed&&P?.isDoomed===true)perf2.mark('pelle_entry_confirmed',{observed:true});\n            wasDoomed=P?.isDoomed===true;\n            if(P?.isDoomed!==true) {\n                if(ownedEC||ecHelper||held.size||ownedRifts.size||nativeAutoOriginal||continuumOriginal){clearOwnedEC();release();releaseModeSettings();}\n                if(fault)return;\n                if(doomAttempted){panel('\uc2a4\ud15d 2 \u00b7 \ud3a0\ub808 \uc9c4\uc785 \uc2e4\ud328 \u00b7 \uc624\ub958 \uc7ac\uc2dc\ub3c4 \ud544\uc694');return;}\n                if(tryDoomEntry())return;\n                panel('\uc2a4\ud15d 2 \u00b7 \ud3a0\ub808 \uc9c4\uc785 \ub300\uae30');return;\n            }\n            if(fault) return;\n            if(typeof w.isEndgameAvailable!=='function') { panel('\uc2a4\ud15d 2 \u00b7 \u2014%'); return; }\n            if(blocked(p)) { clearOwnedEC(); release(); releaseModeSettings(); panel('\uc2a4\ud15d 2 \u00b7 \u2014%'); return; }\n            const recovery=shardRecoveryState(w,p,Date.now());\n            if(recovery&&!recovery.done){\n                clearOwnedEC();release(true);const A=w.Autobuyer;holdOff(A?.bigCrunch);holdOff(A?.eternity);holdOff(A?.dimboost);holdOff(A?.dimBoost);holdOff(A?.galaxy);\n                phase5Tick(true);panel('\uc2a4\ud15d 2 \u00b7 \ud604\uc2e4 \ud30c\ud3b8 \uac15\ud654 \ud6c4 \ubcf4\uc0c1 \ubcf5\uad6c');return;\n            }\n            if(w.isEndgameAvailable()===true) {\n                perf2.mark('endgame_unlock_observed');\n                try{const observedAM=w.Currency?.antimatter?.value??p.antimatter;if(observedAM!=null&&cmp(observedAM,'gte',w.DC?.E9E15??'1e9000000000000000'))perf2.mark('endgame_reward_condition_observed',{check:'before_cleanup'});}catch(e){}\n                // Native unlock checks cumulative AM, but newEndgame grants rewards only for current AM >= E9E15.\n                // Stop lower resets so rewards remain available for the integrated guarded Endgame reset.\n                clearOwnedEC(); release(true);\n                const A=w.Autobuyer;\n                holdOff(A?.bigCrunch);holdOff(A?.eternity);holdOff(A?.dimboost);holdOff(A?.dimBoost);holdOff(A?.galaxy);\n                const am=w.Currency?.antimatter?.value??p.antimatter;\n                if(am==null||typeof w.Decimal!=='function'){panel('\uc2a4\ud15d 2 \u00b7 \ud604\uc7ac \ubc18\ubb3c\uc9c8 \ud655\uc778 \ub300\uae30');return;}\n                if(cmp(am,'gte',w.DC?.E9E15??'1e9000000000000000')) {\n                    perf2.mark('endgame_reward_condition_observed');\n                    if(integrated.postGrowth(w,perf2)){panel('\uc2a4\ud15d 2 \u00b7 \ucd94\uac00 \ubcf4\uc0c1 \uc131\uc7a5');return;}\n                    panel('\uc2a4\ud15d 2 \u00b7 \uc5d4\ub4dc\uac8c\uc784 \uac00\ub2a5 \u00b7 \uc790\ub3d9 \ucd08\uae30\ud654 \uc900\ube44');perf2.mark('step2_prestige_stop_confirmed');integrated.resetReady=true;return;\n                }\n                if(!w.Laitela?.continuumActive && typeof w.maxAll==='function')w.maxAll();\n                panel('\uc2a4\ud15d 2 \u00b7 \uc5d4\ub4dc\uac8c\uc784 \ubcf4\uc0c1\uc6a9 \ud604\uc7ac \ubc18\ubb3c\uc9c8 \ud655\ubcf4 \uc911');return;\n            }\n            if(!S?.infinity || !S.powerGalaxies || !S.eternity || !U || !L || !P.cel || !w.Player || !w.Autobuyer?.bigCrunch || typeof w.Decimal!=='function') { panel('\uc2a4\ud15d 2 \u00b7 \u2014%'); return; }\n            if(otherAutomatorActive()) { clearOwnedEC(); release(); panel('\uc2a4\ud15d 2 \u00b7 \uae30\uc874 \uc624\ud1a0\uba54\uc774\ud130 \uc885\ub8cc \ub300\uae30'); return; }\n            enforceECOrder();\n            if(pausedEC){\n                const e=w.EternityChallenge?.(pausedEC.id);\n                if((pausedEC.id!==11||beforeEC11Done()) && p.challenge?.eternity?.current===pausedEC.id && e?.isRunning===true && e.completions===pausedEC.before){\n                    ownedEC={id:pausedEC.id,before:e.completions,at:Date.now(),autoEC:p.reality?.autoEC};\n                    if(typeof p.reality?.autoEC==='boolean')p.reality.autoEC=false;\n                }\n                pausedEC=null;\n            }\n            if(!p.challenge?.normal?.current && !p.challenge?.infinity?.current && resumeRestrictedEC()) return;\n            if(p.challenge?.normal?.current || p.challenge?.infinity?.current || (p.challenge?.eternity?.current && ownedEC?.id!==p.challenge.eternity.current)) { release(); panel('\uc2a4\ud15d 2 \u00b7 \ub3c4\uc804 \uc885\ub8cc \ub300\uae30'); return; }\n            if(P.hasGalaxyGenerator===true) { phase5Tick(); return; }\n            if(!early.every(k=>typeof U[k]?.isBought==='boolean')) throw Error('Pelle shop API unavailable');\n            holdOff(w.Autobuyer.bigCrunch); holdOff(w.Autobuyer.eternity);\n            activateContinuum(L);\n            if (p.dilation?.active===true) { phase4Tick(); return; }\n            if (S.dilation?.hasStrike===true || (phase2Ready() && dilationReady() && allECComplete())) {\n                if (dilationReady()) enterDilation();\n                else panel('\uc2a4\ud15d 2 \u00b7 \uc2dc\uac04 \ud33d\ucc3d \uc870\uac74 \ud655\uc778 \ub300\uae30');\n                return;\n            }\n            if(phase2Ready()) { phase3Tick(); return; }\n            if(S.eternity.hasStrike===true) { phase2Tick(); return; }\n            progress();\n            if(!S.infinity.hasStrike) { if(!crunch()) dimensions(); return; }\n            if(!cmp(P.cel.remnants,'gt',0)) {\n                if(P.canArmageddon===true && cmp(P.remnantsGain,'gte',1) && resetAllowed()) {\n                    lastReset=Date.now(); call(P,'armageddon',true);\n                    if(!cmp(P.cel.remnants,'gt',0)) throw Error('First Armageddon not confirmed');\n                } else if(!crunch()) dimensions();\n                return;\n            }\n            // Never reset a second time for remnants before the requested checkpoint.\n            if(w.Player.canEternity===true && resetAllowed()) {\n                lastReset=Date.now(); call(w,'eternity',false,true);\n                if(S.eternity.hasStrike!==true) throw Error('First Eternity not confirmed');\n                return;\n            }\n            if(w.Player.canEternity===true) return; // preserve available EP/IP and wait for reset cooldown\n            if(Date.now()-lastBuy>=BUY_GAP) {\n                lastBuy=Date.now(); shop(); unlockBreak(); upgrades();\n                if(p.break) {\n                    if(w.Replicanti?.areUnlocked===false) call(w.Replicanti,'unlock',false);\n                    if(w.Replicanti?.areUnlocked===true) {\n                        for(const k of ['chance','interval','galaxies']) {\n                            const u=w.ReplicantiUpgrade?.[k];\n                            for(let n=0;n<20 && u?.canBeBought===true;n++) call(u,'purchase');\n                        }\n                    }\n                    if(Array.isArray(w.InfinityDimensions?.all)) {\n                        for(const d of w.InfinityDimensions.all) if(!d.isUnlocked) call(d,'unlock');\n                        call(w.InfinityDimensions,'buyMax');\n                    }\n                }\n            }\n            if(w.Player.canEternity===true) return;\n            const R=w.PelleRifts;\n            if(!Array.isArray(R?.all)) throw Error('Pelle rift API unavailable');\n            // Keep IP for Break and the second strike; let vacuum grow from earned IP afterwards.\n            fillRift(R.vacuum,p.break===true && S.powerGalaxies.hasStrike===true && cmp(w.Currency.infinityPoints.value,'gte','1e20'));\n            fillRift(R.decay,S.powerGalaxies.hasStrike===true && w.Replicanti?.areUnlocked===true && cmp(w.Replicanti.amount,'gt',1));\n            glyphs();\n            // Crunch only when worthwhile; avoid resetting repeatedly for negligible gains.\n            if(w.Player.canCrunch===true && resetAllowed()) {\n                const gain=call(w,'gainedInfinityPoints'),ip=w.Currency.infinityPoints.value;\n                const worthwhile=cmp(gain,'gte',dec(ip).times(2)) || (Date.now()-lastReset>=8000 && cmp(gain,'gte',1));\n                if(!p.break || worthwhile) { crunch(); return; }\n            }\n            dimensions();\n        } catch(e) {\n            fault=true;\n            const label=faultText(e);\n            console.error('[AD Step 2 v1.1] Safety stop:',faultStage,e);\n            try { clearOwnedEC(); } catch(cleanupError) { console.warn('[AD Step 2] EC cleanup',cleanupError); }\n            try { const protect=w.Pelle?.isDoomed===true&&w.isEndgameAvailable?.()===true;release(protect);if(protect){const A=w.Autobuyer;for(const b of [A?.bigCrunch,A?.eternity,A?.dimboost,A?.dimBoost,A?.galaxy])holdOff(b);}else releaseModeSettings(); } catch(cleanupError) { console.warn('[AD Step 2] cleanup',cleanupError); }\n            panel(label);\n        }\n    }\n    w[KEY]=true;\n    function measuredStep2Tick(){\n        tick();\n        try{const p=w.player;if(!p)return;\n            const label=perf2Label||'\uc0c1\ud0dc \ud655\uc778';\n            const waiting=!w.Pelle?.isDoomed||label.includes('\uae30\uc874 \uc624\ud1a0\uba54\uc774\ud130 \uc885\ub8cc \ub300\uae30')||label.includes('\ub3c4\uc804 \uc885\ub8cc \ub300\uae30')||label.includes('\u2014%')||label.includes('\uae00\ub9ac\ud504 \ube48 \uacf5\uac04 \ud655\ubcf4 \ud544\uc694');\n            const mode=fault?'fault':label.includes('\uc5d4\ub4dc\uac8c\uc784 \uac00\ub2a5')?'complete':waiting?'waiting':'active';\n            perf2.observe(p,mode,label);panel(label);\n            if(mode==='fault'&&perf2LastFault!==label){perf2LastFault=label;perf2.note('fault',{stage:faultStage,message:label});}else if(mode!=='fault')perf2LastFault='';\n        }catch(e){console.warn('[AD performance 2]',e);}\n    }\n    perf2.install();renderChoice();\n    integrated.step2={tick:measuredStep2Tick,log:perf2, fault:()=>fault?perf2Label:null, autoEntry:()=>enabled, pause(){if(ownedEC)pausedEC={id:ownedEC.id,before:ownedEC.before};clearOwnedEC();const protect=w.Pelle?.isDoomed===true&&w.isEndgameAvailable?.()===true;release(protect);if(protect){const A=w.Autobuyer;for(const b of [A?.bigCrunch,A?.eternity,A?.dimboost,A?.dimBoost,A?.galaxy])holdOff(b);}else releaseModeSettings();}, retry(){fault=false;doomAttempted=false;helperUnavailable=false;lastReset=lastBuy=-Infinity;retryEC.clear();}, detail:()=>perf2Label};\n})();\n\n// Independent recovery health signal. This reports runtime readiness, not game-strategy correctness.\nconst AD_RECOVERY_HEALTH_KEY='__AD_RECOVERY_HEALTH_V1__';\nconst AD_RECOVERY_SCRIPT_VERSION = '4.3.34';\nconst AD_RECOVERY_TRIAL_HOLD=(()=>{try{return sessionStorage.getItem('AD_RECOVERY_TRIAL_HOLD')==='1';}catch(e){return false;}})();\nconst adRecoveryStartedAt=Date.now();\nlet adRecoveryReadySamples=0;\nfunction publishRecoveryHealth(){\n try{\n  const p=game.player;\n  const ready=!!(p&&integrated.step1&&integrated.step2);\n  adRecoveryReadySamples=ready?Math.min(60,adRecoveryReadySamples+1):0;\n  const noChallenges=!!p&&!p.challenge?.normal?.current&&!p.challenge?.infinity?.current&&!p.challenge?.eternity?.current;\n  const noCelestialRuns=['Teresa','Effarig','Enslaved','V','Ra','Laitela'].every(k=>game[k]?.isRunning===false);\n  let durableResetStatus=resetJournal?.status??null;\n  try{const raw=localStorage.getItem(RESET_JOURNAL);if(raw){const saved=JSON.parse(raw);durableResetStatus=saved&&['pending','confirmed'].includes(saved.status)?saved.status:'unknown';}}catch(e){durableResetStatus='unknown';}\n  let nativeSaveAllowed=false;try{nativeSaveAllowed=game.GameStorage?.canSave?.()===true;}catch(e){}\n  let ee35CheckpointSafe=false;\n  try {\n    const activeFault=JSON.parse(localStorage.getItem('AD-Integrated-v4-fault')||'null');\n    const slot=game.GameStorage?.currentSlot;\n    const raw=localStorage.getItem(growthKey(p,slot));\n    const phase=raw===null?null:JSON.parse(raw);\n    const legacy=JSON.parse(localStorage.getItem('AD-DEV-ee35-v1')||'null');\n    const hold=activeFault?.cycle===key(p);\n    const expectedHold=hold&&ee35UpdateHoldHealthy(game,p,activeFault);\n    const protectedPurchasePending=ee35FenceState&&\n      (ee35FenceState.phase==='writing'||ee35FenceState.phase==='armed');\n    ee35CheckpointSafe=(!hold||expectedHold)&&!protectedPurchasePending&&\n      !(legacy?.cycle===key(p)&&['setup','buy'].includes(legacy.phase))&&\n      (!integrated.error||(expectedHold&&integrated.error===EE35_LOW_REWARD))&&\n      (raw===null||(phase?.cycle===key(p)&&phase.slot===slot&&phase.v===2&&phase.phase==='run'));\n  }catch(e){ /* Unreadable markers are never safe to reload. */ }\n  const safeToReload=window.__AD_EE35_TAB_GATE__==='owner'&&ready&&nativeSaveAllowed&&!busy&&!integrated.paused&&ee35CheckpointSafe&&armReloadSafe(p)&&durableResetStatus!=='pending'&&durableResetStatus!=='unknown'&&noChallenges&&noCelestialRuns&&game.AutomatorBackend?.isOn!==true&&game.Alpha?.isRunning!==true&&game.LHC?.voidRunning!==true&&game.LHC?.nullifiedVoidRunning!==true;\n  const health={schema:1,scriptVersion:AD_RECOVERY_SCRIPT_VERSION,ready,bootReady:adRecoveryReadySamples>=30,readySamples:adRecoveryReadySamples,trialHold:AD_RECOVERY_TRIAL_HOLD,at:Date.now(),uptimeMs:Date.now()-adRecoveryStartedAt,endgames:p?String(p.endgames):null,cycle:p?key(p):null,doomed:game.Pelle?.isDoomed===true,busy,paused:integrated.paused===true,automationError:integrated.error?String(integrated.error).slice(0,180):null,resetStatus:durableResetStatus,nativeSaveAllowed,safeToReload};\n  game[AD_RECOVERY_HEALTH_KEY]=health;\n  window.postMessage({source:'AD_ENDGAME_V43',type:'HEALTH',health},'*');\n }catch(e){/* watchdog treats a missing health signal as unverified, never as safe */}\n}\nsetInterval(publishRecoveryHealth,2000);\n\nif(integrated.step1&&integrated.step2){if(!AD_RECOVERY_TRIAL_HOLD){setInterval(run,250);run();}setInterval(monitorTick,1000);monitorTick();}else console.error(\"[AD v4.3] \ubaa8\ub4c8 \ucd08\uae30\ud654 \uc2e4\ud328: \uae30\uc874 \uc2a4\ud06c\ub9bd\ud2b8 \ube44\ud65c\uc131\ud654 \ud6c4 \uc0c8\ub85c\uace0\uce68\");\npublishRecoveryHealth();\n})();\n\n      } catch (_) {\n        tabState = 'failed';\n        // Never grant ownership to another tab after potentially partial initialization.\n      }\n      // The document owns this native lock for its lifetime; non-owners never queue/retry.\n      await new Promise(() => {});\n    }).catch(() => { tabState = 'failed'; });\n  } catch (_) { tabState = 'failed'; }\n})();\n";
const bootstrap="// Forecast input only. Never writes the operating journal.\nfunction shiftGrowthJournal(seed,{cycle,slot,levels,wallet},now) {\n const raw=seed?.journal,at=seed?.at;\n if(!raw||raw.v!==2||raw.cycle!==cycle||raw.slot!==slot||raw.phase!=='run'||raw.pending!==null||\n    !Number.isSafeInteger(at)||at<0||!Number.isSafeInteger(now)||now<0||\n    !Array.isArray(raw.levels)||raw.levels.length!==10||!raw.levels.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=10)||\n    JSON.stringify(raw.levels)!==JSON.stringify(levels)||JSON.stringify(raw.wallet)!==JSON.stringify(wallet)||\n    !['last','res','gg','save'].every(k=>Number.isSafeInteger(raw[k])&&raw[k]>=0&&raw[k]<=raw.last&&raw[k]<=at&&now>=at-raw[k]))return null;\n const result=JSON.parse(JSON.stringify(raw));\n for(const k of ['last','res','gg','save'])result[k]=now-(at-raw[k]);\n return result;\n}\n/* DISCONNECTED FORECAST ONLY. Opaque sandbox has no origin storage. */\n(function(){\n if(window===top||window.origin!=='null')return;\n const memoryStorage=()=>{const m=new Map();return new Proxy({get length(){return m.size},key(i){return [...m.keys()][i]??null},getItem(k){return m.has(String(k))?m.get(String(k)):null},setItem(k,v){m.set(String(k),String(v))},removeItem(k){m.delete(String(k))},clear(){m.clear()}},{get:(o,k)=>k in o?o[k]:m.get(String(k)),set:(o,k,v)=>{m.set(String(k),String(v));return true;}})};\n Object.defineProperty(window,'localStorage',{value:memoryStorage()});\n Object.defineProperty(window,'sessionStorage',{value:memoryStorage()});\n Object.defineProperty(navigator,'locks',{value:{request:async(_n,_o,fn)=>fn({name:'isolated'})}});\n const dbs=new Map();Object.defineProperty(window,'indexedDB',{value:{open(name){\n  const q={};queueMicrotask(()=>{let m=dbs.get(name),fresh=!m;if(!m){m=new Map();dbs.set(name,m);}q.result={close(){},createObjectStore(n){m.set(n,new Map());},transaction(n,_mode,opt){\n   const store=m.get(n),tx={durability:opt?.durability,abort(){tx.onabort?.();},objectStore(){return {get(k){return request('get',k)},add(v,k){return request('add',k,v)},put(v,k){return request('put',k,v)}}}};\n   function request(kind,k,v){const r={};queueMicrotask(()=>{if(!store){tx.abort();return;}if(kind==='add'&&store.has(k)){r.error={name:'ConstraintError'};tx.abort();return;}if(kind==='get')r.result=store.has(k)?structuredClone(store.get(k)):undefined;else store.set(k,structuredClone(v));r.onsuccess?.();tx.oncomplete?.();});return r;}return tx;\n  }};if(fresh)q.onupgradeneeded?.();q.onsuccess?.();});return q;\n }}});\n const nativeSet=window.setInterval.bind(window);\n window.setInterval=(f,d,...a)=>{if(d===250&&f.name==='run')window.tick=f;return nativeSet(()=>{},60000,...a);};\n const send=o=>parent.postMessage({source:'FRAME_LAB',nonce:window.__nonce,...o},'*');\n window.addEventListener('error',e=>send({log:String(e.message).slice(0,160)}));\n window.addEventListener('load',async()=>{\n  send({log:'loaded'});\n  try{\n   const sleep=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();c.port2.close();r();};c.port2.postMessage(0);});\n   for(let i=0;i<100&&typeof GameStorage==='undefined';i++)await sleep(50);\n   let now=Date.now();Date.now=()=>now;GameIntervals.stop();\n   const raw=GameSaveSerializer.deserialize(window.__input),p=raw.saves?raw.saves[raw.current]:raw;\n   p.lastUpdate=now;p.options.offlineProgress=false;GameStorage.offlineEnabled=false;GameStorage.loadPlayerObject(p);GameIntervals.stop();\n   const cycle=[player.records.gameCreatedTime,player.records.fullGameCompletions,player.endgames].join(':'),count=Number(player.endgames);\n   const fk='AD-Integrated-v4-fault',jk='AD-Integrated-v42-reset-journal',fault=window.__seed?.fault,journal=window.__seed?.reset;\n   const f=JSON.parse(fault),r=JSON.parse(journal);\n   if(!Number.isSafeInteger(count)||count<400||f?.cycle!==cycle||f.message!=='\uc601\uad6c \uc131\uc7a5 \ubc0f \uc2e4\uc9c8 CP\u00b7DP \uc99d\uac00 \uc5c6\uc74c \u00b7 \uc800\ubcf4\uc0c1 \ubc18\ubcf5 \ucd08\uae30\ud654 \ucc28\ub2e8'||r?.status!=='confirmed'||!Number.isSafeInteger(r.before)||r.before>=count||r.after!==count||r.cycle!==cycle.replace(/:\\d+$/,':'+r.before))throw Error('unsupported protection scope');\n   localStorage.setItem(fk,fault);localStorage.setItem(jk,journal);GameStorage.save(true);\n   const nativeArm=Pelle.armageddon.bind(Pelle),target=window.__target,u=BreakEternityUpgrade[target.key];\n if(!u||u.boughtAmount!==target.before||!new Decimal(u.cost).eq(target.cost)||u.isAvailableForPurchase!==true||!u.isRebuyable||u.isCapped)throw Error('native target mismatch');\n   let arms=0,entry=0,step=0,scheduled=null,postUntil=0,applied=[];Object.defineProperty(Pelle,'armageddon',{value:()=>{throw Error('unplanned native arm')}});\n   for(const n of ['newEndgame','hotkeyReset'])if(typeof Endgame[n]==='function')Object.defineProperty(Endgame,n,{value:()=>{entry++;throw Error('entry forbidden')}});\n   const disk=()=>GameSaveSerializer.deserialize(localStorage.getItem(GameStorage.localStorageKey)).saves[GameStorage.currentSlot];\n   const snap=()=>({am:String(Currency.antimatter.value),cp:String(Currency.celestialPoints.value),dp:String(Currency.doomedParticles.value),count:String(player.endgames),levels:Array.from(disk().breakEternityRebuyables),rsm:GalaxyGeneratorUpgrades.RSMult.boughtAmount,held:localStorage.getItem(fk)===fault&&localStorage.getItem(jk)===journal});\n   const first={...snap(),level:disk().breakEternityRebuyables[target.id],cycle,slot:GameStorage.currentSlot},jkey='AD-safe-growth-v2:'+JSON.stringify([cycle,GameStorage.currentSlot]);\n   const restored=shiftGrowthJournal(window.__seed,{cycle,slot:GameStorage.currentSlot,levels:Array.from(player.breakEternityRebuyables),wallet:[String(Currency.celestialPoints.value),String(Currency.doomedParticles.value)]},now);\n   if(!restored)throw Error('unverified growth journal');\n   localStorage.setItem(jkey,JSON.stringify(restored));\n   send({log:'seed ready'});(0,eval)(window.__script);\n   for(let i=0;i<100&&!window.tick;i++)await sleep(20);\n   if(typeof tick!=='function')throw Error('lab growth loop unavailable');\n   for(let i=0;i<60;i++){tick();await sleep(15);if(JSON.parse(localStorage.getItem(jkey)||'null')?.phase==='run')break;}\n   if(JSON.parse(localStorage.getItem(jkey)||'null')?.phase!=='run')throw Error('lab growth not initialized');\n  const quote=rate=>{const budget=Currency.realityShards.value.plus(new Decimal(rate).times(30)).times(.01);let cost=GalaxyGeneratorUpgrades.RSMult.cost,spent=new Decimal(0),steps=0;while(steps<40&&spent.plus(cost).lte(budget)){spent=spent.plus(cost);cost=cost.times(1e10);steps++;}return GalaxyGeneratorUpgrades.RSMult.boughtAmount+steps;};\n  function econ(){\n const dec=x=>String(x);\n const p=player,pe=p.celestials.pelle;\n return {\n  am:dec(Currency.antimatter.value),remnants:dec(Currency.remnants.value),\n  shards:dec(Currency.realityShards.value),stay:dec(Pelle.realityShardGainPerSecond),\n  after:dec(Pelle.nextRealityShardGain),gain:dec(Pelle.remnantsGain),\n  generated:dec(pe.galaxyGenerator.generatedGalaxies),spent:dec(pe.galaxyGenerator.spentGalaxies),\n  levels:Array.from(p.breakEternityRebuyables),rebuy:{...pe.rebuyables},rsm:GalaxyGeneratorUpgrades.RSMult.boughtAmount,\n  phase:pe.galaxyGenerator.phase,dilation:p.dilation.active,\n  count:String(p.endgames),cp:dec(Currency.celestialPoints.value),dp:dec(Currency.doomedParticles.value),\n  quote:quote(Pelle.nextRealityShardGain),stayQuote:quote(Pelle.realityShardGainPerSecond),\n  ip:dec(Currency.infinityPoints.value),ep:dec(Currency.eternityPoints.value),\n  dt:dec(Currency.dilatedTime.value),tp:dec(Currency.tachyonParticles.value),\n  pUp:Array.from(pe.upgrades),beu:Array.from(p.breakEternityUpgrades),challenges:{...p.eternityChalls},\n  rifts:Object.fromEntries(Object.entries(pe.rifts).map(([k,v])=>[k,{fill:dec(v.fill),reducedTo:v.reducedTo,active:v.active}])),\n  strikes:pe.progressBits\n };\n}\n\n   const safe=(a,b)=>{if(!b.held||a.cp!==b.cp||a.dp!==b.dp||a.count!==b.count||a.levels.some((x,i)=>b.levels[i]<x)||entry)throw Error('protection changed');};\n   const due=()=>{const j=JSON.parse(localStorage.getItem(jkey)||'null');return !j||j.phase!=='run'||j.pending!==null||now-j.last>=1000||j.levels.some((v,i)=>v!==player.breakEternityRebuyables[i]);};\n   const adv=async(active)=>{\n    for(let k=0;k<4;k++){now+=250;gameLoop(250);if(active&&Currency.antimatter.value.gte(DC.E9E15)&&GameStorage.canSave()){if(due())tick();if(u.canBeBought)for(let j=0;j<70&&disk().breakEternityRebuyables[target.id]<target.level;j++){await sleep();tick();}}}\n   };\n   send({log:'growth initialized'});\n   const trace=[{t:0,e:JSON.parse(JSON.stringify(econ()))}];\n   const warmSignals=[];const captureSignal=()=>{if(window.__case===\"warmtrace\")warmSignals.push({eligible:!!(Pelle.canArmageddon&&Currency.antimatter.value.gte(DC.E9E15)&&!u.canBeBought),quote:quote(Pelle.nextRealityShardGain)});};captureSignal();\n   const anchorSnapshots=[];\n   const captureAnchor=t=>{if(window.__case!=='warmtrace'||!window.__anchors.includes(t))return;\n     const journal=JSON.parse(localStorage.getItem(jkey)||'null');if(!journal||journal.phase!=='run'||journal.pending!==null)throw Error('anchor journal not durable');\n     anchorSnapshots.push({t,snapshot:GameSaveSerializer.serialize({current:GameStorage.currentSlot,saves:GameStorage.saves}),seed:{at:now,journal,fault,reset:window.__seed.reset},e:JSON.parse(JSON.stringify(econ()))});\n   };\n   captureAnchor(0);\n   for(let w=1;w<=window.__warm;w++){await adv(true);if(w%10===0||window.__anchors.includes(w)){await sleep();safe(first,snap());trace.push({t:w,e:JSON.parse(JSON.stringify(econ()))});}captureAnchor(w);captureSignal();}\n   if(window.__case==='warmtrace'){\n     let denied=false;try{void parent.localStorage}catch(_){denied=true;}\n     const last={...snap(),level:disk().breakEternityRebuyables[target.id]};safe(first,last);\n     send({ok:true,scenario:'warmtrace',lag:window.__lag,first,last,reached:null,elapsed:0,arms,entry,applied,trace,anchorSnapshots,warmSignals,seedVerified:true,denied});return;\n   }\n   const decisionState=JSON.parse(JSON.stringify(econ()));\n   if(disk().breakEternityRebuyables[target.id]!==target.before||u.canBeBought)throw Error('target already affordable');\n   const scenario=window.__case,lag=window.__lag,horizon=window.__cap;\n   const firstQuote=quote(Pelle.nextRealityShardGain);\n   const wanted=scenario==='grow'?[]:scenario==='now'?[0]:scenario.startsWith('wait1')?[1]:[2];\n   if(scenario.endsWith('r2'))wanted.push(2);\n   let reached=null;const waitSignals=[],growthTrace=[];\n   for(step=1;step<=horizon;step++){\n    if(scenario==='grow'){const eligible=Pelle.canArmageddon&&Currency.antimatter.value.gte(DC.E9E15)&&!u.canBeBought;waitSignals.push(eligible?quote(Pelle.nextRealityShardGain)-firstQuote:-1);}\n    const condition=wanted.length&&Pelle.canArmageddon&&Currency.antimatter.value.gte(DC.E9E15)&&!u.canBeBought&&\n      (arms===0?quote(Pelle.nextRealityShardGain)>=firstQuote+wanted[0]:quote(Pelle.nextRealityShardGain)>=quote(Pelle.realityShardGainPerSecond)+wanted[0]);\n    if(condition&&scheduled===null)scheduled=step+lag;\n    if(!condition&&!window.__boundaryPause)scheduled=null;\n    if(window.__boundaryPause&&scheduled!==null&&step<scheduled){now+=1000;if(window.__growthHorizon&&step%10===0)growthTrace.push({t:step,e:JSON.parse(JSON.stringify(econ()))});continue;}\n    if(scheduled!==null&&step>=scheduled&&condition){const before=snap();GameStorage.save(true);nativeArm(true);GameStorage.save(true);arms++;wanted.shift();scheduled=null;postUntil=step+5;safe(before,snap());applied.push(step);}\n    await adv(step>=postUntil);\n    if(step%10===0){await sleep();safe(first,snap());}\n    if(window.__growthHorizon&&step%10===0)growthTrace.push({t:step,e:JSON.parse(JSON.stringify(econ()))});\n    if(reached===null&&disk().breakEternityRebuyables[target.id]>=target.level){reached=step;if(!window.__growthHorizon)break;}\n   }\n   const last={...snap(),level:disk().breakEternityRebuyables[target.id]};safe(first,last);\n   let denied=false;try{void parent.localStorage}catch(_){denied=true;}\n   send({ok:true,scenario,lag,first,last,reached,elapsed:Math.min(step,horizon),arms,entry,applied,trace,decisionState,waitSignals,growthTrace,lastE:JSON.parse(JSON.stringify(econ())),seedVerified:true,denied});\n  }catch(e){send({error:String(e.stack||e).slice(0,600)});}\n });\n})();\n";

let horizonScope=null,horizonIndex=0;const horizons=[60,90,120];
const toHash=async str=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str))),x=>x.toString(16).padStart(2,'0')).join('');
const observe=()=>({plan:integrated.paused||!monitorEnabled?{allowed:false}:armAllowedPlan(),version:AD_RECOVERY_SCRIPT_VERSION,economy:JSON.parse(JSON.stringify(autoArmEconomy()))});
return createAutoArmController({
 observe,
 capture(first){
  const {cycle,slot,seq,target,targetId,targetKey,targetLevel}=first.plan;
  const at=Date.now(),mono=performance.now(),snapshot=GameSaveSerializer.serialize({current:GameStorage.currentSlot,saves:GameStorage.saves});
  const seed={at,journal:JSON.parse(localStorage.getItem(growthKey(game.player,slot))||'null'),fault:localStorage.getItem('AD-Integrated-v4-fault'),reset:localStorage.getItem(RESET_JOURNAL)};
  if(!seed.journal||seed.journal.phase!=='run'||seed.journal.pending!==null)throw Error('inconsistent growth journal');
  const input={issued:null,at,mono,req:null,impossibleBudget:armImpossibleGeneratorBudget(game,D,Math.max(...horizons))};
  input.request=Promise.all([toHash(snapshot),toHash(JSON.stringify(seed))]).then(([snapshotHash,journalHash])=>(input.req={nonce:crypto.randomUUID(),cycle,slot,seq,target,targetId,targetKey,targetLevel,version:AD_RECOVERY_SCRIPT_VERSION,snapshotHash,snapshot,seed,journalHash}));
  return input;
 },
 fingerprint:s=>canonical(Object.fromEntries(ARM_ECON_FIXED.map(k=>[k,s.economy[k]]))),
 async forecast(req,input,signal,allowPredicted){
  const scope=[req.cycle,req.slot,req.seq,req.targetId,req.targetLevel].join('|');if(scope!==horizonScope){horizonScope=scope;horizonIndex=0;}
  if(input.impossibleBudget){record('auto_arm_no_generator_budget',input.impossibleBudget);armNotice='현실 파편 강화 비용 미달 · 성장 계속';return null;}
  armNotice='자동 아마겟돈 이득 검토 중 · 성장 계속';
  const result=await localBoundaryGrowthGrid(req,{lab:sandboxLab,bootstrap,D,concurrency:3,deadline:115000,signal,horizon:horizons[horizonIndex],onWarm:anchors=>{const counts=new Map();for(const a of anchors){const f=canonical(Object.fromEntries(ARM_ECON_FIXED.map(k=>[k,a.e[k]])));counts.set(f,(counts.get(f)||0)+1);}allowPredicted([...counts].filter(([,n])=>n>=2).map(([f])=>f));}});
  if(!result)return null;
  const {anchors,trace,rows,elided,horizon}=result;
  const candidate={schema:4,anchors,trace,rows,elided,horizon};
  const economics=compareGrowthGrid(candidate,D);
  record('auto_arm_economics',{ok:economics.ok,horizon,comparisons:economics.results?.length??0});
  if(!economics.ok){horizonIndex=(horizonIndex+1)%horizons.length;return null;}
  horizonIndex=0;
  return input.issued={payload:{schema:4,nonce:req.nonce,cycle:req.cycle,slot:req.slot,seq:req.seq,target:req.target,targetId:req.targetId,targetKey:req.targetKey,targetLevel:req.targetLevel,version:req.version,snapshotHash:req.snapshotHash,journalHash:req.journalHash,anchors,trace,rows,elided,horizon}};
 },
 makeGate(input){
  const gate=createDriftPermit({D,schema:4,envelopeBuilder:makeGrowthDriftEnvelope,verify:async receipt=>receipt===input.issued&&input.issued!==null&&Date.now()>=input.at&&Date.now()-input.at<=input.issued.payload.anchors.at(-1)*1000&&performance.now()-input.mono<=input.issued.payload.anchors.at(-1)*1000});
  return {start:gate.start,cancel:gate.cancel,async accept(r,observe){
   const permit=await gate.accept(r,observe);if(!permit)return null;
   const valid=()=>Date.now()>=input.at&&Date.now()-input.at<=r.payload.anchors.at(-1)*1000&&performance.now()-input.mono<=r.payload.anchors.at(-1)*1000&&permit.stillValid();
   return {...permit,claim:()=>valid()&&permit.claim(),stillValid:valid};
  }};
 },
 execute:(plan,valid)=>armExecuteOnce(game.player,plan,valid),
 note:s=>{armNotice=s;},
 diagnostic:(event,data)=>record('auto_arm_'+event,data&&typeof data==='object'?data:{message:String(data??'').slice(0,240)})
});
})();

if(integrated.step1&&integrated.step2){if(!AD_RECOVERY_TRIAL_HOLD){setInterval(run,250);run();}setInterval(monitorTick,1000);monitorTick();}else console.error("[AD v4.3] 모듈 초기화 실패: 기존 스크립트 비활성화 후 새로고침");
publishRecoveryHealth();
})();

      } catch (_) {
        tabState = 'failed';
        // Never grant ownership to another tab after potentially partial initialization.
      }
      // The document owns this native lock for its lifetime; non-owners never queue/retry.
      await new Promise(() => {});
    }).catch(() => { tabState = 'failed'; });
  } catch (_) { tabState = 'failed'; }
})();
