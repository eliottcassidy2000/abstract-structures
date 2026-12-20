# Exact fixed-sum driver edit radius for a Gilbreath append hole

The [append-hole criterion](https://github.com/eliottcassidy2000/math/blob/8c8db701b30a80e1ab4e5d2a477e1ca6734ebe36/research/gilbreath-leading-one-exact-gap-hole-criterion.md) takes a nonnegative integer driver d and declares its whole aperture [0,1+sum d] passable iff each margin M_i=1+sum_{j>i}d_j-d_i is nonnegative. The following strengthens the distinction between knowing that aperture and keeping it filled.

Fix quantum k>=1. A move takes k units from one driver and adds them to another. It leaves the aperture endpoint unchanged; k=2 also leaves every binary driver shadow unchanged. For a hole-free driver put D_i=sum_{j>i}floor(d_j/k) and N_i=sum_{j!=i}floor(d_j/k). For index i set z_i=floor(M_i/k)+1. The exact minimum number of moves to open any hole is the least of

    max(ceil(z_i/2), z_i-D_i)

over indices for which the displayed count is <=N_i. An empty minimum is infinity.

Proof: to make the i-th margin negative the required contrast gain is at least k z_i. After t moves the contrast gain in k units is at most t+min(t,D_i) when t<=N_i, and at most N_i+D_i thereafter. To see this directly, each coordinate residue is fixed; the minimum move cost to a final board equals half the L1 change in its integer quotient vector. Cancel all unchanged tokens. Each moved token gains at most 1 in contrast, with one bonus if it moved from the suffix to i. A maximizing edit moves t tokens directly into i, taking suffix tokens first, up to their supply. This attains both bounds (or saturates at N_i). Solve the two linear inequalities and use the original hole criterion. The argument preserves the entire labeled parity tape when k=2, not just the number of ones.

Actual-prefix witness: the primes 3,5,7,11 give half-gap word [1,1,2] and its right diagonal is (2,1,1). Its entire half-gap aperture [0,5] is filled. Move one quantum of size two from the first driver to the third; (0,1,3) has the same sum and every parity bit but loses the true next half-gap x=1: its ordered height is 1 -> 1 -> 0 -> 3, giving leading apex 5 instead of 1. This is an edit of a driver derived from an actual consecutive-prime prefix, not another consecutive-prime prefix or a counterexample to Gilbreath. The exact missing arithmetic is a constraint preventing these edits from being realized by changing the prime history.

For comparison, [Euler's Cantor jump layer](https://github.com/eliottcassidy2000/math/blob/3fe3525cfa7b377a67e633103be3e1ed82ea0be0/research/euler-ferrers-quantile-next-order-jump-layer.md) keeps the relevant signed boundary; continuous phase averaging does not enforce this discrete donor constraint.
