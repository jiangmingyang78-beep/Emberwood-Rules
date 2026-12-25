// Offline read-only checks for an unpacked Tidal v8 tree with Three installed.
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const input=process.argv[2]
if(!input)throw Error("node tools/probe.mjs /path/to/unpacked/Tidal")
const lib=f=>import(pathToFileURL(resolve(input,f)))
const {blocks}=await lib('src/land.js'),{valley}=await lib('valley.js')
const W=448,H=324,N=W*H
// Eliminate extra activation in order to measure only the background scan.
const blank={L:N,N:W,H,life:[],community:{animals:[]},burning:[],vent:0,radius:0,X:i=>i%W,Y:i=>i/W|0}
const old=new Uint16Array(N),all=new Uint16Array(N),proposed=new Uint16Array(N)
for(let t=1;t<=288;t++){
 blank.t=t;blocks(blank,[])
 for(let i of blank.active){all[i]++;if(t%3===1)old[i]++}
 if(t%3===1)for(let i=Math.floor((t-1)/3)%96;i<N;i+=96)proposed[i]++
}
function hist(a,land){let counts={};for(let i=1;i<N;i++)if(!land||!land[i])counts[a[i]]=(counts[a[i]]||0)+1;return counts}
const seed=Number(process.argv[3]??6047),s=await valley(seed,W),w=s.eco
const sea=s.sea.slice(),coverage=new Uint16Array(N)
let maxError=0,conflicts=0,wetPick=0,fireDiff=0
for(let step=1;step<=864;step++){
 s.tick()
 if(step%3===0&&w.t%3===1)for(let i of w.active)coverage[i]++
 if(step%30===0)maxError=Math.max(maxError,...s.delta().map(Math.abs))
}
for(let i=0;i<N;i++){
 if(!s.B.mask[i]||s.B.id[i]<0)continue
 if(s.water[i]<=.02&&s.B.depth(i)>.02)conflicts++
 if(s.seen[i]&&s.water[i]<=.02&&s.B.depth(i)>.02&&s.grass[i]+s.tree[i]>=.08)wetPick++
 if((s.fire[i]>.01)!==(w.fire[i]>.01))fireDiff++
}
let cells=[]
for(let i=0;i<N;i++)if(s.B.mask[i]&&s.seen[i]&&s.B.id[i]>=0&&s.water[i]<=.02&&s.B.depth(i)>.02&&s.grass[i]+s.tree[i]>=.08)cells.push(i)
cells.sort((a,b)=>s.B.depth(b)-s.B.depth(a))
const test=cells[0],fireTest=[]
if(test!==undefined){
 const accepted=s.apply(test,1)
 for(let t=0;t<=30;t++){
  if(t)s.tick()
  if([0,3,10,30].includes(t))fireTest.push({test,t,accepted,near:s.water[test],depth:s.B.depth(test),S:s.fire[test],eco:w.fire[test],fuel:w.fuel[test]})
 }
}
let never=0,land=0
for(let i=1;i<N;i++)if(!sea[i]){land++;if(!coverage[i])never++}
const raw={seed,fireTest,steps:864,ecoTicks:288,scanOnly:{excludedIndex:0,all:hist(all),ecology:hist(old),proposed:hist(proposed)},initialLandWithoutIndex0:land,observedLandscapeSchedule:hist(coverage,sea),never,activeWaterPredicateMismatch:conflicts,seenWetFireCandidates:wetPick,activeFireFlagMismatch:fireDiff,maxError}
assert(w.t===288+(fireTest.length?10:0)&&never>0&&maxError<1e-5&&hist(proposed)[1]===N-1)
console.log(JSON.stringify(raw,null,2))
