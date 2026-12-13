// Offline recovery candidate generator. Never uploads or installs anything.
'use strict';
function prepareRecovery(previous, current, recoveryVersion) {
 const base="https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/main";
 const parse=s=>{
  if(typeof s!=="string"||s.length>2000000)throw Error("Invalid source");
  const m=s.match(/^\/\/ ==UserScript==\r?\n[\s\S]*?^\/\/ ==\/UserScript==[^\S\r\n]*(?:\r?\n|$)/m);
  if(!m||m.index!==0)throw Error("Metadata header missing");
  const header=m[0],body=s.slice(header.length);
  const read=k=>{const hits=[...header.matchAll(new RegExp("^//\\s+@"+k+"\\s+([^\\r\\n]+)$","gm"))];if(hits.length!==1)throw Error("Missing/duplicate @"+k);return hits[0][1].trim();};
  if(read("name")!=="AD Endgame Korean Integrated v4.3"||read("namespace")!=="AD-Endgame-Integrated"||read("match")!=="https://gyeol0710.github.io/antimatter-dimensions-endgame-korean/*")throw Error("Unexpected script identity");
  if(read("updateURL")!==base+"/AD_Endgame.meta.js"||read("downloadURL")!==base+"/AD_Endgame.user.js")throw Error("Unexpected release URL");
  return {header,body,v:read("version")};
 };
 const parts=v=>{if(typeof v!=="string"||!/^(0|[1-9]\d{0,5})(\.(0|[1-9]\d{0,5})){1,3}$/.test(v))throw Error("Invalid version");return v.split(".").map(Number);};
 const cmp=(a,b)=>{a=parts(a);b=parts(b);for(let i=0;i<4;i++){const d=(a[i]||0)-(b[i]||0);if(d)return Math.sign(d);}return 0;};
 const old=parse(previous),now=parse(current);
 if(cmp(old.v,now.v)>=0||cmp(recoveryVersion,now.v)<=0)throw Error("Recovery version must exceed current; source must be older");
 new Function(previous);new Function(current);
 const header=old.header.replace(/^\/\/\s+@version\s+[^\r\n]+$/m,"// @version      "+recoveryVersion);
 const result=header+old.body;const recovered=parse(result);
 if(recovered.body!==old.body||recovered.v!==recoveryVersion)throw Error("Recovery body changed");
 new Function(result);
 return {script:result,metadata:header,previousVersion:old.v,currentVersion:now.v,recoveryVersion};
}
if(require.main===module){const fs=require('node:fs'),path=require('node:path');const [previous,current,version,dir]=process.argv.slice(2);if(!previous||!current||!version||!dir)throw Error('Usage: node dev/prepare-recovery.js PREVIOUS CURRENT VERSION NEW_OUTPUT_DIRECTORY');const result=prepareRecovery(fs.readFileSync(previous,'utf8'),fs.readFileSync(current,'utf8'),version);fs.mkdirSync(dir);fs.writeFileSync(path.join(dir,'AD_Endgame.user.js'),result.script,{flag:'wx'});fs.writeFileSync(path.join(dir,'AD_Endgame.meta.js'),result.metadata,{flag:'wx'});console.log(JSON.stringify({previousVersion:result.previousVersion,currentVersion:result.currentVersion,recoveryVersion:result.recoveryVersion}));}
module.exports={prepareRecovery};
