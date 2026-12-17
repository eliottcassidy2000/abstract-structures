# A split-prime cutoff for near-minimum alternating Gilbreath openings

The [prime-rank quarter-wheel estimate](https://github.com/eliottcassidy2000/math/blob/83493d2628ff259dd797c0ad3efb7990d599cbe3/research/gilbreath-near-minimum-quarter-wheel-prime-anchor-bound.md) bounds how frequently these openings can occur. The following pointwise estimate instead bounds **how long any one of them can be**. It is restricted to the strict alternating, increasing-magnitude opening gate.

For any fixed C≥0 and ε>0, an actual consecutive-prime opening at a prime in [X,2X] with N gaps and span at most 5N²/4+CN must have
```
N ≪_{C,ε} X^(1/4+ε).
```
This bound is unconditional but its constant may be ineffective. Under ERH, the same hypotheses give **N ≪_C (log X)²**. No preliminary upper bound on N is needed. Neither conclusion implies any general bound on Gilbreath rows or proves the leading wall.

## 1. Turn one quadratic phase into a forced composite

On any uninterrupted regular sequence from the [5/4 stability theorem](https://github.com/eliottcassidy2000/math/blob/82891b8307812dade97341368229a98aa596153b/research/gilbreath-opening-gate-five-fourths-span-stability.md), the low half-gap falls by 1 and the high half-gap rises by 2 at each transition. Thus, regardless of orientation, the pair boundaries from a marked anchor a are
```
F(j) = a + (2s−1)j + j²,     s = L+H.
D = (2s−1)²−4a ≡ 5 (mod 8).
```
Write D=d u² for signed squarefree d. The congruence gives d≡5 mod 8, so d is the fundamental discriminant of a nontrivial quadratic field and 2 is inert. For any prime p splitting in Q(√d), p is odd and D is a square mod p, possibly zero if p divides u. The quadratic therefore has a root mod p. If all 2p boundary values at j=0,1,…,2p−1 existed, choose that residue in p≤j≤2p−1. There F(j)>p, so it is composite. Thus the run has fewer than 2p boundaries. The same argument works for a ramified odd prime dividing D, if it is smaller.

By [Pollack's least-split-prime theorem](https://www.pollack-math.net/research.html), the length bound is O_ε((1+|D|)^(1/4+ε)), since |d|≤|D|. [Bach–Sorenson on ERH](https://digitalcommons.butler.edu/facsch_papers/1121/) gives O(log²(2+|D|)) instead. The late-residue choice is important: a modular zero at j=0 could merely be the chosen value p itself.

## 2. Price the forced breaks

Put q=floor(N/2) and
```
T = S − N(N+1) − (q−1)(q−2).
```
This is nonnegative by the stability inequality. On the middle third of the pair indices, each positive low-skip or reduced edge cost contributes Ω(N) to T. The number of such breaks is O(T/N). Between breaks any non-cycle zero-cost transitions are a bounded transient prefix, because the corresponding finite graph has one directed cycle per orientation and no other cycle. Hence the whole middle third lies in O(1+T/N) uninterrupted regular runs, apart from O(1+T/N) exceptional positions.

If S≤2N², at every middle-third pair we have L≤H≪N: a positive fraction of all later high half-gaps are at least H and the total span is O(N²). Every intermediate prime anchor a is O(X+N²). Thus every quadratic discriminant in these runs is O(X+N²), even when N is much larger than √X. Define
```
R(U) = U^(1/4+ε) unconditionally,   log²(2+U) under ERH.
```
Counting the middle-third positions by the run-length bound gives, with the respective constants,
```
N ≪ (1+T/N) R(X+N²).
```
Equivalently, **T+N ≫ N²/R(X+N²)**. This excess estimate also holds for S>2N² after adjusting the constant, since T is then Ω(N²) for large N.

For near minimizers T=O_C(N), giving N≪_C R(X+N²). In the unconditional case choose 0<ε<1/4. If N²>X, this inequality gives N≪N^(1/2+2ε), which only permits bounded N. Otherwise directly substitute N²≤X. The ERH case is the same with log²(N) in place of the sublinear power. This gives the stated N bounds and avoids a circular restriction on N before picking the witness prime.

## Three archive crosswalks

- [Bang–Zsigmondy exceptional crossings](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md#bangzsigmondy-exceptional-crossings): a small prime witness ends a run, but here we need a *splitting* prime, not a primitive divisor.
- [Marked elliptic Frobenius](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md#elliptic-frobenius-versus-a-marked-finite-read): keep the field and its precise Frobenius read separate. The field here is the squarefree quadratic core of D, not an elliptic curve attached to the tape.
- [Multiplication-table target masks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md#multiplication-table-target-masks): a modular zero is a composite certificate only above the candidate factor. Choosing a late representative is the analogue of checking the carry and the integer boundary.
