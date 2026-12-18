# Two disjoint witnesses force the noisy mixed-clock budget

This extends the [optimal finite multiface cap](gilbreath-multiface-mixed-order-optimal-finite-cap.md) from a clean final bit to wrong and erased physical prime reports. It is a decision theorem, not full exponent recovery. Distinct auxiliary primes are used; no physical reading is repeated.

Let the total character clock be L=2^a u, with u odd and a>=1. At each selected auxiliary prime take one power-character report of order m dividing L. The exact face is that all pinned exponents are minimal. On the full cap D/D0<B, suppose:

1. A pinned odd prime p divides u and the discriminant of Q(sqrt(p)) divides 2^a p (in particular, a>=2 if p=3 mod 4).
2. Both p^(L/2) and p^(L/p) are strictly smaller than B.
3. The pure-order construction attains the cap: its common positive coefficients (1 on pins, except 2 at pinned prime 2 when 8 divides L) have no nonface alias below B.

Then exactly 2(2t+f+1) physical reports are needed in a fixed bank tolerating t adversarial wrong reports and f flagged erasures. The lower bound does not require each report to kill unpinned coordinates.

## Proof

Set H=2t+f+1. Compare the baseline drift D0 to the two nonface witnesses on the single p-axis. The first changes that exponent by L/2. Only an order m with the full two-part 2^a can see the change. If such m also contains p, sqrt(p) belongs to Q(zeta_m) by assumption 1; every auxiliary m-character then sends p to an even exponent because its quadratic character is trivial there. Consequently even those reports cannot see the first witness. The second witness changes the p-coordinate by L/p. Only orders containing the full p-part of L can see this change. The two sets of potential detecting rows are disjoint.

The report words of a yes/no pair must differ in at least H positions: if distance <=2t+f, erase at most f discrepancies and split the remaining discrepancies between the two error patterns. Comparing each witness separately to the same baseline forces H rows in each disjoint set. Other marked or unmarked coordinates in the row cannot help, since the witnesses do not change them.

For the upper bound make H copies of the pure 2-part reading and H copies of the pure odd-part reading, at distinct selecting primes supplied by Kummer and Chebotarev as in the clean theorem. Normalize their known generators to the same abstract clocks. A yes/no pair differs in at least one of the two component reports: if both agreed with the baseline, the nonface member would violate assumption 3. Its H physical copies thus give distance at least H. This proves the claim without recovering any unneeded exponent.

## The order-12 example

Use support {2,3,5}, pins {2,3}, L=12 and strict cap B=2^12=4096. The p=3 witnesses have ratios 729 and 81. The second can only be detected by an order divisible by 3. The first can only be detected by a multiple of 4, and an order-12 report is blind because sqrt(3) is cyclotomic at 12. Thus only order 4 can detect 729. A bank with one wrong report needs six primes even to decide the face, not to decode all increments. The upper bound uses three pure order-4 and three pure order-3 reads. The clean examples at primes 101 and 13 are in the linked note; distinct selecting primes exist for each repeat by Chebotarev.

This generalizes the singleton verifier's disjoint-witness bound to overlapping prime clocks. The two witnesses compare the *same* baseline, like retaining the named Petersen partners before compression. Their arithmetic separation is not a prime-gap estimate.
