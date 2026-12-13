# A uniform conditional frozen-prime relay within each mod-120 residue class

Use the [linear-middle fixed relay](https://github.com/eliottcassidy2000/abstract-structures/commit/ea589ea711bdf7d7dd11eaf1bcec032922440e41). For distinct odd nonsquare ports a,b with a≡b (mod 4) and **a≡b (mod 3)**, let c=(a−b)/4 and use the following polynomial family:
    
    x=k²−a,    y=4k+4+a,    z=(k+c)²−b.

The successive squares on a−x−y−z−b have roots k,k+2,k+c+2,k+c. Take k even if c is even. If c is odd, the root pair has opposite parity, so this particular family cannot give an odd-only prime relay. Thus for the following result assume the sharper a≡b (mod 8), making c even. Impose k≡0 mod 6 when a,b are units mod 3 and equal mod 3. Then x,z are both nonzero mod 3 and y≡a+1 mod 3, so this works for a≡b≡1 mod 3, not 2. When a≡b≡2 mod 3 instead, neither quadratic has any root mod 3, and choose k≡1 mod 3 to avoid the middle root. This covers all same mod-24 odd prime pairs greater than 3.

There is one more small prime to address. At 5, the three forms might cover all five residue classes. Replace the ±2 increments by a common ±d, with d=10 and c=(a−b)/(2d), whenever the ports have the corresponding stronger congruence. More simply, for the fixed ±2 recipe assume a≡b (mod 5) and c≡0 (mod 5), as happens under a≡b mod 120. Then the quadratics have identical forbidden residues, so together with the linear form they cannot cover all five. For primes ≥7 the sum of the three polynomial degrees is only five. This proves conditional private four-edge prime relays for pairs of primes >5 in the same residue class mod 120 (the bank may contain arbitrary other frozen positive integers). The middle guard uses distinct fresh auxiliary primes ≥13 as in the fixed 43,67 proof. The endpoints' nonedges follow from the finite shared-exit test; any nonedge between the new outer vertices follows from their same mod-four class.

No uniform conditional result is claimed here for different mod-120 classes; the 43,67 example is exactly such an extra class outside this sufficient criterion. The stronger unconditional statement for odd composite relays does not require the prime sieve.
