# Either color of first failure lies in the terminal ancestry band of the last black cell

Combine the [even first-failure strip proof](https://github.com/eliottcassidy2000/math/blob/e66742deb5df4c5bc4284faa04eada42e350e3d8/research/gilbreath_first_even_failure_forces_rightmost_mod_three_strip_20261214.md), the [dyadic shift mismatch](gilbreath-dyadic-shift-first-mismatch.md), and the [terminal Lucas row shear](gilbreath-align-terminal-lucas-rectangle.md). The last black wall address tells us both where to search for an origin and which bit the dyadic shift must read.

Suppose the first failure on the normalized prime-3 wall is at depth d with height h>=2 (either color). Let s<d be the last earlier wall depth with height 1. Then the entire prefix of row s in this cone is

    (1,...,1,1+h)   of length d−s+1.

Each zero read along the wall after s forces the next entry to equal 1. This is first contact: with every earlier entry equal, only the far endpoint can contribute, through a unique route. At depth d that endpoint differs from 1 by h and cannot be 1−h. Hence row s+1 is zero except for its last entry h; each later row is the same rightmost spike on a shorter strip. Its larger-parent route must first go straight back along the rightmost diagonal and pass through the marked height h+1 in row s. The support of that marked cell contains only the top gap indices d−s,...,d. Thus the actual origin lies among the newest s+1 gaps, regardless of the apex color and of its earlier turns.

In particular if a permanent terminal certificate gives toll ≥L into the newest r+1 gaps and s≤r, any such first failure has top half-gap at least h+L. It is enough to inspect **the maximum of that terminal band**, not any earlier prime gap. For example the [513-toll shear witness](https://github.com/eliottcassidy2000/abstract-structures/blob/6339f47e01d9a533dbd4f7df29cfc0c98bd225cb/cards/marked-ray-escape/gilbreath-align-terminal-lucas-rectangle.md), with 256 newest gaps, excludes either color of first failure with s≤255 whenever every half-gap in the final 256-gap band is at most 514. Using n=d+1 for the terminal certificate, this applies once n≥1,048,831. The [991-toll phase-union witness](https://github.com/eliottcassidy2000/math/blob/6c8ebf237ae8a564eba3c805cfd766a25e0e7af7/research/gilbreath_retarded_pascal_pulses_and_joint_prime_phase_tolls_20261214.md) similarly covers a 32-gap band with maximum at most 992 when s≤31 and n≥131,103. These are permanent conditional exclusions at particular depths, not an assertion that those last-black bounds or maximum bands always apply.

There is also an exact discriminant by color. If P is a dyadic power with s+1≤P≤d, parity row P is zero except for its last entry h mod 2. This is the binary Rule 90 update from the row-s strip. Since that update at a dyadic displacement compares b_j and b_(j+P), the first mismatch index for this P satisfies

    j(P)=d−P    if h is odd,
    j(P)>d−P    if h is even.

Thus an odd first failure is pinned to the *first mismatch itself*, whereas an even one must precede it. The same top-row comparison does two different jobs because the endpoint is marked. No conclusion for d<P or after the first failure is asserted.
