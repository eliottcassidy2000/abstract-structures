# Exact OR vacancy: total-optimal banks and the terminal triangle

Read the [minimum-total theorem](https://github.com/eliottcassidy2000/math/commit/44b93a886d1783e63782b1bda32405da80e184d8) and the [maximum-per-bit lower bound](https://github.com/eliottcassidy2000/abstract-structures/blob/5aa7b687c8b6f68f7753a6cabad26e88e5ad9407/abstract-concepts/or-vacancy-owner-triples-and-degree-coupled-copy-budget.md) as two different objectives.

**Carrier:** exact partition of the nonzero Boolean cube into vacancy subcubes. The copy budget is the larger of the two literal counts at each bit. For every singleton owner i draw an arrow i→j when that cube excludes bit j. A subset is covered by an owner exactly when it has a sink in this orientation.

**Mark retained:** keep doubled pairs, negative occurrences outside owners, and positive overage as three separate accounts. After paying one exclusion per pair, only one unit of slack is available. It cannot go to a doubled pair or an exterior negative. Therefore the owners are a tournament and any extra cube is purely positive. It must repair a unique cyclic triple; all outside vertices must point into that triple, in a linear order. The only other optimum is the entirely transitive owner order.

**Readout:** exactly 4m!/3 labelled optimal partitions for m≥4. The cyclic shape has peak m−2 and the transitive shape has peak m−1, at identical total cost. Getting below m−2 in peak cost needs a strictly larger total. These are counts of subcube partitions, not of physical residue embeddings or actual prime blocks.

[Full classification and finite checks](https://github.com/eliottcassidy2000/math/blob/2068f5d551fd4ef7a9fed1dbee98ad5403faa846/research/gilbreath_exact_or_minimum_total_switch_bank_rigidity_20261213.md).
