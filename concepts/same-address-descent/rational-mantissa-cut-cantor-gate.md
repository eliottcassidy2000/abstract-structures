# Rational mantissa-cut Cantor gate

**Move:** For the signed Collatz threshold floor at rational c, write c=a/b after removing powers of three by shifting the scale index. At a level h keep r=a·3^h mod b. The carry can change the test only at the nearest odd address x, where bx=2a·3^h+b−2r. For the two rails jointly the forbidden residues are the middle third of the circle.

**Traces to read together:** [Same-address descent](README.md) keeps the actual affine carry. [Quintic Pascal wheel](../../abstract-concepts/gilbreath-quintic-fixed-fifth-field-decoder.md) illustrates keeping an arithmetic address instead of pooling the cut data. The [integer mantissa ladder](https://github.com/eliottcassidy2000/math/blob/8101a4ddc73126a78d3cbf021be0d553f4bf6b02/research/collatz-exact-convergent-mantissa-window-balance.md) gives the cancellation mechanism being stress-tested.

**Hostile case:** c=1/4 is exactly safe on both rails, but 2c=1/2 fails at powers of 3 on the minus rail. Individual rational safety is equivalent to a Cantor phase. Simultaneous safety of c and 2c forces a triadic cut. The correction address already fixes x mod 3; this says nothing about the frequency of mantissa and residue jointly along a fixed orbit.

[Proof](https://github.com/eliottcassidy2000/math/blob/98f2de58aa70700b9d610a58f9d538adaba91a10/research/collatz-rational-mantissa-threshold-cantor-classification.md).
