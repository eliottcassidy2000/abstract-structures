# From a Collatz table quotient to a Fibonacci language

The [signed table overlap theorem](https://github.com/eliottcassidy2000/math/blob/ecd56f132d64be2cb4fa31f2d3e80c7b97225217/research/ramanujan_signed_collatz_table_common_quotients.md) distinguishes immediate adjacency (coprime table sizes), an accelerated endpoint overlap (a divisor of 2^j+1), and a common quotient retained across multiple odd landings. A persistent quotient greater than 3 forces monotone descent, but 3 permits one halving. For that exception, every retained odd-to-odd leg has odd halving depth.

| Collatz object | Discrete translation | What remains visible |
|---|---|---|
| Source table modulo 4n±1, repeatedly divisible by 3 at odd landings | Shortcut parity words with even-length zero runs between ones | Exact finite prefix language, not numeric height |
| Allowed prefix after its initial 1 | Monomers 1 and dimers 00, with one possible unfinished dimer | Fibonacci matrix and F_(L+1) prefixes of length L |
| Dyadic seed residue | A unique length-L shortcut word | Transfers the language count to O(X^(log₂ φ)) marked seeds below X |

The [Fibonacci growth proof and replay](https://github.com/eliottcassidy2000/math/blob/dc87aebfd97b84139451de9317cf4791fabf5400/research/ramanujan_collatz_mod3_persistent_golden_language.md) give the same graph on both signed rails and exact finite marked survival probability (2/3)^t for t completed odd-to-odd steps. These are compatible with isolated indefinitely marked integral orbits. They do not address orbits that keep losing and regaining the mark.

Compare the [older Zeckendorf–Ferrers probe dictionary](https://github.com/eliottcassidy2000/abstract-structures/commit/9e8e7697b747c009cc1dfc57f89b088a2bc3daa1). Here the transfer is a bijection of finite strips to Fibonacci tilings only: no Fibonacci weight, Ferrers norm, or lattice saturation is identified with a Collatz height.
