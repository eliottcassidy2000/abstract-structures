# Paired shears recover all marked Type II Pell rays

[Exact Erdős–Straus divisor-fiber proof and replay](https://github.com/eliottcassidy2000/math/blob/d64eb07d9dcb6d354709cd06caca73935f34e5ee/research/erdos_straus_complete_pell_rays_for_double_type_ii_rows_20261214.md). A Type II row carries the marked divisor pair (u,v), gcd g, the coprime primitive pair, squarefree coefficient b, and scale H. The sign-changing descent alternates two weighted shears until its ordered primitive state is (1,bM²), with M=mH. Reversing two successive steps is the determinant-one matrix
```
[ 1       M b     ]
[ M   1 + M² b    ]
``
on coordinates (s,t), starting at (1,M). Recover Y=Hbst and (u,v)=(g s²,g b t²) with g|H²b. This supplies a literal inverse to the marked descent and forces the *smaller* primitive divisor to be square. A modulus-only read loses the row, scale and the sign/order bookkeeping; a free matrix iteration without the seed and the gcd divisor condition does not identify Type II solutions.

The first nonbaseline return is Y=m(m²+1)(m²+2); the count of these doubled row–residue pairs beyond the baseline is O(K^(1/3+ε)). This is a finite/infinite multiplicity dictionary, not a proof that a prime hits any such residue, and not a classification of the full Erdős–Straus problem.
