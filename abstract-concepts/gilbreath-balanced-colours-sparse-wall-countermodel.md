# Long monochromatic runs and balanced colours need not give frequent Pascal pulses

**Intake.** [The shifted block-XOR phase repair](https://github.com/eliottcassidy2000/math/blob/ef8f1554b7759f2f7cc3a1421ed7a9d80e0af758/research/gilbreath-dyadic-wall-block-xor-phase-rank.md) uses [Shiu's theorem](https://doi.org/10.1112/S0024610799007863) to make a nonperiodic signal in at least one phase at every dyadic scale. The following obstruction concerns what one can deduce from the long-run property alone.

**Countermodel.** There is a binary colour tape c of asymptotic density one half, with arbitrarily long runs of both colours, whose Pascal wall pulse tape at *every fixed column* has asymptotic density zero. Consequently every fixed-scale, fixed-phase block-XOR pulse tape has density zero as well. Nonperiodicity and a bound on gaps between ones are distinct.

Write x_j for binary digit j of the spatial address n. By Lucas, the monomial with address m (the product of x_j over bit positions present in m) evaluates to C(n,m) mod 2. These monomials describe tapes by their binomial-transform coefficients, and the binary binomial transform B is its own inverse. The time wall at column zero is b_t=(Bc)_(t+1), since the initial half-gap parity is the adjacent colour difference and time applies one more difference per cut. Equivalently, b_t is the coefficient at monomial address t+1.

**Construction.** Start from c=x₀. At stage j choose fresh consecutive digit positions h,...,h+K−1 above every digit used so far, and one more fresh digit q=h+K. Put χ equal to the product of the K consecutive digits. Replace the old c by
```
c_new = (1+χ)c_old + χ x_q    over F₂.
```
On the first address block of length 2^h where χ=1 this forces colour 0; on the next such block, with x_q=1, it forces colour 1. Choose every future stage's first affected address past both blocks. At each finite stage c is periodic and balanced: χ depends only on fresh digits, is independent of the old periodic balanced tape over the joint period, and x_q is balanced even conditional on χ=1. In every initial address interval [0,N), the fraction with χ=1 is at most 2^(−K): that event occupies the *last* 2^h entries of each period 2^(h+K). Taking the K_j with summable 2^(−K_j) makes the limiting tape have density one half, by comparing uniformly with the finite balanced approximants.

At stage j the new coefficient addresses are at least (2^K−1)2^h, since they all contain the χ bits, and there are at most as many new coefficients as old coefficients plus one. Choose h large enough that the cumulative count after the update is at most 2^(−j) times the smallest new address. No earlier coefficients are changed. Hence the final coefficient support, and therefore b, has density zero.

**Columns and block phases.** If S is forward time shift then the wall at fixed column i is (1+S)^i b, by the Pascal update. It is supported in a union of at most i+1 translates of the sparse support of b, so still has density zero. A fixed block XOR can be 1 only if the block meets that support, which gives density zero for every alignment. The countermodel is not an assertion about the distribution of actual prime colours: it shows that even adding balanced global colour density to the monochromatic-run input cannot establish a bounded pulse-gap wall.
