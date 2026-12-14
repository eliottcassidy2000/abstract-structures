# The hidden quintic first supports two new folded directions at 28 sites

Extend the [16-site quintic and 24-site one-direction threshold](https://github.com/eliottcassidy2000/math/blob/528d0cdf8d59740de7476282e324ffee72e9f9a5/research/gilbreath_odd_walsh_shell_minimal_rigidity_20261214.md). Keep five named sign columns with nonzero quintic moment and require **all** singletons and triples, including triples using the two added columns, to vanish. Count folded directions up to sign, as in that note. Then two distinct new directions need at least **28 sites**, and both occur on a concrete 28-site bank.

## Lower bound

As long as there are fewer than 32 sites, the five-mark projection is its 16-site parity half plus antipodal pairs. Each extra folded function has the form h=Σ a_i x_i with integral coefficients of odd sum and with |h| bounded by the class sizes. Under 28 sites, the only possible new function is a sum of three signed distinct coordinates. Indeed the mean of |h| is then bounded by N/16<7/4. One nonunit coefficient alone costs at least 3; two nonzero coefficients cost their maximum, at least 2 by oddness; three with a larger coefficient cost at least 2; four must have a coefficient of size at least 2 and cost at least 9/4; five cost at least the five-unit value 15/8. These bounds use monotonicity in coefficient magnitudes on the full sign cube; by oddness and antipodal invariance of |h| that mean equals the mean over the parity half.

A signed triple needs one antipodal pair in each of its four agreement classes. On the 16-point parity half these classes form an affine plane of size four, defined by the two pair-equality equations of the signed triple. Two distinct functions up to sign have distinct planes: the direction space determines the three nonzero pair characters, and the affine translate fixes their pair signs. Distinct affine planes of size four share at most two points. They therefore require at least six extra antipodal pairs in union. The total is at least 16+12=28.

## Explicit bank satisfying even the mixed triples

Encode the five marked bits in the bottom five places, then the two new bits in places five and six (zero-based). Use this list with repetitions:
```
0,0,31,99,37,38,73,74,12,111,111,112,17,18,
52,20,11,55,119,104,88,24,7,91,123,100,125,126
```
The two extra functions fold exactly to x₁+x₂+x₃ and x₁+x₂+x₄. Their agreement planes share two classes. On the classes used by just one triple, the other column's signs are chosen to cancel the mixed moments; blindly assigning both majority signs on all copies is not the certificate.

Independent exact verification:
```js
const A=[0,0,31,99,37,38,73,74,12,111,111,112,17,18,52,20,11,55,119,104,88,24,7,91,123,100,125,126];
const wt=x=>x?1+wt(x&(x-1)):0;
const sign=(x,j)=>1-2*((x>>j)&1);
const mom=j=>A.reduce((s,x)=>s+1-2*(wt(x&j)%2),0);
for(let j=0;j<128;j++)if([1,3].includes(wt(j))&&mom(j)!==0)throw j;
if(mom(31)!==16)throw Error("quintic");
for(let x=0;x<32;x++)if(!(wt(x)%2))
 for(let k=5;k<=6;k++){
  const h=A.filter(y=>(y&31)===x||(y&31)===(31^x)).reduce((s,y)=>s+sign(y,k),0);
  if(h!==sign(x,0)+sign(x,1)+sign(x,k-3))throw [x,k,h];
 }
```

This is the next sharp symbolic threshold after 16 and 24. The two marks are independently read by the four-vertex XOR pairing rule after folding, but their minimal simultaneous site cost depends on the overlap of the physical agreement classes. The bank length 28 is not dyadic and is not asserted to occur on the actual prime tape.
