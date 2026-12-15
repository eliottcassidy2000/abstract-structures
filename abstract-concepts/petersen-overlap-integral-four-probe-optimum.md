# Four probes recover the integral Petersen algebra, and four are necessary

The previous [prime-specific bank](https://github.com/eliottcassidy2000/abstract-structures/blob/3816957000ad03c2b830e7cd2328040307f2433d/abstract-concepts/petersen-overlap-two-probe-prime-bank.md) used one probe chosen from two at every p≥7, but all single probes fail at p=2,3,5. The exact minimal generator counts are **2,3,4** at these three primes. More strongly, one four-element bank generates the full relation ring over **ℤ**, recovering every reduction without changing weights. Four is optimal even if arbitrary integral linear combinations are allowed.

## Integral bank

Use A₁,A₂,A₄,A₅, with I free. Modulo their known linear span, the only missing coordinates are (A₀,A₃). From the [intersection tables](https://github.com/eliottcassidy2000/math/blob/45585856f275f7203ddf9f177be60fb65533ba1e/research/hoffman-singleton-petersen-one-probe-overlap-algebra.md), the products A₄², A₁A₄, A₅² project to (0,1), (5,1), (2,8). Subtract known coordinates, then subtract the appropriate multiple of A₃ (already supplied by the first product). The remaining coefficients of A₀ are 5 and 2; 5−2·2=1. Thus integer combinations of products of length at most two recover every relation. No division, changing coefficients by prime, or spectral eigenvalue separation is needed.

## Intrinsic lower bounds

In characteristic p write J for the nilradical. The p-power iterated until p^a≥7 kills J in this seven-dimensional algebra; the replay verifies that its image is a split product of copies of the base field, so the map is a projection. It finds primitive idempotents in that image and computes the dimensions of the local factors and their radical powers by exact finite-field row reduction:

| p | Local factor signatures (dim A, dim J, dim J², dim J³) | Maximum dim J/J² |
|---|---|---:|
|2|(3,2,0,0), (3,2,1,0), (1,0,0,0)|2|
|3|(2,1,0,0), (4,3,0,0), (1,0,0,0)|3|
|5|(6,5,1,0), (1,0,0,0)|4|

Any generating set must span each local J/J² after subtracting its scalar residues. The lower bounds are attained by the preceding integral bank for p=5, by (A₀,A₂,A₄) for p=3, and by (A₁,A₀+A₄) for p=2, verified by multiplying forward from I and taking the resulting span. Thus the reason for the intrinsic failures is not merely a collision of eigenvalues: reduction creates local nilpotent directions that a single operator cannot generate. This is a literal integral version of the [marked Gram finite-bank question](https://github.com/eliottcassidy2000/abstract-structures/blob/c54191b07a5efced36f988c8865a35b3937fbbda/abstract-concepts/marked-gram-pivot-specialization-common-finite-prime-bank.md), not a gluing result across geometric fibers.

In the replay, T is the seven multiplication tables from the linked proof, indexed by intersection sizes 0,…,5,10. The idempotents are tested by multiplication; their factor dimensions sum to seven. The quotient ranks and explicit spanning tests distinguish the exact lower and upper bounds.
```js
function localFactors(T){

function product(a,b,p){return T.map(row=>a.reduce((s,x,i)=>s+x*b.reduce((t,y,j)=>t+y*row[7*i+j],0),0)%p);}
const unit=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>+(i===j)));
function pow(a,n,p){let y=unit[6];while(n){if(n%2)y=product(y,a,p);a=product(a,a,p);n=n>>1;}return y;}
function basis(G,p){const B=Array(7).fill(null);for(let v of G){v=v.slice();for(let j=0;j<7;j++){if(!v[j])continue;if(!B[j]){let d=1;while(d*v[j]%p!==1)d++;B[j]=v.map(x=>x*d%p);break;}let d=v[j];v=v.map((x,i)=>(x-d*B[j][i]+p*p)%p);}}return B.filter(Boolean);}
function scan(p){const power=p**Math.ceil(Math.log(7)/Math.log(p)), U=unit.map(a=>pow(a,power,p)), S=basis(U,p), J=basis(unit.map((a,i)=>a.map((x,j)=>(x-U[i][j]+p)%p)),p);
 const idem=[];for(let k=0;k<p**S.length;k++){let n=k,w=Array(7).fill(0);for(const s of S){w=w.map((v,i)=>(v+(n%p)*s[i])%p);n=(n/p)|0;}if(w.some(Boolean)&&product(w,w,p).every((x,i)=>x===w[i]))idem.push(w);}
 const ids=idem.filter(w=>!idem.some(v=>v!==w&&product(w,v,p).every((x,i)=>x===v[i])));return [p,S.length,ids.map(i=>{const A=basis(unit.map(v=>product(v,i,p)),p),N=basis(J.map(v=>product(v,i,p)),p),N2=basis(N.flatMap(x=>N.map(y=>product(x,y,p))),p),N3=basis(N2.flatMap(x=>N.map(y=>product(x,y,p))),p),N4=basis(N3.flatMap(x=>N.map(y=>product(x,y,p))),p);return [A.length,N.length,N2.length,N3.length,N4.length];})];}
return [2,3,5].map(scan);
}
function generatorRanks(T){

function product(a,b,p){return T.map(row=>a.reduce((s,x,i)=>s+x*b.reduce((t,y,j)=>t+y*row[7*i+j],0),0)%p);}
function size(G,p){const B=[];function insert(v){v=v.slice();for(let j=0;j<7;j++){if(!v[j])continue;if(!B[j]){let d=1;while(d*v[j]%p!==1)d++;B[j]=v.map(x=>x*d%p);pending.push(B[j]);return;}let d=v[j];v=v.map((x,i)=>(x-d*B[j][i]+p*p)%p);}}
const pending=[];insert([0,0,0,0,0,0,1]);for(let i=0;i<pending.length;i++)for(const b of G)insert(product(pending[i],b,p));return pending.length;}

const V=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>+(i===j)));
return [size([V[1],V[0].map((x,i)=>x+V[4][i])],2),size([V[0],V[2],V[4]],3),size([V[1],V[2],V[4],V[5]],5)];
}
```
