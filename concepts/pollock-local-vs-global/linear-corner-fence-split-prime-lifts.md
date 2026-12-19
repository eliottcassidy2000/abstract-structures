# Split-prime lifts at the discrete Pollock corner fence

The [linear corner fence](https://github.com/eliottcassidy2000/math/blob/71693cb93e65b897cb40887a11415d9b12801cc6/research/euler-pollock-linear-corner-fence-distinct-terms.md) lists fixed wall distances r,s, and the [four-transfer cover](https://github.com/eliottcassidy2000/math/blob/34f552cc13a29d6bbe2d9d4b5731382ae8475e3b/research/hardy-pollock-four-transfer-cover-beyond-27.md) uses the modulus 7²·13·19. How can a fixed corner meet the split factors to arbitrary depth? The angular result's coverage range does not extend to these corner heights; the calculation below is about exact arithmetic compatibility.

For a fixed distance pair r,s set Q(a)=(a−r)²+3(3a−s)². Complete the square:

    28 Q(a) = [28a−(r+9s)]² + 3(3r−s)².

Let p≡1 mod 3 be prime with p≠7, and d=v_p(3r−s), allowing d=infinity when 3r=s. The exact number of residue classes a mod p^e with Q(a)=0 mod p^e is
* p^floor(e/2) if e<=2d;
* 2p^d if e>2d.

Indeed 28 is invertible, and sqrt(−3) exists at p and lifts to a p-adic unit. When e<=2d the square only needs valuation at least e. Otherwise it must have valuation 2d, and dividing by p^(2d) gives a square-unit congruence with precisely two simple roots modulo p^(e−2d). Each such class has p^d lifts in the divided coordinate. Thus there are always lifts, but the aligned distance pair s=3r has a merged square root and a slower density decay. For a fixed nonaligned pair and p, the eventual density is 2p^(d−e). This distinction disappears if only Q or its first residue is recorded.

For the top pair (r,s)=(4,2), the polynomial Q/4=7a²−11a+7 has one simple root mod 7, so it has one root mod every power of 7; mod 49 that root is 14. It has two simple roots mod 13 (2,7), and mod 19 (9,17). By CRT the top corner meets 7^i·13^j·19^k in exactly four classes for every i,j,k>=1. At (i,j,k)=(2,1,1), the exact classes mod 12103 are 7560, 8491, 9471, 10402. Each gives arbitrarily large even a as well as odd a. Conversely for uniform a in a long interval and fixed depths the top corner with these divisibilities has exactly density 4/(7^i·13^j·19^k). This is a chart-specific arithmetic law, not target coverage or a Pollock proof.

Exact check on the finite example: loop 0<=a<12103 and retain (28a*a−44a+28) mod 12103 = 0. The Hensel/CRT proof, not the loop, gives arbitrary depths.
