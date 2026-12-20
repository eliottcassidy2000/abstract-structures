# Seven tests reach the first binary row on the doubled Gilbreath prefix

On the first 524,288 odd-prime half-gaps the coarse bands, parity and starting position 3, with just **{3,5,13,43,47,67,761}**, force binary row 134 and preserve the earlier leading bound. No exact height or endpoint read is used. The actual tape has two height-two cells in row 133, so no earlier binary row can work. Seven is an upper bound, not a cardinality minimum. The panel does **not** fix exact row 110; 168 cells of that row are nonconstant. Being optimal for the smaller **exact seed** does not make a prime necessary for the larger **binary reset**.

Start with [the nine-test doubled certificate](https://github.com/eliottcassidy2000/math/blob/72e13fafadbc56af496aebe139267324c7b8b843/research/shannon-gilbreath-same-nine-prime-wheel-doubles-prefix-binary-134.md). The three weakened panels each preserve the same three terminal possibilities (7754113, 7754117, 7754129), all of which produce the same binary row.

| Tests deleted from the nine-panel | Independent ambiguity blocks | Nonconstant at row 110 | Nonconstant at row 120 | First binary row |
|--|--:|--:|--:|--:|
| 1409 | 52,895 | 152 | 28 | 134 |
| 1223 | 52,902 | 152 | 30 | 134 |
| 1223 and 1409 | 52,943 | 168 | 30 | 134 |

The seven-panel replay uses 13,057,862 nonterminal pair applications. It retains the same linked path semantics, not independent gap choices.

## Checks against the archive

[Fractal tournament isomorphism](https://github.com/eliottcassidy2000/math/blob/c920871013f9077bd119dd35fd9a012c5d62739a/07-reflections/fractal-isomorphism-via-a2.md) distinguishes an invariant that works at tested orders from a general gluing result. [Signed frieze cuts](https://github.com/eliottcassidy2000/math/blob/a4b04ae4c00f387898eb3077687c910d69ff0ffe/05-knowledge/results/signed_frieze_cut_necklaces_20261206/replay.js) retain a marker across a cyclic quotient; for the wheel that marker is the common path variable until the fold erases it. [Octahedral reciprocity](https://github.com/eliottcassidy2000/math/blob/beda7f9fc087218064f81b8b900e6c19d516c0b2/05-knowledge/results/four_vertex_pentagon_quartet_atlas_20261206/OCTAHEDRAL-RECIPROCITY.md) likewise distinguishes modular tests from the actual arithmetic target.

## Standalone replay

```js
function fixture(N){let S=new Uint8Array(Math.ceil(2*N*Math.log(2*N))),P=[];for(let p=2;p<S.length&&P.length<N+2;p++)if(!S[p]){P.push(p);for(let k=p*p;k<S.length;k+=p)S[k]=1}if(P.length!==N+2)throw Error("sieve");const raw=Uint8Array.from({length:N},(_,i)=>(P[i+2]-P[i+1])/2),lo=raw.map(x=>x<3?x:3+4*Math.floor((x-3)/4)+((x-3)&1)),hi=lo.map(x=>x<3?x:x+2);return {P,raw,lo,hi};}
function addWheel(Q,N,D=256){
 const {P,raw,lo,hi}=fixture(N),M=new Uint8Array(3+2*hi.reduce((a,b)=>a+b,0)+1).fill(1);for(let p of Q)for(let k=2*p;k<M.length;k+=p)M[k]=0;
 let base=3,L=[Int32Array.of(0)],pos=[3];for(let t=0;t<N;t++){base+=2*lo[t];pos.push(base);let u=hi[t]>lo[t],a=[];for(let k of L[t]){if(a.at(-1)!==k&&M[base+4*k])a.push(k);if(u&&M[base+4*(k+1)])a.push(k+1)}L.push(Int32Array.from(a))}
 let live=new Set(L[N]),A=lo.slice(),B=hi.slice();for(let t=N-1;t>=0;t--){let next=new Set,u=hi[t]>lo[t],a=false,b=false;for(let k of L[t]){if(live.has(k)){next.add(k);a=true}if(u&&live.has(k+1)){next.add(k);b=true}}if(u&&(!a||!b)){if(a)B[t]=A[t];else A[t]=B[t]}L[t]=Int32Array.from(next);live=next}
 let blocks=[],last=0,canonical=A.slice();for(let t=1;t<=N;t++)if(L[t].length===1||t===N){if(t-last>1||L[t].length!==1){let opts=[],x=new Uint8Array(t-last);function dfs(i,k){if(opts.length>4096)throw Error('block width');if(i===t){opts.push(x.slice());return}if(L[i+1].includes(k)){x[i-last]=lo[i];dfs(i+1,k)}if(hi[i]>lo[i]&&L[i+1].includes(k+1)){x[i-last]=hi[i];dfs(i+1,k+1)}}dfs(last,L[last][0]);if(opts.length>1){blocks.push({a:last,b:t,opts,pos:pos[last]+4*L[last][0]});canonical.set(opts[0],last)}}last=t}
 if(last!==N)throw Error('terminal multiple');
 let nodes=Array.from({length:256},()=>null),map=new Map();const arity=blocks.map(b=>b.opts.length);
 function node(v,c){if(c.every(x=>x===c[0]))return c[0];let k=v+','+c.join(','),z=map.get(k);if(z!==undefined)return z;z=nodes.length;nodes.push([v,c]);map.set(k,z);if(z>3900000)throw Error('node cap');return z}
 let a=Uint32Array.from(canonical),b=a.slice();
 for(let v=0;v<blocks.length;v++){let {a:i,b:j,opts}=blocks[v];for(let k=i;k<j;k++)a[k]=node(v,opts.map(x=>x[k-i]));}
 let memo=new Map(),pairs=0;
 function apply(x,y){if(x===y)return 0;if(x<256&&y<256)return Math.abs(x-y);if(x>y)[x,y]=[y,x];let key=x*4194304+y,z=memo.get(key);if(z!==undefined)return z;let X=nodes[x],Y=nodes[y],v=Math.min(X?X[0]:Infinity,Y?Y[0]:Infinity),c=Array.from({length:arity[v]},(_,i)=>apply(X&&X[0]===v?X[1][i]:x,Y&&Y[0]===v?Y[1][i]:y));z=node(v,c);memo.set(key,z);pairs++;return z;}
 const maxnode=x=>x<256?x:Math.max(...nodes[x][1].map(maxnode));
 let stats=[],peak=0,full=null,compactions=0;
 function gc(n){const old=nodes,M=new Int32Array(old.length).fill(-1);nodes=Array.from({length:256},()=>null);map=new Map();function visit(x){if(x<256)return x;if(M[x]>=0)return M[x];let [v,c]=old[x];let z=node(v,c.map(visit));M[x]=z;return z}for(let i=0;i<n;i++)a[i]=visit(a[i]);compactions++;}
 for(let t=0;t<=D+2;t++){
 if(maxnode(a[0])>1)throw Error(['wall',t]);let non=0,max=0;for(let i=0;i<N-t;i++){non+=+(a[i]>=256);if(a[i]<256)max=Math.max(max,a[i])}
 if(t%10===0||t>=D){stats.push([t,non,nodes.length,pairs,max]);if(t===D||t%30===0)console.log([Q.length,t,non,nodes.length,pairs,max]);}
 if(non===0&&max<=1){full=t;break}if(t===D+2)break;if(nodes.length>480000)gc(N-t);memo=new Map();for(let i=0;i<N-t-1;i++)b[i]=apply(a[i],a[i+1]);[a,b]=[b,a];
 }
 return {Q,N,prime:P.at(-1),endpoints:[...L[N]].map(k=>pos[N]+4*k),blocks:blocks.length,stats,first:blocks[0]?.a,nodes:nodes.length,pairs,full,compactions};
}


const r=addWheel([3,5,13,43,47,67,761],524288,160);
if(r.full!==134||r.endpoints.join()!=="7754113,7754117,7754129"||r.stats.find(x=>x[0]===110)[1]!==168)throw Error(JSON.stringify(r));console.log(r);
```
