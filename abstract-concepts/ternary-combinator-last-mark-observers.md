# A ternary copy gate conserves the order of the last marks

**Scope.** Open terms in the weak, context-closed equational conversion of S, B, W and I. This sharpens the named-observer picture in [sigilante/lean-ski, WeakBases, Law 3](https://github.com/sigilante/lean-ski/blob/main/Ski/WeakBases.lean#L351-L382). It is a mathematical deduction, not a Lean replay or a normalization algorithm.

## Three inputs, one shared port

Erase combinator leaves, flatten the free marker leaves from left to right, and delete all but the last occurrence of each name. Call the resulting ordered sublist R. Application is concatenation followed by R; R(UV) depends only on R(U) and R(V). The empty word is the unit. The S-contraction has pre-word F G X and post-word F X G X. In the latter, all letters of the inserted first X occur in the final X, so the word R is unchanged, even when F, G and X share names. W duplicates an adjacent final block, B only rebrackets, and I changes no marker word. Hence R is invariant even in arbitrary contexts and under backward steps. C and T exchange blocks and fail the invariant on distinct marks. Taking only the final mark is strictly weaker: a b c and b a c have the same final mark and the same support.

The parent plus three input ports of S is literal, but its two output branches must use the **same** third input: the two X-wires are joined by the diagonal, not independent. In particular any two allowed finite sets of valuations at the two X ports give the intersection, not the Cartesian product. This is not a 4-regular tree, a ternary Collatz inverse chart, or evidence for a Moore-graph implication.

## Optimal fixed bank of three-state monoid reads

Use the identity-adjoined two-element right-zero band M={1,a,b}: the product is the rightmost nonidentity entry (empty product 1). Evaluate each combinator at the identity and each free marker at a prescribed element. The output is a rightmost-live-marker query with two colors. A pair query masks every other marker by 1 and codes the two live names by a,b. Add a singleton query for each name when presence is not known.

On n labelled marks, exactly binom(n,2) fixed queries suffice and are necessary to reconstruct the last order if all marks are known present. Exactly n+binom(n,2) suffice and are necessary to reconstruct every ordered sublist, including empty, when presence is unknown. For necessity, compare ijσ with jiσ where σ contains every other mark. A read separates them only with live support exactly {i,j} and opposite colors. For presence, compare iσ and σ with all other names in σ; only the singleton support {i} can distinguish. For sufficiency, the singleton reads determine the carrier, and the pair reads give every edge of its transitive tournament, hence its unique total order. This is sharper than an information bound: masking and the terminal suffix force a separate address for every pair.

The order lower bound also holds for any fixed bank of up-to-three-element **unital associative** observers satisfying the S-law with the combinator constants evaluated at 1. Indeed S forces xyx=yx, hence x²=x. On three states the product of the two nonunits cannot be 1 (if xy=1, x²y=x and also x²y=1). If the monoid is noncommutative, xyx=yx forces xy=y and yx=x. Thus the only noncommutative option is M up to isomorphism, while commutative observers cannot detect an adjacent swap.

## Scope of the sharp presence bound

The n+binom(n,2) bound as stated is for rightmost-live queries in M. For a mixed bank of three-state monoids, the binom(n,2) order bound still holds, but the optimal presence supplement is not asserted here. In fact each compulsory pair query is unchanged by iσ vs σ when σ contains all others and i is first. The finite replay below concerns the rightmost-live model only.

## Finite checks and related seams

For n=1,…,6 I checked all 3^n assignments against every adjacent-swap and first-insertion witness (19,956 comparisons in total) and that the proposed singleton/pair bank separates all 2,5,16,65,326,1957 ordered sublists respectively. The proof is the all-order guarantee.

- [Catalan/Frobenius seam](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md): fix the named state before using a small cardinality.
- [Collatz scaffolding](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_mod6_20260917_scaffolding_audit.md): preserve physical addresses across a lift, not just an abstract branching profile.
- [Hamilton-spine address](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_a000568_verified_frontier_20261211.md): the fixed mark is part of what the reconstruction knows. The tournament here is transitive and does not encode arbitrary Hamilton counts.
