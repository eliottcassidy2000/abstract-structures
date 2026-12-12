# Hidden-power ranks invert a depth ladder

**Exact finite inverse.** At precision p, mark the deepest self-block of the hidden multiplication ideal in a tame sector. Read its vector-space ranks in successive powers. For distinct positive depths d_1>d_2>..., the outputs are p^(d_1−1), p^(d_2−1), ... and then zero.

The proof is a Ferrers-type conjugacy. At cutoff h, surviving r-fold products require at least r occupied depths above h. The accessible cutoff range for power r is therefore h<d_r. Summing the dimensions phi(p^h) gives p^(d_r−1). The inverse is the base-p logarithm plus one. Multiplicities and fixed ports are intentionally not encoded. Taking the trivial tame sector recovers the positive p-adic depth set of the entire bank.

[Rank inverse and closed digit formula](https://github.com/eliottcassidy2000/math/commit/88bf9cc9de6400a4ef86a4b2a0355b34cdf238b3). The mechanism is distinct from closed-word trace recovery: it reads an image under multiplication of invisible transfers, not powers of a single observed matrix.
