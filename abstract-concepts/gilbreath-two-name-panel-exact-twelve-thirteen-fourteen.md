# Exact two-name inverse optima at sizes 12, 13 and 14

Use the same fixed-depth model, deletion probability 0<p<1, and sup-norm moment errors as [the exact formula for n≥15](https://github.com/eliottcassidy2000/abstract-structures/blob/1b90ed27df215e7243421566f832285b412b762d/abstract-concepts/gilbreath-two-name-panels-sharp-uniform-size-nineteen.md). Set H=n²−(1+2p)n+2p+p². The optimum, multiplied by p², is:
```
n=12 : H−4
n=13 : H+max(−4, −12+12p−p²)
n=14 : H+2p−2 .
```
At size 13 the worst row switches from the opposite triangle edge to the center bridge at p=6−sqrt(28). This completes the uniform-in-p formulas for all n≥12, not the smaller boards.

## A lower bound that puts the root on the cycle

If the missing singleton r is off-cycle, choose the bridge above it, so its inverse incidence row has α_r=q=±1. Write A,B,C for the numbers of equal, opposite and zero α-values relative to q; C≥1 and A+B+C=n. Use the [exact inverse coefficient formulas](https://github.com/eliottcassidy2000/abstract-structures/blob/6e33f1c3aab3def802728f3a39d2fca32d2273ff/abstract-concepts/gilbreath-two-name-panel-optimal-quadratic-conditioning.md). In units of p² the empty-panel absolute coefficient is at least n²−6n−1, using |sum α|≤n. The singleton absolute sum is at least `(n−3)(2B+C)−(n−1)`. The pair absolute sum is exactly `A²+B²+C(A+B)−A−B−1`. Adding, then substituting C=n−A−B, gives
```
total ≥ 2n²−10n−1 + 2A + 2B(n−A−2) ≥ 2n²−10n−1 .
```
The last product is nonnegative: if B≥1 then n−A=B+C≥2, and if B=0 it vanishes. This already exceeds H for n≥12.

## Comparison in the root triangle

The [positive nonincident cycle row](https://github.com/eliottcassidy2000/math/blob/fc9ef6c57b65caf73b23bff9be874c5ff9dfb025/research/hadamard-gilbreath-two-name-panels-exact-global-even-depth-stars.md) excludes cycles of length five or more from any solution strictly below H. The triangle argument then leaves at most one odd-depth vertex in the root-attached trees.

If there is no root tree and the norm is below H, there must be c=3,4,5 vertices outside the root component: c=0 allows at most 11 vertices as shown in the previous threshold proof. The negative row forces no even-depth attachments at the other two vertices, so their attachments are just direct leaves. Each side has at most three leaves (otherwise a positive edge costs above H). At n=12 the negative row's excess is c−6≥−3, so cannot beat H−4. At n=13 or 14, c=3 allows too few names. Whenever c=4 or 5 is feasible, one nonroot triangle vertex has three leaves; the relevant positive row has excess at least c−6+2p, which is above the displayed optima (at n=14 only c=5 is possible).

If there is one root tree then it is one center with t leaves. There are no other components, and at the nonroot triangle vertices there are A,B direct leaves, each at most three. The opposite edge has excess −4. When A or B is three, the worst incident edge has excess 2p−2; otherwise both incident edges have excess at most −6+2p. The bridge excess is increasing in t=n−4−A−B. Hence only two choices are needed: A=B=2, which minimizes the bridge in the latter case, or A=B=3 (or any asymmetric split with the same incident cost, which cannot improve the bridge). For n=12,13 the first choice wins, with bridge excess −20+12p−p² or −12+12p−p² respectively. The second cannot win since it costs at least 2p−2. At n=14, A=B=2 already pays bridge excess −2+12p−p²>2p−2, and A=B=3 attains 2p−2. The remaining read-pair and leaf rows are smaller by the usual coefficient formulas.

```js
function graphNorm(n,C,root=0,p=.5){
 const E=C.flatMap((a,i)=>a.map(j=>[i,j]).filter(([i,j])=>i<j));
 let M=[];
 for(const [u,v] of E){
  let alpha=Array(n).fill(0),seen=Array(n).fill(false);
  function go(i,a){if(seen[i])return;seen[i]=true;alpha[i]=a;for(const j of C[i]){if(i===u&&j===v||i===v&&j===u)continue;go(j,-a);}}
  go(u,1);
  if(seen[v])alpha=alpha.map(x=>x/2);else{
   // For a bridge, push the support to the side not containing a cycle.
   const cyc=(S)=>S.reduce((s,x,i)=>s+(x?C[i].filter(j=>S[j]).length-2:0),0)===0;
   if(cyc(seen)){alpha.fill(0);seen.fill(false);go(v,1);}
  }
  const T=alpha.reduce((a,b)=>a+b,0),q=alpha[root];
  const g=(n-2)*q+T-Number(root===u||root===v);let abs=Math.abs(1-(n-1-p)*T+(2*p*p-n*p)*q+(n-2*p)*g);
  for(let i=0;i<n;i++)if(i!==root)abs+=Math.abs((n-2-p)*alpha[i]+T+p*q-Number(i===u||i===v)-g);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)abs+=Math.abs(alpha[i]+alpha[j]);
  if(E.some(([i,j])=>alpha[i]+alpha[j]!==Number(i===u&&j===v)))throw Error("bad row");
  M.push({e:[u,v],alpha,T,q,norm:(abs-1)/(p*p)});
 }
 return {max:Math.max(4/(p*p),...M.map(x=>x.norm)),M};
}
function make(parts){
 let n=parts.reduce((s,a)=>s+a[0],0),C=Array.from({length:n},()=>[]),i=0;
 const add=(i,j)=>{C[i].push(j);C[j].push(i)};
 for(const [N,l,links] of parts){for(let j=0;j<l;j++)add(i+j,i+(j+1)%l);for(let j=l;j<N;j++)add(i+j,i+links[j-l]);i+=N;}
 return C;
}
for(const n of [12,13,14])for(const p of [.001,.05,.125,.2,.5,.75,.875,.99,.999]){
 const a=n===14?3:2,t=n-4-2*a;
 const C=make([[n,3,[0,...Array(t).fill(3),...Array(a).fill(1),...Array(a).fill(2)]]]);
 const H=n*n-(1+2*p)*n+2*p+p*p;
 const ans=H+(n===12?-4:n===13?Math.max(-4,-12+12*p-p*p):2*p-2);
 if(Math.abs(graphNorm(n,C,0,p).max*p*p-ans)>1e-7)throw Error(JSON.stringify({n,p,ans}));
}
```
