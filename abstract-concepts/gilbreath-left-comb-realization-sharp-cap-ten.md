# A realizability gap for left-wall odd synchronization

The [free-drive synchronization theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/e99faf07d2b96d1af10d0b35c360cdf4f732cdab/abstract-concepts/gilbreath-odd-path-sharp-synchronization-cap-and-prime-audit.md) allows arbitrary even siblings 0,2,…,2b. Here the unknown odd height is at the very left of the input and the siblings must come from **one actual even suffix, all of whose input heights are bounded by 2b**. This is a realizability constraint beyond the free theorem. At b=5 there is a sharp one-unit loss in the largest initial odd index after seven or more folds.

Write input odd heights as 1+2x, and divide the even suffix and its sibling heights by 2. A fixed leftmost odd path is driven by the left boundary k_0,k_1,… of that scaled suffix. Its maps are f_k(x)=max(x−k,k−x−1). For b=5 the largest interval [0,h] synchronized to zero in s folds by a realizable left suffix is
```
h=2^s−1        for 0≤s≤3,
h=5s−8         for 4≤s≤6,
h=5s−9         for s≥7.
```
Thus the cap on the even suffix is ten, and the first gap from the free bound is at s=7: actual h=26 versus free h=27. This is for a straight left-wall ancestry, not for a path that changes direction at interior columns.

## Why the free optimum can fail to be a true suffix

In general put q=ceil(log₂ b), A=2^(q−1), and s=t+q with t≥1. The free-optimal drive is forced to be t copies of b followed by A,A/2,…,1. Indeed when the capacity grows by b, the first map must use k=b: its upper endpoint is at least h−k, and it reaches zero for the relevant h. In the remaining exact doubling stages, a full interval of size 2^j can be folded into a length-2^(j−1) interval only by cutting at its midpoint, i.e. k=2^(j−1). In particular there is no alternative drive achieving the free optimum if this word fails physical realizability.

In the scaled suffix, t leading b outputs force the first t inputs to be b,0,…,0. Every leaf in the cone of a b-height apex has to be 0 or b, and Pascal inversion on that extreme prefix takes the all-one boundary to a single one at its first site. The following input u has to be b−A to make the next wall value A. If v is the input after u, put g_u(z)=|u−z|. After t−1 folds the three-cell row from this prefix is (b,u,g_u^(t−1)(v)): inside the zero corridor the two right coordinates advance by the same g_u rule. The next wall value after A is therefore |A−g_u^t(v)|. To produce A/2, the iterate must be A/2 or 3A/2. But g_u^t([0,b])=[0,max(u,b−tu)]. Thus if 0<u<A/2, the free optimum is impossible as soon as
```
t > floor((b−A/2)/u).
```
For b=5, A=4,u=1, this is exactly t≥4. No inspection of later suffix entries is needed for the obstruction.

## Attainment at cap ten

For s≤3 the usual descending dyadic suffix works. For s=4,5,6 use the following scaled suffixes; they give the free-optimal boundary:
```
(5,1,3,0)
(5,0,1,4,0)
(5,0,0,1,5,1)
```
For any t≥4, take (5,0^(t−1),2,1,v) where v is t mod 2. After t−1 folds the four-cell row is (5,2,1,g_1^(t−1)(v)). This follows by keeping the two interior values 2 and 1 fixed along the zero corridor: 2 survives against a left zero and |2−1|=1 on the right; the final bit takes a g_1 step. The boundary is therefore t copies of 5, then (3,2,1). The three terminal maps synchronize [0,6], and prepending t maximal drives expands it to [0,5t+6]. This is exactly one less than the free optimum and so is sharp. Re-read unscaled even heights by multiplying the suffix by two; the synchronized odd input ends at height 1.

The gap is caused by a shared zero corridor restricting two successive sibling reads, even though both read values separately lie inside the allowed cap. It is a synthetic realization theorem, not a statement about which sibling words occur in actual prime gaps.
