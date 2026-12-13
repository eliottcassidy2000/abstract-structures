# The first marked two-rotation flags are wedges, integrally

For a tournament T write K(T) for the simplicial complex of vertex sets inducing transitive subtournaments. This uses the two actual upper witnesses in the rotational 7p rail, not the topology of all tournaments at those heights. The [15-vertex core](https://github.com/eliottcassidy2000/math/commit/0ab314f07a462c2c8aa9494850bb7e990c338c2e) has cofactor 9,777,541; the [16-vertex core](https://github.com/eliottcassidy2000/abstract-structures/commit/a99ee29e3a37eda0a8ca404a1c2ba3a1bfe93eda) has cofactor 9,960,169. The earlier [16-vertex integral calculation](https://github.com/eliottcassidy2000/math/commit/1d1b3f19bc4c09681ce6eeccbec5e399ee3ad24e) already proves the middle entry in the second row.

| p | Lower apex witness K | Upper rotating witness K | Upper quotient K/C₇ |
|---:|:---|:---|:---|
| 9,777,541 | contractible | wedge of eight S², two S³ and one S⁴ | wedge of two S², two S³ and one S⁴ |
| 9,960,169 | contractible | S³ ∨ S⁴ | S³ ∨ S⁴ |

The new calculation is an **integral cup-product test at the 15-vertex endpoint**. Homology and Euler characteristic alone would not determine the wedge: a 4-cell can kill a Hopf map or Whitehead product without changing these homology ranks.

## What is certified

The edge/triangle presentations eliminate all 91 and 105 generators respectively upstairs by substituting a generator that occurs once in a relation. Signed boundary elimination uses only unit pivots and gives free integral homology both upstairs and in the quotients. The upper rows have Betti numbers (1,0,8,2,1) and (1,0,0,1,1); the quotient rows (1,0,2,2,1) and (1,0,0,1,1). These truncations omit trailing zeros.

For the 15-vertex upper core, unimodular column operations give an integral kernel basis of 99 degree-two cocycles and 155 degree-four cycles. Every one of the **1,519,155** evaluations of the simplicial Alexander–Whitney cup product of two basis cocycles on a basis cycle is zero. This is over the integers, not just modulo two. The quotient has trivial fundamental group: the finite simplicial action has a fixed vertex (and the 16-vertex action a fixed edge), and the upstairs complexes are simply connected, so [Armstrong's orbit-space theorem](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/on-the-fundamental-group-of-an-orbit-space/745F8CC064B244CF89F4487FADC13AFA) kills the entire cyclic deck candidate. Over Q the pullback from the quotient is injective by averaging cochains. Since the quotient's integral H⁴ is free, the upstairs zero cup product also forces the quotient's integral degree-two cup product to be zero.

Here is why that proves the first-row wedges. For either simply connected complex X with these homology groups, first map a wedge of 2-spheres and 3-spheres into X inducing isomorphisms on H₂,H₃. Degree two is Hurewicz; degree three is surjective by relative Hurewicz after making the 2-sphere map a cofibration. Call the resulting wedge W. The pair (X,W) is 3-connected; by relative Hurewicz a degree-four generator is represented by a relative 4-disk. Its boundary lies in the kernel of the Hurewicz map of π₃(W) to H₃(W). In this degree the kernel is free on the Hopf maps to the individual 2-spheres and the pairwise Whitehead products ([Hatcher, §4.2](https://math.uchicago.edu/~farb/algtop2023/Hatcher.pdf#page=195)). Attaching the relative disk gives a map W∪e⁴→X inducing isomorphisms in degrees 2–4. The degree-two cup squares read the Hopf coefficients; the cross-products read the pairwise coefficients. For the latter, project onto a pair of 2-spheres and fold them together: the Whitehead product becomes twice the Hopf generator, and the square of the sum charges twice the cross-product. All these coefficients vanish, so the relative disk lifts to an actual S⁴ in X. Including it gives a homology isomorphism from the claimed wedge and hence a homotopy equivalence by the simply connected Whitehead theorem. When H₂=0 no degree-two attachment issue arises. The two lower apex flags are contractible: the link of the apex is the nerve of cut intervals in the transitive spine; the zero and one interval unions overlap when a zero precedes a one, as in both exhibited words, so the link and the whole flag contract.

This is intrinsic topology of the flags **and** of their marked orbit quotients. It does not construct a wild embedding in S³. Nor does it turn the fixed-vertex quotient into an ordinary seven-sheet cover. Compare the [free quotient of the bare cores](https://github.com/eliottcassidy2000/math/commit/9b5442a910a6845a85569ccfa3287456c120bdd0).

## The quotient map at the 15-vertex core has a split cofiber

The independent [integral quotient-map calculation](https://github.com/eliottcassidy2000/math/commit/39055909295b3196624e654a6716be52e6d6739d) gives H₃=Z⁶⊕Z/7 and H₄=Z/7 for the cofiber at p=9,777,541, and zero reduced homology elsewhere. In fact its **homotopy type** is
```
(∨₆ S³) ∨ M(Z/7,3) ∨ M(Z/7,4),
```
where M(Z/7,d) attaches a (d+1)-cell to Sᵈ by degree seven. The cofiber has no hidden attaching map between the two Moore layers.

Here is the general splitting argument in these degrees. Let C be this cofiber; it is simply connected because both endpoint spaces are, and H₂=0 makes it 2-connected. Hurewicz identifies π₃(C) with H₃(C). Realize the free basis by spheres and the order-seven generator by a sphere that extends across its degree-seven cell. This gives B=(∨₆ S³)∨M(Z/7,3)→C inducing an isomorphism on H₃. Using its mapping cylinder, the pair (C,B) is 3-connected and relative Hurewicz identifies π₄(C,B) with H₄(C,B)=Z/7. Its generator lifts to some a∈π₄(C), since π₃(B)→π₃(C) is an isomorphism. The element b=7a is in the image of π₄(B).

By Freudenthal, π₄(B) is in the stable range. Each S³ contributes Z/2 there, and M(Z/7,3) contributes zero: in the stable sequence, multiplication by seven is bijective on the first stable stem Z/2 and injective on the degree-zero stem Z. Thus b has order at most two. Replacing a by a−b preserves its degree-four Hurewicz class and kills seven times it, because 7b=b. The new element extends over M(Z/7,4). Adding that map gives a homology equivalence from the asserted wedge, which is a homotopy equivalence by Whitehead. This argument relies on the odd degree seven; a two-primary attachment would not be removed in the same way.

## Exact replay

The two outgoing-mask rows below retain all 15 or 16 addresses including the fixed sites. Every face is ordered by vertex label for the chain computation. The nonidentity rotation fixes no face setwise unless it fixes it pointwise: an invariant simplex with moved vertices would contain an entire cyclic seven-orbit. The quotient can therefore use simplex-orbit cells with the oriented boundary signs below, without a free-action assumption.

```js
const A15=[16624,16737,16963,17415,18446,20508,24632,14462,12541,8699,1015,1903,3679,7231,16256], A16=[24470,32556,32472,32177,31714,30661,28555,1794,3588,7176,14352,12448,8640,897,49024,16383];
function complex(A){const T=new Uint8Array(1<<A.length),by=[];T[0]=1;
for(let m=1;m<T.length;m++){let z=m;while(z){const x=z&-z;z^=x;const j=31-Math.clz32(x),r=m^x;if(T[r]&&(A[j]&r)===r){T[m]=1;const k=m.toString(2).replaceAll("0","").length-1;(by[k]??=[]).push(m);break;}}}return by;}
const rev=w=>w.slice().reverse().map(x=>-x);
function cyc(w){let a=[];for(let x of w){if(a.at(-1)===-x)a.pop();else a.push(x);}while(a.length>1&&a[0]===-a.at(-1)){a.pop();a.shift();}return a;}
function presentation(A,q){const C=complex(A),E=q?C[1].filter(m=>basis(m)[0]===m):C[1],F=q?C[2].filter(m=>basis(m)[0]===m):C[2], M=new Map();const isTree=m=>q?!!(m&127)&&!!(m&16256):!!(m&1);let treeDone=false,c=0;
for(let m of E){const tree=isTree(m)&&(!q||!treeDone);if(tree)treeDone=true;M.set(m,tree?0:++c);}
const edge=(i,j)=>{const m=(1<<i)|(1<<j);if(!q)return M.get(m)||0;const [u,t]=basis(m);return (sign(m,t)?-1:1)*(M.get(u)||0)};
let rel=F.map(m=>{let [a,b,c]=Array.from({length:A.length},(_,i)=>i).filter(i=>m>>i&1);return cyc([edge(a,b),edge(b,c),-edge(a,c)].filter(Boolean));}).filter(x=>x.length);
return [c,rel];}
function simplify([n,R]){const used=new Set(Array.from({length:n},(_,i)=>i+1));let max=0,steps=0;
while(R.length){let W=null,J=0,gi=0,score=Infinity;
 for(let w of R){const C=new Map();for(let x of w)C.set(Math.abs(x),(C.get(Math.abs(x))??0)+1);for(let j=0;j<w.length;j++)if(C.get(Math.abs(w[j]))===1&&w.length<score){W=w;J=j;gi=w[j];score=w.length;}}
 if(!W)break;const s=W.slice(J+1).concat(W.slice(0,J)),w=gi>0?rev(s):s,r=rev(w);
 R=R.filter(v=>v!==W).map(v=>cyc(v.flatMap(x=>x===Math.abs(gi)?w:x===-Math.abs(gi)?r:[x]))).filter(v=>v.length);used.delete(Math.abs(gi));steps++;max=Math.max(max,...R.map(x=>x.length));if(max>5000)break;
}
return {gen:[...used],rels:R,steps,max};}
function rotate0(m){return (((m&127)<<1)&127)|((m&127)>>6)|((((m>>7)&127)<<1&127)<<7)|((((m>>7)&127)>>6)<<7);}
const rotate=m=>rotate0(m)|(m&~16383);
function basis(m){let b=m,d=m,j=0;for(let i=1;i<7;i++){d=rotate(d);if(d<b){b=d;j=i;}}return [b,j];}
function sign(m,j){let a=[];for(let i=0;i<16;i++)if(m>>i&1)a.push(i>=14?i:7*Math.floor(i/7)+(i+j)%7);let p=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)p^=+(a[i]>a[j]);return p;}
function eliminate(M){let nc=M[0]?.length??0,nr=M.length,piv=0,amax=0;
 for(let k=0;k<Math.min(nc,nr);k++){
  let I=-1,J=-1;for(let i=k;i<nr&&I<0;i++)for(let j=k;j<nc;j++)if(Math.abs(M[i][j])===1){I=i;J=j;break;}
  if(I<0){let rem=false;for(let i=k;i<nr;i++)for(let j=k;j<nc;j++)if(M[i][j])rem=true;return {piv,rem,amax};}
  [M[I],M[k]]=[M[k],M[I]];for(let i=k;i<nr;i++){let R=M[i];[R[J],R[k]]=[R[k],R[J]];}
  const R=M[k],x=R[k];for(let i=k+1;i<nr;i++)if(M[i][k]){let V=M[i],m=x*V[k];for(let j=k+1;j<nc;j++){V[j]-=m*R[j];amax=Math.max(amax,Math.abs(V[j]));} V[k]=0;}
  piv++;
 }return {piv,rem:false,amax};}
function matrixRanks(A,q){const F=complex(A).map(S=>q?S.filter(m=>basis(m)[0]===m):S),d=[{piv:0,rem:false,amax:0}];for(let k=1;k<F.length;k++){const I=new Map(F[k-1].map((m,j)=>[m,j])),M=F[k-1].map(()=>new Float64Array(F[k].length));for(let j=0;j<F[k].length;j++){const m=F[k][j];let x=m,s=0;while(x){const a=x&-x;x^=a;const w=m^a,[u,t]=q?basis(w):[w,0];M[I.get(u)][j]+=((s+++(q?sign(w,t):0))&1)?-1:1;}}d.push(eliminate(M));}return d;}
function boundary(F,k){const idx=new Map(F[k-1].map((m,i)=>[m,i])), M=F[k-1].map(()=>new Float64Array(F[k].length));for(let j=0;j<F[k].length;j++){let s=0;for(let x=F[k][j];x;x&=x-1)M[idx.get(F[k][j]^(x&-x))][j]=s++%2?-1:1;}return M;}
function trans(A){return Array.from({length:A[0].length},(_,j)=>Float64Array.from(A,r=>r[j]));}
function nullInteger(M){let nr=M.length,nc=M[0].length,V=Array.from({length:nc},(_,j)=>Float64Array.from({length:nc},(_,i)=>+(i===j))),k=0,amax=0;
 for(;k<Math.min(nc,nr);k++){
  let I=-1,J=-1;for(let i=k;i<nr&&I<0;i++)for(let j=k;j<nc;j++)if(Math.abs(M[i][j])===1){I=i;J=j;break;}
  if(I<0){for(let i=k;i<nr;i++)for(let j=k;j<nc;j++)if(M[i][j])throw Error('non-unit');break;}
  [M[I],M[k]]=[M[k],M[I]];[V[J],V[k]]=[V[k],V[J]];for(let i=k;i<nr;i++){let R=M[i];[R[J],R[k]]=[R[k],R[J]];}
  const R=M[k],x=R[k];for(let j=k+1;j<nc;j++)if(R[j]){const t=x*R[j];for(let i=k+1;i<nr;i++)M[i][j]-=t*M[i][k];R[j]=0;for(let h=0;h<nc;h++){V[j][h]-=t*V[k][h];amax=Math.max(amax,Math.abs(V[j][h]));}}
 }return {V:V.slice(k),amax};}
function cert(A,q){
 const F=complex(A).map(S=>q?S.filter(m=>m===basis(m)[0]):S);
 const d=matrixRanks(A,q);
 if(d.some(z=>z.rem))throw Error("non-unit boundary residual");
 return F.map((S,i)=>S.length-d[i].piv-(d[i+1]?.piv??0)).slice(0,5).join();
}
for(const A of [A15,A16])if(simplify(presentation(A,false)).gen.length)throw Error("not simply connected upstairs");
if(cert(A15,false)!=="1,0,8,2,1"||cert(A15,true)!=="1,0,2,2,1"||
   cert(A16,false)!=="1,0,0,1,1"||cert(A16,true)!=="1,0,0,1,1")throw Error("Betti row");
const F=complex(A15),aa=nullInteger(trans(boundary(F,3))),zz=nullInteger(boundary(F,4));
if(aa.amax>2||zz.amax>3||aa.V.length!==99||zz.V.length!==155)throw Error("basis");
const I=new Map(F[2].map((m,i)=>[m,i])),aw=F[4].map(m=>{
 let v=[];for(let x=m;x;x&=x-1)v.push(x&-x);
 return [I.get(v[0]|v[1]|v[2]),I.get(v[2]|v[3]|v[4])];
});
const cycles=zz.V.map(r=>{let d=[];for(let i=0;i<r.length;i++)if(r[i])d.push([...aw[i],r[i]]);return d;});
let checks=0;
for(const a of aa.V)for(const b of aa.V)for(const z of cycles){
 let v=0;for(const [L,R,c] of z)v+=c*a[L]*b[R];
 if(v!==0)throw Error("nonzero cup evaluation");checks++;
}
if(checks!==1519155)throw Error("finite certificate");
```
