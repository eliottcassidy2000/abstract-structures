# Hart multiplier versus midpoint budget across factor-size shells

[First-center factor-shell theorem](https://github.com/eliottcassidy2000/math/blob/48a87b5e933ef05d5f2cff31d92c1fac57fb7b41/research/weil_hart_probe_factor_scale_transition_and_exact_short_factor_20261214.md) and [balanced worst-case midpoint tradeoff](https://github.com/eliottcassidy2000/math/blob/7fa4ced9990f540d2dd649b3d44b5e2dbd32feef/research/gilbreath_balanced_semiprime_worst_case_multiplier_square_root_barrier.md) control different quantifiers. Here is the density-one tradeoff throughout all factor shells.

**Theorem.** Fix 0<α≤1/2 and 0≤β<1−α. For n=qr∈[X,2X], primes q<r, q∈[X^α,2X^α], let L=floor(X^β). At multiplier k test the L consecutive integers beginning at ceil(sqrt(kn)), and require a proper factor of n from the square. Denote the least successful multiplier by M_L(n). For every ε>0, a proportion tending to one satisfies

    X^(m−ε) ≤ M_L(n) ≤ X^(m+ε),   m=max(1−2α,(1−2β)/3).

If β>3α−1, for every sufficiently large product in the shell the answer is exactly the least positive odd integer u satisfying

    uq > r + 2L − 2sqrt(2Lr).

At β=3α−1 within the parameter range the answer is of order X^(1−2α) for every product. This measures the maximum multiplier needed in a complete search, not the number of operations or the distribution of actual hot labels.

**Gate.** A usable square splits kn into uq and vr with uv=k, u≡v mod 2, and at least one proper gcd with n. Its integer midpoint A satisfies A−sqrt(kn)<L exactly when (sqrt(uq)−sqrt(vr))²<2L; the strict comparison incorporates the ceiling. Put Q=X^α, P=X/Q, R=P/Q, and ρ=r/q. Since L=o(r), the smaller and larger split rails are within a relative O(sqrt(L/r)) of each other, uniformly in v. Thus u≍Rv, k≳R. When L≫q²/r, the open interval at v=1 is (r+2L−2sqrt(2Lr),r+2L+2sqrt(2Lr)), containing an odd multiple of q, with u∼r/q and u<r. Any smaller k also satisfies k≤(1+o(1))r/q; then the larger rail is at most sqrt(kn)+O(sqrt(L)*(kn)^(1/4)+L)=(1+o(1))r, forcing v=1. This proves the exact rule.

**Lower side of the typical threshold.** A hit with k≤K forces v≤V=C sqrt(K/R), and O(Rv) possible u for each v. At a fixed q,u,v, the interval of possible r has length O(sqrt(LP/v)+L/v), with the latter term absorbed by the former. Hence the total number of integer pairs admitting a hit is

    O(Q R [sqrt(LP) V^(3/2)+V²])
      = O(X^(3/4) sqrt(L) K^(3/4) + QK).

For K=X^((1−2β)/3−ε) this is power-saving in X; the bound k≳R handles the case where the first exponent dominates. The shell has ≫ X/log²X prime products by the prime number theorem in fixed relative intervals inside the shell (e.g. q≈1.02Q, r≈1.2P in sufficiently small fixed neighborhoods).

**Upper side.** Dirichlet gives 1≤v≤H with |vρ−u|≤1/H and u≍Rv for large fixed H or growing H. Use the same parity by doubling both rails, so k=4uv and the midpoint and deficit are a=uq+vr and b=|uq−vr|. Here b≪Q/H, a≍vP, and a−sqrt(a²−b²)≤b²/a; hence the gate holds as soon as v≥T=C Q³/(L X H²) for a sufficiently large constant C. In these uses H=o(Q), giving v<q and u<r, so the gcd really factors n. If β=3α−1, sufficiently large constant H makes T<1 and gives the uniform boundary estimate. If β<3α−1, choose H=floor(X^(α−(1+β)/3+δ)) for sufficiently small δ>0. A miss implies some v<T, a numerator among O(Rv), and r in an interval of length O(Q/(vH)) at fixed q,u,v. If T≤1 nobody misses; otherwise the number of integer pairs with such a rational approximation is

    O(X T/H + (X/Q) T²)
      = O(X^(1−3δ) + X^(α+1/3−2β/3−4δ)).

Both terms are power-saving, and for successes k≪RH²≪X^((1−2β)/3+2δ). This completes the proof.

**Replay.** A literal square-and-gcd test and a separate parity-compatible factor-split enumeration gave identical minimum multipliers at L=(1,2,4,8,16). For (q,r)=(11,113),(17,509),(71,149),(101,409),(109,157), the rows are (9,7,7,5,3), (27,25,23,21,17), (8,8,3,1,1), (16,16,3,3,3), (24,15,1,1,1).

**Gilbreath boundary.** An interval factor-bank miss excludes small q. It does not imply that the remaining labels have the shell-typical rational approximability above. A usable next transfer would bound the number of live hot labels in the explicitly described thin rational strips, rather than applying an unconditional product density to a selected subset.
