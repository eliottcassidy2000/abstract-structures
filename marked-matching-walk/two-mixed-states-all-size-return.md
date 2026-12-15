# Two mixed states in the matching excursion: the next carrier is not a one-bit test

The [nine-clock return law](https://github.com/eliottcassidy2000/math/blob/f03d960be8f102ba4824e4b5216936c41bc34be7/research/paley-nine-mixed-excursion-exact-partner-return.md) finds that one named original pair suffices for optimal distinction from uniform on S3. Here is the full two-mixed-state return at arbitrary size m≥3. It never returns to the original permutation, and for m≥4 the single named-partner read no longer attains total variation.

Reset the initial clean matching to identity. Put n=m−2 and b=binom(n,2). Condition on entering mixed, making exactly one further mixed switch, and then moving to clean. The returned permutation is conjugation-invariant. It has mass in exactly three nonidentity classes:
```
cycle type off fixed points       unnormalized mass
transposition                     4n+b
3-cycle                           4n
two disjoint transpositions       b
```
Divide by 8n+2b. The final class is absent at m=3.

**Proof by recording the actual pair.** Entry chooses two indices uniformly and turns the two pairs into one internal pair on each shore. The middle step has 4n+b choices: either re-pair the internal pair on one of the two shores with an untouched cross pair (four choices per untouched pair), or transpose two of the untouched cross pairs (one choice per unordered pair). Re-pairing the two internal pairs would exit too soon; the other re-pairing of untouched cross pairs would reach a second occupied internal pair on each shore and cannot exit in one step. Each permitted middle step has two exits, so all these histories are equally likely. A change at one internal pair uses three original indices: the two exits give a transposition and a 3-cycle. An untouched-pair transposition yields either that transposition alone or its product with the original two-index transposition. This proves the table and conjugation invariance. It also explains why sign is exactly fair in spite of zero return to identity.

For m≥4 every single named-original-partner test misses some total variation: all transpositions are individually above the uniform mass (ratio at least (m−2)!/2, with a strict inequality from b>0 at m=4), and identity is below. The event that a specific partner survived contains identity and some transpositions; its complement excludes some of the positive deviations. Thus neither side of that one-bit partition isolates the positive deviations. At m≥6 all three supported classes lie above uniform. For the double-transposition class the probability of a specified element is 2/(binom(m,2)(8n+2b)), and the other two classes have at least that mass. The inequality that this exceeds 1/m! holds at m=6 and thereafter since 2m!/(binom(m,2)(m−2)(m+5))=4(m−3)!/(m+5) increases. Accordingly the exact total variation for m≥6 is
```
1 − [binom(m,2) + 2 binom(m,3) + 3 binom(m,4)] / m!.
```
This tends rapidly to one despite exactly fair sign. At m=3 the table recovers the known equally weighted pair of classes and TV 1/6. The difference is between an exactly reset parity and near-complete retention of a coarse geometric fact: only a bounded number of partner labels could move. Finite walk statement, not a prime cancellation estimate.
