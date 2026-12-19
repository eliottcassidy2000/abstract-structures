# Exact near-periods of fixed Rule 90 and Rule 150 columns

Fix a finite binary seed, a site, and a positive time shift m. Count mismatches M(N,m) between the bits at t and t+m for 0≤t<N. This comparison refines the [Rule 150 lane classification](https://github.com/eliottcassidy2000/abstract-structures/blob/911e29366dc57b59f529cf9ae803ae676867d233/abstract-concepts/rule150-fixed-column-period-doubling-density.md) and the [Rule 90 terminal-shell formula](https://github.com/eliottcassidy2000/abstract-structures/blob/ec2b34bf010fa7ea5036200ddc856a3bbcc52389/abstract-concepts/rule90-fixed-column-stern-terminal-shell.md); those determine when periodicity fails, while the same unshifted density need not tell how often it fails.

**Rule 90.** Let E be the finite set of lit terminal offsets: beyond a finite prefix the lit times are precisely 2^j−d for d∈E and all sufficiently large j. Then

    M(N,m) = |E △ (E+m)| log₂ N + O_seed,m(1).

Indeed, the shifted lit times eventually have offsets E+m. At large j the two bounded offset windows around 2^j cannot meet a different shell. Each complete shell therefore contributes the same symmetric-difference cardinality; the last partial shell and finite prefix contribute bounded errors. In particular a nonempty E gives at least two mismatches per full late shell for any positive shift.

**Rule 150.** Use the known masks A,B with lane width P an adequate power of two. At t=Pq+b the bit is A_b XOR B_b·ρ(q), where ρ(q)=v₂(q+1) mod 2. In each lane b put b'=(b+m) mod P, h=floor((b+m)/P), and define p_b by the following table:

| clock masks B_b,B_b' | p_b |
| --- | --- |
| 0,0 | 0 |
| exactly one 1 | 1/3 |
| 1,1 and h=0 | 0 |
| 1,1 and h>0 | 2/(3·2^v₂(h)) |

The density d(m) is the mean over b of p_b if A_b=A_b', and of 1−p_b otherwise. Consequently M(N,m)=Nd(m)+O(P log(N+2)). The error bound can be taken absolute uniformly in the shift: residue-class counts on any interval differ from their expected counts by at most one per valuation level, and the union of levels above floor(log₂(N+1)) in any individual shifted interval contains at most one point.

To prove the last row of the table, put v=v₂(h). Off q+1≡0 mod 2^v the two valuations agree. On that residue class, divide both q+1 and q+h+1 by 2^v; their difference is odd. One quotient is odd, so the parity mismatch is precisely that the even quotient has odd valuation. Among even integers that has density 2/3, giving the formula. This also proves the stated counting error after splitting the valuation classes.

For m a multiple of P the formula simplifies to

    d(m) = 2·wt(B)/(3·2^v₂(m)).

If B is nonzero, d(m)>0 for **every** shift: a lane with a clock meeting either a constant lane or another clock at positive h gives a strictly positive contribution even after complementing. If all lane contributions vanished, every active lane would have to map to an active lane with h=0. Following its finite permutation cycle eventually forces a positive carry, a contradiction. Thus in the nonsymmetric case Rule 150 has no zero-density shift, whereas every shift of Rule 90 has zero mismatch density. For the singleton at distance one these formulas yield 2 log₂ N+O_m(1) for Rule 90, versus 2/(3·2^v₂(m)) as the Rule 150 density. Dyadic shifts can have arbitrarily small positive density even though none is a period.

Direct check: 128 finite seeds supported at distances 0 through 6 on one side of the observation site; 532,608 directly evolved Rule 150 bits match the lane formula. Across 8,192 seed-shift comparisons (shifts 1–64, N=4096), discrepancy from the limiting prediction never exceeded four bits.

## Independent archive draws

- [March Dehn/helix notebook](https://github.com/eliottcassidy2000/math/blob/54ed8a62a336a76b2f91f144dde40ea0510b1836/04-computation/dehn_helix_forbidden_s90b.py): for its Cayley coordinate Q(x)=(1+x)/(1−x), verify directly Q((x+y)/(1+xy))=Q(x)Q(y) on (−1,1). The composition law is exact only after keeping the signed coordinate; we similarly keep the local carry h before averaging. No use is made of the notebook's speculative geometry.
- [July factorial-moment boundary candidate](https://github.com/eliottcassidy2000/math/blob/9d9bfd2fee28068700b718f502d31b321cde28a6/06-writeups/THM-2891-zero-normal-coordinate-consecutive-cone-boundary-cubic-emptiness-PROOF-CANDIDATE.md): specialization to a zero-normal-coordinate plane is an explicitly smaller test space. The analogous audit here is to require the shift claim for off-block shifts b'≠b, rather than treating aligned shifts as representative. The July proof candidate is not used as a theorem.
- [November tournament four-adic carry inverse](https://github.com/eliottcassidy2000/math/blob/eca2ab74221f6d68a5e097ec17886a9d875fec4c/05-knowledge/results/session326_exact_source_profiles_20261114/SLOT_CARRY_INVERSE.md): splitting four-adic coins preserves exact slot value but changes their count. In the time comparison the low residue can likewise be kept while the high carry changes the mismatch count; the formula gives the exact per-lane price. Tournament realizability is a separate question in the source.

**Scope.** Public finite additive automata only. This provides a calibration for asking whether a Rule 30 or Gilbreath near-period obstruction is sparse or positive-density. It does not imply an analogous rate for the Rule 30 singleton or prime gaps, nor does it prove a prize claim or Gilbreath's conjecture.
