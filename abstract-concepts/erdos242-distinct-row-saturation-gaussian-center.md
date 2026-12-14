# Counting occupied Erdős–Straus rows requires a different mean from counting contacts

[Proof and exact categorical replay](https://github.com/eliottcassidy2000/math/blob/ff9f2981ee7c31011602baa7b09d83ab128a8dd7/research/erdos242_full_window_gaussian_row_saturation_center.md) · [Original trimmed law](https://github.com/eliottcassidy2000/math/commit/77cd1dc1b9ddf80b97640cfb9d0a9d0f86e1bd3d)

For the marked single-antipode near-quarter window, restoring all small residuals leaves a Gaussian law but requires centering at their occupancy probabilities, not their contact rates. With L=log log X and B the auxiliary prime log-log span, the correct mean is the sum of 1−exp(−B/phi(m)). It is smaller than the contact mean by C(1−epsilon)L log L+O(L), while the standard deviation is only order L.

Transfer the absence probability for at most two rows with O(L)-order Bonferroni: each squarefree witness modulus carries at most 2^O(L) marked CRT tuples, covered by Bombieri–Vinogradov. This gives joint occupancy covariances even when a row has many contacts. Small rows add a deterministic centering shift but negligible centered variance; large rows still collapse their contacts with high probability. This is one certificate family and does not settle the all-prime conjecture.
