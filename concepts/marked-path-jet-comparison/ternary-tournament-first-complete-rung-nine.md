# The ninth ordinary rung is the first complete rung

Start with the **unmarked** ternary lexicographic tournament, G₀ = C₃ wr C₃, and take Gᵢ₊₁ = Aut(Gᵢ). The [sixth](https://github.com/eliottcassidy2000/abstract-structures/blob/252fe33515701346239953cbdbca64e95f854cdb/concepts/marked-path-jet-comparison/ternary-wreath-sixth-ordinary-aut-rung.md) and [Gauss’s seventh-rung calculation](https://github.com/eliottcassidy2000/math/blob/f44af60dbb85c46889e43c1334d7029e22c2446f/research/gauss-ternary-wreath-seventh-rung-module.md) are inputs. This is not a marked normalizer tower or a theorem about all finite groups.

Work over F₂. Let A = GL₄(2), B = GL₃(2), V and W their natural modules, Q = End(V)/⟨I⟩, and K the earlier complete group of order 432. Label distinct copies of B and W by subscripts when needed. Put
```
J = (Q ⊕ V⊗W) ⋊ (A × B)
D = W₁⊗W₂ ⋊ B₁                  (B₁ acts on W₁ only)
U = Z¹(B₁,W₁)                    (B₁ acts by conjugating cocycles)
D' = (U⊗W₂) ⋊ (B₁ × B₂).
G₇ = C₂³ × J × K
G₈ = J × K × D                  order 16,891,673,640,376,656,199,680
G₉ = J × K × D'                 order 22,702,409,372,666,225,932,369,920
```
J, D' and K are complete. G₈ is centerless but not complete.

## Why J is complete

The elementary abelian module is the largest normal 2-group. The quotient A×B has distinct simple factors. Each has just one non-inner symmetry up to inners, inverse transpose: see the [ATLAS for A](https://brauer.maths.qmul.ac.uk/Atlas/alt/A8/) and [for B](https://brauer.maths.qmul.ac.uk/Atlas/lin/L27/). The two natural modules are each inequivalent to their duals: an element with companion polynomial x⁴+x+1 or x³+x+1 has a different characteristic polynomial on its inverse transpose. The B-commutator span of the module is V⊗W, so either duality is ruled out by restriction to the affected factor, even if both dualities are attempted simultaneously. The fixed Q summand has no maps to or from the tensor summand as B-modules. Q has no fixed vector: a fixed class would give a homomorphism A→⟨I⟩, which is zero by perfectness. The exact replay below gives End_A(Q) of dimension one and Z¹(A,Q) of dimension 15. Thus H¹(A,Q)=0 and the only invertible A-endomorphism is the identity. The tensor summand has scalar endomorphisms by the natural matrix actions. Its 1-cocycles can first be killed on A by a coboundary since H¹(A,V)=0 by the seventh-rung calculation. The altered cocycle then takes B into the A-fixed subspace, zero. For Q, B acts trivially and is perfect, so there is also no additional cocycle. For any split elementary abelian extension, an automorphism fixing the quotient is specified by an equivariant invertible module map and a 1-cocycle. These facts show every automorphism is inner. The center is zero because the module is faithful and has no invariants.

## Why G₈ has the extra factor, and why the factor closes one step later

J_ab=C₂, computed by the trace on Q: the B action kills coinvariants of V⊗W; for End(V) the only invariant linear functional is trace by the nondegenerate trace pairing and scalar centralizer, and trace(I)=0. K_ab=C₂². For a centerless H, automorphisms of C₂³×H are Hom(H,C₂³) ⋊ (GL₃(2)×Aut H). The module here has dimension nine, with three copies of the natural action on the central register; Aut(J×K) acts trivially on the domain abelianization since both factors are complete and directly indecomposable of different orders.

On G₈ all three direct factors are characteristic. Here is the needed direct-product argument. In a centerless group, images of the direct factors under projection after an automorphism are commuting normal subgroups that generate the target factor. They meet trivially, since an intersection centralizes the whole target. This gives an actual direct decomposition of that target; if both decompositions have the same number of directly indecomposable factors, the automorphism permutes factors by isomorphism. For J, any putative decomposition projects to a partition of A×B into simple factors. The two cannot separate because their double commutator action on V⊗W is nonzero. A factor with trivial quotient lies in the abelian module, would commute with both factors, and is central. The same argument for D uses its single simple quotient. For K, the normal extraspecial 3-group of order 27 is directly indecomposable: a nontrivial product of 3-groups has center of size at least nine. It is the largest normal 3-group and C_K(P)=Z(P), so a second factor cannot exist. The orders differ.

For D, inverse transpose again cannot lift to its module. Its module intertwiners give the second GL₃(2), and all crossed homomorphisms are Z¹(B₁,W₁)⊗W₂; inner lifts of B₁ act on those cocycles by conjugation. This is exactly D'. In particular the basis changes of W₂ are already outer for D. The replay computes dim U=4 (rather than the coboundary dimension 3).

As a B₁-module U is an extension of a trivial line by W₁, because coboundaries are W₁ and the quotient has one binary coordinate. It has no invariants: for g∈B₁ the conjugation action on a cocycle z differs from z by the coboundary of z(g), by the cocycle identity. A fixed z thus has z(g)=0 for every g since W₁ has no invariants. Therefore End_{B₁}(U)=F₂: it preserves [B₁,U]=W₁, is scalar there, and any difference from that scalar would factor through a trivial line into U^{B₁}=0.

In D' the largest normal 2-group is again its module. A swap of the two simple quotient factors cannot lift: restriction to B₁ has three trivial composition factors (from U/W₁), whereas restriction to B₂ is four copies of W₂ and has none. Duality in either coordinate cannot lift, since the respective nontrivial natural composition factor changes to its inequivalent dual. Module endomorphisms are scalar, by the two commuting matrix actions (equivalently the tensor product of their intertwiner spaces).

Finally H¹(B₁×B₂,U⊗W₂)=0 without needing a calculation of H¹(B₁,U). The restriction of a cocycle class to B₁ is B₂-invariant, since conjugation by the second factor fixes that subgroup and changes the restriction by a coboundary. But H¹(B₁,U⊗W₂)=H¹(B₁,U)⊗W₂ has no B₂-invariant element. Subtract a coboundary to make the cocycle zero there. Its restriction to B₂ now lies in (U⊗W₂)^{B₁}=0. This proves completeness of D'; the center is also zero as the module action is faithful with no invariants. The product J×K×D' is complete (a product of complete groups can only acquire permutation automorphisms if its factors share a direct factor). D' is directly indecomposable by the same double-commutator argument: [B₁,U]=W₁ and B₂ acts nontrivially on W₂. All previous rungs have a strictly larger next order, so nine is the first complete one.

## Archive cross-checks

The atlas’s [two-chart tiling](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) warns that equal-size shores need not be interchangeable. Here the proof of asymmetry is a count of *trivial composition factors*, not graph appearance. [Rule 30 in nested odd tournaments](https://github.com/eliottcassidy2000/math/commit/741fa64) separates finite lifted data from coherence; here a quotient symmetry must preserve the whole cocycle extension. The [fixed-coefficient Tate swap comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/ca97c428c37649807bb46ce36aecc64966038d40/concepts/proof-extraction/tate-swap-perfect-field-reduced-trace-descent.md) is a third comparison: same aggregate dimension does not license interchanging differently typed summands. This tower calculation does not prove Tate, Gilbreath, or Collatz.

## Replays

Adaptations of the linked seventh-rung solver. In the first, quotient projection eliminates matrix bit 15 using I, then tests all Cayley edges and generator intertwiners. In the second the matrices fix the fourth coordinate, and only the leading three coordinates enter the natural-module cocycle solve. The two scripts run separately.
```js
const N=16, Id=0x8421, rows=Array.from({length:65536},(_,i)=>[i&15,i>>4&15,i>>8&15,i>>12]);
function mul(a,b){let aa=rows[a],bb=rows[b],out=0;for(let i=0;i<4;i++){let r=aa[i],z=0;for(let j=0;j<4;j++)if(r>>j&1)z^=bb[j];out|=z<<(4*i);}return out;}
const g1=Id^(1<<1),g2=0x1842,gg=[g1,g2];
const G=[Id],seen=new Uint8Array(65536);seen[Id]=1;for(let x of G)for(let g of gg){let y=mul(x,g);if(!seen[y]){seen[y]=1;G.push(y);}}
function inv(a){let row=rows[a].map((b,i)=>b|(1<<(i+4)));for(let i=0;i<4;i++){let j=i;while(!(row[j]>>i&1))j++;[row[i],row[j]]=[row[j],row[i]];for(j=0;j<4;j++)if(j!==i&&row[j]>>i&1)row[j]^=row[i];}return row.reduce((x,y,i)=>x|((y>>4)<<(i*4)),0);}
const ga=G.map(inv),gix=new Int32Array(65536);G.forEach((x,i)=>gix[x]=i);
const transpose=a=>Array.from({length:16},(_,i)=>+!!(a>>i&1)<<(4*(i%4)+(i>>2))).reduce((s,z)=>s|z,0);
function act(a,ai,kind){if(kind==="Q"){let M=act(a,ai,"E");return M.slice(0,15).map((x,i)=>(x^(((Id>>i)&1)?M[15]:0))&32767)}if(kind==="W")return rows[a];if(kind==="D")return rows[transpose(ai)];return Array.from({length:16},(_,i)=>Array.from({length:16},(_,j)=>+!!(mul(mul(a,1<<j),ai)>>i&1)<<j).reduce((s,z)=>s|z,0));}
const bits=(a)=>32-Math.clz32(a)-1;
function cocycle(kind){
 let d=kind==="E"?16:kind==="Q"?15:4,piv=new Uint32Array(2*d),r=0;
 function rank(x){while(x){let i=bits(x);if(piv[i])x^=piv[i];else{piv[i]=x;r++;return;}}}
 let path=new Array(G.length);path[0]=new Uint32Array(d);
 for(let i=0;i<G.length;i++){let x=G[i],A=act(x,ga[i],kind);
 for(let j=0;j<2;j++){
 let y=gix[mul(x,gg[j])],v=path[i].map((z,k)=>z^(A[k]<<(d*j)));
 if(path[y])for(let k=0;k<d;k++)rank(v[k]^path[y][k]);else path[y]=v;
 }
 }return 2*d-r;
}
function Hom(a,b){let m=a==="E"?16:a==="Q"?15:4,n=b==="E"?16:b==="Q"?15:4, piv=new Array(m*n).fill(0n),r=0;
function rank(x){while(x){let i=x.toString(2).length-1;if(piv[i])x^=piv[i];else{piv[i]=x;r++;return;}}}
for(let x of gg){let A=act(x,inv(x),a),B=act(x,inv(x),b);
for(let i=0;i<n;i++)for(let j=0;j<m;j++){
 let mask=0n;
 for(let a=0;a<m;a++)if(A[a]>>j&1)mask^=1n<<BigInt(i*m+a);
 for(let b=0;b<n;b++)if(B[i]>>b&1)mask^=1n<<BigInt(b*m+j);
 rank(mask);
 }
}return m*n-r;
}
const out=[G.length,cocycle("Q"),Hom("Q","Q")];
if(JSON.stringify(out)!=="[20160,15,1]")throw Error(out);
console.log(out);
```
```js
const N=16, Id=0x8421, rows=Array.from({length:65536},(_,i)=>[i&15,i>>4&15,i>>8&15,i>>12]);
function mul(a,b){let aa=rows[a],bb=rows[b],out=0;for(let i=0;i<4;i++){let r=aa[i],z=0;for(let j=0;j<4;j++)if(r>>j&1)z^=bb[j];out|=z<<(4*i);}return out;}
const g1=Id^(1<<1),g2=0x8142,gg=[g1,g2];
const G=[Id],seen=new Uint8Array(65536);seen[Id]=1;for(let x of G)for(let g of gg){let y=mul(x,g);if(!seen[y]){seen[y]=1;G.push(y);}}
function inv(a){let row=rows[a].map((b,i)=>b|(1<<(i+4)));for(let i=0;i<4;i++){let j=i;while(!(row[j]>>i&1))j++;[row[i],row[j]]=[row[j],row[i]];for(j=0;j<4;j++)if(j!==i&&row[j]>>i&1)row[j]^=row[i];}return row.reduce((x,y,i)=>x|((y>>4)<<(i*4)),0);}
const ga=G.map(inv),gix=new Int32Array(65536);G.forEach((x,i)=>gix[x]=i);
const transpose=a=>Array.from({length:16},(_,i)=>+!!(a>>i&1)<<(4*(i%4)+(i>>2))).reduce((s,z)=>s|z,0);
function act(a,ai,kind){if(kind==="Q"){let M=act(a,ai,"E");return M.slice(0,15).map((x,i)=>(x^(((Id>>i)&1)?M[15]:0))&32767)}if(kind==="W")return rows[a];if(kind==="D")return rows[transpose(ai)];return Array.from({length:16},(_,i)=>Array.from({length:16},(_,j)=>+!!(mul(mul(a,1<<j),ai)>>i&1)<<j).reduce((s,z)=>s|z,0));}
const bits=(a)=>32-Math.clz32(a)-1;
function cocycle(kind){
 let d=kind==="E"?16:kind==="Q"?15:3,piv=new Uint32Array(2*d),r=0;
 function rank(x){while(x){let i=bits(x);if(piv[i])x^=piv[i];else{piv[i]=x;r++;return;}}}
 let path=new Array(G.length);path[0]=new Uint32Array(d);
 for(let i=0;i<G.length;i++){let x=G[i],A=act(x,ga[i],kind);
 for(let j=0;j<2;j++){
 let y=gix[mul(x,gg[j])],v=path[i].map((z,k)=>z^(A[k]<<(d*j)));
 if(path[y])for(let k=0;k<d;k++)rank(v[k]^path[y][k]);else path[y]=v;
 }
 }return 2*d-r;
}
function Hom(a,b){let m=a==="E"?16:a==="Q"?15:4,n=b==="E"?16:b==="Q"?15:4, piv=new Array(m*n).fill(0n),r=0;
function rank(x){while(x){let i=x.toString(2).length-1;if(piv[i])x^=piv[i];else{piv[i]=x;r++;return;}}}
for(let x of gg){let A=act(x,inv(x),a),B=act(x,inv(x),b);
for(let i=0;i<n;i++)for(let j=0;j<m;j++){
 let mask=0n;
 for(let a=0;a<m;a++)if(A[a]>>j&1)mask^=1n<<BigInt(i*m+a);
 for(let b=0;b<n;b++)if(B[i]>>b&1)mask^=1n<<BigInt(b*m+j);
 rank(mask);
 }
}return m*n-r;
}
const out=[G.length,cocycle("W")];
if(JSON.stringify(out)!=="[168,4]")throw Error(out);
console.log(out);
```
