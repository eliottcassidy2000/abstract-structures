# Cubic trace plus a low-residue quintic read

For prime p define the scalar extension polynomials D₃(a)=a³−3pa, D₅(a)=a⁵−5pa³+5p²a, from the Frobenius polynomial X²−aX+p. Extend the [cubic/quintic comparison](https://github.com/eliottcassidy2000/math/blob/848f9b03cb18bc2f5fe2e5df7e90423b06db6c58/research/euler-elliptic-cubic-quintic-traces-all-curves.md) in a different direction: how many residue digits of the extra read suffice?

## Exact cubic, cheap fifth measurement

For every p≠3, exact D₃ and D₅ modulo p determine the integer a, without Hasse. Indeed, a collision a≠b on the exact cubic forces a²+ab+b²=3p. Modulo p, if a or b is zero then both are, impossible because p² does not divide 3p. If a=b modulo p then the same quadratic identity gives 3a²=0 modulo p, again impossible. So a/b is a nontrivial cube root of unity modulo p. Since D₅ reduces to a⁵, equality of the fifth residues would force that ratio to have order dividing five as well.

At p=3, the only nontrivial cubic fiber is {−3,0,3}. To see it, reduce the quadratic identity modulo 3 to get a≡b. Substituting b=a+3h and reducing modulo 9 gives 3a²=0 modulo 9, so both are divisible by 3; dividing by 9 leaves the norm-one equation. Their fifth traces are 27,0,−27, respectively. Thus exact cubic plus quintic modulo 81 suffices, and modulo 27 fails. In particular the exception in the linked early note is an exception to the cubic read alone, not to the two exact reads. This agrees with the [independent exact fifth-trace result](https://github.com/eliottcassidy2000/math/blob/a58b6ad30321aa72c6a84203058a92fca902a2b6/research/cauchy-elliptic-extension-trace-collision-classes.md).

## Two low-residue reads

In fact both traces can be read modulo p to get the base residue. For U=D₃(a), V=D₅(a) modulo p, U=0 gives a=0; otherwise a=U²/V. At p≥17 the Hasse interval has length 4√p<p, so the residue has at most one Hasse lift. This recovers the local factor from **two residues**, not two exact point counts. It does not reconstruct a marked descent map or the global BSD rank.

More generally, on nonzero base residues a bank with degrees d_i separates exactly when gcd(p−1,d₁,…,d_s)=1: equality of the reduced reads means that the ratio lies in the common root-of-unity subgroup. If some d_i in the bank is not a multiple of p, then inside any fixed nonzero residue class the corresponding extension polynomial preserves p-adic separation at every precision, since its divided difference reduces to d_i a^(d_i−1). This statement concerns scalar trace precision only.

## Three archive checks

- [Unit-distance conjugate norms](https://github.com/eliottcassidy2000/math/blob/0ea63731641483236eca62f53278de804f3b67bc/07-reflections/unit-distance-tournament-connections.md): keeping the root product constrains which ambiguity is admissible. For the modular decoder, keep the field prime and reduce the trace before inverting.
- [Lonely-runner fill-one perturbation](https://github.com/eliottcassidy2000/math/blob/9bdf30d74900846808e1e7976d6a98ee8ab21dd5/01-canon/theorems/THM-1003-fill1-perturbation-base-case.md): isolate and repair the exceptional zero-projection fiber instead of changing the whole case. The analogous exceptional fiber here is explicitly the three traces at p=3.
- [Real cubic matrix audit](https://github.com/eliottcassidy2000/math/blob/3b7d443834420639600fd84d6fdcae2098dcbea3/05-knowledge/results/continuing15_20260909_universal_cubic_audit.md): hypotheses on the low trace distinguish a true obstruction from an estimate. Here the cubic is used as an exact equality in the first decoder and only a residue in the second; the two guarantees have different hypotheses.

For the prime-lane comparison, a low residue is sufficient only when its read map has controlled fibers. Balanced endpoint populations can still leave all even lane masks, unlike full coarse endpoint labels. This is a transfer of the fiber test, not a claim about Gilbreath's conjecture.
