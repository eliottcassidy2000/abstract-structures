# Actual prime half-gap prefixes need an unbounded number of shifted Pascal masks

**Unconditional.** Write q_i for the odd primes in increasing order, c_i=(q_i−1)/2 mod 2, and h_i=(q_(i+1)−q_i)/2. For every fixed initial rank and fixed s>=0, the minimum number of shifted Pascal masks needed to represent a prefix of the parity row of D^s h tends to infinity with its length. Here D is adjacent absolute difference and a shifted mask is

    W(k,u)(i) = binom(i−u,k) mod 2,   k>=0, u an arbitrary integer.

This even rules out the larger class allowing arbitrary shifts and no nesting requirement. It does not assume that transitions between residue classes have positive density. It says nothing by itself about a height cap along a moving path or about the first entry of the prime-2 wall.

This is the fixed-origin complement to [Erdős's empirical-mixture proof](https://github.com/eliottcassidy2000/math/blob/a3b9a87e7c28350dc38a853918d33e5fd1fc98f2/research/erdos-gilbreath-fixed-cap-empirical-periodic-mixtures.md): arbitrary moving windows can have several limiting periodic components, but a single *infinite* tape with uniformly bounded whole-prefix complexity has just one periodic backbone, uniformly in the starting location of the test interval.

## Fixed prefixes have one periodic backbone

Suppose every arbitrarily long prefix of an infinite binary word belongs to the XOR of at most R finite shifted masks. Pad each representation to R with zero lanes and take a subsequence. For each nonzero lane its mask addresses k and shifts u converge bitwise to K,U in Z₂; all lane output bits converge pointwise by a further diagonal subsequence. Labels can be fixed arbitrarily before extracting these subsequences. If zero-padding occurs infinitely often in a particular lane, choose it identically zero on the subsequence or choose that lane never padded.

Let g be one pointwise lane limit. Its value can be 1 only when the bits of i−U include those of K. If K has infinitely many ones, choose any m capturing at least t of them. In every interval of length L, the proportion passing just those low constraints is at most 2^(−t)+2^m/L, uniformly in the interval's starting point. Thus this lane is supported on a set of zero upper Banach density: the maximal proportion in a length-L interval tends to zero.

If K is finite, g on a tail is either the usual periodic finite mask or identically zero. To see why, take any two indices i<j passing its low constraints. If U is an ordinary integer, restrict to i,j>=U; if U is not an ordinary integer, no restriction is needed. Choose m above the highest bit of K so that i−U and j−U reduced modulo 2^m do not wrap between i and j. For ordinary U on the chosen tail this holds for large m. Otherwise both the residue of i−U and its distance from the top of the dyadic block tend to infinity, since its bits are neither eventually zero nor eventually one. For every sufficiently late approximating mask the two shifted indices have the same higher digits past m, and both pass the identical low constraints. Their outputs coincide no matter what higher mask bits are escaping. This proves the claim. All finite lanes give one periodic dyadic word on a common tail; all infinite lanes and the finite initial part are a uniform-density-zero error.

This backbone is unique, since two different periodic words cannot differ on a set of zero upper Banach density.

## Recover prime colors before applying Shiu

Write Δ=I+S over F₂, where S is the forward shift. Then h mod 2=Δc, and (D^s h) mod 2=Δ^(s+1)c. Pascal's identity gives ΔW(k+1,u)=W(k,u), including for negative shifted indices via the integer binomial identity. If a prefix of Δ^d c had at most R masks for d=s+1, take the d-fold discrete primitive by raising each k by d. The difference between this primitive and c on the corresponding longer prefix belongs to ker(Δ^d). The d masks W(0,0),...,W(d−1,0) span this kernel there: the first d evaluations form the triangular Pascal matrix and the rest are uniquely fixed by the order-d recurrence. Thus c would have at most R+d masks on arbitrarily long prefixes.

By [Shiu's theorem on strings of congruent primes](https://doi.org/10.1112/S0024610799007863), the tape c contains arbitrarily long intervals of zeros and arbitrarily long intervals of ones, at arbitrarily late indices. Approximating it by a single periodic word with uniform-density-zero error forces that periodic word to be all zero from the first family, and all one from the second. Contradiction. Since the minimum mask count cannot decrease as prefixes lengthen, it tends to infinity, without a claimed growth rate.

The same proof applies to a fixed rank decimation c_(a+Pi) for P>=1 and to every fixed finite difference of such a decimation: Shiu strings still supply both constant colors. This is an obstruction to fixed-origin binary shortcuts, not a proof of any integer height estimate or of Gilbreath's conjecture.

## Archive bridges

* [Shannon's marked Shiu samples](https://github.com/eliottcassidy2000/math/blob/c2d36cf6f155c0d6910fce19dc70e0803f2a6984/research/shannon_gilbreath_shiu_vertical_dyadic_impulses_20261213.md): preserves the prime color as the primitive of the difference read. The earlier result proves nonperiodicity of certain vertical samples; the obstruction here is uniform upper-Banach approximation, stronger than mere nonperiodicity for the spatial prefixes in scope.
* [October folded modular Fourier and Fibonacci route memory](https://github.com/eliottcassidy2000/math/blob/c2d36cf6f155c0d6910fce19dc70e0803f2a6984/05-knowledge/results/modular_fourier_zeckendorf_routes_20261003.md): a folded measurement can discard the marked original. Here the inverse Pascal primitive is the step that distinguishes the two Shiu colors hidden by the zero half-gap runs.
* [Aliquot-20 phase tomography](https://github.com/eliottcassidy2000/math/blob/c2d36cf6f155c0d6910fce19dc70e0803f2a6984/05-knowledge/results/aliquot20_phase_tomography_20261209/README.md): losing one phase mode is different from losing the entire underlying trajectory. For the d-fold difference here the missing information is exactly d initial values, too small to evade the obstruction.
