# A sparse Catalan residue optimum at a composite clock

Extend [Hadamard's prime-power support bound](https://github.com/eliottcassidy2000/math/commit/b15b3a9b350783d57f96908f079d18bee3db3704). Work in any finite abelian quotient state group G, with independently priced labels on actual edges, nonnegative cost, and zero label of zero cost. For each prime p dividing |G| write its p-primary piece as a product of cyclic groups of orders p^e, and let T_p=1+Σ(p^e−1) on that piece (T_p=1 on a trivial piece). Then some minimum-cost solution uses at most

    ∏_p T_p − 1

nonzero edge labels. For a single prime this is exactly the prior bound. For fixed modulus with s distinct prime factors this grows at most as a degree-s polynomial in the cycle rank, rather than exponentially.

The key is to use an optimal solution of smallest support; the list of its nonzero syndrome contributions is zero-sum-free, as in the source. If the support length were at least the product, project onto one p-primary component. Every T_p entries contain a nonempty subsequence summing to zero in that component by the augmentation-ideal proof. Take disjoint such blocks greedily, always removing at most T_p entries: there are at least as many blocks as the product of the remaining thresholds. The block sums live in the complementary primary components; repeat there. The final zero-sum subcollection of blocks combines to a nonempty zero-sum subcollection of the original support. Removing those actual edge labels contradicts minimality. This argument does not assume that independently optimizing CRT components gives compatible edge choices.

The factors T_p are explicit from the integral quotient computation, including the even-modulus shared mass carry. The bound may be weaker than sharper Davenport-constant estimates for particular composite groups; it is a uniform polynomial witness bound at fixed clock. It neither claims a polynomial-time optimizer in the cycle rank nor addresses exact physical widths beyond the residue model.
