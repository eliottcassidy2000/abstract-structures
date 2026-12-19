# Boolean staircase unit-minor truncation

**Carrier:** original coordinate axes with distinct Boolean labels and one-sided named faces of bounded size k.

**Operation:** choose Boolean lex monomials recursively by union/intersection, then keep degrees ≤ floor(log₂ k). Their full square evaluation is unimodular. Every small labelled face has its own stair pivot included in the same truncated bank. The selected rows are already split on the original module; zero-fill discarded registers and invert the full chart.

**Loss test:** full affine evaluation on 000,011,101,110 has determinant 2 although all named triples have unit minors. The canonical staircase replaces this failed whole read by a globally split low-degree bank. At exactly 2^m labels, a non-affine face has a unit minor of degree m−1 using a suitable coordinate order. At threshold a common order for all named faces is not asserted.

**Scope:** a uniform integral observation in a finite model, not two-sided height-one optimality or a global shtuka construction.

[Proof and replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/research/fermat-unimodular-boolean-staircases-all-size-marks.md).
