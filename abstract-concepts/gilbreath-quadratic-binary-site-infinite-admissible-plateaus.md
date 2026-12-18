# A fixed quadratic drift gives infinite admissible Gilbreath plateaus

**Proved:** for every depth d≥5 and height c≥1, there exists a single infinite sequence of increasing even offsets that omits a residue at every prime and has constant absolute-difference height c at depth d of its half-gap array. The coefficients of the offsets are fixed and the raw half-gaps grow **linearly with index**, not exponentially in the requested plateau length. At depths 2, 3 and 4 the same construction yields respectively heights 4c, 2c and 2c. This is admissibility, not simultaneous primality or a statement about the prime-2 wall.

This resolves a limitation of the [all-depth linear-drift binary sites](https://github.com/eliottcassidy2000/abstract-structures/blob/9d12c24070e4871a2ddaf1f9ad8a4d94b002af45/abstract-concepts/gilbreath-all-depth-binary-site-plateaus-prime-wheel.md). On a fixed linear drift, [joint wheels force a finite length](https://github.com/eliottcassidy2000/abstract-structures/blob/11eeea9f121b7ada59f6cae9f67a5921271c69fa/abstract-concepts/gilbreath-two-level-corridor-joint-prime-wheel.md) even without a periodic word. One quadratic term changes this completely. Compare the [all-rising Lucas chamber and depth-two sign bypass](https://github.com/eliottcassidy2000/math/blob/9f3e7f3071f512338295e2401ee5ee7ab85709e7/research/gilbreath-positive-depth-plateaus-leading-lucas-wheel.md): our plateaus beyond depth two need not have all comparisons rising, and one fixed rail now serves every finite length.

## All wheels at once

Let B=15 times a sufficiently large power of two, with B>2c, and let A=B. For any binary site word S put
```
u_i = 2[Ai + B binom(i,2) + c(S_i−S_0)],   i>=0.
g_i = A + Bi + c(S_(i+1)−S_i) > 0.
```
Here g is the raw half-gap. Prime 2 sees only zero. At an odd prime dividing B there are at most two offsets modulo p. At every other odd prime, p≥7 and the quadratic has nonzero leading coefficient, so completing the square reduces the image to a translate and rescaling of Q ∪ (Q+t), where Q is the set of squares including zero. If t=0 it plainly misses a residue. For t≠0, with χ the quadratic character,
```
|Q ∩ (Q+t)| = (p+1+chi(t)+chi(−t))/4 >= 2.
```
Use the square indicator (1+χ+1_(zero))/2, then sum; the cross-correlation is −1 because (u−v)(u+v)=t² has p−1 solutions in (u,v). Thus the union has at most p−1 elements. For comparison, with nonzero normalized t it fills the field at p=3, and at p=5 exactly when t is a nonsquare. Our choice of B avoids both issues. The whole infinite site set is therefore admissible, irrespective of S.

## Forcing a prescribed folded height

Write Δ for forward signed difference and D for adjacent absolute difference. Since |Δ² S|≤2, the first raw fold is exactly B+cΔ²S. Thus D²g=c|Δ³S|. There are two useful site encodings of a binary word T.

* **Duplicate every bit:** S_(2j)=S_(2j+1)=T_j. Write a_j=|T_(j+1)−T_j|. The second-fold heights divided by c are the pairs (2a_j,a_j XOR a_(j+1)). One more fold gives each sum a_j+a_(j+1) twice. The fourth fold is binary, since the consecutive sum differences reduce to |a_(j+2)−a_j|.
* **Insert a zero after each bit:** S_(2j)=T_j, S_(2j+1)=0. The second-fold pairs are (T_j+3T_(j+1),3T_(j+1)+T_(j+2)). The third-fold pairs become (a_j XOR a_(j+1),2a_(j+1)); the fourth gives adjacent sums of a duplicated, up to a shift. The fifth fold is therefore binary.

Once a row is binary, all later rows are binary and follow XOR. Thus at and after the stated depth, D^d g/c is exactly the binary word Δ^(d+1)S. Take S_i=binom(i,d+1) mod 2 with its dyadic period. For odd d, Lucas's digit rule makes S a doubled word; for even d it makes S, up to one shift, a zero-insertion word. Therefore every d≥5 works and the row is identically c. At d=2,3,4 the periodic words 10,1100,1000 give the three scaled heights listed at the start.

For fixed d and c, every finite prefix has an arbitrarily large prime translate **conditionally** on the prime-tuples conjecture. To request no intervening primes, first make each unlisted offset inside that finite span composite using its own auxiliary prime bigger than the span and CRT, as in the linear model. This conditional statement is only about finite prefixes, not one translate realizing infinitely many listed offsets as primes. Direct integer checks covered depths 2–128 and all shifts of the squares for 12 odd primes from 7 through 47.
