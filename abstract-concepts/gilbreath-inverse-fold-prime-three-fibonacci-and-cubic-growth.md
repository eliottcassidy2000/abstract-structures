# Inverse absolute differences under the prime-3 wheel

**Proved for finite tapes, with unrestricted positive seed heights.** The wheel gives sharp exponential losses after either one or two folds, even allowing arbitrary signs. This is not a cap on the surviving tape length and does not prove realization by consecutive primes.

Inputs: [cap-five raw wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/43e9404e50ca04b7dff302190f9409a6e078d6f4/abstract-concepts/gilbreath-cap-five-boundary-fiber-mod-three-wheel.md), [monotone plateaus and the sign-changing bypass](https://github.com/eliottcassidy2000/math/blob/9f3e7f3071f512338295e2401ee5ee7ab85709e7/research/gilbreath-positive-depth-plateaus-leading-lucas-wheel.md), [inverse collar Fibonacci language](https://github.com/eliottcassidy2000/math/blob/0651e20c0bdcf7ca82c76fa05a8d10340e30a4a1/research/gilbreath-collar-one-record-fibonacci-full-safe-sets.md). This last language counts safe-input sets; our new one counts signed preimages of a **fixed** observed fold.

## Forward wheel bookkeeping

Write g for raw positive half-gaps, d for their first absolute differences, and e for the second absolute differences. Scaled prime positions are residues r modulo 3 in units of half the actual position: r advances by the next half-gap. Fix omission of residue 0, so r lies in {1,2}. With g read at the current position, the state is (g mod 3,r). Simultaneously negating both coordinates identifies the six states in three pairs:
```
a: g=0                 (either r)
b: g=r≠0
c: g=−r≠0
```
For backward counting of continuations let a,b,c also denote the entries of a column. The one-layer unsigned matrices operate by
```
A(a,b,c)=(c,a,a+c)       when the next d is nonzero mod 3;
B(a,b,c)=(a,c,0)         when the next d is zero mod 3.
```
A has one edge per viable sign. For a positive d divisible by 3 use 2B, since the two signs have the same residual destination but different integer heights. For d=0 use B. Fixing the starting half-gap and scaled starting prime residue yields a sharp upper count for wheel-valid sign words; actual integer positivity can only cut it down.

## One inverse fold: sharp Fibonacci ceiling

In a fixed d-row with m entries nonzero modulo 3 and s positive entries divisible by 3, the number of wheel-valid integer lifts per fixed initial state is at most
```
2^s F_(m+2),          F_0=0, F_1=1.
```
For the normalized product, begin at (1,1,1) and read right to left. If a,c are bounded by F_(j+1),F_(j+2) and all entries by F_(j+2), B preserves the bounds. A replaces a,c by c,a+c and increases j by one. Starting in c on a row with all d nonzero mod 3 attains F_(m+2), by the exact Fibonacci update. The positive divisible entries can be appended at the raw far left and avoid any loss if the starting state is a, or the general bound can be used without asserting attainment for every prescribed placement. Taking the initial gap larger than the sum of prescribed differences ensures all counted branches stay positive.

In particular mixed insertions of positive multiples of 3 can add their full independent binary multiplicity, but they cannot boost the active Fibonacci factor.

## Two inverse folds: a cubic rate independent of the prescribed row

Suppose **every entry of the fixed second-difference row e is positive and nonzero mod 3**. Fix two initial half-gaps and the initial scaled residue, and classify the extra state d mod 3 into d=0 and d≠0. On continuations the two nonzero classes have equal weights by induction: either one has one next sign making d zero and one keeping it nonzero, and a zero class has two next signs making it nonzero. For an upper bound overcount zeros in the first difference by allowing the two sign labels separately. On two columns x_0,x_1 in the (a,b,c) ordering, one joint inverse step acts as
```
(x_0,x_1) ↦ (2 A x_1, 2 B x_0+A x_1).
```
Possible intermediate negativity is ignored for the upper bound. The only recurrent strongly connected block in this six-state transfer, in order (0,a),(1,a),(1,c), is
```
C = [0 0 2;
     2 0 1;
     0 1 1].
```
All other states leave the transient region within two steps (or have no surviving step). Thus the sharp exponential base is the Perron root λ=2.241896563… of
```
λ³−λ²−λ−4=0.
```
This replaces the unrestricted four choices per entry by an exact exponential count. For every fixed finite e of length m satisfying the hypothesis, choose initial d positive, divisible by 3, and greater than the sum of e. Then every intermediate d is positive. Make both starting gaps divisible by 3, with initial signed difference d, and large enough that even the maximal later total decrease in g cannot reach zero. The initial state is (0,a), so this upper model is exact: each sequence of distinct sign choices gives a distinct full raw tape. Start at scaled residue 1. The exact numbers from (0,a) are 1,2,4,10,22,48,110,246,548,… at m=0,1,…, independent of the actual prescribed nonzero classes of e. They obey N_(m+3)=N_(m+2)+N_(m+1)+4N_m from the characteristic polynomial of C. Direct integer enumeration for alternating e=1,2,4,5,1,… agrees through m=8.

If a second-row plateau is instead divisible by 3, choose both initial gaps divisible by 3: all residues of all intermediate gaps stay zero and all four signs survive at each step, with large seeds. Thus the nonzero-residue hypothesis is decisive. The proof does not control fixed small seeds, all wheels jointly, or actual consecutive primes. The next question is whether a prescribed residue schedule or another wheel combines with this inverse tree without increasing the state space beyond a useful bound.
