# Delay can make symmetry cheap

In an index-two pure prime tower, immediate order growth identifies the two high inputs of a cross-height relation up to sign. Requiring negation symmetry rules out that triple. A delay of at least two lets the signed quotient retain a phase mod p. An adjacent subtraction changes it by one mod p even when the leading sign is forgotten: `(1+px)−(1+p(x+1+py))=−p(1+py)`.

Three successive levels tile by removing exactly one, four and four marked phases from bottom to top; the gaps tile by the affine progression identity on phases. At 3511 this reaches the sign-quotient cardinality bound at every depth; the signed constraint costs at most one triple. The proof extends to any delay ≥2 for index-two primes p≡1 mod 3. [Proof](https://github.com/eliottcassidy2000/math/blob/c1e7335a7915fbeb35677c37683ecaa0151f714b/research/schur_signed_delayed_prime_tower_exact_20261214.md).

Compare [the opposite-pair rail](antipodal-pairs-and-bottom-packet-trades.md): a long height gap is useful when sign does not matter, but it loses the very phase that allows a sign-preserving exchange. This is a transfer of what the quotient must retain, not a change of the underlying additive graph.
