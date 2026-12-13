'use strict';
const {prepareRecovery}=require('./prepare-recovery.js');
function tests(f){
 const base="https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/main";
 const s=(v,body="(()=>{})();")=>`// ==UserScript==\n// @name AD Endgame Korean Integrated v4.3\n// @namespace AD-Endgame-Integrated\n// @match https://gyeol0710.github.io/antimatter-dimensions-endgame-korean/*\n// @version ${v}\n// @updateURL ${base}/AD_Endgame.meta.js\n// @downloadURL ${base}/AD_Endgame.user.js\n// ==/UserScript==\n${body}\n`;
 let n=0;const ok=x=>{if(!x)throw Error("assertion "+n);n++;},bad=(...a)=>{try{f(...a);}catch(_){return true;}return false;};
 const old=s("4.4","(()=>{const x=1;})();"),current=s("4.5","(()=>{const x=2;})();"),r=f(old,current,"4.5.1");
 ok(r.script.endsWith("(()=>{const x=1;})();\n"));ok(r.script.startsWith(r.metadata));ok(r.metadata.includes("@version      4.5.1"));ok(!r.metadata.includes("const x"));ok(bad(old,current,"4.5"));ok(bad(old,current,"4.3"));ok(bad(current,old,"4.6"));ok(bad(old.replace("AD-Endgame-Integrated","other"),current,"4.6"));ok(bad(old.replace("AD_Endgame.user.js","other.user.js"),current,"4.6"));ok(bad(old.replace("// @version 4.4","// @version 4.4\n// @version 4.4"),current,"4.6"));ok(bad(s("4.4","invalid ???"),current,"4.6"));ok(bad(old,current,"4.6-beta"));return n;
}
console.log('Recovery assertions passed:',tests(prepareRecovery));
