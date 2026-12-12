# The first ramified carry makes the parity seam strictly useful

Use the [closed four-orbit minimum](four-orbit-closed-gaussian-minimum.md). For any prime conductor with four signed doubling orbits put h=(p−1)/4. The first moment where the odd coupled rail **strictly beats both pure rails** is
```
R = h(p+1)+1.
```
If p=a²+b², its exact folded imbalance there is
```
p^h · [p + |a²−b²| + 2ab]/2 .
```
In particular at conductor 73 the first such moment is 1333, with imbalance 84·73^18, whereas the Gaussian-only value is 103·73^18 and the real-only value is 146·73^18.

**Before the first ramified jump**, all jumps have size one and cycle in order 1,2,3. If all exponents equal c, write P=p^c. The generator is a real Gaussian unit times P, and the coupled rail can only tie the pure Gaussian price P. If the exponents are (c+1,c,c), the coupled rail costs at least half the Gaussian generator's L1 norm, hence at least p^c√p/2, greater than the real price 2p^c. Here p≥17 because p≡1 mod 8 and p=9 is not prime. If the exponents are (c+1,c+1,c), the Gaussian-only price is at most p^c√(2p)<P, while every coupled price is at least P. So strict coupling never wins in those three regimes.

The first extra digit is the character-1 jump at hp+1, by the [ramified jump clock](ramified-jump-clock.md). At that point the exponents are (h+2,h,h); the Gaussian generator has size p^(h+1), so even half its L1 norm exceeds the real price. The next change is the ordinary character-2 jump at hp+h+1. The exponents become (h+2,h+1,h), making the Gaussian generator p^h(a+ib)^2 up to a unit and conjugation. Its Euclidean length is now **exactly** P=p^(h+1). Write A≥B>0 for its absolute coordinates. Then A−B<P<A+B, and the coupled price is precisely (P+A+B)/2, strictly less than A+B and 2P. Neither coordinate vanishes because p is odd and its two-square coordinates are nonzero and unequal.

Thus the parity mark is not merely a reconstruction constraint: the first extra ramification digit synchronizes the two pure scales, and the synchronized optimum needs an odd contribution from both. This concerns the folded mass only.
