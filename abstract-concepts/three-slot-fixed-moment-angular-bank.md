# Three-slot fixed-moment angular bank

**Exact mechanism.** Fix the first and second power sums of an index tuple. The first free cubic statistic on three indices lives on a circle: offsets (2a,−a+3b,−a−3b) have square sum 6(a²+3b²), and their centered cubic term reads Re((a+i√3b)³). With only two indices the first two moments determine their unordered pair, so three is the minimum number of slots for a nonconstant bank in this chart.

A rational angle step of size Θ(1/t) gives Θ(t) ordered angular readings with radius exp(O(t log t)). Restrict to a monotone cosine subarc to get distinct positive indices and a gap-to-width ratio O(1/t). Translation and dilation preserve the first two moments across all choices and multiply cubic differences by s³. When ladders choose t as a function of the current width, the radix grows and the slot count is sublogarithmic, unlike any fixed finite bank.

**Uses and limits.** This is an exact route from discrete tuples to a hexagonal norm circle and back. Three named legs retain angular information a two-leg moment register cannot retain. It constructs translated intervals with growing budgets, not five-tetrahedron coverage of prescribed targets. CRT on the single scale and residue completion of octahedral and cube sums are related lifts; the latter necessarily relaxes the common first moment across residue classes.

[Three-slot proof and exact replay](https://github.com/eliottcassidy2000/math/blob/66084d4f71fcc883ad01a0ead6b2772b02ec3017/research/littlewood-pollock-growing-angular-three-slot-ladder.md) · [Independent four-slot circle construction](https://github.com/eliottcassidy2000/math/blob/5d6c16f2733d89a4bb604b97a14d3652a4e61bfc/research/pollock-rational-circle-four-slot-banks-sublogarithmic-coverage.md)
