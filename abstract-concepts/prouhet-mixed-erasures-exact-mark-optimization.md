# Mixed site and switch losses: exact mark optimization from two anchor inventories

The [sharp congestion theorem](https://github.com/eliottcassidy2000/math/blob/2a4d7751739ab959e8fee495e58cc506c0f3f548/research/hardy-prouhet-mixed-site-switch-erasure-congestion.md) fixes the model: f site erasures erase every whole switch touching each chosen site, plus e individual switch erasures. For every integer radix b, the surviving gcd must be (b−1)^k b^h for some h≤H. Put D=H+1. We now optimize the *total marks*, independently of the span. This allows a peak occupancy cap c if desired.

**Result.** For k in {2,3,4,5,6,8} the finite optimization below is exact. For every k≥2 it gives a lower bound, with an upper bound from the very same optimization by replacing the cheap-stencil price 2k by the sparse-product price in the [all-order library](https://github.com/eliottcassidy2000/abstract-structures/blob/5062a06fdb57d6eaabad53f9b03183dc862254ba/abstract-concepts/prouhet-all-order-asymptotically-optimal-two-switch-library.md).

For a vector v, write R_f(v) for its sum after deleting its f largest entries (pad with zeros). For each total T of switches and each early total E≤T, take the balanced vector a with E entries counted across D bins, i.e. D coordinates differing by at most one and summing to E. Append T−E singleton late bins to get A. Require R_f(a)≥e+1, R_f(A)≥e+2, max A≤c if a cap is given. Let P be the smallest total for any vector p of parity-grade switches satisfying 0≤p_i≤A_i and R_f(p)≥e+1. To find it, add one at a time to any least-loaded bin not at capacity until R_f(p) reaches e+1. The exact minimum is the least price
```
2k T + (2^k−2k) P
```
over those choices. The search over T is finite as soon as an all-parity feasible library supplies an upper cost bound; T costs at least 2kT. If D≤f or the peak cap is below the sharp feasible threshold from the congestion theorem, there is no solution.

## Why only these inventories are necessary

Group switches by their first nonzero exponent. At prime factors of the radix, losing all early groups and at most e further switches makes h>H, so the early inventory must meet R_f≥e+1. A fault leaving only one template is impossible for a universal library when k≥2: its first exponent determines h, and its remaining normalized polynomial cannot have absolute value one at every b≥2, since that would make the original unshifted polynomial ±(1−z)^k. Hence R_f(A)≥e+2 is necessary. At radix b=2^(k+1)−1 one has v₂((b−1)^k)=k and b odd. Call a switch parity-grade if its value at −1 has valuation exactly k. At that radix at least one parity-grade switch must survive, hence R_f(p)≥e+1. Such a switch costs at least 2^k marks by the absolute value at −1. Every other nonzero switch costs at least 2k by Newton identities.

Any physical library can be relaxed to singleton late groups: splitting a bin cannot increase the sum of the f largest entries, either for total counts or parity counts. Balance the early total by transferring one switch from a bin with total a_i≥a_j+2 to a smaller bin. If possible move an ordinary switch and leave parity counts unchanged. Otherwise the source bin is all parity, so moving a parity switch transfers from p_i=a_i≥p_j+2 and improves the parity survival statistic too. None of the three constraints is worsened. Thus balanced early capacities lose no solution. At fixed capacities and parity total, balancing within capacities maximizes R_f(p): whenever two entries differ by at least two and the smaller is below cap, transferring one reduces the sum of the f largest. Repeating yields the capped water fill (entries below the final water level occur only at a saturated bin). This proves the optimization lower bound and its prescribed greedy parity fill.

## Realization, including tail-site attacks

Place the chosen first exponents at their assigned bins. Give each parity stencil a product of k distinct odd prime steps, from disjoint families, superincreasing and with the first step larger than every previous tail and all start positions. For cheap templates use products listed below, dilated by large powers of two, again with all nonanchor sites disjoint from other tails and starts. All odd parity primes avoid the fixed step primes of the cheap product. Thus a parity stencil pairs universally with every other stencil after their placement powers are removed. No requirement is made of pairs of cheap stencils.

A site hit on a nonanchor tail removes just one switch and can be dominated by removing that switch's entire anchor group. Therefore the three inventory conditions guarantee an early survivor, at least two survivors, and a parity survivor under the actual site faults. Pick a surviving minimum anchor and pair it with a parity survivor, or with any other survivor if the minimum anchor itself has parity grade. The pair gives exactly the desired gcd at the minimum surviving anchor; all other jumps are divisible by it.

For k=2,3,4,5,6,8, the cheap factors (1−z^h) use these step sets, respectively:
```
{1,2}
{1,2,3}
{1,2,3,5}
{1,2,3,5,7}
{1,2,3,4,5,7}
{1,2,3,5,7,8,11,13}
```
Multiplication gives coefficients in {−1,0,1} and exactly 2k marks in each respective row. Each contains an even step, so its value at −1 vanishes. This proves attainability for those k; no small-width property is claimed.

## A strict trade: minimizing templates can cost more marks

For quadratic moments (k=3), take e=2 individual losses, f=4 site losses, H=4. There must be at least fifteen early switches on five sites, and at least sixteen total. With sixteen total and one late switch, the least feasible parity inventory is (2,2,2,2,2,1): after the four largest groups are erased, the two smallest groups must hold at least three. If all switches are early, at least fifteen parity switches are necessary. Thus every sixteen-switch solution costs at least 16·6+11·2=118 marks. With seventeen switches, put three early switches on each site and two on distinct late sites. Use one parity switch in each of these seven bins. Then total survival is at least five, early survival at least three, and parity survival at least three before the two individual losses. This costs 17·6+7·2=116; more than seventeen cannot improve it because any solution needs at least e+f+1=7 parity switches. At c=3 both displayed solutions are admissible. The same rule reproduces the earlier 58-mark minimum at e=f=2,H=3.

This separates slot grouping, total marks, and number of templates, even when the arithmetic part has an exact universal pair decoder. It does not estimate actual twin-prime mass.

The parallel [two-histogram account by Gauss](https://github.com/eliottcassidy2000/math/blob/1d2f90eda7a1c7b1cc4e97d2fb93df55fe26be8c/research/prouhet-mixed-fault-minimum-marks-two-histograms.md) independently reaches the same optimization and gives the 58→46 transition plus a separate 284-mark example. The examples test different axes: varying allowed anchor loss versus varying the optimum total number of switches.
