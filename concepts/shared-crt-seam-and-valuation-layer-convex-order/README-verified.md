# Shared CRT seam and valuation-layer convex order

Carrier: circle rotations with rational bad arcs. Mark: the integer lift of a common clock. Move: condition on the physical clock; treat each remaining grid as a finite named address instead of an independent phase. Invariant: exact occupancy counts conditional on the clock. The union-bound certificate for arbitrary fillers pays ceil(q/7)/q per grid, q=L/gcd(L,x). [Proof](https://github.com/eliottcassidy2000/each-problem/commit/a37d6543537fcc14adbf666f46e14d1a096e0aab).

For higher intersections, condition on the smallest shared modulus Q=lcm pairwise gcd(q_i,q_j). Its p-valuation is the second-largest exponent, so the private denominator factors are jointly CRT-independent. Product floor/ceiling bounds are accurate when private factors are large. [Proof](https://github.com/eliottcassidy2000/each-problem/commit/79eff6f502260523df5d722df310966c63bbd848).

Second carrier: the filtration by seven-adic valuation. Every unit-speed arc occupies exactly one discrete lift, so each layer has fixed conditional mean but potentially correlated occupancy. Convex order bounds the total occupancy between independent rounded counts and independent all-or-none counts. [Proof](https://github.com/eliottcassidy2000/each-problem/commit/ddc095dc7005394adf4f0fc3ee2831a9f61fae77).

All thirteen-speed rows with no valuation multiplicity above six have safe mass >=6/343 even with arbitrary phases. Heavy layers and small private CRT factors remain the boundary; do not infer a general Lonely Runner result.