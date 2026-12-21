# Exact factor budget for module-valued anchor resets

**Proved for the indicated physical grammar, not for arbitrary tournaments.** A chain with (R) internal rank-one resets (zero or thirteen empty gaps between successive nonempty modules) has a Hamilton count with at least (R+1) prime factors counted with multiplicity, whenever it has a nonempty module. In particular an internal reset never produces a prime count, and **neither kind of internal reset can occur in a chain of count (7p)** for prime (p), even when the modules are arbitrary tournaments and the other spacings unrestricted.

## Positive factorization

Use [Gauss's arbitrary-module transfer](https://github.com/eliottcassidy2000/math/blob/869de5e88cd579bbdbe2e74fb88ab31ddef08cc4/research/gauss-chan-pak-companion-bands-and-module-valued-rung.md) and [Riemann's exact reset](https://github.com/eliottcassidy2000/math/blob/16317e6c2515dc6a696649670980bf5ea1d9b7ee/research/riemann-chan-pak-anchor-chain-marked-transfer-reset.md). After a nonempty module let (x=(A,P)^t). A module (U) has (h=H(U)\ge1), (f=F_2(U)\ge2h\ge2). In the 0- and 13-empty cases, the transition to the next module is (v w^t), with:
```
0: v=(h,f)^t,         w=(1,1)^t
13: v=(47h,56f)^t,    w=(47,56)^t
```
All intervening maps on the two-coordinate states have nonnegative integer entries and no zero column. In fact each column has both entries positive: the empty-step recurrence retains (P) and does not decrease (A), and a module takes (A'=hH, P'=fS), where both (H) and (S) are at least (A+P). The terminal read after any empty tail has both coefficients at least one.

From the first nonempty module onward (A\ge1,P\ge2). Consequently an initial reset covector evaluates to at least 3. Every intervening scalar (w_{j+1}^t B_jv_j) is at least 3 as well, and the terminal read (u^t B_Rv_R) is at least 3. Multiplying these (R+1) scalars gives the actual count. The statement also holds for (R=0): a nonempty module supplies (A+P\ge3), and the count never falls below 3 thereafter.

For the stronger (7p) claim:
- At a 13-reset, cut the scalar factorization at that reset alone. Both factors are at least (47+2\cdot56=159). No product of two such integers equals (7p).
- At a 0-reset, the left factor is exactly the Hamilton count of the chain before the new module. The right factor is the Hamilton count of the suffix starting fresh at the shared anchor: from ((1,0,0,0)) the first nonempty module produces ((h,f)). Both factors are nontrivial, and neither is 7 by the all-order exclusion. Hence their product cannot be (7p). This uses literal tournaments in both factors, not a congruence approximation.

## Abundance obstruction on the exact repeat ladder

Fix a finite library of (K) base modules, but allow unlimited transitive ordinal padding (b\ge0). Restrict only here to a fixed first nonempty module, exactly 13 empty gaps between all consecutive nonempty modules, and no trailing empty gaps. The count is the fixed prefix evaluation times the product of the interior multipliers (2209h+3136\,2^bf), times the last-module read (47h+56\,2^bf). Thus all interior orders with the same multiset collapse exactly. Assign weight (b+1) to a padded choice; every multiplier and last read is at least (2^{b+1}). For counts at most (X), the aggregate weight is at most (L=\lfloor\log_2 X\rfloor). For interiors, the number of (K)-colored multisets of weight at most (L) is bounded for (t>0) by
```
exp(tL) product_{j>=1}(1-exp(-tj))^(-K)
  <= exp(tL + K pi^2/(6t)).
```
Expand the logarithm and use (e^{tr}-1\ge tr). The last choice contributes at most (KL). Optimizing gives (\exp(O_K(\sqrt{\log X}))) distinct outputs, even though the number of ordered words may grow much faster. The finitely many choices without padding already give a polylog upper bound. This is not Hardy's [nonreset pressure bound](https://github.com/eliottcassidy2000/math/blob/c580ff43702c43048f349ea0a562ff5201f6b9eb/research/hardy-chan-pak-anchor-chain-last-gap-pressure.md): that argument preserves carry classes, while this applies when order information is destroyed exactly.

## Cross-archive translations

- [Physical graft content](https://github.com/eliottcassidy2000/math/blob/982aa4ff7dd88790aaad96ab0bf1cd4edc1aa95c/01-canon/theorems/THM-5107-physical-graft-content-excludes-cofactor-seven.md): physical normalization matters; here a rank-one seam creates two actual factor registers, so removing a cofactor by normalization would erase the obstruction.
- [Paired quadratic norms](https://github.com/eliottcassidy2000/math/blob/982aa4ff7dd88790aaad96ab0bf1cd4edc1aa95c/session197/paired-norm/PROOF.md): simultaneous path counts transmit two independent quantities until a structured pairing reduces the readout; the rank-one seam differs in that it exposes a genuine product over the integers.
- [First complete automorphism rung](https://github.com/eliottcassidy2000/math/blob/d0c3b0db56c820e3532e690514a79b78ca545915/research/riemann-e2-perfect-rotation-first-complete-rung.md): collapse of the projective state need not erase the integer scale. Here the surviving scale is multiplicative content that subsequent positive extensions cannot undo.

**Next test:** check nonreset corridors for primitive two-coordinate vectors despite determinant factors. For prime and sevenfold-prime coverage, do not widen exact-reset digit banks: an internal reset itself rules out both targets.
