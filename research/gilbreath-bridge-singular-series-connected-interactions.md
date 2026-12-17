# Four synchronized bridge ports and connected singular-series factors

Extend the [two-port construction](https://github.com/eliottcassidy2000/math/blob/f3734e54f861117791423861a91f87e2888d1065/research/gauss-gilbreath-synchronized-two-port-boost-bounded-interaction.md) using the same [prime packet](https://github.com/eliottcassidy2000/math/blob/0745aa2a872758f534d4da12be9681e4ae4c4a7a/research/gilbreath-optional-bridge-unbounded-singular-series-boost.md). There is an admissible Gilbreath bridge family with **four** add-one singular-series ratios simultaneously unbounded. The joint four-port ratio divided by the product of the four individual ratios always lies in [3/32,1]. The pure four-way ratio, after removing every lower-order interaction, lies in [27/32,1]. These are uniform bounds, not claims that these lower endpoints are attained. This concerns local densities, not actual prime occurrences or the leading Gilbreath wall.

## Marks and common collision packet

Take q=2^s≥16 and the half-gap windows (1,2,q+6,6,8) and (1,2,6,q+6,8) from the two-port construction. Keep their marks and first positive drops at depths 3 and 4; changing the bridge doesn't enter either five-gap triangle. Increase the bridge length from 11 to 13, so the mandatory bank becomes
```
B={0,1,3,q+9,q+15,q+23,q+36,q+37,q+39,q+45,2q+51,2q+59}.
U={q+27,q+32,q+33,q+35}.
```
Use physical offsets 2·15015 times these half-offsets. All offsets coincide at primes through 13, and at primes at least 17 even the full augmented tuple has only 16 marks, so it is admissible. At any packet prime on which q≡−32, the four ports collide, respectively, with the mandatory marks 2q+59, 0, 1, 3. They remain four distinct residues. The known positive-density packet consists of primes p>13 with ord_p(2)=8b_p, b_p odd. For each finite set of packet primes take an odd multiple L of all the b_p and use s=5+4L. Then all four single-port factors gain (1−1/p)^−1 at each selected prime. Outside the selected primes the noncollision factors still have a uniform positive product because the marked bank has bounded size and the loss is O(p^-2). The reciprocal prime sum on the packet diverges, so all four marginal ratios grow without bound together.

## What the Möbius read retains

Write R(S)=singular series(B∪S)/singular series(B), understood at the physical scaling. At each prime use D=p−ν_p(B) and let a(S) count the distinct new residues occupied by S. The local factor is (1−1/p)^(-|S|)(1−a(S)/D). For r=|T|≥2 define the connected log read
```
K(T)=sum over S⊆T of (−1)^(r−|S|) log R(S).
```
If any mark of T is already occupied by B modulo p, the local read vanishes by pairing S with the same set toggling that mark. Otherwise let k be the number of distinct residues of T. Grouping S by which of the k residue blocks it meets gives the local value
```
(−1)^(r−k) Δ^k [log(1−j/D)] at j=0,
```
where Δ is the forward unit difference. Indeed the sum of the inclusion–exclusion coefficients over nonempty subsets of a block of size m has magnitude one, with sign (−1)^(m−1) after reducing to one occupied block. The connected read is therefore negative when all residues are distinct, but an active collision can reverse its sign. For distinct active residues its magnitude is (k−1)! times the integral of (D−t₁−…−t_k)^(-k) over the unit k-cube. In particular its size is O_k(D^-k), not just the second-order tail from pairwise ratios.

In this family the head through 13 has no active ports, and all ports are pairwise distinct at every p≥17, since no port difference has a prime divisor above 7. If t ports are active, the joint-to-singles local factor is (1−t/D)/(1−1/D)^t. This decreases in t and increases in D. The four-way connected factor is 1 unless all four are active; then it too increases in D, by the integral formula. Since D≥p−12≥5, lower bound the products by taking every integer D≥5, not just the prime-indexed denominators, with all four active. The resulting products telescope:
```
∏_(D≥5) (D−4)D^3/(D−1)^4 = 3/32,
∏_(D≥5) (D−4)(D−2)^6 D / [(D−3)^4(D−1)^4] = 27/32.
```
The bounds are strictly positive. In particular R(U) is unbounded along the same sequence of packets as the single-site ratios. For any fixed four-port subfamily with bounded-size banks and no head collision among the new residues beyond a fixed prime, truncating the pure four-way log read at P has uniform O(P^-3) error, by comparison with the integer sum. This is a pure interaction certificate: it removes the first-order terms that can grow without bound.

Three archive moves:
* [Thue–Morse safe followers and Mahler sources](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/05-knowledge/results/mahler_thue_morse_source_exclusion_20261019/THUE_MORSE_SCALAR_MAHLER_EXTENSION.md): a uniform local safety check need not give integral entry. Likewise, no amount of accuracy in the local product witnesses a prime realization.
* [The radian versus full-circle flower clock](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/07-reflections/lrc14-pi-unital-flower-ledger-codex.md): normalize before comparing. The add-one first-order normalizer disappears from the connected read; keeping it would measure a different scale.
* [Pollock’s triangularly spaced defect pairs](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/05-knowledge/hypotheses/HYP-2491-pollock-tetrahedral-defect-pair-descent.md): a joint defect is indexed by the displacement, not merely by two separate counts. Here the actual port displacements locate the only primes capable of merging optional residues.
