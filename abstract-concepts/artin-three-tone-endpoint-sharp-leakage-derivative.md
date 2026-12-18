# Sharp below-endpoint leakage for the unrestricted three-tone clock

The [exact ten-address endpoint](https://github.com/eliottcassidy2000/math/blob/247ee6f32961ca12f7ae68c792ffccfed2ce8079/research/hardy-artin-three-tone-exact-minimum-saddle-certificate.md) identifies the smallest exact horizon, T*. Here allow a little leakage and any positive support. At horizon T*−ε the minimum possible maximum off-diagonal modulus is
```
λ ε + o(ε),          λ ≈ 0.09816166.
```
A deformation of the same three ten-address orbits attains this first-order constant. It differs from the [seven-atom tradeoff](https://github.com/eliottcassidy2000/abstract-structures/blob/68682625bb8d48d4015e342cf153c36320ff9092/abstract-concepts/artin-seven-atom-linear-rigidity-and-report-budget.md), which begins at a longer horizon and uses another tangent space.

Average any clock over the three ports including the slack port. This cannot increase the maximum modulus since permutation simply permutes the original tests up to the fixed total-phase factor. For an exchangeable clock, use Hardy's unnormalized five-vector m=(Σcos x, Σsin x, Σcos 2x, Σsin 2x, Σ_pairs cos(x−y)). For its mean M the leakage norm is exactly
```
ρ(M) = max(hypot(M_1,M_2), hypot(M_3,M_4), |M_5|)/3.
```
Let F(T,a,b,u,v) be the endpoint moment map, evaluated with orbit points A=(0,a,T−a), B=(b,b,T−2b), C=(T/3,T/3,T/3) and orbit masses (u,v,1−u−v). Let d be the separator normal fixed by d_5=1, with d·m≤0 on the limiting simplex and equality just on A,B,C and permutations. The exact coefficient is
```
λ = (d·F_T)/(3(hypot(d_1,d_2)+hypot(d_3,d_4)+1)).
```
Here the derivative is at the certified root, holding a,b,u,v fixed. For orientation d·F_T≈1.022500505 and the denominator ≈10.416495374. The numbers are evaluations of the formula, not definitions of it.

## Lower bound: move the dual normal, not the three support addresses

Use a fixed parameter simplex and multiply coordinates by T. At the three equality orbits let D_i be the derivative of d·m with respect to T under that scaling. The average of D_i under the endpoint orbit masses equals d·F_T: changing from scaling to the displayed A,B,C paths alters only a,b tangent directions, on which d·F has zero derivative. The two differences m(A)−m(C), m(B)−m(C) are independent, since they are the two weight columns in the certified invertible five-parameter Jacobian F'. Choose a correction vector e so that
```
−D_i + e·m_i = −d·F_T            (i=A,B,C).
```
The two difference equations are solvable by independence, and the common value is forced by the endpoint mixture. At horizon T*−ε use the normal d+εe. Its maximum over the entire simplex is −ε(d·F_T)+o(ε): the Taylor expansion is uniform in the fixed simplex, any sequence of maximizers approaches the finite equality set, and the first-order value is the same at every equality point. Consequently every positive law has (d+εe)·M at most this maximum. Hölder's inequality with the displayed norm gives ρ(M)≥λε+o(ε). This lower proof works for arbitrary continuous support.

## Matching upper deformation

The derivatives of F with respect to a,b,u,v all lie in d⊥: two stationarity equations handle a,b and equality at the three orbits handles u,v. They span that hyperplane by the nonsingular Jacobian already certified at the root. To first order at T*−ε the attainable moment directions are exactly −F_T+d⊥. The minimum of ρ on this affine hyperplane is λ, by dual norm equality; on each complex block choose the moment opposite to the corresponding block of d, with equal unit modulus after normalization, and likewise choose the sign on the final real coordinate. Vary a,b,u,v by ε times the fitted tangent vector. Positivity and admissibility persist in the same three orbit families, and Taylor expansion gives leakage λε+O(ε²). No theorem about divisor positions is used.

## The whole exact local curve, with ten states both necessary and sufficient

Keep the certified a,b fixed and move only T in the three orbit representatives in this section. Solve the same four-by-four linear system from the saddle certificate for d(T), keeping d_5=1: equalize the three orbit scores, and impose the two stationary derivatives along the edge and repeated-coordinate curves at the fixed a,b. Its determinant is nonzero near the certified T by that certificate. Let h(T)=d(T)·m(C(T)) be their common score. Then for all T<T* sufficiently close to T* the exact optimum is
```
η(T) = −h(T)/(3(hypot(d_1(T),d_2(T))+hypot(d_3(T),d_4(T))+1)).
```
Indeed the old global maximum proof persists: the saddle Hessian and edge concavity are strict, and the edge vertex is still fixed by its stationarity condition. On the repeated-coordinate curve the same compact off-contact margin and strict local concavity persist, with contacts at fixed b and moving T/3 (stationary by symmetry). At T* the address coordinates are strictly below 2π, so the full-turn seam does not add any contacts nearby. Thus the affine supporting plane is exact, not just first-order. The derivative h'(T*)=d·F_T>0 because averaging over the endpoint masses eliminates d′. The minimum-norm point of the plane lies inside the contact triangle by continuity, since it tends to the positive endpoint mixture. Consequently an orbit law on ten states attains this exact expression.

In fact it is the unique law there, including without assumed symmetry. All dual norm blocks are nonzero and force equality in every average: the first and second singleton harmonics must each coincide as complex numbers across the three ports; all named pair differences have the same real value, because their real mean attains the worst modulus. These determine every original tested character. Any optimizer is supported on the ten contact addresses, where the [ten-by-ten named rank certificate](https://github.com/eliottcassidy2000/math/blob/0d0a8728ef915b8a927806a85701c60dca7ecda3/research/riemann-artin-three-tone-endpoint-unique-weights.md) remains invertible for nearby T. Its masses therefore match the positive symmetrized law. In contrast, the [four-port local curve](https://github.com/eliottcassidy2000/abstract-structures/blob/22a0b0f6bb8df76c42e1bee3413b4ca41e6c233f/abstract-concepts/artin-tetrahedral-clock-exact-local-leakage-curve.md) continues to have three free wrapped-mass coordinates.
