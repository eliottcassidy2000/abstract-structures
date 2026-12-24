# Two-sided local carry gluing under asynchronous shifts

Aliases: opposite-rail ratio shift, two-ended local integrality, marked CRT time transport.

**Carrier.** Bi-infinite labels (e_i,f_i) in {0,1}² with bounded integer carries Q k_(i+1)=P k_i−p e_i−q f_i, P=3^7,Q=2^11, coprime positive p,q. The carry is uniquely determined by the future real series; the same integer is given by the future Q₂ and past Q₃ sums.

**Operation and inverse.** Translate the two label tracks independently by s,t. Replace p/q by (p/q)(P/Q)^(t−s), reduce. The weighted difference of shifted local coordinates is a single rational in Z[1/6] integral at both 2 and 3, hence an integer. The real series bounds it. Shifting back is the inverse on label tapes; not necessarily a bijection of transient finite-state graphs.

**Preserves:** two-sided shift language up to conjugacy, entropy per common macro step, recurrent branching. **Forgets:** whether the separate Q₂ orbit coordinates are ordinary positive integers, and whether the separate past Q₃ coordinates equal the same rationals. This is a difference-gluing theorem, not individual global gluing.

**Witness:** at p=4403985211754027018563, q=50874864381384696707072, the marked carry has internally disjoint return loops of lengths 4 and 5. Its whole time-shift ratio orbit therefore has recurrent branching. The reachable component has 69 states, two recurrent SCCs, and only the 4/5 loop core can support a hypothetical actual positive pair. Parameter t≤10^300 or binary weight≤400 is excluded by exact prefix pruning, arbitrary larger t unresolved.

**Provenance:** [shift conjugacy](https://github.com/eliottcassidy2000/each-problem/commit/a3e049ddf324ba7529e8fbd466032ecbb73bebf7), [actual carry closure and physical bounds](https://github.com/eliottcassidy2000/each-problem/commit/39151bcff555fe4cfe6e4d3bcdc5ca48d45b0c75), [Lagrange finite prefix supply](https://github.com/eliottcassidy2000/math/blob/f117ab9f66cc3b1d82b14633aa61f1bbdd1761e1/research/lagrange-plasma-branching-loop-integer-prefix-supply.md). See also the canonical [strict shadow ratio graph](strict-shadow-ratio-graph-and-marked-crt.md). No proof of Collatz or absolute shtuka.
