# Tournament switching → overlapping Rule 90 plaquettes

[Proof and four-vertex census](https://github.com/eliottcassidy2000/math/blob/e66ed5e800202e73bfa2cbdfb9744e51e03e0ccd/research/four-vertex-tournament-xor-rule90-overlap.md).

On a named pair of vertex lists, encode crossing arrows as a binary table. A vertex switch is a row or column flip of this table. Its complete switching invariant is the neighboring rectangle XOR, one read on four vertices. XOR adjacent rectangles to erase their shared edges; iterating gives one staggered Rule 90 derivative per axis, with a product of Sierpiński stencils. Dyadic orders retain only the four far corners. To compare a shifted pair of single-axis stencils of ages t and s, their overlap has odd cardinality exactly when s+d is a binary submask of t+s; use this in both axes for table reads.

Without a named pairing, a four-tournament has three pairing reads. Either one or all three are odd; all three detect precisely an attached source/sink on a directed triangle. This observer is not the four-node unrooted tiling census, and it does not recover the internal arrows discarded by the two-list chart.

Reuse: translate a named rectangle read into a parity stencil, or turn an overlapping stencil constraint into a switch-invariant tournament observable. Do not lift parity to integer Gilbreath heights without extra tests.
