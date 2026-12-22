# Silent Collatz splices have an exact dyadic first-split law

Work on [Principia's public stationary inverse-fibre frontier](https://github.com/PrincipiaMathOrg/collatz/blob/main/agent-code/collatz-frontier/most_promising_approaches.md#stationary-inverse-fiber-extinction) read-only. Extend [Lagrange's first invisible Ferrers seam](https://github.com/eliottcassidy2000/math/blob/a5c26240debef1eacda4288f4e5bf4d16f143cfb/research/lagrange-collatz-virtual-clock-and-first-invisible-ferrers-seam.md): a clock can correctly read the halving budget and still confuse the actual physical splice.

## Exact dyadic separation in an equal-budget fibre

Take different forward odd-valuation words a,b of the same length r, same total halvings A, sharing a positive odd endpoint z. Let their first differing letter be at index j, using 1-indexing, with common prefix halving sum H before that letter. Their starting values x_a and x_b satisfy
```
v2(x_a - x_b) = H + min(a_j,b_j).
```
Indeed `3^r x = 2^A z - C`. As in the [Principia affine identity](https://github.com/PrincipiaMathOrg/collatz/blob/main/RESEARCH_NOTES.md), the terms of C have powers of two equal to the accumulated prefixes through lengths 0,...,r−1, each multiplied by an odd power of three. The common initial terms cancel. The first differing prefix exponents are H+a_j and H+b_j (j is not the final letter because the totals agree). Exactly one remaining term has the lower exponent, so its coefficient cannot cancel modulo the next power of two. Division by the odd 3^r preserves the valuation. This identifies the low-bit observation exactly with the first chronological split and requires no distribution hypothesis.

## Depth-eleven counterexample and exact census

The first nonphysical zero-charge seam appears at depth 5 and has gap 4, as Lagrange showed. At depth 8 a gap 16 survives comparison mod 16; at depth 11 a gap 64 survives comparison mod 64. At endpoint **553099**, the depth-eleven least predecessor is **52382827**, with valuation word `(1,2,2,1,2,1,2,3,1,1,8)`. Its first odd step goes to **78574241**. But the depth-ten least predecessor is **78574177**, with word `(2,2,1,1,4,4,2,2,3,2)`. Both ten-step tails spend 23 halvings, and the preceding step spends one. The tails share `2,2,1` then split at `2` vs `1`; the separation law reads 5+1=6 binary digits. These are actual finite paths and least predecessors, not arbitrary equal-budget words.

Exact counts for *eventual* affine representatives, over the ternary unit endpoint classes where `z > 2((3/2)^h-1)`:

| depth | silent nonzero seams | largest v2 of a silent gap |
|--:|--:|--:|
|5|4|2|
|6|24|2|
|7|88|2|
|8|356|4|
|9|1516|4|
|10|5448|4|
|11|19060|6|
|12|64206|6|

Thus seven low bits suffice and six fail on this depth-at-most-twelve census. This does not decide whether any uniform bit count suffices at larger depth. The raw low bits and the exact clock are different observables.

## Why the finite state scan is exhaustive

For a word of h odd steps, the forward affine intercept is at most `K_h=(3/2)^h−1` since each step has multiplier at most 3/2 and additive term at most 1/2. At z>2K_h, any larger total A gives a larger start than any smaller total: its lower bound `2^A(z−K_h)/3^h` exceeds the smaller slope times z. A greedy inverse path with each valuation at most four exists for every odd endpoint prime to three: one of the first two exponents of the necessary parity avoids a multiple of three. Thus the total cap 4h is sufficient. For fixed A minimize the start by maximizing carry. If the last inverse exponent is a and the earlier word has values E,C, the new values are E+a and `2^E+3C`; all candidates depend on the endpoint modulo `3^(h+1)`. Extend with the odd representative as needed. The first valuation of the minimizing word is tracked separately. The replay computes the exact tail carry from this mark and compares with the unrestricted predecessor at depth h−1.

```js
function scan(H){
 let mod=3,B=new Array(mod),C=new Array(mod),F=new Array(mod);
 for(let z=1;z<mod;z++)B[z]=0,C[z]=0n,F[z]=0;
 const out=[];
 for(let h=1;h<=H;h++){
  const M=3*mod,E=new Uint8Array(M),D=Array(M),G=new Uint8Array(M),T=3n**BigInt(h-1);
  let pow=[1];for(let i=1;i<=4*h;i++)pow[i]=2*pow[i-1]%M;
  let pot=new Map(),big=[0,0,0,0,0],vmax=[0,0,0,0,0],ct=[0,0];
  for(let z=1;z<M;z++)if(z%3){
   let aBest=255,cBest=-1n,bBest=0;
   for(let a=1;a<=h*4&&a+(h-1)<=aBest;a++){
    let num=pow[a]*z%M-1;if(num%3||num%9===0)continue;
    const y=num/3, k=B[y]+a;
    if(k>aBest)continue;
    const c=(1n<<BigInt(B[y]))+3n*C[y];
    if(k<aBest||c>cBest){aBest=k;cBest=c;bBest=h===1?a:F[y];}
   }
   E[z]=aBest;D[z]=cBest;G[z]=bBest;
   const t=z%mod;
   if(h>=2&&E[z]-B[t]===bBest){
    const g=(C[t]-(cBest-T)/(1n<<BigInt(bBest)))/T;
    if(g<0n||g%2n)throw Error([h,z,String(g)]);
    if(g){
     ct[1]++;let j=0;while(!(g>>BigInt(j)&1n))j++;
     pot.set(j,(pot.get(j)||0)+1);
     if(g>BigInt(big[0]))big=[Number(g),z,E[z],B[t],bBest];
     if(j>vmax[0])vmax=[j,z,Number(g),E[z],B[t]];
    }else ct[0]++;
   }
  }
  out.push({h,ct,big,vmax,pot:[...pot].sort((a,b)=>a[0]-b[0])});
  mod=M;B=E;C=D;F=G;
 }
 return out;
}
console.log(scan(12).slice(4));
```

Three niche connections:
- [Lonely Runner inverse-owner digit](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/07-reflections/lrc-r5-owner-node-inverse-owner-branch-crossing-codex-20260816.md): the owner-node Boolean square cannot see a three-way rank restored by a specific inverse digit. Here the scalar clock also identifies the wrong quotient; the precise added invariant is the *first differing accumulated halving exponent*.
- [Decimal 998001 window-lift semigroup](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/05-knowledge/results/decimal_998001_composable_carry_operator_and_proof_forge_20261209.md): composable radix quotients can retain an entire projected window without selecting an underlying route. The Collatz recurrence composes an exponent and integer carry; retaining only its additive exponent discards the branch split.
- [Twin Mondrian hexagons with identical square projections](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/research/gauss-marked-projection-double-mondrian-and-trefoil-trace.md): the missing cube corner leaves the local projections unchanged. The depth-eleven example is a similarly exact pair with identical budget and matching low-bit projections but different splice endpoints.

The next test is whether the first-split exponent of *least* inverse representatives is bounded at all depths, not whether general artificially padded word pairs can agree for arbitrarily long.
