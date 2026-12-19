# Two opposite-parity fold rows: exact reconstruction and exact loss from forgetting the labels

This is a complementary observation model to the [one-parity first-hit inverse](https://github.com/eliottcassidy2000/math/blob/f9b6d97c34c6ba2027c9233e1ec2628fb0086367/research/gilbreath-first-cooling-right-edge-tomography.md) and the [one large launch threshold](https://github.com/eliottcassidy2000/math/blob/27d794877ace97a6ed04dcfe865a5492dc6473af/research/gilbreath-sharp-first-cooling-launch-budget.md). Here there are two chosen appends to the *same* old front, and the observable is the full appended rows or their coordinatewise unordered envelope, not the two first-cooling sites.

Let x₁,…,xₙ be the old integer heights. Launch at h,h' of opposite parity; the two running folds are uᵢ=|uᵢ₋₁−xᵢ| and vᵢ=|vᵢ₋₁−xᵢ|. Their difference remains odd because absolute value does not change parity. Thus their previous locations are always distinct. Two labeled output distances determine xᵢ uniquely: subtract the squared distances to solve for xᵢ linearly. This uses arbitrarily small opposite-parity gaps, unlike single-launch full-row injectivity.

If the reads at each site are now unordered, the only two possible values are xᵢ and its midpoint reflection uᵢ₋₁+vᵢ₋₁−xᵢ. Indeed order the incoming pair, solve for each of the two assignments of outgoing distances, and reflect to interchange assignments. Both give the same outgoing unordered pair. They have opposite parity because uᵢ₋₁+vᵢ₋₁ is odd. The choices at distinct sites are independent: the next unordered pair is already read, regardless of earlier orientation choices. Hence the entire old parity need not be stored: name just the ambiguous sites, and one parity bit at each is necessary and sufficient. For any realized transcript the fiber has size exactly 2 to the number of such sites with both reflected heights in the allowed old-height range.

## Exact largest fiber for adjacent launches and positive heights

For adjacent launches the two running values stay adjacent: they have opposite parity and their distance cannot grow under the common fold. It suffices to observe the lesser value at each site. If the incoming lesser value is u and the outgoing lesser value is r, the two possibilities for the old height are exactly u−r and u+1+r. For positive heights at most H≥2, an ambiguous step has r<u and u+r≤H−1.

Put k=floor(H/2). Any run of ambiguous steps has length at most k. If its initial lesser value u≤k, it must drop by at least one at each step. Otherwise, after the first step r≤H−1−u≤k−1, so there are at most r further drops. Thus the exact largest fiber over adjacent launch pairs and length-n transcripts is
```
2^(n−floor(n/(k+1))).
```
It is attained starting with h=k,h'=k+1: prescribe lesser values k−1,…,0, then reset from 0 to k by height k+1, and repeat, truncating at n. At each drop both old heights are positive and ≤H; at each reset there is only one. All positive fronts are reachable from positive synthetic half-gap tapes by the successive-sum inverse in the [reflection-alias proof](https://github.com/eliottcassidy2000/math/blob/d532a3906adbe6b6664485d30ebca8f353c6f126/research/hardy-gilbreath-one-site-mod4-cooling-alias.md). Fixing the histogram does not change the leading entropy: it splits the construction into at most (n+1)^H classes.

Exhaustively replayed 41 width/cap cases with caps 2–7 and widths up to 7 (stopping before 700,000 candidates per case). To replay, enumerate all H^n old words, apply the two fold walks starting at floor(H/2) and its successor, and histogram the coordinatewise minima. These are paired full-row probes on a synthetic front. They do not make two opposite-parity next gaps available at one genuine prime or prove the leading wall conjecture.


## The two prime-valued probes on a genuine local pair

The [Littlewood nine-height pair](https://github.com/eliottcassidy2000/math/blob/e5e3285a683c173c0ec78f986de6f88850d6db2d/research/littlewood-gilbreath-untouched-prime-probe-blindness.md) has bases 3,171,811 and 3,233,521. Its first-cooling functions agree on every half-gap proposing a prime at either base. The two half-gaps 6 and 21 each propose primes at both bases:
```
h=6    3171823  3233533  (the actual next primes)
h=21   3171853  3233563  (later prime labels)
```
All four primalities checked by trial division through the square root. Their two-row pointwise minima are (0,3,0,2,1,1,0,0,0) and (0,3,4,1,1,0,0,0,0); the first two positions still agree, and the third distinguishes the named swap. In fact the individual real append h=6 already distinguishes the full rows at that position. The paired read is a universally invertible height comparison with known parity, not a claim that both hypothetical appends are consecutive. This pins precisely where the first-hit read loses information on untouched windows.
