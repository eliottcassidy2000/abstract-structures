# The actual odd-prime Gilbreath parity columns are not binary-automatic

The [fixed-prime-prefix supply of left Pascal marks](https://github.com/eliottcassidy2000/math/blob/509ab0083edc8f57d0c60ca3deb863fb8d495113/research/littlewood-gilbreath-left-pascal-support-and-exact-wall-debit.md) uses [Shiu's consecutive prime runs](https://doi.org/10.1112/S0024610799007863) to rule out eventual disappearance. Here combine those runs with equidistribution over long index intervals to rule out *every finite binary digit automaton*, not just a periodic pattern or a linear recurrence.

**Theorem.** Take the true consecutive odd-prime sequence p_0=3,p_1=5,... and its half-gaps g_j=(p_(j+1)-p_j)/2. For each fixed column j, the sequence of parity bits ((D^t g)_j mod 2) for t=0,1,2,... is not 2-automatic. The same holds for reductions mod 2^s at fixed s>=1, and for digit bases which are powers of two. This says nothing against the claimed constant wall at the separate prime-2 anchor.

## 1. The prime-index residue word is not automatic in any base

Write r_n=(p_n-1)/2 mod 2. Shiu gives arbitrarily long monochromatic runs in this word (indeed in both colors). On the other hand the [prime number theorem in arithmetic progressions](https://terrytao.wordpress.com/2009/09/24/the-prime-number-theorem-in-arithmetic-progressions-and-dueling-conspiracies/) implies that the number of ones in the prefix of n prime indices is n/2+o(n). In particular, on [A k^m,(A+1)k^m) with any fixed integer A>=1 and base k>=2, the two colors each have asymptotic fraction one half.

Suppose a finite automaton reading most significant base-k digits produced r. Each sufficiently long monochromatic run contains an aligned block [a k^m,(a+1)k^m), with m arbitrarily large. After reading a the machine is at one of finitely many states; all m-digit suffixes starting there must have the same output. One state recurs for unbounded m. Choose one fixed positive prefix A reaching that state. For those same m, every suffix following A has the same output, giving monochromatic [A k^m,(A+1)k^m). This contradicts the prime-index balance. Finite shifts of the prime-index word have both properties too.

## 2. Pascal keeps finite binary-automaticity, in both directions

For a binary sequence u define Tu(n)=sum_(j submask n) u(j) over F_2. Applying T twice is the identity: a fixed term at submask j is counted once for each intermediate submask, an even number unless j=n. For decimations u_0(n)=u(2n) and u_1(n)=u(2n+1),

    Tu(2n)   = T(u_0)(n),
    Tu(2n+1) = T(u_0+u_1)(n).

Thus if u has a finite 2-kernel, the finite F_2-span of that kernel contains every input to T needed by any further binary decimation. The kernel of Tu is finite too. This proves preservation of binary automaticity via its standard finite-kernel characterization; involutivity proves equivalence.

At fixed j, let r' be the prime-index word starting at j. Modulo two the half-gap word is (I+shift)r', so the left apex of that shifted half-gap word at depth t equals (Tr')(t+1), by Lucas's binary rule. Adding one initial bit preserves automaticity. Consequently automaticity of the half-gap parity column would force automaticity of r', a contradiction. The other modulus statement follows by the parity projection; the base statement by grouping binary digits into fixed-size blocks.

This rules out certifying the whole actual parity-column dynamics by a finite binary digit machine. It does not rule out a finite automaton for the *hot versus cold* indicator, a finite check under another justified structure, or the Gilbreath conjecture itself.
