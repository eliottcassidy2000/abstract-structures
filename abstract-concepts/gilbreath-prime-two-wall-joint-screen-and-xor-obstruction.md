# A joint screen repairs a false first failure at the actual prime-2 wall

The [two-site phase census](gilbreath-two-source-sharp-screen-modulus.md) asks whether preserving the two named inputs ever matters at the actual leading wall. Yes, at finite depth: one off-wall screen separates a unique false first failure, but both of its independent coordinate projections let that failure back in. This complements the [one-height plateau counter](https://github.com/eliottcassidy2000/math/blob/747c34f9fa090174fe8c4c4b63f163fbbbe6be26/research/littlewood-gilbreath-binary-plateau-prefix-counter.md) and [tall-exterior counter marking](https://github.com/eliottcassidy2000/math/blob/cfb97bd5e8489e8c01322f7fe0ae086353685cd2/research/heraclitus-gilbreath-asymmetric-plateau-exact-counter-fibers.md): an exact marginal is not automatically an exact joint exit test.

Start with the genuine first difference row of the first ten primes, indexed from zero:

    1,2,2,4,2,4,2,4,6.

Let gap 5 be A in {4,8} and gap 8 be B in {6,14}; all else stays exact. With depth measured from this gap row, every board has wall 1 through depth seven. The actual off-wall reading D^6 g[2] is zero. Here is the full table:

| A | B | D^6 g[2] | Wall at depth 8 |
|---:|---:|---:|---:|
| 4 | 6 | 0 | 1 |
| 4 | 14 | 8 | 5 |
| 8 | 6 | 0 | 1 |
| 8 | 14 | 0 | 1 |

Thus the exact screen prevents the false first failure. Even its exact separate projections to A and B allow all four pairs. Mod 8 does not capture the screen in this example. For the two high/low input bits, no single affine XOR tests the needed partition: every nonconstant affine XOR splits a two-bit square 2:2, not 3:1. One nonlinear read of the screen suffices. If allowed only individual reads of A and B, the worst-case budget is two, since for each choice of first input there is a branch where the other determines the output.

This is a finite proof conditional on four widened data boards and one real observed screen, fixed to the initial prime-2 wall. The three altered boards are not asserted to represent consecutive primes. The infinite task is to supply screens or adjacency constraints at all depths without first computing the exact wall.

## Reproducible check

```js
const P=[2,3,5,7,11,13,17,19,23,29];
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
if(Array.from({length:28},(_,i)=>2+i).filter(prime).join()!==P.join())throw Error("prime prefix");
const summary=[];
for(const a of [4,8])for(const b of [6,14]){
 let g=P.slice(1).map((p,i)=>p-P[i]);g[5]=a;g[8]=b;let z;
 for(let t=1;t<=8;t++){
  if(g[0]!==1)throw Error("early first failure");
  g=g.slice(1).map((v,i)=>Math.abs(v-g[i]));
  if(t===6)z=g[2];
 }
 summary.push([z,g[0]]);
}
if(JSON.stringify(summary)!=="[[0,1],[8,5],[0,1],[0,1]]")throw Error(summary);
```

## Witt counterpart: fit two actual anchors before reading the residual

Use the [finite common ratio](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94f840a4a9eceebd960f5a7858937ee55531674a/research/nemenyi-project11-witt-newton-finite-exponential-window.md). Let X_i be limiting scalar nodes and Y_i the nodes at the same aligned finite depth. Suppose for every pair the ratio (Y_j−Y_i)/(X_j−X_i) is congruent to one common unit modulo p^B. In that source B=2u+1 in the stated odd-prime depth window. Recover an affine normalization from the first two named readings, with actual slope lambda=(Y_1−Y_0)/(X_1−X_0). Then the residual at i>1 after this affine fit is divisible by p^(J_1+B), where J_1=v_p(X_i−X_1). Indeed compute the residual as (Y_i−Y_1)−lambda*(X_i−X_1); the ratio difference is divisible by p^B. This uses the second anchor's stronger distance, not the coarser J_0+B obtained by treating each normalized read independently at node zero. Pairwise residual differences retain their own distance gain. This is a two-anchor affine comparison, not a way to infer a Hasse read or a global shtuka.

## Three archive draws

- [October tournament loop audit](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/05-knowledge/results/sierpinski_audit2_20261022.md): the first independent comparison must include a graph where the dumbbell can appear. This wall screen's positive control is the one omitted input pair, not a board where every candidate starts cold.
- [Fixed period-37 pentagon XOR](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/research/gilbreath-period37-pentagon-fixed-xor-mask.md): among named edge-color placements one affine parity can separate the designated classes. The 3:1 wall fiber shows why that particular separation does not transfer to all two-source cones.
- [Parity-selected Pell clock](https://github.com/eliottcassidy2000/math/blob/b41ac28b6604ccb23245e0d550b6036bfe58c78f/research/collatz-pell-one-bit-adaptive-full-clock.md): one selected bit can retain the full period even when no single fixed linear functional does. The wall's conditional query similarly spends a second read only on the unresolved branch.
