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
