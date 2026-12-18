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

## Corrected exact local curve: contacts have to move

The first-order result above holds. The original local-curve extension froze the numerical contact parameters a,b and incorrectly inferred that the minimum-norm point in the supporting plane lies in the contact triangle. This is not valid: the plane has dimension four, while the triangle has dimension two. The frozen normal gives a strict lower certificate, not an attained exact formula.

[Hardy's moving-contact correction](https://github.com/eliottcassidy2000/math/blob/640fa66574c9da74947976036fdc31f8e83d31b9/research/hardy-artin-three-tone-exact-leakage-moving-contacts.md) supplies the attainment. Solve the four separator equations for d(T,a,b) at the moving contacts, and then solve F(T,a,b,u,v)+ηJ(d)=0, with J the blockwise norm-maximizing direction. The four shape/weight columns span d⊥ at the endpoint, and J is transverse, so the implicit function theorem supplies the exact local curve. Both a and b move at nonzero rates. The ten-state minimizer is still unique, and the slope above is unchanged. The [tetrahedral two-dimensional face](https://github.com/eliottcassidy2000/abstract-structures/blob/22a0b0f6bb8df76c42e1bee3413b4ca41e6c233f/abstract-concepts/artin-tetrahedral-clock-exact-local-leakage-curve.md) does fill its supporting plane and does not have this dimensional mismatch.
