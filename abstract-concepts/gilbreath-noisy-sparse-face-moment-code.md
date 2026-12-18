# Sharp alphabet exponent for noisy sparse-face tests

This combines the [sparse-moment face theorem](gilbreath-multiface-threshold-sparse-moment-exponent.md) with arithmetic tensor precision: form a named integer comparison first, then distribute it across coprime clocks. The clocks are distinct from the physical auxiliary primes.

Fix d pinned coordinates, positive weights w_i, 0<=s<d, and the cap w·x<=T for nonnegative integral excesses. Test whether at most s coordinates are positive. Fix n physical linear reports, t adversarial errors and f flagged erasures, with k=n-2t-f>0. If every report has at most Q values, the smallest possible Q has sharp order

    Q = Theta(T^(min(d,2s+1)/k)).

Moreover the upper bound uses one power-character report per physical auxiliary prime, all orders odd and pairwise coprime. Thus there is no need to repeat the entire large clean alphabet. Unpinned primes can be killed in the upper bound; allowing them in the lower bound makes no improvement.

## Lower bound: every k-subbank pays the whole packing bill

Let b=min(d,2s+1). Any yes/no pair must have Hamming distance at least 2t+f+1. Otherwise erase up to f discrepancies and divide the remaining discrepancies between the two error patterns. In particular *every* subset of k reports separates yes from no.

The smaller b-dimensional simplex in the sparse-moment proof contains Theta(T^b) lattice points. Every nonzero difference of its points is also a difference of a legal yes and a legal no after the same bounded padding on both ends. Therefore the joint linear report on each k-subbank is injective on that simplex, by linearity. Fix nuisance coordinates at baseline if they are present. Writing q_i for the alphabet sizes gives the stronger necessary condition prod_(i in S) q_i >= c T^b for every k-subset S. In particular Q^k >= c T^b.

## Upper bound: encode before splitting into clocks

If b=d, encode every coordinate in a mixed-radix integer; if b<d, take the b nonnegative moments from the sparse-moment proof. Each entry is O(T). Pack them in a radix B=O(T) larger than their maximum, to get an integer E(x) in [0,B^b). This is a fixed integral linear form in x. Equality of E never confuses yes and no.

Choose n distinct odd primes l_i each between B^(b/k) and C_n times that number for all sufficiently large T (iterated Bertrand suffices). Return E(x) mod l_i. The product of any k clocks exceeds B^b, so CRT recovers E from those k reports. Odd-order Kummer selection realizes each coefficient row, with zero coefficients on nuisance coordinates. In the special case k>b, the individual alphabets are sublinear in T; this is possible because the *product of different clocks* pays the packing bill. Using a common prime of size o(T) instead would make a legal single-axis change by that prime invisible.

For example, four pins and at most one positive coordinate require cubic size in a clean single read. With five reads and one wrong report, clocks of size Theta(T) suffice and are optimal in exponent. With six reads and one wrong report the individual clock size drops to Theta(T^(3/4)). The final output in each case is a decision bit, not a demand to recover arbitrary dense exponent vectors.

This is a finite wheel-phase theorem, not a statement about actual prime runs or effective bounds on the sizes of the selecting physical primes.
