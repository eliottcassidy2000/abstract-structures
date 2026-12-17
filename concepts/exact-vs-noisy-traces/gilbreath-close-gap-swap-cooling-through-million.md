# All close equal-residue gap swaps preserve the finite leading wall through one million

The [full gap swap census through 997](https://github.com/eliottcassidy2000/abstract-structures/blob/efc149e204bfc7498308821db00e50d272a909b2/concepts/exact-vs-noisy-traces/gilbreath-leading-wall-gap-swap-histogram-obstruction.md) first fails at gap address separation six. Using the [localized cooling idea for omissions](https://github.com/eliottcassidy2000/math/blob/fbb4284bf29d2fed04f937e97b724bf415da64e5/research/littlewood-gilbreath-omission-cooling-and-separated-splice-certificate.md), every nontrivial swap of such gaps at separation at most five preserves the wall through the last prime below 1,000,000. The census has **168,363 swaps**; the counts at separations 1–5 are 35,172; 33,310; 33,254; 33,150; 33,477. Keep 2,3,5 fixed as in the earlier swap audit (the first eligible gap starts at 5); swap distinct gaps congruent modulo four. This keeps the endpoints, entire gap histogram, and every label mod four.

Start from half-gaps on the tail beginning at 3. Let the swap hit indices i<j. After d absolute-difference folds, only indices in [max(0,i−d), min(j,N−d−1)] can differ, with N the number of half-gaps. This follows from the two inputs k,k+1. Compute just that window, using the genuine prime row anywhere outside the previous window. Once it agrees with the genuine row the whole future agrees. The genuine full half-gap row is binary by depth 94. Hence at depth at least 94 we can instead stop once the edited window is binary, as binary rows remain binary. Leading apices up to that point are tested exactly; while the ordinary wall is 1 its next value is |1−2u|, with u the half-gap apex. No apex greater than one occurs. The latest certification depth is **117**, attained only by swapping the gaps starting at **492,061 and 492,113**. This is the first certification by either of the stated stops, not a claim that no alternative proof certifies earlier. The known separation-six failure occurs below 997, so six is the exact least separation of any failure under these rules below a million.

These are edits of verified primes, but the edited labels need not themselves be primes. This is an exact finite result about locality; no fixed cooling depth is assumed for the infinite prime tape. Contrast [the endpoint-preserving width-eight transfer census](https://github.com/eliottcassidy2000/math/blob/a4ac0b9484bd7ae64eeefaacc01715d72caea192/research/weil-gilbreath-width-eight-endpoint-preserving-gap-transfers.md), which tests a different interior observable.

~~~js
const limit=1000000,D=128,S=5;const F=new Uint8Array(limit),P=[];
for(let n=2;n<limit;n++)if(!F[n]){if(n>2)P.push(n);for(let j=n*n;j<limit;j+=n)F[j]=1;}
const G=Int16Array.from(P.slice(1),(p,i)=>(p-P[i])/2),rows=[G],N=G.length;
let cooled=0;for(let d=1;d<=D;d++){let old=rows.at(-1),r=new Int16Array(old.length-1),m=0;for(let i=0;i<r.length;i++){r[i]=Math.abs(old[i+1]-old[i]);m=Math.max(m,r[i]);}rows.push(r);if(m<=1&&!cooled)cooled=d;}
if(!cooled || rows.some(r=>r[0]>1))throw Error("base");
const cnt=[0,0,0,0,0,0],bad=[];
let cur=new Int16Array(D+S+1),next=cur.slice();let maxJoin=0,hard=0,latest=[];
for(let i=1;i<N;i++)for(let j=i+1;j<N&&j-i<=S;j++){
 if(G[i]===G[j]||((G[i]^G[j])&1))continue;cnt[j-i]++;
 let L=i,R=j,B=i-D;for(let k=L;k<=R;k++)cur[k-B]=k===i?G[j]:k===j?G[i]:G[k];
 let ok=false,prevL,prevR;
 for(let d=1;d<=D;d++){
  prevL=L;prevR=R;L=Math.max(0,L-1);R=Math.min(R,N-d-1);
  if(R<L){ok=true;break;}let changed=false,binary=true;const a=rows[d-1],b=rows[d];
  for(let k=L;k<=R;k++){
   const x=k>=prevL&&k<=prevR?cur[k-B]:a[k],y=k+1>=prevL&&k+1<=prevR?cur[k+1-B]:a[k+1],v=Math.abs(x-y);
   next[k-B]=v;if(v!==b[k])changed=true;if(v>1)binary=false;
  }
  if(L===0&&next[-B]>1){bad.push([P[i],P[j],P[d+1],d,next[-B]]);ok=true;break;}
  if(!changed||(d>=cooled&&binary)){if(d>maxJoin){maxJoin=d;latest=[];}if(d===maxJoin)latest.push([P[i],P[j]]);ok=true;break;}
  [cur,next]=[next,cur];
 }if(!ok)hard++;
}
let o={cooled,cnt,bad,hard,maxJoin,latest,N,limit};
if (o.bad.length||o.hard||o.cooled!==94||o.maxJoin!==117||
    String(o.cnt)!=="0,35172,33310,33254,33150,33477"||
    String(o.latest)!=="492061,492113")throw Error("swap-locality census");
~~~
