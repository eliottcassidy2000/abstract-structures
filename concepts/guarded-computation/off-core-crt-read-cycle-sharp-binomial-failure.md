# A cycle of off-core reads can create the largest possible clearance bias

The [two-site cap-83 example](https://github.com/eliottcassidy2000/abstract-structures/blob/d1cbf37cb8eb93aa9904b5ab2d243fc24076e962/abstract-concepts/gilbreath-cap83-conditional-urn-core-and-convex-order.md) shows that learning two excluded sites cleared can double the matched-binomial clearance probability. This scales to **every k≥2**, without allowing a prime to hit two retained sites.

Use k distinct odd primes p_j, a single protected endpoint at half-offset 0, k retained sites y_i and k off-core sites x_i, with cyclic indices. At prime p_j, assign the residues:

| Sites | Residue mod p_j |
|---|---:|
| x_j and y_j | 1 |
| x_(j+1) | 2 |
| all other sites | 0 |

By CRT these are literal, pairwise distinct site offsets: each y has one nonzero residue, each x two, and sites of either type have distinct residue vectors. Take least nonnegative representatives (all sites are positive). The legal choices are the p_j−1 nonzero residues, independently and uniformly. Before conditioning, the y_i clearance flags are independent, because each is controlled by its own prime.

Now reveal every x_i cleared. Each prime can hit at most one x_i, so these k hits require a perfect matching of k primes to k off-core sites. The allowed edges form one cycle, with exactly two perfect matchings: all residues 1, or all residues 2. Both are equally likely given the conditioning, with event probability 2/∏(p_j−1). Thus all k retained y_i clear or none clear, each with conditional probability 1/2. The matched binomial would instead predict probability 2^−k of full clearance, an underestimate by **2^(k−1)**. This is sharp for k posterior marginals of 1/2, since joint clearance cannot exceed any one marginal. For every convex score of the remaining count, the conditional count also attains the largest possible expectation among laws supported on [0,k] of mean k/2, by the chord inequality.

The cycle is the mechanism: local off-core flags join separate urn choices into a matching problem with two global orientations. Revealing all off-core sites uncleared instead merely removes residues 1 and 2 independently at each prime (if the event has positive probability), and creates no correlation. This is a deliberately constructed CRT chart, not a claim that the cap-83 primality search realizes the larger examples.
