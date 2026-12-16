# Gilbreath's wall from two rows of pooled overlaps

## Exact local decoder

Set `(Da)_i=|a_{i+1}-a_i|` and `m_i(a)=min(a_i,a_{i+1})`. For an integer wall triple `a=(1,x,y,…)` with `x,y≥0` even, keep only the two overlap marks
```
U=m_1(a)   =min(x,y),
V=m_0(Da)  =min(|1-x|,|x-y|).
```
Then `(Da)_0=1` **iff** `U≤2 and V≤1`. If `x≤2`, the assertions follow directly. If `x≥4`, either `y≥4` and `U≥4`, or `y≤2` and both arguments of `V` are at least two.

Stronger: the only candidates for `x` are `U` and `V+max(1,U)`. If `x=U`, this is the first branch. Otherwise `y=U<x` and `x≥2`, so `V=x−max(1,U)`. The first branch has `V=min(|1−U|,y−U)` with nonnegative even `y−U`. The second requires `V+max(1,U)` even and strictly larger than `U`. Thus the entire two-point-fiber locus is:
- `(U,V)=(0,1)`, yielding `x=0 or 2` (same wall height);
- even `U≥4` and even `2≤V≤U−2`, yielding `x=U or U+V` (both fail the wall). Here the two realizations exchange `x,y`.

Either row's *entire* overlap deck alone fails. Extend with zeros after `(1,2,0)` and `(1,4,0)` for identical current overlap decks. Extend `(1,2,2)` and `(1,4,4)` constantly by their last value for identical next-row overlap decks (all zero). In all cases the next wall is 1 versus 3. Exhaustive replay on all 10,201 pairs of even entries between 0 and 200 checked the decoder and two-branch classification; the argument has no range cap.

## Pooling without a single-edge query

For a site interval `[i,j]`, let `R(i,j)=∑_{k=i}^{j−1}m_k(a)`. With mass, variation and endpoint corrections it is exactly
```
2R(i,j)=2∑_{k=i}^j a_k−∑_{k=i}^{j−1}|a_{k+1}−a_k|−a_i−a_j.
```
Read each needed edge by two staggered wide intervals: `U=R_a(1,b)−R_a(2,b)` and `V=R_Da(0,c)−R_Da(1,c)`. The cutoffs need not agree across rows. Within a row, each permitted interval is an edge of a graph on prefix indices and is a difference of prefix potentials. A marked edge overlap is recovered by a signed path precisely when its two adjacent prefix indices are joined. This is necessary for recovery for *arbitrary nonnegative edge profiles*: add a small distinct constant to each disconnected component's potentials about a strictly increasing baseline. The profiles stay positive and every interval reading stays unchanged. Necessity in the smaller nonlinear difference-row class does not follow from this linear argument.

## Consecutive primes: exactly what is still missing

After the first prime-difference row, the suffix after the odd wall is even forever. The first failure of the leading-one assertion is therefore equivalent to the first preceding wall triple with `U≥4 or V≥2`. This is a reformulation, not a bound.

The [large-integer modular-zero construction](https://github.com/eliottcassidy2000/math/blob/14e3c421caa26b61d0015b6b8097e38ad0f550fa/research/gilbreath-modular-zero-runs-with-large-integer-cells.md), extending the [growing-modulus cluster construction](https://github.com/eliottcassidy2000/math/blob/33b398c93bff38bfb6b9bed6ff975c76c696e580/research/weil-gilbreath-growing-modulus-short-cluster-zero-runs.md), yields a specific obstruction to using only modular interior overlaps. At each guaranteed depth, if fewer than `ηw` of the `w` half-gap cells are below `MB`, fewer than `2ηw` of the `w−1` overlap edges can be below `MB`. Every overlap is nevertheless zero modulo `M`, as are all interval pools. This is a consequence of the stated consecutive-prime construction and remains strictly interior. The missing argument is an anchored inequality at the two marked edges; interior modular coldness does not supply it.

## Archive connections

- [Local update/global read](https://github.com/eliottcassidy2000/abstract-structures/blob/e07d08db7815b36ced34083f4ab8e01bea4f64ba/concepts/local-update-global-read/archive-notes.md) warns against promoting a local cellular calculation to a global wall; [joint probes](https://github.com/eliottcassidy2000/abstract-structures/blob/e07d08db7815b36ced34083f4ab8e01bea4f64ba/concepts/shared-witness-multiscale-probes/archive-notes.md) motivate keeping both reads on the same registered adjacent rows.
- [Associahedral operad archive](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/04-computation/operad_species_23.py): prefix differences add along concatenation, so signed interval paths are insensitive to parenthesization, including the pentagon. This is a scalar closure statement, not associativity of absolute differencing.
- [Lonely-runner persistence barcode](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/07-reflections/lrc14-lonely-profile-persistence-barcode-codex-s179.md): like safe bars, threshold masks `1[m_i≥h]` keep their boundary marks. Layer-cake reconstructs each pooled overlap; the wall decision needs just height four in one row and height two in the next.
- [Ultrametric Dickman cover](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/05-knowledge/results/slack_seminar_dickman_ultrametric_cover_tree_compression_20261211.md): its cluster-tree compression suggests storing a spanning forest of each interval-probe graph. Path addition reconstructs all exact reports; the off-tree cycle sums are then precisely the consistency checks, rather than additional degrees of freedom.
