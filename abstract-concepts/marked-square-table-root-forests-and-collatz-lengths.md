# Full square-table rows and marked root forests

The old Bott/Collatz distinction is between real stabilization and the actual marked integer frame. Keep the pair of roots of each row as an edge. A product of those quadratics is a square only when the selected edges have even incidence at every root. So a forest is a useful stronger certificate than pairwise root disjointness.

- [One offset](https://github.com/eliottcassidy2000/math/blob/8029a6736d7184ce02c7f95d030463c9b96f5a33/research/fermat-offset-full-square-table-large-sieve.md): norm-fiber counts give a sharp local row formula and O(sqrt H) candidates in a window, uniformly in the rung. A singular row needs its own prime-power lift.
- [Translated offsets](https://github.com/eliottcassidy2000/math/blob/77a14e859808118ac28fcdaae26769524704ea93/research/fermat-offset-translated-square-table-correlation-sieve.md): the roots move by a common additive step. Fewer than p distinct edges cannot close one full additive cycle; s distinct shifts give O(H^(1/2^s)).
- [Fixed Collatz words](https://github.com/eliottcassidy2000/math/blob/e46b9c504c0809194e13119ce4ceee0eec2267d7/research/fermat-offset-fixed-collatz-word-power-sieve.md): the root lengths are proportional to the reciprocal slopes 2^E_j/3^j. Distinct time indices have different 3-adic valuations, so no signed sum vanishes. A fixed exceptional prime bank absorbs reduction, and s monitored times satisfy the same power bound with a word-dependent constant.

The signed /6 chart keeps the input modulus, its upper entry, and the common folded address distinct. The plus and minus names of one offset do not buy independent congruence information. None of these screens implies a second orientation or an unrestricted Collatz result.
