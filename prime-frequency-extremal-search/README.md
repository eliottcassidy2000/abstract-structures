# Prime-frequency search separates weak correlations from rare events

**Objects.** IID uniform phases observed simultaneously at several integer frequencies, with a penalty for choosing a large frequency. For each fixed frequency its phase observations are uniform, but the frequencies themselves are not independent.

**Move.** Search a large pool of coprime frequencies. Conditional on one frequency's phase, the other lies on a translate of a uniform grid. For a fixed finite interval partition, every pair of bin laws is therefore product up to a small relative error. On independent digits that error accumulates multiplicatively. A second-moment bound then finds a favorable type among exponentially many candidate modes.

**Worked test.** For the [iid folded transport](https://github.com/eliottcassidy2000/math/blob/2980299231213dbc6751de0ba4e43254e9df2770/05-knowledge/results/folded-tilt-iid-sharp-exponential-sobolev-mixing.md), an empirical phase profile pays its relative entropy in log frequency and its mean cosine loss in log transport. Optimizing their sum gives the exact Sobolev decay exponent and the tilted phase law of the worst frequencies. A moment bound supplies the converse without assuming pairwise independence.

**Limit.** This relies on a finite bin cover of nonzero length and on exact uniform phases. Singular phase laws and marked, noncommuting branch products need a new grid or correlation bound. The absence of an unsmoothed gap is compatible with this exponential smooth rate.
