# Ordered donor pairs: large drivers can do the work of small ones

Start from the [good-block Euclidean cooling card](gilbreath-good-block-euclidean-cooling.md) and the [historical shifted-donor rotation](https://github.com/eliottcassidy2000/math/blob/bede7609a6a0d27941fcb95edd4500da379a8fbb/01-canon/theorems/THM-3343-shifted-donor-rotation-bisects-exactly-the-dyadic-annuli.md). The latter keeps the direction and terminal run needed to recover a repair; here the order and the inequality are the marks needed to guarantee cooling.

- **Carrier:** a nonnegative integer height after two terminal sections have merged.
- **Move:** two consecutive actual drivers J,J−d give |x−d| on the guarded cap x≤J. For d=1 this cools as a literal unit tick regardless of how large J is. Reversing the pair gives x+1 on x≤J−1. Identical counts, opposite action.
- **Read:** the marked K4 reads parity but loses the entrance guard and sees the same parity shift in either order.
- **Composition and cost:** consecutive eligible forward pairs with d=1 carry the entire [0,H] shelf to binary in H−1 pairs. With fixed a>b, gcd g, the Euclidean construction uses precisely b/g−1 copies of a and a/g−1 of b to reach width g from [0,a]. The total length is proved shortest for adjacent amplitudes and for b=1. For a single amplitude d, agreement of two inputs is determined by both the residue up to sign modulo 2d and the larger input's entrance deadline.
- **Scope:** this is a certificate for a marked diagonal, not a claim that enough ordered pairs occur in actual consecutive-prime prefixes. A global abundance of good triangles and matching final parity do not imply the certificate.

[Proof and exact replay on math/main](https://github.com/eliottcassidy2000/math/blob/42f8e9ad07b420915735c482254cb51f1706b780/research/gilbreath_two_amplitude_euclidean_donor_words_20261213.md).
