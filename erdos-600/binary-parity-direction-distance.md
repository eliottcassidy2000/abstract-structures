# Whole-direction noise in the binary parity observer

This is an identification statement for the binary 81-point affine-polar voltage model from [Littlewood's ten-direction parity bank](https://github.com/eliottcassidy2000/math/blob/cbb5be740a1aa7a81b14044d5c7277d7f4f5cccb/05-knowledge/results/littlewood_erdos600_binary_parity_ten_direction_bank_20261212.md). It does not assert a chord is eligible or rule out a binary trap.

**The full parity observer has sharp direction distance eight.** Take a column symbol to be a whole 81-start parity word in one nonsingular direction. Then any two different voltage classes differ in at least eight direction symbols, and eight is attainable. Hence the full 30-direction bank corrects any combined pattern of t corrupted directions and e erased directions with 2t+e≤7. In particular it tolerates any seven erased directions. This is a statement about corrupting a full directional observation, not a bound on corruption of individual start bits.

Over F₄, Fourier decomposition gives forty nonzero conjugate frequency pairs. Use the forty matrices from Littlewood’s exact replay; each encodes one length-30 linear code over F₄. Their dimension and minimum-weight multiplicity census is:

| Frequency-pair count | Dimension | Minimum weight | Vectors attaining the minimum per frequency |
|---:|---:|---:|---:|
| 10 | 8 | 8 | 90 |
| 30 | 5 | 8 | 9 |

A direction word is zero iff all its Fourier coefficients vanish. Therefore every nonzero voltage has at least as many occupied directions as any one of its nonzero Fourier components. Conversely a single frequency pair can have an arbitrary codeword in one component and its conjugate in the other, giving a binary voltage class with precisely that direction support. This proves sharp transfer of the block minimum to the actual binary observer. For a single conjugate pair, each occupied direction has 54 of its 81 start parities nonzero, since its trace takes value one on two of the three phase residues. That last count does not apply to mixtures of frequencies.

For exact replay, use Littlewood's initial instance() function, stopping before the bank search, and run:

```js
const {W,pool,rank}=instance();
const mul=(a,b)=>(a&1?b:0)^(a&2?[0,2,3,1][b]:0);
for(const {b,d,rows} of pool){
 let best=31,count=0;
 for(let u=1;u<(1<<(2*d));u++){
  let weight=0;
  for(const v of rows){
   let z=0;
   for(let j=0;j<d;j++)z^=mul((u>>(2*j))&3,(v>>(2*j))&3);
   weight+=+(z!==0);
  }
  if(weight<best){best=weight;count=0;}if(weight===best)count++;
 }
 if(best!==8||count!==(d===8?90:9))throw Error([b,d,best,count]);
}
const S=[5,11,15,27,29,30,37,39,41,46,47,48,50,51].map(x=>W.indexOf(x));
if(S.some(x=>x<0))throw Error("missing direction");
for(let i=0;i<S.length;i++)for(const p of pool)
 if(rank(p.rows,p.d,S.filter((_,j)=>i!==j))!==p.d)throw Error("erasure");
```

The final check proves a sparse **14-direction bank tolerates any one complete direction erasure**. This is a construction, not an optimality claim for sparse erasure banks.

## A putative trap cannot be closed under translation differences

This consequence uses [Riemann's local affine trap geometry](https://github.com/eliottcassidy2000/math/commit/213fd8a307eae0f2914f3565056bfd2d9d143b5b) and the already published [binary hyperplane escape theorem](https://github.com/eliottcassidy2000/each-problem/blob/ce7a57fd1fae13ff62646ca6382a47ad8a0d5b82/erdos-600/binary-cover-translation-hyperplane-escape.md).

Suppose f is a nonzero no-insertion voltage class, and H is the kernel of any one of its occupied Fourier frequency pairs. **There is a translation a∈H for which f+T_a f admits insertion.** If all those differences were traps, the same would hold for the sum of any two H-translates of f. At a given base gap, pass to the quotient of its six return bits by the all-ones vector. Any nonzero trap image has odd parity; consequently the sum of two distinct nonzero trap images cannot itself be a trap image. Hence all nonzero images of the H-translates at that gap would have to be the very same image. The sum of *all* H-translates would therefore still be a trap at each gap. But this sum is the H-average over a group of odd order; it is H-fixed and nonzero, since it retains exactly the conjugate frequency for H. That contradicts the published hyperplane escape theorem.

In particular the bad-translation lines (those whose difference admits insertion) meet every occupied Fourier hyperplane. If m conjugate frequency pairs are occupied, at least ceil(m/13) projective lines, hence at least 2ceil(m/13) nonzero translations, are bad: each direction line belongs to exactly 13 of the 40 hyperplanes, and a and −a give translated copies of the same difference. This constrains the nonlinear trap set under symmetry and addition. It does not turn an insertable chord of the *difference* into one for f.

## A sharper sparse lower bound

**Eleven directions never suffice for tolerance of one arbitrary erased direction.** The [exhaustive replay](https://github.com/eliottcassidy2000/abstract-structures/blob/7888ab48c9b312539b87e20cd5708cffc967a016/erdos-600/binary-parity-eleven-direction-erasure-replay.js) enumerates all spanning ten-direction banks by doing Littlewood's simultaneous Fourier-rank search without stopping at the first success. It enters 3,937,878 search nodes and finds exactly 10,188 valid banks. If an eleven-direction set tolerated any one erasure, each of its ten-direction deletions would appear in that list. Testing the 179,040 distinct one-element extensions of valid tens finds no such set. Thus the smallest one-erasure bank has size **at least 12 and at most 14**. This census does not exclude 12 or 13.
