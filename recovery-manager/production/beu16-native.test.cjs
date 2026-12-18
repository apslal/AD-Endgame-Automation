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
const actual= cut(candidate,'function postBEU16(','function postGrowth(');
const fixture=new Function('Decimal','amount','level','closed',[
'const player={DEV:false,antimatter:new Decimal(amount),breakEternityRebuyables:[1,1,1,1,1,level],break2:true,dilation:{active:true},challenge:{},celestials:{pelle:{galaxyGenerator:{phase:5}}}};',
'const DC={E9E15:new Decimal("1e9000000000000000")},Pelle={isDoomed:true,hasGalaxyGenerator:true},GameEnd={creditsEverClosed:closed}; let updates=0;const GameUI={update(){updates++}};',
'class GameMechanicState {constructor(config){this.config=config}get id(){return this.config.id}}',
currency,
'Currency.antimatter=new class extends DecimalCurrency {get value(){return player.antimatter}set value(v){player.antimatter=v}};',
cfg,rebuy,beu,
'const u=new RebuyableBreakEternityUpgradeState(breakEternityUpgrades.galaxyScaleDelay);const p=player,ref=p,cycle="isolated",key=()=>cycle,safeNormal=()=>!closed,D=x=>new Decimal(x),am=()=>new Decimal(p.antimatter),saveGrowth=()=>true,record=()=>{},logLinear=x=>D(x).log10().toNumber(),estimateGrowth=()=>null,POST_BEU15_KEYS=[];let post={at:0};',
'const w={BreakEternityUpgrade:{galaxyScaleDelay:u},DC,Pelle,AutomatorBackend:{isOn:false},GalaxyGenerator:{isCapped:false,sacrificeActive:false},GalaxyGeneratorUpgrades:{},...Object.fromEntries(["Teresa","Effarig","Enslaved","V","Ra","Laitela"].map(k=>[k,{isRunning:false}]))};',
actual,
'return {u,p,DC,run:t=>postBEU16(w,p,t),updates:()=>updates};'
].join('\n'));
test('pinned source native BEU16 cost and permanent effect',()=>{let x=fixture(Decimal,'ee20',0,false);assert.ok(x.u.cost.eq('ee20'));assert.equal(x.u.config.effect(),0);assert.equal(x.u.isAvailable,false);assert.equal(x.u.canBeBought,true);assert.equal(x.u.purchase(),true);assert.equal(x.p.breakEternityRebuyables[5],1);assert.equal(x.u.config.effect(),10000);assert.ok(x.p.antimatter.eq('ee20'));assert.equal(x.updates(),1)});
test('actual candidate and native purchase preserve AM and reward gate',()=>{let x=fixture(Decimal,'ee20',0,false);assert.equal(x.run(1),'acquired');assert.ok(x.p.antimatter.eq('ee20'));assert.ok(x.p.antimatter.gte(x.DC.E9E15));assert.equal(x.run(2),'fallback');assert.equal(x.updates(),1)});
test('actual Decimal below cost prevents native purchase',()=>{let x=fixture(Decimal,'ee19.99',0,false);assert.equal(x.u.canBeBought,false);assert.equal(x.u.purchase(),false);assert.equal(x.run(1),'pursuing');assert.equal(x.updates(),0)});
test('actual Decimal deadline refuses otherwise affordable purchase',()=>{let x=fixture(Decimal,'ee20',0,false);assert.equal(x.run(1800000),'fallback');assert.equal(x.updates(),0)});
test('native credits close prevents purchase',()=>{let x=fixture(Decimal,'ee20',0,true);assert.equal(x.u.purchase(),false);assert.equal(x.run(1),'fallback');assert.equal(x.updates(),0)});
