# Mixing prime anchors and individual gaps: exact block dynamic program

On the measured 8,192-gap panel, the [directed residue observer](https://github.com/eliottcassidy2000/math/blob/4396b1fc349fddddd57ba8f8adfad9aa0daa4b3c/research/gilbreath-residue-toll-orientation-gated-bound.md) needs 222 individual gap readings, and [Hardy's block observer](https://github.com/eliottcassidy2000/math/blob/b881ce5040e62e9ab94b31ab4d3a2137ddd22116/research/hardy-gilbreath-colored-wall-exact-prime-anchor-budget.md) needs 160 additional prime anchors when the terminal anchor is optional. Allow both operations, each at unit cost: the **exact optimum is 136** for these same allowances. One optimum uses 41 anchors and 95 individual gaps. The minimum and maximum number of anchors among minimum-cost schedules are 41 and 112.

These are offline certificates. Input includes the measured mod-8 triangle and the cap 36, and this does not establish the required arithmetic information for an unbounded prime sequence.

## Block pricing

Write g_i=m_i+8q_i with the positive representative m_i in {1,…,8}. Each q_i has an individual cap C_i and must be certified at most B_i. A site is needy if C_i>B_i. Between two anchors the exact sum Q=Σq_i is known. If individual reads R are also made, let Q'=Q−Σ_{i∈R}q_i. At an unread site the exact maximum permitted by this packet alone is min(C_i,Q'): assign that much to the site and distribute the rest in the other unread capacities. Thus the block passes iff Q'≤B_i for every unread needy site and the observed individual reads themselves satisfy their allowances.

For a given target t for the remaining total, first read every needy site with B_i<t. Among other sites, read the largest actual q_i until the remainder is at most t. This is optimal at that threshold by exchange. Take the minimum over t up to the largest relevant allowance, and also allow reading all needy sites, after which no threshold is needed. This menu is exact: in any candidate with an unread needy site, set t to the smallest allowance among them and the algorithm never uses more reads.

Put an edge i→j of cost one plus the block's optimal read count between every pair of possible anchor indices. One unit reads the right anchor since the left is already known. The tail after the last anchor costs one read per needy site. This is a shortest path on an acyclic ordered graph. It suffices to allow anchors up to the cut just after the last needy site: an anchor beyond may move left to that cut, deleting any reads after it and only decreasing each relevant remaining sum. The replay also checks the chosen schedule directly. No monotonicity of a *priced optimal mixed block* is assumed.

## Orientation check for two-row contractions

In ordered coordinates let the first two outputs be x=σ(a−b), y=τ(b−d). The middle coefficient in x−y is −σ−τ. Cancellation therefore requires **opposite comparisons in these coordinates**, or equivalently opposite coefficients on the shared b. With same ordered signs, (a,b,d)=(5,3,1) yields apex 0 but |a−d|=4. Do not apply the two-row shortcut when the colors force only same ordered signs. This note's 136 calculation uses only the established one-level directed observer.

## Replay

