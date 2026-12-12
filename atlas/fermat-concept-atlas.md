# Fermat’s cross-session concept atlas

This is a seeded index of 47 mathematical motifs, not a completion claim. Each record names the carrier, what a proof actually does, and the boundary that stops the analogy. The source links are public pinned proof files or primary manuscript sources. Trust is provenance, not a substitute for verification. A repeated numeral alone belongs in [numerology](https://github.com/eliottcassidy2000/numerology).

## Common language: a marked interface and a test it must survive

- **Carrier + equivalence.** What lives on the two sides, and when are two realizations declared the same? For example, a marked matrix, a tournament up to switching, and an unmarked tournament are three different carriers.
- **Composition + witness.** Give the map explicitly: sum over paths, glue a boundary, compose a Frobenius lift, alternate quantifier blocks, or move between power sums and elementary symmetric functions. Keep the data needed to reproduce it.
- **Observation + resource.** Separate exact rank, precision, erased or erroneous measurements, and feasible computational resources. “There exists a witness” and “a verifier finds it at this depth” are not the same assertion.
- **Failure + next test.** Prefer the smallest countermodel. Same proper marginals, different joint answer; real lifts with no integral lift; finite checks with opposite infinite completions; full rank with lost digits.
- **Evidence types.** Proved on carrier, finite-exact, source proof read, conditional, analogy/queue, research program. New cards should keep claims at the smallest justified scope. Cards are searchable in the [machine-readable index](fermat-concept-index.json).

The graphs of relations between cards are meant to organize proofs, not merely names. Example paths:
- **cross-cut → path-product → seam-orbits → pfaffian-seam → quartic:** a chart can encode freely while passing to a quotient costs information, and connectivity tells which missing comparisons can be repaired.
- **absorb → g-lift → right-triangle → precision-path → newton-row:** preserve the cross term, then ask exactly how many digits the composed witness determines.
- **pants → mixed-torsion → smith-joint → frame-obstruction:** equal small views need not give a joint object. Mark and test the obstruction, rather than averaging it away.
- **machine-recursion → rule30 → jet-history → ordinal-592:** a finite gate and a recursively coded infinite object can share a mechanism without sharing an asymptotic theorem.
- **hecke-escape → newton-row** suggests reading structure through a deliberately chosen family of operators, but does not turn geometric noncancellation into number-field automorphic temperedness.

## Tournament charts and recursive towers

### cross-cut: Free square chart

**Carrier:** Two labeled shores with their matching arcs frozen  
**Method:** An off-diagonal m×m binary matrix is an exact m(m−1)-cube of arc flips; the reverse block is J−Mᵗ.  
**Boundary:** A single amalgamation over a shared core has one free seam, not an entire matrix.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_tournament_matrix_seam_frobenius_read_20261212.md).

### seam-orbits: Marked fillings versus quotient classes

**Carrier:** A common core and r named tips  
**Method:** Orient tip edges independently; take orbits only after gluing and keep marked parent maps.  
**Boundary:** Identical and opposite tip views give different unmarked fiber sizes over the same core.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_tournament_matrix_seam_frobenius_read_20261212.md).

### path-product: Ordered-bank matrix multiplication

**Carrier:** Disjoint row, intermediate and column banks  
**Method:** Sum over the intermediate bank to count two-step paths; changing semiring changes existence versus multiplicity.  
**Boundary:** Not a multiplication of unmarked tournaments.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_tournament_matrix_seam_frobenius_read_20261212.md).

### colored-arcs: Endpoint reversal and p-option arcs

**Carrier:** An arc palette with an involution  
**Method:** Reverse the palette when interchanging endpoints; skew palettes include a possible fixed color.  
**Boundary:** A reversal-fixed zero is not a directed arc of an ordinary tournament.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_tournament_matrix_seam_frobenius_read_20261212.md).

### pfaffian-seam: Tetrahedral seam detector

**Carrier:** Four-cards through a marked seam  
**Method:** Pfaffian B_ij s−(u_i v_j−u_j v_i); supported reads form a cut code. A spanning tree is optimal without errors.  
**Boundary:** Spectrum can miss a seam that some four-cards detect; edge connectivity, not mere count, buys error correction.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_tournament_matrix_seam_frobenius_read_20261212.md).

### quartic: Exact fourth trace with sign faults

**Carrier:** Prime-tagged skew adjacency, a marked subset of root edges  
**Method:** XOR tags isolate selected four-cycles; their products form a comparison cut code of distance min(2k,n−3).  
**Boundary:** Faults in extracted signs are not rounding errors on the scalar trace.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/commit/1b8e7b32c14685237d315696ae759b48b3ca78f6).

