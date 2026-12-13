# Two guards give the sharp cap-three zero clock

In a zero-driven width-r strip, cap three needs at most 2(r−1)+P−1 neutral ticks as a representative, with P the least dyadic power ≥r. Apply the height guard first: the rightmost 1 or 2 kills height 3 to its left and supplies a periodic right-side trace. Then compare two strips P ticks apart. A surviving high-bit discrepancy would need an all-even ancestor segment; the rightmost odd mark rules that out after another r−1 steps. The comparison is about exact values, not only parity.

For sharpness invert the binary Pascal map to make the parity all-one at row r−2, and lift the marked top ones to 3 except the last. At row r−2 the values are (3,1,…,1), so a second front starts at the next row as (2,0,…,0,1). The worst transient and the largest cyclic period occur on the same orbit. Compare the [cap-two guard and higher-cap exception](https://github.com/eliottcassidy2000/abstract-structures/commit/1878b70c4e0ea28e3ea944170bb3068409472ad4).

[Proof and 87,380-state verification](https://github.com/eliottcassidy2000/math/blob/22d605b9cace5ca959bb6a17a4302809d1367df9/research/gilbreath_cap_three_sharp_zero_run_all_widths_20261213.md).
