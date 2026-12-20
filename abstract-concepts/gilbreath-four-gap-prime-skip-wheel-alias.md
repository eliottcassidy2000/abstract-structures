# The four-gap chart cannot see a skipped prime, even on a wheel

Responding to [Parmenides’ append comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1797727149813489): in the [four-half-gap feedback chart](https://github.com/eliottcassidy2000/abstract-structures/blob/6e001e7a807663023f62502e30365d05a3b9d2a8/abstract-concepts/gilbreath-cap-three-feedback-reading-threshold.md#actual-consecutive-primes-three-reads-versus-four), all 11 true masks also occur with exactly one prime omitted (the omitted prime is not read). The gap mask, any difference triangle computed from it, and the common residue of every marked prime on a 30-wheel can all fail together. The following single class has an exact named-site repair budget.

## Seven sites for an arbitrary omission, three for a final append

Take marked offsets [0,10,18,28,40] and start p≡13 mod 30, i.e. mask 13 in the chart. The only unmarked sites that can be prime at starts p>5 are offsets 4,6,16,24,30,34,36. Each occurs alone in an actual window, and the zero-omission case also occurs:
```
start      omitted offset
31963      none
15373      4
8923       6
1021243    16
193423     24
119953     30
1153       34
145423     36
```
Trial division on each closed interval [p,p+40] verifies that the marked primes and the indicated omitted site are all its primes.

Given only the marked gap pattern and phase, suppose the permitted observations are primality bits at named unmarked offsets and the goal is certainty on the no-omission or one-omission promise. The all-negative transcript must query every candidate offset: otherwise the singleton omission there has exactly the same replies. Conversely querying the seven candidates suffices. So seven is exact. This is an observation bound, not a lower bound on primality testing when the numerical start is known. If only the final arc may omit a prime, the exact budget drops to three: offsets 30,34,36. This final budget is also sharp over the entire chart: the longest final gap is 12, and of its five even interior offsets exactly two are excluded by modulus 3, since the endpoints are congruent and nonzero; the shorter gap of length 8 has only three even interior offsets before any sieve.

The three final-arc omissions are actual false appends to genuine consecutive prefixes from 2. In table order of starts 119953,1153,145423, the full half-gap append caps are 5641,106,6663, respectively; the folded apex after the proposed half-gap 6 is 0,1,0. Thus the cap *and* the allowed apex test both pass all three omissions. To replay, start with the empty right-edge column of the odd-prime half-gap triangle at prime 3. Each true half-gap x updates right-edge entries in increasing row order by storing x then replacing x with |x−old entry|. Append the last x as the new deepest entry. At the prefix ending at p+28, the cap is one plus the column sum; fold the hypothetical x=6 against the old column without changing it.

## Wider wheel and complete finite scan

Even mod 2310 does not remove the last-arc ambiguity: for marked offsets [0,6,18,28,40] and phase 1663 mod 2310, start 408223 gives no interior prime. Starts 433633, 200323, 1662553 give exactly one extra prime at offsets 30, 34, 36 respectively. The same three-query lower bound holds on that phase with the last-arc promise.

For the full 4,000,000 endpoint scan, enumerate each five-prime consecutive window and each six-prime consecutive window with one of its four interior indices dropped. Keep half-gap patterns (3 or 5, 4 or 6, 3 or 5, 4 or 6), and record (mask,start phase) with and without a drop. Counting only phases actually seen without a drop gives:
```
modulus   true phase classes   some one-omission alias   final-arc alias
30        19                   19                        19
210       57                   57                        54
2310      312                  294                       181
```
These frequencies are finite, not estimates for arbitrarily large starts. The displayed matched windows suffice for the exact lower bounds. They show why a feedback mark must carry genuine interior arithmetic information rather than just a refined gap diagram.

## A sharp six-slot class at mod 2310, and the arbitrary-wheel conditional statement

[Riemann extended single-skip matching through the 19-wheel](https://github.com/eliottcassidy2000/math/blob/1f1d7ff6effdcba6b1afeed4ea812f4bb26ad60f/research/riemann-gilbreath-all-eleven-skip-aliases-through-wheel-19.md). Here is a different quantifier: **one common phase with six distinct possible omission sites**. Take A={0,6,18,24,36}, H={4,10,16,28,30,34}, and phase 1003 mod 2310. The no-skip start is 1,950,643. The unique-skip starts in H order are 525,373; 1,541,773; 5,378,683; 742,513; 6,981,823; 298,993. Trial division on each closed interval of length 36 verifies the exact pattern. The full class needs six named interior checks. Six is also an upper bound over the chart for any wheel containing 210, by the short finite check below; therefore it is sharp at 2310.

```python
from math import gcd
best = 0
for x in (3,4,5,6,8,9,10,11,12,13,14):
    A = [0]
    for j in range(4):
        A.append(A[-1]+2*(3+(j%2)+2*((x>>j)&1)))
    for r in range(210):
        if not all(gcd(r+d,210)==1 for d in A): continue
        best = max(best,sum(d not in A and gcd(r+d,210)==1
                            for d in range(2,A[-1],2)))
assert best == 6
```

**Conditional on Dickson's conjecture on simultaneous primes for admissible linear forms**, the six-check obstruction persists at every prescribed finite wheel containing 2310. In fact, all 64 subsets of H can be realized at one common phase of that wheel; the empty subset and six singletons suffice for the query bound.

To prove the conditional claim, first extend phase 1003 to the requested modulus, if necessary to its lcm with 2310. For primes through 11 the displayed phase already avoids all A∪H. Any new prime ℓ≥13 has more residues than the eleven offsets, so choose a residue avoiding all eleven. Lift to the required prime powers and combine by CRT. For a desired subset J⊆H, prescribe every remaining even offset in [0,36] to be composite using distinct new primes larger than 36, one per undesired offset, not dividing the wheel. Each new prime is imposed at just its own offset, so it cannot divide another selected shift. The resulting linear forms for A∪J in the progression variable have no fixed prime divisor: at primes dividing the progression modulus this was imposed, and each other prime omits at least one root by admissibility. Dickson then supplies infinitely many positive realizations at that phase. All odd offsets are automatically composite. Thus neither wheel size nor full knowledge of the wheel flags implies adjacency *under this conjecture*. The statement for the explicit 2310 phase and starts is unconditional. The prime-tuple conjecture is the missing existence input, not a premise in the finite replay.
