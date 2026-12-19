# Long genuine prime runs force a hot prefix at the exit

[The guarded-entrance proof](https://github.com/eliottcassidy2000/abstract-structures/blob/3bbb17190984add09f38446f5f0ecf26490a250e/abstract-concepts/gilbreath-shiu-guarded-entrance-residue-debt.md) gives one shielded terminal during an in-class run. At its first **out-of-class append**, the obstruction is no longer one cell: **the entire prefix indexed by that run** has one nonzero folded lattice residue. Consequently no fixed uniform bound on the number or early depth of hot cells in the actual odd-prime right edge is possible. This is compatible with a cold apex or with binary tails at particular anchors.

## A cheaper symmetric guard

For D≥2 let P be the product of odd primes at most 2D−1. Choose an odd prime q>2D, set H=qP, and specify the odd class a modulo 2H by a≡1 mod P and a≡2 mod q. The class is reduced. For 1≤|j|≤D−1, all a+2j fail to be reduced modulo 2H: if j=−1 then q divides a−2; otherwise 1+2j is an odd integer of absolute value between 3 and 2D−1 and an odd prime factor of it divides P. Thus one exceptional prime suffices beyond a short primorial. With q chosen between 2D and 4D, log H=O(D), compared with the product of 2D−2 distinct guard primes in the earlier construction.

## Exact exit fold

By [Shiu's theorem](https://academic.oup.com/jlms/article-abstract/61/2/359/870705), take a maximal run of L≥2 consecutive primes in class a modulo 2H, arbitrarily late and arbitrarily long. The first following prime P₊ exists and is outside the class. Its half-gap g from the last in-run prime satisfies dist(g,HZ)≥D by the guard (all primes here exceed the guard primes).

Before exit the actual right frontier begins with L−1 entries in HZ: they are the full right frontier of the L−1 in-run half-gaps, each of which is a multiple of H. Exact nesting of right frontiers follows from the local append recurrence. The new frontier begins at g at depth zero and then reads those L−1 entries in order. Since dist(|x−h|,HZ)=dist(x,HZ) when h∈HZ, every one of its first L entries has **exactly** dist(g,HZ) as its cyclic distance. In particular each is ≥D. Modulo H the whole exit prefix lies in the single folded class {g,−g}; neither equality of the magnitudes nor a survivor at the wall is asserted.

It follows that for every fixed C and W, arbitrarily late actual odd-prime edges have their first W entries >C. More strongly, for every C and depth t, arbitrarily late edges have a height >C at depth t. Therefore a proof that needs an eventual uniform hot-cell budget, or an eventual uniform depth after which all newly anchored edges are binary, cannot cover every prime. An older portion of the edge can still cancel this exit distance before the prime-2 wall.

## Replay

Use the same mod-30 witness as the entrance proof. The full in-class run is 3431903, 3431933, 3431963, 3431993; it is preceded by 3431891 and followed by 3431999. The in-run half-gaps (15,15,15) have right frontier (15,0,0). Exit half-gap 3 gives the new prefix (3,12,12,12), all at distance 3 from 15Z. Trial division certifies successive primes in this short interval. This is an actual prime frontier barrier, not a counterexample to Gilbreath.
