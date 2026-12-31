# Minimum-score canonical augmentation

Retain only augmentations whose new vertex has weakly minimum score. Every tournament has such a vertex and its deletion has a representative at the previous size. The filter is complete even when scores tie. Iterated score-class out-neighbor count refinement, followed by exhaustive individualization in the first unresolved class, is an exact invariant key; equal keys imply an actual relabeling, not just equality of score histograms.

At order nine, 316,153 candidate augmentations give all 191,536 classes. All 6,895,296 arc reversals then independently verify 3,380,751 simple edges and 44,447 classes with self-target flips. The raw total of self-target physical arcs on representatives is distinct from marked-dart orbits. [Exact code and census](https://github.com/eliottcassidy2000/each-problem/commit/1238dceef11d66aa0d24a564b3798caeb30cd125).
