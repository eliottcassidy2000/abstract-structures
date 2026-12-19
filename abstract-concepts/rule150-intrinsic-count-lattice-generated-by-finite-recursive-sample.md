# The recursive Rule 150 sample generates the entire integral count lattice

The [finite sample Smith census](https://github.com/eliottcassidy2000/math/blob/874bbdf8cd0da8af05cca0228ce55330b32fa3da/research/littlewood-rule150-count-lattice-only-two-adic-defects.md) computed the index for an explicit recursive sample. That lattice is not merely a sampled approximation: **the specified sample generates the integral lattice of word-count rows at all times, for every width.** In particular, the width-64 index 2^108 and Smith multiplicities 78,46,1,7,4,2,1,1 are intrinsic to the full singleton time sequence, relative to its saturated rational span. Later rows cannot reduce that index.

## Integral closure

Write v_n(t) for the vector of counts of all nonzero width-n spatial words in the singleton row at time t. Let h=ceil(n/2). The four parity charts already used for rank give fixed **integer** linear maps E_n and O_n such that

    v_n(2t)   = E_n v_h(t),
    v_n(2t+1) = O_n v_(h+1)(t).

Indeed, for each low spatial parity, a coarse word maps to one fine word. A coarse width shorter than the common required width is recovered by summing extensions on the prescribed side. Zero coarse input never contributes a nonzero output. There are no divisions in these forward maps: the division by two in the earlier work was only in recovering the two charts.

For widths at least six both parent widths are strictly smaller. Therefore if their samples generate their whole lattices, the recursive sample at width n generates every even-time and every odd-time row by applying the corresponding integer map. The only work is to prove the small widths generate their own integer dynamics.

Use the same base samples as the Smith census:

    n=1: 0
    n=2: 0,1
    n=3: 0,1,2,3
    n=4: 0,1,2,3,5
    n=5: 0,1,2,3,4,5,6,7,11

At width one the time-zero coordinate is one, so all other integer counts already lie in its span. At widths two and three, the odd chart maps the width's own lattice into itself: to check its generators it is enough to check the displayed sample times under t→2t+1. The even chart comes from the smaller width. Strong induction on time then works since floor(t/2)<t for all t>0. Widths four and five have smaller parents in both charts, so again ordinary induction on width applies. The only image rows outside the displayed samples have the following expressions in sample order:

| Width | Image time | Coefficients |
|---:|---:|---|
| 2 | 3 | 2,1 |
| 3 | 5 | −3,3,1,0 |
| 3 | 7 | −2,1,0,2 |
| 4 | 7 | 1,−2,−1,2,1 |

The replay obtains the coefficients from the base minors by exact determinants and verifies the relations on **all** word coordinates. The conclusion upgrades the sampled index with a finitely checked integral generation argument; it does not depend on truncating the infinite orbit or guessing its stabilization.

## Replay

~~~js

const S=[[],[0],[0,1],[0,1,2,3],[0,1,2,3,5],[0,1,2,3,4,5,6,7,11]];
const K=[[],[1],[1,3],[1,2,3,7],[1,2,5,6,7],[1,2,4,6,3,14,10,11,13]];
const rows=[1n];for(let t=0;t<24;t++){let P=rows[t];rows.push(P^(P<<1n)^(P<<2n));}
function counts(n,t){
 const z=Array(1<<n).fill(0n),mask=(1n<<BigInt(n))-1n;
 for(let P=rows[t]<<BigInt(n-1);P;P>>=1n){const w=Number(P&mask);if(w)z[w]++;}
 return z;
}
function det(A){
 A=A.map(r=>[...r]);
 let old=1n,s=1n;
 for(let i=0;i<A.length-1;i++){
  let p=i;while(p<A.length&&!A[p][i])p++;
  if(p===A.length)return 0n;
  if(p!==i){[A[i],A[p]]=[A[p],A[i]];s=-s;}
  const u=A[i][i];
  for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++){
   const num=A[j][k]*u-A[j][i]*A[i][k];if(num%old)throw Error("nonexact determinant");
   A[j][k]=num/old;
  }
  for(let j=i+1;j<A.length;j++)A[j][i]=0n;
  old=u;
 }
 return s*A.at(-1).at(-1);
}
const out=[];
for(let n=2;n<=5;n++){
 const B=S[n].map(t=>counts(n,t)),k=K[n], M=k.map(w=>B.map(v=>v[w])),p=det(M),h=Math.ceil(n/2), times=[...new Set([...S[h].map(t=>2*t),...S[h+1].map(t=>2*t+1)])].sort((a,b)=>a-b);
 for(const t of times){
  const z=counts(n,t);
  const c=M.map((_,j)=>{const y=det(M.map((r,i)=>r.map((v,l)=>l===j?z[k[i]]:v)));if(y%p)throw Error("nonintegral");return y/p;});
  if(z.some((v,w)=>v!==c.reduce((s,a,i)=>s+a*B[i][w],0n)))throw Error("does not generate");
  if(!S[n].includes(t))out.push([n,t,c.map(Number)]);
 }
}
if(JSON.stringify(out)!=="[[2,3,[2,1]],[3,5,[-3,3,1,0]],[3,7,[-2,1,0,2]],[4,7,[1,-2,-1,2,1]]]")throw Error(JSON.stringify(out));
console.log(out);
~~~
