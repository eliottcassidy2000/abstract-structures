# All fixed mixed-fault budgets from five actual prime pairs

Keep the [width-seven fixed-bank observer](https://github.com/eliottcassidy2000/abstract-structures/blob/550a35f2e408dba143d7c4823265e6792eab1ea7/abstract-concepts/gilbreath-width-seven-first-hit-fixed-second-bit-bank.md): ordinary gap cap 14, at most two gaps above 8, prime starts above 7, trusted full parity and adjacent-comparison transcript, and fixed second-bit reads at distinct cells independent of the transcript. The target is first positive hot depth or none.

With t lies and e flagged erasures on the fresh reads put d=2t+e+1. The exact budget is **2d for d=1 through 6; 15 for d=7; impossible for d>=8**. This contrasts with the transcript-selected budget d at every feasible d. Upper bounds cover all wheel-admissible words; lower bounds hold on actual consecutive primes.

## Multigraph proof of both lower bounds

For target-different words with a common trusted transcript, their second-bit disagreement mask must meet the bank at least d times. For two codewords at distance at most 2t+e, erase at most e of the disagreeing coordinates and split the rest between the two allowed sets of t lies; conversely distance at least d precludes overlap. The five actual pairs in the replay produce five such masks.

Represent the first four masks as vertices 1–4. Every informative cell belongs to exactly two of these four, so a read is an edge of a multigraph. The multiplicities for 12,13,14,23,24,34 are respectively 1,4,2,3,7,5. Six remaining cells belong to none of the four. At least d incident reads are required at each vertex, yielding at least 2d reads.

Suppose d=7 and there are 14 reads. Their degree is exactly seven at all four vertices. Vertex 1 exhausts its seven available edges, so 4 of the reads have type 13. Opposite edge counts agree in any regular four-vertex multigraph: sum the two degrees on each side of that split and subtract. Thus exactly 4 have type 24 too. The fifth mask consists precisely of the other four edge types (the cut {1,3}|{2,4}); it sees only 14-8=6 reads, contradiction. The first mask has just seven cells, so even a complete bank cannot give distance eight. No volume estimate, average observation or cutoff assumption on prime magnitudes is used.

The upper banks are given below as 28-bit masks, ordered by row then column, with the first cell the least significant bit. Replay by trial division verifies all five actual pairs, and the 3,5,7 wheel verifies the upper bounds.

```js
const groups=new Map(),seen=new Set(),masks=new Set();
function obs(row){
  let id='', z=0, bit=0, d=0, hit=-1;
  while(row.length){
    if(d&&hit<0&&row[0]>1)hit=d;
    for(const x of row){id+=x&1;z|=((x>>1)&1)<<bit++;}
    const a=row.slice(1).map((v,i)=>v-row[i]);
    id+=':'+a.map(x=>Math.sign(x)+1).join('')+';';
    row=a.map(Math.abs);d++;
  }
  return [id,z,hit];
}
function go(x,w,k){
  if(w.length===7){
    const t=w.join('');if(seen.has(t))return;seen.add(t);
    const [id,z,l]=obs(w),g=groups.get(id)||[];
    for(const [v,h] of g)if(h!==l)masks.add(z^v);
    g.push([z,l]);groups.set(id,g);return;
  }
  for(let h=1;h<=7;h++) {
    const j=k+ +(h>4),y=x+2*h;
    if(j<=2&&y%3&&y%5&&y%7)go(y,[...w,h],j);
  }
}
for(let x=1;x<105;x++)if(x%3&&x%5&&x%7)go(x,[],0);
function pc(x){let n=0;while(x){x&=x-1;n++;}return n;}
function good(bank,d,ms=masks){return [...ms].every(x=>pc(x&bank)>=d);}
function prime(n){for(let p=2;p*p<=n;p++)if(n%p===0)return false;return n>=2;}
function witness([x,w]){
  w=[...w].map(Number);let y=x;
  if(!prime(x))throw Error('start');
  for(const h of w){
    for(let k=1;k<2*h;k++)if(prime(y+k))throw Error('interloper');
    y+=2*h;if(!prime(y))throw Error('mark');
  }
  return obs(w);
}
const pairs=[
  [[11797553,'3424563'],[3814703,'3424561']],
  [[444517,'3215432'],[5587489,'5435432']],
  [[5377357,'3212453'],[35124361,'3212673']],
  [[6691457,'3451543'],[17,'1231321']],
  [[11751023,'4321323'],[6894743,'4321545']]
];
const low=pairs.map(([a,b])=>{const x=witness(a),y=witness(b);if(x[0]!==y[0]||x[2]===y[2])throw Error('pair');return x[1]^y[1];});
const tally={};for(let j=0;j<28;j++){
  const key=low.slice(0,4).map((m,i)=>(m>>j&1)?String(i+1):'').join('');
  const a=tally[key]??=[0,0];a[0]++;a[1]+=(low[4]>>j)&1;
}
for(const [k,n,l] of [['',6,0],['12',1,1],['13',4,0],['14',2,2],['23',3,3],['24',7,0],['34',5,5]])
  if(tally[k]?.join()!==[n,l].join())throw Error('multigraph');
if(pc(low[0])!==7)throw Error('eight hits impossible');
const upper=[4194368,8392769,144736321,149028933,166330437,167383107,234492007];
for(let i=0;i<upper.length;i++)
  if(pc(upper[i])!==2*i+2+(i===6)||!good(upper[i],i+1))throw Error('upper');

```

Three archive lenses: the [Collatz tension/circulation dual](https://github.com/eliottcassidy2000/math/blob/60dfaba2c95a5f1ccab5f2d6bcfe25ef9f2313af/01-canon/theorems/THM-4482-ranks-are-tensions-strategy-cube.md) suggests a short dual witness rather than a table of failed optimizations; the [Fermat trace lattice](https://github.com/eliottcassidy2000/math/blob/3eb17da4f5042afecbb9ed4939aad37fde8f4d51/research/fermat_mixed_endpoint_two_tight_orbits_saturated_lattice_erdos_20261214.md) distinguishes integral feasibility from bounded slot supply, just as exhaustion at vertex 1 is decisive here; the [Vitali tournament atom](https://github.com/eliottcassidy2000/math/blob/cc94fcbb3a9f9cdeca9809ae6aa76fcc704f6217/04-computation/arc_orientation_invariant.py) looks for a single residual statistic inside a fixed observation fiber, here the additional fifth cut. These are exact local tests, not a transfer to the prime-2 wall.
