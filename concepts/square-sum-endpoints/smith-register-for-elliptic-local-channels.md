# Exact local channel count for marked elliptic points over number fields

The atlas separates [cross-prime depth inflation and split-place channels](https://github.com/eliottcassidy2000/abstract-structures/blob/39b1e1233bc4b9c003ca4bb67e8a5e2adc8280ab/concepts/square-sum-endpoints/prime-depth-and-split-local-channels.md), and gives a [rank-one finite prime register](https://github.com/eliottcassidy2000/abstract-structures/commit/32aa28a4cf1259acca93d9e97abb36f5838c8123). The joint higher-digit register in arbitrary rank and with ramified places is a Smith normal form, **grouped by the underlying rational prime**, not by prime ideals independently.

Let Γ be a finitely generated subgroup on an elliptic curve over a number field K. Mark a finite list of nonarchimedean places. Let F be the image of Γ in the product of the finite quotients by sufficiently deep formal groups E_{c_v}(K_v), choosing c_v so that the formal logarithm is an isomorphism onto the additive ideal m_v^{c_v}. This can always be done by taking c_v sufficiently deep; it includes p=2 and ramified places. Take generators γ_1,…,γ_r for the free part of the kernel Γ₀ of this finite reduction. Torsion in Γ₀ maps to zero in the formal logarithms.

For a rational prime p set
    
    M_p = ⊕_(v|p marked) m_v^{c_v},       b_i = (log_v γ_i)_(v|p marked),
    Λ_p = Σ_i Z_p b_i  ⊂ M_p.

Choose Z_p bases of those ideals. Inside a compatible finite class represented by P₀∈Γ, the exact closure of the higher register is the translated product of Λ_p over distinct rational primes. Indeed Γ₀ gives simultaneous integer coefficients of the columns, and CRT makes those coefficients dense in the product of Z_p^r over rational primes. At several places over a common p, the same coefficients occur in every summand, so the image is one coupled module. Each image is compact and closed, giving equality.

Let d_p=rank_Zp(M_p), and let p^{s_1},…,p^{s_t} be the nonzero Smith entries of the column matrix. After changing coordinates over Z_p, the reachable outputs modulo p^k M_p have cardinality
    
    p^(Σ_i max(k−s_i,0)).

A column gap t<d_p imposes relations that persist at every depth. If t=d_p then the exact finite index is p^(Σ s_i) and further digits are free past max s_i in Smith coordinates. The formula counts precision in **rational-prime powers** p^k M_p. For arbitrary distinct prime-ideal precisions, quotient instead by their direct sum of ideals, and compute the index after adding that sublattice to Λ_p (equivalently adjoin its basis as more columns). Thus the method does not silently equate p-adic and uniformizer digits at a ramified place.

This is a register of the chosen group Γ. Completeness for all rational points requires a saturated group or a proved generating set, and a real interval or rank constraint adds a separate archimedean condition. Nothing here bounds global heights.
