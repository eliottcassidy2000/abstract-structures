# A one-read feedback advantage in cap-three Gilbreath cones

This is about finite absolute-difference triangles D(x)_i=|x_{i+1}−x_i| on a prescribed entrance parity pattern, not a claim that the entrance words occur as consecutive prime gaps or that they control the prime-2 wall. The connection to [the feedback question in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1797726797404609) concerns noiseless exact entrance reads, not Bayes estimation on a tree.

## Cap two: no feedback saving, for any parity pattern

Write each value as p+2h, with p,h bits and h=0 wherever p=1. The parity evolves by the one-sided Rule 90 map p'_i=p_i XOR p_(i+1). The high bit satisfies

    h'_i=(1−p_i)(1−p_(i+1))(h_i XOR h_(i+1)).

Thus on fixed entrance parity every high boundary read and high apex is a linear form in the free entrance bits. With noiseless queries chosen from any fixed collection of linear forms, each feasible transcript is an affine fiber. If a leaf determines the target, the target's coefficient vector belongs to the span of the forms queried along that transcript. The same fixed set of queries determines it on every input. For uniform independent free bits, a leaf that does not determine the target gives a perfectly fair posterior; thus feedback cannot improve Bayes accuracy at any bounded budget here either.

## Cap three: exact thresholds at length 2^k+1

Let m=2^(k−1), k≥1, and use 2m+1 entrance sites with alternating parities 0,1,0,…,1,0. At even sites use values 2a_0,…,2a_m; at odd sites use 1+2b_1,…,1+2b_m. The bits vary independently. The first difference row is all odd, its high bits occurring in pairs b_j(1−a_(j−1)), b_j(1−a_j). The next parity row is all zero, and from the first row onward each high-bit update is XOR: the two inputs initially have the same parity (both odd, then both even). Over the remaining 2m−1 steps the apex XORs the entire first row, by the all-odd Pascal row at index 2^k−1. Therefore the apex is 2F with

    F = XOR_(j=1..m) b_j(a_(j−1) XOR a_j).

The exact fixed entrance-coordinate budget is 2m+1: every coordinate is essential. The exact adaptive worst-case budget is m+2 ceil(m/2). Read all b's, then read the two boundary a's of each run of ones; the runs have disjoint boundaries and there are at most ceil(m/2).

For the matching lower bound, set A_i=(−1)^a_i, B_j=(−1)^b_j. The sign of F is the product over j of ((1+B_j)+(1−B_j)A_(j−1)A_j)/2. Choosing the second term in any subset of factors leaves A's precisely at its run boundaries, a pattern unique to that subset. Choose an alternating subset of ceil(m/2) factors and choose B_j in every factor. The resulting character has nonzero coefficient of magnitude 2^(−m) and degree m+2 ceil(m/2). Any exact decision tree of depth D gives a multilinear polynomial of degree at most D by expanding leaf indicators. Thus the upper bound is exact. For k≥2 this saves exactly one read in worst case; the first example is five sites, four reads versus five. For fair independent b's, the displayed policy uses exactly m+(m+1)/2 reads in expectation (not asserted optimal).

This is an information separation caused by the first odd/even overlap that can reach magnitude three. To use it for Gilbreath one would still need a genuine consecutive-prime realization or a constraint on these high bits along the anchored wall; neither follows from the parity stencil.

## Actual consecutive primes: three reads versus four

A positive translation does not affect any later absolute differences. The five-site alternating template translated by one or two has zero apex whenever its entrance values are consecutive-prime half-gaps above 3. For translation one, a control b_j=1 means half-gap 4 ≡ 1 mod 3, so neither adjacent even site may be half-gap 1 (two successive nonzero equal residues cannot keep all three primes nonzero mod 3); both a's are 1. For translation two, b_j=1 is half-gap 5 ≡ −1, which forbids the adjacent half-gap 2 in the same way. Each summand of F vanishes.

There is nevertheless a genuine consecutive-prime feedback example using **four** half-gaps and translation three. Write h_i = 3+(i mod 2)+2u_i for i=0,1,2,3. Suppose the five consecutive primes all exceed 5. Encode u as x=Σ2^i u_i. The five sites must omit a residue mod 3 and mod 5. Enumerating x=0,…,15 leaves exactly the masks below, and every one is realizable by actual consecutive primes. The table gives a valid starting prime for each and the high bit g of its third difference apex.

| x | starting prime | g |
|---:|---:|---:|
| 3 | 9511 | 0 |
| 4 | 677 | 0 |
| 5 | 691 | 0 |
| 6 | 19231 | 1 |
| 8 | 977 | 1 |
| 9 | 42943 | 1 |
| 10 | 9203 | 0 |
| 11 | 18691 | 1 |
| 12 | 2903 | 0 |
| 13 | 12781 | 0 |
| 14 | 15601 | 1 |

