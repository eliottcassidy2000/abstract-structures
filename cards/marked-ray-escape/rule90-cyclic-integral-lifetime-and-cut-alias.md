# Cyclic Rule 90 forgets earlier than its integral lift

Use the [marked Pascal carry](../../abstract-concepts/gilbreath-oriented-carry-as-forced-pascal.md) and the [projective switching selector](https://github.com/eliottcassidy2000/math/blob/532ef5bceb0b695b5394d2bacbfc657f02255b18/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/PROJECTIVE_SWITCHING_SELECTOR.md). The sheared form of Rule 90 is 1+S in characteristic two. On an even cyclic tape let S be the shift, choose the signed integral lift D=S−1, and deliberately do not use absolute values for that lift. The integral lift has an exact, different lifetime.

For B=2^k, k≥1, put h=B/2. On cyclic tapes of length B over Z/2^a the nilpotency index of D is **(a+1)h**. Thus parity dies in B steps, mod four in 3B/2 steps, mod eight in 2B steps. The unit impulse detects every sharp threshold. This is the power of the cyclic augmentation ideal, compared with the integral setting in [Powers of the augmentation ideal of a cyclic group ring](https://society.kisti.re.kr/sv/SV_svpsbs03V.do?cn1=JAKO201519264065423&method=download#page=1).

## Proof

Work in Z[y]/((1+y)^B−1), setting y=S−1, and use the basis 1,y,...,y^(B−1). Assign weight ih+j to 2^i y^j. To reduce y^B, each term binom(B,j)y^j has weight at least B, with equality only at j=h, where the coefficient has valuation one. Indeed v2(binomial(B,j))=k−v2(j) for 0<j<B (reduce binomial(B−1,j−1) modulo two). For j≠h the valuation is at least two, so the weight is greater than B. Reduction strictly decreases the exponent and never decreases weight. Thus any reduced y^m at m≥(a+1)h has every basis coefficient divisible by 2^a, since j≤2h−1. At m=(a+1)h−1 the unique weight-preserving descent repeatedly takes the y^h term, exactly a−1 times. It ends at y^(B−1) with coefficient of valuation a−1, which higher-weight terms cannot cancel. Multiplication on the group ring has the same lifetime as application to its unit impulse.

## A four-vertex cut that already vanishes early in parity

Feed a length-four vertex cut tape s to the transitive tournament ordered 0<1<2<3. A comparison flips exactly on the XOR of its endpoint bits. Tapes (0,0,0,0) and (1,0,1,0) become identical after two Rule 90 steps in the sheared form: (1+S)^2=1+S², and both are 2-periodic. Yet the two tournaments have respectively 1 and 5 Hamiltonian paths. The latter paths are (0,2,1,3), (1,3,0,2), (2,1,3,0), (3,0,2,1), (3,2,1,0). The signed integral D² on the alternating cut is nonzero modulo four: its values alternate 2 and −2. Thus the next lift separates these two legal cut inputs exactly at the first time their parity tapes coincide. This does not establish that keeping one extra bit determines the Hamiltonian count for all cuts, or that either spectrum realizes the Chan–Pak targets.

## Compatibility and scope

The same D and the same marked tape commute with every projection Z/2^(a+1)→Z/2^a, and the integral linear map on R^B reduces to all of them. The agreement is finite linear comparison data; it is not a Frobenius-semilinear map, a shtuka over Spec Z, or a global height estimate. Actual Gilbreath rows have absolute values: their signed-lift difference is exactly the oriented carry, which must be inserted before applying this linear rule. The cyclic clock is also not the one-sided prime tape. These distinctions give explicit tests of what the transfer preserves instead of identifying the three underlying systems.


## Primitive-three cancellation and integral marked restoration

[Dyadic Frobenius defect across the three projects](https://github.com/eliottcassidy2000/math/blob/3c0ba30af38306104131de8fdeede5ecd384cdb6/research/rule90_dyadic_frobenius_defect_odd_cycles_chanpak_mark_20261214.md): the first normalized defect for 1+Z is Z(1+Z+Z²)(1+Z)^(2^k−4) mod 2. In an odd cyclic chart the primitive-three section is exactly neutral; on its dyadic thickening the first defect loses precisely one layer. Mark one arc of a directed triangle and its path enumerator is 1+2Z: the normalized marked defect is a unit on the whole triangle section, while the scalar count misses the first bit. Commuting substitution lifts Z→Z^p carry the same comparison through distinct-prime composition. This is a toric test object, not an absolute shtuka, and absolute prime folds still require their orientation corrections.


## A physical mod-four switch need not be a small exact move

[Exact outer-seam jumps](https://github.com/eliottcassidy2000/math/blob/a38d1ec6c60ee166916ed0f5c3a97518cf3ef0b7/research/chanpak_rule90_outer_contiguous_half_switch_exact_gap_20261214.md) in the adjacent-half Rule 90 compiler: with spine 2m, a contiguous m-arc switch starting one contact in has minimum absolute Hamilton-count jump 3·2^(m−1)−10 for m≥3. At two contacts in the minimum is 22. More generally for a p,q split with p≥2 and q≥3p+6 the exact minimum is 3·2^p+10. A noncontiguous m-arc bundle can give exact two at other widths, so this is an obstruction to a specific physical compiler, not Chan–Pak noncoverage.
