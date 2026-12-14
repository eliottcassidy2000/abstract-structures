# Take the square root before forgetting the noisy word

In the [stopped-channel synthesis](gilbreath-stochastic-gate-layer-second-moment.md), the similar-looking bounds “square root of the average variance” and “average of the square roots” have different exponential costs. The likelihood ratio is deterministic at mismatching sites in the symmetric latent split. At matching sites it has a two-value fluctuation. Conditioning on this distinction before taking the square root changes the block coefficient to q+sqrt((1−q)²+1−2q), and the quarter-bias stopped-forecast exponent from 0.883769 to 0.874905. At quarter bias a simultaneous bank and geometrically declining layer sizes remove the extra logarithmic overhead.

The symmetric shared bit still minimizes the worst-row *pointwise* one-letter bound among all one-letter latent alphabets. The new gain takes place in the placement of the nonlinear estimate, not the latent split. This is about a known-cut uniform forecast cover on the iid fold, not an online updater.

[Proof and concentration extension](https://github.com/eliottcassidy2000/math/blob/f1e26d56318f0d5694b878a7662a1ad751e07b3e/research/gilbreath-randomized-forecast-pointwise-second-moment.md).