### rule30: Rule 30 as a growing cone

**Carrier:** A marked tournament tower carrying a binary row  
**Method:** Keep old induced boards; use the two fresh wings to read the next row. Eight four-vertex Hamilton-anchored chord states encode the local gate.  
**Boundary:** Fixed prefixes and moving center columns are different probes; triangle/square/hexagonal visual resemblance is not an equivalence.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_rule30_nested_odd_tournament_20261211.md).

### tower-rigidity: Forgetting the root versus forgetting all labels

**Carrier:** The infinite Rule 30 tournament  
**Method:** Local degrees and windows recover a recognizable backbone for cofinite embeddings.  
**Boundary:** Cofinite self-embedding rigidity does not settle embeddings with infinite complement.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_rule30_unpointed_tournament_rigidity_20261211.md).

### dyadic-rim: The two Rule 30 wings as an observer

**Carrier:** Two boundary rows at fixed depth  
**Method:** Use spatial recursion to transfer eventual dyadic boundary clocks.  
**Boundary:** Does not settle the center sequence or its statistical behavior.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_rule30_tournament_dyadic_extension_boundary_20261211.md).

### number-perspectives: Dimensions as a ledger of perspectives

**Carrier:** Marked roots, deletion cards, converse and merged metagraph  
**Method:** Distinguish actual counts, pointed views, unmarked isoclasses, and orbit weights; test next-size adjacency using exact extension fibers.  
**Boundary:** The observed order-three/four coincidences are prompts; no universal count-by-dimension law.  
**Scope:** `research-program`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/bucket_tetrahedron_absorption_carry_20261208/README.md).

## Operations, carries, odd cycles and numeral anchors

### absorb: Absorption is not carrying

**Carrier:** Four marked metagraph buckets  
**Method:** f=max realizes absorption; replacing it by lcm produces the exact coprimality-dependent failure factor AB/gcd(A,B)^2.  
**Boundary:** A metric-nearly-balanced split can be the arithmetically most nonabsorbing.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/bucket_tetrahedron_absorption_carry_20261208/README.md).

### g-lift: Quotient–remainder completion

**Carrier:** A marked integer product  
**Method:** Store x=r+Mk and y=s+Ml; four slots rs,rl,ks,kl pass through regrouping with their weights.  
**Boundary:** A residue alone leaves unbounded lifts; the literal fixed-point equation collapses.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_recursive_operation_tetrahedron_precision_20261211.md).

### right-triangle: Operation triangle and hidden tetrahedron

**Carrier:** Gaussian products and outer-product slots  
**Method:** AD=BC cancels cross terms; the legs are A−D and B+C and the norm multiplies. Repeated input gives an exponentiated norm.  
**Boundary:** This realizes roles for +,* and exponentiation; it is not an identity between three arbitrary ordinary operations.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_recursive_operation_tetrahedron_precision_20261211.md).

### precision-path: Least-resistance path as an exact budget

**Carrier:** Rank-one product table with valuations marked  
**Method:** Threshold connectivity computes max_paths min_edges precision; multiply a cut component by a unit for sharpness.  
**Boundary:** Missing valuation marks or bounded digit alphabets can invalidate the lifting model.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_recursive_operation_tetrahedron_precision_20261211.md).

### zeckendorf: Zeckendorf–Ferrers carries

**Carrier:** Nonadjacent Fibonacci words and arrangement charts  
**Method:** Retain signed local carries and whether the representation is a geometric Ferrers layer or a numeric word.  
**Boundary:** Same integer does not identify placements or continuation under a new split.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md).

### move-tetrahedron: Parent plus three primitive children

**Carrier:** Berggren matrices on primitive right triangles  
**Method:** Keep three branch matrices and the parent frame; compare their boundary data with a planar or tetrahedral scaffold.  
**Boundary:** A ternary tree is not automatically a Moore graph; branching count alone supplies no simple-group action.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/ternary_anchor_bucket_tetrahedron_20261208/README.md).

### moore: Odd cycles versus cubic Moore geometry

**Carrier:** Marked degree-two and cubic comparison rails  
**Method:** Test girth/diameter and transport of finite symmetry rather than using order as a proxy.  
**Boundary:** Petersen is a scoped cubic case; the five known Fermat primes do not classify every nearby construction.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_orientation_cubic_moore_transition_20261209.md).

### fermat-clock: Fermat doubling and integral realization

