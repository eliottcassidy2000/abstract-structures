# At height five, a second Gilbreath boundary fiber meets the mod-three wheel

**Status:** exact count for one family and an all-width mod-three obstruction; not a global extremum and not a prime-realization result.

Start with the [cap-four observer card](https://github.com/eliottcassidy2000/abstract-structures/blob/f0b26a3be3cff32715f4a2d3a2f427de9ade96e1/abstract-concepts/gilbreath-two-boundary-exact-small-height-fibers.md), [Ramanujan’s global cap-four theorem](https://github.com/eliottcassidy2000/math/blob/91406342d9c4cf27837d5caabf2f0147dd1fb5c6/research/ramanujan-gilbreath-cap-four-exact-largest-boundary-fiber.md), and the [raw prime-gap wheel](https://github.com/eliottcassidy2000/math/blob/1825367966e3a21b8a658934d7d5b22f6d049ea6/research/littlewood-gilbreath-raw-small-gap-sharp-wheel-runs.md). The [six-vertex polygonal observation](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/05-knowledge/results/kepler_lrc_20261020_polygon_reformulation_polygonal_order.md) is a neighboring carrier idea: work with a small marked transition graph rather than treat each larger board separately. It is not used in the proof.

## The exact fiber

Let D take consecutive absolute differences. At width k ≥ 4 and cap five, prescribe endpoints (2,2) if k is odd and (3,2) if k is even. The boundary entries of D are both 2, those of every subsequent row of length ≥2 are both 1, and the apex is zero. Write n=k−2. Then the fiber size has the all-width asymptotic
```
N_k = ((19/39)^2 + o(1)) 3^n.
```
In particular its fraction is not 1/4. Its counts at widths 6,…,12 are 24,66,189,549,1615,4781,14224. It beats the largest cap-four fiber at widths 6–8, but the cap-four record re-overtakes at width 9 (551 > 549) and is asymptotically larger. This does not identify the global cap-five maximizers beyond width eight.

Modulo two, the Pascal edge invertibly fixes the row parity. Equivalently, the parity of each of the two boundaries in this particular record forces the two end differences of D to be even and its interior entries to be odd. Consequently the n interior positions of the original row alternate parity; the first and last match the parity of their prescribed endpoint. Each interior position has three equally available heights.

The ends of D must be 2. The interior of D is a word w on {1,3,5}. The next outer edges equal 1 exactly when the first and last letters of w are 1 or 3. The remaining even interior in the next row is 2a, where a is the height word of first differences on (w−1)/2. By the cap-four lemma, both outer edges stay 1 iff the first and last nonzero letters of a are 1, or a is zero. In the word w this says: its first and last changes, if any, cannot be 1↔5. This is a finite transfer with state (last raw height, last edge color, previous distinct edge color, first color if no change yet). Initial raw heights are L±2, and the terminal raw height must be at distance 2 from R.

Why the fraction is 19²/39²: sample each interior height independently and uniformly within its parity. At a left endpoint 2 the next height is in {0,4} with each choice of probability 1/3; the other choice fails. If the first interior edge has color 3, it passes forever; color 5 fails; for color 1 continue until the first changed color. The chance g(x) of first seeing 3 rather than 5 from current height x during that color-1 run is determined by
```
3 g(x) = 1 + sum_{|y−x|=1, 0≤y≤5} g(y).
g = (8,11,12,12,11,8)/13.
```
There is exactly one available opposite-parity height at distance 3 from each x, and the rest of the non-1 choices are at distance 5. For first height 0 the continuation probability is (1+g(1))/3; for first height 4 it is (1+g(3)+g(5))/3. Thus the one-edge probability is (2+g(1)+g(3)+g(5))/9=19/39. Reflection x↦5−x gives the same probability for endpoint 3. The probability either side has not resolved after j color-1 steps is at most (2/3)^j; look at disjoint halves to get asymptotic independence (indeed exponentially small remainder).

## The real-prime wheel removes an exponential factor

Translate the entire strip by an arbitrary integer c, to model positive consecutive-prime half-gaps: translation does not affect any row after the first. Count underlying tapes that have at least one translate admissible modulo 3. The upper bound is 6·2^n, even before imposing the boundary record. For fixed c mod 3, each interior position’s three heights of prescribed parity visit all three residues. Counting modulo 3 in half-gap units (multiply actual prime residues by 2 inverse), fix the forbidden residue 0. There are at most two possible initial residues in {1,2}; after every interior step there are precisely two choices that land again in {1,2}. Endpoints can only cut down the count. Union bound over the three translations. This applies to every actual prime-gap tape once the primes exceed 3.

For odd k ≥ 9, the base 2 is sharp *for this wheel alone*. Take c=1, prefix (2,4,5,2), and the reversed suffix. Both ends pass permanently: the interior edge colors begin 1,3 on either end. The four prefix half-gap residues are (0,2,0,0), sending scaled initial residue 2 to 1 without hitting 0. The four reversed suffix residues take 2 to 1 as well. At the k−8 free interior steps choose either safe landing except that the last must land at residue 2. Alternating parity remains available and gives exactly 2^(k−9) distinct tapes. No conclusion is made about the other prime wheels or about consecutiveness.

The exact open obligation is no longer to reproduce a large cap-five boundary fiber. It is to use the true prime constraints *after differentiation*, or prove renewal of a binary-tail certificate on actual prime inputs. This wheel statement is about raw half-gaps and does not transfer unchanged after the first fold.

## Addendum: the exact joint 3-and-5 growth base

With one translate required to pass both wheels, the exact growth base (upper bound at all widths and sharp on odd widths) drops further to **2 cos(π/9) = 1.879385…**. This number is a growth rate, not a count of realizable prime blocks.

The scaled cumulative residue belongs to S=(1,2,4,7,8,11,13,14) modulo 15. For c mod 15 and interior parity e, let M_e(x,y) be one if y=x+c+t mod 15 for some t in {e,e+2,e+4}, and zero otherwise. There are no parallel edges. Pair consecutive steps to obtain A=M_0 M_1, or M_1 M_0; they have the same characteristic polynomial by the determinant identity for AB and BA. For c≠5 the replay below gives ||A^j||_∞ < (7/2)^j for some j≤6, hence spectral radius <7/2. For c=5 the paired odd-even matrix has two separate two-state blocks with polynomial z²−3z+1 and one four-state block B on (2,7,11,13):
```
1 0 0 1
0 2 1 0
0 2 2 1
1 0 1 2
```
Its characteristic polynomial is (z−1)(z³−6z²+9z−1). Thus the Perron eigenvalue is (2 cos(π/9))², by the triple-angle formula, and is larger than 7/2. B is connected in both directions as a directed graph and has loops, so standard Perron–Frobenius asymptotics apply without a periodic loss. The other two blocks have smaller radius. This gives the global upper bound on the number of tapes, even ignoring the ends; summing over the 15 translations and the eight allowed initial residues only changes the constant.

For the matching lower bound use odd k≥9 and c=5. The prefix (2,0,1,4) takes scaled residue 1 to 13, through 8,13,4,13. The suffix (4,1,0,2) takes 2 to 14 via 11,2,7,14. Both already force the first change to be 1→3, as viewed from their own ends. Use (k−9)/2 odd-even pairs within B from 13 to 7. One final odd height 5 sends 7 to 2 for the fixed suffix. The number of possible middle words is the indicated matrix-power entry, of order (2 cos(π/9))^(k−9). Other primes and consecutiveness remain untested.

Replay for the finite upper checks (exact integers):
```js
const S=[1,2,4,7,8,11,13,14];
const M=(c,e)=>S.map(x=>S.map(y=>BigInt([e,e+2,e+4].some(t=>(x+c+t)%15===y))));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)));
for(let c=0;c<15;c++) if(c!==5){
  const A=mul(M(c,0),M(c,1));
  let v=S.map(()=>1n), ok=false;
  for(let j=1n;j<=6n;j++){
    v=A.map(r=>r.reduce((s,x,i)=>s+x*v[i],0n));
    if(v.every(x=>x*2n**j<7n**j)){ok=true;break;}
  }
  if(!ok)throw Error(c);
}
console.log(mul(M(5,1),M(5,0)).map(r=>r.map(String).join('')).join('\n'));
```
