# A genuinely independent return mark: recovering Fibonacci seam losses from both ends

The [sparse-loss ballot](https://github.com/eliottcassidy2000/math/blob/8478bcc0bfbbdb67af190b6e43fd123690e8d75e/research/collatz-fibonacci-mark-sharp-entropy-orbit-occupancy.md) deletes one even letter in every odd-length internal gap between shortcut odd letters. Suppose the resulting repaired parity word U is known, including its boundary gaps, and the total number r of deleted letters is known (equivalently, the actual duration is known). The placement of the r losses among its internal gaps can be read from residue digits. This is a conditional decoder for a marked word, not a filter on unmarked or, still less, infinite orbits.

## The two exact valuations

Use the signed shortcut maps T_s(x)=x/2 for even x and (3x+s)/2 for odd x. Suppose U has length k and o odd letters at zero-based positions t_1<...<t_o. Let b_j be the number of extra even letters in internal gaps preceding odd letter j of U. Then b_1=0, b_o=r, and b_(j+1)−b_j is 0 or 1. Conversely each such vector gives one placement, including an insertion into an empty gap. For its actual seed x and endpoint y,
`2^(k+r) y = 3^o x + s C_b,`
`C_b = sum_(j=1)^o 2^(t_j+b_j) 3^(o-j).`
These follow by following the additive contribution of each odd step through the subsequent word.

For two different placements b,b' of the same total r let i,j be the first and last distinct cumulative coordinates. Then
`v_2(C_b-C_b') = t_i+min(b_i,b_i'),     v_3(C_b-C_b') = o-j.`
For 2, the term at i has least dyadic valuation strictly, because t increases strictly and each cumulative count is nondecreasing. For 3, all earlier terms are divisible by a higher power of 3. The term at j has the claimed valuation because b_j and b_j' differ by exactly one: their equal successor counts can each rise by only one, and j<o since the totals agree. Thus its power-of-two difference is nonzero modulo 3. The latter argument is where equal total and at most one restored zero per gap are used.

### Exact information in the reads

- For 1<=e<=o, the endpoint y modulo 3^e reveals exactly the last e−1 **internal gap bits**, given U and r. The term 3^o x vanishes, 2^(k+r) is a unit, and the valuation theorem says two placements have the same residue precisely when their last e cumulative counts agree. If that revealed suffix contains u losses, the number of possible complete placements is exactly binom(o−e,r−u). In particular e=o−1 always suffices; it is sharp in the worst case whenever 0<r<o−1, by putting the difference in the first two gaps and holding the rest fixed. For e=o all internal bits are literally visible without using the total to infer the last missing one.
- For 0<=d<=k+r, the seed x modulo 2^d reveals C_b modulo 2^d, independently of the endpoint. It determines a left prefix, with the next position visible if the least potential differing valuation t_j plus the already common preceding cumulative count is below d. At a fixed seed class the remaining candidates are exactly the intersection of the prefix and suffix constraints, with one shared count budget. One cannot multiply independent-looking rejection rates; the two marks read opposite parts of the same support.
- If the total is only known to be 0 or 1, y mod 3 already says which it is: C_b mod 3 is 2^(t_o+r). With arbitrary total this first trit only sees the parity of r.

Concrete sharp two-loss pair: U=11111, words 1011101 and 1101101. On the plus rail their least positive seeds are 9 and 123 and their endpoints are 20 and 236. The endpoints agree mod 27 and differ mod 81. The minus rail examples are 119→223 and 5→7. Checked both valuations for 6678 equal-total pairs in three families of repaired addresses with up to eight odd letters. Each parity word is realizable by the usual dyadic cylinder, so the residual counts are counts of attainable placements across different seeds, not merely formal carry labels.

This gives an exact use for the [endpoint residue that survives when two log clocks agree](https://github.com/eliottcassidy2000/math/blob/e5e5984a2eb3835adc910c07d1e78691cc0f3129/research/collatz-ternary-endpoint-mark-separates-identical-log-clocks.md). It neither contradicts [fixed endpoint phases hiding linearly many breaks when the repair is not supplied](https://github.com/eliottcassidy2000/math/blob/70c398504f461ad184e588e84d406f6741916871/research/collatz-fixed-endpoint-phases-hide-linear-many-broken-gaps.md) nor removes the loss factor from a global ballot count. The exact next test for an occupancy gain is to bound how many **different** endpoint trit addresses one repaired cohort can use on a single orbit.

## A deeper actual-prime boundary test

At depth 16, consecutive odd-prime windows beginning at 14,705,279 and 24,958,253, ending at 14,705,543 and 24,958,501, have half-gap rows
`(15,1,5,6,9,21,3,1,8,1,27,2,1,5,4,5,18)`
and
`(3,9,1,6,5,1,3,5,4,21,15,2,13,21,8,1,6)`.
They agree modulo 4, and their apices are 1 and 3. Their final two full negative-comparison rows are exactly equal, both zero. The third-from-last rows have negative-comparison amounts (0,0,1) and (0,0,5), so the last three agree modulo 4 but not over the integers. Thus the first differing exact read from the tip is a specific early carry rather than a parity discrepancy.

A sieve through 32,000,000 gives 1,973,797 complete 17-half-gap windows. Among odd-apex windows there were 107 pairs with the same seed mod 4, of which 12 had different apex residues mod 4. This pair uniquely maximized the exact common ending slab, at two rows; none matched all eight late rows. Independent trial division of both full windows confirmed all 18 consecutive primes in each. This advances the earlier depth-16 parity-only comparison, not the prime-2 wall.

## Three archive transfers

- [Two-apex continuation responses and radix decoding](https://github.com/eliottcassidy2000/math/blob/ff21109996514960bedab4199ce69fdfea3a2408/05-knowledge/results/session193_triangulated_proof_20261105/response_rigidity/PROOF.md): decoding is possible in a specified carrier with named order. Here U supplies the carrier; forgetting it is precisely why fixed low endpoint moduli do not reveal all losses.
- [Exact Dedekind checksum from signed edges](https://github.com/eliottcassidy2000/math/blob/ff21109996514960bedab4199ce69fdfea3a2408/07-reflections/the-certificate-discrepancy-is-a-dedekind-sum-and-the-metric-residue-became-arithmetic-kps-S128.md): retaining the ordered weighted terms changes a statistic into an exact arithmetic expression. Here the ordered prime weights give the valuations of the extremal changed term. No Dedekind bound is used in the decoder.
- [Pawn-conditioned chess visibility](https://github.com/eliottcassidy2000/math/blob/ff21109996514960bedab4199ce69fdfea3a2408/04-computation/experiments/chess_20261012/visibility.py): long-ray visibility reduces to local steps while the blockers stay fixed. Here residue precision grows by adjoining one gap in the named word; permitting the repaired word itself to move invalidates that local-to-global observation.
