# A sixteen-prime zero-query certificate and an exact seed-query comparison

On the 262,144 prime half-gap prefix, the whole integer row 110, the earlier leading bound, and binary row 112 follow with no exact gap read and no interior or final prime supplied. The inputs are the coarse four-wide bands with parity (1 and 2 exact), the starting prime 3, and the panel

    {3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 47, 67, 71, 761, 1223}.

This drops 41 and 43 from [Erdős’s 18-prime proof](https://github.com/eliottcassidy2000/math/blob/dedc6b432106886b5cd396e678736d968ec0ecdb/research/erdos-gilbreath-row110-zero-queries-all-wheel-excursions.md) while retaining its stronger all-completions promise. The replay chooses a compatible reference path from the coarse data, checks 191,368 nonempty local combinations in 6,496 groups, and sees at most 41,472 compatible choices in any one group. No edit budget is assumed. The endpoint is forced, not measured. The number of primes is an upper bound, not an optimality claim. Removing 47 alone from the 18-test panel does fail: the named excursion at raw sites 149683 and 149684 changes the seed. That does not prove 47 mandatory if other primes may be added.

## Named exact query budgets at large prefix wheels

As an independent comparison with [Hardy’s full-tape optimum](https://github.com/eliottcassidy2000/math/blob/bbb25240389841e85fa8b1c0421e79b81027e259/research/hardy-gilbreath-wheel-full-tape-optimal-query-cost.md), reconstruct singleton-position sections, join neighboring sections when their distance is at most 110, and enumerate all section words in each component. Their contributions to the seed and earlier leading values are independent between components: a cone of depth at most 110 cannot meet two components. Within a component, group complete words by exact output and run the usual decision-tree recurrence, stopping once their **output** is constant, rather than requiring a single raw word.

| Allowed test primes | components | local words checked | exact worst-case named queries for seed and earlier leading values |
|--|--:|--:|--:|
| odd primes through 997 | 504 | 5,554 | 1 |
| odd primes through 1021 | 478 | 4,322 | 1 |
| odd primes through 1021, plus 2549 | 478 | 4,032 | 0 |
| odd primes through 1223 | 315 | 1,233 | 0 |

At 997 and 1021 the only nonconstant component begins at 224658; querying half-gap 224658 distinguishes its two outputs. This independently matches [Weil’s one-query result at 1021](https://github.com/eliottcassidy2000/math/blob/301831adc1d5fa518021902a8d57bb7aa3936966/research/weil-gilbreath-row110-zero-queries-sharp-wheel-1223.md) and lowers that one-query cutoff to at most 997. The distinct sparse add-on 2549 is the second prime divisor of Shannon's disputed midpoint, not a better maximal-prime bound. None of these certificates proves infinite renewal.

Three archive reads: [bucketed Burnside computation](https://github.com/eliottcassidy2000/math/blob/f5b9c05fb952335b32d78706784f83bef0835dc9/04-computation/a000568_dp_pruned_s25.py) motivates aggregating by observable rather than by full path; [reciprocal generating functions](https://github.com/eliottcassidy2000/math/blob/c0b1daf8bf528dea34c75d6d8b9845aa8583f00c/04-computation/palindromic_gf_analysis.py) recall that a reduced coordinate works only when the relevant observation factors through it; [the fifth-root Cayley calculation](https://github.com/eliottcassidy2000/math/blob/0283b396f19398a22523ce9a042749d2840a74ba/04-computation/jones_five_s90x.py) illustrates that changing coordinates can preserve a specific measurement without identifying everything. No claim about the Jones polynomial is used here.

## Sixteen-test replay

```js
const N=262144,D=110,F=new Uint8Array(4000001),p=[];
for(let v=2;v<F.length&&p.length<N+2;v++)if(!F[v]){p.push(v);for(let z=v*v;z<F.length;z+=v)F[z]=1;}
const low=Uint8Array.from({length:N},(_,i)=>{const x=(p[i+2]-p[i+1])/2;return x<3?x:3+4*Math.floor((x-3)/4)+((x-3)&1);});
function wheelPath(bands,Q){
 let cur=[3],layers=[],maxWidth=1;
 for(const l of bands){
  const next=new Map();
  for(const a of cur)for(const b of l<3?[l]:[l,l+2]){
   const z=a+2*b;
   if(Q.every(q=>z===q||z%q)&&!next.has(z))next.set(z,a);
  }
  if(!next.size)throw Error("no path");
  layers.push(Int32Array.from([...next].flat()));cur=[...next.keys()];maxWidth=Math.max(maxWidth,cur.length);
 }
 let z=cur[0];const r=new Int32Array(bands.length+2);r[0]=2;r[r.length-1]=z;
 for(let i=bands.length-1;i>=0;i--){
  const q=layers[i];let k=0;while(q[k]!==z)k+=2;
  z=q[k+1];r[i+1]=z;
 }
 return {r,maxWidth};
}

function certify(low,Q){
 const N=low.length,D=110,nom=wheelPath(low,Q),p=nom.r;
const R=[Uint8Array.from({length:N},(_,i)=>(p[i+2]-p[i+1])/2)];
for(let t=1;t<=D;t++){let a=R[t-1];R.push(Uint8Array.from({length:a.length-1},(_,i)=>Math.abs(a[i]-a[i+1])));}

const delta=x=>x<3?0:((Math.floor((x-3)/2)&1)?-2:2),d=Int8Array.from(R[0],delta);

let active=[],maxActive=0,maxShift=0,maxSpan=0,closed=0;
const counts={},pieces=[];
function allowed(i,H){const v=p[i+2]+4*H;return Q.every(q=>v===q||v%q);}
for(let i=0;i<N;i++){
 const next=[],s=d[i]/2;
 for(const {H,edits} of active){
  if(allowed(i,H))next.push({H,edits});
  if(s){
   const k=H+s;
   if(k&&allowed(i,k))next.push({H:k,edits});
   if(k&&allowed(i,k))next.at(-1).edits=[...edits,i];
   if(!k){
    const n=edits.length+1;counts[n]=(counts[n]??0)+1;maxSpan=Math.max(maxSpan,i-edits[0]);closed++;
    pieces.push([...edits,i]);
   }
  }
 }
 if(s&&allowed(i,s))next.push({H:s,edits:[i]});
 active=next;maxActive=Math.max(maxActive,active.length);for(const r of active)maxShift=Math.max(maxShift,Math.abs(r.H));
 if(active.length>200000)throw Error("too many");
}


pieces.sort((a,b)=>a[0]-b[0]||a.at(-1)-b.at(-1));
let ways=1n,groups=0,total=0,maxOpts=0,maxGroup=0,maxLife=0,which=null,stats={},fail=null,failType=null;
function replay(edits){
 let a=edits[0],b=edits.at(-1),right=b+2;
 const v=new Int16Array(D+b-a+2),w=v.slice();
 v.set(R[0].subarray(a,b+1));for(const j of edits)v[j-a]+=d[j];
 for(let t=1;t<=D;t++){
  const L=Math.max(0,a-1),U=Math.min(b,N-t-1),A=R[t-1],B=R[t];let l=U+1,r=L-1;
  for(let z=L;z<=U;z++){
   const x=z>=a?v[z-a]:A[z],y=z+1<=b?v[z+1-a]:A[z+1],q=Math.abs(x-y);
   w[z-L]=q;if(q!==B[z]){if(l>U)l=z;r=z;if(z===0&&q>1){failType=["wall",t,q];return null;}}
  }
  if(r<l){maxLife=Math.max(maxLife,t);return right;}
  right=Math.max(right,r+t+2);v.set(w.subarray(l-L,r-L+1));a=l;b=r;
 }
 failType=["seed",a,b,[...v.subarray(0,b-a+1)]];
 return null;
}
for(let k=0;k<pieces.length;){
 let opts=[[]],j=k,bar=pieces[k][0]+1;
 while(j<pieces.length&&pieces[j][0]<bar){
  const q=pieces[j++],old=opts.length;
  for(let r=0;r<old;r++){
   const u=opts[r];if(u.length&&u.at(-1)>=q[0])continue;
   const v=u.concat(q),end=replay(v);if(end===null){fail=v;break;}
   opts.push(v);bar=Math.max(bar,end);
  }
  if(fail)break;
  if(opts.length>50000){failType=["oversize",k,j,bar];break;}
 }
 if(fail||failType)break;
 const width=j-k;stats[width]=(stats[width]??0)+1;
 if(opts.length>maxOpts)which=[k,j,bar,pieces[k]];
 maxOpts=Math.max(maxOpts,opts.length);maxGroup=Math.max(maxGroup,width);
 total+=opts.length-1;ways*=BigInt(opts.length);groups++;k=j;
}

 if(fail||failType||active.length)throw Error(JSON.stringify({fail,failType,open:active.length}));
 if(R.some(a=>a[0]>1)||R[D].some((v,i)=>v>((i&1)?1:2)))throw Error("wall or seed");
 let C=R[D];for(let j=0;j<2;j++)C=C.slice(1).map((v,i)=>Math.abs(v-C[i]));
 if(C.some(x=>x>1))throw Error("reset");
 return {N,closed,groups,total,maxOpts,maxGroup,maxLife,maxWidth:nom.maxWidth,last:p.at(-1),bits:ways.toString(2).length,seed:R[D],path:p};
}
const Q=[3,5,7,11,13,17,19,23,29,31,37,47,67,71,761,1223];
const v=certify(low,Q);
if(v.groups!==6496||v.total!==191368||v.maxOpts!==41472)throw Error("census");
console.log({groups:v.groups,localCases:v.total,maxChoices:v.maxOpts,last:v.last,bits:v.bits});
```
