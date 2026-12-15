# Pascal pair min-sum: exact reliability of consecutive suffixes

**Source cards.** [Tie rank versus lattice volume](gilbreath-tie-rank-and-selection-cone-volume.md), [arbitrary-width Pascal rank](https://github.com/eliottcassidy2000/math/blob/0ed2b5ed3347ff9f05561c7032e9440f90c7ec74/research/gilbreath_terminal_tie_pascal_exact_rank_all_suffix_widths_20261215.md) and [weighted reliability for marked offsets](https://github.com/eliottcassidy2000/each-problem/blob/700d15607c29b39ac514ae693a0f84d12c129c0a/gilbreath/terminal-ties-pascal-weighted-error-decoder.md). The last source gives exact distance for antitone weights on arbitrary offset sets. Here **consecutive** offsets 0,...,r−1 give an exact answer for **arbitrary** multiplicities, and a linear-time minimum-cost decoder.

**Carrier:** the Boolean Pascal evaluation of an unknown suffix mod two. **Mark:** which observation belongs to which depth residue. **Move:** pair residues by the highest bit. **Invariant:** costs add over literal report slots, even when multiple slots read the same residue. Zero-copy residues are allowed.

## Exact recursions

Let S=2H be a power of two no smaller than the number r of unknown labels. Lucas gives `f=(g,g+h)` written over F₂ in lower/upper halves. For r≤H, h=0 and g is the shorter width-r word. For r>H the low polynomial g has all H monomials and ranges over *every* H-bit vector; h ranges over the length-H code of width r−H. These two independent choices are what allow exact local minimization.

Use per-residue costs a_i(0),a_i(1), e.g. counts of conflicting reports given the bit; put both costs zero for a missing observation. For r≤H add the paired cost functions and decode once at length H. For r>H, decode h once from folded costs
`a'_i(b)=min_(z=0,1)[a_i(z)+a_(i+H)(z XOR b)]`.
Then independently recover each g_i by an argmin at the decoded h_i and output (g,g+h). Width zero permits only the all-zero word; length one is direct. This attains the global minimum, for arbitrary costs, in O(S) work after the costs are loaded. Recover the label bits from the decoded word by the inverse Boolean zeta transform in O(S log S), then bit-lift to modulo 2^k by subtracting lower bits in the original supplied signed equations. A row with a non-integral divided residual may be discarded; it cannot be a good row.

For min distance with weights w, define D_0=∞; at S=1 and r=1 use w_0. Otherwise let a,b be the two halves of the weight vector. Then:
```
r <= H: D_r(w) = D_r(a+b)
r  > H: D_r(w) = min( min_i(a_i+b_i), D_(r-H)(pointwise min(a,b)) )
```
For the second line a nonzero word with h=0 uses at least one full pair; for h nonzero choose the cheapest point in each unequal pair and zero elsewhere. The original integer signed rows have the same exact modular distance at every precision 2^k, by examining the lowest nonzero bit for the lower bound and multiplying a minimum binary word's label coefficients by 2^(k−1) for the upper bound. Thus the usual uniform guarantee against t arbitrary faults plus u erasures is exactly 2t+u<D_r, counting all depth copies. This sharpness concerns the modular observation system, not the positivity or sign chamber of a competing prime tape.

## Replay result

Distance and minimum-cost output checked against exhaustive words in 1,600 deterministic instances of lengths through eight, with arbitrary varying multiplicities and costs. At the linked prime **71,387**, from literal counts at the 1,024 depth residues, distances at suffix widths 511,512,768,1000,1022,1023,1024 are **6,3,2,1,1,1,0**. Largest widths guaranteed for 0,1,2,3,4 corrupted reports and no erasures: **1,023; 767; 511; 479; 255**. Reproduce by generating the edge with the linked rank replay, tallying every zero at its depth residue instead of storing a Boolean, and applying the display. This certifies what the actual supplied tie reports can reconstruct; it does not predict ties, test the next wall, or rule out competing labels outside the supplied observation model.
