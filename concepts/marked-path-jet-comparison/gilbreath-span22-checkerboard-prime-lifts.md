# The first pinned rank-two Gilbreath seam is an arithmetic checkerboard

The [all-phase rank census](https://github.com/eliottcassidy2000/abstract-structures/blob/3c1c863311c74ba70a8f78046f13bd25c7238b77/concepts/marked-path-jet-comparison/gilbreath-seam-tensor-integral-rank.md) found pinned rank two first at half-span 22 in the cap-five wheel 1155 model. Here is a lift including the entire four-gap history. It extends [Euler's common-history test for the five-way fiber](https://github.com/eliottcassidy2000/math/blob/4c7f6ff9ceea95ebb673a12a44d43ae841438eef/research/euler-wheel1155-five-way-history-common-lift-classification.md) to all four corners of this different, earliest same-position rank-two example.

The two prefixes are 15 and 33, both of half-span 6; the suffixes are 13534 and 13354, both of half-span 16. All four combinations have terminal driver state (4,1,1,1). At residue 347, history 3435 sets state (5,2,1,1) and the observations are
```
       13534    13354
15     0122021  0122201
33     0122201  0122021
```
At the fifth and sixth output cells, 0 and 2 exchange. The two observations are indistinguishable modulo 2. But dividing just the fifth value by 2 reads exactly XOR of the two choices; the sixth reads its complement. Identifying the two word values with +1 and −1 gives the rank-one signed matrix (1,−1)^T(1,−1), whereas observing either named word gives a rank-two indicator. This distinction between character coordinates and indicator rank is exact and does not use primality.

## Arithmetic checks

Both full words have the same marked history in each row below. Signed offsets are relative to the root at the end of that history. All 12 histories give the same checkerboard pattern and an admissible common envelope of all four marked prime tuples. The three phase counts are the numbers of allowed common root residues for the retained points alone; the four budgets are the respective minimum numbers of new primes needed to force every skipped odd point composite, in row-major corner order.

|Root mod 1155|History|Common phases mod 13,17,19|Minimum guard budgets|
|---:|:---|:---|:---|
|347|3435|2, 5, 7|3, 3, 4, 4|
|347|5435|3, 6, 7|4, 4, 4, 4|
|452|2435|2, 6, 7|4, 4, 4, 4|
|452|2453|3, 6, 7|3, 3, 3, 3|
|452|3435|2, 5, 7|4, 4, 5, 4|
|452|3453|3, 5, 7|3, 3, 4, 3|
|1082|2435|2, 6, 7|4, 4, 4, 4|
|1082|2453|3, 6, 7|4, 4, 4, 4|
|1082|3435|2, 5, 7|4, 4, 5, 4|
|1082|3453|3, 5, 7|4, 4, 5, 4|
|1082|5435|3, 6, 7|5, 5, 6, 5|
|1082|5453|4, 6, 7|4, 4, 5, 4|

For root residue 347 and history 3435, explicit minimum banks in (prime, root residue) notation are:
```
[[13,7],[17,9],[19,12]]
[[13,7],[17,9],[19,8]]
[[17,2],[19,17],[23,4],[29,3]]
[[13,9],[17,2],[19,17],[23,4]]
```
The union has just 14 sites (each corner retains 12), so primes above 13 cannot cover every class. Small primes are certified by direct residue count. The guard optimum is exact: at each prime choose at most one permitted residue and keep the cheapest union of covered holes. A prime larger than the interval diameter can cover only one site and is interchangeable with a fresh such prime; the enumerated pool already contains more of these than there are holes.

Each corner has its own CRT bank, so **under Dickson's conjecture** each becomes a block of consecutive primes with the recorded history and fourth-row word. A shared admissible envelope is not a shared adjacency bank: a point retained by one corner is skipped by another. A direct prime sieve found no occurrence in these 48 fixtures with odd root up to 50,000,000. This result does not settle Gilbreath.

## Archive transfers
- [Staircase grid reflection](https://github.com/eliottcassidy2000/math/blob/989c367b34ca84937750a9f43dfe38195cbf6744/04-computation/lean/TournamentH7/TournamentH7/GridReflection.lean): a single flip exchanges the labels; the two-flip involution is the preserved diagonal in this checkerboard.
- [Difference-array waiting room](https://github.com/eliottcassidy2000/math/blob/491ee67d6c4dc51048d89fec2e2ede4540d79f7c/04-computation/amm12592_entry_reduction_boxeph.py): the archive follows named state after the feed stops, instead of trusting the drain of a scalar. Here the two histories agree on their eventual terminal fold yet disagree at exactly two internal cells.
- [Marked module rebasing](https://github.com/eliottcassidy2000/math/blob/f01a7113774301573ebdacc6a49918b3ae54d242/05-knowledge/results/session261_creative_chanpak_20261111/constructors/MODULE_REBASE.md): replacing a module is valid after checking the interface profile. Here physical joining needs just the XOR label for the finite read, while prime adjacency needs its own guard conditions.

## Replay
```js
const R=(function(){

const mod=(x,p)=>(x%p+p)%p,primes=Array.from({length:100},(_,p)=>p).filter(p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q));
const ok=x=>[3,5,7,11].every(p=>mod(x,p));
const gap=(w,k=0)=>[k,...[...w].map(x=>k+=2*+x)];
const shape=w=>{let E=[];for(let x of [...w].map(Number)){let A=[x];for(let y of E)A.push(x=Math.abs(x-y));E=A}return E};
const bad=A=>primes.filter(p=>new Set(A.map(a=>mod(a,p))).size===p);
const ws=["1513534","1513354","3313534","3313354"];
let out=[];
for(let p of [347,452,1082])for(let i=0;i<625;i++){
 let h=i.toString(5).padStart(4,"0").replace(/./g,x=>String(+x+1));
 let H=gap(h),d=H.at(-1);H=H.map(x=>x-d);
 if(!H.every(x=>ok(x+p))||!ws.every(w=>gap(w).every(x=>ok(x+p))))continue;
 let s=shape(h);if(s[1]!==2||s[2]!==1)continue;
 let A=ws.map(w=>[...H.slice(0,-1),...gap(w)]);let indiv=A.map(bad),union=bad(A.flat()),diags=[[0,3],[1,2]].map(ids=>bad(ids.flatMap(i=>A[i])));
 out.push({p,h,s,indiv,union,diags,A})
}
return {out,ws,primes,helpers:null};
})();
const checked=(function(R){

function guards(p,A){
 const mod=(x,p)=>(x%p+p)%p, present=new Set(A),lo=Math.min(...A),hi=Math.max(...A);
 const holes=Array.from({length:(hi-lo)/2+1},(_,i)=>lo+2*i).filter(x=>!present.has(x)&&[3,5,7,11].every(q=>mod(p+x,q)));
 let primes=Array.from({length:200},(_,p)=>p).filter(p=>p>11&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q));
 let D=new Map([[0,[]]]);
 for(let q of primes){const blocked=new Set(A.map(x=>mod(-x,q))),N=new Map(D);
  for(let a=0;a<q;a++)if(!blocked.has(a)){
   let B=holes.reduce((t,x,i)=>t+((mod(x+a,q)===0?1:0)<<i),0);if(!B)continue;
   for(let [u,w] of D){let v=u|B;if(!N.has(v)||N.get(v).length>w.length+1)N.set(v,[...w,[q,a]]);}
  }D=N;
 }
 const bank=D.get((1<<holes.length)-1);
 return {holes,bank};
}
return R.out.map(x=>({...x,g:x.A.map(A=>guards(x.p,A)),ph:[13,17,19].map(p=>p-new Set(x.A.flat().map(u=>(u%p+p)%p)).size)}));
})(R);
if(checked.length!==12||checked.some(x=>x.union.length))throw Error("admissibility");
for(const a of checked){
 const O=R.ws.map(w=>{let E=a.s,L="";for(let x of [...w].map(Number)){let A=[x];for(let y of E)A.push(x=Math.abs(x-y));L+=A.pop();E=A}if(E.join("")!=="4111")throw Error("end");return L});
 if(O[0]!==O[3]||O[1]!==O[2]||O[0][4]!=="0"||O[1][4]!=="2"||O[0][5]!=="2"||O[1][5]!=="0"||O[0].slice(0,4)!==O[1].slice(0,4)||O[0][6]!==O[1][6])throw Error("checkerboard");
}
console.log(checked);
```
