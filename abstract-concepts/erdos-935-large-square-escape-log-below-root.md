# The Pareto law returns a logarithmic distance below square-root width

Combine the [small-width escape law](https://github.com/eliottcassidy2000/math/blob/54ff30efd6b7f1b541a217eb5084636ef10eea6e/research/erdos935-growing-width-factorial-skeleton-rare-square-escape.md) with the [square-root strip method](https://github.com/eliottcassidy2000/abstract-structures/blob/a1ada7569ca2a415219e8a950b13100a5aef1e73/abstract-concepts/erdos-935-square-escape-critical-root-width.md), independently obtained by [Turing](https://github.com/eliottcassidy2000/math/blob/51fb7edeb5ef0ad2924d374fdef6a69dcdb011f2/research/erdos935-square-root-window-escape-law.md). Let T=N/k². If T tends to infinity but T≤(log k)^(1−ε) for a fixed ε>0, the original Pareto law holds again:
```
Pr(escape) ∼ 1/log k,
Pr(p/k>t, j/k∈[a,b) | escape) → (b−a)/t .
```
Here n is uniform on [N,2N), p>k escapes when p² divides one site, and typically the escape is unique and exactly a square. This covers k=o(√N) down to the scale √N/(log N)^(1/2−δ), for every fixed δ>0; it does not fill the entire gap above the quarter-power range.

## Uniform strip sieve

First restrict primes to k<p,q≤Ak with A fixed. If the start intervals overlap, there are multipliers u,v between constant multiples of T, and |u p²−v q²|≤k. Thus |p−αq|≪_A 1/T, with α=√(v/u) bounded above and below by fixed positive constants. There are O_A(1) offsets in p=⌊αq⌋+j. For u=v the intervals of distinct primes are disjoint. For irrational α the integer |v h²−u m²|≥1, taking m nearest hα, gives ||hα||≫_A 1/(T h). In a prescribed pair of residue classes mod d, the rotation argument used for fixed c has count M/d²+O_A(1+√(MT/d)) on an interval of length M comparable to k, by Erdős–Turán cutoff of order √(M/(dT)). One can take q in [1,Ak] for an upper bound. The density for divisibility of the product in modulus d is still ν(d)/d² with ν(p)=2p−1. The sieve error is at most a factor √T worse than in the fixed-multiplier proof, and remains power-saving with level k^(1/20). The ordinary Selberg upper-bound sieve thus gives O_A(k/log²k) for each irrational strip.

For rational α=a/b in lowest terms, a,b=O_A(√T), and bp−aq takes only O_A(1) possible values since b/T=O_A(1). For a nonzero line label h, the two affine forms in its integer parameter have two distinct roots at every prime not dividing abh. Applying the same upper sieve over an interval of length O_A(k), the primes dividing abh cost at most the Euler factor ∏_(p|abh)(1−1/p)^(−2) ≪_A (log(2T))²; the bound follows even by including all primes up to a fixed power of T. The zero line has no large distinct primes. No small prime values of either actual form are counted, as p,q>k. The error for the rational sieve is polynomial in level, since the congruence error per class is at most one.

Summing over O_A(T²) multiplier pairs and charging at most k starts per overlap, the second moment off the diagonal is
```
O_A(T (log(2T))² / log² k)=o(1/log k).
```

## Finish

On k<p≤Ak the first moment is (1−1/A+o(1))/log k, by k available classes modulo p² and an O(k/N) error per prime. A prescribed marked rectangle uses (b−a)k+O(1) classes and primes tk<p≤Ak. The same overlap bound gives the corresponding asymptotics. Beyond Ak the first moment is O(1/(A log k))+O(k/(√N log N)); its second error is o(1/log k) since T→∞. Let A→∞. As k³>3N in this range, no escaping cube is possible. This is a typical-start result; no assertion about the pointwise Erdős upper questions follows.
