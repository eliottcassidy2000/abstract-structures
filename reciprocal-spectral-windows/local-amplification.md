# Ramanujan for GL(n): isolate a place, then amplify the surviving exponent

**Status.** Research track, not a solution. Over a number field F the target is temperedness of every local component of every cuspidal automorphic GL(n) representation with unitary central character. At an unramified finite place this says that each normalized Satake parameter has modulus one. The local representation, not just a single Euler coefficient, is the object at ramified and archimedean places.

## Read the actual proof mechanism

[Blomer–Brumley, *On the Ramanujan conjecture over number fields*, Theorems 1–2 and §§4–7](https://arxiv.org/pdf/1003.0559#page=3). Their theorem gives the established bounds 7/64, 5/14 and 9/22 for ranks 2, 3 and 4 in their all-place normalization. A positive exponent bound is not temperedness. Their symmetric-square input has degree d=n(n+1)/2. They build a product of local test functions, periodize over the group of S-units rather than pretend those translates are finite, and use an S-adic Voronoi identity from the functional equation. Averaging auxiliary primes isolates the selected local term on the original side; the transformed side has a different dependence on the averaging range. In §6 the chosen range explicitly balances those two errors before the local exponent tends to its bound. In the real-quadratic comparison in §7, a local Mellin pole might be canceled by a zero of the twisted global function; nonvanishing on part of the family makes that pole informative. These are two ways of making a local obstruction survive a global comparison, not an inference from positivity of an arbitrary coefficient.

[Newton–Thorne, Hilbert modular symmetric powers](https://annals.math.princeton.edu/2026/203-1/p04) gives a supply of arbitrarily high lifts for its regular-weight Hilbert modular class. The paper uses automorphy lifting and congruence/level arguments in that class. This does not produce the corresponding tower for arbitrary cuspidal GL(n) or arbitrary Maass forms.

## Local exact control: the number of traces needed depends on what you ask

Take a finite normalized parameter list α_1,…,α_n. Write p_k=Σ α_i^k, and h_k=[t^k]∏(1−α_i t)^(-1), the character of the k-th symmetric power. Then
```
limsup |h_k|^(1/k) = max_i |α_i|.
```
Proof: the reciprocal polynomial has numerator one, so its nearest pole cannot cancel. The Cauchy–Hadamard radius supplies the equality. For fixed n the first n power sums determine any parameter multiset by Newton's identities. For a unitary duality-symmetric spectrum, the known determinant and the first floor(n/2) traces already suffice, and that prefix length is sharp. See the [self-inversive half-trace proof](https://github.com/eliottcassidy2000/math/blob/0ef5ce4d80db7ca0156214a0a04c98935a13d7df/research/lagrange_ramanujan_self_inversive_half_trace_gate_20261212.md). This is exact reconstruction, not a claim about rounded data.

**Hostile control against using a shallow trace bank.** For n=2m choose formal parameters {r ζ^j,r^(-1)ζ^j : 0≤j<m}, where ζ is a primitive m-th root, r>1. Their product has modulus one and their multiset is invariant under α↦1/conjugate(α), yet p_1=…=p_(m−1)=0, just as in the tempered case r=1. The first difference is p_m=m(r^m+r^(−m)). This is a finite algebraic counterexample to that readout, not a construction of a non-tempered global cusp form.

## What would turn amplification into an actual theorem?

If suitably normalized automorphic lifts of arbitrarily high symmetric degree k were available, with the expected local match at the chosen place and a common upper bound C on their non-tempered exponents, the eigenvalue α_i^k would force |α_i|≤q^(C/k) at an unramified place of residue norm q. Sending k to infinity would give the unit bound. Every clause is load-bearing: a geometric tensor power is not thereby an automorphic lift; an unramified comparison does not certify bad places; constants that grow linearly with k give no gain.

**Connection to the atlas.** The shallow trace example is the spectral version of a marked projection whose first probes are blind; use support recovery, pole survival, or a joint positivity test before interpreting an average. The next check is to identify, at any proposed new lift, exactly which local parameter survives its transfer and where the needed automorphy and place-by-place comparison enter.
