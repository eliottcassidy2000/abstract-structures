# Even first-excess runner-up: the three-defect gaps are (1,1,r−5)

**Scope.** For radix b≥3 and even width r≥6 the unique optimal unordered three-defect gap multiset is {1,1,r−5}. This closes the gap optimization left by the [central runner-up reduction](https://github.com/eliottcassidy2000/math/commit/232dd99bef09b41abe31e878a82137160e54a9fb), taking that reduction and its cubic-root signs as inputs. The [prior finite census](https://github.com/eliottcassidy2000/math/commit/88bd5c86d1e3def8b22202b1d74ded9d9aee3f50) gives four residues at width six and 2r at every higher even width, now without a cutoff. This is a repunit digit-fiber theorem, not a statement about digits of pi.

## Spectral comparison

Use C=binom(2b−1,b), K=C(b−1)/(b+1), L=2b−1, and the g_n of the central reduction. Write rho for its Perron root. The cited cubic calculation gives C<rho<C+1 and
  h_j=g_j/rho^j=a−B t^j−E(−s)^j, 0<t<s<1, B,E>0, a>0.
The even h_j increase and the odd ones decrease; h_4>0. Put M=L+1; h_0=−M and h_1≤3<M since g_1≤3C. Thus |h_j|≤M, B+E=a+M≤2M, and |h_j−a|≤2M s^j. In particular s<(b+1)/C: the characteristic polynomial is negative at −(b+1) (the C part is C(−b²+b−1), and the remaining part is −(b+1)^3+L(b+1)−K<0), so its unique negative root is closer to zero.

Put n=r−3, let i≤j≤k sum to n, and divide the gap-dependent part of the score by rho^(n+1). Its exact value is
  F=h_i h_(n+1−i)+h_j h_(n+1−j)+h_k h_(i+j+1)−h_i h_j h_k/rho.
For a fixed short pair, replace the three long entries by a:
  Q(i,j)=a[h_i+h_j+h_(i+j+1)−h_i h_j/rho].
All three replaced indices are ≥k, so |F−Q|≤8M²s^k, using M≤C<rho.

The maximum Q is at (1,1), with a universal-in-width separation
  Q(1,1)−Q(i,j) ≥ Delta=a(1−h_1/rho)(h_1−h_3)>0
for every other pair. Indeed (x,y)↦x+y−xy/rho is strictly increasing on [−M,M]^2, and for any pair other than (1,1) at least one h entry is ≤h_3. Except at (0,0), also h_(i+j+1)≤h_3: index 2 is even and lies below a. At (0,0) the whole bracket is <h_1, whereas the optimal bracket minus Delta/a is 2h_3+h_1(1−h_3/rho), which exceeds h_1.

## Covering both unbounded parameters

First, for all b≥3 the bounds above give a≥h_4≥1/(C+1)^4, 1−h_1/rho≥1/2, and
  h_1−h_3 ≥ (C²g_1−g_3)/(C+1)^3 ≥ 1/(C+1)^3,
where C²g_1−g_3 is a positive integer by the cited cubic calculation. Hence Delta≥1/[2(C+1)^7]. Also s<C^(-1/3): for b=3 check (b+1)/C=4/10, and for b≥4 use C≥(b+1)^2 (initially C=35 and C multiplies by 2(2b+1)/(b+1) each increment). For r≥110 every longest gap, including the candidate's, is at least 36. The sum of the two errors is bounded by 16 C^(-10)<1/[2(C+1)^7] for C≥10.

Second, for b≥21 we have C>128 b²(b+1)^2 and C≥64b²; the first inequality holds already at b=21 (269128937220>27320832), and the growth ratio of the bound is smaller than that of C. The formula for g_2 gives g_2≥(3/2)C²/(b+1): the deficit from 2C²/(b+1) is at most 2b C+4b², using L=2b−1, and 2b/C+4b²/C²<1/[2(b+1)]. In particular a≥h_2≥1/(b+1). The cited exact formula gives
  C²g_1−g_3=C²(3L+1)−2CK−(C+L)g_1+K(L+1)≥(3L−7)C²≥4b C².
Here K≤C, L≤C, g_1≤3C. Using (C+1)^3≤2C³, this yields Delta≥ b/[(b+1)C]>1/(2C). At r≥8 every longest gap is ≥2, so the two errors total at most 16M²((b+1)/C)^2<1/(2C). At r=6 only the candidate has longest gap 1. Its exact normalized score 3h_1 h_3−h_1³/rho is at least Q(1,1): the difference is
  (3h_1−a)(h_3−a)+(h_1−a)(a−h_1²/rho)≥0,
using a≥1/(b+1)>9/C≥h_1²/rho. The other triples have longest gap ≥2 and lose by the same bound.

The only remaining box is b=3..20 and even r=6..108. The public finite census covers it, and the following independent exact replay compared 322560 noncandidate triples:
```js
let cnt=0,max=0;
for(let b=3;b<=20;b++){
 const B=BigInt(b);let C=1n;for(let j=1n;j<=B;j++) C=C*(2n*B-j)/j;
 const L=2n*B-1n,K=C*(B-1n)/(B+1n),g=[-L-1n,C-K+2n*L,C*(C-K-L-1n)+2n*K-L*(L+1n)];
 // C(A)=0 gives g_(n+3)=C*g_(n+2)+(C+L)*g_(n+1)-(CL-K)*g_n.
 for(let j=3;j<=110;j++)g[j]=C*g[j-1]+(C+L)*g[j-2]-(C*L-K)*g[j-3];
 for(let r=6;r<110;r+=2){const n=r-3;
 const F=(i,j,k)=>g[i]*g[r-2-i]+g[j]*g[r-2-j]+g[k]*g[r-2-k]-g[i]*g[j]*g[k];
 const v=F(1,1,n-2);
 for(let i=0;3*i<=n;i++)for(let j=i;2*j<=n-i;j++){const k=n-i-j;if(i===1&&j===1)continue;if(v<=F(i,j,k))throw Error([b,r,i,j,k].join()); cnt++;}
 }
}
if(cnt!==322560) throw Error(cnt);
```

## Gilbreath transfer: test joint sign flips along a chain

The [atlas's isolated-carry note](https://github.com/eliottcassidy2000/abstract-structures/blob/2712455d7421728c2537f9234645ec45821ad87b/frontier/antirepunit-relative-mixing-profile-isolated-carries.md) studies long-distance suppression in a different model. Here the rank-one surrogate is exact: freeze a finite integer absolute-difference triangle's comparison signs. Each layer is a signed bidiagonal rectangular matrix; flipping its sign at site x adds R=−2 e_x e_x^T M to that layer M. For a set of marked flips, the full alternating mixed difference of the apex equals the product with R at all marked sites and baseline layers elsewhere, by multilinearity. Two marked sites in the same layer give zero. In distinct layers, the rank-one product factors into signed path sums between successive marks and from the exterior to the apex. Thus incomparable marks never interact, but a three-mark chain is not covered by pairwise counts. The formula concerns imposed signs; actual sign patterns must still be shown feasible.

For independent input intervals x_i∈[c_i−d_i,c_i+d_i], a frozen diagram is valid on the entire box iff each of its signed *pre-fold* forms w·x satisfies w·c≥Σ_i d_i|w_i|. This is sharp by minimizing each form at a box corner and considering the first layer that fails. Inside a certified box the apex is one linear form, whose extrema follow from the same calculation. Zero boundaries are allowed by weak inequalities. The missing prime step is not a matrix identity: certify that actual coarse prime data lie in such a box or a tractable union of sign chambers, with a sufficient integer wall bound.

## Archive connections

- [October critical-value incidence tree](https://github.com/eliottcassidy2000/math/blob/b82507b10ea79994446275a9051962aa89de3c96/05-knowledge/results/polynomial_critical_injectivity_incidence_tree_20261019.md): two branch-cycle supports meeting on one sheet make a single three-cycle in their commutator. This suggests retaining the specific connecting address in a fold, not just adjacency counts.
- [November toothpick cap](https://github.com/eliottcassidy2000/math/blob/1012d303da922e928782ea34cf999cf312f9862c/05-knowledge/results/chanpak_waves_20261113/README.md#wave-57-first-creators-and-toothpick-growth-the-orphan-63-is-three-doublings-at-once): injective cyclic cap κ(X)=C3[•,X,•] separates quotient-orbit counting from recovering the full input. The matching test here is whether the longest gap pins the rotation (it fails at width six).
- [December Dwork primitive mirror](https://github.com/eliottcassidy2000/math/blob/31df0f810b44fef532e803fe6fece1f508b1f327/research/euclid-hodge-dwork-mirror-primitive-square-smith.md): rank one modulo five does not identify the integral mirror image; its primitive Smith factors are 1,5,5,5,25. Analogous diagnostic: a fold interaction can be invisible modulo two while its integer transfer is nonzero. Neither result transfers the geometry into the fold.
