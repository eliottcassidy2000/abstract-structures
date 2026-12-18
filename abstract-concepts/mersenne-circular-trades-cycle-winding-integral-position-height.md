# Cyclic repair classes versus physical placement
[Proof and replay](https://github.com/eliottcassidy2000/math/blob/cb8828cef6da736d0c71725dca1caef2e78b436b/research/fermat-mersenne-unrooted-trades-cycle-winding-and-integral-height.md).

On the rainbow Mersenne clock N=2^m−1 (odd m), cap swaps at 2^(2h)−1. At every proper cap, the forbidden exponent graph contains the consecutive cycle. Lift physical starts p_i along that cycle and record floor((p_b−p_a)/N) on forbidden pairs. This is a canonical gauge for the cycle circulations of the acyclic orientations. Source/sink flips and swaps of incomparable elements give completeness on cyclic orders.

The physical position register χ=Σ 2^i p_i/N mod N is integral, invariant under allowed swaps, and shifts by t on translation t. The full invariant is (W,χ), so each cyclic component has exactly N disjoint physical lifts. At the penultimate cap there are N(m−1) components of Eulerian sizes A(m−1,k−1). All translations and cyclic orders connect at the maximal cap. This is a precise example of a cohomological quotient requiring a separate integral height, not a proof of an absolute shtuka or Collatz descent.

Related independent work: Littlewood unmarked seam holonomy f18a2fa7, Erdős physical repair cover ba3ce61c; this entry adds the explicit canonical position register and complete cycle gauge for all caps.