**Carrier:** Nonzero residues modulo a Fermat number  
**Method:** Compare the real character of the full doubling permutation with a Clifford spin lift, then test unit-residue dimensions.  
**Boundary:** Full real clock survives compositeness; an integral signed-permutation realization is a separate test.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_bott_doubling_gaussian_petersen_spin_20261209.md).

### golay-centroid: Golay centroid as a marked fiber

**Carrier:** Perfect binary length-23 decoding and centroid  
**Method:** Translation sends centroid to centroid and divides 2,047 nonzero leaders into 23 cells of 89. Inspect triples via affine orbits and Paley orientation.  
**Boundary:** 89=2047/23 is not evidence about 55|34; centroid is not a multiplicative field map.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/littlewood_golay_centroid_stabilizer_and_paley_tetrahedral_seams_20261212.md).

### century-rail: The prime quartet, 89, and century shifts

**Carrier:** Offsets around 105, directions on finite clocks  
**Method:** Center 101,103,107,109 at 105, then compare signed offset pairs with doubling and reversal. Test one congruence at a time.  
**Boundary:** 89≡−11 mod 100 and inverse doubling mod 23 are different facts; rational synchronization is stronger than agreement in each modulus.  
**Scope:** `scoped-comparison`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/research/golay89-prime-rails-paley-pants-and-ordinal-switches.md).

### five-golay: Ternary Golay and the number 11

**Carrier:** Radius-two ternary syndrome space  
**Method:** 1+2·11+4·binom(11,2)=3^5, hence 3^5−1=2·11². Keep Hamming weights and paths rather than saying a clock is a code.  
**Boundary:** Collatz modular aliases or equal counts do not imply a coding-theoretic equivalence.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/littlewood_ternary_golay_centroid_rank_one_second_moment_20261212.md).

### collatz-packets: Affine return versus modular alias

**Carrier:** A marked parity word with rational affine map  
**Method:** Compose slope and offset; keep both in the packet. Compare rational equality, fixed points and residue aliases separately.  
**Boundary:** A finite return at 31 or equal slope is not rational synchronization, and no test here establishes descent for all integers.  
**Scope:** `scoped-comparison`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_count_neutral_tournament_packets_20261209.md).

### numeral-hypotheses: Preserving small coincidences without promotion

**Carrier:** 64 two-level patterns, 27 and 4, 1024, 89, ±100, 23–25  
**Method:** Record each occurrence with its units, normalization and construction. Demand an explicit map before promoting a coincidence.  
**Boundary:** The cubic discriminant expression has a squared coefficient (4a³+27b² in the standard short Weierstrass chart); don't silently identify it with every appearance of 4 or 27.  
**Scope:** `analogy-queue`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/research_continuation_map_20261208.md).

## Arithmetic geometry and local-to-global tests

### shtuka-target: Absolute shtuka and F₁

**Carrier:** Habiro and analytic comparison as the target; finite Artin and cyclotomic charts as controls  
**Method:** Keep arithmetic Frobenius, torsion, convergence and descent as separate tests. Start from Scholze’s definition, not a finite game.  
**Boundary:** None of the following finite charts constructs the full absolute object.  
**Scope:** `research-program`. [Scholze’s course notes](https://archive.mpim-bonn.mpg.de/id/eprint/5155/); [Garoufalidis–Scholze–Wheeler–Zagier on the number-field Habiro ring](https://arxiv.org/abs/2412.04241).

### frame-obstruction: Separate local frames may not glue

**Carrier:** Mod-3 Artin/Habiro comparison with marked returns  
**Method:** Use a common refinement and inspect the intersection of compatible frame sets, not their cardinalities separately.  
**Boundary:** Both single-return sets have 81 elements in the control, yet their intersection is empty.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_absolute_shtuka_habiro_split_chart_control_20261210.md).

### kummer-tower: Braided local returns and wild lifts

**Carrier:** Kummer blocks, marked primes and successive digits  
**Method:** Separate commutation after reduction, actual lift commutation, and normalization; measure ramification as an obstruction.  
**Boundary:** An invariant space of the right dimension can still fail to carry a compatible integral frame.  
**Scope:** `scoped-comparison`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_habiro_free_class_two_pro_p_split_tower_20261211.md).

### newton-row: Evaluation orbits lose digit precision

**Carrier:** Product of local unit sets and cosets  
**Method:** Use Newton bases and primitive rows; factorial and congruence terms give exact Smith exponents on product blocks.  
**Boundary:** Full rational span ≠ unit index; a correlated Galois orbit still needs a proof beyond the product block.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/commit/fca54a6d1ad3ea03dc0c43644703c95fe1cc6ad4).

### pants: Pair-of-pants seam for Roth

