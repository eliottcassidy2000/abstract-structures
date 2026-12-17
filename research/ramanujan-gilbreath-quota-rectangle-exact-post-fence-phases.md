# Exact post-fence phases for the quota rectangle

Keep the full physical chart of the [rectangular prime fence](https://github.com/eliottcassidy2000/math/blob/dedd216775c2209df4d567c742abf09a7e251570/research/gilbreath-quota-rectangular-prime-fence.md): P repeated row positions, e≥2 within-row positions, low half-gap a, period d=ea+b, trailing run of T=eQ low gaps, and the exceptional initial pulse. For an odd prime p with p=P+B and e≤B<p/2, the exact admissible starting phases when d is a unit can be found by a short interval test. In the first post-fence band B=e+h with 1≤h≤e−2 and B≤T, a nonzero ratio a/d can survive **only** at a/d=−1, and its exact number of phases is
$
K - \mathbf 1_{2\le h,\ h-1\le K},\qquad K=\min(h,\max(0,p-T-1)).
$
For example e=4, Q=16, P=65, p=71 gives T=64 and B=6. Among unit ratios just −1 works, and its unique missing residue in the normalized position chart is 2. Thus there is just one possible starting phase for that ratio. This is a local congruence calculation, not a prime realization.

## Exact interval test

Normalize half-offsets by d and write c=a/d. The repeated rectangle is the set j+ic with −P+1≤j≤0 and 0≤i≤e−1. Its complement consists exactly of residues z with z,z−c,…,z−(e−1)c all in I=[1,B]. Because B<p/2, the difference of any two representatives inside I lies in (−p/2,p/2). Consequently every step of this progression has the same *integer* signed representative c₀, not just the same residue. If c₀>0 the possible z form [1+(e−1)c₀,B]; if c₀<0 they form [1,B+(e−1)c₀]. Empty intervals mean the prime already divides d or a in any literal lift. In particular |c₀|≤1+floor((B−e)/(e−1)) is necessary for a nonzero ratio.

From that interval delete the following normalized residues:
* 0,c,…,Tc from the trailing low run;
* B+ic for 1≤i≤e−1 from the initial partial row;
* B−1+ec from the extra pulse, since b/d=1−ec.

What remains is exactly the allowed location of the forbidden residue of the initial prime (using the unique affine conversion between starting prime and normalized offsets). No independent local choices were counted twice. In the case c=0, the rectangle and initial row and pulse cover P+2 successive residues; the count is p−P−2 if positive, and zero otherwise. If d=0 and a≠0, the chart instead reduces to the trailing progression, with p−min(p,T+1) phases; if both vanish there are p−1 phases.

## The band next to the fence

Here the only nonzero candidates are c=±1. For c=1 the possible interval lies entirely inside [0,T], killing it. For c=−1 the initial interval is [1,h+1]. The partial row removes h+1; the tail removes all positive residues ≥p−T if T≤p−1 and all residues otherwise; the single initial pulse additionally removes h−1 when that is positive and remains. This proves the formula. At h=0 both ratios fail, recovering the unit-ratio boundary at p=P+e.

An exhaustive independent residue replay matched the interval formula on 1,370,328 cases with prime p≤83, e≤14, B<p/2, and several trailing lengths for each e,p.
