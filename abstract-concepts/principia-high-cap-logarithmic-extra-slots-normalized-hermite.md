# Gaussian carry minimax extends to logarithmically many extra slots

For the unrestricted fixed-endpoint high-cap problem, the [growing-degree comparison](https://github.com/eliottcassidy2000/math/blob/51f507b0b767b38f8b51f5ce64cce739e0d7a773/research/principia-high-cap-growing-extra-degree-gaussian-minimax.md) holds uniformly for d≤c log r with an absolute c>0. The new point is exponential, not exp(O(d log d)), conditioning **after normalizing each Hermite derivative by sqrt(k!)**. The Gaussian minimax factor remains M_d; using the strong Gaussian L∞ asymptotic adds the classical prefactor 2 when d tends to infinity. No pinned phase is addressed.

Use the earlier notation h=2/sqrt(r), a=64/81, g_A=Σ_(k≤d) A_k φ^(k)=φ P with φ the standard density. Write ||A||_G=||g_A||∞. Then

    Σ_(k≤d) sqrt(k!) |A_k| ≤ exp(O(d+1)) ||A||_G.       (1)

Proof: expand P in the orthonormal basis He_j(2x)/sqrt(j!) for the Gaussian of variance 1/4. Since |P(x)|≤sqrt(2π)||A||_G exp(x²/2), its squared integral against this Gaussian is O(||A||_G²); the expansion coefficients are bounded accordingly. The generating function converts He_j(2x)/sqrt(j!) to He_k(x)/sqrt(k!) with coefficients, for j=k+2m,

    sqrt(j!/k!) * 2^k * (3/2)^m / m!.

The absolute size is bounded by exp(O(j+1)), using sqrt(j!/k!)=sqrt(binom(j,2m))*sqrt((2m)!) and sqrt((2m)!)/m! ≤2^m. Summing proves (1), and signs (-1)^k from the derivatives do not matter.

In the Fourier comparison of the cited growing-degree proof, the individual error at mode k is at most
`h · exp(O(k+1)) sqrt(k!)`.
Indeed its error is bounded by h times a polynomial factor in k times Gaussian moments of orders k+1 through k+4 and k; each is ≤exp(O(k+1))sqrt(k!) by the Gaussian moment formula. On |hu|≤1 use the same cosine-remainder and multiplier comparison as in the cited proof; outside use the Gaussian envelope and 1_(|u|>1/h)≤h|u|. Identically, ||φ^(k+1)||∞≤exp(O(k+1))sqrt(k!) from Fourier integration. Thus (1) bounds both total discrete-to-Gaussian error and the h-mesh error by h exp(O(d+1))||A||_G. This proves uniform relative norm comparison once c is chosen sufficiently small.

The exact constraint is F_h(A)=Σ h^(d−k)(1+a)^k A_k; the limit is F_0(A)=(1+a)^d A_d. By testing just the d-th derivative, ||F_0||_*≥(1+a)^d exp(−O(d+1))/sqrt(d!). From (1) we then get

    ||F_h−F_0||_* / ||F_0||_*
      ≤ exp(O(d+1)) Σ_(s=1)^d [h sqrt(d)/(1+a)]^s = o(1)

uniformly on d≤c log r, decreasing c if necessary. As in the earlier proof the constrained optima are reciprocal dual norms, hence
`D_(r,d)/D_(r,0)=(1+o(1))M_d[h/(1+a)]^d`.
The exact Bézout quotient repair costs 2^r exp(O(d)) per digit and is still negligible: the lower bound follows already from (1) and the relative constraint comparison, giving absolute optimum at least 81^(r+1)2^r h^(d+1) (1+a)^(-d) sqrt(d!) exp(−O(d+1)). The logarithmic regime loses only O((log r)^2) in its logarithm outside the leading exponential. The extension is uniform for a sufficiently small constant multiple of log r, not for polynomially growing d.

The same normalization warning applies to finite Gilbreath parity projections: proving a scaled observer is stable does not supply its missing integer coordinates. For an explicit contrast, the [exact nonbinary zoom](https://github.com/eliottcassidy2000/abstract-structures/blob/00c1822c13d4742bdb2bfbabe05c46e5a1192578/abstract-concepts/gilbreath-nonbinary-paired-zoom-seam-classifier.md) retains arbitrary coarse values despite agreeing on the parity layer. No prime-wall consequence follows here.

Archive comparisons: [E7 support vs metagraph pentagons](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/e7-c5-h7-obstruction-layer-and-euler-totient-atoms-codex-s100.md) suggests keeping coefficients in physical mode packets rather than merging at a single count; [fixed-twist fractional conductor ideals](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/fixed-twists-reverse-potential-antihydra-and-lca-merges-klein-20261025.md) suggest tracking the scale of each coordinate before the integral comparison; [if fifteen were prime](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/if-fifteen-were-prime-structure-shapes-truth-s17.md) suggests isolating which ingredient the old conclusion actually depends on: retaining the same Gaussian target but replacing the conditioning bound isolates the previous degree cutoff.
