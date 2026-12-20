# Generic rectangular shores need spread three half the time

For square shores, [the first-block count](https://github.com/eliottcassidy2000/abstract-structures/blob/eecef4f0226eaa369c8f4bcd4c6d15fc5d269fa5/abstract-concepts/erdos-rectangular-omission-page-spread-single-interval.md) says about one quarter of instances need spread three. The generic rectangular limit is **one half**, not one quarter. Let b,c→∞ with b/c→α irrational and choose a uniformly from 0,…,bc−1. Then the proportion with minimum spread three tends to 1/2. More generally it suffices that |h c+k b|→∞ for every fixed nonzero integer pair (h,k).

Put t=a/(bc), x=(a mod b)/b, y=(a mod c)/c. Away from phase boundaries, the two balanced omission quotas on the first shore are c t+O(1) and on the second b t+O(1). The multiplicity fractions of high quotas are x and y. Let B=a−floor(a/b)−floor(a/c). A width-two interval with lower endpoint <=B−3 excludes every low–low spine, which has at least B pages. A lower endpoint >=B forces a high row to have at least one omission per low column and two per high column, exceeding its quota away from t=1. Thus only the bands [B−2,B] and [B−1,B+1] matter.

**First band.** Its omission bounds on the four types are low–low 0, mixed [0,1], high–high [0,2]. At fixed limiting phases, the two mixed block totals, divided by bc, are (1−x)t and (1−y)t; the leftover high–high total is (x+y−1)t. The mixed capacities require t≤y and t≤x. Nonnegative leftover requires x+y≥1. The high–high upper bound follows since x+y−1≤min(x,y) and t≤min(x,y), so (x+y−1)t≤xy. Consequently the first band works away from boundaries exactly when x+y>1 and t<min(x,y).

**Second band.** Its bounds are low–low [0,1], mixed [0,2], high–high [1,3]. The high–high total w (scaled by bc) must be at least xy and at most min(x,y)t, so t≥max(x,y). Low–low has total (1−x−y)t+w and capacity (1−x)(1−y); for t<1 this forces x+y≤1. Conversely choose w=xy. The mixed totals x(t−y), y(t−x) are nonnegative and within their capacities, and low–low is within bounds. Thus the second band works away from boundaries exactly when x+y<1 and t>max(x,y).

These phase criteria are rigorous finite-limit tests: on any compact subset of a feasible open region, the indicated aggregate table (with its forced zero or forced lower block exact) remains feasible after replacing its margins by their exact rounded values, because the other relevant inequalities are strict. On compact subsets of the infeasible region a violated necessary inequality stays violated. The original integer board exists by the [aggregate interval theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/43f96cb43704991d65e511cac4ede17e908dcdf9/abstract-concepts/erdos-rectangular-page-spread-single-interval.md), which expands fractionally and rounds by integral transportation.

**Phase distribution.** Every fixed integer Fourier character of (t,x,y) averages to zero unless bc divides h0+h1 c+h2 b, by the finite geometric sum over a. Under the stated hypothesis every nontrivial character is eventually nonzero modulo bc. Thus the phases become uniform on the cube; the listed boundary planes have measure zero. The first band's limiting volume is
    2[∫_0^(1/2) x² dx + ∫_(1/2)^1 x(1−x) dx] = 1/4.
The second has equal volume by (t,x,y)↦(1−t,1−x,1−y). They are disjoint in the limit. Therefore half admit spread at most two, and the universal upper bound three identifies the other half. The square case does not satisfy phase independence because x=y exactly.

This is only about the shared #600/#1033 omission host, not a solution to either unrestricted problem.

## Exact near-square resonance: offsets 0, 1, 2, and all larger offsets

If c=b+d for a fixed integer d>=0, the limits for the fraction needing spread three are respectively

    d=0: 1/4;   d=1: 2/3;   d=2: 11/24;   d>=3: 1/2.

Thus consecutive shore sizes are *more* obstructed than generic irrational-ratio shores even though their ratios tend to 1. Three or more fixed units of separation restore the half limit exactly.

Here t and y become independent uniform coordinates by the finite character sum, and x={y+dt}. For d>=1 the boundary equalities in the phase test have measure zero in (t,y). At fixed t put u={dt}. Split according to wrap or no wrap. The y-length of the first feasible band is h(u,t)+h(1-u,t), where h(w,t)=[w−max(t,w/2)]_+=(w−t)_+−(w/2−t)_+. The second band's area is identical by (t,x,y)↦(1−t,1−x,1−y). Therefore it suffices to calculate F_d(1)−F_d(1/2), with

    F_d(c)= ∫_0^1 [(c{dt}−t)_+ + (c(1−{dt})−t)_+] dt.

For d>=1, put D=cd and split t=(j+v)/d, 0<=j<d, 0<=v<1. If D>1 the two linear positive-part integrals give

    F_d(c) = [ S(D−1)/(D−1) + S(D)/(D+1) ]/(2d²),
    S(z)=Σ_(j>=0) (z−j)_+².

Since c is 1 or 1/2, D is integral or half-integral, and in either case the finite square sum is S(D)=D(D+1)(2D+1)/6. Also S(D−1)=S(D)−D². So F_d(c)=c²/3 whenever D>1. For 0<D<=1 the first linear positive part vanishes a.e., yielding F_d(c)=D²/[2d²(D+1)]. The first-band areas are therefore 1/6 at d=1, 13/48 at d=2, and 1/4 for every d>=3. The square case follows from the preceding link, or by x=y directly in the phase conditions. Subtract twice each area from one.
