# Quadratic lines glue a perfect Schur packing when v₃(n) < v₃(p+1)

Let p be an odd prime congruent to 2 mod 3, H=⟨2⟩ in F_p^×, and n even. Put b=v₃(p+1). If v₃(n)<b, there is a perfect Frobenius-equivariant packing of F_(p^n)^×/H into Schur triples. This includes degrees divisible by six for b≥2, exactly where the previous moving-layer divisibility obstruction stops deciding existence. No parity condition on |H| is required.

## Proof

Use the [trace-one packing](https://github.com/eliottcassidy2000/math/commit/e597772bd779d87c46e7444d39a8ac7f22c4ba54) on K=F_(p²). Fix x with x+x^p=1 and nontrivial cubic color. The translates of {[x],[x^p],[1]} by ker(χ)/H partition K^×/H, where χ is a cubic character on K^×. This template is invariant under both ψ:z↦z^p and multiplication by ker(χ).

Partition F_(p^n)^×/H by K-lines (nonzero elements on each line, modulo H); Frobenius F permutes the lines. For each orbit of lines choose a representative L with orbit length k|n and generator u. Write F^k(u)=cu with c∈K^×. On the coordinates given by u, F^k acts as z↦c z^(p^k). It suffices to choose u so that c∈ker(χ). Then put the quadratic template on L and transport it around the orbit. The first return preserves the template, so the transported packing is consistent. Multiplication of all three entries of a Schur relation by u is legitimate; distinct lines do not overlap off zero.

* If k is odd, replacing u by ut replaces c by c t^(p−1). Since p−1 is coprime to 3, the cubic color of t^(p−1) can be chosen arbitrarily.
* If k is even, F^k fixes K, so c^(n/k)=1. The 3-part of the order of c is at most 3^v₃(n), strictly below 3^b, the 3-part of |K^×|. Thus c already belongs to ker(χ).

## Exactly what transferred

The previous method translated **one** seed using the ambient cubic kernel. For 3|n/2 the ambient cubic character restricts trivially to K^×, so that does not work. Here the cubic color is local to each K-line; transport only needs to pass the stabilizer's return test. This is the same distinction between the [fixed/moving descent ledger](https://github.com/eliottcassidy2000/math/commit/d4c0c31695a999ba69b15039425949bca2c9a0ca) and gluing actual return data. The [normalized delayed template](https://github.com/eliottcassidy2000/math/commit/25269d89979d31730367b8b954d8c669f2af4b89) suggested copying first on fibers and paying only the first-return correction.

Examples: 71 and 89 both have b=2, with doubling orders 35 and 11 respectively. Both pack equivariantly in degree 6. The proof also works at 431, where b=3, in degree 18. At e=v₃(n)≥b, this construction need not work: for n=2·3^b, F² has K-eigenlines with an eigenvalue of order 3^b (by cyclicity, the scalar equation u^(p²−1)=c is soluble as c^(1+p²+⋯+p^(n−2))=1). Such a line has nontrivial cubic return, and in the odd doubling order case its order-three quotient action forbids an invariant perfect packing on that line: the scalar of order three has trace zero, and a rotating packet would need −1 in H; each packet orbit therefore uses three point-orbits. The number of point-orbits for the full order-3^b scalar action on that line is (p²−1)/(|H|·3^b), not divisible by 3. More explicitly point stabilizers are trivial, and a larger packet stabilizer would rotate its three points by the order-three scalar. This does not rule out triples spanning lines, and does not give an absolute shtuka.

For an unrelated older use of 89 in a fiber decomposition, see the [Golay 55|34 centroid split](https://github.com/eliottcassidy2000/math/blob/1ab02759b9397772385581746e1c7b3b43b4c429/05-knowledge/results/euler_golay89_canonical_fibonacci_split_paley_projective_torsion_20261212.md); only the distinction between a count and a transport action is reused.
