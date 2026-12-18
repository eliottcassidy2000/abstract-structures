# Exact local square densities for compatible Pell exponent classes

[The singular Pell ball test](https://github.com/eliottcassidy2000/math/blob/4d2a6cab05fa1e87b813a187758c3831e00c9f82/research/collatz-pell-singular-padic-coset-and-finite-joint-cutoff.md) decides if a fixed row can ever lift. It can also compute how much of a compatible phase survives. This gives a weight for ranking retained or cheap rows, not a square certificate over Z or a completed width-86 prefix.

Fix an odd lifting prime p≥7 and a compatible exponent phase e=e₀+Lt as in the source. The bijective digit construction for the coordinate transports normalized Haar measure on t∈Z_p to uniform measure on its reachable coordinate ball. Let α be the normalized Haar density for which the row value is a p-adic square, including zero.

## Ball image and the two parity weights

When the squared-image calculation makes the row uniform on γ+p^D Z_p, the answer is exactly zero or one if v_p(γ)<D, by the valuation and initial-unit test. If γ≡0 mod p^D, its density is θ_p(D), where
```
θ_p(j) = p/[2(p+1)] if j is even, and 1/[2(p+1)] if j is odd.
```
Indeed the measure of numbers with valuation v and square initial unit is (1−1/p)p^(−v)/2. Sum this over v of the required parity after extracting p^j. The single point zero has no measure in a nonconstant ball.

## Centered quadratic image: shell sum plus one residual norm calculation

Write the row as B+Δ z² with z uniform in Z_p. A constant row has its obvious 0/1 density. If B=0 and Δ≠0, the density is 1 iff Δ is a square and 0 otherwise. In the remaining case put b=v_p(B), d=v_p(Δ), and B₀=p^(−b)B, Δ₀=p^(−d)Δ. Let I_B and I_Δ be indicators that B and Δ are squares. Then α is the sum of:

* I_Δ times Σ_(j≥0, d+2j<b) (1−1/p)p^(−j).
* I_B times p^(−max(0,⌊(b−d)/2⌋+1)), the measure of the shells d+2j>b.
* If j₀=(b−d)/2 is a nonnegative integer, the additional quantity
```
p^(−j₀−1) [ 1[b even]*(p−1−R−χ(Δ₀)−χ(B₀))/2 + R θ_p(b+1) ],
R = 1+χ(−B₀/Δ₀).
```
Here χ is the quadratic character on F_p, and missing equality shells contribute zero. The unequal-valuation terms follow from dominance; the square factor z² cannot change the parity or initial square class of Δ.

At equality write z=p^j₀ u, u a unit. The residual polynomial B₀+Δ₀u² has R simple zeros in the unit classes, each mapping bijectively onto pZ_p. Those classes therefore contribute θ_p(b+1) apiece. The number of other unit classes yielding a nonzero square is (p−1−R−χ(Δ₀)−χ(B₀))/2. To check the character sum, pull out χ(Δ₀) and use Σ_u χ(u²−a)=−1 for a≠0: the equation w²=u²−a parametrizes p−1 ordered pairs via the two factors u−w,u+w. Drop the u=0 term, then separate the zero classes from the two signs. The parity factor 1[b even] is mandatory for a nonzero residual value.

## Consequence for a finite bank with the common phase fixed

On e=e₀+Lt of a finite bank, the natural density in running integers t with every row a square in its corresponding Q_p is the product of the local α. For a nonconstant row the only boundaries of the square indicator lie at the at most two roots; those have Haar measure zero. Approximate each local indicator by its finite digit tests off shrinking neighborhoods of those roots, and then use CRT at each finite precision. Constant rows cause no approximation error. This assertion fixes one common mod-order phase first and uses each prime's depth determined by that same L; multiplying densities computed on larger independent phase sets would be invalid.

As examples, a uniform row on p^D Z_p retains about half if D is even, but about 1/(2p) if D is odd. A centered parity-odd equality shell can be thinner still: only the two canceling residue classes count. A row that never vetoes feasibility can therefore remain significant in the density calculation. Compare [global phase peeling](https://github.com/eliottcassidy2000/math/blob/fb8a2ba99928a18dbb35088f6b952b55e52c1880/research/collatz-pell-square-clock-global-crt-row-peeling.md), [the upper-edge local budget](https://github.com/eliottcassidy2000/abstract-structures/blob/3518f02b7a5a01b264198b56f9c1dcd4ebb68f4c/abstract-concepts/narcissistic-upper-sieve-edge-integer-lag-height-cost.md), and [the exact register entropy](https://github.com/eliottcassidy2000/abstract-structures/blob/180c4034c7533b62c1048e1732c1c5ee85e8d0c4/abstract-concepts/gilbreath-guarded-mask-entropy-and-fixed-query-strong-converse.md): feasibility, measure, and genuinely integral realization are different tests.
