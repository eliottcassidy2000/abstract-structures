# After the first noncentral deficit, a Mersenne part enters the cooling count

Inputs: [Hadamard's binary partitions below deficit 2H](https://github.com/eliottcassidy2000/math/blob/595ce27bfd34ef3e1ed008bb42a84c50345c955d/research/hadamard_gilbreath_near_saturated_clocks_binary_partitions_20261213.md) and [Cauchy's two off-center words at deficit 2H](https://github.com/eliottcassidy2000/math/blob/b04e45b4fdc5215e51ec839730e1db302f4193ad/research/gilbreath_first_off_center_cooling_words_exact_20261213.md).

Require t≥3 folds to send both endpoints of [a,a+L] to zero, capping the whole real interval by H. Put d=t−2 and K=2^d−1. Write L=4KH−2w with 0≤w<H (total deficit 2H+2w). The centered family still obeys the old binary partition rule at half-deficit H+w. The **off-center** family is exactly as follows:
```
w = K η + f_1 + 2 f_2 + … + 2^(d−1) f_d,
η,f_i ≥ 0.
```
Set y=H−η, s_i=H+y−f_i, b_i=s_i+Σ_(j>i)b_j from right to left, and S=Σb_i=L/2. The first driver is either a+S−y or a+S+y, and the tail is b_1,…,b_d,y. For integer data the count is twice the coefficient of z^w in the product of (1−z^K)^−1 and the d binary partition factors. An odd L admits no integer word in this band. For example, at t=4 the additional denomination is 3, not a power of two. At w=0 the two words reduce to Cauchy's exceptions.

## Why the two endpoint preimages must be the last two crossings

An exterior first fold gives too few pieces: before the last fold there would be at most 2^(t−2), and identical endpoint values at the last-fold level leave half-length budgets H at both ends, so L≤(2^(t−1)−2)H. For an off-center interior fold the two endpoint distances are u<v, with u+v=L. Let G be the composition of the d following folds before the last driver y. On [0,v], let G have n≤2^d pieces and q turns strictly between the two visits G(u)=G(v)=y. Then q≥1, v−u≤2qH, and u≤(2(n−q−1)+1)H by budgeting whole pieces at 2H and a half piece ending at y at H. Thus L≤(4n−2q−2)H. Our band forces n=2^d and q=1. The visits lie in the closures of the final two pieces.

## Turning the full split into arithmetic deficits

Full doubling of the number of pieces under b_1,…,b_d is equivalent to each b_i>Σ_(j>i)b_j and v>Σb_i. Inductively, every earlier turn was zero when born; its value before a later split is the next fold height minus all subsequent fold heights. The same subtraction rule holds at the left endpoint, and at the right edge the value is v minus the accumulated drivers. Splitting every piece at each stage is exactly requiring the new driver to lie strictly between the zero end and every such upper end. This yields the displayed superincreasing conditions, and also proves sufficiency.

The rightmost zero of G is at S=Σb_i. On its neighboring pieces the distance to that zero equals the value of G. Therefore u=S−y and v=S+y, yielding L=2S. The other local maxima and the left endpoint of G have values s_i=b_i−Σ_(j>i)b_j, while the right endpoint has value y. So cooling is exactly the condition y≤H and 0<s_i≤H+y, with y>0 for the off-center case. Putting η=H−y and f_i=H+y−s_i turns S=Σ 2^(i−1)s_i into the claimed equation. Conversely the equation and w<H force η<H and every s_i>H: since η+f_i≤w, s_i≥2H−w>H. In particular y<b_d, the two marked visits really do lie in the last two pieces, and the formula constructs valid words.

For centered first folds the pre-last piece count is even. Losing full splitting costs at least two pieces, forcing L≤(2^t−6)H, below this entire band. The centered binary-partition proof thus extends unchanged. Together the two parts give the total count across 2H≤deficit<4H, not just at the transition.

This is about possible fold words, not their occurrence on prime diagonals.

## Exact small replay
```js
function test(t,H,w){
 const d=t-2,K=2**d-1,L=4*K*H-2*w,out=[];
 const F=(x,c)=>Math.abs(x-c);
 function go(W,l,h,a,b){
  if(W.length===t){if(a===0&&b===0&&h<=H&&2*W[0]!==L)out.push(W);return;}
  for(let c=1;c<=L;c++){
   if(W.length===t-1&&(c!==a||c!==b))continue;
   go(W.concat(c),c<l?l-c:c>h?c-h:0,Math.max(F(l,c),F(h,c)),F(a,c),F(b,c));
  }
 }
 go([],0,L,0,L);
 const D=Array(w+1).fill(0);D[0]=1;
 for(const x of [K,...Array.from({length:d},(_,i)=>2**i)])for(let i=x;i<=w;i++)D[i]+=D[i-x];
 if(out.length!==2*D[w])throw Error(JSON.stringify([t,H,w,out,D]));
 for(const W of out){
  const y=W.at(-1),B=W.slice(1,-1);const f=B.map((x,i)=>H+y-x+B.slice(i+1).reduce((a,b)=>a+b,0));
  if(f.some(x=>x<0)||K*(H-y)+f.reduce((s,x,i)=>s+2**i*x,0)!==w)throw Error(W);
 }
 return out.length;
}
const C=[];
for(let t=3;t<=4;t++)for(let H=1;H<=5;H++)C.push([t,H,Array.from({length:H},(_,w)=>test(t,H,w))]);
console.log(C);
```
