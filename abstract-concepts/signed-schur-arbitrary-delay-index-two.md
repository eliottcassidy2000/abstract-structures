# Arbitrary delayed index-two towers are sign-sharp

The depth-two formula at 3511 extends algebraically to any delay s≥2 for an odd-order index-two prime p≡1 mod3. With M_u=p^min(u−1,s−1), the maximum negation-invariant Schur matching on the first t levels has
    2 floor((sum_{u=1}^t M_u)/3)
triples. This is a conditional-on-the-clock-parameters statement, not a claim that a prime with s≥3 exists. The extension uses two deliberately different displacement lengths rather than arbitrary adjacent absorption, which is only automatic at delay two.

In the sign quotient, every level u is a phase bank {0,…,M_u−1} with representatives 1+pa reduced modulo p^min(u,s). Multiplication by ±<2> accounts for every mod-p unit, and above the stable depth the full principal-unit kernel is contained in the doubling group. Arithmetic progression triples among phases are physical Schur triples because (1+pa)+(1+pb)=2(1+pc) whenever a+b=2c. Consecutive triples tile any unmarked run of length a multiple of three.

The marked interlevel rule is exact at *every* delay. An adjacent lower phase v can be absorbed by upper phases a,b whenever
    b−a ≡ 1+p v  (mod M_upper).
Indeed choose the displayed representatives; their difference in the upper ring is p(1+pv). If a modulus wraps, changing a representative by a multiple of the protected modulus does not change its orbit class. For the explicit construction below none of the required large-gap differences wrap.

## A universal three-level splice for s≥3

All M_u are 1 mod3. Group the levels from the bottom in triples. In each triple:
* Leave phase 0 on the bottom level, using ordinary consecutive triples elsewhere.
* On the middle level leave phases {0,1,2,3}. The pair (1,2) absorbs the bottom phase 0, leaving the middle donors 0 and 3.
* On the top level leave {0,1,2,3+3p}. Use (0,1) to absorb middle phase 0 and (2,3+3p) to absorb middle phase 3.
Every vacancy exists: the middle bank has size ≥p, and the top bank has size ≥p² because its level is at least three. The top unmarked interior run has length 3p, and the run after its last vacancy has size M_top−4−3p, both divisible by three. The middle run is likewise divisible by three. Thus the entire block is tiled.

One or two final levels each leave one phase. Since their bank sizes are 1 mod3, the number of leftovers is exactly sum(M_u) mod3, meeting the cardinality bound. At s=2 the [known adjacent-level splice](https://github.com/eliottcassidy2000/math/commit/70758240116747c150de4ae8633b11c8a782f1f4) works directly: any distinct two upper addresses can absorb the adjacent lower phase. Doubling the sign-quotient matching by its negative gives the claimed number of ordinary triples. The immediate-growth case remains different because there is only one sign class per level, so no upper pair exists.

## Complementary branch p≡2 mod3

The same exact formula holds throughout this branch. Before stabilization the bank sizes alternate 1,2 modulo three. Tile each adjacent (1,2) pair by leaving phase 0 on the lower bank and 0,1 on the upper bank; the upper pair absorbs the lower singleton. If the available prefix stops with an unmatched 1-bank, it leaves one phase as required.

If the stable M is 1 mod3 (s odd), the entire unstable prefix has even length and the remaining stable levels use the three-level splice above. If the stable M is 2 mod3 (s even), pair the final unstable 1-bank with the first stable 2-bank, then use the following triple of stable 2-banks:
* Leave phases 0 and 1 at the bottom.
* Leave phases 0,1,2,3,p+2 in the middle. Use (2,3) and (1,p+2) to take the two lower phases 0 and 1 (their differences are 1 and 1+p). This leaves middle phase 0.
* Leave phases 0,1 at the top to take middle phase 0.
All the unmarked runs tile in consecutive triples. In the middle, the internal run has length p−2 and the last run has length M−p−3; both are multiples of three. At even s≥4 the bank is large enough. At s=2 the arbitrary-distinct-pair rule permits five consecutive middle vacancies instead. Each such block is fully packed. A remainder of one stable 2-bank leaves two phases; a remainder of two stable 2-banks leaves one phase after the upper pair 0,1 absorbs the first of the lower bank's 0,1. These match the global remainder.

Since an odd-order index-two prime is not 3, the two branches together prove the exact signed optimum for every such prime with delay s≥2. In the immediate-growth case s=1 the zero signed optimum is a genuine discontinuity.
