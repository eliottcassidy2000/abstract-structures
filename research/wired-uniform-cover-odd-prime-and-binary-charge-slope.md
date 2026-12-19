# Exact finite cover-excess bound at higher binary capacities

**Result.** In the universal-filler exact-cover gadget with capacity P=2^h≥8, sets of size k=P−1, universe of size kq, and cover excess s=τ−q, the worst possible *minimum binary loss* is exactly
```
(P/2-1)s + max(0, floor(s/2)-1).
```
In particular capacity eight has envelope 3s+max(0,floor(s/2)-1), including odd s. At odd prime powers the envelope is exactly ((P−1)/(p−1))s at every finite s. This is not a claim about arbitrary wired transport, a VOA realization, or an open Erdős problem.

This uses [Cauchy's corrected fixed-placement formula](https://github.com/eliottcassidy2000/math/blob/410c52f16efaea74463a8bd6b758b2d226a23d06/research/cauchy-wired-smith-exact-cover-load-law.md), the [closed slopes and two-spine examples](https://github.com/eliottcassidy2000/math/blob/e9fe2f6a6df21611a4b71d13016a8f1f7a876594/research/erdos-moonshine-prime-power-loss-coefficient-closed-form.md), and the separate [capacity-four finite excess](https://github.com/eliottcassidy2000/math/blob/c4499379c5044a0a6e96ec2703e040b1b325872d/research/littlewood-wired-exact-cover-sharp-finite-excess.md). The new part is the universal finite subtraction at higher binary powers, with a matching odd-excess witness.

## Binary upper bound

Choose a minimum cover. Assign each element to some incident selected row. Every selected row has a private element relative to the cover (otherwise it could be removed), so it stays occupied under every such assignment. Write w_i=k-i_i for the defect of row i receiving i_i elements. Then sum w_i=ks. The charge at denomination D is the positive part of
```
(P/D)s - sum_i floor((w_i+1)/D).
```
At D=2 this is max(0,(s-O)/2), where O is the number of odd defects. The higher charges collectively are at most (P/2-1)s. This proves the bound for s=0,1. Let s≥2. If a higher denomination loses at least one from its ceiling, the ordinary bound O≥s mod 2 suffices. Otherwise the denomination-four charge is exactly at its ceiling, forcing every w_i≤2. We may also assume O=s mod 2, since two additional odd defects already save one.

Draw an arc from the assigned row of every element to each other selected row containing it, labeled by that element. Row i has w_i incoming arcs: one for each unassigned element in its row. There are ks arcs. Transferring one element along an arc between two even-defect rows creates two odd defects. No higher charge can increase: the receiving row's defect goes from 2 to 1, leaving all its higher floors zero, and the donor's defect increases. Initially all defects are at most two, so in the binary capacities considered the donor still stays occupied. The D=2 charge saves one. This handles even s (all defects initially even) and the odd case when an even-to-even arc exists.

For odd s without such an arc, there is one odd row, of defect one, and every arc touches it. Only one arc points into it. Each even row receiving any other arcs receives exactly two, with distinct element labels, both from the odd row. Since ks>3 there are at least two such even recipients. Pick distinct labels into two distinct recipients and transfer both from the odd row. The old odd row changes defect 1→3; each recipient changes 2→1. The number of odd defects goes from one to three; no higher floor sum decreases. This gives the same saving and proves the upper bound.

## Sharp finite witnesses

For positive even s use m=(ks+2)/2 pages, all with k−2 private names plus the same two shared names. For odd s use m=(ks+3)/2 pages, with the same pattern except that one page has only one of the shared names and k−1 private names. Then in both cases the ground set has k(m−s) names, so q=m−s. All pages are compulsory. Every assignment has defects at most two, so all higher charges reach their ceilings. Before assigning the two shared names, the odd count of the defects is zero (even s) or one (odd s). Sending them to distinct ordinary pages is allowed and raises that count by exactly two; no allocation can raise it by more. This attains the bound, including s=1. At s=0 take disjoint sets. For odd p the general ceiling sum is ((P−1)/(p−1))s. The one-shared-name book with m=ks+1 pages, all having k−1 private names, has q=m−s and only defects 0 or 1. Every floor is zero at every D≥3, so this attains the ceiling at every integer s.

Independent arithmetic audit: 1476 placement/parameter checks on these finite witnesses, with binary P=8 through 128, several odd prime powers, and s=1 through 36. The upper bound uses the transfer proof, not the census.

## Archive cross-checks

- [Tournament Betti seesaw notes](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md), an explicitly unfinished argument: absence of a local witness has to be checked at chain level, not inferred from a coarse invariant. Here retaining the element labels of the transfer arcs is what makes the two moves legitimate.
- [Lonely Runner mediant candidates](https://github.com/eliottcassidy2000/math/blob/91ff3a3252b29f2139e7fee647cb1ef607476964/07-reflections/the-mediant-crux-is-a-prime-composite-dichotomy-macmini-S27.md): distinguish observed or asymptotic targets from which finite parameters a construction actually realizes. The odd-excess exceptional page supplies the previously missing finite witness; no runner hypothesis is used.
- [Mobile tournament triangle](https://github.com/eliottcassidy2000/math/blob/9f9bac37c83c839cb5fd3fe2220991232a87b2b2/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/PROOF.md): one root-deletion scalar can stay constant while the triangle position changes. Here the total defect ks stays fixed while rearranging the same named elements changes exactly the low denomination.
