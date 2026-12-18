# Reverse an expiry queue to turn a count into a sampler

[Hidden-state wall example](https://github.com/eliottcassidy2000/math/blob/44b1a9c423d93215d3820a6c418f57645950a8ec/research/gilbreath-hidden-markov-backward-queue-posterior-and-exact-sampling.md). A last mark's expiry is monotone in its location. The reverse pass composes affine suffix messages until that expiry without matrix inversion. It supplies posterior weights and the conditional transition law, with the same linear horizon dependence as forward counting. Synthetic comparison only.
