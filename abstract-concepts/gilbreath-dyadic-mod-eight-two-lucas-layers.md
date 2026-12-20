# The dyadic mod-8 Gilbreath ledger has exactly two Pascal layers

Extending the [odd-fold mod-4 ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/37212876001f7d35327ccdfaada389443fe759ff/abstract-concepts/gilbreath-dyadic-mod-four-odd-fold-sierpinski-ledger.md), no common comparison chamber is needed. On an increasing odd list p of length d+2, put g_i=(p_(i+1)−p_i)/2. Form its absolute-difference rows. Write N_(t,i)=max(0, row_(t,i)−row_(t,i+1)), the negative part of the forward difference. The exact integer apex is

    (D^(d+1)p)_0/2
      + 2 Σ_(t,i) (-1)^(d−1−t−i) binom(d−1−t,i) N_(t,i).

This follows from |z|=z+2 max(0,−z) and iteration of the signed difference D.

For mod 8, the odd binomial slots read N mod 4, with the signed binomial weight retained mod 4. The slots with valuation exactly one only read parity of N (their sign does not matter). All higher-valuation slots disappear. At d=2^k−1 with k≥2 the first layer has 3^k−2^k slots and the second has **(k−1)3^(k−2)**. To count the latter, Kummer counts carries in i+(m−i)=m. In k binary places a unique carry starts in one of k−1 positions (pair 11), dies immediately above it (pair 00), and the other k−2 positions each have three choices. The excluded row m=2^k−1 has no carry, so every such pair is counted. At k=1 the second layer is empty.

For two lists of matching mod-8 prime marks and equal span, the linear contributions cancel mod 8 at these dyadic depths: their difference is 8z, with z endpoints equal, so its linear contribution is 4(D^(2^k)z)_0, zero mod 8 by the binomial parity test. Both source layers must still be carried, even if the apices already agree mod 4.

**Actual consecutive-prime witness.** The windows (1399,1409,1423,1427,1429) and (1759,1777,1783,1787,1789) both span 30 and have marks (7,1,7,3,5) mod 8. Their depth-three half-gap apices are 1 and 5, respectively. Their successive negative-part rows are [(0,5,1),(0,4),(0)] and [(6,1,1),(5,0),(5)]; with the signed Pascal weights these give a difference of 4 mod 8. Consecutiveness follows by trial division through 41 or a sieve through 1789. This is an interior comparison, not the prime-2 wall.
