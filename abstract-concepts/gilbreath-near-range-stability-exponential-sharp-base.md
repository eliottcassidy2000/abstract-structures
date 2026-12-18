# Near-range Gilbreath stability has exponential base two

For depth d≥1, take a word x_0,…,x_d, minimum m, maximum M, range R=M−m, and apex A under adjacent absolute differences. Put δ=R−A. Then
```
max_i dist(x_i,{m,M}) ≤ 2^(d−1) δ.
```
The [previous backward estimate](https://github.com/eliottcassidy2000/abstract-structures/blob/56df89f365e5720438a36bd6eaadfad96e16016d/abstract-concepts/gilbreath-near-range-clustered-prime-gap-sieve.md) has factor (d+1)!. The exponential base of the new bound is optimal: at every d≥3 the best factor is at least binom(d−1,floor((d−1)/2)). The constant is not claimed sharp at a fixed depth.

## Follow one marked high path

Translate the first row to [0,R], without changing the apex. All rows are in [0,R]. Set E(u)=min(u,R−u). For adjacent cells u,v in that interval,
```
E(u) ≤ E(v)+E(|u−v|).
```
Indeed, for |u−v|≤R/2 this is the unit Lipschitz bound for E. Otherwise both E(u) and E(v) are at most R−|u−v|: the smaller entry is at most that number, and the larger is at least |u−v|.

Start at the apex and descend one complete path of high entries: if the marked child at index a has value ≥R−δ, its two parents at a and a+1 both have E≤δ, and at least one is ≥R−δ. Mark the larger parent and continue. The mark may change from one side to the other but its value stays high. When estimating any entry to the right of those two parents, start at parent a+1 and accumulate the inequality across the intervening edges. The extra contributions are E of children at indices j=a+1,…,i−1, which all lie strictly right of the marked child a. Inductively a right-of-mark entry at index i≥1 has E≤2^(i−1)δ: both marked parents start with E≤δ, and the additional sum is bounded by δ Σ_(j=1)^(i−1) 2^(j−1)=(2^(i−1)−1)δ. Reflection gives the same estimate on the left using distance from the right edge instead of index from the left. This one-sided accumulation is why multiplying the entire row length at every stage is unnecessary. It uses no assumption that δ is already small.

## Sharp exponential obstruction from a Pascal staircase

Let j=floor((d−1)/2)≥1, let C=binom(d−1,j), and choose an integer R>2C+2. Take
```
x=(R, f_0, f_1,…, f_(d−1)),     f_i=binom(i,j).
```
The minimum is zero and the maximum is R. Each row consists of one large leading value followed by the ordinary forward differences of the f row, since these differences are nonnegative Pascal staircases. At depth s the first entry of that tail is binom(0,j−s) with the usual out-of-range zero convention. Thus the large leading track loses exactly one unit over all d folds, at s=j, and the apex is R−1. The last original entry has E=C. The ratio grows as 2^d divided by a factor of order sqrt(d), so no bound with exponential base smaller than 2 can hold in general.

The upper inequality was also checked directly on all 2,015,532 words of lengths 2 through 8 over {0,…,5}. The lower family requires a growing height range; the low-alphabet checks are not evidence for a uniform factor two.

## Scope

The factorial tolerance in the [clustered prime-gap recipe](https://github.com/eliottcassidy2000/abstract-structures/blob/56df89f365e5720438a36bd6eaadfad96e16016d/abstract-concepts/gilbreath-near-range-clustered-prime-gap-sieve.md) can be replaced by this explicit exponential tolerance. This does not in itself make that sieve uniform when d grows, or show that a putative first bad wall cell lies near its local range. The Pascal lower family is an abstract integer word, not a run of consecutive prime gaps. It is a stability calculation alongside the [exact two-height renewal clock](https://github.com/eliottcassidy2000/abstract-structures/blob/9a08a1634546cbbc2ab5d9f7789250a4dacad9b7/abstract-concepts/gilbreath-full-range-run-dyadic-renewal-and-prime-alphabet.md), not a proof of Gilbreath.

## Exact constant: the central Pascal coefficient

For every d≥2 the *best* constant is actually C_d=binom(d−1,floor((d−1)/2)). The depth-one best constant is zero. The staircase above proves the lower bound for d≥3; (R,0,1) with R≥2 proves it for d=2.

For the upper bound keep the same backward marked high path but spend its deficit only once. Number reverse steps 0,…,d−1. If the old marked height is R−H and the larger parent has height R−H', the smaller parent has height H−H', exactly. Thus H does not increase. Consider the vector v of endpoint-error bounds strictly to the right of the mark, in order of distance. Start with the empty vector. If the mark moves to its left parent (step L), the new entries are H−H' plus the strict prefix sums of the old vector; the length increases by one. If the mark moves to its right parent (step R), they are H' plus the inclusive prefix sums of the old vector; the length is unchanged. These statements are upper bounds using the adjacent-cell inequality above. Their new entries are nonnegative and nondecreasing. It suffices to bound the last entry, and use reflection for the other side; the mark itself has error at most δ.

All these updates are linear with nonnegative coefficients in the successive spends H−H' and the amount unspent at the end. Their sum is δ. Hence bound the last entry for a **unit** supplied at the apex, either spent all at one step or never spent. If it is spent at an L step, it contributes a unit constant at that step; each R step strictly before the spend also contributes a unit constant. Spending at R, or keeping the unit unspent, has only the preceding R injections and no L injection.

For completeness, encode a right vector by F(z)=Σ_(k≥1)v_k z^(k−1), truncating at its current length. A step L multiplies its old part by z/(1−z), a step R by 1/(1−z); a unit constant injection adds 1/(1−z). Truncation does not affect any coefficient currently in range, even after later updates: L increases length while inserting a factor z, and R keeps the length. Let N=d−1 and let l_j be the number of L steps before the (j+1)-st R step, indexing the R injections from j=0. At the final right endpoint, an R injection contributes binom(N−1−j,l_j−1), by extracting the coefficient after the remaining L shifts. A spend on L after r preceding R steps contributes binom(N−r,l), where l is the number of previous L steps at the spend. The l_j and l are nondecreasing. Binomials with negative lower index count as zero. When there are no entries on the right there is nothing to bound.

The remaining bound is a monotone Pascal inequality. Let U(N,k)=max_(m≥k) binom(N,m), taking binomials outside the row to be zero. For 0≤l≤N and N≥1,
```
binom(N−1,l−1)+U(N−1,l) ≤ U(N,l).
```
Choose a maximizing index m for the second term: the upper middle index of row N−1 if it is at least l, and l otherwise. In the first case binom(N−1,l−1)≤binom(N−1,m−1) by the rise to the middle; the second case is equality of these two terms. Pascal then gives the displayed bound. Since U decreases in k, successive R injections pay for their binomial contribution by decreasing this reserve, starting at U(N,0). A terminal L spend asks for at most the remaining U(N−r,l); if absent there is no further charge. Rows with upper index zero have no subsequent positive contribution from an R injection (an R injection at the last step has no L step left to supply a new right site; its displayed binomial with upper −1 is taken as zero only when there is no existing right site). More explicitly, when r=N and an R occurs last, all previous steps were R, so the right vector is empty throughout. Thus the last nonempty right entry is at most U(N,0)=C_d. Multiplying by δ and reflecting proves the exact universal constant.

The monotone prefix-sum bound was checked for every left/right path and every spend time through depth 12, including the unspent case. Its maximum agreed with the central coefficient at every depth (at depth one this relaxed prefix bound is one).
