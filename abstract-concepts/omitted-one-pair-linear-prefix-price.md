# One convolution evaluates all omitted-one pair prices

Extend [Shannon's global prefix formula](https://github.com/eliottcassidy2000/math/commit/8dfd5cc501676673ebb738d1adeee9cdf85e8ee6). For sorted weights w_1,...,w_n define the ordinary convolution coefficient C_s=Σ_(i+j=s) w_i w_j, with indices in [1,n]. Then the prefix perfect-matching bill for k>=3 is

    2 M_k = C_(k+1)                                      (k even),
    2 M_k = C_(k+1) + (w_h−w_(h−1))(w_(h+1)−w_h)         (k odd, h=(k+1)/2).

For an even prefix, reverse pairing contributes both orders of each opposite pair to the convolution. For an odd prefix use the same outside pairings, but the convolution puts 2w_(h−1)w_(h+1)+w_h² on its three central slots. The half-weight central triangle replaces this by w_(h−1)w_h+w_h w_(h+1)+w_(h−1)w_(h+1); subtract the previous polynomial to obtain the displayed product. It is nonnegative for sorted weights.

Thus a single exact polynomial multiplication and an O(n) scan of the ratios 2 M_k/(k−2) evaluate all prefix bills. For rational weights clear a common denominator (the product of all input denominators has polynomial bit length), multiply the resulting integer polynomial, then divide by the square of that denominator. Fast arithmetic is optional; the formulas also give an exact convolution replay for any candidate implementation. No monotonicity or unimodality of the prefix ratios is assumed. This is an algorithmic refinement of the finite fractional certificate, not a change in the certificate's optimum or in the status of Erdős #25.
