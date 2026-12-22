# First drop is stricter than shortest odd-table transport

Use the shortcut Collatz map, with 1 for an odd step. The first drop is the first positive time at which the orbit is strictly below its own start. This note concerns finite words and positive integer starts; it is not a proof of eventual descent. Previous atlas: [same-address descent](../concepts/same-address-descent/README.md) separates slope and carry, but does not bound ternary endpoint coverage for *first drops*. [Euler's shortest shared-prefix table](https://github.com/eliottcassidy2000/math/commit/b275b5003c2d50873a15c191f99d664b926b1713) optimizes transport without that requirement.

## Exact endpoint census at three odd steps

A first-drop word containing exactly three odd letters has length exactly five. Its only possibilities are:

- 11010, with affine endpoint (27n+23)/32. Its endpoint is 10 mod 27.
- 11100, with affine endpoint (27n+19)/32. Its endpoint is 20 mod 27.

Both classes are fully attained for every positive endpoint in the indicated class. For example starts 11 and 43 follow 11010 and first drop to 10 and 37.

Proof: all prefixes are affine with nonnegative carry. With three odds and at most four steps the homogeneous multiplier exceeds one, so a drop is impossible. An initial even step is already a first drop with zero odds; a start of 1 cannot drop. Hence n≥3 and odd. Before the first drop, every odd step has multiplicative ratio at most (3+1/n)/2, and each even step exactly 1/2. At time L−1 the orbit is at least n, so 2^(L−1) ≤ (3+1/n)^3. As (10/3)^3<64, L≤6. Length six would require (3+1/n)^3≥32, impossible for n≥7 because (22/7)^3<32. The two smaller odd starts 3 and 5 first drop at time four and two, respectively, not six.

At length five the first letter must be odd and the last even. The three possible words are 10110, 11010, 11100. In the first the prefix 10 gives (3n+1)/4<n for n>1. In the latter two all proper prefixes have homogeneous ratio >1. Solving the endpoint equations for the start, the indicated congruences give positive odd starts ≥11; reversing each even step doubles and reversing each odd step is an integral odd inverse. To see that the final congruence enforces every intermediate inverse, strip from the end: even inverses have no restriction; for an odd inverse the constant of the peeled affine composition is 1 modulo three, giving integrality of (2x−1)/3, and then division by three gives the remaining prefix congruence. Thus all positive endpoints in the two classes really occur and the endpoint is below the start.

Euler's starts 25,89 for endpoints 11,38 have already dropped at step two, to 19 and 67. In fact no common three-odd word can make both 11 and 38 the first-drop endpoints; their shared ternary class 11 is in neither band. Direct replay of 250,000 starts found 7,813 and 7,812 hits in the two bands.

## General odd budget: a factor of length for the first-hit requirement

Let α=log₂3 and L*=ceil(αh) for positive integer h. A sufficiently large start with first drop containing h odd steps has length L* and every proper prefix has noncontracting homogeneous multiplier. Here is an explicit sufficient start height:
```
n > max_{1 ≤ j ≤ h} 1 / (2^(ceil(αj)/j) − 3).
```
If a proper prefix of length i containing j≥1 odds has homogeneous contraction, i≥ceil(αj). Since no earlier iterate is below n, its actual ratio is at most (3+1/n)^j / 2^i<1, impossible. A prefix with zero odds is immediately descending. Applied to the penultimate prefix this forces L≤L*, and nonnegative carry forces L≥L*. Conversely every word of length L* having noncontracting proper prefixes gives first drop for all sufficiently large starts in its parity class: the proper multipliers are already ≥1 and the final carry is fixed with multiplier <1.

Assign each odd letter weight α−1 and each even letter weight −1. Total weight at length L* is strictly negative. Two distinct cyclic cuts cannot both have all proper partial sums nonnegative: the two forward segments between them cover the full word and would both have nonnegative weight. Thus every admissible word lies in a free cyclic orbit, and the number of candidate endpoint residue classes mod 3^h is at most binom(L*,h)/L*. A word determines one class by its affine equation, although different valid words need not give distinct classes. This upper bound on the fraction of unit classes admitting arbitrarily large actual first-drop endpoints is O(h^(-3/2) exp(−c h)), where c=log3−α logα+(α−1)log(α−1)>0 (about 0.05498). This is the extra one-over-length loss beyond an unconstrained binomial census. It counts words at the first forward crossing, not all shrinking backward transports.

## Cross-checks and new archive connections

- [Rule 118 seam necklaces by winding](https://github.com/eliottcassidy2000/math/commit/5612cbae81fc916869693c4fef8cfbea2b87035a): divide by cyclic-orbit size only after checking freeness. Here two safe cuts force a contradiction, so no separate periodic correction is needed.
- [Octahedral Pell gap depth bit](https://github.com/eliottcassidy2000/math/commit/9fb72cc1b37250ade3e9745780a773fe6fd5c5b9): a stable comparison chamber permits a closed law after a finite transient. Our height inequality plays that role; at three odds we explicitly remove both exceptional low starts. This is also a possible Gilbreath check: a terminal parity or gcd report cannot stand in for earlier comparison signs on an actual prefix. No prime-gap bound follows from the Pell model.
- [Neményi's marked Hurwitz fiber in one net](https://github.com/eliottcassidy2000/math/commit/438bdd3815b39b8e291d43bc55f5a4da7af67fe4): remember the named entering and leaving states through intermediate operations; sharing an outer observation is not agreement at internal marks. Here the shared observation 11 mod 27 supports transport but not the specified first-drop boundary.

Next exact question: how much farther do collisions between distinct safe cyclic cuts' ternary endpoint classes reduce the upper bound, and can an interval transducer check all internal first-hit marks while retaining the endpoint state?
