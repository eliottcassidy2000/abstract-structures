# Gilbreath: exact slack transport on the two uppermost append gaps

This extends the [gap-hole interval criterion](https://github.com/eliottcassidy2000/math/blob/ba24124deeaf2003b5f882c5ef52b248efd29595/research/gilbreath-leading-one-exact-gap-hole-criterion.md) and the [last-coordinate positive collar](https://github.com/eliottcassidy2000/math/blob/ea572a1fa954e2e4b054ada230c28089b432c8a7/research/gilbreath-pinned-prefix-exact-last-coordinate-collar.md), but does not assume actual consecutive primes choose either extremal gap.

Write the right edge of an increasing odd-top prefix anchored at 2 as q,2a_0,...,2a_(L-1),1, and define its old slack s_i=1+sum_(j>i)a_j-a_i. The next half-gap x has a hole-free passing interval from zero to U=1+sum a iff every s_i is nonnegative, by the cited criterion. Appending x generates the driver vector b by b_0=x, b_(i+1)=|b_i-a_i|, with the old terminal apex 1 used only after these drivers.

**Exact transfer.** For x=sum a+c with any c>=0, the folds are nonreflecting, so b_i=c+sum_(j>=i)a_j for i<L and b_L=c. Let s'_i=1+sum_(j>i)b_j-b_i. Then
```
s'_L=1-c
s'_i=sum_(k=i)^(L-1) s_k + (c-1)(L-i-1),  i<L.
```
Indeed sum of s_k over that suffix is L-i+sum_(j>=i)(j-i-1)a_j. Counting occurrences of each a_j in the sum over the b_j gives the same weighted sum with constant 1+c(L-i-1). The new leading apex is |2c-1|, hence among these nonreflecting integer gaps precisely c=0 and c=1 pass.

- At x=U, the slack vector becomes its suffix sums followed by zero. Thus maximal permitted appends preserve a hole-free edge indefinitely in the synthetic model. After t>=1 maximal appends, original coordinate i is sum_(j>=i) binom(t+j-i-1,j-i)s_j and all newly appended slack coordinates are zero. This follows by iterating the suffix-sum operator.
- At x=U-1, append one at the end but subtract the staircase L-i-1 from the old suffix sums. Exactly when every old suffix slack sum covers this staircase does the hole-free invariant survive. Thus preserving the leading one and preserving the full next interval are different. For a=(2,1), using x=3 gives b=(3,1,0), with slack (-1,0,1); x=4 instead gives (4,2,1), with all three slacks zero.

**Prime-only but nonconsecutive witness.** Freeze the genuine prefix 2,3,5,7,11, then use the later primes 19,29,31, skipping intervening primes. At 19 the edge is (19,8,4,2,0,1), so a=(4,2,1,0), s=(0,0,0,1) and U=8. The half-gap to 29 is 5, inside the guaranteed range. The 29 edge is (29,10,2,2,0,0,1), so the new slack at index zero is negative and half-gap 1 is now a hole. The edge at 31 is (31,2,8,6,4,4,4,3). Thus after an actual prime prefix, mere primality of every append cannot replace consecutiveness, even when the failure is at a *genuine twin-prime pair* 29,31. This is not a counterexample to Gilbreath. Independently, [genuine consecutive windows away from 2](https://github.com/eliottcassidy2000/math/blob/88348fbd687c547b76cfe71632f4f9e8fd7eb5fc/research/littlewood-gilbreath-strict-signed-prime-window-two-hole-alias.md) show a related but distinct sign/parity ambiguity.

**Replay.** Direct right-edge difference triangles check the displayed edges. The transfer identity was also checked by separate iteration on every length <=6 driver vector over {0,1,2,3,4} for c=0,1,2. The proof itself has no width cutoff.

Three historical comparisons:
- [Simplex–cuboid doubling](https://github.com/eliottcassidy2000/math/blob/4e696c02fc2433095ae27afd9e245d004376d7f5/07-reflections/simplex-cuboid-duality.md): the staircase term here is also a triangular incidence count; summing its charges gives binom(L,2), but its *suffix* inequalities, not the total, decide survival.
- [Keller depth-three point/pair saturation](https://github.com/eliottcassidy2000/math/blob/48abf9f076bf48c68a41a03f54498b392d65be9c/01-canon/theorems/THM-3542-fixed-keller-depth-three-newest-prime-residue-point-pair-saturation.md): a refined packet register is what permits a saturation certificate. Here the first moment or total edge height alone forgets precisely the slack distribution needed at U-1.
- [Paley third-slot separator](https://github.com/eliottcassidy2000/math/blob/980d001d8d39f8a72f6caedb90bbe9c2d1094610/05-knowledge/results/chanpak_fano_square_compression_20261118/THIRD_SLOT.md): a composition can preserve the lower-order target yet expose an obstruction at one additional slot; the example at 29 separates the one-append apex check from the two-append interval guarantee.

Next target: show that a genuinely consecutive append at a nonextremal x cannot make a negative suffix slack at any reachable frontier, or isolate the first viable gate. Neither the synthetic invariant nor the bounded absence of a real hole proves this.
