# Paired endpoint reads: finite Gilbreath wall and three-vertex-punctured Paley face banks

## Half the residue reads, 516 free magnitudes

Freeze the actual odd-prime half-gap word through 80,420,113. Append **516** positive half-gaps at most **8,192**. Assume only that each adjacent pair (1,2),(3,4),… has even sum. Then every appended site is binary by depth **4,678,719**, and the original prime-2 left wall remains one through the extended apex. This does not assume the individual half-gaps are even. The parity hypothesis is equivalent to checking that each even-indexed odd endpoint agrees with the anchor modulo four. No odd-indexed endpoint residue is needed. This is not a proof of global prime adjacency, occurrence of the parity pattern, or the infinite conjecture.

Use [Erdős's two-site cooling](https://github.com/eliottcassidy2000/math/blob/1038afb752c28b256461ad433721bc2dd3831a05/research/erdos-gilbreath-paired-cooling-502-terminal-gaps.md) but change the parity oracle. On the pair-constrained initial state, changing its bit adds the sum of one seed at each adjacent position. Relative to the all-even baseline, the coefficient at the predecessor of site j is

```
binom(t,j−1−2i) + binom(t,j−2−2i) = binom(t+1,j−1−2i).
```

Negative offsets contribute zero. Thus if j is even, the parity difference vanishes for odd t (odd lower index but even upper index). On other lanes the coefficient uses just the upper bits of t+1, after discarding the low bit. For odd j, even lower indices mean both values of the low bit share the same phase. Choosing the smaller of the baseline zero and one counts per remaining phase, and counting forced-baseline times exactly, yields a uniform charge lower bound. This is a different tradeoff from the unconditional 502-gap certificate or the longer certificates with smaller caps, not an unconditional improvement.

The paired magnitude argument and the prime-2 transfer are unchanged. The solver stops before it can certify another complete pair; this is not asserted to be optimal.

```js
const coupled=(()=>{const X=80420113,N=4692519,K=600,B=8192,z=new Uint8Array((X>>1)+1);
z[0]=1;
for(let p=3;p*p<=X;p+=2)if(!z[p>>1])for(let q=p*p;q<=X;q+=2*p)z[q>>1]=1;
const E=new Uint8Array(N);let at=N,last=3,max=0;
for(let p=5;p<=X;p+=2)if(!z[p>>1]){
 const gap=(p-last)/2;max=Math.max(max,gap);E[--at]=gap&1;last=p;
}
if(at||last!==X||max!==110)throw Error("anchor");
for(let h=1;h<N;h*=2)for(let i=0;i<N;i+=2*h)
 for(let j=i+h;j<Math.min(i+2*h,N);j++)E[j]^=E[j-h];

const keep=(1n<<BigInt(K))-1n;
function finish(j,seed,target){
 let {W,t}=seed;
 const R=1<<Math.max(0,Math.ceil(Math.log2(Math.max(1,j)))-1), a=new Int32Array(R), b=new Int32Array(R), mask=j?1n<<BigInt(j-1):0n;
 let out=0;
 while(out<target&&t<N){
  const r=((t+1)>>1)&(R-1);
  if(!j)out+=E[t];else if(!(j&1)&&(t&1))out+=+(!!(W&mask));else if(W&mask){if(a[r]<b[r])out++;a[r]++;}else {if(b[r]<a[r])out++;b[r]++;}
  W=(W^(W<<1n)^BigInt(E[t]))&keep;t++;
 }
 return {W,t,out};
}
let state={W:0n,t:0};while(state.t<16){state.W=(state.W^(state.W<<1n)^BigInt(E[state.t]))&keep;state.t++;}
const S=128; if(S*(S+1)/2-1<B-2)throw Error('threshold');
let j=0;
for(;j<K-1;j+=2){
 const f=finish(j,state,B-1);
 if(f.out<B-1){break}
 const e=finish(j,state,S-1), a=finish(j+1,e,B-1),b=finish(j+1,f,1);
 if(a.out<B-1||b.out<1)break;
 state=a.t>b.t?a:b;

}
return {j,t:state.t};
})();
if(coupled.j!==516||coupled.t!==4678719)throw Error(JSON.stringify(coupled));
```

## Three vertices missing from the unsigned Paley face code

Continuing the [two-vertex cases](https://github.com/eliottcassidy2000/abstract-structures/blob/da20341765b19b59bcf461158282f44ce7b19115/abstract-concepts/paley7-vertex-puncture-face-restoration-and-four-cycle-reads.md), erase vertices 4,5,6 and all faces containing any of them. The four faces on the remaining vertices are read correctly and distinguish ten equal fibers of twelve possible unsigned original words. Recovering the full word with extra face reads takes **four adaptive clean reads, seven fixed clean reads, or eight fixed attempts with one announced erasure**. These are exact finite-search results in the physical face coordinates. The orientation of the original tournament remains a separate converse choice.

The twelve candidates require at least four clean adaptive binary answers. Recursively splitting on a remaining coordinate gives depth four in all ten fibers. For fixed banks the metric is confined to pairs in the same fiber. There are 255 distinct difference supports, 135 of size 12 and 120 of size 18, with no inclusion redundancy. Enumerate fixed coordinate sets and require them to hit every support once (clean) or twice (one erasure). There are 6,480 clean seven-face banks and 270 eight-face banks for one erasure. The latter can use `014,024,035,045,125,134,234,345` in vertex notation.

```js
const board=function(){
const N=7,tri=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++)tri.push([i,j,k]);
const a=(i,j)=>[1,2,4].includes((7+j-i)%7);
const pack=p=>tri.reduce((s,[i,j,k],m)=>a(p[i],p[j])===a(p[j],p[k])&&a(p[j],p[k])===a(p[k],p[i])?s|(1n<<BigInt(m)):s,0n);
const b=new Set;function go(p,q){if(!q.length)b.add(pack(p));else for(const x of q)go([...p,x],q.filter(y=>y!==x));}go([],[0,1,2,3,4,5,6]);
const w=[...b], pc=(x)=>{let d=0;while(x){d++;x&=x-1n;}return d;};

const index=tri.map((_,i)=>i).filter(i=>tri[i][2]>=4);
const mask=tri.reduce((s,[i,j,k],m)=>k<4?s|(1n<<BigInt(m)):s,0n);
const g=new Map;for(const W of w){const x=W&mask;const a=g.get(x)??[];a.push(W);g.set(x,a);}
const ds=new Set;let depths={},types={};
for(const A of g.values()){
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)ds.add(index.reduce((a,x,z)=>a|(((A[i]^A[j])>>BigInt(x)&1n)?1<<z:0),0)>>>0);
 const col=index.map(i=>A.reduce((z,b,j)=>z|((b>>BigInt(i)&1n)?1<<j:0),0));
 const memo=new Map;function d(u){if(!u||(u&(u-1))===0)return 0;if(memo.has(u))return memo.get(u);let b=99;for(const c of col){let a=u&c,v=u^a;if(a&&v)b=Math.min(b,1+Math.max(d(a),d(v)));}memo.set(u,b);return b;}
 const x=d((1<<A.length)-1);depths[x]=(depths[x]??0)+1;
}
const D=[...ds].sort((u,v)=>pc(BigInt(u))-pc(BigInt(v))), core=D.filter((x,i)=>!D.slice(0,i).some(y=>(x&y)===y));const counts={};core.forEach(u=>{const v=pc(BigInt(u));counts[v]=(counts[v]??0)+1});
return {index,triples:index.map(i=>tri[i]),groups:g.size,depths,counts,diffs:D.length,core};
};
const fixed=function(q,target,max=8){
const pc=u=>{u-=(u>>>1)&1431655765;u=(u&858993459)+((u>>>2)&858993459);return (((u+(u>>>4))&252645135)*16843009)>>>24};
const A=q.core,n=q.index.length,P=Array.from({length:n+1},(_,i)=>0x7fffffff - (2**i-1));
let hits=0,sample=null;
const witness=(x)=>{for(const a of A)if(pc(a&x)<target)return false;return true;};
function rec(i,k,x){
 if(!k){if(witness(x)){hits++;sample??=x;}return;}
 if(n-i<k)return;
 for(const a of A){const t=target-pc(a&x);if(t>0&&(t>k||pc(a&P[i])<t))return;}
 rec(i+1,k-1,x|1<<i);rec(i+1,k,x);
}
let hist=[];
for(let h=4;h<=max;h++){rec(0,h,0);hist.push([h,hits]);if(hits)return {target,h,hits,bank:q.triples.filter((_,i)=>sample>>i&1),hist};}return {target,hist};
};
const q=board(), x=fixed(q,1,7), y=fixed(q,2,8);
if(q.groups!==10||q.depths[4]!==10||x.h!==7||x.hits!==6480||y.h!==8||y.hits!==270)throw Error("read census");
```

## Unrelated archive connections

- [Zeckendorf braid ghost cycles](https://github.com/eliottcassidy2000/math/blob/a02008f4780ec1ef71e3a828669a729cfcf3757e/05-knowledge/results/9_16_25_braid_zeckendorf_ghost_cycles_euler_density_20261208.md): a valid compressed relation need not control the full state, hence separating residue certificates and integer cooling.
- [Fano–Hamming forbidden supports](https://github.com/eliottcassidy2000/math/blob/eaad1ba816c75d9b7e173a196e0fb7edc8f614e8/04-computation/fano_hamming_forbidden.py): use the actual supports of distinguishability, not just one minimum distance.
- [Gordian continuation profiles](https://github.com/eliottcassidy2000/math/blob/801e9a6aa7b6d4ab4dcaf0ac52401d06bebd0f5b/01-canon/theorems/THM-2176-gordian-continuation-profile-and-interaction-cocycle.md): a current scalar may be indistinguishable until a specified continuation. Here the adaptive tree chooses a face based on the surviving fiber instead of optimizing a uniform bank.
