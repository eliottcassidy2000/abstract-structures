# The exact raw-read cost of a noisy zero test is a multicover

**Carrier.** A finite set of binary words containing a marked candidate. XOR the candidate into every query and call it zero. Let \(\mathcal H\) be the nonempty supports of the remaining words. Decide zero versus any rival using individual coordinate reads; repeated reads are allowed and may disagree. There are at most \(t\) wrong answers and at most \(e\) flagged erasures, globally across the entire run. No trusted parity queries are supplied.

For \(d>0\), write
\[
 C_d=\min\left\{\sum_i c_i:\ c_i\in\mathbb Z_{\ge0},\ \sum_{i\in H}c_i\ge d\quad(H\in\mathcal H)\right\}.
\]
If there is a rival at all, the exact worst-case adaptive and fixed-bank costs are
\[
 A(t,e)=C_{t+1}+t+e,\qquad F(t,e)=C_{2t+e+1}.
\]
Only inclusion-minimal supports matter. The uniform statement includes shared supports and does not require disjoint certificates or a linear space of masks.

## Proof

For feedback, fix an optimal \(C_{t+1}\) multicover. Visit each coordinate until it has supplied its allotted number of zero answers, or reject as soon as \(t+1\) ones have been read anywhere. At quota completion, every rival disagrees with at least \(t+1\) observed zeros, so accept. Before the decision there are at most \(t\) ones not counted toward quotas and at most \(e\) erasures. If the rejecting one is needed, at least one quota read still remains, so the same total bound holds.

For the lower bound, follow the all-zero path of an arbitrary correct tree through its final query. Its length \(N\) is at least \(C_{t+1}\), since otherwise some rival still has at most \(t\) mismatches. Stop just before query \(N\) and select a rival still compatible with that prefix. For the next \(e\) reads, report flagged erasures. For the next \(t\) reads, answer truthfully for this rival. Both zero and the rival remain possible: the zero word has spent at most \(t\) lies in the suffix, and the rival has spent at most \(t\) in the prefix. Thus the strategy cannot stop before query \(N+e+t\), regardless of its detours.

For fixed reads, the Hamming distance of a rival from zero is its read multiplicity. Any distance at most \(2t+e\) can be made ambiguous by erasing up to \(e\) differences and splitting the remaining differences into at most \(t\) for each explanation. A larger distance prevents ambiguity. This proves the second formula.

## Explicit prime-lane case

If every minimal support is a pair and every pair occurs, then
\[
 C_{2k}=kn,\qquad C_{2k+1}=kn+n-1
\]
on \(n\) lanes. Indeed, the two smallest multiplicities must sum to at least \(d\); all other \(n-2\) entries are at least the second smallest, hence at least \(\lceil d/2\rceil\). The assignments \(k,\ldots,k\) and \(k,k+1,\ldots,k+1\) attain the bounds respectively. More generally, if the minimal supports are all \(s\)-subsets, then \(C_d=d+(n-s)\lceil d/s\rceil\) by the same sorted-weight argument, with the first \(s\) weights made as equal as possible.

The [balanced consecutive-prime endpoint census](https://github.com/eliottcassidy2000/math/blob/c25c1ec738db25554b2d6182246e2257476f1469/research/erdos-gilbreath-balanced-two-panel-rank-residue-saturation.md) exhibits all 128 even words on eight lanes in every tested joint phase, and parity rules out odd words in that model. Hence with no erasures the adaptive/fixed budgets are \(7/7,9/15,17/23,19/31\) for \(t=0,1,2,3\). One erasure changes the two-lie costs to \(18/24\). These are raw observation budgets under a specified endpoint promise, not Proth–Gilbreath leading-wall bounds.

For singleton supports, \(C_d=nd\), giving the [singleton lane law](https://github.com/eliottcassidy2000/abstract-structures/blob/a25058f3dd87dc7b93adab9fc7798762eb52149b/abstract-concepts/gilbreath-noisy-rank-marked-lane-zero-test.md). The [elliptic interval candidate verifier](https://github.com/eliottcassidy2000/math/blob/68ff72e5fb3fc9da77b5aef65c8ce52a831af1a3/research/elliptic-optimum-adaptive-candidate-verification-all-errors.md) is another specialization, with its known disjoint witnesses. The [one-lie balanced case](https://github.com/eliottcassidy2000/abstract-structures/blob/0e55fd602e2b829f8ebb8278f68c27a8fd76b485/abstract-concepts/gilbreath-balanced-lane-one-lie-rereads.md) can use the even-parity structure to choose different reads; a single optimal multicover already attains its worst-case cost.

The mark is a **specified candidate**, not the unknown word itself. Identifying a word, testing membership in a class with several accepted words, limiting physical read copies, or adding trusted parity queries are different problems.
