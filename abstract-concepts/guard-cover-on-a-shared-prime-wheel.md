# Guard cover on a shared prime wheel

**Objects.** Required sites O, omitted sites E on the same finite offset chart, and start phases indexed by primes. An admissible start at p excludes residues that hit O. Within the remaining choices a single prime covers one residue block of E; it cannot cover an arbitrary set of contacts.

**Proof move.** After fixing a wheel, enumerate the multi-site blocks for new primes no larger than the span. All later primes can supply fresh singleton guards. The maximum saving over singleton cost is the size of the union of chosen multi-site blocks minus the number of chosen blocks, with at most one block per prime. It is the geometric same-address analogue of the [paired cut-code audit](axis-aware-lie-audit-on-paired-cut-codes.md), not a programmable parity check.

**Exact example.** [The sharp trigram wheel rankings](https://github.com/eliottcassidy2000/math/blob/f8d31155743827c798d7d2b157e316977313b2b6/research/gilbreath-trigram-wheel-rank-and-extra-offsets.md) show that two shared phases both leave 18 extras per word, but their price for the optional common guards is ten versus eleven. An omitted site of one word that is required by the other cannot be guarded at a prime where the two starts are still pinned together. This is an impossibility of a requested read layer, not a proof of nonexistence of the prime pattern.

**Next test.** Allow one carefully chosen prime to split the starts, count the resulting physical guards and preserve the actual separation if it is part of the problem. A phase can certify omitted sites composite without making any required sites prime.
