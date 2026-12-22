# Untrusted phase does not buy reads on the 66-span actual-prime cube

Euclid's [finite consecutive-prime cube](https://github.com/eliottcassidy2000/math/blob/a828b4478343d17d70489c04d995d296b00498e2/research/euclid-gilbreath-66-span-prime-reversed-star-apex-phase-obstruction.md) has eighteen tape/phase pairs on eight tapes. Direct trial division independently confirms all eighteen displayed first-prime witnesses, including the absence of skipped primes between consecutive slots. Their apex values are 0,2,6. Here the phase is **not given or trusted**. A report of phase modulo 35 can be purchased once, or separately a report of each residue modulo 5 and 7, and these are subject to the same fault budget as distinct unordered raw span queries. A flagged erasure consumes its physical query. Count *all* reads including phase. An arbitrary wrong report, including out-of-alphabet, is allowed once in the one-lie rows.

| Silent lies | Flagged erasures | Adaptive | Fixed |
| --- | --- | --- | --- |
| 0 | 0 | 2 | 2 |
| 0 | 1 | 3 | 3 |
| 1 | 0 | 4 | 6 |
| 1 | 1 | 6 | 9 |

The table is the same with no phase reads at all, with one joint phase available, and with the two component residues available separately. In the joint-phase model there is an optimal adaptive strategy that asks for phase first in each row; it is not an improvement in total read count. This concerns apex, not reconstruction of phase or of the input tape.

## All fixed fault levels

Let d=2t+e+1 for t lies and e erasures. A fixed bank needs Hamming distance at least d between any different-apex pair. Each of the three bit positions has a different-apex pair differing only in that bit and agreeing in phase modulo 35, hence in all its projected phase reports. The degree of every variable slot among the chosen span edges must therefore be at least d.

Conversely a span comparing two variable slots changes whenever either endpoint bit changes, because their nonzero shift sizes 12,6,4 are pairwise distinct and cannot cancel. Spans between a fixed and a variable slot also change whenever the variable changes. Thus variable degree at least d suffices. The optimum is 2 at d=1, 3d−3 for 2≤d≤5, and infeasible for d>5. For d≥2 use all three variable-to-variable edges, plus d−2 separate contacts to fixed vertices at each variable. The lower bound charges total required degree 3d, at most three doubled edges, and at least two reads if d=1. This applies even if mod-35 phase is given clean for free, or if any combination of its projections is available.

## Exact adaptive replay

Index tapes with x the low bit, y middle, z high. Maintain masks C and S for candidates with a clean transcript and those whose one lie has been spent. For answer mask B replace (C,S) by (C∩B,(S∩B)∪(C\B)) in the one-lie game, omitting the second term when lies are disallowed. A flagged erasure leaves both masks unchanged, consumes that query, and reduces the erasure credit. Every answer not in the true alphabet is equivalent to B=0. Stop only when the union has at most one apex. The recursion tries all unread physical queries and all possible answers, including erasure when allowed, so certifies both impossibility and existence without relying on a chosen schedule.

```js
const ph=[[4,11,32],[2,9],[24,31],[9,24],[1,22],[2,22],[1,31],[3,8,23]];
const values=[0,0,0,6,2,0,2,6];
const rows=ph.flatMap((rr,b)=>rr.map(r=>({a:values[b],r,
 x:[0,12+12*(b&1),30,32+6*(b>>1&1),50,62+4*(b>>2&1)]})));
const N=rows.length,U=(1<<N)-1;
const mask=f=>rows.reduce((z,d,i)=>f(d)?z|(1<<i):z,0);
const apex=[0,2,6].map(v=>mask(d=>d.a===v));
function run(mods,lie,erase){
 let A=[];
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)A.push(rows.map(d=>d.x[j]-d.x[i]));
 for(let m of mods)A.push(rows.map(d=>d.r%m));
 A=A.filter(v=>new Set(v).size>1)
    .map(v=>[...new Set(v),Symbol()].map(x=>v.reduce((b,y,i)=>y===x?b|1<<i:b,0)));
 const memo=new Map();
 function go(c,s,e,used,k){
  if(apex.some(a=>((c|s)&a)===(c|s)))return true;
  if(!k)return false;
  const key=[c,s,e,used,k].join(',');
  if(memo.has(key))return memo.get(key);
  const ok=A.some((q,j)=>{
   if(used>>j&1)return false;
   const u=used|1<<j;
   return q.every(b=>go(c&b,(s&b)|(lie?c&(U^b):0),e,u,k-1))
       && (!e||go(c,s,e-1,u,k-1));
  });
  memo.set(key,ok);
  return ok;
 }
 for(let k=0;k<=6;k++)if(go(U,0,erase,0,k))return k;
}
for(let mods of [[],[35],[5,7]])
 for(let t of [0,1])for(let e of [0,1])
  if(run(mods,t,e)!==[[2,3],[4,6]][t][e])throw Error('budget mismatch');
```

Three archive lenses: [half-tiling parity address quotient](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/half-tiling-parity-address-quotient-codex-s56.md) distinguishes a fixed report layer from its physical pairs; [endpoint Radon versus trace](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/endpoint-radon-and-trace-corestriction-quotient-tax-codex-20260728.md) motivates testing the downstream quantity after quotienting; [the row-ten elliptic sign quotient](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/jc2-row-ten-elliptic-sign-quotient-20260903.md) motivates checking the exceptional fibers separately. This is a finite certificate on actual interior windows and does not address the Gilbreath leading wall.
