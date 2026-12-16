# A stable reverse tree at the 9/8 spill, and what survives in aliquot and table coordinates

This extends the [20-step bidirectional compiler](https://github.com/eliottcassidy2000/math/blob/9bfcc2dae97ba12b9599eb3de2b6a5a3f7776b03/research/collatz-bidirectional-receipt-compiler-through-twenty.md), its [lateral joins](https://github.com/eliottcassidy2000/math/blob/7e9e85f46b8f4c0056aa4efadc6f99c023496654/research/collatz-lateral-first-hit-joins-dyadic-ternary-compiler.md), and [Fermat's finite first-spill census](https://github.com/eliottcassidy2000/math/blob/4f808f9a256f3ca4aa40ab2001879f295427b9b2/research/fermat-collatz-negative-110-cycle-first-spill-and-fresh-joins.md). It concerns one marked spill, not every join or every seed.

## One finite tree certifies infinitely many positive windows

For k≥1 and m>0 with m≡1 mod 8, put n=8^k m−5 and z=(9^k m−5)/2. The word (110)^k shadows the negative shortcut cycle −5→−7→−10→−5, and z is the output of the first even spill. A fresh rival at z must use the alternate odd parent h=3^(2k−1)m−2: the actual incoming edge is even. Instead of refining every positive lane separately, root the reverse compiler at the signed anchor **−2**. Its moves are e(x)=2x and o(x)=(2x−1)/3 when integral.

If an inverse prefix has used u odd moves, its positive evaluation at h differs from its evaluation at −2 by 2^j·3^(2k−1−u)m after j moves. While u<2k−1 this difference is a multiple of 3, so the existence of the next odd move is identical. A finite tree with maximum internal odd count U transfers to the whole positive family as soon as 2k−1>U. This is the same spent-vs-supplied digit criterion as in the 20-step compiler, with all unused digits collapsed to one negative anchor.

**Computed exactly:** through depth 54 at −2 there are 4,320,957 words on the last row, the largest odd count on any internal row is 27, the largest at the terminal row is 28, and **no prefix has multiplier 2^j/3^u<1**. To bound the lost affine carry, write each inverse word as R h−C, R=2^j/3^u. Even moves leave C/R unchanged; an odd move increments C/R by 1/(2R_previous)≤1/2. Thus every returned seed is ≥h−14, because R≥1 and h>14. For k≥15, 2k−1≥29 and h−14>n for all allowed m (already 3^29−8^15>16, with the gap increasing). Therefore **no fresh smaller rival of length ≤55** can join at this spill, for *every k≥15*. The initial edge from z to h adds one to the depth. Combined with the earlier census for k=10,…,16, no k≥10 has a fresh smaller rival through length 40 at this spill. There may still be a shorter join elsewhere on the ascent or a longer fresh join here.

```js
const L=54, a=Array.from({length:L+1},(_,i)=>2n**BigInt(i)),
b=Array.from({length:L+1},(_,i)=>3n**BigInt(i));
let terminal=0, inner=0, tip=0;
function dfs(x,j,o){
  if(a[j]<b[o])throw Error("contracting prefix");
  if(j===L){terminal++;tip=Math.max(tip,o);return;}
  inner=Math.max(inner,o);
  dfs(2n*x,j+1,o);
  if((2n*x-1n)%3n===0n)dfs((2n*x-1n)/3n,j+1,o+1);
}
dfs(-2n,0,0);
if(terminal!==4320957||inner!==27||tip!==28)throw Error("tree counts");
```

## Aliquot analogue: exact one-step collision cap on a fixed prime driver

Let S denote the proper-divisor sum, σ the full sum, and p a prime. For p∤c,
```
(p−1) S(c p^e) = A_c p^e − σ(c),   A_c=pσ(c)−(p−1)c.
```
The coefficient A_c is a p-adic unit. For distinct cores c,d, a meeting satisfies A_c p^e−A_d p^f=Δ=σ(c)−σ(d). If Δ=0 then valuations force e=f and equality forces c=d, so there is no meeting. Otherwise put v=v_p(Δ). Unequal exponents force min(e,f)=v. After dividing by p^v, the branch e=v<f has left side strictly below A_c−A_d, and the branch f=v<e has left side strictly above A_c−A_d. Each is strictly monotone, so at most one unequal-exponent solution exists across both. Equal exponents give at most one additional solution. Thus **at most two exact one-step meetings** across the two entire towers, and the bound is tight: c=13,d=3,p=2 gives S(13)=S(3)=1 and S(26)=S(12)=16.

The [sticky-driver archive](https://github.com/eliottcassidy2000/math/blob/6261abcfc058ae29dde5ef6f8615fbd2f0bb33a0/05-knowledge/results/collatz_sticky_20260927_size_coupled_persistence.md) explains why this transfers only for fixed cores. The prime tower formulas retain the core, its divisor sum and its exponent; a residue class alone does not fix the unknown cofactor. This is an exact local join compiler, not a model for all iterates of the aliquot map or a density inference. On the [39–40–41 pure ternary hinge](https://github.com/eliottcassidy2000/math/blob/0f02c5e1f140c54e92a7f49caf6773323c4f26f4/05-knowledge/results/collatz_39_40_41_aliquot_hinge_20261208/README.md) the minus odd branch really is a divisor count, but that identity is for a marked power of three, not for arbitrary neighbors.

## The two mod-19 phases are offset rather than glued at higher precision

Use the centered page modulus M_i=4u_i+s on a signed 110 arm for s=±1. Then 8M_(i+1)=9M_i+19s. If the shifted height on another arm is doubled, its aligned modulus is N_i=2M_i+19s. Hence their gcd is exactly gcd(M_i,19): even when the 19 seam survives every aligned step, it never survives simultaneously to 19². This is a statement about moduli, not a count of equal cells or a shared orbit vertex.

On the seam let M_i+19s=19·4·9^i8^(k−i)t. Both page valuations exceed one only at their respective, distinct phases: for modulus 19^r, r≥2, a unit t gives one phase per period 18·19^(r−2) for each arm. Indeed u=9/8 has order 18 modulo 19 and u^18=153=1+8·19 mod 361, so it generates at every higher 19-power. The equations are 4·8^k t u^i=s and 8·8^k t u^i=s mod 19^(r−1). If 19 divides t neither equation is solvable. The second arm's phase minus the first is log_u(1/2): **7 mod 18 at 19², 97 mod 342 at 19³**. In a finite ascent keep only phases occurring in its time interval. The gcd statement and phase rule concern the aligned doubled shifted-height arms, not arbitrary pairs of tables.

Archive perspective: [the signed 2/4/8 return classification](https://github.com/eliottcassidy2000/math/blob/a3e1d3fc261c731ba939bce8a5c7b762de6987ba/01-canon/theorems/THM-4641-wilson-two-four-eight-fermat-multiplier-dictionary-structural-rows-and-coincidences.md) treats the negative cycle and its rotated −7 phase as marked affine anchors, not universal attractors. In the [square-sum 8/9 port calculation](https://github.com/eliottcassidy2000/math/blob/c48ba28d52dae7276f6fc2cd6b0e91937e53a5f1/research/hardy_square_sum_8_9_pell_missing_loop_catalan_quartet_20261214.md), a virtual edge either exits at zero or becomes a deleted loop; keeping that incident-edge type is analogous to keeping the alternate incoming parity at z. It does not identify the square-sum graph with a Collatz graph or turn adjacency into progress.
