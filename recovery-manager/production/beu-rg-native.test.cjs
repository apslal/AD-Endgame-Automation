'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{test}=require('node:test');
const root=process.env.AD_KOREAN_SOURCE,dep=process.env.AD_DECIMAL_PATH;
const Decimal=require(dep),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const candidate=fs.readFileSync(path.join(__dirname,'candidate.js'),'utf8');
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return s.slice(i,j)};
const cfg=read('src/core/secret-formula/endgame/break-eternity-upgrades.js').replace('export const breakEternityUpgrades','const breakEternityUpgrades');
const currency=cut(read('src/core/currency.js'),'/**','window.DecimalCurrency = DecimalCurrency;').replace('export class Currency','class Currency');
const rebuy=read('src/core/game-mechanics/rebuyable.js').replace(/^import .*;\r?\n/m,'').replace('export class RebuyableMechanicState','class RebuyableMechanicState');
const beu=cut(read('src/core/break-eternity-upgrades.js'),'class RebuyableBreakEternityUpgradeState','export const BreakEternityUpgrade');
const generatorClass=cut(read('src/core/celestials/pelle/galaxy-generator.js'),'export class GalaxyGeneratorUpgrade','export const GalaxyGeneratorUpgrades').replace('export class','class');
const generatorData=read('src/core/secret-formula/celestials/galaxy-generator.js').replace('export const pelleGalaxyGeneratorUpgrades','const pelleGalaxyGeneratorUpgrades');
const actual= cut(candidate,'function postBEURG(','function postGrowth(');
const fixture=new Function('Decimal','amount','level','closed','options',[
'const player={DEV:false,antimatter:new Decimal(amount),breakEternityRebuyables:[1,1,1,1,1,1,1,1,level],break2:true,dilation:{active:true},challenge:{},celestials:{pelle:{galaxyGenerator:{phase:5}}}};',
'const opt=options??{};const DC={E9E15:new Decimal("1e9000000000000000"),E10000:new Decimal("1e10000")},Pelle={isDoomed:true,hasGalaxyGenerator:true},GameEnd={creditsEverClosed:closed}; let updates=0;const GameUI={update(){updates++}};',
'class GameMechanicState {constructor(config){this.config=config}get id(){return this.config.id}}',
currency,
'Currency.antimatter=new class extends DecimalCurrency {get value(){return player.antimatter}set value(v){player.antimatter=v}};',
cfg,rebuy,beu,generatorClass,
'const generatorCfg=(()=>{'+generatorData+';return pelleGalaxyGeneratorUpgrades;})();',
'player.celestials.pelle.rebuyables=Object.fromEntries(Object.values(generatorCfg).map(c=>[c.id,0]));player.celestials.pelle.rebuyables.galaxyGeneratorAntimatterMult=opt.antiLevel??12;',
'for(const k of ["infinityPoints","eternityPoints","galaxyGeneratorGalaxies"]){Currency[k]=new class extends DecimalCurrency{get value(){return this.v??new Decimal(opt[k]??0)}set value(v){this.v=v}}}',
'if(opt.mismatch)generatorCfg.IPMult.currency=()=>Currency.antimatter;const GalaxyGeneratorUpgrades=Object.fromEntries(Object.entries(generatorCfg).map(([k,c])=>[k,new GalaxyGeneratorUpgrade(c)]));GalaxyGeneratorUpgrades.all=Object.values(GalaxyGeneratorUpgrades);',
'const u=new RebuyableBreakEternityUpgradeState(breakEternityUpgrades.replicantiGalaxyPower);const ep=new RebuyableBreakEternityUpgradeState(breakEternityUpgrades.epMultiplierDelay);const power=new RebuyableBreakEternityUpgradeState(breakEternityUpgrades.infinityPowerConversion);const prior=new RebuyableBreakEternityUpgradeState(breakEternityUpgrades.galaxyScaleDelay);const p=player,ref=p,cycle="isolated",key=()=>cycle,safeNormal=()=>!closed,D=x=>new Decimal(x),am=()=>new Decimal(p.antimatter),saveGrowth=()=>true,record=()=>{},logLinear=x=>D(x).log10().toNumber(),estimateGrowth=()=>null,POST_BEU15_KEYS=opt.generator?["antimatterMult","IPMult","EPMult","additive","multiplicative"]:[];let post={at:0};',
'const w={BreakEternityUpgrade:{galaxyScaleDelay:prior,infinityPowerConversion:power,epMultiplierDelay:ep,replicantiGalaxyPower:u},DC,Pelle,AutomatorBackend:{isOn:false},GalaxyGenerator:{isCapped:false,sacrificeActive:false},Currency,GalaxyGeneratorUpgrades,...Object.fromEntries(["Teresa","Effarig","Enslaved","V","Ra","Laitela"].map(k=>[k,{isRunning:false}]))};',
actual,
'return {u,p,DC,gen:GalaxyGeneratorUpgrades,run:t=>postBEURG(w,p,t),updates:()=>updates};'
].join('\n'));

