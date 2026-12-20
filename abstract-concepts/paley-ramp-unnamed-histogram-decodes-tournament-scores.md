# Unnamed Paley ramp counts recover the whole induced tournament score multiset

Take a tournament on V, with a permutation r reversing every arc, and a nonempty marked subset A with r(A)=A. Put a=|A| and N(v)=# of outgoing arcs v→x with x∈A. The ambient histogram h(k)=#{v∈V:N(v)=k} determines the induced outdegree histogram g(k)=#{v∈A:N(v)=k}. No named lags or named shifts are needed.

Indeed N(r(v))=a−1_A(v)−N(v). Consequently the outside histogram is symmetric about a/2 and the inside histogram is symmetric about (a−1)/2. With zero padding,
```
h(k)−h(a−k) = g(k)−g(k−1);
g(k) = Σ_{j=0}^k [h(j)−h(a−j)].
```
So a one-step change in the reflection center, caused by the missing self-edge, separates the two strata even after the vertex names are discarded. For a nonsymmetric A in a tournament admitting r, add the histograms of A and r(A), apply the same formula, then divide by two: on the disjoint union of the two experiments the reflection exchanges copies, and the sum of the two internal degree histograms is itself symmetric. This recovers only the *symmetrized* internal score histogram in that case.

For a Paley tournament p≡3 mod 4 the map v↦c−v reverses arcs, whether squares or nonsquares are used as forward arrows. Thus this applies directly to the two-ramp support A= {x : x and 10−x are nonzero nonsquares}, with c=10.

## Odd moment budget and a finite separation

Only the antisymmetric part of h enters. Write b=ceil(a/2); the b odd signed sums Σ_v(2N(v)−a)^{2j+1}, j=0,…,b−1, determine that part. Group opposite points ±u and interpolate: each positive u gives a column u(1,u²,…,(u²)^{b−1}) of an invertible scaled Vandermonde. The linear sum is already −a for any tournament with the stated reflection, by summing the pairing identity.

At p=19, using square arcs, compare the symmetric sets ±{2,3,5} and ±{2,4,5}. The full h vectors are (0,3,3,7,6,0,0) and (1,0,5,9,3,1,0). Both have cubic sum −168 and hence two cyclic triangles. Their fifth sums are −2976 and −6816. The recovered score multisets are (1,1,1,4,4,4) and (0,2,2,3,3,5), respectively. These are symmetric supports in the same ambient tournament, not claims about the specific two-ramp support at 19. In general the decoder gives every out-star count Σ_k g(k) binom(k,j), but does not recover the labeled support or assert a connection with rational rank or actual prime runs.

Archive inputs: [reflection strata](https://github.com/eliottcassidy2000/abstract-structures/blob/e8f07687bd1b71cf434b8d5456ae580661ff7cf7/abstract-concepts/gilbreath-paley-joint-shift-semicircle-with-collision-outliers.md) supply the two centers; [Shannon's signed cubic](https://github.com/eliottcassidy2000/math/blob/e1caa1bf03892712c9d63d01cd43794c12156d7e/research/shannon-gilbreath-paley-ramp-third-moment-reads-directed-triangles.md) supplies the first nontrivial motif; [named Paley inversion](https://github.com/eliottcassidy2000/math/blob/be1fad0f5dac29665038c30e1d34dc2c0d3e2089/research/riemann-gilbreath-paley-shift-count-inverts-marked-ramp-support.md) gives the comparison when shift labels are retained.
