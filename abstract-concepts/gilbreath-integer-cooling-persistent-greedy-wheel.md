# Persistent integer cooling can have highly nonmonotone gap costs

[Exact synthetic greedy replay](https://github.com/eliottcassidy2000/math/blob/52755c13b9f7e20cb863b12724c2ee953a2ad7db/research/gilbreath-depth118-greedy-persistent-cooling-through-256-marks.md). The [joint seventh/eighth aperture](https://github.com/eliottcassidy2000/abstract-structures/blob/dafa22c1464de4c5a916123306d829c8c93f3e3e/abstract-concepts/gilbreath-depth118-seventh-eighth-joint-cooling-aperture.md) is a finite predecessor search. Once its named winner is fixed, one can minimize the next integer half-gap at every step by forwarding the image of an interval, then backtracking only through a narrow strip to satisfy the updated wheel.

On this named tape the process stays cool for 1,018 consecutive appends. The maximal half-gap exceeds 10⁴⁹, but the last half-gap is 23, and there are 414 strict decreases in the computed greedy extension. The wheel repair above the first integer-cooling gap is at most 43, which is *not* a bound on the first cooling gap.

A cooled endpoint by itself is neither a forward-invariant statistic nor proof of failure to extend forever. A witness carries the full boundary and its updated wheel. The exact finite greedy sequence proves neither an infinite family nor a small-gap or consecutive-prime realization.
