# The terminal last-hole skyline composes without unfolding the edge

Use the [all-cap last-hole skyline](https://github.com/eliottcassidy2000/abstract-structures/blob/58adb9b78ab1ce8547322527645b1fb56875bc86/abstract-concepts/gilbreath-all-terminal-caps-last-hole-exact-skyline.md). For an edge word U let S_U be its total height, and let R_U list the strict positive records of a_i−sum_(j>i)a_j in right-to-left order, each recorded as (excess, suffix sum). Then the complete skyline for concatenated gates UV is recoverable from the two skylines, without their underlying words:
```
S_UV = S_U+S_V.
R_UV = R_V followed by (e−S_V, s+S_V) for records (e,s) in R_U
       whose shifted excess e−S_V exceeds max(0,last excess of R_V).
```
The rule retains the qualifying U-records in their existing order. It also covers empty records by taking the maximum to be zero. In particular the family is a composable exact state of O(log²(S+2)) bits, not merely a query-specific compressed output.

Proof: scan V first, unchanged. All suffix sums at positions in U increase by the same S_V and all their excesses decrease by that amount. An old U nonrecord can never become a strict positive record: it was either nonpositive, or dominated by an old value farther to its right. The common shift preserves both obstructions. The qualifying U records are checked against the already established V maximum, after which strictly increasing order guarantees each remains a record. Associativity is inherited from concatenation, or follows by noting that every added suffix shifts all earlier excesses by its total and applies the corresponding threshold clipping. Thus a Mac Lane rebracketing changes no last-hole information.

**Suffix absorption.** If the maximum recorded excess in U is at most S_V plus the maximum recorded excess in V (zero when empty), no U record survives. A suffix can therefore erase all detailed upstream last-hole data while still retaining its total height contribution. This is an exact criterion, and does not mean terminal values for arbitrary appends or the old full crossing skyline are preserved.

The operation concatenates *supplied gate blocks*. It does not regenerate the next edge from the last-hole state and is not a closure theorem for successive prime gaps.
