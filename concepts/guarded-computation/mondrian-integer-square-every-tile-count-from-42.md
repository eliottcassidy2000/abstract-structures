# Perfect integer Mondrian squares for every tile count at least 42

Start from [Ho Kim's Lean-certified 42-tile square](https://github.com/skyho0526/perfect-mondrian-partition/blob/17e4caa35884f07043b6e4f767c47334f754e091/PerfectMondrian/Final.lean) and its [normalized dimensions](https://github.com/eliottcassidy2000/math/blob/4f2bd209876cd0ea7de45e6af26901a48576d09a/research/mondrian-integer-port-divisor-law-and-primitive-rectangle.md). The [three-tile transposed ladder](https://github.com/eliottcassidy2000/math/blob/c11300ae133bc1e5d2b514e1c48814525500190a/research/mondrian-infinite-three-tile-closure-ladder.md) motivates keeping a product register, but a two-tile **untransposed** frame makes the register increase monotonically. Together with a one-strip step at the seed, it covers both parities. All coordinates are rational throughout and can be cleared to integers separately at each tile count. This does not bound the least tile count or give a predetermined side length. The earlier [real-sided spiral construction](https://arxiv.org/abs/2007.09643) does not by itself give these integer-sided tilings.

## Two-tile frame

Given an m-tile unit square, set k=m+2. Add a bottom strip of height 1/k and full width. Above it add a right strip of width 1/(k−1) and height (k−1)/k. The remaining rectangle on the upper left has width (k−2)/(k−1) and height (k−1)/k. Stretch the old square into that rectangle without transposing. Both new tiles and every inherited tile have area 1/k. Old heights h lie in [1/m,1), so inherited heights h'=(k−1)h/k lie strictly between 1/k and (k−1)/k. Thus the largest height at the new stage is (k−1)/k. There are no fresh same-orientation collisions.

For a pair at stage m, set S=m h_i h_j. At equal area a rotated collision occurs exactly at S=1. Each inherited pair evolves by
S' = ((m+1)^2/(m(m+2))) S = (1+1/(m(m+2))) S.
The product of any finite number of remaining factors on the step-two ladder is strictly less than 1/(1−1/(2m)): sum the increments by telescoping, and use product(1+x)<1/(1−sum x) for nonempty finite sets of positive x with sum below one. Hence S≤1−1/(2m) stays strictly below 1 at all later stages; S>1 stays above.

Every pair born on the new frame is already safe: a bottom-strip pair has S≤(k−1)/k<1−1/(2k); a right-strip/inherited pair has S≥(k−1)^2/[k(k−2)]>1. This leaves only finitely many pairs inherited from the initial square.

## Opposite parity and exact seed replay

The 42 seed has every height strictly above 1/42, so adding a single full-width strip of height 1/43 and compressing the seed vertically by 42/43 makes a candidate 43 square with no new height equality. Each strip pair has S<1. For both seeds, the replay below checks all distinct heights and every initial and potentially dangerous later rotated pair, with integer comparisons. The only two live pairs at 42 eventually pass strictly above 1 at 156 and 230. The only five at 43 pass strictly above 1 at 45,55,589,589,589 (none ever equals 1). The 43 seed itself passes the check at m=43 before any recurrence.

~~~js
const H=[1182720,619520,591360,571725,557568,532224,519750,506880,487872,485100,483840,465696,443520,441000,423360,406560,388080,369600,363825,352800,330750,304920,277200,266805,242550,207900,189000,121275,110250,101640,92400,81312,77616,73920,70560,69696,66528,63360,61952,60480,59136,56320].map(BigInt);
const D=2257920n;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function audit(H,D,start,stop){
 if(new Set(H.map(String)).size!==H.length || H.some(h=>h>=D||h*start<D))throw Error("bad heights");
 const out=[];
 for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){
  let a=start*H[i]*H[j], b=D*D, m=start;
  if(a===b)throw Error("seed collision");
  if(a>b||2n*m*a<=(2n*m-1n)*b)continue;
  while(a<b&&2n*m*a>(2n*m-1n)*b){
   if(m>=stop)throw Error("cutoff");
   a*=(m+1n)**2n;b*=m*(m+2n);m+=2n;
   const d=gcd(a,b);a/=d;b/=d;
  }
  if(a<=b)throw Error("unexpected exit");
  out.push([i+1,j+1,Number(m)]);
 }
 return out.map(z=>z.join()).join("|");
}
if(H.some(h=>42n*h<=D))throw Error("one-strip height collision");
if(audit(H,D,42n,230n)!=="1,30,230|19,21,156")throw Error("even");
if(audit(H.map(h=>42n*h).concat(D),43n*D,43n,589n)!=="3,26,589|8,25,589|12,24,45|13,23,589|16,22,55")throw Error("odd");
~~~

## Archive transfers

- [Consecutive step-two killer sets and the lonely-runner horn](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1146-r6-consecutive-shape-all-792-cores.md): separate the finite head from the uniform tail. Here the telescoping bound leaves exactly two or five named pairs for the finite head.
- [Reduced ghost hitting threshold](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_f1_reduced_ghost_exact_prime_hitting_threshold_20261210.md): a named exceptional set matters more than its size. Three distinct initial pairs in the odd seed share exactly the same dangerous product and hence share the entire collision ledger.
- [Clamped-Pascal exact error-coordinate dynamics](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amm12592_transient_error_dynamics_boxeph.py): conjugate a high-dimensional step to the coordinate that reads failure. In this ladder the normalized equal-area product converts a swapped-side congruence into the single level S=1, with actual new shapes checked separately.