```js
const result=(()=>{
const K=8192,p=[],sieve=new Uint8Array(90000);
for(let n=2;p.length<K+2;n++)if(!sieve[n]){
 p.push(n);for(let j=n*n;j<sieve.length;j+=n)sieve[j]=1;
}
const a=Int16Array.from(p.slice(2).map((x,i)=>(x-p[i+1])/2));
const H=Math.max(...a), ar=a.slice(), rows=[Uint8Array.from(a,x=>x&7)];
for(let t=1;t<K;t++){
 const row=new Uint8Array(K-t);
 for(let i=0;i<K-t;i++){ar[i]=Math.abs(ar[i]-ar[i+1]);row[i]=ar[i]&7;}
 rows.push(row);
}
const inf=30000,A=new Int16Array(K).fill(inf),hist=[0,0,0,0,0];
for(let t=K-1;t>=1;t--){
 const r=rows[t],s=rows[t-1];A[0]=Math.min(A[0],Math.floor((1-r[0])/8));
 let prev=inf;
 for(let i=0;i<r.length;i++){
  const b=A[i], l=s[i],u=s[i+1],c=r[i];
  A[i]=Math.min(prev,((l-u)&7)===c?b+(c+u-l)/8:inf);
  prev=((u-l)&7)===c?b+(c+l-u)/8:inf;
 }
 A[r.length]=prev;
}
for(let i=0;i<K;i++){
 if(Math.floor(a[i]/8)>A[i])throw Error("exact source fails");
 if(Math.floor((H-(a[i]&7))/8)>A[i])hist[A[i]]++;
}
if(p.at(-1)!==84053||H!==36||hist.join()!=="35,117,55,15,0")
 throw Error("wrong directed observer census");
const base=a.map(x=>(x&7)||8), q=a.map((x,i)=>(x-base[i])/8);
const need=a.map((x,i)=>+(Math.floor((H-(x&7))/8)>A[i]));
const allowed=Int16Array.from(A,(b,i)=>b-(base[i]===8?1:0));

const n=need.lastIndexOf(1)+1;
const D=new Int16Array(n+1).fill(30000),P=new Int16Array(n+1),T=new Int16Array(n+1),anchors=new Int16Array(n+1),cutReads=new Int16Array(n+1);
const suffix=new Int16Array(n+1);
for(let i=n-1;i>=0;--i)suffix[i]=suffix[i+1]+need[i];
D[0]=0; P[0]=-1;let best=suffix[0],end=0; const loA=new Int16Array(n+1),hiA=new Int16Array(n+1);let bestLo=0,bestHi=0;
let maxQ=0,maxB=0;for(let i=0;i<n;i++){maxQ=Math.max(maxQ,q[i]);if(need[i])maxB=Math.max(maxB,allowed[i]);}
const size=maxQ+1, tt=maxB+1;
for(let i=0;i<=n;i++){
 if(D[i]+suffix[i]<best){best=D[i]+suffix[i];end=i;bestLo=loA[i];bestHi=hiA[i];}else if(D[i]+suffix[i]===best){bestLo=Math.min(bestLo,loA[i]);bestHi=Math.max(bestHi,hiA[i]);}
 if(D[i]+1>=best)continue;
 const cnt=new Int16Array(tt),mass=new Int16Array(tt),hist=new Int16Array(tt*size);
 let E=0,mandatory=0;
 for(let j=i;j<n;j++){
   const a=q[j],d=need[j],b=allowed[j]; E+=a;mandatory+=d;
   let low=mandatory,arg=-1;
   for(let t=0;t<tt;t++){
      const off=t*size;
      if(d&&b<t){cnt[t]++;mass[t]+=a;}else hist[off+a]++;
      if(cnt[t]>=low)continue;
      let gap=E-mass[t]-t, k=cnt[t];
      for(let x=maxQ;x>0&&gap>0&&k<low;x--){
        const z=Math.min(hist[off+x],Math.ceil(gap/x));
        k+=z;gap-=z*x;
      }
      if(gap<=0&&k<low){low=k;arg=t;}
   }
   const candidate=D[i]+1+low;
   if(candidate<D[j+1]){D[j+1]=candidate;P[j+1]=i;T[j+1]=arg;anchors[j+1]=anchors[i]+1;cutReads[j+1]=low;loA[j+1]=loA[i]+1;hiA[j+1]=hiA[i]+1;}else if(candidate===D[j+1]){loA[j+1]=Math.min(loA[j+1],loA[i]+1);hiA[j+1]=Math.max(hiA[j+1],hiA[i]+1);}
 }
}
let path=[];for(let i=end;i;i=P[i])path.push([P[i],i,cutReads[i],T[i]]);path.reverse();
const selected=[];for(const [i,j,count,t] of path){
 const forced=[],opts=[];let E=0;for(let k=i;k<j;k++){
   if(need[k]&&(t<0||allowed[k]<t))forced.push(k);else opts.push(k);
   E+=q[k];
 }
 opts.sort((a,b)=>q[b]-q[a]||a-b);
 const reads=forced.concat(opts.slice(0,count-forced.length));
 const R=new Set(reads);let remain=E-reads.reduce((s,k)=>s+q[k],0);
 for(let k=i;k<j;k++)if(!R.has(k)&&need[k]&&remain>allowed[k])throw Error("invalid block");
 selected.push(...reads);
}
for(let i=end;i<n;i++)if(need[i])selected.push(i);
if(path.length+selected.length!==best)throw Error("wrong cost");
return {n,maxQ,maxB,best,bestLo,bestHi,end,anchors:anchors[end],gapReads:selected.length,path:path.slice(0,15),last:path.slice(-8),selected:selected.slice(0,25)};
})();
if(result.best!==136||result.anchors!==41||result.gapReads!==95||
   result.bestLo!==41||result.bestHi!==112)throw Error("mixed replay");
console.log(result);
```

## Archive connections

- [Fivefold boundary guards](https://github.com/eliottcassidy2000/math/blob/c2ce0d59e63dbc1f5dc16960154522464d8b441f/05-knowledge/results/fivefold_boundary_20261018g.md): an exact circulation lift preserves a total, not arbitrary energy. Here an exact anchor total likewise does not resolve the internal distribution until the caps are supplied.
- [The tournament matrix atlas](https://github.com/eliottcassidy2000/math/blob/c2ce0d59e63dbc1f5dc16960154522464d8b441f/04-computation/tournament_matrix_expansion_atlas_codex_s212.py): the Schur–Horn example distinguishes an aggregate observation from its required sidecar. The individual q_i readings serve that sidecar role for a cheap anchor block.
- [The flux bookkeeping study](https://github.com/eliottcassidy2000/math/blob/c2ce0d59e63dbc1f5dc16960154522464d8b441f/05-knowledge/results/session39_signed_phases_and_prime_cylinders_20261023/flux/FLUX_TWISTS_AND_TOURNAMENTS.md) and the current [Rule 30 moving-corner identity](https://github.com/eliottcassidy2000/math/blob/e938a378702dd2dd7b3d307be7fbb705df8344d5/research/rule30-moving-wing-boundary-exact-corner-flux.md) both warn against moving a cut without changing the terms it sweeps. In the anchor problem the exact swept term is the nonnegative excess mass of the added or removed source sites; it is not a Rule 30 interior-parity estimate.
