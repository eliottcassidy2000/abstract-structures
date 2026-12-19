# The cap-ten Gilbreath frontier: exact erasure obstructions through seven reads

This extends the [one- and two-erasure census](https://github.com/eliottcassidy2000/math/blob/20fb42015055a5a27c7997fc381d585fb213eea5/research/weil-gilbreath-cap-ten-frontier-one-two-erasure-census.md), not the [no-span sparse-read optimum](https://github.com/eliottcassidy2000/math/blob/ea4f26387c0e41ac39b14646833f02797cb0d1b5/research/weil-gilbreath-cap-ten-minimum-fifteen-row-reads.md). The 47 offsets start at zero, have even gaps in [2,10], and finish at 292. Each odd prime wheel must miss a residue. The row of 43 reads is the third absolute-difference row of the 46 half-gaps, indexed from zero.

For a tape take the exact support of the mismatches against the reference row. An erasure pattern E introduces a rival iff it contains one of the following minimal nonempty supports (for |E| at most seven):
```
8,12
12,16
41,42
23,24,25,26
26,27,28,29,30
6,7,8,10,11
14,15,17,18,19,21
14,15,17,18,23,25
4,6,9,12,13,14
2,4,9,12,13,14
2,4,7,8,9,10,11
```
Every failing triple contains one of the three old pairs. The first independent new obstruction is the unique four-set {23,24,25,26}; a witness is obtained by changing offset 166 to 162 in the reference tape. The counts of failing erasure sets for sizes 0 through 7 are 0, 0, 3, 122, 2419, 31164, 293303, 2149767. Count by inclusion–exclusion over the eleven minimal supports, using binomial(43−|union|, k−|union|) for a union and k erasures.

The full wheel permits 77 tapes at distance at most seven (including two at distance zero), and 42 distinct exact supports. Counts by exact distance: 0:2, 1:0, 2:5, 3:5, 4:7, 5:13, 6:23, 7:22. Primes through 19 already suffice to reproduce the *failing patterns*, although the wheel through 19 admits 26 additional tapes in the radius. Each contains a known minimal support; all 26 are rejected at 23. The full wheel and wheel through 23 agree on tape multiplicities throughout the radius. Moduli past 47 cannot be filled by 47 offsets. The distinction is between preserving the observable failure predicate and preserving every witness. No assertion of consecutive-prime realization or an infinite Gilbreath bound is made.

Archive comparisons: [perfect-number packets](https://github.com/eliottcassidy2000/math/blob/529713c7f4d27a3056bcd9328d2515caba0b65c4/05-knowledge/hypotheses/HYP-3013-lrc14-perfect-number-packet-merge.md) retain factorization when a projected defect agrees (here keep witness multiplicities separate); [partial-choice Collatz levels](https://github.com/eliottcassidy2000/math/blob/eecef1691f568fc789acde8ac8e9a215ce90b343/05-knowledge/hypotheses/HYP-9121-rising-run-excursion-suffices.md) compare equal allowances, not the growth of unlike survivor populations (here compare exact erasure weights); [Petersen packet host](https://github.com/eliottcassidy2000/math/blob/3c963603ea88d55fe1d050d4d6d9bf2b37430b5d/05-knowledge/results/five_seven_twelve_seventeen_moore_splitting_20261203/README.md) separates quotient incidence from lifting to genuine vertices (here exact support containment from prime adjacency).

## Replay (JavaScript)

```js
const ref=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292];
const D=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
const W=D(D(D(D(ref).map(x=>x/2))));
const P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47];
const g=[],pos=[0],err=[],A=new Map(),B=new Map();
const out=(a,b,c,d)=>Math.abs(Math.abs(Math.abs(d-c)-Math.abs(c-b))-Math.abs(Math.abs(c-b)-Math.abs(b-a)));
const add=(M,k)=>M.set(k,(M.get(k)??0)+1);
let nodes=0;
function dfs(s,masks){
  nodes++;
  let i=g.length;
  if(i===46){
    const p=P.find(q=>new Set(pos.map(x=>x%q)).size===q);
    const k=err.join(",");
    if(!p){add(A,k);add(B,k);}
    else if(p===23)add(B,k);
    else if(p>23)throw Error("late wheel veto");
    return;
  }
  for(let x=1;x<=5;x++){
    let z=s+2*x,r=45-i,j=i-3;
    if(z+2*r>292 || z+10*r<292)continue;
    let b=i>=3 && out(g[i-3],g[i-2],g[i-1],x)!==W[j];
    if(b && err.length>=7)continue;
    let next=masks.map((m,k)=>m & ~(1<<(z%P[k])));
    if(!next.every(Boolean))continue;
    if(b)err.push(j);g.push(x);pos.push(z);
    dfs(z,next);
    if(b)err.pop();g.pop();pos.pop();
  }
}
dfs(0,P.slice(0,4).map(p=>((1<<p)-1)^1));
function edges(M){
  const R=[...M.keys()].filter(Boolean).map(x=>x.split(",").map(Number));
  return R.filter(e=>!R.some(f=>f.length<e.length&&f.every(j=>e.includes(j))))
    .map(String).sort();
}
const count=M=>[...M.values()].reduce((x,y)=>x+y,0);
if(nodes!==1118278||A.size!==42||count(A)!==77||count(B)!==103||String(edges(A))!==String(edges(B)))throw Error("census");
console.log(edges(A));
```
