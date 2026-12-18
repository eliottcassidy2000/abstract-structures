# Prime-wheel rigidity beyond p−1 free marks

[Fermat's p−1 theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/d889667af3be206cc1b68f592f2857837cc33e77/abstract-concepts/gilbreath-ideal-moments-prime-wheel-rigidity-and-span150.md) forces the mod-p histogram on a jointly admissible ideal moment pair with p−1 free marks. Keep the same principle at deficiency d: let each side have n=p−d−1 positive or negative integer offsets, with equal moments through n−1 **at least modulo p**, and assume a residue is missed by both. Then exact histogram agreement is forced under the following conditions:

| degree limit d | primes at/above which equality is forced | exceptional primes with 1≤n<p that genuinely allow an unequal mod-p histogram |
|---|---|---|
| 1 | 7 | 3, 5 |
| 2 | 11 | 5, 7 |
| 3 | 11 | 5, 7 |
| 4 | 13 | 7, 11 |

Exceptions in this table are realizable **as modular moments**, not necessarily as equal exact integer moments or prime windows. The theorem for large primes and the complete small-prime checks below do not rely on conjectural prime distribution.

## Proof and general test

Let D_i be the integer histogram difference at i∈F_p. Reducing the moment equations gives Σ_i i^j D_i=0 for 0≤j<n. These equations have rank n by interpolation. Every polynomial f(i) of degree ≤p−n−1=d lies in the kernel, since each exponent in f(i)i^j is ≤p−2 and has zero sum over the field. Dimension proves equality. If there are more than d joint holes then f vanishes identically; since n<p this implies exact histogram agreement. Otherwise a nonzero f has at most d zeros and is nonconstant (it has a root at a joint hole).

At least p−d of its evaluations are nonzero, and at most 2d take any given nonzero *Lee magnitude* (least absolute residue), since the two corresponding field values each have at most d preimages. Hence

    n ≥ (1/2) Σ_i |D_i| ≥ (1/2) Σ_(j=1)^(p−d) ceil(j/(2d))

is necessary for nonzero discrepancy. This gives a uniform explicit finite cutoff for every fixed d. For d=1, a nonconstant affine polynomial permutes F_p and the stronger-looking form of the same test is (p²−1)/8≤n. For d=2 the general bound excludes p≥13, for d=3 it excludes p≥23, and for d=4 it excludes p≥29. To see the bounds persist, once at the displayed cutoff each new term in the sum adds at least 3/2 to the lower bound while n increases by one.

For the finite gap, translate a joint hole to zero and enumerate the p^d−1 nonzero polynomials with f(0)=0. Let r_i∈[0,p−1] be the ordinary residues. Since |D_i|≤n<p, a nonzero r_i admits only D_i=r_i or r_i−p, and a zero r_i admits only D_i=0. To have total sum zero, turn exactly k=Σr_i/p entries into negative entries. Turning the largest k minimizes the positive mass. The result is feasible iff it is ≤n: take positive and negative parts as the two histograms, and pad both at a non-hole site up to n if needed. Thus this is an exact finite classifier, not merely a Lee lower bound. At d=4,p=23 it gives minimum mass 36, whereas only 18 marks per side are available.

~~~js
function least(p,d){
 let best=Infinity;
 for(let code=1;code<p**d;code++){
  let z=code,c=[0],h=Array(p).fill(0),S=0;
  for(let j=1;j<=d;j++){c.push(z%p);z=Math.floor(z/p);}
  for(let x=0;x<p;x++){
   let v=0;for(let j=d;j>=0;j--)v=(v*x+c[j])%p;
   h[v]++;S+=v;
  }
  if(S%p)throw Error('modular mass');
  let k=S/p;
  for(let v=p-1;v>0 && k;v--){
   const b=Math.min(k,h[v]);S-=b*v;k-=b;
  }
  best=Math.min(best,S);
 }
 return best;
}
const checks=[
 [3,1,1],[5,1,3],
 [5,2,2],[7,2,4],[11,2,12],
 [5,3,1],[7,3,3],[11,3,8],[13,3,12],[17,3,22],[19,3,30],
 [7,4,2],[11,4,6],[13,4,10],[17,4,20],[19,4,24],[23,4,36]
];
for(const [p,d,v] of checks)if(least(p,d)!==v)throw Error([p,d,v]);
~~~

The polynomial parity check is a finite-field analogue of the [Witt Hasse erosion observer](https://github.com/eliottcassidy2000/math/blob/829c6f9ac3bdb1e5934ebdec0b815aa4ffce4f8d/research/witt-rectification-one-center-hasse-jets-lucas-erosion.md), while the Lee mass prices the integer lift in the fashion of the [marked-partition Ferrers charge](https://github.com/eliottcassidy2000/math/blob/a35e93704fb0b1b87624e640805ed55b4bd753ec/research/determinant-cover-positive-ferrers-read-semigroup.md). The [conductor-45 integral image](https://github.com/eliottcassidy2000/math/blob/25ecafafefa98b3e40c4c8a11a0107a10c26e786/research/hardy-dirichlet-grh-native-conductor-smith-normalization.md) likewise shows why a field-kernel or rational rank alone does not answer an integral observation question. Single-prime histogram rigidity still does not identify a shared CRT matching (see the [exact frontier cost](https://github.com/eliottcassidy2000/abstract-structures/blob/3926be886a30ae1792bfda1a23f3bc727d70c895/abstract-concepts/gilbreath-ideal-moment-split-frontier-matching-loss.md)) or settle actual prime realizability.
