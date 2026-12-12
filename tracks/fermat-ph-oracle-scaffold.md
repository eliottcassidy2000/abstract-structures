# Polynomial-hierarchy noncollapse: a thin marked scaffold can change every level

**The unrelativized Boolean question is open.** If consecutive Σ levels of PH agree at a finite level, all later levels collapse; equivalently one can ask for strict inclusion at each step. A collapse already at P=NP would collapse all of PH. [Stockmeyer's original paper](https://doi.org/10.1016/0304-3975(76)90061-X) supplies the hierarchy model. The arithmetic circuit classes in [OpenAI's Valiant-hierarchy manuscript](https://github.com/openai/math/tree/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026) are not the Boolean polynomial hierarchy. Neither that manuscript nor an ETH claim provides an unrelativized PH separation.

## Finite-read obstruction

Every finite consistent prescription of oracle bits has two completions:
1. **Collapse:** Start with TQBF and change the prescribed finite bits. Finite edits can be hard-coded and preserve all relativized levels. P^TQBF=PSPACE; bounded-depth polynomial alternation with polynomial-space TQBF queries is contained in PSPACE by depth-first enumeration, so PH^TQBF=P^TQBF.
2. **Strictness:** [Rossman–Servedio–Tan](https://arxiv.org/abs/1504.03398) show PH is infinite with probability one relative to a fair random oracle. Every consistent finite prescription defines a positive-measure cylinder and therefore contains a strict oracle.

This also rules out a uniform black-box test making a finite number of adaptive reads: finish a transcript, then complete exactly those bits in both ways. It is not a barrier to symbolic arguments for one presented oracle or to an unrelativized proof.

## One fixed tournament scaffold, two PH behaviors

For binary strings x put code(x)=0^{|x|}1x. Given a P-decidable background B, use B everywhere except these codewords, where the bit is A(x). Parsing and encoding are polynomial-time; this restriction to exactly 2^(-m−1) of the strings of length 2m+1 preserves every relativized PH level (the densities are exponentially small but these codewords are **not a sparse language** in the standard polynomial-count sense).

Now take vertices addressed by all finite binary strings. Start with a P-decidable orientation and put each bit on a disjoint ordered pair of named vertices (00code(x),01code(x)): reverse that baseline arc iff A(x)=1. One arc query recovers A(x); any adjacency query is computable with at most one A-oracle query by testing pair syntax and reading the background. Therefore the relativized PH levels agree with those of A, including strictness or collapse. Restrict to addresses of length at most L to get nested finite tournaments. The changeable arc count is O(2^(L/2)), and all arcs number Θ(2^(2L)), so their density is O(2^(-3L/2)). Both constructions can agree on any finite **consistent** marked reads. For a k-vertex induced motif, coupling the same sampled vertices gives a difference at most binom(k,2) times the fraction of changed arcs.

For a shared full finite age, reserve the wing of addresses beginning with 1. Give it the P-decidable universal tournament on natural labels where the orientation between i<j uses bit i of j; when i exceeds the binary length of j the bit is zero without out-of-range work. Any finite tournament embeds by choosing each successive label larger than the previous ones with the prescribed lower bits and one new high bit. Leave this wing unchanged. Now both completions contain every finite tournament as an induced subtournament, have the same limiting fixed-size motif densities whenever the background limits exist, and may still give opposite PH verdicts for **labeled adjacency** oracles. This does not assert that the verdict can be decoded from unmarked isomorphism types or from the Rule 30 tower.

## What made the external separation work

[Rossman–Servedio–Tan, §§4 and 7–11](https://arxiv.org/pdf/1504.03398): start with a depth-d alternating read-once Sipser tree, choose correlated layerwise projections that turn a competing shallow circuit into a simpler decision tree while retaining a smaller hard tree in the target, and compare under the uniform distribution after composing projections. It is not enough to supply one hard finite labeled instance per depth: the lower bound must defeat every competing machine at that depth within its resources, and the oracle argument uses untouched randomness across lengths.

For the common atlas this is the opposite of an integral reconstruction success. The marked finite read is exact, and even the full unmarked age is known, but the permitted completions defeat the observer. Any useful next step toward unrelativized PH must supply a uniform nonrelativizing restriction on computations, not more local oracle samples.
