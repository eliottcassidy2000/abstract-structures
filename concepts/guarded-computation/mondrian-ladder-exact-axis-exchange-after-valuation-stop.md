# Mondrian ladder: exact digit involution exchanging axis costs

This continues the [marked lowest-layer transfer](https://github.com/eliottcassidy2000/math/blob/2c19427d3b656a2df6f8338b4cb73e54410ec5d3/research/mondrian-square-ladder-exact-critical-layer-law.md) and [upper-tail rate](https://github.com/eliottcassidy2000/math/blob/0942296d9145cb24992f365ced9d4da710e63e25/research/mondrian-square-ladder-prime-precision-large-deviations.md). Work in one block p^J<n<p^(J+1), p>24. Put e=n mod 2 flipped, i.e. e=1 for even n and 0 for odd n; m=n−e is odd. The two axis costs are B and J+V−B, where V=v_p(n) and B counts odd floors floor(m/p^i), 1≤i≤J. The least side's p-exponent E is the maximum of the two. These costs are for this ladder only.

## Exact digit mirror

Let k=V. If k=J, leave n alone: the two costs are both J. Otherwise in the base-p expansion of m:
1. replace the leading nonzero digit d_J by p−d_J;
2. replace digit d_k by p−2e−d_k;
3. leave every other digit, and e, unchanged.

For e=0 the bottom k digits are zero and d_k runs over 1,…,p−1; for e=1 they are p−1 and d_k runs over 0,…,p−2. Both substituted digits flip parity, stay in their respective ranges, and preserve k and the oddness of m. In the floor-parity word the positions i≤k see both flips; the positions i>k see only the leading flip. Consequently B maps to J+k−B. This is an involution of the same block and even the same parity of n. The excluded initial prime power would be fixed. In particular for p=29, n=870 has costs (2,1); the mirror n=24,360 has (1,2). This exchanges **costs**, not the boards or the physical roles of the two axes. It is a one-prime map, not a simultaneous mirror at different primes.

## Lowest-layer conditional valuation law

In the full block including its first endpoint, for fixed k<J the exact law of B−k given V=k is the occupation count of a length J−k two-state stationary chain, stay probability a=(p+1)/(2p). Indeed the first unforced digit has equally many choices of either parity once the forbidden extreme is removed; under the odd-m condition it therefore leaves the retained word unweighted. The leading digit also has equally many choices of each parity. At k=J the two costs tie and the probability is p^(−J).

Fix h with r=2h−J≥0 fixed. Under E≤h, the possible retained counts for V=k≤r form an interval of exactly r+1−k central integer sites. Combining the fixed-site local estimate from the marked transfer with Pr(V=k)=(1−1/p)p^(−k) gives the limiting conditional mass

    Pr(V=k | E≤h) → (r+1−k)p^(−k) / Σ_{u=0}^r (r+1−u)p^(−u).

Given k, the difference of the two costs is asymptotically uniform over −(r−k), −(r−k)+2,…,r−k. Its reflection symmetry is exact even at finite J. At the cheapest odd layer (r=1) the axes tie with limiting probability **1/(2p+1)**, or **1/59** at 29. At the cheapest even layer they always tie.

## High-tail conditional valuation law

Fix 1/2<b<1 and h=ceil(bJ), and use occupancy (0/1), not the signed ±1 convention. Let Λ(t) be the larger eigenvalue of P diag(e^t,1), with P the symmetric transition matrix, and t>0 solve (log Λ)'(t)=b. Then the valuation conditioned on E≥h tends to a geometric law on k≥0 with ratio

    z = e^t / (p Λ(t)).

For each fixed k the two tails are eventually disjoint and have equal mass, by the mirror. For a stationary sequence of length s let S_s count plus states. Their aggregate mass in stratum k is twice Pr(S_(J−k)≥h−k). Fourier inversion after exponential tilt at t gives, uniformly for bounded m−bs,
`Pr(S_s≥m) ∼ C(t) Λ(t)^s e^(−tm)/sqrt(s)`.
Indeed for equality the tilted simple eigenvalue near frequency 0 gives a Gaussian integral with positive amplitude independent of the bounded displacement; away from zero the strict spectral gap follows from positivity of both transitions and span one. The geometric tail contributes the factor 1/(1−e^(−t)): the same inversion gives a uniform O(s^(−1/2)) bound on the tilted point masses, permitting summation. Thus the k-versus-zero conditional tail-probability ratio tends to (e^t/Λ(t))^k.

To justify summing over unbounded k, generate the stationary chain from a fair first bit and independent uniforms for its increasing transition update. This gives positive association between S_l≥h−k and the last bit being plus. Appending k plus steps then gives Pr(S_J≥h)≥(a^k/2)Pr(S_(J−k)≥h−k) for 1≤J−k. For k=J the bound also holds with the empty word because the all-plus word has probability a^(J−1)/2. Hence the joint tails in each stratum, divided by the k=0 total, are bounded by a fixed constant times (pa)^(−k). Dominated summation yields the asserted geometric law, unchanged by excluding the single initial endpoint. In particular, the valuation changes both tail populations even when it leaves the upper-tail exponential rate unchanged.

## Archive transfers and replay

[Binary-clock corner timing](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amm12592_binary_clock_parity_thm2976.py) suggests retaining the first nonforced position rather than just the depth. [The dyadic Pythagorean chart](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/385_49_11_complete_dyadic_triangle_and_projective_sequence_atlas_20261208.md) distinguishes exchanging factor coordinates from rotating a geometric object. [The threshold and affine-lift guardrails](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1099-route-b-threshold-affine-lift-guardrails.md) motivate testing an actual lift at fixed valuation and comparing the two tails separately before folding them.

```js
function st(n,p,J) {
  let m=n-(n%2===0), k=0, b=0;
  for(let v=n;k<J&&v%p===0;v/=p) k++;
  for(let i=1,d=p;i<=J;++i,d*=p) b+=Math.floor(m/d)%2;
  return [k,b];
}
function flip(n,p,J) {
  const m=n-(n%2===0), e=n-m, [k]=st(n,p,J);
  if(k===J) return n;
  const P=p**J,K=p**k, top=Math.floor(m/P), d=Math.floor(m/K)%p;
  return n+(p-2*top)*P+(p-2*e-2*d)*K;
}
let cases=0;
for(const [p,J] of [[3,8],[7,5],[29,3],[31,3],[41,2]])
  for(let n=p**J;n<p**(J+1);n++){
    const m=flip(n,p,J),[k,b]=st(n,p,J),[l,c]=st(m,p,J);
    if(k!==l||b+c!==J+k||flip(m,p,J)!==n||(n&1)!==(m&1)
       ||m<p**J||m>=p**(J+1)) throw Error(n);
    cases++;
  }
if(cases!==1757826) throw Error(cases);
```
The p=3 and 7 blocks in the replay test the abstract digit identity, not the geometric ladder formula.
