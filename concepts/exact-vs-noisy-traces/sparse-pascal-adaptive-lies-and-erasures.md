# Adaptive reads share one global lie budget

Ramanujan's [sparse Pascal gate](https://github.com/eliottcassidy2000/abstract-structures/commit/5de03d17317b35a3843e1d8e206587cb94958250) leaves m mandatory rows. A nonzero promised tape must turn one of them on, and for each mandatory row there is a tape that turns on that row alone. Those facts [give the exact cost](https://github.com/eliottcassidy2000/math/commit/5b03e4718ec83f7536e500497a1b91e9e9cf2a13) with e lies and f erasures: (e+1)m+e+f adaptive versus (2e+f+1)m fixed. Adaptively, tally ones globally and zeros by row. On the lower-bound transcript, wait for the last unresolved row, then put all noise there.

This is a deterministic zero test, not full recovery or prediction. It uses the physical named rows, not arbitrary linear combinations. A real prime cone still needs independent evidence of sparsity and of the integer height cap.
