# Coupled prime reflections: exact Smith cost and a late-width tradeoff

The [independent and grouped sign formula](https://github.com/eliottcassidy2000/math/blob/0177d6c638342425c34e1825d1524d3ddb47eb06/research/gilbreath-width45-integral-reflection-gluing-vs-petersen.md) computes the cost of splitting reflection sectors. The [late-global-sign result](https://github.com/eliottcassidy2000/math/blob/3a6dd06303609cb0251fc6daef7cdaadfd1033bf/research/gilbreath-wheel-integral-width45-and-late-shared-sign55.md) computes the state dimension if the final query can ask for either global sign. These measure different costs. Here a sign bank can be any binary linear subspace, not only a partition of the primes.

**Result on the marked 255255 wheel.** Keep the global sign and choose three independent effective reflection directions. If the only goal is the smallest integral sector-gluing index, add the individual signs at 5 and 7; the index is 2^27465. That bank needs at least 75 intermediate coordinates if the query comes at the end. If the width must stay at the sharp global-sign budget of 55, the best choice instead adds the signs at 5 and 11. Its index is 2^28449. Thus the memory constraint costs **984 additional powers of two** in the sector index. An index and a dimension are not interchangeable and neither is a prime-count estimate.

## Arbitrary dependent reflection directions

Let G be a subspace of the F2 register of prime reflections. Put m_p=(p−3)/2 and write each local residue lattice as m_p swap blocks plus one negative line. For a choice J of the primes using a swap block, let r_J be the dimension of the restriction of G to J. In the tensor-basis block, that restriction acts by translations on F2^J, with 2^(|J|−r_J) orbits of size 2^r_J. Each orbit is a regular representation up to an overall sign twist, which changes eigencharacter names, not Smith factors. Its joint eigenlattice comes from H^⊗r_J, H the two-by-two sum-and-difference matrix, so it has factors 2^j with multiplicity binomial(r_J,j).

Consequently the complete Smith generating polynomial (coefficient of x^j counts factors 2^j, including j=0) is
`Σ_J [Π_(p∈J) m_p] · 2^(|J|−r_J) · (1+x)^r_J`.
It recovers the simultaneous and independent formulas as endpoints. The prime 3 has m_3=0, so its sign line can change a scalar sign but not any index or shared-read width; throughout the census “effective” refers to the five remaining axes 5,7,11,13,17.

The log₂ index is D/2 times the expected rank of a random test subset J, where D=Π(p−2), and primes independently enter J with probabilities (p−3)/(p−2). This follows by differentiating at x=1. Without the requirement to retain the global sign, a d-dimensional code is minimized exactly by selecting the d lowest-probability coordinate reflections: a basis of d independent coordinate functionals contributes its selected subset to every rank; any further nonzero functional makes the inequality strict on a singleton test. With the global sign required, we checked the 51 subspaces containing the all-ones effective mask. In dimensions 1 through 5 their least index exponents are 11137,18561,27465,37305,46755. At dimension 3 the two least values are unique: 27465 for the extra axes {5,7}, and 28449 for {5,11}.

## Why the least-index bank cannot keep width 55

For a prefix P, let F_P flatten the centered cut with its P indices on the row side. The shared-state width at that cut is the rank of the union of the column spaces of R_(g|P)F_P for g in the requested sign bank. Reflections on the suffix are invertible on column coordinates and do not enlarge that union. This computes the required width by the ordinary exact successive rank-factorization criterion, not by counting how many possible queries there are.

For the extra axes {5,7}, the modular replay gives rank at least 75 at **all ten splits after three effective reads**. Thus every order over Q or R must have width at least 75. The replay does not assert that 75 is attained. For the extra axes {5,11}, use order 3,7,13,17,5,11. Until reading 5, the extra two signs are entirely on the suffix and the [known width-55 global bank](https://github.com/eliottcassidy2000/math/blob/3a6dd06303609cb0251fc6daef7cdaadfd1033bf/research/gilbreath-wheel-integral-width45-and-late-shared-sign55.md) applies unchanged. After reading 5 there are at most four different prefix column spaces, each of dimension at most 9, so the extra requirement is ≤36. The final output of eight queries needs at most eight coordinates. Width 55 is attained, and cannot be beaten as the query set includes the late global sign. Thus the second-smallest index exponent is exactly the constrained optimum. The two kinds of cost concern representation of the mark; they do not constrain which prime residues actually occur in the slab.

## Replay (no dependencies)

```js
const codes=()=>{
const m=[1,2,4,5,7], primes=[5,7,11,13,17], TWO=2**32;
const key=a=>a.reduce((v,x)=>v+(2**x),0);const pop=x=>x.toString(2).replaceAll('0','').length;
const groups=new Map([[1,[0]]]),todo=[[0]];
for(let i=0;i<todo.length;i++)for(let x=1;x<32;x++)if(!todo[i].includes(x)){
 const H=[...todo[i],...todo[i].map(y=>y^x)].sort((a,b)=>a-b),k=key(H);
 if(!groups.has(k)){groups.set(k,H);todo.push(H);}
}
const choose=(r,j)=>j===0?1:choose(r-1,j-1)*r/j;
function score(G){const ans=[0,0,0,0,0,0];for(let J=0;J<32;J++){
 const r=Math.log2(new Set(G.map(x=>x&J)).size), s=pop(J);
 let a=2**(s-r);for(let i=0;i<5;i++)if(J>>i&1)a*=m[i];
 for(let j=0;j<=r;j++)ans[j]+=a*choose(r,j);
 }
 return {a:ans,w:ans.reduce((n,k,j)=>n+k*j,0)};}
const out=[];
for(let d=0;d<=5;d++){
 const set=todo.filter(g=>g.length===2**d),allow=set.filter(g=>g.includes(31));
 const get=H=>{const v=H.map(g=>[g,score(g)]);if(!v.length)return null;const min=Math.min(...v.map(x=>x[1].w)),max=Math.max(...v.map(x=>x[1].w));return {count:v.length,min,max,minBank:v.filter(x=>x[1].w===min),maxCount:v.filter(x=>x[1].w===max).length,maxBank:v.filter(x=>x[1].w===max).slice(0,2)};};
 out.push({d,any:get(set),global:get(allow)});
}
return out;
};
const widths=(G,cap=61)=>{
const ps=[5,7,11,13,17],D=[4,6,10,12,16],E=[3,5,9,11,15],N=92160,P=65521,W=255255,d=[2,...D],a=new Int32Array(N);
const mod=x=>((x%P)+P)%P;
const inv=x=>{let y=1,k=P-2;while(k){if(k&1)y=y*x%P;x=x*x%P;k>>=1;}return y;};
for(let u=0;u<W;u++){let k=0;for(const p of [3,...ps]){const v=u%p;if(!v){k=-1;break;}k=k*(p-1)+v-1;}if(k>=0)a[k]=+((u-5141+W)%W>=127627);}
let stride=N;for(const b of d){stride/=b;for(let i=0;i<N;i+=stride*b)for(let j=0;j<stride;j++){let s=0;for(let k=0;k<b;k++)s+=a[i+j+k*stride];for(let k=0;k<b;k++){const h=i+j+k*stride;a[h]=mod(b*a[h]-s);}}}
const idx=new Int32Array(22275), coords=[];
for(let j=0;j<22275;j++){let k=j,x=0;const vs=new Array(5);for(let i=4;i>=0;i--){vs[i]=k%E[i];k=(k-vs[i])/E[i];}
for(let i=0;i<5;i++)x=x*D[i]+vs[i];idx[j]=x;coords.push(vs);}
const gp=G.map(mask=>Int32Array.from(coords,vs=>{let x=0;for(let i=0;i<5;i++)x=x*D[i]+((mask>>i&1)?D[i]-1-vs[i]:vs[i]);return a[x];}));
const out=Array(32).fill(0);
for(let mask=1;mask<31;mask++){
 const nr=E.reduce((s,e,i)=>mask>>i&1?s*e:s,1),nc=22275/nr;
 const ng=[...new Map(G.map((g,i)=>[g&mask,i])).values()];
 const n=Math.min(nr,nc*ng.length),m=Math.max(nr,nc*ng.length),tr=n!==nr;
 const B=Array.from({length:n},()=>new Int32Array(m));
 for(let j=0;j<coords.length;j++){
  const vs=coords[j];let x=0,y=0;
  for(let i=0;i<5;i++){if(mask>>i&1)x=x*E[i]+vs[i];else y=y*E[i]+vs[i];}
  for(let g=0;g<ng.length;g++){const z=y+g*nc;B[tr?z:x][tr?x:z]=gp[ng[g]][j];}
 }
 let k=0;for(let j=0;j<m&&k<n&&k<cap;j++){
  let p=k;while(p<n&&!B[p][j])p++;if(p===n)continue;
  [B[k],B[p]]=[B[p],B[k]];const v=inv(B[k][j]);for(let r=k+1;r<n;r++)if(B[r][j]){const z=B[r][j]*v%P;for(let t=j;t<m;t++)B[r][t]=mod(B[r][t]-z*B[k][t]);}k++;
 }
 out[mask]=k;
}
function perm(left,ord=[],s=0,w=0){
 if(!left.length)return [[w,ord]];
 return left.flatMap(i=>{const t=s|(1<<i);return perm(left.filter(x=>x!==i),[...ord,ps[i]],t,Math.max(w,out[t]));});
}
const all=perm([0,1,2,3,4]), low=Math.min(...all.map(x=>x[0]));
return {G,low,minOrders:all.filter(o=>o[0]===low),out};
};
const require=x=>{if(!x)throw Error('certificate failed')};
const c=codes();
require(c.reduce((s,r)=>s+(r.global?.count??0),0)===51);
require(c.slice(1).map(x=>x.global.min).join()==='11137,18561,27465,37305,46755');
const r=c[3].global;
require(r.minBank.length===1&&r.minBank[0][0].join()==='0,1,2,3,28,29,30,31');
// The source shifts the ranking above to the lowest two exponents:
const sortedCodes=(()=>{
const m=[1,2,4,5,7], primes=[5,7,11,13,17], TWO=2**32;
const key=a=>a.reduce((v,x)=>v+(2**x),0);const pop=x=>x.toString(2).replaceAll('0','').length;
const groups=new Map([[1,[0]]]),todo=[[0]];
for(let i=0;i<todo.length;i++)for(let x=1;x<32;x++)if(!todo[i].includes(x)){
 const H=[...todo[i],...todo[i].map(y=>y^x)].sort((a,b)=>a-b),k=key(H);
 if(!groups.has(k)){groups.set(k,H);todo.push(H);}
}
const choose=(r,j)=>j===0?1:choose(r-1,j-1)*r/j;
function score(G){const ans=[0,0,0,0,0,0];for(let J=0;J<32;J++){
 const r=Math.log2(new Set(G.map(x=>x&J)).size), s=pop(J);
 let a=2**(s-r);for(let i=0;i<5;i++)if(J>>i&1)a*=m[i];
 for(let j=0;j<=r;j++)ans[j]+=a*choose(r,j);
 }
 return {a:ans,w:ans.reduce((n,k,j)=>n+k*j,0)};}
const out=[];
for(let d=0;d<=5;d++){
 const set=todo.filter(g=>g.length===2**d),allow=set.filter(g=>g.includes(31));
 const get=H=>{const v=H.map(g=>[g,score(g)]);if(!v.length)return null;const min=Math.min(...v.map(x=>x[1].w)),max=Math.max(...v.map(x=>x[1].w));return {count:v.length,min,max,minBank:v.filter(x=>x[1].w===min),maxCount:v.filter(x=>x[1].w===max).length,maxBank:v.sort((a,b)=>a[1].w-b[1].w).slice(0,3)};};
 out.push({d,any:get(set),global:get(allow)});
}
return out;
})();
const near=sortedCodes[3].global.maxBank;
require(near[1][0].join()==='0,1,4,5,26,27,30,31'&&near[1][1].w===28449&&near[2][1].w>28449);
const b=widths(r.minBank[0][0],75);
for(const mask of [7,11,13,14,19,21,22,25,26,28])require(b.out[mask]===75);
```

Three archived comparisons: [the modular lonely-runner extinction audit](https://github.com/eliottcassidy2000/math/blob/b5d5882439a3dbae84f38c1771bf56b8edce2b53/04-computation/lrc14_extinction_analysis_kps_S128c91.py) separates a global threshold from distinctions by residue class; [Rule 30's odometer regrading](https://github.com/eliottcassidy2000/math/blob/c44f1be09146f3f1d1cd20ef13596e215171fa93/01-canon/theorems/THM-3503-rule30-odometer-ultrametric-regrading-and-orbit-closure-dimensions.md) distinguishes the number of retained binary innovations from their positions; and [the soft Weyl component bound](https://github.com/eliottcassidy2000/math/blob/14ee85f0f2d5ca9c30d0eab84d833fd6c4260e24/01-canon/theorems/THM-1037-soft-weyl-bound-proves-the-position-lemma-for-nonfragmented-cores-deathstar-S56.md) separates a coarse count of boundary pieces from the geometry needed for a sharper inequality. Here the exact invariant is the projected rank on each subset of named signs, not a count of signs alone.
