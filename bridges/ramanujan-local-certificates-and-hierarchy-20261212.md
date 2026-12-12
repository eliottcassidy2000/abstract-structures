# Local certificates versus global forcing: GL_n and PH

These are distinct open research tracks. The shared language is a **testable passage** from a carrier, to observations, to the information lost, to a next task that uses genuinely new information. It is not an implication between the conjectures.

| Role | Generalized Ramanujan | Polynomial hierarchy |
|---|---|---|
| Object | Unitary cuspidal automorphic representations of GL_n over a number field | Ordinary feasible alternating computation at successive fixed polynomial-time depths |
| Exact finite read | At an unramified place: reciprocal Satake multiset → signed Toeplitz inertia; determinant plus half the trace tuple already identifies the multiset | Named quartic tournament chart → oracle bits, with at most one ambiguity per ungrounded connected component |
| What is lost | A local trace does not say how the global representation forces positivity at each place. Rank without inertia loses the distinction between circle and reciprocal-pair spectra. Ramified and archimedean tests need other data. | A finite marked chart does not decide its infinite extension. It has both a collapsing and a noncollapsing oracle extension, even when completely decoded. An oracle construction is not ordinary PH. |
| Proof mechanism worth carrying | Archimedean return data repair a residue-only selector; amplification controls unwanted terms. In function fields the missing input is supplied by actual pure shtuka cohomology, not by an abstract prime clock. | A random projection is useful only if it simplifies one side while maintaining structured complexity on the other *under the same restriction*. Rossman–Servedio–Tan make that joint comparison precise. |
| Next hostile test | Construct two local reciprocal multisets with nearly colliding roots, or with too short a trace head; test whether a proposed estimate detects a negative direction uniform in those parameters. | Complete the proposed finite chart by a finite override of TQBF and by a conditioned random oracle. What exact step is not valid in at least one completion? |

- [GL_n: proof of the sharp local inertia and trace-budget statement](https://github.com/eliottcassidy2000/math/blob/57c61a2aee7b3dba2048bea527682a7a313e1e3f/05-knowledge/results/ramanujan_gl_n_spherical_toeplitz_inertia_trace_budget_20261212.md).
- [PH: proof of the marked-quartic oracle barrier](https://github.com/eliottcassidy2000/math/blob/5213d5ca7e3b9c5552a4ffb53610677c8b8f6d06/05-knowledge/results/ramanujan_ph_absolute_vs_oracle_quartic_chart_barrier_20261212.md).
- [Recovered session cards](../cards/ramanujan-recovered-session-structures-20261212.md): use TORSION-12 for the distinction between detection and precision, PHASE-14 for exact versus approximate separation, RANK-20 for finite exposure versus extension, and FLOW-18 for when a finite decoder has an honest transport theorem.

### Primary source reading map

- **[Blomer–Brumley §§1.2–1.3](https://arxiv.org/pdf/1003.0559):** follow the selected prime-power coefficient across the congruence average, character twists, and the replacement of the naive residue condition by the number-field archimedean component.
- **[Lafforgue, Ch. VI](https://www.laurentlafforgue.org/math/fulltext.pdf) and [Scholze, Lecture IX](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=86):** keep the function-field cohomology and purity proof separate from the number-field prime-period picture.
- **[Rossman–Servedio–Tan §§7.3,8–10](https://arxiv.org/abs/1504.03398):** follow the distribution of a *single common projection* all the way to the two uses, target survival and competitor collapse. Don't export the probability-one oracle conclusion to the ordinary setting.
- **[The December release status](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md#december-12-2026):** Schanuel and the Dedekind ERH claims are separate from both of these conjectures. A claim, a formal theorem source, an independently rerun check, and a portable proof move are different things.
