# The 64 Petersen cofiber classes retain a marked group action

**Read first:** the [cyclic-repair cofiber](petersen-cyclic-repair-forgetful-cofiber.md) gives a wedge of 64 three-spheres after forgetting the orientation-existence filter. The [S₄ conflict carrier](https://github.com/eliottcassidy2000/math/commit/61fc18433e36b7903f9919d8fa2b1a23bd2aabcc) names the 24 insertion ports. A count of 64 is not yet a dictionary to either the tournament six-cube or the dual Fano obstruction register.

Fix the deleted triangle in KG(6,2), i.e. a partition into three named letter-pairs. Its full stabilizer W is C₂ wr S₃ of order 48, and W is S₄×C₂: the even within-pair swaps, together with pair permutations, form S₄; simultaneously swapping all three pairs gives a central C₂. Write C for the forgetful cofiber and J for any cyclic subgroup of order three in this S₄. The exact rational representation is
```
H₃(C; Q) ≅ Q[W] ⊕ Q[W/J].
```
This is a rational W-module statement, **not** an integral permutation basis or equivariant wedge decomposition. It gives 48 regular directions and a 16-dimensional coset representation. In the even-swap S₄ factor, each central sign half has dimension 32 and is rationally the regular representation plus the eight cosets of its order-three subgroup. The common multiplicities for (trivial, sign, dimension-two, standard, sign-twisted standard) are (2,2,2,4,4).

## Signed fixed-cell test

Take relative simplicial chains of the page-valid and cyclically orientable insertion complexes. Orient each face by sorted candidate indices. The relative faces have sizes 3,4,5,6 with counts 24,168,96,16. For each group element, ignore moved faces and take the sign of the induced permutation on any face fixed as a set. The alternating trace of these chain actions equals the alternating trace on relative homology. The [known cofiber calculation](petersen-cyclic-repair-forgetful-cofiber.md) has only H₃, so negate the alternating chain trace to get the action on the 64 classes.

| Even-swap factor in S₄ (cycle type) | 1⁴ | 2·1² | 2² | 3·1 | 4 |
|---|---:|---:|---:|---:|---:|
| Central sign unflipped: trace | 64 | 0 | 0 | 4 | 0 |
| Central all-pair flip applied: trace | 0 | 0 | 0 | 0 | 0 |

The regular representation contributes 48 only at the identity. On W/J the identity fixes 16 cosets; an element of order three in the indicated S₄ class fixes 6·2/3=4 cosets (centralizer of order six, two conjugate nonidentity elements in J). Other nonidentity elements fix none. Thus the claimed module has exactly the same character, which determines the semisimple rational representation.

The replay checks all 48 stabilizer permutations. In the cyclic test a face's triangles are variables with two possible phases; two triangles sharing an edge impose one signed equality between phases. A contradictory signed cycle is precisely the failure of cyclic orientability. This keeps the “some orientation” filter separate from frozen-arrow reconfiguration.

```js
const result=(()=>{
const n=15,V=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)V.push((1<<i)|(1<<j));
const E=[],M=[],A=new Uint32Array(n);
const set=(K,u,v)=>{K[u]|=1<<v;K[v]|=1<<u;};
const del=(K,u,v)=>{K[u]&=~(1<<v);K[v]&=~(1<<u);};
for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){if(V[u]&V[v])M.push([u,v]);else{E.push([u,v]);set(A,u,v);}}
const pc=x=>{let j=0;for(;x;x&=x-1)j++;return j;};const c=(K,u,v)=>pc(K[u]&K[v]);

const rm=[[0,9],[0,14],[9,14]];
for(const [u,v] of rm)del(A,u,v);
const keep=E.filter(([u,v])=>A[u]>>v&1),F=M.filter(([u,v])=>c(A,u,v)<=2),validSet=new Set();
function go(i,U){
if(i===F.length){if(keep.some(([u,v])=>!c(A,u,v)))return;for(let k=0;k<F.length;k++)if((U>>k&1)&&!c(A,...F[k]))return;validSet.add(U);return;}
go(i+1,U);const [u,v]=F[i];if(c(A,u,v)>2)return;for(let j=0;j<n;j++)if(((A[u]&A[v])>>j&1)&&(c(A,u,j)>=2||c(A,v,j)>=2))return;
set(A,u,v);go(i+1,U|(1<<i));del(A,u,v);
}go(0,0);
const all=[...validSet],max=all.filter(s=>pc(s)===6);

function oriented(K){
 const T=[],at=new Map;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(K[a]>>b&1)
 for(let c=b+1;c<n;c++)if((K[a]>>c&1)&&(K[b]>>c&1)){
  let t=T.push([])-1;
  for(const [u,v,z] of [[a,b,0],[b,c,0],[a,c,1]]){
   let e=u*n+v,old=at.get(e);
   if(old){const [j,w]=old;T[t].push([j,z^w]);T[j].push([t,z^w]);}
   else at.set(e,[t,z]);
  }
 }
 const bits=Array(T.length).fill(-1);
 for(let i=0;i<T.length;i++)if(bits[i]<0){
  bits[i]=0;const Q=[i];
  for(const u of Q)for(const [v,z] of T[u])if(bits[v]<0){bits[v]=bits[u]^z;Q.push(v);}else if((bits[u]^bits[v])!==z)return false;
 }
 return true;
}
const B=[];
const hist={};
for(const m of all){
 const K=A.slice();for(let j=0;j<F.length;j++)if(m>>j&1)set(K,...F[j]);
 if(!oriented(K)){B.push(m);hist[pc(m)]=(hist[pc(m)]??0)+1;}
}
const marks=[[0,1],[2,3],[4,5]],pairs=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],rgb=[0,3,5,6];
const rn=new Map(F.map(([u,v],i)=>[u*n+v,i]));
const labels=["1111","112","22","13","4"],sz=[1,6,3,8,6];let traces={};
for(const P of pairs)for(let e=0;e<8;e++){
 const a=pc(e)%2,e0=a?e^7:e, f=x=>P.reduce((sum,j,i)=>sum|((((x>>i)&1)^((e0>>i)&1))<<j),0);
 const bits=rgb.map(x=>rgb.indexOf(f(x))),v=new Set,ct=[];
 for(let i=0;i<4;i++)if(!v.has(i)){let k=i,l=0;while(!v.has(k)){v.add(k);l++;k=bits[k];}ct.push(l);}
 const type=ct.sort().join(""), fp=V.map(x=>V.indexOf(marks.flat().reduce((t,_,i)=>t|(((x>>i)&1)<<(2*P[i>>1]+((i&1)^(e>>(i>>1)&1)))),0)));
 const perm=F.map(([x,y])=>rn.get(n*Math.min(fp[x],fp[y])+Math.max(fp[x],fp[y])));
 let S=0;
 for(const mask of B){
  let im=0,list=[];for(let i=0;i<F.length;i++)if(mask>>i&1){im|=1<<perm[i];list.push(perm[i]);}
  if(im!==mask)continue;
  let sign=1;for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++)if(list[i]>list[j])sign=-sign;
  S+=list.length%2?sign:-sign;
 }
 const key=a+":"+type, value=-S;
 if(key in traces&&traces[key]!==value)throw Error("nonconstant character");
 traces[key]=value;
}
const irr=[[1,1,1,1,1],[1,-1,1,1,-1],[2,0,2,-1,0],[3,1,-1,0,-1],[3,-1,-1,0,1]];
const vec=a=>labels.map(l=>traces[a+":"+l]);
const mult=sign=>irr.map(v=>v.reduce((t,c,i)=>t+c*sz[i]*(vec(0)[i]+sign*vec(1)[i])/48,0));
return {hist,traces,multPlus:mult(1),multMinus:mult(-1)};

})();
console.log(result);
```

**Relation to the earlier 64.** The [Farey dual Fano registers](farey-odd-link-parity-two-fano-registers.md) permit a genuine sevenfold action on their address set; W has no element of order seven. The six-bit address coincidence therefore cannot carry the natural full symmetry. The computation does not assert that a rational linear representation of W on homology is a 64-point address system, or that this local host decides Erdős #600.


## The two bad primes do not break the permutation module

The rational character alone does not determine the integral lattice, especially at 2 and 3, the primes dividing |W|. The relative chain model can check those primes directly. Let L=H₃(C;Z). On both reductions L/pL, p=2,3, there is a vector v whose 48 translates and a vector w fixed by J whose 16 distinct translates form a single basis. In particular
```
L/pL ≅ F_p[W] ⊕ F_p[W/J],  p=2,3.
```
This is an actual basis-rank test in the two modules, not an inference from a rational character. The certificate builds Z₃=ker ∂₃ on 168 relative tetrahedra and reduces by B₃=im ∂₄ from the 96 relative five-vertex faces. It then takes a basis of the fixed space for one order-three element and searches there and in the whole quotient for the two orbit representatives. Over F₂ attempt 2 succeeds, and over F₃ attempt 14 succeeds, both with rank 64 and orbit sizes 48 and 16. The J-fixed dimensions are exactly 24 in both reductions.

This also proves **local integral** permutation models at both primes. The rational character gives rank 24 for L^J. This fixed sublattice is saturated (if a nonzero integer times a vector is fixed in a torsion-free lattice, the vector is fixed). Its reduction therefore injects into (L/pL)^J, and equal dimension 24 gives surjectivity. Lift the modular v arbitrarily and the modular w inside the fixed sublattice. Sending one regular generator to v and the distinguished coset generator to w defines a W-equivariant integral map whose determinant is not divisible by p. Localizing at p gives the promised isomorphism. A simultaneous choice with determinant coprime to 6 follows by CRT on the full and fixed lattices. This does not prove an isomorphism over Z: the determinant of a given integral lift might have other prime factors, and no unimodular choice has been certified.

```js
const modCertificate=(()=>{
const n=15,V=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)V.push((1<<i)|(1<<j));
const E=[],M=[],A=new Uint32Array(n);
const set=(K,u,v)=>{K[u]|=1<<v;K[v]|=1<<u;};
const del=(K,u,v)=>{K[u]&=~(1<<v);K[v]&=~(1<<u);};
for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){if(V[u]&V[v])M.push([u,v]);else{E.push([u,v]);set(A,u,v);}}
const pc=x=>{let j=0;for(;x;x&=x-1)j++;return j;};const c=(K,u,v)=>pc(K[u]&K[v]);

const rm=[[0,9],[0,14],[9,14]];
for(const [u,v] of rm)del(A,u,v);
const keep=E.filter(([u,v])=>A[u]>>v&1),F=M.filter(([u,v])=>c(A,u,v)<=2),validSet=new Set();
function go(i,U){
if(i===F.length){if(keep.some(([u,v])=>!c(A,u,v)))return;for(let k=0;k<F.length;k++)if((U>>k&1)&&!c(A,...F[k]))return;validSet.add(U);return;}
go(i+1,U);const [u,v]=F[i];if(c(A,u,v)>2)return;for(let j=0;j<n;j++)if(((A[u]&A[v])>>j&1)&&(c(A,u,j)>=2||c(A,v,j)>=2))return;
set(A,u,v);go(i+1,U|(1<<i));del(A,u,v);
}go(0,0);
const all=[...validSet],max=all.filter(s=>pc(s)===6);

function oriented(K){
 const T=[],at=new Map;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(K[a]>>b&1)
 for(let c=b+1;c<n;c++)if((K[a]>>c&1)&&(K[b]>>c&1)){
  let t=T.push([])-1;
  for(const [u,v,z] of [[a,b,0],[b,c,0],[a,c,1]]){
   let e=u*n+v,old=at.get(e);
   if(old){const [j,w]=old;T[t].push([j,z^w]);T[j].push([t,z^w]);}
   else at.set(e,[t,z]);
  }
 }
 const bits=Array(T.length).fill(-1);
 for(let i=0;i<T.length;i++)if(bits[i]<0){
  bits[i]=0;const Q=[i];
  for(const u of Q)for(const [v,z] of T[u])if(bits[v]<0){bits[v]=bits[u]^z;Q.push(v);}else if((bits[u]^bits[v])!==z)return false;
 }
 return true;
}
const B=[];
const hist={};
for(const m of all){
 const K=A.slice();for(let j=0;j<F.length;j++)if(m>>j&1)set(K,...F[j]);
 if(!oriented(K)){B.push(m);hist[pc(m)]=(hist[pc(m)]??0)+1;}
}

const marks=[[0,1],[2,3],[4,5]],pairs=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],rn=new Map(F.map(([u,v],i)=>[u*n+v,i]));
const Arel=Array.from({length:7},(_,i)=>B.filter(x=>pc(x)===i)), Mrel=Arel.map(A=>new Map(A.map((m,i)=>[m,i])));
function pm(P,e){
 const fp=V.map(x=>V.indexOf(marks.flat().reduce((t,_,i)=>t|(((x>>i)&1)<<(2*P[i>>1]+((i&1)^(e>>(i>>1)&1)))),0)));
 return F.map(([x,y])=>rn.get(n*Math.min(fp[x],fp[y])+Math.max(fp[x],fp[y])));
}
const bits=m=>{let I=[];for(let i=0;i<F.length;i++)if(m>>i&1)I.push(i);return I;};
const signed=(P,m)=>{let b=bits(m).map(i=>P[i]),v=0,s=1;for(let i=0;i<b.length;i++){v|=1<<b[i];for(let j=0;j<i;j++)if(b[j]>b[i])s=-s;}return [v,s];};
const G=pairs.flatMap(P=>Array.from({length:8},(_,e)=>pm(P,e)));
const over={};for(const p of [2,3]){
const red=x=>(x%p+p)%p, dim=Arel[4].length;
function rows(j){let U=Arel[j-1],V=Arel[j],a=U.map(()=>Array(V.length).fill(0));
 for(let q=0;q<V.length;q++)for(const [i,b] of bits(V[q]).entries()){
  const den= Mrel[j-1].get(V[q]^(1<<b));if(den!==undefined)a[den][q]=i%2?p-1:1;
 }return a;}
function elim(a){a=a.map(r=>r.slice());const c=[];let s=0;for(let j=0;j<a[0].length&&s<a.length;j++){
 const pivot=a.findIndex((r,i)=>i>=s&&r[j]);if(pivot<0)continue;[a[s],a[pivot]]=[a[pivot],a[s]];
 const inv=a[s][j]===1?1:p-1;
 for(let b=j;b<a[s].length;b++)a[s][b]=red(a[s][b]*inv);
 for(let i=0;i<a.length;i++)if(i!==s&&a[i][j]){const x=a[i][j];for(let b=j;b<a[i].length;b++)a[i][b]=red(a[i][b]-x*a[s][b]);}
 c.push(j);s++;}return [a,c];}
const d3=rows(4),d4=rows(5),[rk, piv]=elim(d3),b=Array.from({length:Arel[5].length},(_,i)=>d4.map(row=>row[i])),bp=elim(b)[1].length;
const Z=[];for(let i=0;i<dim;i++)if(!piv.includes(i)){const z=Array(dim).fill(0);z[i]=1;for(let j=0;j<piv.length;j++)z[piv[j]]=red(-rk[j][i]);Z.push(z);}
const inds=G.map(P=>Arel[4].map(m=>{let [v,s]=signed(P,m);return [Mrel[4].get(v),s];}));
function trans(g,z){const out=Array(dim).fill(0);for(let i=0;i<dim;i++){const [j,s]=inds[g][i];out[j]=red(out[j]+s*z[i]);}return out;}
function step(g,z){return trans(g,z).map((b,i)=>red(b-z[i]));}
function order(P){let u=P.slice(),j=1;while(!u.every((c,i)=>c===i)){u=u.map(x=>P[x]);j++;}return j;}

const [rb, pb]=elim(b);
function reduce(v){const w=v.slice();for(let i=0;i<pb.length;i++){const x=w[pb[i]];if(x)for(let j=pb[i];j<dim;j++)w[j]=red(w[j]-x*rb[i][j]);}return w;}
const [B0, bpiv]=elim(Z.map(reduce)),basis=B0.slice(0,bpiv.length);
const j=G.findIndex(P=>P.some((a,i)=>a!==i)&&P.every((a,i)=>P[P[a]]===i));
const C=basis.map(v=>reduce(step(j,v))),Ct=Array.from({length:dim},(_,i)=>C.map(v=>v[i])),[Rt,pivT]=elim(Ct);
function comb(coeff,vs){
 const r=Array(dim).fill(0);for(let i=0;i<vs.length;i++)if(coeff[i])for(let j=0;j<dim;j++)r[j]=red(r[j]+coeff[i]*vs[i][j]);return r;
}
const W=[];
for(let i=0;i<basis.length;i++)if(!pivT.includes(i)){const u=Array(basis.length).fill(0);u[i]=1;for(let j=0;j<pivT.length;j++)u[pivT[j]]=red(-Rt[j][i]);W.push(comb(u,basis));}
let seed=91;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%p;}
let found=null;
for(let i=1;i<=100&&!found;i++){
 const vc=basis.map(rand),wc=W.map(rand),v=comb(vc,basis),w=comb(wc,W);
 const orb=w=>G.map((_,i)=>reduce(trans(i,w))),A=orb(v),B=[...new Map(orb(w).map(x=>[x.join(),x])).values()];
 if(B.length!==16)continue;
 const rank=elim([...A,...B])[1].length;
 if(rank===64)found={i,vc:vc.join(""),wc:wc.join(""),piv:basis.length,fixed:W.length,rank,orbits:[A.length,B.length]};
}
if(!found)throw Error("no isomorphism");
over[p]=found;

}
const fix2=G.map((P,i)=>[i,P]).filter(([i,P])=>!P.every((c,j)=>c===j)&&P.every((c,j)=>P[c]===j)).map(([i,P])=>[i,B.filter(m=>signed(P,m)[0]===m).length]);return {over,fix2};
})();
console.log(modCertificate.over);
```
