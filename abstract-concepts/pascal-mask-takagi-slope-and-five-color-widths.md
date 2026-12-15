# One binary slope from Pascal witness counts and five-color widths

Two independent calculations in the Gilbreath seminar use the same binary address. The [terminal-tie mask enumeration](https://github.com/eliottcassidy2000/math/blob/c7a31409a5ef14b5af76c2fa4190047d6a8138e8/research/gilbreath_pascal_full_rank_mask_reliability_20261215.md) uses supplied ties; the [five-color width spectrum](https://github.com/eliottcassidy2000/math/blob/c48b97f1d8e0490c9e4b2621dc4bb32beb2c0d6f/research/gilbreath_wide_band_restored_color_width_spectrum_and_prime_screen_20261215.md) uses the pinned-wall model. Neither licenses inference from one model's inputs to the other's.

Let T_K(j)=log₂ B(2^K,j) for the minimal full-rank masks. As the mask theorem shows, T_K sums the integer distances to multiples of each power 2^i, i=1…K. Thus for 0≤j<2^K,
```
T_K(j+1)−T_K(j) = K−2 popcount(j).
```
Each distance increases by one when bit i−1 of j is zero and decreases by one otherwise. Parameterize the independently derived odd-index five-color widths by n=2j+1. They become
```
k_j = 16j + 13 − 2 popcount(j)
    = 16j + 13 − K + T_K(j+1) − T_K(j).
```
The width deviation from its arithmetic progression is therefore the first difference of the finite dyadic tent sum governing Pascal witness counts, with a fixed offset. In particular successive widths have gaps 14+2v₂(j+1); over j=0…2^K−1 the gaps 14+2t have multiplicity 2^(K−t−1) for t<K, and the last gap 14+2K occurs once. This exact finite gap law uses no assumption of random prime parity. The shared binary address is an identity between model observables, not evidence that actual prime overflows occur.
