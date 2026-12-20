# Near-winning finite CRT banks also have a cube-scale exclusion window

Combine [Euler's quantitative score slack](https://github.com/eliottcassidy2000/math/blob/211d1f0ab97e2151493d093036f432b555626965/research/euler-gilbreath-crt-quantitative-stability-roster.md) with [Shannon's two-prime cube propagation](https://github.com/eliottcassidy2000/math/blob/3cbceb9af7289b5b5e926522932ab15f25aa194f/research/shannon-gilbreath-crt-cube-scale-effective-roster.md). Use their same astronomical cutoff Q and let the finite bank have mass at least X*−δ. If it contains shifted prime P>Q, then any next selected shifted prime P' satisfies
```
P' ≥ min(P^(4/3)/8192, 1/√(192δ)).
```
(The δ-dependent term is infinity at zero.) In particular the full cube-scale exclusion to P^(4/3)/8192 holds for audited P at least up to (8192/√(192δ))^(3/4), with strict interior endpoints. This is a nonlinear spacing law at resolution δ, not just the factor-four separation. The factor-four statement can be stronger once the precision ceiling dominates, so both can be retained.

Indeed if P' lies strictly below both quantities, write x=1/P, y=1/P', r=y/x. Then y²/12>16δ, so by Euler's argument every alternative prime weight w between x+31y/32 and x+y must already be selected. At the same time r>8192 P^(−1/3), so the forced interval has width at least 64P^(2/3) in shifted prime coordinates. Two successive cube intervals supply two selected weights, as in Shannon's proof. These are at shifted primes strictly below P, so their smaller weight is at least x≥y: the quantitative slack criterion still holds. Their exchange forces the same fixed-width seed interval as for exact optimizers.

Now apply the decreasing log-interval propagation. All subsequent exchange inputs are below P, so every step still gains more than 16δ if a required mark is absent. The filled intervals reach the same reciprocal mass inventory >1, which contradicts the finite bank's budget. Nothing in this propagation assumes an infinite tail or a comparison between two branches of the roster.

This bounds the spacing of marks in the fixed-carrier CRT optimization, not gaps between consecutive primes. It neither decides exact roster ties nor makes the entrance threshold Q practical.
