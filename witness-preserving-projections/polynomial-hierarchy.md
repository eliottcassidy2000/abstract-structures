# Polynomial hierarchy: a projection must preserve strategies, not just replies

**Status.** The target is strictness of every level of the ordinary Boolean polynomial hierarchy, without an oracle. This is a research track, not a solution. For k≥1, equality Σ_k^P=Π_k^P collapses all higher levels: prepend an existential block to a Π_k predicate, rewrite it as a Σ_k predicate and merge the two existential blocks. Complement and iterate. Equality of consecutive Σ levels implies this hypothesis since Π_k embeds in Σ_(k+1) with a dummy block.

## Read the proof mechanism and its stopping point

[Rossman–Servedio–Tan, *An average-case depth hierarchy theorem*, §§2, 4, 9–11](https://arxiv.org/pdf/1504.03398). Their explicit Sipser-type function has a shallow alternating tree. Random projections can both pin inputs and identify surviving inputs with one new variable per block. Identifying all inputs of a bottom AND or OR gate is exactly what lets the target retain a prescribed shallower copy. The switching lemma makes a different promise about a competing small-width DNF/CNF: after the same projection it usually has a small decision tree. In the proof a canonical bad decision-tree path is encoded by a heavier modified restriction plus auxiliary bits, with a decoder to bound the bad mass. They also control the target's residual bias. Without that last check, simplifying the competitor could be vacuous if the target had become constant. The oracle reduction in §2 uses independent large blocks of oracle bits. Random-oracle noncollapse does not erase that oracle.

[Istrate, October 2026 preprint](https://arxiv.org/abs/2610.05315) reports a stronger immune-language separation using a rare-or-wrong argument. Its quantifier still ranges over random oracles. It is a follow-up source for the independence bookkeeping, not an unrelativized result.

**Algebraic stopping point.** The owner-linked [OpenAI paths/trees/grids manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/build/main.tex) claims separations in Valiant's arithmetic models. Its actual local-to-global device is described in [the cuts chapter](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/build/cuts.tex): coefficient arrays are products of equality wires, each wire crossing a partition contributes a rank factor q, and a common price is intended to compare summands with different low-rank cuts. Neither the claim nor that technique supplies a reduction to unrelativized alternating Boolean verification.

## Exact toy transfer: interface compression in a ∀∃ problem

Let a finite relation R(x,y) specify legal replies. A projection f of the first move is sufficient for a winning response depending only on f(x) exactly when
```
for each u in image(f), intersection_{x:f(x)=u} {y:R(x,y)} is nonempty.
```
Proof: a surviving witness has to work for every original x in the fiber; one common reply per fiber gives the reverse implication. Merely guessing a reply separately for each lift of x certifies the wrong quantifier. For two binary moves, R(x,y)=[x=y] is a minimal hostile test: every row and column has a reply, but forgetting x destroys the strategy.

Even all proper subfamilies of histories can pass: take r histories and r replies, where history i rules out only reply i. Every proper group of histories admits a common reply, yet compressing all histories to one label fails. This is an exact finite obstruction, not a hierarchy lower bound. For more alternating blocks the next test is to carry compatible prefix strategies and compare the resulting size with the polynomial-time budget; a set of separately satisfiable local projections is not the right object.

## Connection to prior work

The same question appears in [Darby shared-edge role changes](https://github.com/eliottcassidy2000/math/commit/a81e340c09edf931b08e3b8f478d4c402dbeb05e): keeping one compatible shared edge says nothing about choosing one law compatible with every overlapping history. It also appears in the [exact tag-triangle routing lemma](https://github.com/eliottcassidy2000/math/commit/cc3ddb2706033b4aac8b43a0469df1ec3621c98c), where inconsistent local choices cause an explicit two-repair triangle. The transfers concern witness dependence; neither graph model simulates the full polynomial hierarchy.
