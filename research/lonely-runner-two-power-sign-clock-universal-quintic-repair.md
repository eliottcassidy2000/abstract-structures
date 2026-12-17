# A universal adaptive quintic repair for the 64-phase sign clock

The [first characteristic failure of the original fixed bank](https://github.com/eliottcassidy2000/math/blob/cb2a904efd5a0c6537e7ab9932f97b78a6b6f1f4/research/lonely-runner-64-original-three-cubic-bank-first-failure-7937.md) does not rule out low-degree repair. In fact, for every characteristic different from 2, every primitive 64th root z, and every antiperiodic sign mask f, **one odd correlator of degree at most five is nonzero**. This also supplies an explicit adaptive certificate, rather than just a finite-field census. It does not prove that fixed cubics suffice, and it is a statement about the sign-clock observation, not the continuous lonely-runner inequality.

More generally put N=2^k and f(i+N/2)=−f(i). For z primitive of order N, define the odd correlator indexed by a set T of offsets to be
```
C_T(z) = sum_(i=0)^(N/2−1) z^i prod_(a∈T) f(i+a).
```
Some such correlator is nonzero with |T| odd and |T|≤k. For k=6 the maximum permitted odd degree is five.

## Proof: isolate one shift using at most k two-way reads

All N cyclic translates of f are distinct: any proper period divides N/2, contrary to antiperiodicity. Begin with the whole set of candidate translates. If more than one remains, choose any coordinate that splits them, then retain its smaller nonempty side, recording the chosen sign. After h≤k steps one index i₀ remains. Let A be the selected coordinates and σ_a their recorded signs. The bump product
```
B(i) = prod_(a∈A) (1+σ_a f(i+a))
```
is exactly 2^h at i₀ and 0 elsewhere. Multiply by z^i and sum over all N sites. On expanding, each even-degree term vanishes by pairing i with i+N/2, and each odd-degree term doubles its half sum. Thus
```
2^(h−1) z^i₀ = sum_(T⊆A, |T| odd) (prod_(a∈T) σ_a) C_T(z).
```
The left side is nonzero over every field of odd characteristic and over characteristic zero. This proves the tensor-degree bound and gives at most 32 candidate odd products on the selected six coordinates in the 64-clock. It is a **mask-adaptive** construction, and the coordinate selection takes place before reading the Fourier values.

One can also obtain a uniform fixed auxiliary bank without searching: use every odd offset set of size at most five, up to translation modulo 32 and changes of signs from wrap. An odd subset has no nontrivial translation stabilizer on 32 points. The total is 1+155+6293=6449 patterns, including the singleton, compared with only three in the fixed small-bank experiments. We do not claim 6449 is minimal.

Archive bridges: the [adaptive error-read threshold](https://github.com/eliottcassidy2000/math/commit/bb56359432830bcdbcceafe4e48b541055e4aaa1) distinguishes physical reads from a compressed output; [Petersen pentagon correlations](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/research/petersen-pentagon-xor-noisy-boolean-code.md) suggest keeping the first odd-degree term a cubic miss can conceal; the [discrete determinant gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89e7033278cf3740c598e4d13868b11621c1f9cb/sources/project03-rational-tangent-progression-denominator-gate.md) uses the same choice to isolate the small decisive invariant before comparing charts.
