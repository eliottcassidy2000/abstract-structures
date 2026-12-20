# Odd-cycle panel bases halve the leading two-name noise cost

Fix a deletion probability 0<p<1 (survival 1−p). In the [two-name inclusion-moment problem](https://github.com/eliottcassidy2000/math/blob/ede674417f99aa6012f6d2c02081463dcfd311e/research/littlewood-gilbreath-minimum-depth-panels-noise-and-odd-cycle-bases.md), use one empty panel, n−1 singletons and binom(n,2)−n distinct pair panels. Measure errors in sup norm on those panel moments, and in sup norm on recovered two-name moments. Over all invertible designs with that prescribed depth profile the best inverse norm is exactly of leading order
```
n²/p² + O_p(n).
```
Disjoint **triangles of unread pairs**, with one bounded exceptional component for n mod 3, attain the leading constant. The ballot design has leading cost 2n²/p². At half-deletion, a partition into triangles for n divisible by 3 and n≥6 has norm 4n²−4n−31 (not claimed optimal at each finite n). This is a result for the two-name layer, not an optimum for all moments on larger boards or an estimate about actual primes.

## Full inverse for one unread edge

Let G be the graph of unread pairs, U its edge set, and K the read pairs. Write r for the unqueried singleton. To recover an edge e in U, let α_i be its row of the inverse unsigned incidence matrix; equivalently
```
α_i+α_j = 1[{i,j}=e]       for {i,j} in U .
```
Write T=sum α_i, q=α_r, e_i=1[i is an endpoint of e], and g=(n−2)q+T−e_r. Multiply the coefficients of the inverse moment row by p². The coefficient for the empty panel is
```
1−(n−1−p)T+(2p²−np)q+(n−2p)g .
```
For singleton i≠r it is `(n−2−p)α_i+T+pq−e_i−g`, and for read pair ij it is `−(α_i+α_j)`. To derive this, first write the unread edge as the linear combination with α of all vertex incident sums after removing measured edge weights. Then substitute `x_ij=(y_ij+y_empty−y_i−y_j)/p²` and `y_r=(n−2p)y_empty−sum_(i≠r)y_i`. The read-pair absolute coefficient sum is the sum of |α_i+α_j| over all pairs, minus one, using the incidence equation on U.

## The lower bound

Each invertible component of G is an odd unicycle. Choose a cycle edge e of the component containing r. Cutting that cycle edge makes the α values alternate between +1/2 and −1/2 throughout that component; all other values are zero. In particular |q|=1/2. Write a,b,c for the fractions of all names with α_i=q, α_i=−q, and α_i=0. Uniformly over the component geometry, the scaled row's absolute sums are:
* empty panel: n²/2 + O_p(n);
* singleton panels: n²(b+c/2) + O_p(n), since the coefficient simplifies to `(n−2−p)(α_i−q)+e_r−e_i`;
* pair panels: n²(a²+b²+c(a+b))/2 + O(n).

Their sum is `n²[1+b(1−a)]+O_p(n)`, at least n²−O_p(n). This uses a cycle edge in the missing singleton's component, so it applies even if most other components are tiny.

## Matching construction

Partition all but at most five names into triangles; on the remaining four or five use a triangle with one or two leaves. Place the unqueried singleton on a cycle. Every cycle-edge α row has bounded support. If it contains r, then a,b=O(1/n), giving n²+O_p(n) by the preceding row formula. Every other unread edge has q=0 and bounded support (bridge rows live on the tree side); its inverse cost is O_p(n). Measured edges also cost O_p(n), directly from the formula for x_ij with or without the eliminated singleton y_r. This proves the sharp leading constant. The leading factor of two for the ballot basis follows from its explicit finite formula.

The triangle construction at p=1/2 and n≥6 has three types of unread edge, with exact inverse costs: cycle edge incident to r, `4n²−16n+9`; cycle edge opposite r, `4n²−4n−31`; any other triangle edge, `12n−36`. Read edges touching r cost at most 4n+O(1), and substitution (or direct evaluation below) confirms the opposite edge is the worst for every n divisible by 3 with n≥6.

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
for(const n of [6,9,12,15,18,30,60]){
 const C=make(Array.from({length:n/3},()=>[3,3,[]]));
 const x=graphNorm(n,C).max;
 if(x!==4*n*n-4*n-31)throw Error(n);
}
```
