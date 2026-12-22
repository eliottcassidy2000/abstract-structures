# Nonbinary doubled-fold inverse with a bounded raw cap

Input: a named coarse word q over [0,B]. Carrier: a raw nonnegative integer tape g with range [0,C] and two-fold differences equal to doubled q (last copy truncated). Marks: the physical two raw entries of each pair, not only their difference.

Exact local obstruction: q=(B,t,B), 0<t<B, needs minimum C=B+min(t,ceil((B−t)/2)). Every pair of coarse entries fits C=B, so testing only pair consistency misses a real three-cell obstruction. Explicit lifted tapes attain both bounds.

Exact global language: retain subsets of possible raw pairs under the seam transition. Inclusion of sets respects transitions and final acceptance, so the inclusion-minimal reachable antichain is a finite certificate for arbitrary-length words. Universal caps for B=1,...,8 are 1,3,4,6,8,10,12,14. All B>=2 satisfy B+floor((B+1)/3)<=F(B)<=2B−1. Conjecture F(B)=2B−2 for B>=3 (not proved beyond 8).

[Nonbinary seam classifier and actual-prime obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/00c1822c13d4742bdb2bfbabe05c46e5a1192578/abstract-concepts/gilbreath-nonbinary-paired-zoom-seam-classifier.md) shows exact quotient dynamics are broader than the binary alphabet. [Exact cap proof and antichain replay](https://github.com/eliottcassidy2000/math/blob/34d812f1d720b093db24d15a6b3bc3420d94bb5d/research/euclid-gilbreath-nonbinary-zoom-sharp-raw-cap.md) adds the physical range cost. This concerns integer tapes, not prime adjacency or the leading wall. A prime-gap application would need independently verified raw cap and seam membership.
