# A sharp simultaneous level budget for several splitting primes

The [two-level local repair](gilbreath-splitting-prime-two-level-optimal-repair.md) treats one splitting prime. For k distinct odd primes, k+1 consecutive even cumulative levels suffice to repair all endpoint restrictions simultaneously, and k levels cannot work uniformly. The lower bound is a common-start CRT obstruction rather than a sum of single-prime tariffs.

Let the primes all exceed k+7. Suppose the nominal endpoint F(i) is an integer-valued quadratic with nonzero quadratic coefficient modulo each prime, the starting endpoint is a unit at every prime, and every nominal block sum is even and at least 4k+16. Use cumulative levels e_i in {0,2,...,2k}, with e_0=0, and require endpoints and the seven interior positions in each eight-gap block to avoid all k primes.

For any i each prime forbids at most one level: the levels are distinct modulo that prime, and only the equation F(i)+e_i=0 is forbidden. Thus at least one common level survives. Keep level zero whenever it survives, using any survivor otherwise. Changing levels subtracts at most 2k from the nominal block sum, so the adjusted block total is at least 2(k+8). Take the k+7 even offsets 2,4,...,2(k+7) from its adjusted start. They lie strictly inside and each prime excludes at most one. Seven surviving offsets and both endpoints define eight positive even gaps. Neither the interior choice nor the return to zero assumes that the plants at different primes independently choose the same level.

## The level count is optimal

Suppose only k levels {0,2,...,2(k−1)} are offered. Assign a different prime p_j to each level 2j. At time 1 impose F(1)≡−2j mod p_j, while F(0)≡1 and the quadratic coefficient is 1 mod p_j. These constraints are consistent by CRT. To obtain even positive block sums arbitrarily far out, one may take F(i)=1+2Ai²+2Bi, choose 2A≡1 at each prime and choose B by the displayed conditions, then increase A and B by multiples of the product of the primes. All levels at index 1 are blocked, even if the interior is left unrestricted. The same construction applies to fewer levels by assigning distinct primes to them. This is a uniform worst-case lower bound, not a claim that a particular tape requires all levels.

## Cost of a simple sparse schedule

If B is the number of indices i in 1,...,L where some prime divides F(i), the zero-preferred construction changes at most 2B block sums: every changed block has at least one nonzero cumulative endpoint. Each prime supplies at most two bad indices per period, so the unconditional tariff for this construction is at most 4L Σ_p 1/p + O(k). This does not optimize switches (the single-prime theorem already does better). To optimize for a prescribed set of primes, attach to each index its surviving level set; on endpoints alone a maximal interval with nonempty intersection is a legal constant run. Repeatedly extending each run as far as its intersection permits minimizes the number of runs, because shortening the first run can only leave a longer suffix. The initial singleton {0} handles the prescribed start, and the interior bound makes every such endpoint schedule realizable in even gaps.

These are finite modular repairs of the marked affine model. They do not assert that the resulting positions are prime or preserve a Gilbreath wall.
