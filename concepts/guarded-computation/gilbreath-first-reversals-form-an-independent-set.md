# First Gilbreath reversals cannot touch

**Proved, with sharp pattern frequencies.** Let r≥3. Assume each signed forward difference of orders 1 through r−1 is strictly positive on **every** ordered subset of the appropriate size of a real catalogue x₀<⋯<x_(K−1). For any selected d+1 labels (d≥r), two neighboring comparisons at order r cannot both be nonpositive. In particular an entire first-reversing row of length at least two is impossible. This strengthens the [terminal adjacency bound](https://github.com/eliottcassidy2000/math/blob/206207ca4637f494dd0b0f5a1d4d669093b851fd/research/ramanujan-gilbreath-hereditary-reversal-sparse-sharp-density.md), which locates each reversal at a source adjacency but does not forbid consecutive ones.

The order-r positions are a path of length ℓ=d−r+1 (number of positions). The possible exact sets of strict reversals are precisely its independent sets, including the empty set. For each fixed independent set of k positions, the maximum fraction of uniformly counted selections realizing exactly that set is
```
(d+1)(d)…(d+2−k) / K^k  +  O_{d,r}(K^(−k−1)).
```
For the event “at least k reversals”, multiply the leading term by binom(ℓ−k+1,k), for 0≤k≤ceil(ℓ/2). There are no qualifying selections for larger k. These are catalogue counts; no uniformity of a prime sieve's selection is presumed.

## The overlapping pair obstruction

Use r+2 selected labels y₀,…,y_(r+1) in two neighboring windows. Interpolate the first r−1 labels with P of degree at most r−2. Put
```
a = y_(r−1) − P(r−1),   b = y_r − P(r),   c = y_(r+1) − P(r+1).
```
The earlier hereditary sign gives a>0. If the first order-r window is nonpositive, b≤r a. If the second is nonpositive, c≤r b−binom(r,2)a.

Now use a third comparison: the **order-(r−1)** test on y₀,…,y_(r−3),y_r,y_(r+1), omitting y_(r−2) and y_(r−1). Its value is
```
c − (r−1)b − H,
H = (r−1)[P(r)−P(r−2)] − [P(r+1)−P(r−1)].
```
This must be strictly positive. The Newton coefficients of P of positive degree are positive by heredity. In each binomial basis term, the increments at r−2,r−1 are positive; moving each one step to the right increases it by a factor at most r−1. Indeed for degree j≤r−2 the two ratios are (r−1)/(r−j) and r/(r−j+1), respectively. Thus H≥0. Combining the second-window upper bound with the skipped-window lower bound gives b>binom(r,2)a+H≥r a, a contradiction. Equality at either proposed reversal does not evade the proof.

## Sharp patterns, not just a maximum count

For each reversal position require the last two selected labels of its window to be adjacent in the source; this is the linked [adjacency law](https://github.com/eliottcassidy2000/math/blob/206207ca4637f494dd0b0f5a1d4d669093b851fd/research/ramanujan-gilbreath-hereditary-reversal-sparse-sharp-density.md). With m=d+1 selected labels, requiring k prescribed selected gaps to be 1 leaves exactly binom(K−k,m−k) choices by deleting the k compulsory positions in the gap encoding. Divide by binom(K,m) for the stated upper bound.

For attainment take x_i=(r−1)^i. All differences of orders below r are positive by backwards binomial pairing: the first positive/negative pair is nonnegative because the consecutive ratio is at least the order, and any needed lower pair is strictly positive (order two has an extra positive constant). Enforce gap 1 at the prescribed reversal positions, and enforce every other selected gap to be at least L=1+ceil(log_(r−1)(2^r)). In a marked window its third-last to second-last gap is not marked, since the prescribed positions are independent. The last pair contributes −x_(second-last), and every earlier term together has smaller absolute magnitude by the gap L. Thus that window is strictly negative. In an unmarked window the last pair is not adjacent in the catalogue, so it is strictly positive by the adjacency law. The extra lower gap bounds remove only O_{d,r}(K^(m−k−1)) choices. This realizes each independent pattern with the claimed leading constant, including every maximum-size pattern. For “at least k”, an upper union bound over k independent marked positions is sharp to leading order since the corresponding exact-k patterns are disjoint.

Example at r=3 on six selected labels: choose powers of two with exponents (0,1,7,8,14,15). The third differences are −123, 15998, −15744. The two reversals coexist only because the middle comparison stays positive.

This is for heredity of **all lower signed differences**, not merely a prescribed first comparison in each row. Reflection gives the all-down counterpart. The [staircase address atlas](../../abstract-concepts/gilbreath-staircase-address-survival.md) distinguishes a named address from its survival conditions; here both the mandatory individual adjacency and the incompatibility of neighboring marked windows matter. The proof gives no exclusion for actual mixed prime triangles lacking the hereditary premise, and does not control the distinguished left edge.

## Reproducible check

```js
const C=[[1n]];
for(let n=1;n<=40;n++)C.push(Array.from({length:n+1},(_,i)=>(C[n-1][i-1]??0n)+(C[n-1][i]??0n)));
const F=a=>C[a.length-1].reduce((z,u,i)=>z+((a.length-1-i)%2?-u:u)*a[i],0n);
for(let r=3;r<=32;r++){
 const P=t=>Array.from({length:r-1},(_,i)=>BigInt(i+1)*(C[t][i]??0n)).reduce((a,b)=>a+b,0n);
 const u=5n,v=11n,w=29n, Y=Array.from({length:r+2},(_,i)=>P(i)+(i===r-1?u:i===r?v:i===r+1?w:0n));
 const a=P(r)-P(r-2),b=P(r+1)-P(r-1),h=BigInt(r-1)*a-b;
 if(h<=0n||F(Y.slice(0,-1))!==v-BigInt(r)*u||F(Y.slice(1))!==w-BigInt(r)*v+C[r][2]*u||
    F([...Y.slice(0,r-2),Y[r],Y[r+1]])!==w-BigInt(r-1)*v-h)throw Error(r);
 for(let j=1;j<=r-2;j++){
  const p=t=>C[t][j]??0n;
  if(BigInt(r-1)*(p(r)-p(r-2))<p(r+1)-p(r-1))throw Error([r,j]);
 }
}
function subsets(N,m,call,A=[],s=0){if(A.length===m){call(A);return;}for(let i=s;i<=N-m+A.length;i++){A.push(i);subsets(N,m,call,A,i+1);A.pop();}}
let tested=0;
for(let r=3;r<=7;r++)for(let d=r;d<=r+4;d++){
 const K=14, q=BigInt(r-1), X=Array.from({length:K},(_,i)=>q**BigInt(i));
 subsets(K,d+1,I=>{
  let neg=[];
  for(let j=0;j<=d-r;j++)if(F(I.slice(j,j+r+1).map(i=>X[i]))<=0n)neg.push(j);
  if(neg.some((j,k)=>(k&&j===neg[k-1]+1)||I[j+r]!==I[j+r-1]+1))throw Error("pattern");
  tested++;
 });
}
const Z=[0,1,7,8,14,15].map(i=>2n**BigInt(i));
const values=[F(Z.slice(0,4)),F(Z.slice(1,5)),F(Z.slice(2,6))];
if(tested!==54587||values.some((x,i)=>i%2?x<=0:x>=0))throw Error([tested,...values]);
console.log(tested,values.map(String));

```
