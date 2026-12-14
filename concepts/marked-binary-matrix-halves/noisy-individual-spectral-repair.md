# Balanced cuts price erased and wrong individual marks

For an intact, exact uniform spectral atlas of a binary matrix, two boards in one fiber can differ on a balanced bipartite cut or on two full lines on the same side. Both types have matching examples. Thus a marked cell bank survives e erasures and l lies iff all such marked cuts have size at least e+2l+1, counting degree sums of two rows or columns as the second type. This is noise on individual entry answers, not on the spectral coefficients or a modular read.

- [One erasure](https://github.com/eliottcassidy2000/math/commit/90fb5d9a8c819bd47c4fd0d43f9c55b07ab48cc2): for n≥3, the exact fixed size is 2n−floor((n+2)/3). A forest can remain optimal, but each tree's imbalance needs room to lose its majority leaf. With adaptive retry the budget is n+1.
- [One lie or two erasures](https://github.com/eliottcassidy2000/math/commit/51e6803a763e291c52e929ccd3c2bc4de356bcc7): for n≥4 except n=5 the exact size is ceil((12n−1)/5), and n=5 needs 13, n=3 needs 8. Low-degree vertices cannot be adjacent. Subdivided cubic multigraphs make exactly the permitted low-degree cuts; a promoted or contracted high vertex handles order modulo 5.

Compare the [noiseless binary fiber atlas](uniform-spectral-binary-fibers.md). Raw connectedness is stronger than necessary in all three regimes.
