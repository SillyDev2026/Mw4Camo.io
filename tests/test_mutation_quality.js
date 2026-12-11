'use strict';
// Execute real regression files with exactly one source mutation at a time.
// A baseline must pass and each mutated source must compile before a failed test counts as a kill.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),os=require('node:os'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const mutants=[
 ['feed-guard.js','ids.has(item.id)','false','tests/test_feed_guard.js'],
 ['feed-guard.js','value.patchCount===items.length','true','tests/test_feed_guard.js'],
 ['feed-guard.js','previous.every(item=>nextIds.has(item.id))','true','tests/test_feed_guard.js'],
 ['share-codes.js','if (checksum(payload) !== parts[2])','if (false)','tests/test_share_codes.js'],
 ['share-codes.js','(chosen && blocked.includes(type))','false','tests/test_share_codes.js'],
 ['universal-workspace.js','r.options===0','r.options>0','tests/test_universal_workspace.js'],
 ['universal-workspace.js','row.total>0&&','true&&','tests/test_universal_workspace.js'],
 ['universal-workspace.js','JSON.stringify(snapshot.after)===JSON.stringify(done)','true','tests/test_universal_workspace.js'],
 ['universal-camo-model.js','typeof row.mode!=="string"||','false||','tests/test_universal_camo.js'],
 ['universal-lab-model.js','level>maxLevel','false','tests/test_universal_lab.js'],
 ['universal-armory.js','if(!index.slots.get(key)?.options.has(name)&&!seen.has(name))','if(true)','tests/test_universal_armory.js']
];
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'mw4camo-mutations-'));
const preload=path.join(tmp,'preload.cjs');
fs.writeFileSync(preload,"const fs=require('node:fs'),path=require('node:path');const read=fs.readFileSync;fs.readFileSync=function(p,...args){if(typeof p==='string'&&path.resolve(p)===process.env.MUTATE_TARGET){const src=read.call(this,process.env.MUTATE_FILE,...args);return src;}return read.call(this,p,...args);};");
const run=(test,extra={})=>cp.spawnSync(process.execPath,[...Object.keys(extra).length?['--require',preload]:[],test],{cwd:root,env:{...process.env,...extra},encoding:'utf8',timeout:30000});
let killed=0;const results=[];
try{
 for(const test of new Set(mutants.map(m=>m[3]))){const r=run(test);if(r.status!==0)throw Error('Baseline failed '+test+'\n'+r.stderr);}
 for(const [file,from,to,test] of mutants){
  const target=path.join(root,file),src=fs.readFileSync(target,'utf8');
  if(!src.includes(from))throw Error('Missing mutation anchor '+file+': '+from);
  const modified=src.replace(from,to);new vm.Script(modified,{filename:file});
  const m=path.join(tmp,'mutant.js');fs.writeFileSync(m,modified);
  const r=run(test,{MUTATE_TARGET:target,MUTATE_FILE:m});
  if(r.error||r.signal||r.status===null)throw Error('Mutation infrastructure failure '+file);
  const dead=r.status!==0;if(dead)killed++;
  results.push({file,mutation:from,killed:dead,test});
 }
 console.log(JSON.stringify({killed,total:mutants.length,results},null,2));
 if(killed!==mutants.length)throw Error('Surviving targeted mutation: improve regression assertions');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
