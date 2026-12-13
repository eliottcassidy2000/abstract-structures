# An uncapped reverse-wall filter modulo twice the wall gcd

Input: [the first integer toll](https://github.com/eliottcassidy2000/math/commit/a485bd3330807df4fc9d35677b91022bba0829df), [direct-route divisor tiers](gilbreath-divisor-tier-budget.md), and the [marked tournament contact](gilbreath-four-tournament-xor-contact.md).

Let a nonnegative integer wall word be b_0,…,b_r. Given a compatible inverse cone, denote its reconstructed top row by a_0,…,a_r (ordinary left-aligned absolute-difference coordinates). Put g=gcd(b_0,…,b_r). If the wall is all zero, the only compatible inverse cone is zero. Otherwise the inverse cone has two exact arithmetic invariants:

1. gcd(a_0,…,a_r)=g.
2. For every j≤r, a_j ≡ Σ_(i=0)^j binom(j,i)b_i mod 2g.

For the reverse description, every height is a sum or legal difference of two previous heights. Therefore all reconstructed heights are multiples of g; each subtract-versus-add choice adds an error 2B divisible by 2g. Mod 2g the entire reverse triangle is consequently the same as the Pascal sum cone, proving (2) and one direction of (1). Conversely each wall entry is an integer combination up to sign of the reconstructed heights, so their gcd divides every b_i. The unit on the diagonal of the Pascal coefficients is exactly the recovery of the newly exposed top site. This reads the parity chart after normalizing by the genuine divisor, not a guessed power of two.

The original binary wall for Gilbreath has gcd one whenever a 1 occurs; in that case the global test alone returns only parity. Its added use is on *intermediate* marked traces in a multiscale certificate: a divisible segment with gcd g exports its residue mod 2g and its exact content. Gluing that segment to a named top interval must preserve both, even when the parity and ceiling tests pass. For wall (2,2,0), for example, the terminal ceiling is 6 and the terminal candidate 4 passes ordinary parity and the bound, but it is excluded mod 4 (the exact terminal possibilities are 2 and 6). This is a cap-free exclusion for auxiliary segments, not a bound on how often the real prime array has such segments.
