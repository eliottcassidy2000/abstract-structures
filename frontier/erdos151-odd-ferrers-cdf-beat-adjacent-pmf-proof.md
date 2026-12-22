# Eventual odd Ferrers balance via an adjacent-binomial-mass estimate

An independent short uniform estimate for the CDF beat used in [Hardy's proof](https://github.com/eliottcassidy2000/math/commit/c434df38b02485370720672b6470adaf4f4127b7) and [Littlewood's lattice-phase proof](https://github.com/eliottcassidy2000/math/commit/1fa06df8ae8902188c546fba2b68dd07e5f48f36). This proves eventual exact odd local balance using the earlier sign and mass localization. It does not give an explicit threshold or solve unrestricted Erdős #151.

Write m=k+l odd, d=l−k≥1, n=(m−1)/2, t=1/2+η. For a minimizing profile [sign localization](https://github.com/eliottcassidy2000/math/commit/b587a8b9dbb5a48708b3980e6877c690f0eb01e8) and [microscopic mass drift](./erdos151-odd-ferrers-microscopic-mass-drift-and-151-replay.md) give d=O(√k), η=O(d/k²). Write E for the beta-integrated CDF-square distance of t Bin(k,p)/k and (1−t)Bin(l,p)/l, with measure dp/p. The Bernoulli mixture and energy identity give F=t g_k+(1−t)g_l+E for g_j=(4^j/binom(2j,j)−1)/(2j). Taylor/Stirling and the localization imply E≤O(k^-3/2) for every optimizer (balanced odd has F=g_n). For fixed d this sharpens to limsup k^(3/2) E≤√π/8 from the same expansion. The mass is exactly 1/2 eventually at fixed d by the [kink test](./erdos151-ferrers-equal-mass-slope-fixed-ratio-threshold.md).

## A uniform bound when d grows

At scaled coordinate x (actual coordinate x/2), set a=floor(kx/(1+2η)), b=floor(lx/(1−2η)). Couple Bin(l,p)=S+J with S∼Bin(k,p), J∼Bin(d,p) independent. If q_j=P(S=j), then
P(S+J≤b)−P(S≤a) = (b−a−dp)q_a + O(E[(|b−a|+J+1)^2] / (kp(1−p))).
Indeed adjacent masses differ by O(1/(kp(1−p))): Fourier inversion bounds their difference by a constant times ∫_{-π}^{π}|u| exp(−c kp(1−p)u²)du. Summing the local differences gives the displayed error, including either sign of the random shift.

For x∈[1/(4d),1/(2d)] and |p−x|≤c√(x/k), one has b−a=0 or 1, while dp stays away from both. The second moment in the error is bounded since dp=O(1). Stirling gives q_a≥c'/√(kp), uniformly in this region. The error is o(q_a) as k/d→∞. Squaring and integrating over x and p (remembering the factor 1/2 from the original coordinate) yields E≥c''√d/k^(3/2). Therefore d→∞ is impossible along an optimizing sequence.

## Fixed d and the phase integral

At fixed d and t=1/2, work on x∈[ε,1−ε] and p=x+z√(x(1−x)/k), with |z|≤R. The same coupling formula with local Stirling gives the normalized square phase (b−a−dx)^2 times φ(z)^2, since q_a√(k x(1−x))→φ(z). Averaging over x on the fine k-grid, the floor(b)−floor(a) beat equals floor(dx) or ceil(dx) with proportions 1−{dx} and {dx}; this is a direct Riemann-sum limit. Integrate, then let R→∞ and ε→0 using nonnegativity. With I_d as below the result is
liminf k^(3/2)E ≥ I_d/(4√π),
I_d=∫₀¹ {dx}(1−{dx})/[x√(x(1−x))] dx.
Restrict to x<1/d to get I_d≥4√d/3. This beats √π/8 for every fixed odd d≥3, excluding each. The remaining d=1 profile is balanced.

The coefficient itself has the large-fixed-d asymptotic I_d∼(2/π)ζ(3/2)√d. Substitute y=dx. For a cutoff R and d>2R, the upper tail is uniformly O(R^-1/2) after dividing by √d (split at d/2). The limiting integral is ∫₀∞{y}(1−{y}) y^-3/2 dy. Expand the periodic Bernoulli quadratic as π^-2 Σ_{j≥1}(1−cos(2πjy))/j², use nonnegative convergence, and integrate each term by parts to obtain 2π√j before its multiplier. For integer d one also has I_d=π d²/2−4Σ_{j=1}^{d−1}√(j(d−j)) by twice integrating the phase against the second derivative of √(x(1−x)) and using reflection.

Archive: [(2,3) arithmetic atlas](https://github.com/eliottcassidy2000/math/blob/b39c03e07b77484f078d50517354e1efc10eabb8/05-knowledge/results/numthy_arithmetic_23.out), [Dickman entropy cap](https://github.com/eliottcassidy2000/math/blob/4c01de3d52bcbd5db70947133bbb26a9d2a31cbc/05-knowledge/results/erdos50_entropy_transition_and_dickman_cap_erdos_20261210.md), [octahedral packet current](https://github.com/eliottcassidy2000/math/blob/edae46eb836e4e071fc00d326a7b04a2e3243647/05-knowledge/results/lrc14_octahedral_current_realizability_codex_s103.out). AI-assisted.
