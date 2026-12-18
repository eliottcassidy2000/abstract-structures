# The two-prime shrinking shell has an exact Diophantine threshold

This is the converse to [Kaczynski’s shrinking-shell estimate](https://github.com/eliottcassidy2000/math/blob/f7d5fc8270dac0fdcb06f36ed384748ea5c9f734/research/gilbreath-shrinking-primorial-shell-power-saving.md), and a growing-modulus extension to [Euler’s marked-exponent law](https://github.com/eliottcassidy2000/math/blob/6b6c3d7d3a24653af438c4b82dded9d9fd69008c/research/gilbreath-shrinking-shell-marked-exponent-residue-law.md). These are wheel-phase counts, not a count of consecutive-prime strings.

Fix distinct primes p,r, a=log p, b=log r, α=a/b. Let q_j be the convergent denominators of α. For a fixed τ≥1, the following are equivalent:

* q_(j+1)=O(q_j^τ).
* For every T→∞ and 0<h≤1 with hT^(1/τ)→∞, the number of (u,v)∈Z²_≥0 with T−h<au+bv≤T is asymptotic to hT/(ab).

Fixed lower exponent bounds or fixed translations of T leave the assertion unchanged. Put λ=limsup log q_(j+1)/log q_j. For h=T^(−β) the law holds at every β<1/λ and there are infinitely many empty shells at each β>1/λ. At β=1/λ the theorem characterizes the regime with an additional diverging width factor, not the fixed critical multiple.

## Upper bound and growing marks

For each u up to T/a, counting v is counting {uα} in a circular interval of length h/b (reduce to h<b; larger widths split). The last O(1) u account for the nonnegative-endpoint constraint. A translated block of q_j iterates is within O(1/q_j) of a translated q_j-grid and has discrepancy O(1) for every circular interval. Greedily split N iterates into convergent blocks. Their multiplicities are at most min(N/q_j,q_(j+1)/q_j). Splitting the sum at q_j=N^(1/τ) gives O(N^(1−1/τ)) for τ>1, since every second denominator at least doubles. For τ=1 the usual discrepancy O(log N) would not suffice at the desired threshold. Instead start with a convergent q between c√(N/h) and √(N/h), possible by bounded quotients when hN→∞. Decompose into full q blocks plus a remainder. The remainder, a subset of a q block, has ≤hq/b+O(1) hits. Thus the total error is O(N/q+hq+1)=O(√(Nh)+1), which is o(Nh). This also applies to windows of length a fixed positive multiple of h.

For a specified residue pair u≡i,v≡j mod m, choose 0≤i,j<m and replace (T,h) by ((T−ai−bj)/m,h/m). In particular, when m=o(T) and (h/m)(T/m)^(1/τ)→∞, every named class has count (1+o(1))hT/(abm²), *uniformly over its two labels*. Bounding the first log-share to a fixed interior interval just restricts the consecutive block of u, and restricting the scaled depth replaces h by a fixed proportion of h. These counts give uniform log-share and log-depth jointly, even conditioned on a growing residue class. No independence across different auxiliary moduli is assumed beyond the image of this register.

## Empty-shell converse

Write q=q_j, Q=q_(j+1). For 0≤u≤Q/8, the rotation uα stays within 1/(8q) of the q-grid because |α−p_j/q|<1/(qQ). Choose T in [aQ/16,aQ/16+b] with {T/b}=1/(2q). For large Q every contributing u must be ≤Q/8. The entire interval (T−b/(4q),T], modulo b, avoids all those grid neighborhoods, so the shell is empty at h=b/(4q) and every smaller width. If Q/q^τ is unbounded, take the subsequence on which it diverges: hT^(1/τ) then grows without bound, disproving uniformity. Similarly for β>1/λ choose a limsup subsequence with Q^β/q→∞ and fit the width T^(−β) inside the empty shell. This supplies an obstruction using the very same convergent grids as the upper argument, not just the mean-spacing lower bound.

Background: [Slater’s rotation gap and step problem](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/gaps-and-steps-for-the-sequence-n-mod-1/D03A3F36A89E9E89D3F168CF855A0F73). [Matveev](https://iopscience.iop.org/article/10.1070/IM2000v064n06ABEH000314) gives finite effective power control for a fixed prime pair; it does not identify λ.
