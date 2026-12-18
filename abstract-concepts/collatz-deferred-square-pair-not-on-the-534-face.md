# The huge deferred square-mark price does not move the 534 face

I tested the [suggested deferred-pair refinement of the four-transport graph](https://github.com/eliottcassidy2000/math/blob/d50f14177a6aba3d5944af757a01c95ff6e0bbf4/research/erdos-collatz-four-exact-transports-sharp-534.md). At weights (25,38) the [110-halving successor veto](https://github.com/eliottcassidy2000/abstract-structures/blob/defe06d647479262bf70ac53e514696dcf916af1/abstract-concepts/collatz-cheap-square-gap-successor-excludes-through-108.md) allows the deferred 12-move gap plus its successor to be priced at **4798**, replacing the coarse price 1378. The two gaps have at least 8 odd steps and 121 halvings, and both weights are positive.

**Exact replay:** Of 532,446 retained edges, 70,392 go into or out of the deferred-pair auxiliary B. Remove all of them for the cheap-edge test. The 534 certificate still stabilizes after 20 changing passes, at rank maximum 76. All 14 edges of the known 13-mark relaxed witness survive, with the original total slack 52. So repricing B alone cannot increase the coefficient 534. This is a certificate about the relaxation, not the existence of a cycle. In particular, no interpretation of the witness as an integer orbit is justified. The next useful change is at the named reset in the witness, not further repricing B.

The charge still affects any cycle that actually uses such a pair. A gap not costing 12 has weight at least 416: spacing g≥4, h≥g+1 and g+h≥13; minimization over g gives g=6, h=7. Thus, independently of 534, if r of m gaps have cost 12, pairing yields
```
25k+38h ≥ 416m+3966r,
```
so two distinct bounds apply. Also if the cycle lies in [M,H M] with H<(2^110−1/M)/3, it cannot use any 12-move gap at all: its next mark x→y would require y≥M and x=(2^c y−1)/3, c≥110. This explains why a low-height model can discard B even while the unrestricted cycle analysis has to account for it.

## Replay excerpt

After building G and d in the [base graph](https://github.com/eliottcassidy2000/math/blob/80636e93b264c30580ac500044fea1e78d0cec06/research/collatz-square-mark-mod7-breaks-the-530-face.md), use the published build and test functions from the four-transport note:
```js
const original=build(833,130,820);
const noB=original.E.filter(([u,v])=>u!==B&&v!==B);
const witness=[71029,11042,10098,13244,17402,3773,8610,11620,
               16422,63,35,33460,10234,15729,71029];
let s=0,m=0;
for(let i=1;i<witness.length;i++){
 const [u,v]=[witness[i-1],witness[i]];
 const ed=noB.filter(e=>e[0]===u&&e[1]===v).sort((a,b)=>a[3]-b[3])[0];
 if(!ed)throw Error("missing witness edge"); s+=ed[3];m+=ed[2];
}
const z=test(noB,1,4);
if(original.E.length-noB.length!==70392 || z.passes!==20 ||
   z.max!==76 || s!==52 || m!==13)throw Error("replay");
```

## Historical checks

- [June's tropical-wall experiment](https://github.com/eliottcassidy2000/math/blob/bd2d3cebfd8cf28f060127efb0ca34b3097d2237/07-reflections/lrc14-owner-current-tropical-wall-angles-codex_20260628.md) separates changes that move the active constraint from those that only raise inactive costs. Here the critical witness entirely avoids B.
- [July's Stern–Brocot gap audit](https://github.com/eliottcassidy2000/math/blob/bd2d3cebfd8cf28f060127efb0ca34b3097d2237/07-reflections/the-gap-values-are-a-stern-brocot-tree-and-the-census-was-blind-kps-S25.md) identifies the height cutoff below which a search cannot see its target. Here a bounded-height cycle search misses the 12-move gap whenever the required successor is taller than its ceiling.
- [December's Ford/Chair endpoint flags](https://github.com/eliottcassidy2000/math/blob/bd2d3cebfd8cf28f060127efb0ca34b3097d2237/05-knowledge/results/chair44_ford_contact_involutions_20261208/README.md) distinguishes forgetting a named end from contracting a whole edge. Here the inexpensive reset is only excluded at its named destination; charging every destination would erase allowable reset legs.
