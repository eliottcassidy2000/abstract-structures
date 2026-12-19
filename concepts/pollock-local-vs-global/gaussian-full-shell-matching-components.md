# Full positive Gaussian shells can split into a perfect matching

The published [outer cut](https://github.com/eliottcassidy2000/math/blob/f0dc9b7b597eecb6c81c9ced84765eebcffdf59b/research/hadamard-pollock-positive-outer-odd-graph-threshold.md) attains a matching after forbidding inner layers. In its specific example [the inner layers reconnect it](https://github.com/eliottcassidy2000/math/blob/38aadbb5851dd352a695ffa2c7db1a3f6735938a/research/euler-pollock-positive-inner-paths-reconnect-petersen.md). This is not forced by the outer no-wrap condition. For every r≥2 there exist primitive Gaussian shells of 2r+1 marked split-prime powers whose *entire* positive folded cube is a matching with binom(2r,r)/2 components. There are infinitely many examples for each fixed r. The corresponding four shifted tetrahedral indices are m±u,m±v; they are ≥2 and their tetrahedral sum is constant on the shell. No prescribed-target Pollock coverage follows.

## Construction

Fix ε=π/(16(2r+1)), δ=ε/3, θ=π/4−ε. Give 2r light labels angles within η=ε/(100(2r+1)) of θ; give the distinguished label angle within η of θ+δ. Choose distinct fixed odd split primes, one Gaussian factor per prime, then positive powers, rotating by units as necessary to hit the designated intervals. This uses no prime-distribution input: for a Gaussian prime π above a split odd prime its argument is irrational relative to π (the circle constant), since otherwise π divided by its conjugate would be a root of unity in Q(i), hence a unit, contradicting distinct Gaussian prime factors. The multiples of the angle are dense modulo π/2, and each open target interval is hit infinitely often.

Represent a folded class by its unique conjugation set S of size k≤r. The angle of its representative is A−2 sum_{i in S} θ_i. Its distance D to the nearest square diagonal (π/4 modulo π/2) differs from (2r+1−2k)ε−sδ by at most (2r+1)η, where s=+1 if the distinguished label is outside S and −1 otherwise. Indeed 2r+1−2k is odd, so its product with π/4 is a diagonal. The signed deficit lies strictly between 0 and π/4, making the nearest diagonal unambiguous. For k=r all raw angles are in (0,π/4). For k<r, however, D≥3ε−δ−(2r+1)η>ε. At k=r, D<ε precisely when the distinguished label is outside S.

At squared norm N, the larger absolute coordinate is √N cos(π/4−D), strictly increasing in D. Set m=2+floor(√N cos(π/4−ε)). Integral coordinates make positivity exactly the strict separation above. Thus the *full* positive family contains just the r-subsets of the 2r light labels. Two distinct retained vertices are at one flip in the folded cube exactly when their complements across the 2r+1 labels differ by one mark, that is, when they are disjoint. Within the light labels each has exactly one disjoint mate, its complement. All lower layers are excluded, so no sequence of one-prime-power turns can reconnect the edges. Primitivity follows because for each prime only one conjugate Gaussian factor is used. The indices are distinct in each packet: positive real and imaginary magnitudes are different and nonzero.

## Exact squarefree example at r=2

Use factors 2+1i, 5+4i, 8+5i, 11+6i, 16+9i. N=965324705 and m=26214. Label by factor order. The six positive pairs are 13,14,15,34,35,45. They give the edges 13–45, 14–35, 15–34. All lower layers fail: the larger absolute coordinate is at least 28204 there, against the cap 26212. The four rejected outer labels have larger coordinate at least 28216. All ten outer angles are in the original positive octant (integer check: 0<y<x).

Below, a bit indicates conjugation, with the first factor the low bit. Replay checks also whether each vertex lies beyond the positivity fence:
```js
const G=[[2,1],[5,4],[8,5],[11,6],[16,9]];
const pop=s=>s.toString(2).replaceAll("0","").length;
const rows=[];
for(let s=0;s<32;s++) if(pop(s)<=2){
 let x=1,y=0;
 for(let j=0;j<5;j++){
   const [a,u]=G[j],b=(s>>j&1)?-u:u;
   [x,y]=[x*a-y*b,x*b+y*a];
 }
 if(x*x+y*y!==965324705 || (pop(s)===2&&!(y>0&&y<x)))throw Error("shell");
 rows.push([s,x,y,Math.max(Math.abs(x),Math.abs(y))]);
}
const A=rows.filter(z=>z[3]<=26212).map(z=>z[0]);
if(String(A)!=="5,9,12,17,20,24"||A.some(s=>A.filter(t=>(s&t)===0).length!==1))throw Error("matching");
console.log(rows);
```

## Archive transfers

- [Subset-sum convolution for odd cycles](https://github.com/eliottcassidy2000/math/blob/52ea1bd6d97c1b2c57364c054c3aeb8fcda91b76/04-computation/alpha_full_ssc.py): its disjoint-block coefficient at the full mask becomes the edge count here, with one division by two for exchanging endpoints.
- [Lonely Runner block-gluing component ledger](https://github.com/eliottcassidy2000/math/blob/8cd007896c15e38aa621062c436b98a7b4918737/04-computation/lean/TournamentH7/TournamentH7/LRCLocalDensityBlockGluing.lean): a component budget cannot be charged from one surviving layer unless admissibility is preserved during transitions. Here the exact angular guard gives the missing permission or forbids it.
- [Guarded divisor-sum/Fano incidence](https://github.com/eliottcassidy2000/math/blob/c0d47b3f14b2b5a754b8feb4fea4c375edba344b/05-knowledge/results/incidence_attractors_20261028/THEORY.md): legal selections are not closed under symmetric difference just because the ambient arithmetic transport is. Here each one-prime operation exists on the ambient shell, but positivity vetoes all its inward uses.
