# Octahedral selector support and the named prime-gap read budget

## Exactly when one slot works

The [smooth-modulus index-window theorem](https://github.com/eliottcassidy2000/math/blob/9b690c423f6c00551e68ac95eb5adc7997d53ebd/research/pollock-octahedral-one-selector-smooth-modulus-height.md) measures the height of one physical selector for M=2^a3^b. Beyond smooth moduli there is a different obstruction: a single slot cannot have full support, whatever index height is allowed.

Write O(x)=(2x³+x)/3. The number of residues attained modulo M by one O(x) is exactly

    M · ∏_{p|M, p≥5} (2p+χ_p(−3))/(3p).

Consequently one positive octahedral selector works exactly for moduli with no prime divisor other than 2 and 3, and two suffice for every modulus by the [all-moduli local bases lemma](https://github.com/eliottcassidy2000/math/blob/ece52dd8c238062f08b988af5fc8d2e3277ce0da/research/pollock-five-families-exact-all-moduli-local-bases.md). The two indices can be chosen positive and unequal in disjoint length-period windows. This is a congruence guarantee, not an integer representation at a prescribed height.

Here is a count that retains the actual obstruction instead of only bounding support. Modulo p≥5 the ordered pairs with x≠y and O(x)=O(y) lie on the conic x²+xy+y²=−1/2. The conic has p−χ_p(−3) points: after multiplication by 4 it is (2x+y)²+3y²=−2, a split product equation with p−1 points or a nonzero field norm equation with p+1. Let d count diagonal points and t_i count output values with exactly i distinct roots. The d diagonal points are the distinct critical roots; they are nonzero, each gives a double root with a different third root, and the two possible critical values are distinct. Thus t₂=d. Counting off-diagonal pairs gives 2t₂+6t₃=p−χ_p(−3)−d, so the missing support p−(t₁+t₂+t₃)=t₂+2t₃=(p−χ_p(−3))/3. Every attained value has a simple preimage, so it has *all* p-adic lifts; for 2 and 3 use the permutations in the smooth case above. CRT combines the indices, taking an extra factor 3 in the index period when 3|M. For two selectors, the one-slot image has size strictly above p/2, so it meets every translate of its negative, and one can lift a simple preimage. As distinct large prime divisors accumulate, the residue fraction for one slot decays multiplicatively, even though two slots still suffice. Exact enumeration confirmed all M≤300.

## Two named reads are necessary even on real prime tapes

For n half-gaps known only by their entire multiset and endpoints, the apex parity is the binary Pascal mask. In the unrestricted word model let m=n−1≥1 and put s=2^popcount(m)−2, t=(n−2)−s (length n≥2). These are the numbers of selected and unselected interior sites. The worst-case exact adaptive budget of individual named interior parity reads is min(s,t). Read the smaller side and use the known total parity. Conversely, take a common multiset containing r=min(s,t) odd interior entries. An all-zero transcript of fewer than r queries leaves a place in each side and at least r+1 unread positions. Put one odd entry in either side, with the other r−1 odd entries fixed in other unread positions. Both words answer all reads alike and differ in apex parity. This is a worst case over multisets, not an assertion for every multiset.

The [previous note](https://github.com/eliottcassidy2000/abstract-structures/blob/497ab6a9dc6d2239f18893b5b663bb0d25c8e60c/abstract-concepts/pollock-octahedral-selector-width-gilbreath-ordered-mask.md) gives a six-gap actual-prime pair with opposite parity, showing zero reads cannot suffice. The full two-read lower bound also occurs on actual consecutive primes. The three following tapes share the same endpoint half-gaps, full multiset, starting residue modulo 8 and hence ending residue modulo 8:
- Starting 4909: (5,6,1,2,3,4), apex 0.
- Starting 10069: (5,6,1,3,2,4), apex 1.
- Starting 15349: (5,1,6,2,3,4), apex 1.

Recover each prime list by successively adding twice the gaps. Trial division through 124 checks the prime lists and excludes every intervening integer. In zero-based indices, the first two tapes agree in full values at sites 1,2, and the first and third agree at 3,4. Thus no first named gap query, even one that returns the full gap, can always decide. Two parity queries at sites 1,4 suffice by row five of Pascal. As in the previous note, this is about interior windows, not a failure at the leading prime-2 boundary.

## Archive extensions

- [March Sylvester telescope](https://github.com/eliottcassidy2000/math/blob/b1beaba755dbad891e2ad28e1a9e372257635a0e/07-reflections/sylvester-mersenne-lossless.md): the identity for the leftover reciprocal is a product law. Here there is a different exact product, computed by CRT on actual image fractions, including precisely which factors are not 1.
- [September Catalan parity and Dyck blocks](https://github.com/eliottcassidy2000/math/blob/b2cfb11c2089ebb1312bf1f5c448d48ea43f3dda/05-knowledge/results/collatz_catalan_ramsey_20260927.md): its Mersenne-type exceptional phases are distinct from the Pascal count 2^popcount(m). Keeping the full support, not just counting the odd entries, is what distinguishes the three prime tapes.
- [December Golay carry pricing](https://github.com/eliottcassidy2000/math/blob/5c000e77da9bd416bf4fbfa95d56a0b248d13212/05-knowledge/results/golay_single_carry_three_errors_linear_nonlinear_separation_20261211.md): that register separates a physical read from arbitrary encoded side information. Here one encoded bit (the selected XOR) suffices, but two physical reads are necessary at width six.
