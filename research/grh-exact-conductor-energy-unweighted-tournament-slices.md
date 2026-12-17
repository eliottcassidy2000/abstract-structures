# Isolate one exact conductor before reading the unweighted triangle deficit

Combine the [single registered Fourier board](https://github.com/eliottcassidy2000/abstract-structures/blob/30a2fbbb238b54c89405f748f6c0eb985769e3f4/research/grh-prime-power-ray-single-registered-tournament-board.md) with the [unweighted score-switch compiler](https://github.com/eliottcassidy2000/math/blob/7490ff944f4592eba1b9e9e81e79e71325f9249f/research/dirichlet-grh-one-unweighted-tournament-triangle-deficit.md). One can remove the total-energy detector's loss of conductor information without introducing complex edge weights. The price is a distinct board per exact conductor and a known integer scale.

Fix a top modulus Q and an integer vector d on G=(Z/QZ)^×, such as the aligned prime-count errors of the unweighted construction. For each divisor e of Q let d_e be the sum of d over the unit fibers modulo e. In particular, build all d_e from this **same top tape**: if starting from ordinary prime counts at lower moduli, remove the primes dividing Q first and carry the top centering along the fibers. No independently rounded lower centering is used here.

Let A_e be the averaging operator along each unit fiber at level e, pulled back to G. It is the orthogonal projector onto the characters factoring through e. Indeed averaging a character over the reduction kernel gives it back if trivial on that kernel, and gives zero otherwise. Therefore
```
P_c = Σ_(e|c) μ(c/e) A_e
```
is exactly the orthogonal projector onto the characters of primitive conductor c among the characters modulo Q. This is divisor inversion on each character, not just a formal inclusion–exclusion of counts. Write g=φ(Q). The vector y_c=g P_c d is integral: averaging at level e divides by g/φ(e). Feed its g coordinates into the ordinary unweighted score-switch compiler. The resulting cyclic-triangle deficit is
```
Δ_c = ||y_c||² = g Σ_(cond χ=c) |Σ_(a∈G) d(a) conjugate χ(a)|².
```
In particular spectra with the same whole energy but in two different conductors no longer alias. Within one conductor the individual character directions are still erased. Equivalently one can recover the same energy without building a board per slice by Möbius inversion of φ(e)||d_e||²; the new construction realizes each nonnegative slice as a single ordinary triangle deficit instead of subtracting multiple observed triangle counts.

At conductor 1 the center is essential. At conductors c>1 a common constant on the top tape is killed exactly, including any rounding of that constant. For top moduli Q=X^o(1), the multiplicative integer scale g=X^o(1) does not change any limsup power exponent. Thus this refines the known growth encoding by exact conductor structure; it does not prove the needed prime error bound. The transferable test for a finite arithmetic model is to separate named sectors before compiling their energy, rather than try to infer a sector from a scalar total afterward.
