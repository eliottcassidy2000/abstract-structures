# The common Collatz suffix has a sharp two-thirds law after the spill

Keep one rung k≥7 of the genuine (32,32) Pell pair, write Z=9^k m with m≡1 mod 8, and use the shortcut T(x)=(3x+1)/2 on odd x and x/2 on even x. Mark landings 4, 5, and 3k−2 as in [the shared-suffix boundary](https://github.com/eliottcassidy2000/math/blob/12281627c5a5ee2d37bf919ba081f9a59b55422b/research/collatz-fixed-rung-common-suffix-through-two-spill-landings.md). Use one common suffix of at least seven moves across all tested landings. Its normalized carry y has y≡11 mod 32 and y≡23−4Z/3 mod 128, with division by 3 in the dyadic ring.

Let x_j=T^j(Z−5), j≥1, so j=1 and j=2 are the first and second spill halvings in the earlier result. A pass means that the source-plus-landing expression is a square in the 2-adic integers. A common suffix freezes its low bits to those of y+x_j; the argument below uses only bits that prove the final verdict.

**Theorem.** In the first 3n+1 spill landings, at most 2n+1 can pass, for every n≥1. Equality occurs precisely on Z≡−15 mod 2^(3n+5), with pass word `10` followed by n−1 copies of `110` and a final `11`. On this class the seven-move suffix can be `0101011`. The fraction of genuine seeds at any fixed rung allowing this maximum is exactly 2^(−3n−2) asymptotically. This is a dyadic guard theorem, not a third square join, a length exclusion, or a descent proof.

| First spill landings tested | Maximum passes | Unique maximizing word | Seed fraction |
|---:|---:|---|---:|
| 4 | 3 | 1011 | 1/32 |
| 7 | 5 | 1011011 | 1/256 |
| 10 | 7 | 1011011011 | 1/2048 |

## The square gate is a change of phase on the negative cycle

At any landing x, the square residues modulo 8 of x+y can only be 0,1,4. Thus a passing x is 5,6,1 mod 8. A landing x≡6 is even and its child is 3 or 7 mod 8, never passing. A landing x≡5 has child 0 or 4 mod 8, also never passing. A landing x≡1 has child 2 or 6 mod 8; only 6 can pass, and it cannot be followed by another pass. **No three consecutive landings can pass anywhere on this common seam.**

More sharply, two consecutive landings pass if and only if the first is x≡25 mod 32. Indeed a pair must have residues 1→6 mod 8, hence x≡9 mod 16. The first read x+y then has valuation 2 and is a square exactly when x+y≡4 mod 32, which means x≡25 mod 32. At this class the second read is a unit 1 mod 8, automatically square. These are exact square classifications independent of higher suffix carry.

At x≡25 mod 32, the actual next three parities are odd, even, odd, hence T³(x)=(9x+7)/8. Thus x+7 is multiplied by 9/8, on the negative 3-cycle in the phase −7→−10→−5→−7. For n such consecutive pair-blocks, the pair starts at x,T³x,…,T^(3n−3)x must all be 25 mod 32. This is equivalent to v₂(x+7)≥3n+2, by the exact drop of three valuation digits per block. It is another phase of the same cycle that gives the 110 ascent in the shifted x+5 coordinate.

## From the local pair to the sharp global count

The first spill x_1 is even. If it passes, it is 6 mod 8 and the second fails. If it fails, 3n landings remain, with at most 2n passes since no three consecutive ones are allowed. If it passes, the remaining 3n−1 positions after the first two have at most 2n passes. Equality there requires exactly n runs of two ones, with one zero between neighboring runs and no exterior zeros: there are only n−1 zeros to spend. Their first start is x_3=(3Z−11)/8. Requiring x_3+7 divisible by 2^(3n+2) gives Z≡−15 mod 2^(3n+5). Conversely this congruence implies Z≡1 mod 16, so the first spill passes, and the subsequent n pairs pass with exact valuations 2 and 0. It also implies Z≡17 mod 32, selecting y=43 mod 128, decoded by 0101011. The intervening failures are forced by the mod-8 obstruction. For other seed classes the upper bound remains, irrespective of any higher address choices.

The [genuine-seed full disk](https://github.com/eliottcassidy2000/math/blob/dd221b71e1a1636e5723a316c6a7e9364279335e/research/littlewood-collatz-fixed-pair-penultimate-seam-all-four-genuine-seed-colors.md) is equidistributed among the refinements of m≡1 mod 8 on each fixed rung and on each original integrality branch. Multiplication by 9^k preserves these equal fractions and the class 1 mod 8. The one selected residue fixes exactly 3n+2 additional bits, giving the reported fraction. The density of extremal windows falls exponentially in n even though arbitrarily long extremal windows are realized as dyadic seed addresses.

## Archive checks

- [Berggren's fixed-cusp spine](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/01-canon/theorems/THM-3334-berggren-parabolic-spine-gaussian-collision-torsor.md): choose the fixed-point coordinate before comparing repeated branches. Here x+7 diagonalizes the specific OEO return.
- [Marked Cats/tournament seam and cubic chart](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/littlewood_seam_64_tilings_catalan_cubic_paley_4_27_20261212.md): the finite alphabet is meaningful only with the same spine marked. Here the rung and suffix are shared before any count.
- [Projective Frobenius and marked tournament defects](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_tournament_dictionary_projective_frobenius_defect_20261211.md): retain the order of the edits, not just the number of passes. The maximum forces the entire binary word.

## Finite sanity replay

This enumerates residue classes with enough input precision to know all the mod-128 reads. It checks the first three horizons; the argument above proves all n and establishes actual dyadic sufficiency on the maximizing class.

```js
const mod=(x,m)=>(x%m+m)%m;
const T=x=>x%2?(3*x+1)/2:x/2;
const sq=new Set(Array.from({length:128},(_,i)=>i*i%128));
for(let n=1;n<=3;n++){
 const L=3*n+1,M=2**(L+7),K=2**(3*n+5),optimal="10"+"110".repeat(n-1)+"11";
 let count=0;
 for(let z=1;z<M;z+=8){
  const y=mod(23-4*43*z,128);
  let x=z-5,word="";
  for(let j=0;j<L;j++){x=T(x);word+=sq.has(mod(y+x,128))?"1":"0";}
  const hits=word.split("1").length-1;
  const target=mod(z+15,K)===0;
  if(hits>2*n+1||(hits===2*n+1)!==target||(target&&word!==optimal))throw Error(JSON.stringify({n,z,word}));
  if(target)count++;
 }
 console.log({n,L,count,outOf:M/8,optimal});
}
```
