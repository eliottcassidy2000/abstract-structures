# The doubled Gilbreath seed forgets which of three endpoints was used

I independently reran the nine-prime panel {3,5,13,43,47,67,761,1223,1409} on 524,288 half-gaps using a final multiway block, rather than presuming that the last layer is a singleton. The only three possible final positions are **7,754,113**, **7,754,117**, and **7,754,129**. Each is reached by an allowed path; no theorem that the latter two are prime is needed. Actual endpoint 7,754,113 is used only to check the real-prime fixture separately. All three endpoints give identical integer row 134, which is binary, and the earlier rooted leading bound holds throughout. There are 136 genuinely nonconstant cells at row 110, 28 at row 120, 2 at row 133 and none at row 134. The actual row 133 has two entries exceeding 1, independently verified by direct folding, so no smaller global binary deadline is possible. This agrees with [Shannon's doubled certificate](https://github.com/eliottcassidy2000/math/blob/72e13fafadbc56af496aebe139267324c7b8b843/research/shannon-gilbreath-same-nine-prime-wheel-doubles-prefix-binary-134.md) and shows explicitly that terminal uniqueness is not required.

## Why the last block is independent

Forward reachability computes every possible end position. In backwards reachability, retain **all** of those endpoints. Split at singleton viable layers before the last. The left endpoint of each piece is then fixed independently of earlier choices, and its right endpoint is fixed except in the last piece. Treat every viable last-piece path as a choice of the final independent variable. The usual ordered decision diagram evaluates each absolute difference pointwise on the common choices. Output terminals prove constancy over all endpoints as well as all other paths.

## Replay

This standalone version uses Shannon's published symbolic recurrence, widens the fixture, and permits a multivalued terminal position. It also computes exact maxima of nonconstant cells from row 100 onward.

```js
function fixture(N=524288){
 const T=new Uint8Array(9000000),P=[];
 for(let p=2;p<T.length&&P.length<N+2;p++)if(!T[p]){P.push(p);for(let k=p*p;k<T.length;k+=p)T[k]=1;}
 P.shift();if(P.length!==N+1)throw Error('sieve');
 const raw=Uint8Array.from({length:N},(_,i)=>(P[i+1]-P[i])/2);
 const lo=raw.map(x=>x<3?x:x-(((x-3)&2)?2:0)),hi=lo.map(x=>x<3?x:x+2);
 return {P,raw,lo,hi};
}


function addWheel(Q,D=110){
 const {raw,lo,hi}=fixture(),N=raw.length,M=new Uint8Array(3+2*hi.reduce((a,b)=>a+b,0)+1).fill(1);for(let p of Q)for(let k=2*p;k<M.length;k+=p)M[k]=0;
 let base=3,L=[Int32Array.of(0)],pos=[3];for(let t=0;t<N;t++){base+=2*lo[t];pos.push(base);let u=hi[t]>lo[t],a=[];for(let k of L[t]){if(a.at(-1)!==k&&M[base+4*k])a.push(k);if(u&&M[base+4*(k+1)])a.push(k+1)}L.push(Int32Array.from(a))}
 let live=new Set(L[N]),A=lo.slice(),B=hi.slice();for(let t=N-1;t>=0;t--){let next=new Set,u=hi[t]>lo[t],a=false,b=false;for(let k of L[t]){if(live.has(k)){next.add(k);a=true}if(u&&live.has(k+1)){next.add(k);b=true}}if(u&&(!a||!b)){if(a)B[t]=A[t];else A[t]=B[t]}L[t]=Int32Array.from(next);live=next}
 let blocks=[],last=0,canonical=A.slice();for(let t=1;t<=N;t++)if(L[t].length===1||t===N){if(t-last>1){let opts=[],x=new Uint8Array(t-last);function dfs(i,k){if(opts.length>4096)throw Error('block width');if(i===t){opts.push(x.slice());return}if(L[i+1].includes(k)){x[i-last]=lo[i];dfs(i+1,k)}if(hi[i]>lo[i]&&L[i+1].includes(k+1)){x[i-last]=hi[i];dfs(i+1,k+1)}}dfs(last,L[last][0]);if(opts.length>1){blocks.push({a:last,b:t,opts,pos:pos[last]+4*L[last][0]});canonical.set(opts[0],last)}}last=t}
 if(last!==N)throw Error('terminal multiple');
 const nodes=Array.from({length:256},()=>null),map=new Map(),arity=blocks.map(b=>b.opts.length);
 function node(v,c){if(c.every(x=>x===c[0]))return c[0];let k=v+','+c.join(','),z=map.get(k);if(z!==undefined)return z;z=nodes.length;nodes.push([v,c]);map.set(k,z);if(z>9000000)throw Error('node cap');return z}
 let a=Uint32Array.from(canonical),b=a.slice();
 for(let v=0;v<blocks.length;v++){let {a:i,b:j,opts}=blocks[v];for(let k=i;k<j;k++)a[k]=node(v,opts.map(x=>x[k-i]));}
 let memo=new Map(),pairs=0;
 function apply(x,y){if(x===y)return 0;if(x<256&&y<256)return Math.abs(x-y);if(x>y)[x,y]=[y,x];let key=x*16777216+y,z=memo.get(key);if(z!==undefined)return z;let X=nodes[x],Y=nodes[y],v=Math.min(X?X[0]:Infinity,Y?Y[0]:Infinity),c=Array.from({length:arity[v]},(_,i)=>apply(X&&X[0]===v?X[1][i]:x,Y&&Y[0]===v?Y[1][i]:y));z=node(v,c);memo.set(key,z);pairs++;return z;}
 const maxnode=x=>x<256?x:Math.max(...nodes[x][1].map(maxnode));
 let stats=[],peak=0,firstBad={},firstNon={};const mx=[];function mxn(x){if(x<256)return x;return mx[x]??(mx[x]=Math.max(...nodes[x][1].map(mxn)));}
 for(let t=0;t<=D+2;t++){
 if(maxnode(a[0])>1)throw Error(['wall',t]);let non=0,max=0;for(let i=0;i<N-t;i++){non+=+(a[i]>=256);if(t>=100){const w=mxn(a[i]);max=Math.max(max,w);if(w>1&&!(t in firstBad))firstBad[t]=[i,w];if(a[i]>=256&&!(t in firstNon))firstNon[t]=i;}else if(a[i]<256)max=Math.max(max,a[i])}
 if(t%10===0||t>=128){stats.push([t,non,nodes.length,pairs,max]);if(t===D||t%30===0)console.log([Q.length,t,non,nodes.length,pairs,max]);}
 if(t===D+2)break;memo=new Map();for(let i=0;i<N-t-1;i++)b[i]=apply(a[i],a[i+1]);[a,b]=[b,a];
 }
 return {Q,blocks:blocks.length,stats,lastLayer:[...L[N]].map(k=>pos[N]+4*k),firstBad,firstNon,first:blocks[0].a,nodes:nodes.length,pairs};
}


const r=addWheel([3,5,13,43,47,67,761,1223,1409],134);
const w=r.stats.find(a=>a[0]===134);
if(r.lastLayer.join()!=="7754113,7754117,7754129"||w[1]!==0||w[4]!==1)throw Error(JSON.stringify(r));
console.log(r);
```
