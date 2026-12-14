# Compress the set of shallow parity handoffs

[Proof and actual prime scan](https://github.com/eliottcassidy2000/math/blob/c480f2300723278ab396c53605ce8c39bfd49e87/research/gilbreath_shallow_parity_handoff_progression_compression_20261214.md) · [Linear onset spacing](https://github.com/eliottcassidy2000/abstract-structures/commit/d3e4c720977f56d6b7a0e6693cfe8de1beb9f93f).

**Object:** a fixed anchored binary gap tape, truncated at varying orders. Fix r and take its r-th adjacent XOR row. The parity-pass orders are exactly r plus the lengths of the palindromic prefixes of that row.

**Observable:** consecutive palindromic-prefix gaps are the least periods of the longer prefixes. They never decrease; a strict change grows the prefix size by more than 3/2. Therefore a finite pass set is a logarithmic-size list of arithmetic runs and can be computed by one string border scan after the dyadic XOR operations. At depth 8 the scan through one million finds exactly widths 9–14.

**Lost information:** the full integer pattern can fail at any order passing parity. The logarithmic bound counts progression runs, *not* possible orders. This is stronger structure than raw count but does not replace the actual prime arithmetic or imply the unrestricted Gilbreath apex.
