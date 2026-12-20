# Weighted phase capacity replaces the two Brier-240 deletion searches

For the [fixed-base 19-prime Brier family](https://github.com/eliottcassidy2000/math/blob/38fa2ed7d7ba18f46363f742c69eea85ea4b6b20/research/brier240-fixed-template-global-nineteen-guard-optimum.md), the last two old-prime omission pairs pass the unweighted capacity test. Both fail a **weighted** capacity inequality instead, even for fractional mixtures of the six new guards’ phase choices.

For omitted pair P, list the missing signed cells H, minus before plus, with exponents increasing on each sheet. Every new prime has even order d and each minus phase r is coupled to plus phase r+d/2. Give the holes nonnegative integer weights w. Its per-prime capacity is the maximum bin sum after putting a hole (s,e) in bin (e+s d/2) mod d, for s=0 (minus) and s=1 (plus). Any full cover must have total capacity at least the total hole weight: sum the six guards’ weighted contributions, counting overlaps with multiplicity. This also holds for a fractional phase distribution of mass at most one per prime.

| Omitted | Hole weight | Six capacities in order 16,48,48,80,240,240 |
|---|---:|---|
| 241,61681 | 34 | 15,5,5,4,2,2 |
| 61681,4562284561 | 26 | 5,4,4,4,4,4 |

The other 103 omitted pairs retain the original unweighted proof. With five new guards use the published classification as before. Thus no exact-cover branching is needed in the six-guard part of the fixed-family lower bound. No claim over freely changed old phases.

```js
const old=[[3,2,0,1],[7,3,null,1],[5,4,1,3],[31,5,null,2],[17,8,3,7],[11,10,5,0],[13,12,8,2],[151,15,null,9],[41,20,18,8],[241,24,7,19],[331,30,21,6],[61681,40,7,27],[61,60,26,56],[1321,60,14,44],[4562284561,120,78,18]], d=[16,48,48,80,240,240];
for (const [omit,w,target,want] of [[[241,61681],[2,1,2,2,0,2,2,1,1,0,1,1,1,2,1,1,2,2,1,2,1,2,2,2],34,[15,5,5,4,2,2]],[[61681,4562284561],[0,1,0,0,2,1,0,0,1,0,1,1,2,1,4,4,4,4],26,[5,4,4,4,4,4]]]) {
  const H=[];
  for(let s=0;s<2;s++) for(let e=0;e<240;e++)
    if(!old.some(([p,m,...phase])=>!omit.includes(p)&&e%m===phase[s]))
       H.push([s,e]);
  const c=d.map(m=>{
    const b=Array(m).fill(0);
    H.forEach(([s,e],i)=>b[(e+s*m/2)%m]+=w[i]);
    return Math.max(...b);
  });
  if(H.length!==w.length || w.reduce((a,b)=>a+b,0)!==target ||
     c.join()!==want.join() || c.reduce((a,b)=>a+b,0)>=target)
     throw Error("bad certificate");
}
```

## Reading the six protection masks

From the [two independent registers in the six masks](https://github.com/eliottcassidy2000/math/blob/e0a10ce1130c9465932f418ef9196890e2e20a0a/research/euler-brier240-joint-erasure-six-masks.md), the exact nonadaptive membership-read budget is **3** without reporting error. With one arbitrary wrong report, the budget is **9** when physical coordinates can be reread, and correction is impossible when rereads are forbidden. The minus register has two disjoint four-phase supports and costs one clean bit; the plus register has a zero case and two disjoint two-phase supports, costing one clean bit from each support. With one error, fix the other register and compare the plus zero case against each nonzero alternative: each pair differs solely on its own two-phase support, so no amount of repetition-free observing anywhere can correct an error on that pair. So reread-free correction needs extra observables. If repeating measurements with independent report positions is allowed, 9 is sharp: three reports on each plus support and three on the minus union yield minimum Hamming distance three, and the same three pairwise tests force all nine. Here the target is the mask class, not the 24 assignments behind it.

## Structural cross-checks

- [Tournament HodgeRank](https://github.com/eliottcassidy2000/math/blob/b73a42117779e0694ac493c858af7a0ae890714b/01-canon/theorems/THM-895-helmholtz-identity-perron-census.md): degree energy is an aggregated observation; critical-register sampling is analogous to retaining the residual rather than merely the marginal score.
- [Aliquot driver memory](https://github.com/eliottcassidy2000/math/blob/7e25f081c16e77f2022b2ae02614332cacf25669/05-knowledge/results/collatz_aliquot_lehmer_five_20260927.md): a persistent factor and an exclusive witness are distinct; check whether a driver remains mandatory rather than merely continuing to divide.
- [Mondrian axis-flow](https://github.com/eliottcassidy2000/math/blob/dfa49f77c3e69a16edfc40ae1e6fd8d86a2c4b06/research/mondrian-fixed-piece-periodicity-and-axis-flow.md): put weights on the failed cuts, as opposed to merely counting rectangles. Here the obstruction is a one-line weighted capacity inequality, not a geometry construction.
