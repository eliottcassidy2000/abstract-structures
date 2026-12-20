# The exact two-name panel optimum starts at nineteen, not 128

Use the same fixed-depth two-name panel model as [Hadamard's exact result for n≥128](https://github.com/eliottcassidy2000/math/blob/fc9ef6c57b65caf73b23bff9be874c5ff9dfb025/research/hadamard-gilbreath-two-name-panels-exact-global-even-depth-stars.md), with deletion probability 0<p<1 and sup-norm moment errors. Put `H=n²−(1+2p)n+2p+p²`. Here is the exact inverse norm, **multiplied by p²**, for every n≥15:
```
15 ≤ n ≤ 17 : H + 2p−2
n = 18      : H + min(0, −2+16p−p²)
n ≥ 19      : H.
```
The uniform threshold is **19**, and is sharp: at n=18 the smaller construction wins for p<8−sqrt(62). At half-deletion the formula begins one size earlier, n=18. Hadamard's [concurrent threshold proof](https://github.com/eliottcassidy2000/math/blob/17c2166804aef03d69b5be3f5b240f7160a8a999/research/hadamard-gilbreath-two-name-inverse-exact-threshold-nineteen.md) independently gives 19 and the same 18-name construction. The additional step here is the exact optimum at 18 and at sizes 15–17. No claim is made for smaller sizes or for reconstruction of all inclusion layers.

## Sharpening the root-cycle argument

Use the [inverse row formula](https://github.com/eliottcassidy2000/abstract-structures/blob/6e33f1c3aab3def802728f3a39d2fca32d2273ff/abstract-concepts/gilbreath-two-name-panel-optimal-quadratic-conditioning.md) and Hadamard's three exact cycle costs. The unread graph is a disjoint union of odd unicycles, and r is the missing singleton. Suppose the optimum is strictly less than H. The off-cycle-root bound in the earlier proof, `2n²−15n−8`, already beats H for n≥15, so r is on its cycle.

In an odd cycle of length ≥5 take the edge between the second and third successors of r. Its root sign is positive, it is nonincident to r, and there are at least two opposite signs on the cycle itself. But Hadamard's positive-nonincident cost minus H equals `(b−1)c+b²−3b+2`, which is **nonnegative at every b≥2**, already for a 5-cycle. Thus the root cycle is a triangle.

Write U for the number of odd-depth vertices in the trees attached at r, and c for the number of names outside its connected component. On the edge opposite r, both other triangle vertices and all U of those vertices have opposite sign. The negative-root cost minus H is `(b−1)c+b²−3b−4`; being negative forces b≤3. Consequently U≤1. If U=0 then r has no attached trees. The two positive incident edge costs force b≤5 on each, while the negative edge forces c≤5. Here c is zero or at least three. Let E count even-depth attached vertices at the other two triangle vertices (excluding the triangle vertices), O the odd-depth ones. Then b on the negative edge is 2+E. When E=1, c≤1 hence c=0, and the sum of the two positive-edge bounds gives E+O≤8. When E=0 and c≥3, a positive edge with b=5 would already have excess `2c+2p−2>0`, so both positive edges give b≤4 and O≤6. Thus in either case n≤14. With E=c=0, n≤11. This excludes U=0 in our range.

With U=1, r has exactly one attached tree and it is a star of depth two: all further vertices there are leaves attached to its one center. The negative edge now has b≥3; strict inequality forces b=3, no even-depth attachments at the other vertices, and c≤1 hence c=0. Thus the entire graph is a triangle with one star center plus t leaves on the root side and A,B direct leaves at the two nonroot vertices. Each A,B is at most three and t=n−4−A−B≥n−10.

The center bridge costs `4n−8−2p + t(2n−6−2p)`. At t=n−10 its excess over H is `n²−21n+52+16p−p²`, which is positive for n≥19. This proves the uniform threshold, with the previous two-center construction supplying H.

## The three small rows and the transition

For n=18, t≥9 would already make the center bridge cost exceed H. The only candidate below H is thus t=8 and A=B=3. Its maximum is the center-bridge row, of excess `−2+16p−p²`; the two positive edge rows have excess `2p−2`, the negative edge excess −4, and all leaf and measured-pair rows are smaller. Compare with the two-center construction.

For 15≤n≤17, a candidate below H with A,B≤2 has t≥n−8. Its center-bridge excess is then at least `n²−17n+40+12p−p²>0`. Thus at least one of A,B equals three; its corresponding positive incident edge costs `H+2p−2`. The graph with A=B=3 and t=n−10 attains it: the bridge excess is at most its n=17 value `−16+16p−p²`, which is less than `2p−2`, and all other rows are smaller. The leaf bridge and read-pair costs in these comparisons have the same upper bounds as in the earlier proof.

These are exact synthetic inclusion-moment inverse norms, not prime-distribution claims.

## Replay of the two attaining templates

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
for(let n=15;n<=35;n++)for(const p of [.01,.05,.125,.2,.5,.875,.99]){
 const H=n*n-(1+2*p)*n+2*p+p*p, l=Math.floor((n-5)/2);
 const two=make([[n,3,[0,0,...Array(l).fill(3),...Array(n-5-l).fill(4)]]]);
 const one=make([[n,3,[0,...Array(n-10).fill(3),...Array(3).fill(1),...Array(3).fill(2)]]]);
 const seen=Math.min(graphNorm(n,two,0,p).max,graphNorm(n,one,0,p).max)*p*p;
 const ref=H+(n<=17?2*p-2:n===18?Math.min(0,-2+16*p-p*p):0);
 if(Math.abs(seen-ref)>1e-7)throw Error(JSON.stringify({n,p,seen,ref}));
}
```
