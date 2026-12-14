# The last three queries price a two-lie cut code

Start from the [full-support one-lie edge budget](https://github.com/eliottcassidy2000/math/commit/e451facd498a5a3bf2300b14a69d1645e17423f4) and the [two-row fixed cubic bank](https://github.com/eliottcassidy2000/math/commit/80e34a00e7d8393f23b3bfbc463b167a1bb797cf).

**Operation.** On an adaptive truthful path, look at the unused opposite-answer branch at each of the last three queries. The true cut still has a lie available on that branch. A singleton endpoint flip with few prior incidences can counterfeit the earlier path and take the opposite answer truthfully. The final two branches can allow no such endpoint; the third-last can allow at most one. This charges five excess vertex incidences beyond degree three. The invariant is physical endpoint incidence, not a sphere count on anonymous bit probes.

**Transfer.** Any graph whose probes read vertex-pair parities inherits the lower bound. The cubic two-row bank attains it in even size at least ten, even against fully adaptive alternatives. An edge contraction yields an odd-size bank with at most one query of slack. Neither statement applies unchanged to fixed linear parity masks, which need not touch only two vertices, nor to partial-support Tate targets where a query may read a standalone outside bit.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/6c8276032d167907bf7e906efb49133cfe103734/research/tate_cut_code_two_lies_sharp_even_rank_erdos_20261214.md).
