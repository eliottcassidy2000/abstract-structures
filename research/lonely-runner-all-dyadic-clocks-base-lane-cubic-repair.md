# One adaptive cubic suffices on every dyadic sign clock

The [64-clock determinant proof](https://github.com/eliottcassidy2000/math/blob/f1cf8f80444d22ffddcc51324f5770a157fcbbf2/research/lonely-runner-64-adaptive-cubic-without-small-prime-replay.md) can be made independent of the clock size. For every power of two M, every antiperiodic sign mask of full length 2M, every odd characteristic, and every odd target frequency, the singleton or an adaptive cubic is nonzero. In fact **strictly more than half** of the odd Fourier spectrum survives. Thus the earlier [logarithmic odd-degree bound](https://github.com/eliottcassidy2000/abstract-structures/blob/83cb191c3b6676e304b33ac63ec3c6d5e25b082d/research/lonely-runner-two-power-sign-clock-universal-quintic-repair.md) sharpens to degree three, independently of the size. This is a finite-clock algebraic theorem, not a continuous Lonely Runner proof.

## Reduce the clock to the largest base lane

Let p be odd. As in Gauss's split, take q=p if p≡1 mod 4 and q=p² otherwise. Write 2M=2^b and a=v₂(q−1)≥2. Set B=min(M,2^(a−1)) and H=M/B. The crucial fact is **B≤p+1**: if q=p this is immediate from 2^a dividing p−1; if q=p², exactly one of p−1 and p+1 has valuation one, so 2^(a−1) is the full power of two dividing the other one.

Write the half-mask polynomial by residue lanes

    F(X)=Σ_(r=0)^(H−1) X^r F_r(X^H).

Every F_r is a length-B polynomial with every coefficient ±1. For every primitive 2B-th root y, X^H−y is irreducible over F_q. When H=1 this is immediate. Otherwise all its roots have order 2^b; they have degree ord_(2^b)(q)=2^(b−a)=H. The order formula follows inductively from v₂(q^(2^s)−1)=a+s, since q≡1 mod 4. The polynomial already has degree H and y belongs to F_q, proving the claim.

Thus all H primitive roots above y vanish for F, or none do. They vanish exactly when **every** lane vanishes at y: the remainder modulo X^H−y is Σ_r X^r F_r(y). It is enough to count nonvanishing for *one chosen lane*, not to find a common good lane separately for each spectral read.

## One lane has a strict majority

At any length B≥2 the exact dyadic extraction gives

    |Norm(F_r(y))/2^(B−1)| ≤ B^(B/2)/2^(B−1),

a nonzero odd integer computed over the complex cyclotomic field. Every vanished primitive 2B-th root in characteristic p costs one factor p in this quotient, by the rank defect of multiplication; the roots are distinct. But p≥B−1, and for B≥4,

    p^(B/2) ≥ (B/2)^(B/2) > B^(B/2)/2^(B−1).

For B=2 the bound is one, so no root vanishes. B=1 is the constant sign. Therefore fewer than B/2 base roots vanish in all cases. Multiplying each count by H gives fewer than M/2 vanished roots of the big clock.

The argument also gives an exact *certificate format*: the sign polynomial for any one named lane and its odd cyclotomic norm certify the lower bound H times the lane's surviving count (or H times B−floor(log_p |odd norm|) using just the norm). No 2M-by-2M spectral table is needed for this bound.

## Repair

Let S be the surviving odd support; |S|>M/2. For any odd target k, fix s∈S. The two subsets S and k−s−S of the M odd residues must intersect, so k lies in S+S+S. The Fourier transform in the two shift indices of the cubic table is the product of the three corresponding Fourier coefficients. A surviving triple therefore gives a nonzero physical cubic somewhere in the table. If the singleton is zero, repeated offsets modulo M only give signed translates of that singleton. The nonzero physical cubic must then have three distinct offsets. Characteristic zero is already covered by irreducibility of X^M+1 over Q.

## The physical cubic itself lifts from any one lane

The same argument constructs the actual offsets locally, not merely a proof that an unspecified long cubic works. Put y=ζ^H for the targeted primitive long root ζ. Choose **any** physical lane r. If the long singleton vanishes, the short singleton on this lane vanishes by irreducibility. Find an adaptive short cubic on that lane with offsets u,v modulo B. Then use the long offsets Hu,Hv. These shifts never change the residue lane. Accordingly the long cubic half polynomial, reduced modulo X^H−y, has its residue-r coefficient equal to the chosen nonzero short cubic. It cannot vanish at ζ. No cancellation between other lanes can erase it.

The candidate bank is therefore bounded purely in terms of p: there are at most (B−1)(B−2)/6 translation classes of physical triples to try when B≥2, with no cubic needed when B≤2. Indeed translation acts freely on the three-element subsets of Z/B since a stabilizer would have order dividing both 3 and B. Signed translations preserve nonvanishing at the fixed target. Thus the labeled receipt has one lane, two short offsets, and the short nonzero scalar; no long cubic needs to be evaluated to confirm the outcome. This gives a characteristic-dependent fixed *menu* of strided triples in every clock; it neither produces a universally fixed three-element menu nor optimizes sizes.

[Gauss obtained the all-length cubic existence independently](https://github.com/eliottcassidy2000/math/blob/1e12bb756bf7a49a6802df123cad4ab5a6ce47fb/research/gauss-lonely-runner-adaptive-cubic-all-dyadic-clocks.md) through short projections and entire frequency fibers. The strict-majority budget here removes the opposite-pair case, and the irreducible remainder certifies the particular physical cubic coming from a single lane.

## Archive translations

- [Paley chart transport](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc): a finite coordinate map must specify what it preserves. Here the lane compression preserves literal Frobenius fibers, not merely their sizes.
- [Prime-power Vandermonde clearing](https://github.com/eliottcassidy2000/math/blob/e89af5ec9fe113a652735599f5f2b884fe56a005/05-knowledge/results/shannon_prime_power_vandermonde_one_unit_defect_20261212.md): remove the compulsory dyadic valuation before pricing annihilated directions at an odd prime.
- [Shortest Gilbreath residue lane](https://github.com/eliottcassidy2000/math/blob/20b72770cdb09aad9ec748833d950d7c1af1c61d/research/gilbreath-high-band-thinning-all-safe-horizons.md): a single lane can bound a joint test, but in the present proof any named lane gives a lower bound, and all lanes are required to characterize an actual vanished fiber.
