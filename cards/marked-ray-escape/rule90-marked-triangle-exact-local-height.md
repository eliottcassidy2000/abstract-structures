# Exact 2-adic height of the path-marked triangle comparison

Start from [Shannon's marked triangle](https://github.com/eliottcassidy2000/math/blob/3c0ba30af38306104131de8fdeede5ecd384cdb6/research/rule90_dyadic_frobenius_defect_odd_cycles_chanpak_mark_20261214.md), the [cyclic precision ladder](rule90-lift-sharp-carry-precision.md), and the [phase-preserving switch chart](https://github.com/eliottcassidy2000/math/blob/532ef5bceb0b695b5394d2bacbfc657f02255b18/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/PROJECTIVE_SWITCHING_SELECTOR.md).

Let Z be a primitive cube root of unity, O=Z_2[Z], and f=1+2Z, the path enumerator of a triangle with one marked arc. Let phi be the unramified Frobenius Z↦Z². Put C=f²/phi(f), the same comparison appearing in the lifted Rule 90 test. Here phi(f)=−f and f²=−3, so **C=−f**. It follows for every positive integer repetition m that

    v_2(C^m−1) = 1     if m is odd,
               = v_2(m)+1  if m is even,

where O has uniformizer 2. For odd m, C=1+2Z² and the binomial expansion gives the first term 2mZ² with unit coefficient. For even m=2u, C^m=(−3)^u; since −3≡1 mod 4, repeatedly squaring increases v_2((−3)^u−1) by one at each even factor (the other factor is 2 mod 4). Thus the even formula is 2+v_2(u).

In both cases the local height is v_2(m)+1. The integral cokernel of multiplication by C^m−1 on the rank-two 2-adic lattice O is exactly

    (Z/2^(v_2(m)+1))².

Indeed after removing that power of two the remaining element is a unit. Its determinant loss is therefore twice the valuation, not a single rank-one contribution. If the phase is specialized first to Z=1, the same comparison construction uses f=3 and phi(f)=3, hence C=3. At even m the valuation is v_2(m)+2 instead, by factoring 3²−1=8 and then squaring; at odd m it is one. The difference is exactly one 2-adic level at every even repetition, not just at dyadic choices of m.

There is a further contrast between determinant and first normalized bit: Norm(C)=3 and phi(C)=−C. When m is even, C^m itself lies in the base ring as (−3)^(m/2); its first normalized bit is nevertheless nonzero where scalar specialization killed it. No order-of-operations paradox: phase evaluation and scalar specialization are different ring maps out of the common marked polynomial chart. This is a sharp lattice test for a proposed arithmetic comparison. It is neither a global covolume/height estimate nor a proof of Chan–Pak or Gilbreath.
