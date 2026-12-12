# A joint gauge move can beat every isolated move

**Carrier:** the support of changed arcs in a tournament, modulo switching and global reversal.

**Operation:** first certify a small representative against single-vertex switches, then test two-vertex cuts before treating that support as the quotient distance.

**Exact witness:** at 2h changed arcs with n=2h+1, two nonadjacent h-star hubs can each pass the single-vertex check, yet their joint cut contains all 2h changed edges and switches 4h−2 edges, removing two net edits. For n=2h+2 the analogous joint cut is exactly balanced. Thus the even optimizer does not cross the odd boundary. A triangle-capped residual star forces the correct odd-order extremizer.

**Transfer:** minimality in the local move graph is not no-loss gluing in the full action group. The extra comparison is an actual two-hub cut, not one more marginal statistic.

[Exact proof and replay](https://github.com/eliottcassidy2000/math/blob/39be36eed2ed1fbc16409acf40b3dd3df5387cb7/05-knowledge/results/gauss_quartic_edit_second_saturation_parity_exact_20261212.md).