# Seven renewals certify 191 capped appends at the prime-2 wall

The [158-append guard](https://github.com/eliottcassidy2000/math/blob/c2ddf80c223a4c1ab27529828ffc0556bdd9687e/research/gilbreath-binary-guard-nondyadic-parity-code-158.md) reads the parity code once after a first batch. There is no need to wait for the end of the old edge to use that code. Read it on prefixes, and hand the next cohort an earlier certified cooling depth. On the actual right edge at prime 299,903, this gives **191** ordered appends, for every choice of appended half-gaps in [0,64].

## Exact prefix reserve

Let B be the original length-n edge and suppose that for every sequence of capped inputs the first k new edges are all binary at depth t, where t≤n. Past that time the XOR recurrence yields Δ^k y=B for the kth edge y, with i in [t,n) and Δ=1+E. The rule also makes all these edges binary on the final triangular continuation beyond n. For k=0 use y=B.

Put m equal to the smallest power of two at least k (m=1 at k=0). Fix a particular solution of the inhomogeneous difference equation by setting the first k bits to zero. Every other solution differs by a periodic word z of period m, because Δ^m=1+E^m. The converse holds provided Δ^k z vanishes on the first m−k positions of the period: on the next k positions it is forced to vanish by the degree-(m−k) recurrence obtained from Δ^(m−k)(Δ^k z)=0. Equivalently, the m−k checks have rank m−k, since their rightmost variables have distinct positions k,…,m−1. This matches the k freely chosen initial bits of a homogeneous solution.

To minimize the number of ones of y on any prefix [t,x), record its particular-solution ones u_a and length ℓ_a in residue lane a modulo m. Keeping a lane costs u_a; flipping it costs ℓ_a−u_a. An exact min-plus table stores the cheapest cost for every syndrome in the m−k bits above, keeping only zero syndrome after the last lane. All seed choices are attainable in the capped integer model: modulo 2 the k-strip has unit-triangular state update, so each depth-t parity vector is attainable even by initial heights 1 and 2, and the first k bits of the last edge are its invertible triangular Pascal read. Even without attainability the computed minimum would be a valid lower bound.

## Renewal in the interior

If the minimum pulse count on [t,x) exceeds the [width-r cooling price](https://github.com/eliottcassidy2000/abstract-structures/blob/42775245446f16504d6c437736c22f51982e1e0c/abstract-concepts/gilbreath-shared-binary-suffix-many-capped-appends.md), then the next r edges are binary at depth x. The older k edges stay binary there as well. Now replace (k,t) by (k+r,x), using the *same original B* for the next read. This retains the ordering of every wall check. For fixed k, an earlier certified cooling depth dominates a later one: it gives a longer prefix, and each actual trajectory has at least as many ones on the longer prefix, so its universal minimum also cannot decrease. This permits a shortest-arrival dynamic program on cumulative batch widths. The replay limits the search to sizes within seven of a power of two (or exactly a power); that restriction is for efficiency and makes no optimality claim.

| cumulative new edges already cool | 0 | 7 | 14 | 29 | 32 | 63 | 121 | 128 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| cooling depth | 8 | 567 | 1172 | 2516 | 2868 | 6098 | 14049 | 14834 |

At depth 14834 the last of the 128 new edges has at least **5127** ones through its own endpoint, enough for a final 63 new edges. Thus all 191 apices are binary, not just the final one. No fixed cap is asserted for all later prime gaps, and repeated certificates from fresh genuine prefixes are not an infinite renewal theorem.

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
  const mask=[];for(let a=0;a<m;a++){let q=0;for(let j=0;j<s;j++)if(a>=j&&a-j<=k&&((a-j)&k)===a-j)q|=1<<j;mask.push(q);}
  const u=new Int32Array(1<<s),v=u.slice(); 
  const ans=new Map();
  return x=>{
   if(ans.has(x))return ans.get(x);
   let d=u,e=v;d.fill(1e9);d[0]=0;
   for(let a=0;a<m;a++){
    const l=Math.max(0,Math.floor((x-t-1-a)/m)+1),p=l?lane[a+(l-1)*m]:0;
    for(let z=0;z<d.length;z++)e[z]=Math.min(d[z]+p,d[z^mask[a]]+l-p);
    [d,e]=[e,d];
   }
   ans.set(x,d[0]);return d[0];
  };
 }
 const allowed=[0];
 for(let k=1;k<=K;k++)if(2**Math.ceil(Math.log2(k))-k<=7)allowed.push(k);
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
const R=stages(real(299903));
const w=R.out[0];
if(R.n!==25987 || w.total!==191 || w.left!==5127 ||
 JSON.stringify(w.path)!=='[0,7,14,29,32,63,121,128]') throw Error("191 replay");
console.log(w);
```

Archive lenses: [the Erdős 600 cycle-rank syndrome selector](https://github.com/eliottcassidy2000/math/blob/c3aa913602eaad5e8ec657eb0b94049e8d54a087/research/erdos600-catalan-cycle-rank-syndrome-selector.md) suggests carrying only independent closure checks; [the tournament Golay dodecad on two growing chains](https://github.com/eliottcassidy2000/math/blob/c3aa913602eaad5e8ec657eb0b94049e8d54a087/05-knowledge/results/chanpak_h23_golay_chains_20261124/DODECAD-CHAIN.md) suggests preserving named physical lanes instead of their unweighted cardinality; and [the Petersen physical Hamilton and Pascal register comparison](https://github.com/eliottcassidy2000/math/blob/c3aa913602eaad5e8ec657eb0b94049e8d54a087/research/fermat_petersen_physical_hamilton_shadow_and_pascal_registers_20261213.md) suggests retaining the time and phase marks instead of equating clocks solely by their lengths.
