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
