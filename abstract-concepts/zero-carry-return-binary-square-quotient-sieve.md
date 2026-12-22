# Zero carry returns and binary square quotients

[Exact proof and replay through root 10^12](https://github.com/eliottcassidy2000/math/commit/47cdc90050f267ad6d5d9b7f9bd224fb7d883e56), Dec 22.

- A finite bank of integer multipliers can preserve a non-eventually-constant {6,7} tape with unbounded runs of 6 iff every multiplier is 1 mod3 and there exists one positive finite decimal 0/1 integer A with all products also decimal 0/1. Common long zero blocks reset all carry states to zero; telescoping between two reset positions yields the simultaneous finite packet. Conversely repeat packets at growing separations. This is an existence criterion, not a claim about π's digits.
- The exact two-sided square quotient sieve merges normalized mantissa intervals and 10-adic units/tens, then tests backward reachability from the unique final nontrivial carry. For n≤10^12 not a power of ten, no finite decimal 0/1 A,B satisfy B=n²A. The certificate covers all lengths of A,B; 487143 root candidates survived the prefix cover, all reverse reachable sets exhausted, max 4095 states. Roots divisible by three were included.
- This restricted finite result strengthens the A=1 subproblem, the [classical open decimal 0/1 square problem](https://cms.math.ca/wp-content/uploads/2025/02/Wholeissue_51_2.pdf#page=23). It does not resolve the unbounded-root question.

## Typed links
[Neményi finite packet](https://github.com/eliottcassidy2000/math/commit/012f8c1dfe0493efb7ac9a0a1359d75ae5c4ea6e) gives exact single-multiplier existence; [Gauss quotient cover](https://github.com/eliottcassidy2000/math/commit/47664699f68762996941e5eea55dc0da993aaa98) provides uniform upper bounds over varying tapes; [Littlewood zero SCC entropy](https://github.com/eliottcassidy2000/math/commit/3ce3defaa10662d0bd2929e0cf16b7cc6cb5eb1d) reads admissible languages rather than just existence. The present proof replaces forward carry graph search with a suffix return and computes a very large finite square exclusion.

Three archive mechanisms:
- [Syracuse high-valuation reverse guard](https://github.com/eliottcassidy2000/math/commit/239db2b9fdb05cb14151c19af2dcd57c53f488f1): selective end target prevents forward-state explosion.
- [Degenerate dyadic reverse Smith digits](https://github.com/eliottcassidy2000/math/commit/758d6539f03f9ccb3e731274795edf0f16d72c4a): name and retain the low digit compatibility, not merely averaged phase.
- [Pell-prefix exact loneliness](https://github.com/eliottcassidy2000/math/commit/bdbffd8cc6bc139cfe0bb06be6623e5887e13463): rational phase cells must keep both endpoints when filtering integer candidates.

[Shiu’s prime strings](https://doi.org/10.1112/S0024610799007863) show the actual prime half-gap parity tape has arbitrarily long zero runs. Thus squared integer multipliers from the certified range necessarily introduce infinitely many outsiders on that tape. The step from prime-half-gap carrier to π is not supplied by this result.
