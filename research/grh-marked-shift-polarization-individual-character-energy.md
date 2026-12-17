# Marked shift probes resolve the rational character-orbit energy

The [Ramanujan projector](https://github.com/eliottcassidy2000/abstract-structures/blob/f44865eb0f13a5ba357affd9951de1b042c56120/research/grh-unweighted-tournament-galois-orbit-energy.md) separates rational orbits. Its one scalar merges the conjugates inside each orbit. But a *named cyclic shift* of that same board, followed by polarization, recovers the squared amplitude of each conjugate pair without algebraic coefficients in any tournament.

## Exact finite readout

Compress to the cyclic quotient C_m by the marked kernel as in the [append-only construction](https://github.com/eliottcassidy2000/math/blob/c7edc2279185e6395c508ab9a82200f84a739b08/research/grh-marked-append-only-exact-parallel-arrival-budget.md). For an integral tape d, let w=D P d, where D=rad(m) and P is the projector onto faithful frequencies on C_m. Write S for the cyclic shift. For m>2 let h=phi(m)/2, index u over the h distinct pairs ±u of faithful frequencies, and put e_u=|d̂(u)|² for the unnormalized Fourier transform. Then

    C_k = <w,S^k w> = (2 D²/m) Σ_u e_u cos(2πuk/m).

Read C_0 as twice the deficit of the balanced-score tournament for w. For k=1,...,h−1 construct the board with balanced scores w+S^k w, using the same marked cyclic score register. Its triangle deficit is C_0+C_k. Thus h integer triangle counts suffice. The recovered |d̂(u)|² may be algebraic; only the arithmetic decoding uses that field. Real data cannot distinguish the magnitudes at u and −u because those Fourier coefficients are conjugates.

Set x_u=cos(2πu/m); the h x_u are distinct. The matrix T_k(x_u), k=0,...,h−1, with T_k the Chebyshev polynomials, is invertible because their degrees are successive and their leading coefficients nonzero. This also proves h is necessary for a linear inversion on unconstrained real spectral energies (not a lower bound for arbitrary coding of integral tapes). At m=2 there is one real frequency, read from the base board. A cyclic generator must be marked: rechoosing it permutes the recovered pair labels, unlike the base scalar.

For m=8 the two pairs are ±1 and ±3. Here D=2 and the normalization in the display is one, so e_1+e_3=C_0 and e_1−e_3=√2 C_1. For m=16 the four rows are k=0,1,2,3. Odd k distinguish the two lifts of each old pair (±u versus ±(u+m/2)); even k read their sum at half the order. More generally for the tower m=2^s, s≥3, the recurrence splits into even and odd k: even Chebyshev moments reduce by cos(2θ)=2cos²θ−1; the odd part is this same polynomial interpolation up to an invertible triangular basis change and a nonzero factor cos θ on each chosen lift. This is an exact dyadic sum/difference fold with a named shift as the missing mark.

## The arithmetic boundary

Compare the [single marked prime-ray board](https://github.com/eliottcassidy2000/abstract-structures/blob/30a2fbbb238b54c89405f748f6c0eb985769e3f4/research/grh-prime-power-ray-single-registered-tournament-board.md), which keeps full phase by using weighted residues, and the [sparse height theorem](https://github.com/eliottcassidy2000/math/blob/34507b5ab5c4fe3db40aad945b89a0c12566bdb4/research/dedekind-grh-power-sparse-tournament-boards-by-positive-divided-differences.md), which thins the height axis instead. The present inversion thins neither prime support nor test heights. It gives finer diagnostics from unweighted tournaments, does not recover complex phases from energies, and yields no bound on prime cancellation.
