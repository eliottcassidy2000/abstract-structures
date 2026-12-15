# Equal norms, marked sheets, and four integral readers

**Source cards:** [The exact Zeckendorf–Ferrers golden-norm box](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md), [the two-axis norm/phase carry](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/zeckendorf_ferrers_ternary_double_carry_20261208/README.md), and [the determinant-cover split-line proof](https://github.com/eliottcassidy2000/math/blob/6674c84c4755d4d10b42a69d128f5bc8fa1a793e/research/eight-plane-det-cover-complete-saturation-by-splitting-test-line.md). The shared mechanism is to keep named choices within one norm fiber. The norm maps are different, and no Ferrers integer represents a geometric curve.

## 1. An actual fixed-norm Ferrers cube

In the archived two-width coordinates (n,B), B=floor((n+1)/φ) and the golden norm is Q=n²−nB−B². At M=11·19·29=6061, the archived factorization theorem supplies exactly eight Zeckendorf seeds of Q=−M. Each split prime gives one binary choice. Mark + at p when n−Bφ vanishes at the smaller root of X²−X−1 mod p; the smaller roots are 4,5,6, respectively. The signs and exact two widths are

| Signs (11,19,29) | n | B |
|---|---:|---:|
| +++ | 9444 | 5837 |
| −++ | 4871 | 3011 |
| +−+ | 5685 | 3514 |
| ++− | 6253 | 3865 |
| +−− | 9855 | 6091 |
| −+− | 8444 | 5219 |
| −−+ | 7677 | 4745 |
| −−− | 5083 | 3142 |

All rows have norm −6061. The marked prime conditions amount to checking n−Br=0 mod p; the other root handles the opposite sign. Each is a seed because α³<B−αn<α for α=1/φ. For replay, loop 1≤n<12122, compute B by the floor formula, then test those two exact inequalities and the norm identity. Conjugating one prime-ideal allocation flips just that mark, followed by taking the unique seed on its rail; this is not a claim that one digit of the original Zeckendorf word flips.

The four rows +++ and the three single-minus rows form a *unimodular affine read bank*: for any affine integer statistic A(s)=a+Σ bᵢ 1_{sᵢ=+}, subtract the i-th single-minus read from the all-plus read to recover bᵢ. Then subtract the three bᵢ from the all-plus read to recover a. No moduli or interpolation denominators are lost.

## 2. Four test classes on the determinant cover

In the connected marked smooth family of the split-line proof, let h be the pullback of the line class and Cᵢ⁺ the three named positive coordinate sections. For any auxiliary splitting line avoiding the coordinate vertices and branch points at its endpoints, a lifted curve has pairing 1 with h and pairs with Cᵢ⁺ by its positive-sheet indicator. There are four legal test constructions:
- **All plus:** use the same sextic restriction on the squaring conic Q for both X and Y, with twelve simple zeros in distinct free orbits. Each literal half-norm ratio is 1 at the coordinate endpoints. Independently vary the two quartic extension kernels to make the coincident cross-family branches on Q transverse via their normal derivatives. The off-Q genericity argument is exactly the one in the split-line proof.
- **One minus at i:** choose the coordinate on Q so that the desired stabilizer acts by z↦−z, and move a prescribed zero to its image under that involution. The norm product is unchanged. At its two fixed points the half-norm ratio is −1, while at the other two endpoint fibers the two factors are interchanged by z↦−z and cancel. The same extension argument applies. The choice of i is arbitrary.

Transport each integral test class separately to the pinned surface along paths in the connected smooth family. The four named classes h,C₀⁺,C₁⁺,C₂⁺ are parallel, so the pairings are unchanged. **This does not require all four test curves to exist as algebraic curves on the pinned surface or even on one common fiber.**

Write L_+ for the transported all-plus test and L_i for the single-minus tests. The integral classes D_i=L_+−L_i pair by δ_ij with C_j⁺ and by zero with h. The class D_h=L_+−Σ_i D_i pairs by one with h and by zero with all C_j⁺. Thus pairing defines an explicit integral retraction onto the coordinate lattice ⟨h,C₀⁺,C₁⁺,C₂⁺⟩ in integral cohomology modulo torsion; in particular that lattice is primitive. This also handles all six sections since Cᵢ⁺+Cᵢ⁻=h. Restrictions to the three positive curves of the three single-minus rows alone have determinant 2; adding the all-plus row removes the last factor of two. For the old diagonal candidate S/3, any single-minus row already reads S as 2.

The probes are not asserted to vanish on exceptional curves. They prove primitivity of the *pure coordinate lattice*, not a separate computation of mixed coordinate-and-node glues. The cited full quotient for the joint lattice is (Z/2)^3. Nothing here produces the fourfold residue correspondence.

## 3. The carry itself is a geometric pairing

Keep the notation for the [explicit mixed halves](https://github.com/eliottcassidy2000/math/blob/fabbcd7eb6ee6051a18cceae0ed389619f895489/research/eight-plane-determinant-cover-explicit-132-node-glues.md): u_i is half the sum of C_0^+, C_i^+, and all exceptional curves whose relative sign has bit i equal to one. The class m is half the sum of all mixed exceptions.

Select a move independently for each of the twelve prescribed zeros, always inside its own free orbit. Unmoved means relative sign 00. A type-j move uses the involution stabilizing the j-th coordinate endpoint. Normalized by x_0, the sign vectors are g_0=(1,1), g_1=(1,0), and g_2=(0,1). Write a_j for the number of moves of type j; their sum is at most twelve.

Each move preserves the full restricted norm. With the lift normalized to be all plus when nothing moves, endpoint j has sign (−1)^a_j. The line meets precisely twelve mixed nodes, since the restriction has twelve simple zeros from distinct free orbits and each has exactly one X and one Y branch. At one of these nodes the test line is transverse to both branches; its strict transform meets the blowup exception at a direction distinct from either branch. The cover is unramified there, so the lifted section hits the single exceptional curve once. Of the twelve hit exceptions, precisely a_0+a_i have bit i set. The split-line extension argument still gives generic transversality.

The exact pairings are:

    L·m = 6
    L·u_i = 1 + floor(a_0/2) + floor(a_i/2),  i=1,2.

In particular a single move of each type gives the whole endpoint cube but every read of the two mixed halves stays at (1,1). Moving **two** zeros of type 1 returns to the same all-plus sheet pattern, preserves the restricted norm and the total exceptional count, yet changes the mixed readings from (1,1) to (2,1). Two type-2 moves give (1,2). Thus the extra information is literal carry quotients, not more endpoint signs. This is an exact parity-and-quotient analogy with the old Ferrers kernel/phase distinction; it is not a claim that the base-2 divisions geometry uses are Zeckendorf normalization. It also distinguishes agreement of the restricted norms within each deformation from equality of norm equations across all deformations (the X restriction can be held fixed throughout).

## 4. The carry differences split off both mixed halves integrally

Transport the all-plus zero-move lift and the two lifts with two type-i moves (i=1,2) to the pinned fiber. The latter minus the former are integral test classes that pair as the identity on (u_1,u_2) while vanishing on h, the three C_j^+, and m. Any mixed exceptional curve of sign 00 pairs to −1 with m, zero with the mixed halves, and zero with the four coordinate generators. Such curves are present (36 in the pinned census). These probes, and the four coordinate probes after subtracting their m- and u-pairings, give an integral retraction onto the rank-seven lattice freely generated by h, the C_j^+, m, and u_1,u_2. This is a selected direct summand as a group, not an orthogonal summand or a claim about all exceptional curves. In particular the isolated two carry readings do not rely on knowing a permutation of the other nodes under transport.
