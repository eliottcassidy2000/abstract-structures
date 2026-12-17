# Same gcd, different tasks: wedge, frieze, cycle return

- **Carrier:** the centered signed eighth wedge modulo odd N, an SL₂ diamond with a marked coefficient a, and the cycle product C_a×C_N from the MC3 functional-digraph semiring.
- **Transfer:** the local frieze F(a,b)=1+ab has adjacent determinant one and diagonal difference F(a+1,b+1)−F(a,b)−1=a+b. The partial diamond (a,1;−1,z) has gcd(a,N) completions. The first return to the section x=0 in C_a×C_N is y→y+a and also has gcd(a,N) cycles. The wedge’s row-annihilator orbits record the same fiber, with sign and transpose quotients explicit.
- **Succinct count:** for distinct odd prime factors p,q, the wedge has (p−1)(q−1)/4 zero cells; a succinct exact count yields p+q, hence both factors. An explicitly written wedge is exponentially large in the bit length of N.
- **Quantifiers:** the bounded-factor question has a unique sorted prime factorization as a certificate on either side. Factoring-oracle calls can be certified inside the existing nondeterminism at every positive PH level. This does not put deterministic factoring in P, collapse the hierarchy, or solve the general MC3 cycle division problem.
- **Source boundary:** determinant normalization and short certification do not choose a compatible integral witness across primes.

[Proof and replay summaries](https://github.com/eliottcassidy2000/math/blob/387f26ec5ef21df29e610d03580a71db71b8a032/research/mc3_eighth_wedge_frieze_completion_factoring_and_ph.md) · [Old signed wedge](https://github.com/eliottcassidy2000/math/blob/57d67e95a184de2238725c2a5723f09770bb82b6/05-knowledge/results/paired_tilings_multiplication_wedge_20261209/README.md) · [MC3 primary paper](https://arxiv.org/abs/2504.11943).

## Two-row simplex bridge

[Marked frieze simplex](https://github.com/eliottcassidy2000/math/blob/3c70aaaf945ca8bbe0dc292179ad504d661b2e19/research/frieze-tournament-simplex-marked-return-multiplicity.md): a pivot of valuation a mod p^e requires the tetrahedral Pfaffian at precision e+a; once the whole form is compatible, every unobserved vertex has p^a possible columns, exactly the number of additive return cycles. The runner's affine row pinned to 1 collapses that fiber to one. The F3 projective tetrahedron transmits the determinant square character to the oriented rank-three Max-Cut tetrahedron, not to its Gram matrix.

- [Directed CRT sign repair](https://github.com/eliottcassidy2000/math/blob/2d9b5525cb683a6b118e51a4140abebfa7c471be/research/cyclic-thirteen-theta-positive-crt-cut-height.md): A nonzero integer correction on a marked arrow can preserve that sign and all row scores only inside a directed cycle. A positive circulation in the common modulus gives sign lifts when all support arcs are cyclic; finite minimum height is a capacitated cut test.

- [Phase-periodic optimal CRT height](https://github.com/eliottcassidy2000/math/blob/5f1a50beae2bd05dfc0ca1f56168f54db3edec62/research/cyclic-thirteen-theta-exact-eventual-affine-height-law.md): subtract the unique compatible rational lift, divide by the deep prime power, and optimize an integer circulation in a fixed congruence class. The exact leading coefficient can oscillate with the depth phase.
