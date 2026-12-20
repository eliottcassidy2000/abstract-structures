# Paley face ambiguity persists in every odd extension of the 79 witness

Start with the [base four-anchor example](https://github.com/eliottcassidy2000/abstract-structures/blob/d9316b93678cea6783736e9db99d905fc5586146/abstract-concepts/elliptic-paley-four-anchor-face-trace-obstruction.md): A=(0,1,3,18), B=(0,1,3,42), with equal ordered arcs, equal corresponding face traces, and quartic traces −16 and +16 over F₇₉. For every odd d≥1 set Q=79ᵈ and keep the two tuples in the prime subfield.

**Theorem.** In Paley(Q), every three-anchor marginal agrees for A and B. Nevertheless the four-anchor count arrays always differ. For any sign vector s their difference is

```
N_A(s)−N_B(s) = (t_d/8) · ∏ s_i,
t_0=2, t_1=16, t_(d+2)=16t_(d+1)−79t_d.
```

The quadratic character of F_Q restricted to the prime subfield is the original character for odd d, since the exponent 1+79+...+79^(d−1) is odd. Therefore the anchor arcs agree. The trace over F_(79^d) of any of the smooth elliptic curves is αᵈ+βᵈ where α+β is the base trace and αβ=79 (see [Sutherland's Frobenius notes](https://ocw.mit.edu/courses/18-783-elliptic-curves-fall-2025/mit18_783_f25_lec07.pdf)). This makes the corresponding cubic traces equal at every d. The quartic traces are −t_d and +t_d for odd d, since changing the base sign negates both eigenvalues. Apply the four-anchor Fourier identity: only the full moment differs, by 2t_d. The recurrence gives t_d≡16ᵈ mod79 for d≥1, so that difference never vanishes. Even d has no Paley tournament: −1 is then a square. Its separate quartic trace comparison has equal traces.

**Exact amplitude.** The total variation distance of the normalized arrays is |t_d|/(Q−4). Along odd d, rescaling that distance by √Q gives liminf 0, limsup 2, and limiting distribution of 2|cos U| for U uniform on [0,2π]. Write α=√79 exp(iθ), β=conj(α). If θ/π were rational, α/β would be a root of unity. Then 256/79=(α+β)²/79=2+α/β+β/α would be a rational algebraic integer, an impossibility. Irrational rotation remains equidistributed on odd steps, by the geometric sum of each nontrivial Fourier mode. Thus an exact persistent missing bit is not a uniform lower bound on the Hasse-normalized gap.

**Independent cubic-extension replay.** The element 2 is not a cube in F₇₉ (check 2²⁶=23 mod79), so use u³=2. The quadratic character of z is the base character of its norm a³+2b³+4c³−6abc for z=a+bu+cu². Iterating the 493,039 triples gives the difference vector
`[38,-38,-38,38,-38,38,38,-38,-38,38,38,-38,38,-38,-38,38]`
in sign mask order (a positive sign sets a bit). This matches t₃=304, and the exterior denominator is 493,035.

## Archive transfer

- [Pell–Chebyshev hyperelliptic obstruction tower](https://github.com/eliottcassidy2000/math/blob/16713b5533bf6d21ef118c17ac5969d69b5dd10c/01-canon/theorems/THM-3757-pell-chebyshev-three-charge-hyperelliptic-obstruction-tower.md): an exact recurrence can propagate base data without repairing the missing invariant. Here the unit-normalized traces are exactly 2T_d(8/√79); there is no implication for the Jacobian conjecture.
- [Sierpinski retention script](https://github.com/eliottcassidy2000/math/blob/3e430e34e8d0bc9ad6a98d582a94a4085e8a39e3/04-computation/fractal_meta_s116m.py): the upper envelope is proportional to 79^(−d/2), but the rescaled distance does not stabilize like a fixed self-similar area ratio. The exact first nontrivial test is the cubic extension above.
- [Signed golden/Golay comparison](https://github.com/eliottcassidy2000/math/blob/bc5e61e3a88cd74dc31bbd0a6bbf906ac12b666e/05-knowledge/results/golden_signed_relation_geometry_20261019.md): its conductor-lift example warns against merging two carriers with the same visible first-layer data. In the present tower the exact separating operation is taking odd, not even, Frobenius powers.

No rank statement or conjectural proof is used.
