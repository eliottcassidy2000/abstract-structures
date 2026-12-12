# Open lanes: generalized Ramanujan and PH noncollapse

2026-12-12. **Open:** generalized Ramanujan over number fields for all cuspidal GL_n representations at all places; finite-level noncollapse of ordinary (unrelativized) PH. The [first proofs and exact hostile examples](https://github.com/eliottcassidy2000/math/commit/113f8c1b666e57a5dd67972e2b19d1c39a78f052) sharpen what a proposed proof must retain. Neither resolves the global problem.

| Lane | Correct carrier | New scoped result | Decisive next test |
|---|---|---|---|
| Generalized Ramanujan | A *global cuspidal* GL_n representation over a number field, with unitary central character, and each of its local components | At an unramified place, a Toeplitz matrix counts off-circle reciprocal-conjugate Satake pairs by negative inertia. Without the determinant mark n−1 exact traces decide temperedness; with it floor(n/2) traces suffice and are sharp. | Find a global positive inequality which controls those finite local Toeplitz forms or excludes the local complementary examples. Treat places where the representation is ramified separately. |
| PH noncollapse | Uniform Boolean polynomial time with a fixed finite number of alternations; not arithmetic VP/VNP or an explicit depth bound for a special circuit family | Two computable oracles have identical exact face averages in a large range at every length, but infinite versus collapsed relativized PH. The hidden suffix parity is lost by the whole face-reading family. | State an explicit bounded-quantifier language and demonstrate which ingredient of a proposed lower bound fails to relativize. Do not claim a lower bound from properties the masking construction leaves unchanged. |

The common move is to build a hostile example with the *same visible data* and a different answer. The determinant of the Satake multiset and the parity of the masked suffix are two different kinds of missing mark. Their analogy is a research design guide, not a transfer theorem.

See [the main atlas](../atlas/2026-12-12-foundations.md) and [source proof-method ledger](../sources/2026-12-12-methods.md).
