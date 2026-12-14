# The last black wall cell gives the exact binary period, not just an upper bound

Combine the [first-failure terminal strip](gilbreath-first-failure-terminal-collar.md), the [dyadic mismatch test](gilbreath-dyadic-shift-first-mismatch.md), and the [unconditional mismatch transfer](https://github.com/eliottcassidy2000/math/blob/f00a62d0b298965d2576aa6c5012f72852700780/research/gilbreath_spectral_mismatch_unconditional_even_first_failure_transfer_20261214.md).

Let d be the depth of an even first orange wall value and s its last earlier black depth. Write b_i for the half-gap parities, w_t for the wall parities, P for the first power of two above s. In the entire prefix through d,

    b_i = sum_(t=0)^s w_t binom(i,t) mod 2, with w_s=1.

This is the exact inverted Pascal transform, because all wall bits beyond s vanish, **including** the failing even cell. The infinite model polynomial on the right has least dyadic period exactly P. Indeed shift by P fixes every binomial column of degree below P. For P/2, taking the difference of the polynomial with its shift has top degree s−P/2 and coefficient w_s=1: in characteristic two this difference is (1+S)^(P/2), which lowers each Newton degree by P/2. A lower dyadic period would imply the P/2 period, so none exists.

More precisely the first mismatch of the **model polynomial** at shift P/2 occurs at some index j≤s−P/2. Its Newton polynomial is nonzero and the first s−P/2+1 values determine that polynomial by Pascal triangularity. Therefore this mismatch is already visible within the first s+1 genuine prime-gap bits, even when fewer than P genuine bits have been read. Thus at an even first failure, the least dyadic period on the actual cone prefix is exactly P, including the convention that a period ≥prefix length is vacuous. The same exact period statement holds for any wall-parity prefix with last one s. The case s=0 has constant anchored bit 1 and least period one.

## Two marked endpoint consequences

1. Let m(P/2) be the true first mismatch of the anchored top word at shift P/2. Then s≥P/2+m(P/2); for a proposed P this additional endpoint cut needs only one early mismatch.
2. Each even first failure with the same P is confined to s≤d<P+m(P), with s fixed throughout the interval of depths sharing that least period after the last black. The start of its epoch is in fact P/2+m(P/2): before that depth the P/2 period holds, and no shift-P mismatch can come earlier than that epoch start when P is attained. This last endpoint identity is for an attained dyadic period, not for powers skipped entirely as the least period jumps.

These observations use the four-vertex XOR comparison at *half* the candidate shift to certify the last nonzero Newton degree. They reuse one finite anchored observer for both ends of a candidate depth interval; they do not prove that every interval fails the integer height test. In particular, the growing height-three phase of a possible 6→2 first failure is not controlled by least-period exactness alone.
