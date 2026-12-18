# Two-pole jump rigidity on the sphere and the signed residue Laplacian

The [Borel endpoint atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/4816f97dad29b93ff1d7a536b05dc661bebb5c89/abstract-concepts/exponential-integral-borel-pole-threshold-affine-residue.md) treats the one-pole phase in [Long and Le Blanc](https://hexagonmath.org/abs/2612.03322v1). Here we test the *algebraic jump equation*, not a transcendence theorem for rational phases. Let φ be meromorphic on a smooth connected projective complex curve, let A have poles only among the poles of φ, and take ξλ≠0. Consider

    dh + ξh dφ = −λ dA.

At a pole of φ of order m, a pole of h of order r>0 forces a pole of A of order exactly m+r: the term h dφ dominates dh. At any other point a pole of h is impossible. Hence if the polar divisor of A is at most that of φ, h is constant, A is affine in φ, and if all bounds are strict the jump vanishes. This works with any number of poles.

## First level above the threshold on the sphere

For φ=az+b/z with ab≠0, suppose A has pole order at most two at each of 0 and infinity and no other poles. Then h=c₋/z+c₀+c₊z. Exactness forces Res₀(h dφ)=a c₋−b c₊=0, so h=c+dφ (here d is a scalar, not the differential operator). Conversely every such h works, with

    A = −(h + ξ(cφ + dφ²/2))/λ + constant.

Thus the two poles do not produce independent nonconstant jump modes. Their residues enforce a common coefficient.

More generally, move infinity away from a finite list of simple poles, and write φ=Σ p_i/(z−a_i) after dropping its constant. With pole order of A at most two at each a_i, write h=c+Σ p_i u_i/(z−a_i). Expanding h dφ at a_i gives its residue

    Σ_{j≠i} [p_i p_j/(a_i−a_j)²] (u_j−u_i).

The jump equation holds for some such A precisely when this weighted Laplacian annihilates u: on the sphere a rational differential is exact if and only if its residues vanish (integrate its partial fractions). The pole bound of the primitive is then automatic. For distinct real a_i and real p_i all of one sign, the complete graph has positive weights, so the sum-of-squares quadratic form forces u constant. For general complex weights, rank loss is decided by the weighted spanning-tree cofactor; positivity cannot be omitted. On a higher-genus cover vanishing residues need not give exactness because periods must vanish too.

**Sharp three-pole failure.** Take a=(-1,0,1), p=(1,−1/2,1), u=(1,0,−1). The weights are −1/2,−1/2,1/4. All three residues vanish, but u is not constant, so the resulting h=1/(z+1)−1/(z−1) is not affine in φ. Its product h dφ has a rational primitive, producing a legal non-affine jump at the same first supercritical level. This is a local obstruction only; the Borel/regular singularity step for rational phases still needs proof.

## A discrete marked-source companion for Gilbreath

For a nonnegative integer array under adjacent absolute differences, let p be its low binary bit and q its next bit. Then p' = p_left XOR p_right, while q' is q_left XOR q_right XOR b, where b is one exactly when the two inputs have different parity and the smaller input is odd. This follows by doing subtraction with the larger input first and tracking the borrow from bit zero. Thus the second bit is a Pascal propagation with at most one marked source per gate. If two runs begin with the same two bits and differ at only one source (row s, column j, with row s giving the output of the gated step), their second-bit difference first reaches column zero at row s+j, assuming sufficient width, and at row s+d the response is binom(d,j) mod 2. The low-bit reports never see this source.

This difference is present on actual consecutive primes: (31,37,41) and (503,509,521) agree coordinatewise mod 8. Their half-gaps (3,2) and (3,6) agree mod 4, but their first absolute differences are 1 and 3. A one-gate change of order is enough to separate the hidden second bit. This local witness does not address the leading prime-2 row of Gilbreath or certify the marked depth-118 launch inputs.

## Three archive draws

- [Simplicial up-Laplacian](https://github.com/eliottcassidy2000/math/blob/10f29679ee35fc4ec08435c5fc5c0b4593a359ba/01-canon/theorems/THM-224-simplicial-up-laplacian.md): its complete positive constraint system has a recognized gauge kernel. Here sign on the physical interactions, not completeness of the graph, is what controls the residue kernel.
- [Laurent amplitude audit](https://github.com/eliottcassidy2000/math/blob/2fde417be4c10c664d86cfc02ec836fd1c9d823f/05-knowledge/results/continuing1_20260906_laurent_amplitude_audit.md): choosing a specific branch adds information that an unsigned phase lacks. Here the missing datum is the sign/phase of the pair's residue product, which cannot be replaced by its magnitude in the Laplacian.
- [Chan–Pak relative winding lock](https://github.com/eliottcassidy2000/math/blob/3040717f3319ed5499bc82ae8235839386c5f47e/05-knowledge/results/chanpak_least_missing_jacobian_20261114/WINDING_LOCK.md): a hidden weighted cut distinguishes two cores with matching visible invariants. The corresponding sphere test is a residue cofactor, not a count of poles or their visible multiplicities.
