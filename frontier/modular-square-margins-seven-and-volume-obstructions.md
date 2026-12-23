# Modular square margins: exact threshold at 7 and a boundary volume census

For square binary matrices with prescribed row and column sums modulo p, and matching residue totals, the minimum universal side at modulus 7 is **12**. This follows from the complete census below and the [previous lower bound and monotonicity](https://github.com/eliottcassidy2000/math/commit/42aab3ad879c1eedef0e50479ca30c831a6f1b0a). No claim is made for all p.

| modulus | side | compatible unordered histogram pairs | failures |
| --- | --- | --- | --- |
| 5 | 8 | 24,750 | 0 |
| 7 | 11 | 10,946,572 | 20 |
| 7 | 12 | 24,625,146 | 0 |

Histograms suffice because arbitrary row and column relabeling preserves feasibility. At n<2p, a residue r has either one margin r or two margins r,r+p. With a given total, upgrade the smallest eligible r first. If an upgrade is at a larger s while r<s is not upgraded, exchanging upgrades replaces (r,s+p) by (r+p,s), a mean-preserving contraction, since s−r<p. The resulting lift is majorized by any other lift of the same total. Apply this on both sides: Gale–Ryser becomes weakly easier under either contraction (row prefix sums decrease, and sums of the concave functions min(k,c_j) increase).

Reproducible census pseudocode:
```
for every weak composition h of n into p parts:
    H = sorted residue list from h
    a = sum(H)
    for k = 0 .. number of entries r in H with r+p <= n:
        margins = H with its first k entries increased by p
        save (a+kp, descending prefix sums, sums of min(j, margin))
    place h in its a mod p bucket
for every unordered pair in each bucket, including the diagonal:
    accept iff some common a+kp satisfies all Gale–Ryser prefix cuts
```

## Exact general count of volume-only failures at n=2p−3

Two compatible shores may not even have a common allowable total. Call the shore with larger minimum the high shore and the other the low shore. The high minimum has the form n(p−1)−D, where D sums nonnegative deficits from p−1. The low maximum has form n(p−2)+E: a residue p−2 contributes zero above p−2, p−1 contributes one, and a smaller residue r contributes r+2. These excess labels are a bijection from the residue alphabet to 0,…,p−1. Thus the high minimum exceeds the low maximum iff n−D−E>0, and compatibility forces this positive difference to be a multiple of p. Since n=2p−3, it must equal p, i.e. D+E=p−3. Conversely every such pair gives a compatible volume obstruction. The ordering of shores is uniquely forced. The positive deficits and excesses are independent partitions because neither their heights nor lengths can hit the ambient bounds.

Consequently the number of unordered volume-only obstruction pairs is
```
[z^(p−3)] ∏_(j≥1)(1−z^j)^(-2).
```
At p=7 it gives 20, so no extra cut obstructions exist at side 11. At p=5 it gives 5, whereas the preceding census found 7 failures at side 7; two genuinely require cuts. Do not infer from modulus 7 that the common-volume condition is universally sufficient at the lower side.

## Archive connections
* The [two Ferrers staircases](https://github.com/eliottcassidy2000/math/blob/1786196304e980e9b3a54ea8e2ddfb3f3b659aae/05-knowledge/results/cauchy_zeckendorf_wrap_global_odd_noise_and_fixed_cycle_ferrers_20261212.md) distinguish two ways defects reach a wall. Here they are independent high-deficit and low-excess partitions, and no parity filter is needed because the total itself moves.
* The [Erdős 600 integral block lift](https://github.com/eliottcassidy2000/math/blob/ee4d0153384a763ba152193eb99353103aeab0ab/research/erdos600-balanced-block-lift-total-unimodularity-boundary.md) is another setting where integer realization is separate from compatibility.
* The [Ferrers guard law](https://github.com/eliottcassidy2000/math/commit/1232127b30cf8626665f257aa3e3cf8dd59c4f7f) also reduces a global test to a staircase budget, but its deletion model is different.
