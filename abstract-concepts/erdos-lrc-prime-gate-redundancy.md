# Prime-forcing certificates and minimum additive log budget

https://github.com/eliottcassidy2000/each-problem/commit/b3c240d2d45de73f8c876222b281a89e79d6fcf4

Given independently certified prime gates and a product bound, select largest primes to minimize retained gate count; remove largest to model worst-case losses. A forced lcm divisor independent of the gate pool increases the log budget. Under Allikvere v2's stated bounds, 61 k13 gates can trim to 56 with forced lcm bonus, and tolerate four arbitrary missing gates; 71 k14 gates can trim to 70 and tolerate one omission. This verifies arithmetic only, not the underlying modular searches.
