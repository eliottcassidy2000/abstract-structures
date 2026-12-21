# A heterogeneous moment tape remembers its exact annihilator

A follow-on to [Ye–Zhang §7](https://github.com/xuda-ye-math/Polynomial-Integer-Factor/blob/704a4eb26c82cb843e3ff279dbfd8180af9720c2/Paper/sections/07-batch.tex) and the repository's [triangular plateau recurrence bank](https://github.com/eliottcassidy2000/math/blob/5ecd7b20085dd335a0809c4065beebd10935ff9a/research/lagrange-triangular-plateau-xor-bank-exact-readout.md). This classifies what the *exact* moment tape remembers, not what their rounded projection is guaranteed to preserve.

Let R_i=(Z/P_i)[X]/(G_i), where P_i=p_i^{a_i}, each G_i is monic and irreducible modulo its p_i, and G_i,G_j at the same prime have coprime reductions. Write m_i=deg G_i and M=Σm_i. For a Z/P_i-linear functional λ_i on R_i, form the exact torus tape
     
    s_k = Σ_i λ_i(X^k)/P_i mod 1.
     
There is a unique multiplier u_i∈R_i such that λ_i(H)=top_i(u_i H), where top_i takes coefficient m_i−1 in the degree-<m_i representative. In the multiplication pairing (i,j)↦top_i(X^(i+j)), reversing columns gives a triangular matrix with diagonal one: powers less than m_i−1 contribute zero, those equal contribute one. Set v_i=min valuation of the coefficients of u_i (v_i=a_i when it is zero). Nonzero u_i=p_i^{v_i} times a unit in the sense of its reduced quotient, because its first nonzero residue is in a field.

**Exact recurrence ideal.** A polynomial Q in Z[Y] annihilates the infinite tape if and only if
     
    Q ∈ ⋂_i (p_i^(a_i−v_i), G_i(Y)),
     
where modulus one drops that lane. To prove it, the recurrence condition is equivalent to the vanishing of Σ_i λ_i(QH)/P_i for every H. The local ideals (P_i,G_i) are comaximal: for distinct primes use integer Bezout, and at the same prime lift polynomial Bezout modulo p, removing a nilpotent error by a finite geometric series. Choose H to isolate any local lane with any prescribed local residue. The perfect pairing then gives u_i Q=0 in that lane, equivalent to the indicated lower precision. The converse follows termwise.

Only k=0,…,M−1 are needed as test multipliers for any proposed Q: reduce H by the monic product ∏G_i. The same argument says the first M exact moments determine all local functionals, because the evaluation map against H is injective; there are exactly ∏ P_i^(m_i) possible tapes as the functionals vary. This is a direct multiple-precision analogue of reciprocal clocks over a field. Under independent uniform *full-ring* multipliers, a lane retains its full precision with probability 1−p_i^(−m_i); this is an auxiliary model, not Ye–Zhang's actual sampling scheme.

Coprimality is essential. With G₁=X−1, P₁=4 and G₂=X+1, P₂=8, use top-coefficient weights 1. Then s_k=1/4+(−1)^k/8. The polynomial Q(Y)=3−Y kills the entire pooled tape: Q(1)/4+(−1)^k Q(−1)/8=1/2+(−1)^k/2≡0. But Q(1)=2 mod 4 and Q(−1)=4 mod 8 are both nonzero. The two incompatible lanes can cancel when no integral selector exists.

Ye–Zhang's transposed calculation gives a grid approximation with torus error <9/(16P) at a common denominator P. In the same-prime situation, the exact tape lives on the grid of denominator P_max=max P_i. If P is divisible by P_max the two values coincide since they lie on the 1/P grid with distance <1/P. More generally P>9P_max/8 makes nearest-P_max-grid snapping recover the exact tape. Their intended unequal-precision use need not meet this bound, so do not read an exact recurrence ideal off the rounded output. This distinction is the same one needed when passing from a pooled Rule 90 read to the underlying named source modes.
