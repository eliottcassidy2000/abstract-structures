# A chord seam as a two-endpoint ballot transfer

**Operation.** From a chorded staircase, delete the forced source and sink. Read the two endpoint windows as Dyck prefixes, using reverse-complement on the right. Keep their endpoint heights. Join them by a single reflection-principle count of nonnegative middle walks.

**What survives.** With the marks in place, rejection counts at the two endpoints can be added and their actual overlap subtracted exactly. At large radius the disk loss is dominated by the first endpoint layer, but first-return conditioning doubles its leading coefficient. The same marks lead to independent endpoint registers only in the large-board limit, with an explicit finite tail error. Their product controls the limiting Hamilton count.

**Smallest distinction.** The chord alone admits five Young states at radius four. The disk removes one. Counting surviving boards is not counting different Hamilton integers; transposition may preserve the latter. The related Collatz certificate is affine, including the additive carry, and applies only if the actual seed realizes the interior word.

**Transfers.** [Chord loss, exact ballot overlap, and descent](https://github.com/eliottcassidy2000/math/blob/7e14fd194a6094604b4050266f1a2af0c132d4d9/research/chord-disk-catalan-loss-and-exact-collatz-descent.md) · [Hamilton product and collision bound](https://github.com/eliottcassidy2000/math/blob/2c227613f133f04efac50f2e4a1fdc24237d60fe/research/chord-disk-hamilton-endpoint-product-law.md).