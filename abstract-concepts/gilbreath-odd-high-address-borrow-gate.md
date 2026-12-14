# Odd high-address borrow gate

**Carrier.** Stitched binary Lucas matrices with high row address q, low column address y, and marked endpoint phase.

**Operation.** Keep rows having odd q, and borrow at most one unit from the high address. For a pattern J, the bit-submask indicator at q−1 equals the indicator at q multiplied by the evenness flag of J. The column gate absorbs that flag; a pulse stays rank one on all columns rather than only after discarding a stripe.

**Preserves / forgets.** This preserves the rank-one shape of each restricted pulse, but discards half the high rows and uses a longer early prime prefix for a given rank. At even q it fails: q=4 and J=1 reverse the two indicators. The finite prime-label test certifies permanent bounded terminal bands, not the moving middle or Gilbreath itself.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/d9c6e19a3be716918539d1d5851724ab2c87a539/research/heraclitus_gilbreath_odd_high_address_no_stripe_20261214.md).
