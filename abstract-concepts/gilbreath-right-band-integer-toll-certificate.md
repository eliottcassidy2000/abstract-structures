# A one-sided integer toll for the last 65 Gilbreath origins

**Finite consecutive-prime certificate.** In every one of the first one million half-gap prefixes starting at 3 (through prime 15,485,917), a height above 1 at its left-wall apex could not have originated at any of its last 65 gaps. If a prefix has fewer than 65 gaps, all its origins are included. This checks 64,997,920 origin/prefix pairs, not the other possible origins. Up to 140 shallow steps suffice, even for a gap at the very end of its prefix with no right collar available.

Start with the [endpoint-aware stacked cuts](https://github.com/eliottcassidy2000/abstract-structures/blob/d52ae854a93c38c9cbbc34da9bc162240e286cea/abstract-concepts/gilbreath-endpoint-aware-stacked-cuts.md), their [one-sided cut lens](https://github.com/eliottcassidy2000/math/blob/2c3f37518d2e36daa9cfde50f848eda05fdf5e98/research/hardy_gilbreath_one_sided_cut_lens_terminal_origins_20261214.md), and [exact sibling-cost distance](https://github.com/eliottcassidy2000/math/blob/21a89b44234d7a7cfd6bbd9c045760f2930643d5/research/weil_gilbreath_saturated_spine_distance_and_rib_bypass_20261214.md). The state here prices a short common segment across many possible destinations, using true integer cells, unlike the [residue-only model](gilbreath-residue-only-origin-popcount-obstruction.md). It is complementary to an [exact hot forest](https://github.com/eliottcassidy2000/math/blob/deed8da8fa3749c5ccc99f135d5a49d6a13c9785/research/gilbreath_sparse_hot_provenance_forest_20261214.md), not a new record for checking Gilbreath itself.

## The small staircase near an origin

Let h(l,r) be the exact cell on the interval [l,r]. A positive apex has a unique larger-parent spine until its singleton, and the skipped sibling heights sum to the singleton height minus the apex. Reverse that spine, so it starts at {j} and adds one endpoint per step. Any path to [0,j+s] can add the right endpoint at most s times.

Write C(d,q) for the cheapest d-step path from j using exactly q right extensions, where l=j−d+q and r=j+q. Start with C(0,0)=0 and other states infinite. The two predecessors give
```
C(d,q)=min(C(d−1,q)+h(l,r−1), C(d−1,q−1)+h(l+1,r)).
```
The first term grows left and the second grows right. A missing interval, predecessor or out-of-range q has infinite cost. The prices are exact skipped siblings, not the selected parent heights. Any actual spine ending at [0,j+s] pays at least min_{q≤s} C(d,q) in its first d forward steps (for d≤j+s). So if that minimum reaches h(j,j)−1, this origin cannot give a height above 1. It is safe to minimize over paths that are not actual larger-parent spines; doing so can only lower the toll.

For each j, one short DP screens all offsets s=0,...,64 by a prefix minimum. It needs only the first 140 sibling rows, not the deep cells it constrains. The hardest origin, 15,203,977 to 15,204,131, has half-gap 77. Its 139-step minimum is 75 and its 140-step minimum is 76, for all 65 offsets. Thus 140 is sharp in this uniform-depth test on this input. An independent exhaustive-path oracle agreed with the interval recurrence on 21,600 seed/prefix pairs from small tapes.

The result remains finite. The [fixed-origin expiration proof](https://github.com/eliottcassidy2000/math/blob/8b9fa5aa4d1c6bc75cdd96eef3f1e0b5f99c75b7/research/gilbreath_prime_origins_all_finite_budgets_expire_20261214.md) gives a qualitatively different all-depth result for fixed seeds. Neither result excludes moving origins outside the certified band on the infinite prime tape.

## Exact replay (JavaScript)
```js
function audit(N=1000000,W=12,K=192,P=15500000){
 const q=new Uint8Array(P+1),p=[];
 for(let i=2;i*i<=P;i++)if(!q[i])for(let j=i*i;j<=P;j+=i)q[j]=1;
 for(let i=3;i<=P&&p.length<=N;i+=2)if(!q[i])p.push(i);
 if(p.length!==N+1)throw Error("increase prime limit");
 const g=Uint16Array.from(p.slice(1),(x,i)=>(x-p[i])/2);
 const counts=new Uint32Array(W+1),deep=new Uint32Array(W+1), maximum=new Uint16Array(W+1);
 const exceptions=Array.from({length:W+1},()=>[]), witness=Array(W+1).fill(null);
 for(let B=0;B<N;B+=8192){
  const L=Math.max(0,B-K),R=Math.min(N,B+8192+W);
  const rows=[g.slice(L,R)];
  for(let k=1;k<=K-1;k++){const old=rows.at(-1),row=new Uint16Array(old.length-1);for(let i=0;i<row.length;i++)row[i]=Math.abs(old[i+1]-old[i]);rows.push(row);}
  for(let j=B;j<Math.min(N,B+8192);j++){
   const w=Math.min(W,N-1-j),A=g[j],target=A-1;let f=new Int16Array(w+1),n=new Int16Array(w+1); f.fill(30000);f[0]=0;
   let depths=new Uint16Array(w+1),res=new Uint16Array(w+1);res.fill(Math.max(0,A));
   if(target<=0){for(let s=0;s<=w;s++)depths[s]=1;}
   else for(let d=1;d<=Math.min(K,j+w);d++){
    n.fill(30000);
    for(let h=Math.max(0,d-j);h<=Math.min(d,w);h++){
     const l=j-d+h-L;
     let v=f[h]+rows[d-1][l];
     if(h) v=Math.min(v,f[h-1]+rows[d-1][l+1]);
     n[h]=v;
    }
    [f,n]=[n,f];
    let m=30000,done=true;
    for(let s=0;s<=w;s++){m=Math.min(m,f[s]);if(d<=j+s){res[s]=Math.max(0,A-m);if(m>=target&&!depths[s])depths[s]=d;}if(!depths[s]&&d<j+s)done=false;}
    if(done)break;
   }
   for(let s=0;s<=w;s++){
    if(depths[s]){counts[s]++;if(depths[s]>deep[s]){deep[s]=depths[s];witness[s]=[j,p[j],p[j+1],A];}}
    else if(exceptions[s].length<22)exceptions[s].push([j,p[j],p[j+1],A,res[s]]);
    maximum[s]=Math.max(maximum[s],depths[s]?1:res[s]);
   }
  }
 }
 return {N,W,K,last:p.at(-1),counts:[...counts],deep:[...deep],max:[...maximum],witness,exceptions};
}
const z=audit(1000000,64,160);
if(z.last!==15485917||z.counts.some((n,s)=>n!==1000000-s)||
   z.deep.some(d=>d!==140)||z.max.some(a=>a!==1)||z.exceptions.some(e=>e.length))
   throw Error("right-band result");
console.log(z.deep[0],z.witness[0],z.counts.reduce((a,b)=>a+b));
```
