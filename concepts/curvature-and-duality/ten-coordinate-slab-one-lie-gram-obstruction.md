# Ten-coordinate slab: seven fixed reads, or nine with unknown calibration

The [general odd-slab query model](https://github.com/eliottcassidy2000/abstract-structures/blob/7c4bca6edb695e87bcfc41dd5f016d83c1e476c3/concepts/curvature-and-duality/petersen-slab-parity-proof-and-erasure-banks.md) in the half-weight-five hypersimplex permits all two- and four-name membership questions. Complements of these subsets are allowed by reversing the known output convention. Each such test has at least thirty distinct physical copies. In this model the ten-name fixed bank corrects one wrong read in **seven** queries; including an unknown global inversion costs **nine**. The pair-question-only rate of [Lagrange](https://github.com/eliottcassidy2000/math/blob/693522bacb966a04af7368e14d92b88e52e89279/research/lagrange-slab-hidden-coordinate-fixed-one-lie-all-orders.md) and [Littlewood](https://github.com/eliottcassidy2000/math/blob/15563c61621681bf9fef19a080f53341586d5ec4/research/littlewood-hypersimplex-all-size-local-edge-one-lie-budget.md) is a different experiment: here longer folded-distance edges are accessible. This extends their bank question and the [two-error Petersen bounds](https://github.com/eliottcassidy2000/math/blob/cbb7aeee271661a35932712901fb813ac8dbf1a8/research/hadamard-petersen-slab-two-error-read-budgets.md), not the triangle-only repair problem.

## Why eight signed reads fail even if any subsets were available

Six unsigned reads fail the usual distance-three packing bound: 10·7>64. For eight signed reads, suppose one chooses one word for each of the ten names; its global complement is the other calibration. Any two distinct names have mutual distance in {3,4,5}. Split the ten words by parity of their Hamming weights. Within each class, all distances must be 4; across classes they are 3 or 5. Send a word to its ±1 vector in R^8. Its norm squared is eight; dot products within either class vanish off diagonal, and across classes they are ±2. With parity class sizes a,b, the ten-vector Gram matrix is

    [ 8 I_a   2 Q  ]
    [ 2 Q^T   8 I_b ],

where every entry of Q is ±1. Rank at most eight forces nullity at least two. Each vector in the kernel corresponds bijectively to a right singular direction of Q with singular value four: solve x=−Qy/4, then Q^TQy=16y. This would require squared Frobenius norm ≥2·16=32, whereas it is ab≤25. This contradiction does not depend on physical query restrictions. Shorter banks pad to eight by choosing fresh physical reads. More generally, for eight report bits any complement-paired code of distance ≥3 has at most nine projective words: a>=10-word family would contain a ten-word subfamily.

## Witnesses

View an integer as the word of its low q bits. Unsigned: use q=7 and words

    0, 7, 25, 30, 42, 45, 75, 82, 97, 127.

Signed: use q=9 and words

    511, 504, 25, 30, 98, 101, 168, 177, 202, 212

and their complements. In each case a column tests membership in the set of names carrying a 1 there. The column weights are all even and strictly between zero and ten: replace weights six and eight by size-four and size-two tests with known output inversion. Read a distinct physical edge even if the same logical question is used more than once. The small replay verifies all distances directly.

```js
function pc(x){let n=0;for(;x;x&=x-1)n++;return n;}
for(const [q,s,V] of [
  [7,false,[0,7,25,30,42,45,75,82,97,127]],
  [9,true,[511,504,25,30,98,101,168,177,202,212]]
]){
 for(let j=0;j<q;j++)if(![2,4,6,8].includes(V.filter(v=>v>>j&1).length))throw Error('not a physical subset');
 const W=s?[...V,...V.map(v=>v^((1<<q)-1))]:V;
 for(let j=0;j<W.length;j++)for(let i=0;i<j;i++)if(pc(W[i]^W[j])<3)throw Error('ambiguous');
}
```

The Gram obstruction exposes the missing resource more finely than the raw Hamming-ball volume does. Compare the older [integer half-rail norm split](https://github.com/eliottcassidy2000/math/blob/5da4cc3a7bd465232cb4996ccaf4b751e2d5767b/05-knowledge/results/absolute_dyadic_completion_moore_half_rails_20261209.md), [mod-145 trace and rank reconstruction](https://github.com/eliottcassidy2000/math/blob/f21c05b3360aedb5b9ca8a42c7187a606cee3a7c/05-knowledge/results/residue_290_transport_20261102/README.md), and [Morita-style cubic parity carrier](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cubic-parity-fcc-bcc-metagraph-leaf-symmetry.md): parity splits a rank cost here, rather than certifying arithmetic descent. No claim about adaptive or all-size optima.
