# Mixing prime anchors with gap reads reduces the colored Gilbreath budget to 136

On the first 8,192 prime half-gaps, with the actual mod-8 interior colors supplied, common source cap 36, and prime 3 known, the minimum cost in the **mixed** directed-allowance observer is **136 reads**. One optimum uses 41 exact prime anchors and 95 exact half-gap reads. Either type costs one. This improves the [160 anchor-only reads](https://github.com/eliottcassidy2000/math/blob/b881ce5040e62e9ab94b31ab4d3a2137ddd22116/research/hardy-gilbreath-colored-wall-exact-prime-anchor-budget.md#combine-with-the-directed-observer-161-anchors) (optional terminal anchor) and the [222 directed individual-gap reads](https://github.com/eliottcassidy2000/math/blob/4396b1fc349fddddd57ba8f8adfad9aa0daa4b3c/research/gilbreath-residue-toll-orientation-gated-bound.md). These are offline certificate sizes with the same measured colors, not a method for deducing the interior colors or a proof of Gilbreath.

## Exact cost of one anchored block

Write g_i=m_i+8q_i, where m_i is the least positive representative of its known color, so 0≤q_i≤C_i under the source cap. Let B_i be the bound on q_i required by the exact directed reverse allowance. Call a site mandatory if C_i>B_i before anchor or direct reads. In a block between two read primes, the total Q of the q_i is known. If some gaps are read, subtract their true q_i from Q, leaving total R. Every unmeasured q_i has exact worst-case bound min(C_i,R), independently achieved by allocating the other units among the remaining sites. This uses nonnegative independent caps with a single block-sum constraint; it does not add an assumption about consistency with the supplied color dynamics.

For a candidate residual bound h, read every mandatory site with B_i<h. Then among the other sites read the largest q_i values until R≤h. This is optimal for this h: the forced set is unavoidable for any solution whose actual residual is h, and the biggest remaining contributions remove the most mass for each extra read. It is a valid solution whenever the residual is at most h and the forced reads were made. Minimize over h=0,1,2,3, and the alternative of reading all mandatory sites without a bound on R. The four possible thresholds cover every optimum leaving at least one unmeasured mandatory site, since its B_i≤3. Counts of q_i in {0,1,2,3,4} make each block query a bounded-size histogram calculation.

## Global optimum

The anchors partition an initial prefix into blocks. A dynamic program uses one edge per possible block, at cost one for its right anchor plus the exact number of gap reads above. After the final anchor, pay one gap read per remaining mandatory site. There is no benefit to placing the last anchor beyond the last mandatory site plus one: moving it to that endpoint removes only an unconstrained suffix and weakens the remaining block-total bound, in the useful direction of decreasing the residual total. The replay tests all blocks through that endpoint, with 3 as the free initial anchor. It recovers cost 136, with the backtrack ending at boundary index 4012. All statements concern this declared observer: sharing actual fold variables or using arithmetic restrictions could further reduce a certificate.

```js
function raw(K=8192){
const sv=new Uint8Array(85000),p=[];for(let n=2;p.length<K+2;n++)if(!sv[n]){p.push(n);for(let j=n*n;j<sv.length;j+=n)sv[j]=1;}
const a=Int16Array.from(p.slice(2).map((x,i)=>(x-p[i+1])/2)),c=[Uint8Array.from(a,x=>x&7)],b=a.slice();
for(let t=1;t<K;t++){const row=new Uint8Array(K-t);for(let i=0;i<K-t;i++){b[i]=Math.abs(b[i]-b[i+1]);row[i]=b[i]&7;}c.push(row);}
const inf=30000,A=new Int16Array(K).fill(inf);
for(let t=K-1;t>=1;t--){
 const r=c[t],s=c[t-1];A[0]=Math.min(A[0],Math.floor((1-r[0])/8));let prev=inf;
 for(let i=0;i<r.length;i++){
  const z=A[i],l=s[i],u=s[i+1],v=r[i];
  A[i]=Math.min(prev,((l-u)&7)===v?z+(v+u-l)/8:inf);
  prev=((u-l)&7)===v?z+(v+l-u)/8:inf;
 }
 A[r.length]=prev;
}
return {c:c.slice(0,129),a,A};
}
function mixed(a,A,variant=false){
const q=Int8Array.from(a,x=>(x-((x&7)||8))/8),B=Int16Array.from(a,(x,i)=>A[i]-((x&7)===0?1:0));
const req=Uint8Array.from(a,(x,i)=>Number(Math.floor((36-(x&7))/8)>A[i]));
const n=req.lastIndexOf(1)+1,M=variant?a.length:n;
const dp=new Int16Array(M+1).fill(30000),back=new Int32Array(M+1);dp[0]=0;
let answer=30000,end=-1;
const cumulative=new Int16Array(M+1);for(let i=M-1;i>=0;i--)cumulative[i]=cumulative[i+1]+req[i];
for(let i=0;i<=M;i++){
 if(dp[i]+cumulative[i]<answer){answer=dp[i]+cumulative[i];end=i;}
 if(i===M)break;
 const cnt=new Int32Array(5),forced=new Int32Array(4),sum=new Int32Array(4),left=new Int32Array(20);
 let total=0,all=0;
 for(let j=i;j<M;j++){
  const x=q[j],b=B[j],need=req[j];total+=x;cnt[x]++;all+=need;
  for(let h=0;h<4;h++){
   if(need&&b<h){forced[h]++;sum[h]+=x;left[5*h+x]++;}
  }
  let best=all;
  for(let h=0;h<4;h++){
   let load=total-sum[h]-h,reads=forced[h];
   for(let x=4;x&&load>0;x--){
    const take=Math.min(cnt[x]-left[5*h+x],Math.ceil(load/x));load-=take*x;reads+=take;
   }
   if(load<=0&&reads<best)best=reads;
  }
  if(dp[i]+best+1<dp[j+1]){dp[j+1]=dp[i]+best+1;back[j+1]=i;}
 }
}
let cuts=[end];while(cuts[0]>0)cuts.unshift(back[cuts[0]]);
return {answer,end,anchors:cuts.length-1,gaps:answer-(cuts.length-1),n,last:cuts.slice(-10)};
}
const {a,A}=raw(), x=mixed(a,A);
if(x.answer!==136||x.anchors!==41||x.gaps!==95||x.end!==4012||x.n!==4091)throw Error(JSON.stringify(x));

```
