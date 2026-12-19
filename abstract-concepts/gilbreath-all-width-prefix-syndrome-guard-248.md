# All-width prefix renewal gives 248 capped Gilbreath appends

The [191 certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/d449cbab82d7a9105a9c3bbf0bb37d57dc242903/abstract-concepts/gilbreath-multistage-syndrome-guard-191.md) only searched internal cohort sizes near powers of two, because it retained an explicit syndrome table. Replace that table by [the folded min-plus reserve](https://github.com/eliottcassidy2000/abstract-structures/blob/45029df2b68d88129234201d866407a0dd70194f/abstract-concepts/gilbreath-nondyadic-ordered-pulse-reserve-min-plus.md), but on each interior **prefix**, not merely at the endpoint. That allows all widths in the renewal search. On the genuine edge at 299,903 the same cap of 64 now gives **248** ordered appends.

## Linear exact prefix kernel

In the earlier notation a prefix has a particular-solution zero/one choice cost on each residue lane modulo m, m a power of two. A homogeneous difference word is constrained by Δ^k z=0 on the m-cycle. If k≤m/2, Δ^(m/2)z=0 so the halves agree. Add their equal-symbol costs and recurse at period m/2, order k. Otherwise Δ^(m/2)z is their bitwise XOR. For each position take the cheapest pair of lane symbols with XOR zero and the cheapest pair with XOR one. Recurse on those costs at period m/2, order k−m/2. The base case k=0 permits only the zero word, and k=m permits every word. These cases give the exact minimum in O(m) operations, regardless of how much of each lane lies in the current prefix. The position counts are precomputed on the same initial B as before.

For each cumulative width k the earliest certified depth dominates later depths: on the same append family a longer diagnostic prefix can only raise its minimum pulse count. Hence a forward dynamic program with only one earliest-arrival depth per width is valid. To transition from k to k+r, binary-search the earliest depth where the exact minimum prefix count exceeds the shared width-r price. The endpoint read uses the longer right-edge staircase through depth n+k−1, not just the shared old length n.

One winning cumulative schedule (excluding the last cap-30 cohort) is
```
k: 0, 7, 22, 37, 38, 53, 68, 83, 98, 113, 128, 143, 158, 173, 188, 203, 218
t: 8, 567, 1870, 3206, 3388, 4843, 6279, 7761, 9281, 10828, 12401, 13993, 15683, 17382, 19033, 20789, 22529
```
The 218th edge at that depth has at least 1476 remaining pulses, exceeding the width-30 price 1456. This gives 218+30=248. An independent terminal split on the same search starts its last 15 at cumulative width 233 with 654 pulses. The cohort sizes above are scheduling choices, not new restrictions on possible next gaps; every arbitrary sequence of 248 gaps with individual half-gap ≤64 is covered. The result is a lower certificate for the true finite universal horizon, not an upper bound and not arithmetic replenishment.

## Replay

```js

function stages(B,H=64,K=256){
 const n=B.length;
 let D=0;for(let i=0;i<n;i++)if(B[i]>1)D=i+1;
 const price=k=>2**Math.floor(Math.log2(k))*(H-2)+(k-1)*(k+2)/2;
 function guar(w){let k=1;while(w>price(k))k++;return k-1;}
 function oracle(k,t){
  const m=k?2**Math.ceil(Math.log2(k)):1,s=m-k;
  const off=[];for(let j=0;j<k;j++)if((j&k)===j)off.push(j);
  const y=new Uint8Array(n-t+k),lane=new Uint16Array(y.length);
  for(let i=0;i<n-t;i++){let z=B[t+i];for(const j of off)z^=y[i+j];y[i+k]=z;}
  for(let i=0;i<y.length;i++)lane[i]=(i>=m?lane[i-m]:0)+y[i];
  function fold(A,C,k){
   if(!k)return A.reduce((r,v)=>r+v,0);
   if(k===A.length)return A.reduce((r,v,i)=>r+Math.min(v,C[i]),0);
   const h=A.length/2,a=new Int32Array(h),c=a.slice();
   for(let i=0;i<h;i++){
    const x=A[i]+A[i+h],y=C[i]+C[i+h];
    if(k<=h){a[i]=x;c[i]=y;}
    else {a[i]=Math.min(x,y);c[i]=Math.min(A[i]+C[i+h],C[i]+A[i+h]);}
   }
   return fold(a,c,k<=h?k:k-h);
  }
  const ans=new Map();
  return x=>{
   if(ans.has(x))return ans.get(x);
   const a=new Int32Array(m),c=new Int32Array(m);
   for(let j=0;j<m;j++){
    const l=Math.max(0,Math.floor((x-t-1-j)/m)+1),p=l?lane[j+(l-1)*m]:0;a[j]=p;c[j]=l-p;
   }
   const r=fold(a,c,k);ans.set(x,r);return r;
  };
 }
 const allowed=[0];
 for(let k=1;k<=K;k++)allowed.push(k);
 const dist=new Map([[0,D]]),parent=new Map(),records=[];
 for(const k of allowed){
  if(!dist.has(k))continue;
  const t=dist.get(k),res=oracle(k,t),left=res(n+k),gg=guar(left);
  records.push({k,t,left,gg,total:k+gg});
  const max=guar(res(n));
  for(const j of allowed)if(j>k&&j<=k+max){
   const need=price(j-k); let a=t,b=Math.min(n,dist.get(j)??n);
   if(res(b)<=need)continue;
   while(b-a>1){const x=(a+b)>>1;if(res(x)>need)b=x;else a=x;}
   if(b<(dist.get(j)??n+1)){dist.set(j,b);parent.set(j,k);}
  }
 }
 records.sort((a,b)=>b.total-a.total);
 const out=records.slice(0,12);
 for(const q of out){let k=q.k;q.path=[k];while(k){k=parent.get(k);q.path.unshift(k);}q.depths=q.path.map(x=>dist.get(x));}
 return {D,n,out};
}
function real(X){
 const A=new Uint8Array(X+1),P=[];
 for(let p=2;p<=X;p++)if(!A[p]){if(p>2)P.push(p);for(let j=p*p;j<=X;j+=p)A[j]=1;}
 const B=new Uint16Array(P.length);
 for(let n=0;n<P.length-1;n++){let c=(P[n+1]-P[n])/2;for(let j=0;j<=n;j++){const a=c;c=Math.abs(c-B[j]);B[j]=a;}}
 return B.slice(0,P.length-1);
}
const R=stages(real(299903),64,256);
const W=R.out[0];
if (R.D!==8 || W.total!==248 || W.k!==218 || W.left!==1476 || W.t!==22529)
  throw Error("248 certificate");
console.log(W);
```

The three archive transfers (Catalan closure syndromes, Golay physical lanes, and Petersen Pascal timing) are in the linked 191 note. In the new fold they play separate roles: the allowed syndrome, the per-lane weights, and the earliest depth used to read them.
