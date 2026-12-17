# Three physical clocks with every shared residue available, but no coherent speed

The [single-common-key cutoff](https://github.com/eliottcassidy2000/math/blob/91d23283f55941c4bd1692f51fe33b231e7ad4ea/research/lonely-runner-shared-clock-tensor-sharp-common-key.md) glues original speed lifts when every pair of clocks has the same gcd. Its failure covers the common key by three forbidden sets. Here the pairwise gcds are different and **not a single residue is forbidden** in any projection onto one shared key. The lost data are the correlations between keys, as anticipated by the [linked observation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md).

## Exact physical example, and sharp largest denominator in this triangle model

Use N=16, v=1+16z, and t_i=2/(16M_i), with M=(323,437,391)=(17·19,19·23,23·17). Require the literal phase intervals (0,1), (0,1), (1,2) for 16v t_i mod 16. On the shifted times t_i+k/16 they spoil exactly shifts {15,0}, {15,0}, {14,15}, since v≡1 mod 16 and a phase strictly between consecutive integers c and c+1 is bad exactly at shifts −c and −c−1. On each grid, anchors 16j for j=17,…,24 are safe on all shifts: their distances are 2j/M_i, between 34/437>1/16 and 48/323<1/2.

With x=2z the clock test is (16x+2)/M_i after choosing the residue of x mod M_i. Hence the admissible x residues are [0,20], [0,27], [25,48], respectively. In each interval the number of consecutive integer residues (21,28,24) is at least both associated prime factors. Every individual key projection is therefore full. The pair intersections have counts 32,30,28 over one joint period of length 17·19·23=7429. But the first two prescriptions project onto only [0,20] ∪ [138,139] ∪ [272,280] modulo 391, missing the entire third interval. Thus no speed works for all three. Finite direct check:
```js
const counts=[0,0,0,0],proj=new Set;
for(let x=0;x<17*19*23;x++){
 const a=x%323<=20,b=x%437<=27,c=x%391>=25&&x%391<=48;
 if(a&&b){counts[0]++;proj.add(x%391);}
 if(b&&c)counts[1]++;
 if(c&&a)counts[2]++;
 if(a&&b&&c)counts[3]++;
}
if(counts.join()!=="32,30,28,0")throw Error(counts);
for(let y=0;y<391;y++)if(proj.has(y)!==(y<=20||y>=138&&y<=139||y>=272&&y<=280))throw Error(y);
```
Also 437 is the least possible largest denominator for an N=16 triangle of three distinct odd primes using single open unit phase windows and requiring full projection onto both prime factors of every clock. If its smallest prime were p≤13, its edge to a larger prime q would have at most ceil(pq/16)<q admissible x residues. The strict inequality uses q≥p+2 and q(16−p)>16 for p∈{3,5,7,11,13}. Thus all three primes must be at least 17; the two larger are at least 19 and 23. The physical example attains 437.

## Exact separator size across any named clock split

Let A and B be the two least common multiples of the clock denominators in the two blocks. For named residue states a mod A and b mod B, their join is possible iff a≡b mod d=gcd(A,B). After grouping by residue modulo d, the compatibility matrix has one all-ones rectangular block per key appearing on both sides. Each such block has an integer unit pivot and can be cleared by elementary row and column operations. Therefore its exact rank over every field equals the number of active shared keys; its nonzero Smith factors are all 1. This rank is the minimum inner dimension for an exact linear contraction across that interface. Under arbitrary continuations accepting any singleton key, each conditional count is individually observable. For the triangle, joining the first two clocks and then cutting to the third retains the **joint** key mod 391, not separate feasibility flags mod 17 and 23. The stopping measure for a recursive checker remains the number of clocks, not a self-index supplied by Kleene.

Three older lenses: [V-grid Möbius moments](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/01-canon/theorems/THM-879-vgrid-moment-and-moebius-sinc.md) retain the reduced divisor after changing a time grid; [reciprocal Lucas traces](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/05-knowledge/results/reciprocal_lucas_carriers_20261028/THEORY.md) recover relative branch bits by naming tree edges, rather than just the marginal traces; [Stern–Brocot gap audit](https://github.com/eliottcassidy2000/math/blob/1fb5f5d00a363ecf1fbc6ddbce8bf7d6173aceac/07-reflections/the-gap-values-are-a-stern-brocot-tree-and-the-census-was-blind-kps-S25.md) distinguishes an empty finite search from a cutoff that truly reaches the obstruction. Here the cutoff 437 is sharp only in the stated triangle model, and gives no clearance of the sixteen-runner conjecture.