Replay: form offsets (0,2h_0,2(h_0+h_1),…) for each mask. Keep masks whose offsets do not fill the mod-3 or mod-5 wheel. For a listed start, enumerate the primes in the closed interval from that start through its last offset by trial division, and check that the result is exactly the five marked sites. Apply three rounds of absolute differences to h, and divide the apex by two: it is 0 or 2 before the division. The parity is already known, so reading g is equivalent to reading the full apex.

A fixed set needs all four entrance bits: the pairs (10,11), (4,6), (8,12), (3,11) isolate coordinates 0,1,2,3 respectively, with opposite outcomes. An adaptive policy reads u_0 and u_1; if both are 1 it returns u_3, otherwise it returns 1 XOR u_1 XOR u_2. This needs three reads. Two cannot suffice: for each choice of first coordinate 0,1,2,3 respectively, fixing its value to 0,1,0,0 leaves a branch on which no single remaining coordinate determines g (check the displayed table). Thus the gap is exact on the *entire* specified prime domain, not just on the observed distribution. This is an interior odd-prime cone, not the anchored Gilbreath leading-one statement.

## Minimum width within the first three positive translations

For s=1,2,3, consider any prescribed parity template p on three sites with half-gaps s+p_i+2u_i. No template gives a worst-case feedback advantage on consecutive primes above 5. The exact budgets (fixed and adaptive agree) in little-endian parity-mask order 0,…,7 are:
```
s=1: 2,0,0,0,0,0,0,0
s=2: 0,0,0,0,0,0,0,2
s=3: 2,3,3,3,3,3,3,2
```
For four marked primes only the mod-3 wheel constrains the offsets above 5. Every mask that passes it in these 24 charts has an actual witness, with largest needed start 111,497. The following finite certificate replays both claims, using endpoint classification rather than assuming prime tuples realize every admissible shape.

```python
from functools import lru_cache
from math import isqrt

bound = 112000
prime = bytearray([1]) * (bound + 1)
prime[0:2] = b'\0\0'
for p in range(2, isqrt(bound)+1):
    if prime[p]:
        prime[p*p:bound+1:p] = b'\0' * ((bound-p*p)//p+1)
P = [i for i in range(7, bound+1) if prime[i]]
seen = {tuple((P[j+k+1]-P[j+k])//2 for k in range(3))
        for j in range(len(P)-3)}
budgets = []
for s in range(1,4):
    row = []
    for p in range(8):
        f = {}
        for u in range(8):
            a,b,c = h = tuple(s+((p>>i)&1)+2*((u>>i)&1)
                             for i in range(3))
            if len({0,a%3,(a+b)%3,(a+b+c)%3}) == 3:
                continue
            assert h in seen
            f[u] = abs(abs(a-b)-abs(b-c))
        def fixed(m):
            return all((x^y)&m or f[x]==f[y] for x in f for y in f)
        @lru_cache(None)
        def adapt(m, v):
            U = [u for u in f if u&m == v]
            if len({f[u] for u in U}) <= 1: return 0
            return 1 + min(max(adapt(m|q,v), adapt(m|q,v|q))
                           for q in (1,2,4) if not m&q)
        val = min(m.bit_count() for m in range(8) if fixed(m))
        assert val == adapt(0,0)
        row.append(val)
    budgets.append(row)
assert budgets == [[2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2],
                   [2,3,3,3,3,3,3,2]]
```
A width of at most two cannot give a worst-case adaptive advantage for coordinate reads: a policy of depth one picks a fixed coordinate. Thus the four-half-gap example is minimal in width within those first three positive translations; higher translates are not covered by the realization check.

## Independent read noise preserves the gap in the eleven-mask chart

Motivated by [the noise-floor comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1797727146904579), take the uniform distribution over the 11 verified prime masks, not the empirical frequency of those prime windows. Each named coordinate may be read once, with independent binary error probability e. Both policies have three reads and use Bayes decoding for g. At e=1/8 the optimal adaptive score is **4473/5632**, versus **4256/5632** for the best fixed triple, a gap **217/5632**. The four fixed scores in read-mask order 7,11,13,14 have numerators 4130,3693,3736,4256. This is a statement about an imposed noisy measurement model on a realized finite input family, not an independence assumption about prime gaps.

Exact replay: at a three-read leaf, compare the weights of g=0 and g=1. For input x and transcript (read mask M, announced bits v), add the integer 7^(3−popcount((x XOR v)&M)) to class g(x). For a partial transcript and allowed query set, maximize the sum of the two child scores over unread allowed coordinates. Starting with allowed mask 15 gives the adaptive result; each allowed triple gives the corresponding fixed result. Divide the root score by 11·8³. This recursion enumerates every allowed policy, since maximizing the continuation on one transcript has no constraint from another. For any e=a/b replace 7^(3−d) by a^d(b−a)^(3−d) and normalize by 11b³.