test('native first RG scaling requires ee23 and grants 2x scaling threshold without AM debit',()=>{const x=fixture(Decimal,'ee23',0,false);assert.ok(x.u.cost.eq('ee23'));assert.equal(x.u.config.effect(),1);assert.equal(x.u.canBeBought,true);assert.equal(x.run(1),'acquired');assert.equal(x.p.breakEternityRebuyables[8],1);assert.equal(x.u.config.effect(),2);assert.ok(x.p.antimatter.eq('ee23'));assert.ok(x.p.antimatter.gte(x.DC.E9E15));assert.equal(x.run(2),'fallback');assert.equal(x.updates(),1)});
test('actual Decimal below ee23 cannot buy',()=>{const x=fixture(Decimal,'ee22.99',0,false);assert.equal(x.u.canBeBought,false);assert.equal(x.run(1),'pursuing');assert.equal(x.updates(),0)});
test('deadline blocks otherwise affordable target',()=>{const x=fixture(Decimal,'ee23',0,false);assert.equal(x.run(1800000),'fallback');assert.equal(x.updates(),0)});
test('native credits closed prevents purchase',()=>{const x=fixture(Decimal,'ee23',0,true);assert.equal(x.run(1),'fallback');assert.equal(x.updates(),0)});
test('native generator single purchases retain 12-buy cap',()=>{const x=fixture(Decimal,'ee19',0,false,{generator:true,galaxyGeneratorGalaxies:'1e1000'});assert.equal(x.run(1),'pursuing');assert.equal(x.gen.additive.boughtAmount,12);assert.equal(x.gen.multiplicative.boughtAmount,12);assert.ok(x.p.antimatter.eq('ee19'));assert.equal(x.updates(),24)});
test('native generator cannot consume reward eligibility',()=>{const x=fixture(Decimal,'ee16',0,false,{generator:true,antiLevel:8});assert.ok(x.gen.antimatterMult.canBeBought);assert.equal(x.run(1),'pursuing');assert.equal(x.gen.antimatterMult.boughtAmount,8);assert.ok(x.p.antimatter.eq('ee16'));assert.equal(x.updates(),0)});
test('native generator safe AM purchase retains reward eligibility',()=>{const x=fixture(Decimal,'ee19',0,false,{generator:true,antiLevel:8});assert.equal(x.run(1),'pursuing');assert.ok(x.gen.antimatterMult.boughtAmount>8);assert.ok(x.p.antimatter.gte(x.DC.E9E15));});
test('unexpected generator currency prevents native purchase',()=>{const x=fixture(Decimal,'ee19',0,false,{generator:true,mismatch:true});assert.ok(x.gen.IPMult.canBeBought);assert.equal(x.run(1),'pursuing');assert.equal(x.gen.IPMult.boughtAmount,0);assert.ok(x.p.antimatter.eq('ee19'));assert.equal(x.updates(),0)});
test('prior BEU16 missing prevents RG target',()=>{const x=fixture(Decimal,'ee23',0,false);x.p.breakEternityRebuyables[5]=0;assert.equal(x.run(1),'fallback');assert.equal(x.updates(),0)});
test('save RG level already bought prevents repeated purchase',()=>{const x=fixture(Decimal,'ee33',1,false);assert.equal(x.run(1),'fallback');assert.equal(x.updates(),0)});

test('prior power missing prevents RG target',()=>{const x=fixture(Decimal,'ee23',0,false);x.p.breakEternityRebuyables[6]=0;assert.equal(x.run(1),'fallback');assert.equal(x.updates(),0)});

test('prior EP missing prevents RG target',()=>{const x=fixture(Decimal,'ee23',0,false);x.p.breakEternityRebuyables[7]=0;assert.equal(x.run(1),'fallback');assert.equal(x.updates(),0)});
