# Width seven under a false sign and a false span residue: pin the left end

This combines the [pinned wrong-residue audit](https://github.com/eliottcassidy2000/abstract-structures/blob/2449346202c3c0f5f18f0b05b65d467b7d29adbc/abstract-concepts/gilbreath-cap-fourteen-noisy-span-residues-and-adaptive-bit.md) with the [independent wrong-sign audit](https://github.com/eliottcassidy2000/math/blob/c913b106d2a64ff5a5abecd35767b3a19218b19d/research/gilbreath-width-seven-one-wrong-sign-sharp-boundary-bit.md). The new model permits **one arbitrary wrong comparison sign and independently one wrong report among half-span moduli 3 and 5**, with trusted parity. Ties are eligible for sign errors. Width is seven half-gaps, ordinary gap cap fourteen, at most two gaps above eight. Output is the first positive depth at which the left entry exceeds one, or none.

| Trusted left/right information | Unlike-hit compatible pairs | Ambiguous received transcripts | Minimum common second-bit positions |
|---|---:|---:|---:|
| neither endpoint | 983 | 8975 | 0 |
| exact left only | 259 | 4123 | 3 |
| exact right only | 714 | 5319 | 0 |
| both exact | 104 | 1163 | 3 |
| only third bit of left gap | 579 | 6380 | 1 |

“Common” means each such site separates every unlike-hit pair still compatible with the reported data. Thus the **left pin alone** suffices. With the left gap exact, the sharp selected fresh-read budget against (t) more false second bits and (e) flagged erasures is (d=2t+e+1) for (d≤3); otherwise it is impossible even using all 28 distinct second bits. With no further faults, a fixed bank needs four cells, sharply on actual primes; one is `(0,1), (3,2), (4,0), (5,1)` in zero-based depth/column coordinates. If fresh reads are truthful, the exact left pin can instead be just the **third bit of the left half-gap**, with one selected second bit. That weaker pin cannot tolerate an additional unknown second-bit lie: an actual collision has only two separating cells.

The actual prime starts 1108697 and 1074883 give `3435123` and `3635123`. They agree on both endpoints, differ in exactly one sign, and a mixed span report can fit either. First hits are 6 and 1. The only separating fresh cells are `(0,1), (1,0), (1,1)`. For a lower bound with fewer reads, erase up to e of the differing answers and divide the remaining disagreements between the two candidates; with at most 2t+e such reads, both can remain compatible even with feedback. Conversely a selected bank of size d from the common support corrects these faults by the Hamming distance criterion.

The right-only failure is not hypothetical: actual starts 419429 and 1597411 give `7354323` and `3354323`, with the same right gap, identical parity and all 28 second bits, and first hits 1 and 2. Their sign reports can be made identical with one error each; so can their span reports. The weak-left distance-two witness starts 10336939 and 4635863, with first hits 1 and none.

## Replay

Generate every width-seven word surviving the 3·5·7 wheel. That is the full admissibility screen here because there are eight sites and all offsets are even. Group by reliable parity and the chosen endpoint data. For each unlike-hit pair, intersect the two radius-one sign balls and separately the two radius-one span-report balls. Take their Cartesian product and track the bit mask of the pair in every received transcript that remains. The two error budgets are independent; treating them as a single channel with one total error gives a different problem. A strict-sign-only fault is also a different question.

```js
function mixed(n,pins=true){
const P=[3,5,7],M=105,W=new Map();
function read(w){let a=w.slice(),s="",z=0,d=0,b=0,h=-1;
 while(a.length){
  if(d&&h<0&&a[0]>1)h=d;
  for(const x of a)z|=((x>>1)&1)<<b++;
  const v=a.slice(1).map((x,i)=>x-a[i]);s+=v.map(x=>1+Math.sign(x)).join("");a=v.map(Math.abs);d++;
 }
 let u=w.reduce((s,x)=>s+x,0);
 return {w,s,z,h,r:""+(u%3)+(u%5),u};
}
function go(p,w,k){if(w.length===n){const q=w.join("");if(W.has(q))return;W.set(q,read(w));return;}
 for(let i=1;i<=7;i++)if(k+(i>4)<=2&&P.every(q=>(p+2*i)%q))go((p+2*i)%M,[...w,i],k+(i>4));
}
for(let p=0;p<M;p++)if(P.every(q=>p%q))go(p,[],0);
const groups=new Map;
for(const w of W.values()){
 const t=(pins===3?w.w[0]+":"+w.w.at(-1)+"/":pins===1?w.w[0]+"/":pins===2?w.w.at(-1)+"/":pins===4?((w.w[0]>>2)&1)+"/":pins===5?((w.w[0]>>1)&1)+"/":"")+w.w.map(x=>x%2).join("");
 if(!groups.has(t))groups.set(t,[]);groups.get(t).push(w);
}
function common(a,b,alph){
 const ix=[];for(let j=0;j<a.length;j++)if(a[j]!==b[j]){ix.push(j);if(ix.length>2)return [];}
 const at=(x,j,c)=>x.slice(0,j)+c+x.slice(j+1);
 if(ix.length===2)return ix.map(j=>at(a,j,b[j]));
 if(ix.length===1){const j=ix[0];return [...alph[j]].map(c=>at(a,j,c));}
 const v=[a];for(let j=0;j<a.length;j++)for(const c of alph[j])if(c!==a[j])v.push(at(a,j,c));return v;
}
const G=new Map, pairs=[];
for(const [t,V] of groups)for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
 const a=V[i],b=V[j];if(a.h===b.h)continue;
 const S=common(a.s,b.s,Array(a.s.length).fill("012"));if(!S.length)continue;
 const R=common(a.r,b.r,["012","01234"]);if(!R.length)continue;
 const K=a.z^b.z;pairs.push([a,b,K]);
 for(const s of S)for(const r of R){const key=t+"/"+s+"/"+r;if(!G.has(key))G.set(key,[]);G.get(key).push([a,b,K]);}
}
return {G,pairs,N:W.size};
}
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const check=[ [0,983,8975,0], [1,259,4123,3], [2,714,5319,0],
              [3,104,1163,3], [4,579,6380,1] ];
for(const [mode,P,T,C] of check){
 const z=mixed(7,mode);
 const c=Math.min(...[...z.G.values()].map(A=>pop(A.reduce((m,q)=>m&q[2],(1<<28)-1))));
 if(z.N!==10146||z.pairs.length!==P||z.G.size!==T||c!==C)throw Error('census');
}
const A=mixed(7,1), bank=72351746;
if(pop(bank)!==4||A.pairs.some(q=>!(q[2]&bank)))throw Error('fixed upper');
const prime=n=>{if(n<2)return false;for(let j=2;j*j<=n;j++)if(n%j===0)return false;return true;};
function window(w,s){
 let v=s;const M=new Set([s]);for(const h of w){v+=2*h;M.add(v);}
 for(let j=s;j<=v;j++)if(prime(j)!==M.has(j))throw Error('prime packing');
}
const L=[[[3,2,1,5,4,5,1],20176327,[3,4,3,5,4,5,3],44185403,217502278],[[2,3,7,3,2,1,5],4046443,[2,3,1,3,2,1,3],34902379,4109124],[[4,3,2,1,5,4,5],6894743,[4,3,2,1,3,2,3],11751023,32081008],[[4,3,2,1,2,3,3],18925853,[4,3,2,1,2,3,7],42443,220332032],[[4,5,3,4,3,5,1],8232509,[4,5,1,2,1,5,1],13338953,175859996],[[3,3,3,6,3,3,4],11697431,[3,3,3,4,3,3,2],501191,4015688],[[3,2,1,5,4,5,4],84522301,[3,2,1,3,2,3,4],61,30720568],[[3,6,2,4,3,5,3],185131,[3,4,2,6,3,7,3],9649553,8106],[[3,4,6,6,3,3,3],847493,[3,2,6,6,3,3,3],41667337,24834],[[3,6,4,3,2,6,4],1557371,[3,4,2,1,2,6,4],443,142],[[3,2,4,5,6,3,4],47706013,[3,2,4,5,6,1,2],2846731,59967584],[[2,1,2,4,5,3,6],23053,[2,1,2,6,7,3,2],75971257,172481048]];
for(const [u,p,v,q,m] of L){
 window(u,p);window(v,q);
 if(!A.pairs.some(x=>x[2]===m&&x[0].w.join()===u.join()&&x[1].w.join()===v.join()))throw Error('pair');
}
for(let i=0;i<28;i++)for(let j=i+1;j<28;j++)for(let k=j+1;k<28;k++){
 const b=(1<<i)|(1<<j)|(1<<k);if(L.every(x=>x[4]&b))throw Error('fixed lower');
}
for(const [mode,u,p,v,q,m] of [[1,[3,4,3,5,1,2,3],1108697,[3,6,3,5,1,2,3],1074883,386],[2,[7,3,5,4,3,2,3],419429,[3,3,5,4,3,2,3],1597411,0],[4,[6,3,5,3,3,4,3],10336939,[4,3,5,3,3,4,3],4635863,129]]){
 window(u,p);window(v,q);
 if(!mixed(7,mode).pairs.some(x=>x[0].w.join()===u.join()&&x[1].w.join()===v.join()&&x[2]===m))throw Error('sharp pair');
}
```

## Archive inputs

* [Berggren and the Platonic duality fibers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/three_to_five_duality_berggren_platonic_petersen_faces_20261208.md) suggests explicitly testing both flanks before assuming a reversal equivalence. Here choosing the left-edge first hit breaks the symmetry between the endpoint pins.
* [The 12-stem split and its impostor](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/simplex_spc_toda_order_and_stable_split_20261208.md) distinguishes the same low-order resource count from a genuine split. Here an exact left pin and its third bit both recover with one truthful additional bit, but their further-error budgets differ.
* [Level-11 dessin and golden torsion](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/level11_dessin_golden_torsion_20261005.md) distinguishes retaining a distinguished mark from only retaining its orbit data. Here a fixed right endpoint cannot replace the role of the left boundary coordinate.
