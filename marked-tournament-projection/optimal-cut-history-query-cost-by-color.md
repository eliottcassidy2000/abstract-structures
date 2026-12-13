# Optimal cut-history query cost on blue and black lines

Let D(n) be the optimal expected number of raw chord queries for the exact paired cut history on a uniform physical marked line, with the outer-forward representative fixed as in [span factorization](https://github.com/eliottcassidy2000/math/blob/3a99c1d8d536a23efae8b8d930c2bdf9252aefe1/research/littlewood_tournament_cut_history_query_optimum_span_factorization_20261213.md). Let D_B,D_K be the corresponding costs when a uniform blue or black line is promised in advance. These are minima over all exact adaptive algorithms, not just one scan policy.

Then for large n
```
D_B(n) = D(floor(n/2)) + O(log² n)
D_K(n) = D(n) + O(1).
```
In particular, if c is the unrestricted limiting rate, the optimal blue rate is exactly c/2 and the optimal black rate is c.

## Blue: fold first, then localize

On blue input the reflection orbits of chords are independent fair bits except for the known outer chord. Each orbit stays in a single span. Therefore the conditioning argument in the span-factorization theorem still applies, now querying one representative per orbit. Right cuts are exactly the reflections of left cuts, with color labels preserved.

Fix a span s at most a cutoff S, with S much smaller than n. Compare the blue model to an ordinary unconditioned spine of floor(n/2) vertices. Keep only left-half cuts that are at least s vertices from the midpoint. Their span-s chord banks and all earlier banks lie entirely in the left half, where the bits are independent and match the ordinary half-spine law. The ordinary half-spine's distinguished outer chord has span larger than S, so does not enter. The two truncated span tasks therefore have the same expected exact optimum. Discarded left cuts and the possible central cut are in a contiguous collar of O(s) cuts. All their span-s queries together involve only O(s) chord starts, even before folding by reflection. Adding their outputs increases each optimum by at most O(s): query the collar variables and simulate an optimal tree for the truncated task (or simulate first, then finish the collar). Thus the difference through S is O(S²).

For the tail, any cut has at least s−2 shorter chords, at least one for each span 2,…,s−1. Even after folding these occupy at least ceil((s−2)/2) independent orbits. The chance they are monochromatic is at most min(1,2^(1−ceil((s−2)/2))). A simple exact rule queries at span s only chords crossing an unsettled cut. Each chord can cross at most s cuts, so summing the union bound shows the blue tail is O(n S 2^(−S/2)); the same bound holds for unconditioned lines. Choose S=ceil(6 log₂ n) when n is large. This proves the finite-size comparison without assuming an optimal policy has a finite observation window.

## Black: the color pretest is constant overhead on average

Let p be the blue probability. It is exponentially small in n² since all reflected chord pairs must agree. Knowing color can only help, hence D(n) ≥ (1−p)D_K(n)+pD_B(n). Conversely an unrestricted reader can first compare disjoint reflected chord pairs until a mismatch (black) or until all pairs agree (blue). Each independent pair passes with probability 1/2 and costs two raw queries, so its mean cost is less than four. Run the optimal algorithm for the identified color, ignoring the pretest if desired, giving D(n) ≤ 4+(1−p)D_K(n)+pD_B(n). The trivial quadratic cap on either conditional optimum makes the exponentially rare contribution negligible. This argument is for raw chord queries, not the alternative [interval-parity color oracle](./raw-interval-parity-color-decoder.md).