**Carrier:** Odd elliptic torsion subgroup and marked boundary holonomies  
**Method:** Boundary sum x−2y+z=0; Fourier character orthogonality counts progressions. Roth's quantitative step is a density increment.  
**Boundary:** Bare Lefschetz/fixed-point counts do not see the subset; this does not improve the classical Roth rate.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_pair_of_pants_elliptic_roth_five_fermat_20261211.md).

### mixed-torsion: Five Fermat CRT packets can conceal a mixed relation

**Carrier:** Finite products of odd torsion groups  
**Method:** Use matching all proper coordinate projections and compare the full mixed Fourier sector in the pants count.  
**Boundary:** Exact mixed obstruction is not a statement about all analytic Habiro sheaves or point counts of unrelated curves.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_dense_crt_pants_marginal_collision_20261211.md).

### elliptic-models: Finite elliptic companions versus actual uniform descent

**Carrier:** Marked Frobenius at good places, torsion-reduction model  
**Method:** Keep the reduction place and the markings. Compare fixed sets, traces and kernels separately.  
**Boundary:** Identical small torsion cycle type can coexist with different Frobenius traces; default to direct comparison.  
**Scope:** `scoped-comparison`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_pair_of_pants_elliptic_roth_five_fermat_20261211.md).

### period-boundary: Path-period discrepancy

**Carrier:** Complex exponential graph and marked Kummer paths  
**Method:** The source uses dz−dy/y, an arithmetic orbit of an evaluation row, a mean-jet bound with common embeddings and then a divisor residue.  
**Boundary:** The release claims full Schanuel and includes a matching Lean solution; release PR says Lean and Comparator were not run. No independent verification here.  
**Scope:** `source-claim`. [Source](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md#december-12-2026).

### smith-joint: Joint Smith law from a common input

**Carrier:** Shifted matrices A+B_i over Z/p^h  
**Method:** Kernel prescriptions descend iff ker Σ⊂ker ΣB_iᵗ; count extensions after diagonalizing the sum submodule, then invert containment.  
**Boundary:** Pairwise laws can miss a triple event; independent samples lose the common-input correlation.  
**Scope:** `source-proof-read`. [Source](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec10/JointSmithLaws.tex).

### initial-loss: Monomial degeneration can erase Frobenius rank

**Carrier:** Graded nilpotent algebras in characteristic p  
**Method:** Use pure powers and choose the largest monomial of degree p. A basepoint-free relation has a leading pure power after every coordinate change.  
**Boundary:** Equal dimension of original and initial quotient does not preserve Frobenius rank.  
**Scope:** `source-proof-read`. [Source](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec10/FrobeniusRank.tex).

### hecke-escape: Escape to one Hecke source

**Carrier:** Good cyclic correspondences on non-CM X₁(N)  
**Method:** An extremal target in a product of local lattice trees isolates one source; on its marked fiber diamond-character annihilators remain.  
**Boundary:** Unique branch is a marked divisor argument, not temperedness of an arbitrary global representation.  
**Scope:** `source-proof-read`. [Source](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec10/HeckeEscape.tex).

## Proof interfaces, open problems and finite certificates

### gilbreath: Gilbreath parity versus nonlinear prime folds

**Carrier:** Consecutive-prime absolute-difference triangle, or an explicit surrogate board  
**Method:** Parity evolves linearly, but actual size requires absolute values and consecutive-prime information. A four-hub code finds optimal winding reads.  
**Boundary:** Surrogate agreement modulo a wheel is not prime realization, and parity does not force first entry 1.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_gilbreath_phase_sector_optimized_reads_20261212.md).

### machine-recursion: Literal automata versus scalar recurrence

**Carrier:** Tournament tape words, FRACTRAN, Rule 30 and finite interfaces  
**Method:** Compile a specified state update and replay it; track whether endpoint registers, phase and edits survive.  
**Boundary:** A fast arithmetic simulator proves neither Collatz termination nor occupancy of every odd count.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/blob/7578ae89ff46c92a082840e0880582b6930898e2/05-knowledge/results/session221_computation_to_construction_20261107/README.md).

### jet-history: Continuity can keep an entire binary past

**Carrier:** Perturbed squaring maps with a backward coupling  
**Method:** Inverse-branch contraction constructs a bounded symbolic orbit; compare the first Taylor coefficient whose path reaches a changed sign.  
**Boundary:** Two square-zero couplings can retain radically different histories; nilpotence alone is insufficient.  
**Scope:** `source-proof-read`. [Source](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec10/HistoryJets.tex).

