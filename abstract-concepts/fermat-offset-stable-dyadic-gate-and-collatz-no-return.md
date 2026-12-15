# Neither signed Collatz table fold returns a stable Fermat offset to the sieve

Write F=M²+1, with M=S²=2^L on a Fermat rung, and let

    b² = 2Mh−h²+1.

Here h=M−a is the offset of a Gaussian coordinate a in a representation a²+b²=F. The trivial representation has h=0, b=1. We study h>1; no local gate below constructs a nontrivial Gaussian orientation.

Inputs: the [Fermat–Bott rank and Gaussian address](https://github.com/eliottcassidy2000/math/blob/6c569d480e32ede605b5a9c7299aa427931da771/05-knowledge/results/fermat_bott_simplex_pollock_20261209.md), the [signed central Collatz table](https://github.com/eliottcassidy2000/math/blob/460f9edf3b5f6bc28a510af68401b680c936e510/05-knowledge/results/chanpak_collatz_norm_clock_20261115/TABLES.md), the [signed wedge atlas](https://github.com/eliottcassidy2000/math/blob/460f9edf3b5f6bc28a510af68401b680c936e510/05-knowledge/results/eighth_wedge_xor_octonion_schoenfeld_20261206/README.md), and the [full conic larger sieve](https://github.com/eliottcassidy2000/math/blob/8e70cae8fa053c14d856798796e762d358955f13/research/fermat-offset-conic-square-root-sieve-and-bott-rows.md). The [Atiyah–Bott–Shapiro period](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/abs.pdf) is module stabilization, not iteration of the arithmetic fold.

## Stable dyadic gate, with the odd prime marks kept

Work in the stable interval 1<h<2^(L−2)−1. For h even the square test over Z₂ is exactly h≡0 mod4: the value is an odd unit congruent to 1−h² mod8. Moreover if s=v₂(h)≥2 then v₂((b−1)(b+1))=2s; one sign has valuation 1 and the other 2s−1.

For h odd choose σ∈{+1,−1} with h≡σ mod4 and write h=σ+2^k u, u odd, k≥2. Since k≤L−3 in this interval,

    b²/2^(k+1) ≡ −σu − 2^(k−1)u² mod8.

The quotient is odd. It is a dyadic square exactly when k is odd, with u≡−5σ mod8 if k=3, and u≡−σ mod8 if k≥5. Keeping only the dyadic gate gives absolute density 1/4+1/24=7/24 in the stable patterns; [the exact affine normalization](https://app.slack.com/archives/C0CR5PHT4LR/p1797366305508279) also gives the Haar density at every rung: take t=(M−h)/sqrt(1+M²) in Z₂ to reduce the equation to 1−t².

Now add the **individual** odd-prime requirements. For σ=+1, the odd part of h−1 must be 1 or 7 mod8, since each odd prime dividing h−1 has (2/p)=+1. For σ=−1, the odd part of h+1 must be 1 or 3 mod8, since each odd prime dividing h+1 has (−2/p)=+1. At k=3 the required dyadic u would be 3 or 5, respectively, so **neither sign allows k=3**. Thus every odd stable survivor has k≥5 odd, and u≡−σ mod8. Even before further prime-by-prime checks, the admissible odd sectors shrink from absolute density 1/24 to 1/96 (conditional on odd, from 1/12 to 1/48). The dyadic densities are not assertions that actual square witnesses have those densities.

The first possible odd offsets for the combined dyadic and odd-neighbor tests are 225 in the positive lane and 543 in the negative lane when the stable interval includes them. The only earlier dyadic+odd-part candidates are 31,127,287,511 in the negative lane (discard 287,511 as well when looking for first in that lane); their h−1 has a forbidden prime. At 225 the neighbors are 2⁵·7 and 2·113. At 543 they are 2·271 and 2⁵·17.

## Exact nonreturn for the actual table fold

In the old table, h=8d+σ gives the odd output y=6d+σ=(3h+σ)/4, and d=(y−σ)/6. It is the signed plus/minus Collatz step with exactly two halvings. This d uses the **output** y, not h; imposing (h−σ)/6 itself additionally requires h≡σ mod24. The latter plus lane is separately vetoed by the prime 3, as in the [already noted raw divide-by-six rule](https://app.slack.com/archives/C0CR5PHT4LR/p1797366286708769).

For a surviving h, d is divisible by four. Thus y≡σ mod8, so both marks appear to survive the unsigned octant read. But
- σ=+1 gives y−1=6d, with a forbidden prime 3.
- σ=−1 gives y+1=3·2^(k−2)u. Its exponent is k−2 and its new odd part is 3u≡3 mod8. If k−2=3 the negative lane requires odd part 5; if k−2≥5 it requires 1. Both fail the dyadic square gate.

Since y<h, the output remains inside the stable height range. **No odd offset satisfying the combined gate can be followed by another such offset via its exact central-table step.** The obstruction is visible only after retaining the relevant prime or the odd part of a dyadic lift, rather than just the unchanged mod-8 sector. It proves nothing about a second Fermat orientation.

## A deterministic height exclusion that the odd neighbor sieve never detects

If h=2r², then all the odd-prime neighbor requirements hold automatically: 2r is a square root of +2 modulo h−1 and of −2 modulo h+1. Yet write b=2rS−t. For a nonnegative integer b, t is a positive odd integer, and

    t(4rS−t)=4r⁴−1.

If t=1 then S=r³. On a Fermat rung S=2^(2^(n−2)) for n≥2, and its exponent is not divisible by three, so this is impossible. Thus t≥3. Since t≤2rS and the left side is increasing on that interval, S≤r³/3+2/(3r). In particular no member of this entire automatic-neighbor family below h=2(3S−2/r)^(2/3) can be an actual square offset. This is a height constraint for a special family, not a restriction inferred from a Jacobi symbol.

For orientation: S=16 on Fermat rung 4? Here take index n=4, S=2^(2^(n−2))=16 and M=256, so this is F₄, not a smaller shifted rung. The stable formula starts before its first odd qualifying candidate. In the archival F₅ factorization (a,b)=(62264,20449), h=3272 has v₂(h)=3 and v₂(b−1)=5, matching the exact even-side lift. On F_n−1 the archived Hurwitz–Radon equality reads ρ(F_n−1)−1=4L, so it labels the cutoff L; it does not make this fold recurrent.
