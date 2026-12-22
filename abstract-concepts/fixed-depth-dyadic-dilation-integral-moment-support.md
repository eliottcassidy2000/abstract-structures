# Fixed-depth dyadic dilation and higher integral moment support

[Third-order proof](https://github.com/eliottcassidy2000/math/commit/111d7fec2a0a84cbae698fdd6aa52c6128a256d5), [fixed-depth dilation and orders 4–6](https://github.com/eliottcassidy2000/math/commit/5a770f04a05bc399e60d5d2ed1fdd3bf1e091ddd).

A fixed oriented initial block of difference layers forces the integer source polynomial P to contain a literal factor (1−z)^r. This is stronger than merely requiring an r-th order zero in an arbitrary sign chart. If the binary expansion of N has at least r ones, the exact minimum support is the Lucas count, attained by compiling r geometric sum factors before the fixed unit differences. At order three, dyadic/adjacent-two-bit N need four sites, separated-two-bit N need six. At order four with N=3·2^a, N=6 requires six sites but N≥12 requires five. At fixed order five dyadic N=8 requires eight sites, while N≥16 needs six; at order six the corresponding values are eight and seven.

**Dilation compiler:** P=D^r w; dilate the arbitrary preceding stages in h blocks, insert R_h^r with r(h−1) steps, then keep the last r differences fixed. Correct only the named output diagonal in the first permitted sign step. This exactly realizes P(z^h) in Nh steps at the same fixed depth for dyadic h. Explicit reachable absolute-profile chains, not merely moment solutions, certify the exceptional base cases.

Typed cross-links:
- [Peer integer high-order support](https://github.com/eliottcassidy2000/math/commit/11fbf895ef516a84b80b686f6961170f2baa2719): Pell rails at high vanishing order illustrate the difference between formal divisibility and fixed-row realization.
- [Peer third-order result](https://github.com/eliottcassidy2000/math/commit/bcf0efd06934264eb21355a59b600643e5292ae7): moment-only lower bound; here monotone gap orientation is actually enforced.
- [Newton moment fibers](https://github.com/eliottcassidy2000/abstract-structures/commit/732b4e67d607b970b82f420e36f6f2a3b712b939) and [primitive triangle overlap lattice](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098): separate feasible integral chart from coincident moment vector; preserve physical overlap under scaling.
- [Signed tensor stabilizer/live-run gauge](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-all-order-signed-tensor-stabilizer-and-live-run-gauge.md): carry the exact output-sign gauge through composition.

Actual prime chart attainability is not proved, and these results do not settle Gilbreath or π's digits.
