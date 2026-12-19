# Rule 126 forbids four equally spaced live rows at a dyadic lag; prime-gap parity does not

Continue the [stationary pair calculation](https://github.com/eliottcassidy2000/math/blob/79f84529acdebfafe0b6e638fc47f8ceb882d3a4/research/fermat-rule126-stationary-dyadic-time-overlap.md) and the [named Pascal address card](https://github.com/eliottcassidy2000/abstract-structures/blob/8c39cec99eb4e3df363de6ea1c0de8b97237b75e/abstract-concepts/two-dyadic-holes-moving-pascal-address.md). In its K=2^m half-panel, count joint live cells at one fixed x, summed over x and first offset d. For lag h=2^k, the triple offset pattern (d,d+h,d+2h) has exact count

    (3^(m-1)-1)/2                k=0,
    3^(m-2)-3^(k-1)              1<=k<=m-2,
    0                            1<=k and k>=m-1.

No four offsets d,d+h,d+2h,d+3h are jointly live. These statements refer to cells within one aligned reset panel (not across panel boundaries).

## Carry proof

Unfold to 0<=x<2K: x=d+2q+e with e=0,1 and disjoint bits of d,q. For each additional offset jh, the new address pair is (d+jh,q-b_j), where b_j=floor((jh+1-e)/2). At each bit with base pair (D,Q) in {00,01,10}, and carries and borrows (c_j,u_j), form A_j=D+bit(jh)+c_j and V_j=Q-bit(b_j)-u_j. Reject simultaneous odd outputs in any pair, else update (floor(A_j/2),[V_j<0]); initialize and end at all zero. Reflecting x to 2K-1-x preserves each row, so the folded count averages the two e counts.

For positive k, the first k-1 bits give a factor 3^(k-1). The remaining marked bits are exactly k=1 shifted down, with (jh,b_j)=(2j,j). For k=0 use (j,floor((j+1-e)/2)). Here are the unscaled outgoing multisets after all marked bits, starting at zero. States are written as c_1 u_1 c_2 u_2 (and two more digits for a fourth observation); multiplicities are listed separately.

| visits | lag base | e | marked bits | survivors |
|---|---|---|---|---|
| 3 | 1 | 0 | 2 | 0000,0010 |
| 3 | 1 | 1 | 2 | 0000,0011 |
| 3 | 2 | either | 3 | 0000 twice,0010,0011 |
| 4 | 1 | either | 2 | none |
| 4 | 2 | either | 3 | none |

For a reader to regenerate the whole table, apply the displayed rule to each of the 3^2 or 3^3 choices of base pairs. With no further marked bits, 0000 gives three copies of itself; either nonzero surviving state gives one copy of itself, one of 0000, and one rejection. Therefore from initial multiplicities z at zero and w nonzero, after n further bits the zero count is z·3^n+w(3^n−1)/2. This gives both formulas. When T=d+2h is unavailable the count is zero; for m=1,k=0 this also agrees with the first formula. Using direct Rule 126 updates independently, both counts and four-visit exclusion agreed in all 55 dyadic choices through m=10.

## Exact limit of the Gilbreath transfer

For binary half-prime-gap data g, forward unsigned differences agree mod 2 with D=I+S, S the one-step shift. As D^h=I+S^h for dyadic h, the four leading parity values at successive h-spaced depths are the 4x4 Pascal transform of the marked top bits (g_i,g_(i+h),g_(i+2h),g_(i+3h)). All four are 1 exactly when those bits are (1,0,0,0); this follows directly by triangular elimination. The single-seed exclusion therefore fails on superposed inputs.

It fails already on genuine consecutive primes. With h=1, the window (197,199,211,223,227) has half gaps (1,6,6,2) and exactly the required parities. With h=2 take (3,5,7,11,13,17,19,23) with half gaps (1,1,2,1,2,1,2), whose even-indexed subword is (1,2,2,2). A sieve through 1e5 found four contacts also for h=4,8,16,32 starting at primes 431,347,47,241 respectively. These are parity contacts at marked interior columns away from the conjecture’s prime-2 edge, not counterexamples to Gilbreath. They rule out importing the singleton four-contact exclusion once actual prime gaps supply the inputs. No Rule 30 claim.

## Archive draws

- [April tournament Burnside bucket DP](https://github.com/eliottcassidy2000/math/blob/f5b9c05fb952335b32d78706784f83bef0835dc9/04-computation/a000568_dp_pruned_s25.py): sum multiplicities of histories that land at one state, not just count the states. Here the two copies at 0000 in the even three-contact branch are decisive.
- [June Goldbach/polygonal/Zeckendorf representation comparison](https://github.com/eliottcassidy2000/math/blob/fb7b1886d04a683b5015ecc77a1ba45655cc3a4e/07-reflections/goldbach-polygonal-zeckendorf-s501.md): one canonical sparse representation is more restrictive than a sum of admissible representations. The parity atom 1000 supplies an explicit failure of the single-impulse rule on actual multiple-input folds.
- [October Legendre friezes and four-Pfaffians](https://github.com/eliottcassidy2000/math/blob/096df1601dbeb58f09e5453c0204d38eb822a64b/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): recovers a missed four-label obstruction after recording marked signs. Here four named offsets expose a relation not decided by the separate pair survival counts; there is no identified map to a tournament.
