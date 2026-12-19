# Cap two is not binary: the exact alternating-pulse obstruction

The [sparse-guard reduction](https://github.com/eliottcassidy2000/abstract-structures/blob/2aaae66ef8a57528f0f3f0bd5570e21f69af5a27/abstract-concepts/gilbreath-arbitrary-sparse-binary-tail-pulse-budget.md) makes an eventually binary column sufficient for eventual cooling of the prime-2 wall. What if one can prove only that the column is eventually bounded by **2**? The residual obstruction is an exact temporal gate, not a question about the density of 1s.

Let (b_t) be a right-column trace eventually in `{0,1,2}`, with infinitely many exact 1s, and put (a_{t+1}=|a_t-b_t|) in its adjacent left column. Then (a_t) is eventually in `{0,1,2}`: while above 2 it never increases, and each (b_t=1) subtracts one. Once cold enough, the cap is preserved.

Label the successive late times of (b_t=1) as (s_0,s_1,\ldots). At each such time the next left value is binary. Its parity toggles at each (s_i), and is constant between them. On the interval after (s_i) through (s_{i+1}), inclusive of time (s_{i+1}) but excluding its update:
- If that parity is odd, the left value is identically 1. Any right value 2 is harmless.
- If that parity is even, the left value starts at 0 and is exactly 2 times the parity of the number of right 2s already processed since (s_i). Thus **even a pair of right 2s is not harmless**: it can restore 0 at the boundary endpoint, but the first causes a hot excursion.

Consequently the left column is eventually binary **iff** all sufficiently late right 2s lie in the odd left-parity intervals, or equivalently (b_t=2\Longrightarrow a_t\equiv1\pmod2) for all large (t). This is a named temporal condition; it cannot be replaced by counting the 2s in a block modulo two. For finite counts, if there are (k) violations after the cap-two entrance then at least (lceil k/2\rceil) distinct left hot cells occur, counting update endpoints: each violation has a hot member in times (t,t+1), and one hot cell can pay for at most two violations.

## Specialization to the genuine prime-2 wall

Let (g_0(t),g_1(t)) be the first two traces of the consecutive odd-prime half-gap array. Suppose **the second** (g_1(t)) eventually lies in `{0,1,2}`. The [Shiu–Pascal argument in the sparse-guard card](https://github.com/eliottcassidy2000/abstract-structures/blob/2aaae66ef8a57528f0f3f0bd5570e21f69af5a27/abstract-concepts/gilbreath-arbitrary-sparse-binary-tail-pulse-budget.md#actual-primes-supply-recurrence-automatically-if-a-column-becomes-binary) guarantees infinitely many exact 1s in (g_1), since at cap two an odd height can only be 1. Under this hypothesis, the original prime-2 wall is eventually all 1 **iff** the configurations
```
g_1(t)=2 and g_0(t) is even
```
occur only finitely many times. The sufficiency follows from the gate and the infinitely many 1s in the eventual binary (g_0). For necessity, write the original odd wall update as (w_{t+1}=|w_t-2g_0(t)|) with the common half-gap time indexing. Two consecutive wall heights 1 force (g_0(t)\le1). That is exactly the condition the gate characterizes. The parity in the displayed criterion can be read from the mod-4 prime tape by the Pascal transform; the identification of the right 2s still requires integer information.

Even nonperiodicity of both traces' parities is not enough without the gate. For a prescribed boundary, take (b_{n^2}=1) for all integers (n\ge2), and (b_{n^2+1}=2) for even (n\ge2), zero elsewhere. Launch (a_0=1). On the square updates, the odd/even phase alternates, and the extra 2 falls in a zero phase each time. The left height 2 occurs infinitely often. Both time parities are non-eventually-periodic; the left parity has alternating constant runs of growing length. This is an interface counterexample, not a prime-gap tape. Neither the genuine cap-two entrance nor its temporal gate is proved here.

Checked the interval formula on every ternary forcing word of lengths 0–8 with four initial heights (39,364 states); the proof is the scalar recurrence above. This refines the [all-even lane criterion](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath_prime_residue_gate_two_rails_20261214.md), which concerns spatial parity windows, by separating a temporal mixed-phase excursion from its endpoint.
