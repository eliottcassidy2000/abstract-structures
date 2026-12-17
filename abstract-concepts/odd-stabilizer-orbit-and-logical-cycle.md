# Odd stabilizer orbit versus symmetric logical cycle

**Carrier:** substitute nonempty vertex blocks into a graph with a marked simplicial face rule (for tournaments, the transitive-set complex). **Mark:** the block projection and the group acting on it, with ordinary and converse symmetries distinguished.

**Lift:** if each vertex stabilizer has an odd orbit in its block, choose its binary orbit vector. Tensor those vectors across every face. Each vector has augmentation one, so the tensor construction is a genuine equivariant chain section. Conversely even the degree-zero section forces an augmentation-one invariant vector in each block.

**Failure test:** an even block need not obstruct anything under an odd group. An orientation-preserving finite tournament automorphism cannot transpose an arc, so the group is odd; a converse involution can produce the obstruction. But failure in degree zero does not prove failure to lift a single homological state: a doubled directed triangle has no fully signed-equivariant chain section and still has a signed-invariant cycle projecting to its old loop.

**Recursion:** after choosing the orbit weights, expand the fine complex by the named set of active detail fibres. The contribution of such a set is the tensor of its augmentation kernels with its *actual* link in the old face complex. This separates inherited homology from new modes without assuming that an unmarked pair graph determines which modes exist.

[Proof, triangle iteration, and hypergraph archive crosswalk](https://github.com/eliottcassidy2000/math/blob/9ea2c645f466b79e8968c8411c8ea361439e522a/research/tournament-refinement-equivariant-splits-and-hypergraph-recursion.md).
