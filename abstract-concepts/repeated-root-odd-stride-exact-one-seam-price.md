# One seam exactly prices an odd-stride repeated root

**Carrier:** nonnegative integer covers of translates of {0,1,d,d+1}, with odd d>=3. **Mark:** pair x_i with x_(i+d) *before* taking the consecutive sum. In a quiet run the smaller paired sum bounds the entire drift, not just its slope.

At odd demand m, the quiet limit is d(m+1) sites. A period of length d(m+1)+1 reaches it with one unit of slack; the odd turn reverses the alternating drift without a second seam. The exact density is m/4+1/[4(d(m+1)+1)], and every optimal periodic tape is a translate or repetition of that construction. At even demand the density is m/4. This gives the constant hidden by the [repeated-root order bound](https://github.com/eliottcassidy2000/math/commit/7cd2242d56c3555f1823c444b0b7c8b1a7c56ce2) for d=3, and uses a different read from the [general polynomial drift order](https://github.com/eliottcassidy2000/math/commit/47861716bd8ec1241cf6908d3905bfeb526c7ead).

[Proof and 3,507 schedule checks](https://github.com/eliottcassidy2000/math/blob/c21d249e747009e7b9e4938e20814320d9958ff7/research/gilbreath_repeated_root_odd_stride_exact_one_seam_multicover_20261214.md). This is a raw multicover price, not a consecutive-prime occurrence result.
