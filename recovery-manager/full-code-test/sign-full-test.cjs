'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),source=path.join(__dirname,'candidate.js'),releases=path.join(root,'releases');
const raw=fs.readFileSync(source),code=raw.toString('utf8');
if(!Buffer.from(code).equals(raw)||raw.length<1000||raw.length>2e6)throw Error('Invalid UTF-8 or size');
const matches=[...code.matchAll(/const AD_RECOVERY_SCRIPT_VERSION='([0-9]+(?:\.[0-9]+){1,3})';/g)];
if(matches.length!==1)throw Error('Unique version marker required');
const version=matches[0][1];
if(!/^(0|[1-9]\d{0,4})(\.(0|[1-9]\d{0,4})){1,3}$/.test(version)||!code.includes(`title.textContent='AD Endgame v${version}';`))throw Error('Version mismatch');
execFileSync(process.execPath,['--check',source],{stdio:'inherit'});
function canonicalize(v){if(Array.isArray(v))return`[${v.map(canonicalize).join(',')}]`;if(v&&typeof v==='object')return`{${Object.keys(v).sort().map(k=>`${JSON.stringify(k)}:${canonicalize(v[k])}`).join(',')}}`;return JSON.stringify(v)}
const key=crypto.createPrivateKey(process.env.AD_FULL_TEST_SIGNING_KEY||'');
const pub=crypto.createPublicKey(key).export({type:'spki',format:'der'}).toString('base64');
if(pub!==fs.readFileSync(path.join(__dirname,'public.spki.b64'),'utf8').trim())throw Error('Signing key does not match pinned public key');
const manifest=path.join(releases,'full-test.json'),out=path.join(releases,`ad-endgame-v${version}.js`),sha256=crypto.createHash('sha256').update(raw).digest('hex');
function compare(a,b){const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return Math.sign(d)}return 0}
if(fs.existsSync(out)&&!fs.readFileSync(out).equals(raw))throw Error('Release version is immutable');
if(fs.existsSync(manifest)){
 const p=JSON.parse(fs.readFileSync(manifest,'utf8')).payload;
 if(p.channel!=='full-test'||compare(version,p.version)<0)throw Error('Refusing downgrade');
 if(compare(version,p.version)===0){if(p.sha256!==sha256||!fs.existsSync(out))throw Error('Existing release inconsistent');console.log('Release already published');process.exit(0);}
}
const payload={schema:1,channel:'full-test',version,scriptUrl:`https://raw.githubusercontent.com/apslal/AD-Endgame-Automation/ad-full-code-test/recovery-manager/releases/ad-endgame-v${version}.js`,sha256,minimumManagerVersion:'0.2.4',releaseNotes:'AD TEST full-code candidate; not production.'};
const signature=crypto.sign('sha256',Buffer.from(canonicalize(payload)),{key,dsaEncoding:'ieee-p1363'}).toString('base64');
if(!crypto.verify('sha256',Buffer.from(canonicalize(payload)),{key:crypto.createPublicKey(key),dsaEncoding:'ieee-p1363'},Buffer.from(signature,'base64')))throw Error('Signature self-check failed');
fs.mkdirSync(releases,{recursive:true});fs.writeFileSync(out,raw);fs.writeFileSync(manifest,JSON.stringify({payload,signature},null,2)+'\n');console.log('Prepared test release '+version+' '+sha256);
