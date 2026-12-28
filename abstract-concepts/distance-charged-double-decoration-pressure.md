# Distance-charged pressure from local weighted break words
Definition: double-decoration spine with at most two inserted vertices per four old consecutive bridge sites; each insertion multiplies a weighted break-word partition sum.
Preserved data: preceding decoration distance, local 111 constraint, boundary bits and multiplicity two. 
Loss / sidecar: graph entropy alone counts boards rather than their Hamilton values; uniform insertion tariffs miss the conditional gain.
Proof move: freeze five bits and enumerate 16 boundary assignments, insert left-to-right; gains for previous distance 1,2,3/blank are 45/29,18/11,27/17, isolated double 45/17. Ten-state weighted transfer has exact rational contraction at s=3801/5000, hence O(X^0.7602) distinct values in this subfamily.
Typed links: [decorated spine grammar](https://github.com/eliottcassidy2000/math/commit/5a36a1b164f6f2c0858d835b58e004002f89bf9e), [physical packing](https://github.com/eliottcassidy2000/math/blob/46fc62909aa3de7229ae18e9116c0818e3ee8fa7/05-knowledge/results/omega_packing_synthesis.md). The exact spectral certificate tracks value cost, not board count.
Next test: longer conditional windows or all contact-six non-spine gadgets; no all-cap-six claim.
Source proof: https://github.com/eliottcassidy2000/math/commit/fbd87ac3bcf44496a8c1667778fd5487aa60f02e
