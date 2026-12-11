// Explicit test doubles: no actual browser, localStorage or network in these loops.
const WEAPONS=window.MW4_WEAPONS,GUNSMITH=window.MW4_ATTACHMENTS,STORE_KEY='mw4camo-io-v1';
const state={mode:'MW4',completed:{},favorites:[]};
const filter={search:'',category:'All',fav:false,status:'All'};
const location={hash:'#/dashboard'},warning={hidden:true};
let failStorage=false,stored='',undo=null,renderCount=0;
const document={getElementById:()=>warning,body:{classList:{toggle(){}}}};
const localStorage={setItem(k,v){if(failStorage)throw Error('quota');stored=v;},getItem(){if(failStorage)throw Error('blocked');return stored;}};
function notify(){} function notifyUndo(msg,fn){undo=fn;} function render(){renderCount++;} function stashDraft(){} function preserveClassDraft(){}
const mobileNavigation={matches:true},sidebar={classList:{toggle(k,v){sidebar.open=v;}},inert:true},sidebarBackdrop={classList:{toggle(){}}},menuToggle={setAttribute(k,v){menuToggle[k]=v;},focus(){}},menuClose={focus(){}};
let preference='auto';const navigator={connection:{},deviceMemory:8,hardwareConcurrency:8};
const KEY_REFRESH='mw4camo-refresh-interval-v1',INTERVALS=[0,5,15,30,60,180,360,720,1440],DEFAULT_MINUTES=60;
// The universal model defines KEY; mocked readInterval reads the same storage irrespective of key.
