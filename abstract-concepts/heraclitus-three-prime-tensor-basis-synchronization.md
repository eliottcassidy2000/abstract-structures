# Tensor can repair a three-prime marked-basis obstruction

**Aliases:** shared integral basis, finite-prime comparison, tensor synchronization.

**Carrier:** an integer column lattice with fixed column labels and reductions at named primes. A zero-loss shared basis means one set of labels is a basis in every marked reduction.

**Exact operation:** tensor the column banks, keeping both labels. In the four-column example, each label is a two-bit pair (u,v), and the three prime projections are u, v, u XOR v. At tensor order n, choose the correlation y=T x with both T and I+T invertible. This produces one basis at all three primes for every n≥2 although the original bank has no such basis.

**Preserves:** same marked primewise target indices; one actual common column selection. **Forgets:** bounds at all the other primes and the archimedean height. At two primes a matroid-intersection cut prevents full rescue if either factor already fails. This is a diagnostic for the source's one-named-sequence transport condition, not a recovered absolute shtuka.

[Proof and source crosswalk](https://github.com/eliottcassidy2000/math/blob/c6cfc8bd05f53465f45853bbe5001f397aed695f/research/heraclitus-three-prime-tensor-powers-repair-common-marked-basis.md).
