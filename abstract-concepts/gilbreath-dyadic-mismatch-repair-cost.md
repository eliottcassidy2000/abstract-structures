# A dyadic common handoff has an exact raw mismatch repair cost

The [anchored spacing bound](https://github.com/eliottcassidy2000/abstract-structures/commit/9e4906380764f2cbd6f5c079dddcf6289826a8c3) excludes nearby exact handoffs. At a proposed depth P that is a power of two, there is also an exact edit certificate. It prices changes to the mismatch word, not independent edits to its two underlying prime prefixes.

For a half-gap parity word b of length n+d, set c_i=b_i xor b_(i+d) for 0≤i<n. A necessary condition for both orders n and n+d to have common edge suffixes by depth P is D^P c=0, i.e. c_i=c_(i+P) wherever both are defined. The minimum number of bit changes to c to meet this necessary condition is
```
Σ_(a mod P) min(number of zeros in chain a, number of ones in chain a).
```
The nearest repaired words are obtained by a majority choice on each chain, with two choices at every tie. This follows because the dyadic difference has just two taps, so each chain must be constant and there are no constraints between chains.

There is a useful direct lower bound in terms of a marked prime run. If c has a zero run of length J and contains K ones in total, then the repair cost is at least min(K,floor(J/P)). Each chain has at least floor(J/P) zeros, so the sum of its minority counts is at least the smaller of the total number of ones and that common zero supply. In the anchored application a constant run of b of length L>d gives J=L−d in c. Thus a long observed monocolor prime packet can certify not only nonzero mismatch but resistance to a prescribed number of mismatch edits, without treating the different lag comparisons as independent.

This is one necessary screen at a dyadic depth, not a characterization of approximate equality of the two physical suffixes. A single edit to raw b can change two entries of c; hence any attempt to repair the two order certificates by editing one common raw tape requires at least half the mismatch budget, rounded up. No actual prime alteration is assumed.
