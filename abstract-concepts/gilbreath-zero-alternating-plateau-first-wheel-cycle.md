# First wheel cycle on the zero-alternating Gilbreath rail

The [high depth-two plateau bound](./gilbreath-depth-two-plateau-prime-wheel-cap30.md) retains one phase bit: with half-gaps in [1,H] and constant second difference c≥H/2, the first row alternates heights a and a+c. This card isolates the subcase a=0. Here a small-prime sieve genuinely loses uniformity at a sharp cap, and the next prime's repair can be priced exactly.

**Theorem.** Let W≥15 be a square-free product of odd primes containing 3. Ask for an infinite half-gap word with constant second difference c≥H/2, alternating first differences 0,c, and endpoints avoiding 0 modulo every prime dividing W. The least possible cap is
```
H_min(W) = W − 3 floor(W/9).
```
In particular, for 3×5×7 the first cap is **72**, uniquely using half-gaps 33,33,72,72 repeated up to rotation. The resulting second row is constant 39. For 3×5×7×11 the first cap jumps to **771**. These are limits of a local sieve, not infinite prime examples.

**Reduction.** Equal-neighbor pairs are forced by each zero. The first move of magnitude c connects a lower height h and an upper height h+c; it cannot then continue in the same direction the next time because 2c≥H and the half-gaps are positive. Thus the word is periodic with four gaps h,h,h+c,h+c. Minimal cap for these heights is H=h+c, and the high condition is equivalent to h≤c. In original prime units each period advances 4(2h+c), and the within-period offsets are 0,2h,4h,6h+2c. Unless an odd prime p divides 2h+c, complete periods visit every residue mod p. If it divides this quantity, the within-period residues become 0,2h,4h,2h. For p≥5 there are at most three and a start can avoid them; for p=3 avoidance is possible exactly when 3 divides h. All start conditions then combine by the Chinese remainder theorem.

Write L=2h+c=kW. The cap is L−h and h≤L/3. It is minimized for fixed k by the largest positive multiple of 3 at most L/3, namely 3 floor(L/9); the resulting cap strictly increases with k. For W=3, k=1,2 have no positive h satisfying the conditions. **Exception:** the displayed general formula therefore applies for W≥15; for W=3 alone the first cap is 6, using h=c=3. At W=105 the minimizer is h=33,c=39.

**The next prime prices this exact cycle.** For the cap-72 word, 11 does not divide the period advance 420. The latest valid window among all starts and rotations has **19 half-gaps**, so 11 excludes its 20th. The corresponding maxima at the four phases of (33,33,72,72) are 19,18,17,19. This combines with the old wheel by CRT, so the 19 is exact for this word in the extended wheel. It is not a ceiling on other cap-72 words. Replay:
```js
const g=[33,33,72,72], v=[0];
for(let j=0;j<100;j++)v.push(v.at(-1)+2*g[j%4]);
const cut=g.map((_,s)=>Math.max(...Array.from({length:11},(_,r)=>
  v.findIndex((_,j)=>((r+v[j+s]-v[s])%11)===0)))-1);
if(cut.join()!=="19,18,17,19")throw Error("11-wheel");
```

**Archive connection.** The [phase-bearing Pascal strip](./gilbreath-dyadic-stride-drive-exact-crossing-decoder.md) separates phase from period. Here the phase shifts the exact next-prime cutoff even though the period advance is fixed, and a CRT bit never substitutes for the underlying primality/adjacency conditions. For positive lower first-row height a, two half-gap moves have displacement of magnitude c or c+2a. With c≥H/2 these move between lower and upper halves; every four moves have displacement 0 or ±2a. Keeping that stride lattice might allow a similarly cheap cycle analysis beyond the zero rail.
