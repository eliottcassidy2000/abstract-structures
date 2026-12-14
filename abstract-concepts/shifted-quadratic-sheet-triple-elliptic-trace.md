# Shifted critical-sheet collisions: two reads versus three

**Carrier:** a named odd-prime quadratic critical sheet, as in [the same-target cubic histogram](https://github.com/eliottcassidy2000/math/commit/3d7fd63817c92633398a2b1c0acb553210221c33). **Mark:** retain the target offsets, not just one multiplicity histogram.

Two shifted target counts depend only on shift valuation, by factoring the difference of squares. Three targets in distinct residue classes read the signed trace of Y^2=X(X+h)(X+k) after subtracting the three constant pair correlations. Good solutions lift freely with one digit per level. If two or three targets meet modulo p, the marked singular chart rescales its shifts by p^2 and counts free source digits. This gives an exact recursion through every collision depth.

At p=7 the unit offsets (0,1,3) and (0,1,5) have identical pair reads but triple reads 8 and 0, respectively. Their elliptic curves are nonsquare twists. This is distinct from [the quintic Bring trace read](quintic-wheel-marked-elliptic-isogeny.md): here the elliptic curve varies with two target offsets on a *quadratic* sheet, not with root markings on the quintic splitting curve.

[Proof and 40,867 shift checks](https://github.com/eliottcassidy2000/math/blob/debe82c1f7115a8572d1882ed9c4415442cb74d1/research/gilbreath_quadratic_critical_sheet_shifted_collisions_elliptic_trace_20261214.md). This is a residue-ring count, not a statement about consecutive prime blocks.
