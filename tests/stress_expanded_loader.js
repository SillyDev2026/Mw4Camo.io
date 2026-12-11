'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {TextEncoder,TextDecoder}=require('node:util');
const {performance}=require('node:perf_hooks');
const N=Number(process.env.STRESS_ITERATIONS??1000000);
if(!Number.isSafeInteger(N)||N<1||N>10000000)throw Error('Invalid STRESS_ITERATIONS');
const root=path.resolve(__dirname,'..');
const context=vm.createContext({window:{},TextEncoder,TextDecoder,URL,performance,N,console,btoa:s=>Buffer.from(s,'binary').toString('base64'),atob:s=>Buffer.from(s,'base64').toString('binary')});
for(const file of ['universal-workspace.js','universal-lab-model.js','universal-camo-model.js','universal-progression.js','universal-classes.js','universal-camo-catalog.js','universal-builds.js','universal-armory-data.js','universal-armory.js','data/weapons.js','data/attachments.js','share-codes.js','feed-guard.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
const appSource=fs.readFileSync(path.join(root,'app.js'),'utf8');
for(const name of ['sessionSummary','ttkEstimate','patchModeMatches','goalAffinity','patchMatchLines','safeDateTime']){const start=appSource.indexOf('function '+name+'('),end=appSource.indexOf('\nfunction ',start+1);if(start<0||end<0)throw Error('Missing main app test target '+name);vm.runInContext(appSource.slice(start,end),context,{filename:'app.js:'+name});}
vm.runInContext(fs.readFileSync(path.join(__dirname,'stress_expanded_cases.js'),'utf8'),context,{filename:'stress_expanded_cases.js'});
console.log('Expanded million-iteration logic stress suite completed. Browser tests run separately.');