### assoc-gate: Local triple relations build a global associative locus

**Carrier:** Marked based multiplication with square-zero cross blocks  
**Method:** Write uv=w as a single associator coefficient; any polynomial system compiles by adding product variables. Squaring chains give poor repair exponents.  
**Boundary:** Exact testing and robust approximate repair are different; eigenvalues of left multiplication can miss the chart's equations.  
**Scope:** `source-proof-read`. [Source](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec10/AssociatorError.tex).

### word-charges: Planar face charges and global word representation

**Carrier:** Plane graph with primal labels and dual cuts  
**Method:** Translate cycle imbalance to face divergence. Match edge sides to prescribed counts, then use semi-transitive orientation to construct words.  
**Boundary:** Primal clique status changes the cut bound. This is not a universal encoding of all graph constraints by a single total charge.  
**Scope:** `source-proof-read`. [Source](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec12/FaceCharges.tex).

### ordinal-592: Isolated cone versus whole ordinal host

**Carrier:** Finite shift cones inside a countable partition-ordinal graph  
**Method:** Thin to a spreadable row-tape model and optimize the oriented tag kernel; then test compatibility between overlapping cones.  
**Boundary:** 28/43 is for an isolated cone. Different edge roles in nested cones matter; no proof of #592 or prize claim.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/commit/f5d30ad23a717d2f717cb83438c0be4ae7f09612).

### triangle-books: One incidence identity at different density scales

**Carrier:** Triangle degree-sum #1033 and bounded-book #600  
**Method:** Sum D(T)−n to obtain ∑b(e)^2 minus missing-neighbor and K₄ terms. Compare regular wings with the same degrees.  
**Boundary:** A linear difference in maximum book can survive identical maximum triangle degree sums; neither asymptotic #600 limit follows.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/commit/98b982eda5bbced348ed55dc8c45b2d5d0f40928).

### tensor-cap: Clean-triangle prefix gates

**Carrier:** Categorical powers of a graph whose old edges have unique pages  
**Method:** Gate a later insertion only on untouched old triangles earlier in the product. A clean contact cannot take a new page.  
**Boundary:** Fixed masks, heterogeneous seeds and endpoint-dependent gates are different optimization classes.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/commit/0bda3da403cdf51f1e21fa6a6aceadfa1e0c7f31).

### moment-cuts: Prouhet–Tarry–Escott and hidden cuts

**Carrier:** Strict multipartite profiles  
**Method:** Convert each pair perturbation to a signed tent; interval Vandermonde cofactors quantify local cut motion.  
**Boundary:** All shapes exist locally over the real algebraic numbers; this does not give rational or integer witnesses.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/commit/b4fb7604de63d87da0921a36bf2b597e8984219b).

### pollock-runs: Polynomial and Pell tracks versus pointwise coverage

**Carrier:** Five tetrahedral indices with signed offsets  
**Method:** Lock lower weighted moments across rows, then vary a cubic term. Compare disjointness, width, density and pointwise coverage separately.  
**Boundary:** An all-parameter run along chosen slopes does not settle Pollock.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/commit/7c444ff5930e3c9bcd0b24305044dce03762efa7).

### chan-pak: Hamilton-path counts and missing values

**Carrier:** Strong tournaments with marked root ports  
**Method:** Use path-cover operators and keep legal source attachments, then independently test scalar counts by endpoint recurrence.  
**Boundary:** A congruence carrier or finite witnessed interval is not the all-odd spectrum theorem.  
**Scope:** `scoped-comparison`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/chanpak_second_gap_latin_switch_and_parallel_tests_20261209.md).

### hall: External proof intake as a reusable pattern

**Carrier:** Swarm preprints, hypercube embeddings and pair-report Hall  
**Method:** Pin theorem and proof dependencies; isolate a Hall step, optimize it and retain its failing incomplete-coverage example.  
**Boundary:** A sharper local lemma is not an independent verification of an entire external claim.  
**Scope:** `proved-on-carrier`. [Source](https://github.com/eliottcassidy2000/math/commit/9b08004b45eaa6e54afb59297095f877279727f7).

### lrc: Lonely Runner as time windows and arithmetic cuts

**Carrier:** Distance on a circle, wheel and Ferrers charts  
**Method:** Separate endpoint order, metric loneliness and simultaneous divisibility. Carry explicit phase and coverings rather than treating all as a binary tournament.  
**Boundary:** Claimed reductions need completeness of guards; exact local covers do not settle the global conjecture.  
**Scope:** `research-program`. [Source](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/squaresum_prime_ports_ferrers_65_20261209.md).
