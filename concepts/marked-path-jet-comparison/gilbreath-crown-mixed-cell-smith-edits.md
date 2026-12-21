# Single-cell edits outside the monochromatic corner

[Hadamard’s corner law](https://github.com/eliottcassidy2000/math/blob/34e91285917a316559239d232ee72cd3a7fbdbb7/research/hadamard-gilbreath-crown-extreme-corner-torsion-tuning.md) changes the strict support's one nonunit Smith factor by a signed sum. Moving the edit off that corner has two different effects.

For the [weighted Hall-deficit tensor](https://github.com/eliottcassidy2000/abstract-structures/blob/012626747be673a37f4c004fc020ff1249c8718f/concepts/marked-path-jet-comparison/gilbreath-crown-weighted-hall-deficit-smith.md) A on K-site, m-color inventories, write D for its signed last factor. Its Smith core consists of mK−1 units and D (possibly zero). Call a mixed address separable if an integer zero-marginal vector has coefficient one there. This includes every mixed address for m≥4, every mixed address for m=3 and K≥4, and the noncentral mixed addresses for m=3 and K=3.

1. If both edited addresses are separable, adding δ to that cell appends a direct [δ] block to the old core before invariant-factor sorting. A Boolean toggle adds one unit direction and preserves the torsion.
2. If one address is separable and the other monochromatic, the edited matrix has mK−1 unit factors and terminal factor gcd(D,δ), with zero allowed. A Boolean toggle kills all torsion. It preserves the original rational rank in strict support, and restores the missing rational direction when D was zero.

At eight three-color sites the strict tensor has rank 24 and torsion 44. A monochromatic-to-mixed toggle leaves rank 24 and kills the factor 44; a mixed-to-mixed toggle raises rank to 25 and keeps 44. Neither edit is claimed to be attainable by actual prime adjacency.

## Proof

Represent a coefficient vector by a degree-K homogeneous polynomial in the color variables. Its marginals vanish iff setting all but any one of the variables equal to 1 always gives the zero polynomial. For m≥4 choose distinct colors i,j with positive multiplicities and two other distinct colors k,l. Multiply (x_i−x_k)(x_j−x_l) by the monomial obtained by removing x_ix_j from the marked monomial. Every specialization vanishes and the marked coefficient is one. For m=3 use the product of all three pair differences. Its six terms are the permutations of exponents (2,1,0), with coefficients ±1. Multiply by a monomial and choose sign. This covers all the asserted cases.

A zero-marginal vector is killed on either side because A factors through the marginals and is symmetric. At a separable row address a choose a left null vector z with z_a=1. Split the codomain as ker(zᵀ) plus ℤe_a. At a separable column address b, choose a right null vector y with y_b=1 and split the domain as ker(e_bᵀ) plus ℤy. A vanishes on the separated summands and the edit acts solely between them. This proves the direct block rule.

For a mixed row and monochromatic column b=Ke_i, the same codomain split instead stacks δe_bᵀ as a new output coordinate. Over ℤ/q an old invisible input has m_i(K)=λ, with Dλ=0, and each λ has q^(n−mK) preimages by the weighted marginal law. The new row requires δλ=0. Thus there are q^(n−mK) gcd(q,D,δ) kernel elements for every q≥2. This proves the factors, including D=0. Transposition gives the reversed case.

## Three archive comparisons

* [June historical session log](https://github.com/eliottcassidy2000/math/blob/91d872b68f618a60088e8c726f17ba234bd98310/00-navigation/SESSION-LOG.md): local edits versus global observations.
* [Frozen rectangle joint-deck closure](https://github.com/eliottcassidy2000/math/blob/a6e51b3ac51ed18b908eee0d8c38eff66dd0bffd/01-canon/theorems/THM-4281-rectangle-common-joint-deck-endpoint-670-bridge.md): a distinct setting where marked observations can lie inside an existing span.
* [Six-path tournament histogram modulus](https://github.com/eliottcassidy2000/math/blob/5e0b8f98a895e1bbf1f3c31ccb7264a8552741c4/05-knowledge/results/pants_path_histogram_spacing_20261127/README.md): comparison for separating a persistent modulus from a direction introduced by an intervention.

## Finite check

The modular comparisons used compositions with (m,K)=(3,3),(3,4),(3,5),(4,2),(4,3),(5,3),(4,4), two weights (strict support and signed exact deficit), edits δ=1,2,5,11 of both types, and primes 2,3,5,7,11,13: 672 exact rank comparisons. For reproducibility, generate the entries as 1−Σ_i w(a_i+b_i−K)+δ·[a=a* and b=b*]. Use w(s)=[s>0] or max(0,s); take a*=(K−1,1,0,…) and b*=(0,1,K−1,0,…) for the mixed column or (K,0,…) for the monochromatic column. Compute ranks by Gaussian elimination over each prime field and compare with the displayed Smith factors.
