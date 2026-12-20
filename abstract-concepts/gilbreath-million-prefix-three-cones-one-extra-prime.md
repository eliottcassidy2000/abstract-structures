# One prime repairs all three ambiguous cones at the million-gap binary deadline

On 1,048,576 half-gaps, use the standard coarse bands, parities and starting prime 3. Hold the original nine-test panel Q={3,5,13,43,47,67,761,1223,1409}. The first attainable binary deadline is 146, as on the actual prime tape. At that depth the original panel leaves exactly three cells with a nonbinary possibility, at zero-based positions 733582, 733584 and 733586. Their maxima are 2, 2 and 3. All three are repaired by the **single extra test 193**, with no exact height or endpoint reads. With Q retained, the complete list of one-prime repairs is **193 or 57587**; 193 is the smaller. No optimality is claimed among panels allowed to drop or replace primes in Q.

The shared obstruction is only the standard-band move (12,21) -> (14,19) at raw indices 733596–733597. Its shifted midpoint is 11,114,291 = 193 × 57,587. It gives all three bad values if the other blocks are kept on the actual path. This gives the necessary prime list even if a different choice of prime might eliminate more complicated alternatives. The localized replay shows the move is also *necessary* for any of the three nonbinary values. Thus one test kills all of them, and the rooted wall already passes for the original Q. Every completion shares parity at each output, so having all heights 0 or 1 forces equality of the entire binary row. [Weil's independent larger-wheel certificate](https://github.com/eliottcassidy2000/math/blob/64efacb9c7f22bca3877c377f3679b8b810578ad/research/weil-gilbreath-million-prefix-zero-reads-sharp-binary146.md) establishes the same sharp moving deadline.

## Global scan and exact local compilation

Forward/backward wheel reachability and singleton layers produce the independent block variables from [Shannon's decision diagram](https://github.com/eliottcassidy2000/math/blob/72e13fafadbc56af496aebe139267324c7b8b843/research/shannon-gilbreath-same-nine-prime-wheel-doubles-prefix-binary-134.md). Each chunk owns 32,768 consecutive output columns and carries a 146-slot raw halo to its right. A depth-146 cone is wholly inside the chunk and halo, and a partially intersecting block is projected from its **full** viable choice list. It is not split into independently chosen pieces. Thus every chunk gives exact output functions on the relevant coordinates, with no conditioning on supplied endpoint information. Each output is checked once in its owning chunk. The row 146 scan finds 106,516 ambiguity blocks; an individual chunk needs at most 338,006 allocated diagram IDs in the deeper run covered here.

Then rerun the three cones. A route to a nonbinary leaf specifies whole choices in some blocks, leaving the others unrestricted. Since the actual tape realizes all omitted choices simultaneously, completing each route with the actual omitted blocks gives a necessary rejection set. Hitting that set rejects the entire route, because the offending positions occur in blocks fixed on the route. All bad routes reduce to the sets {193,57587} and {97,149,193,769,57587}; the second arises from an extra independent pair of changes. This gives both sufficiency and necessity, and explains why three bad cells cost just one test.

Archive checks: [Bézout overlap intervals](https://github.com/eliottcassidy2000/math/blob/40bf53e828a6f1a1931252c38013bf6cafb1f16c/04-computation/lean/TournamentH7/TournamentH7/LRCPairOverlapArcs.lean) for a shared witness across components; [sphere symmetry constraints](https://github.com/eliottcassidy2000/math/blob/84a158352c2cc537e42afbdb45160607e436cad2/04-computation/symmetry_geometry_s90f.py) for intersections that keep the same labeled object; [complement-clock covers](https://github.com/eliottcassidy2000/math/blob/56a8f7e1ecabecd39d8cbd9caeb85fc66298d942/01-canon/theorems/THM-3366-all-sector-complement-clock-completion.md) for compiling multiple leftover cases into one explicit hitting condition.

## Replay 1: whole-prefix scan (run separately)

```js
function fixture(N){let S=new Uint8Array(Math.ceil(2*N*Math.log(2*N))),P=[];for(let p=2;p<S.length&&P.length<N+2;p++)if(!S[p]){P.push(p);for(let k=p*p;k<S.length;k+=p)S[k]=1}if(P.length!==N+2)throw Error("sieve");const raw=Uint8Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2),lo=raw.map(x=>x<3?x:3+4*Math.floor((x-3)/4)+((x-3)&1)),hi=lo.map(x=>x<3?x:x+2);return {P,raw,lo,hi};}
function chunkWheel(Q,N,D=160,C=32768){
 const {P,raw,lo,hi}=fixture(N),M=new Uint8Array(3+2*hi.reduce((a,b)=>a+b,0)+1).fill(1);for(let p of Q)for(let k=2*p;k<M.length;k+=p)M[k]=0;
 let base=3,L=[Int32Array.of(0)],pos=[3];for(let t=0;t<N;t++){base+=2*lo[t];pos.push(base);let u=hi[t]>lo[t],a=[];for(let k of L[t]){if(a.at(-1)!==k&&M[base+4*k])a.push(k);if(u&&M[base+4*(k+1)])a.push(k+1)}L.push(Int32Array.from(a))}
 let live=new Set(L[N]),A=lo.slice(),B=hi.slice();for(let t=N-1;t>=0;t--){let next=new Set,u=hi[t]>lo[t],a=false,b=false;for(let k of L[t]){if(live.has(k)){next.add(k);a=true}if(u&&live.has(k+1)){next.add(k);b=true}}if(u&&(!a||!b)){if(a)B[t]=A[t];else A[t]=B[t]}L[t]=Int32Array.from(next);live=next}
 let blocks=[],last=0,canonical=A.slice();for(let t=1;t<=N;t++)if(L[t].length===1||t===N){if(t-last>1||L[t].length!==1){let opts=[],x=new Uint8Array(t-last);function dfs(i,k){if(opts.length>4096)throw Error('block width');if(i===t){opts.push(x.slice());return}if(L[i+1].includes(k)){x[i-last]=lo[i];dfs(i+1,k)}if(hi[i]>lo[i]&&L[i+1].includes(k+1)){x[i-last]=hi[i];dfs(i+1,k+1)}}dfs(last,L[last][0]);if(opts.length>1){blocks.push({a:last,b:t,opts,pos:pos[last]+4*L[last][0]});canonical.set(opts[0],last)}}last=t}
 if(last!==N)throw Error('terminal multiple');

const arity=blocks.map(x=>x.opts.length);
const bad146=[];const allBad=new Int32Array(D+1),allNon=new Int32Array(D+1);
let B0=0,peak=0,totalCalls=0;
for(let start=0;start<N;start+=C){
 const stop=Math.min(start+C,N),end=Math.min(stop+D,N),n=end-start;
 let nodes=Array.from({length:256},()=>null),idx=new Map();
 function node(v,c){if(c.every(x=>x===c[0]))return c[0];const key=v+','+c.join(',');let z=idx.get(key);if(z!==undefined)return z;z=nodes.length;nodes.push([v,c]);idx.set(key,z);return z;}
 let a=Uint32Array.from(canonical.subarray(start,end)),b=a.slice();
 while(B0<blocks.length&&blocks[B0].b<=start)B0++;
 for(let v=B0;v<blocks.length&&blocks[v].a<end;v++){const {a:l,b:r,opts}=blocks[v];for(let j=Math.max(start,l);j<Math.min(end,r);j++)a[j-start]=node(v,opts.map(x=>x[j-l]));}
 let memo=new Map(),mx=[];
 function apply(x,y){if(x===y)return 0;if(x<256&&y<256)return Math.abs(x-y);if(x>y)[x,y]=[y,x];const key=x*4194304+y;let z=memo.get(key);if(z!==undefined)return z;const X=nodes[x],Y=nodes[y],v=Math.min(X?X[0]:Infinity,Y?Y[0]:Infinity);z=node(v,Array.from({length:arity[v]},(_,i)=>apply(X&&X[0]===v?X[1][i]:x,Y&&Y[0]===v?Y[1][i]:y)));memo.set(key,z);totalCalls++;return z;}
 function max(x){if(x<256)return x;return mx[x]??(mx[x]=Math.max(...nodes[x][1].map(max)));}
 for(let d=0;d<=D&&n>d;d++){
   if(!start&&max(a[0])>1)throw Error('root '+d);
   for(let j=0;j<Math.min(stop-start,n-d);j++){allNon[d]+=+(a[j]>=256);if(d>=130){allBad[d]+=+(max(a[j])>1);if(d===146&&max(a[j])>1)bad146.push([start+j,max(a[j])]);};}
   if(d===D)break;
   memo=new Map();for(let j=0;j<n-d-1;j++)b[j]=apply(a[j],a[j+1]);[a,b]=[b,a];
 }
 if(nodes.length>=4194304)throw Error('key range');peak=Math.max(peak,nodes.length);
 if(start%(C*8)===0)console.log({N,start,peak,late:[allNon[146],allBad[146]]});
}
return {N,Q,bad146,blocks:blocks.length,peak,totalCalls,realEnd:P.at(-1),endpoints:[...L[N]].map(k=>pos[N]+4*k),late:[...allBad].slice(130).map((b,i)=>[130+i,b,allNon[130+i]])};
}

const r=chunkWheel([3,5,13,43,47,67,761,1223,1409],1048576,146);
if(JSON.stringify(r.bad146)!=="[[733582,2],[733584,2],[733586,3]]")throw Error(JSON.stringify(r));console.log(r);
```

## Replay 2: local rejecting-prime lists

```js
function fixture(N){let S=new Uint8Array(Math.ceil(2*N*Math.log(2*N))),P=[];for(let p=2;p<S.length&&P.length<N+2;p++)if(!S[p]){P.push(p);for(let k=p*p;k<S.length;k+=p)S[k]=1}if(P.length!==N+2)throw Error("sieve");const raw=Uint8Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2),lo=raw.map(x=>x<3?x:3+4*Math.floor((x-3)/4)+((x-3)&1)),hi=lo.map(x=>x<3?x:x+2);return {P,raw,lo,hi};}
function chunkWheel(Q,N,cells){
 const {P,raw,lo,hi}=fixture(N),M=new Uint8Array(3+2*hi.reduce((a,b)=>a+b,0)+1).fill(1);for(let p of Q)for(let k=2*p;k<M.length;k+=p)M[k]=0;
 let base=3,L=[Int32Array.of(0)],pos=[3];for(let t=0;t<N;t++){base+=2*lo[t];pos.push(base);let u=hi[t]>lo[t],a=[];for(let k of L[t]){if(a.at(-1)!==k&&M[base+4*k])a.push(k);if(u&&M[base+4*(k+1)])a.push(k+1)}L.push(Int32Array.from(a))}
 let live=new Set(L[N]),A=lo.slice(),B=hi.slice();for(let t=N-1;t>=0;t--){let next=new Set,u=hi[t]>lo[t],a=false,b=false;for(let k of L[t]){if(live.has(k)){next.add(k);a=true}if(u&&live.has(k+1)){next.add(k);b=true}}if(u&&(!a||!b)){if(a)B[t]=A[t];else A[t]=B[t]}L[t]=Int32Array.from(next);live=next}
 let blocks=[],last=0,canonical=A.slice();for(let t=1;t<=N;t++)if(L[t].length===1||t===N){if(t-last>1||L[t].length!==1){let opts=[],x=new Uint8Array(t-last);function dfs(i,k){if(opts.length>4096)throw Error('block width');if(i===t){opts.push(x.slice());return}if(L[i+1].includes(k)){x[i-last]=lo[i];dfs(i+1,k)}if(hi[i]>lo[i]&&L[i+1].includes(k+1)){x[i-last]=hi[i];dfs(i+1,k+1)}}dfs(last,L[last][0]);if(opts.length>1){blocks.push({a:last,b:t,opts,pos:pos[last]+4*L[last][0]});canonical.set(opts[0],last)}}last=t}
 if(last!==N)throw Error('terminal multiple');


const results=[],D0=146;
function factors(n){const out=[];for(const p of P){if(p*p>n)break;if(n%p===0){out.push(p);while(n%p===0)n/=p;}}if(n>1)out.push(n);return out;}
for(const j of cells){
 const list=blocks.filter(b=>b.a<j+D0+1&&b.b>j);
 const ar=list.map(b=>b.opts.length), nodes=Array(256).fill(null), table=new Map(),cache=new Map();
 function singleton(v,c){if(c.every(w=>w===c[0]))return c[0];const id=v+':'+c.join();if(table.has(id))return table.get(id);const x=nodes.length;table.set(id,x);nodes.push([v,c]);return x;}
 function diff(x,y){if(x===y)return 0;if(x<256&&y<256)return Math.abs(x-y);if(x>y)[x,y]=[y,x];const key=x+','+y;if(cache.has(key))return cache.get(key);const A=nodes[x],B=nodes[y],v=Math.min(A?A[0]:Infinity,B?B[0]:Infinity);const c=Array.from({length:ar[v]},(_,a)=>diff(A&&A[0]===v?A[1][a]:x,B&&B[0]===v?B[1][a]:y));const z=singleton(v,c);cache.set(key,z);return z;}
 let a=Uint32Array.from(canonical.slice(j,j+D0+1));
 for(let v=0;v<list.length;v++){const b=list[v];for(let i=Math.max(j,b.a);i<Math.min(j+D0+1,b.b);i++)a[i-j]=singleton(v,b.opts.map(x=>x[i-b.a]));}
 for(let d=D0;d>0;d--)for(let i=0;i<d;i++)a[i]=diff(a[i],a[i+1]);
 const choices=[],sets=new Map();
 function read(id){if(id<256){if(id<=1)return;
   const primes=new Set(),ed=[],shifted=[];
   for(const [v,k] of choices){const b=list[v],xs=b.opts[k];let x=b.pos;
     for(let i=0;i<xs.length;i++){x+=2*xs[i];if(xs[i]!==raw[b.a+i])ed.push([b.a+i,raw[b.a+i],xs[i]]);if(x!==P[b.a+i+2]){const fs=factors(x).filter(q=>q<x);for(const p of fs)primes.add(p);shifted.push([x,fs]);}}
   }
   const s=[...primes].sort((a,b)=>a-b),key=s.join(',');if(!sets.has(key))sets.set(key,{s,ed,shifted,h:id});return;
 }const [v,k]=nodes[id];for(let i=0;i<k.length;i++){choices.push([v,i]);read(k[i]);choices.pop();}
 }
 read(a[0]);results.push({j,nodes:nodes.length,blocks:list.length,sets:[...sets.values()]});
}
return results;
}

const z=chunkWheel([3,5,13,43,47,67,761,1223,1409],1048576,[733582,733584,733586]);
for(const r of z)if(r.sets.map(x=>x.s.join()).sort().join("|")!=="193,57587|97,149,193,769,57587")throw Error(JSON.stringify(r));console.log(z);
```
