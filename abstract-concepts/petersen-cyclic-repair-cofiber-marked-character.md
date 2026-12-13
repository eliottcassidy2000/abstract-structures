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
