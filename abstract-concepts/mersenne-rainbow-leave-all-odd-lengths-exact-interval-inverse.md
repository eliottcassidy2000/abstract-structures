# Every rainbow leave is realized on every odd Mersenne clock

The [finite inversion through nine steps](https://github.com/eliottcassidy2000/math/blob/35ab4f6e7c76df7ca759d60c6a145d66570bbb67/research/tournament-mersenne-rainbow-leave-placement-exact-small-clocks.md) is binary at **every odd m≥3**. On the unit doubling clock mod N=2^m−1, each translated rainbow leave has **exactly one** optimal progression packing. Together with the [necessary rainbow classification](https://github.com/eliottcassidy2000/math/blob/f283a40b4c9acbd3ac1cb59c507b71f690bc4b40/research/tournament-mersenne-all-optimal-progression-leaves-rainbow.md), this gives N(m−1)! optimal packings per fixed clock. In particular the previously untested m=11 clock has 7,428,153,600 optimal packings. This counts labeled progression packings, not tournament isomorphism classes or Hamilton paths.

## One layer: disjoint intervals give the missing binary proof

Use the pair-start conventions of the finite inversion. The step d_i=2^i has omitted start h_i, and E_i=1−δ_(h_i). Rotate the leave to start with step one and translate its start to zero. The positive edges are consecutive real intervals [h_i,h_i+d_i) partitioning [0,N); the first is [0,1) and all other h_i are odd. A backward step from layer i replaces a function G by `(E_i−G−T^(d_i)G)(s−d_(i−1))`, with cyclic indices. Run the full recurrence from zero in order 0,m−1,...,1 to get R. The homogeneous part of that full run is −(I+J), hence closure requires (2I+J)F_0=R, where J takes the sum and returns it as a constant vector.

Expand R. Its constant-input part is `Σ_{j=0}^{m−1} (−2)^j=(2^m+1)/3=k+1` with k=(N−1)/3.

- The step-one omitted start contributes **−1** on `{0,1,3,5,...,N−2}`, zero elsewhere: all the subsequent shifts add to zero modulo N, and the dyadic subset-sums in the other factors are 0,2,...,N−1. Negating those even shifts modulo odd N gives the displayed set.
- For i≥1, the omitted start h_i has i−1 later factors. The total shift of its delta is 2^i−1 and the subset-sums from those factors are 0,2,...,2^i−2. Thus it contributes `(−1)^i` on `{h_i+1,h_i+3,...,h_i+2^i−1}`. These are exactly the even addresses strictly inside its own interval.

The supports are disjoint and cover the whole clock. Thus R−(k+1) is always +1 or −1. In particular F_0 is the indicator of the even addresses in the intervals with i positive and even: there are `Σ_{i=2,4,...,m−1} 2^(i−1)=k` such addresses. Consequently (2I+J)F_0=R exactly.

## All layers and uniqueness

Over the rationals 2I+J is invertible (its two eigenvalues are 2 and N+2), so the backward recurrence from the solved F_0 produces the unique rational solution of all layer equations. To see that any other layer j is binary in this same solution, scale addresses by d_j^(-1) mod N and translate so the h_j edge starts at zero. This cyclically reindexes the doubling layers, keeps the rainbow order, and preserves the pair equations. The preceding layer-zero proof now applies to j. The solution puts one selected progression through every pair except the named leave, and no selected pair twice. Each layer has k selections, giving the maximum count mk. Conversely every different normalized leave yields a different packing, and each step-one start and ordering of the remaining steps determines a distinct leave.

The partition is the information the aggregate wrap identity loses: each even site belongs to a named interval, and its one sign is determined by the distance label, not by the interval's position in the cyclic order. This is a finite tournament geometry / binary step theorem, not a claim about general Chan–Pak or the prime wall.

## Independent spot replay

This checks the closed formula directly against all incidence equations on 328 orderings through length 15; the proof above does not rely on the search.

```js
function check(order){
 const m=order.length,N=2**m-1,D=Array.from({length:m},(_,i)=>2**i);
 const mod=x=>(x%N+N)%N,h=[];let x=0;
 for(const i of order){h[i]=x;x+=D[i];}
 const F=[];
 for(let j=0;j<m;j++){
   const pivot=order.indexOf(j),inv=D[(m-j)%m];let u=1;const f=new Uint8Array(N);
   for(let t=1;t<m;t++){
     const i=order[(pivot+t)%m],r=(i-j+m)%m,n=2**r;
     if(r%2===0)for(let v=u+1;v<u+n;v+=2)f[mod(h[j]+D[j]*v)]=1;
     u+=n;
   }
   F.push(f);
 }
 for(let i=0;i<m;i++){
   const j=(i+m-1)%m;
   for(let s=0;s<N;s++)if(F[i][s]+F[i][mod(s+D[i])]+F[j][mod(s+D[j])]!==Number(s!==h[i]))throw Error("bad");
 }
}
let state=81;const rnd=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;};
for(const [m,c] of [[3,8],[5,30],[7,50],[9,100],[11,100],[13,30],[15,10]])for(let z=0;z<c;z++){
 let a=Array.from({length:m},(_,i)=>i);
 for(let i=m-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}
 check(a);
}
```
