# A fold keeps a prime-power filtration, not independent CRT signs

**Carrier:** marked odd-prime-power residue windows and signed absolute-difference chambers.  
**Mechanism:** choose one relative sign locally so the output valuation is the smaller input valuation. Every precision layer then propagates its active support by neighbor OR with the same signs. Keep the two outside lanes free and unroll their sign suffix products. Quotienting the resulting signed sumset by its final translation stabilizer counts the nonzero summands at the corresponding precision, not just the units.

**What fails:** adjacent raw increments −4 and −1 require opposite relative signs at 3 but equal ones at 5 to prevent cancellation. These arise from consecutive primes 211, 223, 227, 229. Negation also conjugates the marked affine Collatz ± branches, but neither preserves the zero rail mod 3, unlike multiplication by an odd-modulus unit. The reusable distinction is one prime's nested marks versus independent CRT marks with an actual common choice.

**Status:** [all-layer support bound, two prime examples and exact replay](https://github.com/eliottcassidy2000/math/blob/4d16c93169bad573883f493da4480dbfa0554c62/research/weil_gilbreath_odd_prime_power_valuation_layer_apex_support_20261214.md). The actual-prime window labels the input only; arbitrary lifts, not consecutive-prime chambers, realize the support. A next test is to count simultaneous signs that preserve a weighted fraction of the CRT layers, without replacing a physical sign by separate local choices.
