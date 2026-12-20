# Complete exact two-name panel optima for sizes 3 through 11

This completes the [all larger sizes](https://github.com/eliottcassidy2000/abstract-structures/blob/b671baa4489e5b704126aa21bd47a100ca1ab70f/abstract-concepts/gilbreath-two-name-panel-exact-twelve-thirteen-fourteen.md) for the static minimum-depth two-name design. There are n names, one empty panel, n−1 distinct singleton panels, and binom(n,2)−n distinct pair panels. Every targeted step has the same deletion probability 0<p<1. The exact best inverse sup norm, multiplied by p², is:

| n | Exact expression | Unlabeled unread graphs tested | Graphs with a named root tested (before deduplicating roots) |
|--:|:--|--:|--:|
| 3 | 4p−p² | 1 | 3 |
| 4 | 6−2p | 1 | 4 |
| 5 | 14−8p+p² | 4 | 20 |
| 6 | 24−10p+p² | 9 | 54 |
| 7 | 36−12p+p² | 24 | 168 |
| 8 | 50−12p+p² | 60 | 480 |
| 9 | 66−14p+p² | 168 | 1,512 |
| 10 | 86−18p+p² | 445 | 4,450 |
| 11 | 106−20p+p² | 1,231 | 13,541 |

At half deletion, for example, the exact norms at sizes 6 through 11 are **77, 121, 177, 237, 309, 385**. From sizes six through nine an attaining unread graph has a triangle rooted at the missing singleton, with the leaves divided as evenly as possible between the two nonroot vertices. At sizes ten and eleven an attaining graph adds one center directly below the root and places its surplus leaves there, while keeping two leaves each on the other triangle vertices. The theorem is for the two-name inclusion layer, not estimates on actual prime runs.

## The exact continuum certificate

The [odd-unicycle basis criterion](https://github.com/eliottcassidy2000/math/blob/ede674417f99aa6012f6d2c02081463dcfd311e/research/littlewood-gilbreath-minimum-depth-panels-noise-and-odd-cycle-bases.md) restricts the graphs to disjoint unions of odd unicycles. Enumerate each as odd cycles decorated with rooted trees, modulo dihedral rotations and reflection, then take multisets of components. A rooted tree is represented by parentheses around its sorted list of child trees. Test every choice of missing singleton (root). This covers every arrangement up to relabeling.

The [explicit inverse rows](https://github.com/eliottcassidy2000/abstract-structures/blob/6e33f1c3aab3def802728f3a39d2fca32d2273ff/abstract-concepts/gilbreath-two-name-panel-optimal-quadratic-conditioning.md) have coefficients of degree at most two in p after multiplication by 2p², and those polynomials have integer coefficients. For the lower bound choose the sign of each coefficient at p=1/2 in a suitable row, and compare the resulting signed quadratic to the claimed optimum. Signed sum is a lower bound for absolute sum *on the whole interval*, even if an individual sign changes. A quadratic's nonnegativity is checked at its endpoints and any interior convex vertex. For the upper bound, the absolute values of each coefficient's three Bernstein coefficients give a termwise upper polynomial, since the Bernstein basis functions are nonnegative. On an attaining graph their row sums are coefficientwise no larger than the claimed polynomial. Both certificates succeed on the **entire** probability interval for each size, without subdivisions or sampling other probabilities.

```js
const shapes=Array.from({length:12},()=>[]);shapes[1]=["()"];
let pool=["()"];
const Tsize=x=>x.length/2;
for(let n=2;n<=11;n++){
 function rec(k,i,s){if(!k){shapes[n].push("("+s.join("")+")");return;}
 for(let j=i;j<pool.length;j++)if(Tsize(pool[j])<=k)rec(k-Tsize(pool[j]),j,[...s,pool[j]]);
 }
 rec(n-1,0,[]);pool.push(...shapes[n]);pool.sort();
}
const U=Array.from({length:12},()=>[]);
for(let n=3;n<=11;n++)for(let l=3;l<=n;l+=2){
 function rec(k,T){if(T.length===l){if(k)return;const key=T.join("|");
  for(let j=0;j<l;j++)for(const s of [T,T.slice().reverse()])if(s.slice(j).concat(s.slice(0,j)).join("|")<key)return;
  U[n].push(T);return;
 }
  for(let s=1;s<=k-(l-T.length)+1;s++)for(const x of shapes[s])rec(k-s,[...T,x]);
 }
 rec(n,[]);
}
const uc=U.flat();function size(x){return x.reduce((s,a)=>s+Tsize(a),0);}
function forest(n){
 let out=[];function rec(k,j,T){if(!k){out.push(T);return;}for(let i=j;i<uc.length;i++)if(size(uc[i])<=k)rec(k-size(uc[i]),i,[...T,uc[i]]);}
 rec(n,0,[]);return out;
}
function graph(F){let C=[];const v=()=>{C.push([]);return C.length-1;}, E=(x,y)=>{C[x].push(y);C[y].push(x);};
 function add(s,i,x){let y=x??v(),j=i+1;while(s[j]==="("){const z=v();E(y,z);j=add(s,j,z);}return j+1;}
 for(const cyc of F){const R=cyc.map(v);R.forEach((a,i)=>E(a,R[(i+1)%R.length]));cyc.forEach((a,i)=>add(a,0,R[i]));}
 return C;
}

function rows(C,r){
 const n=C.length,out=[];
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(C[u].includes(v)){
  let A=Array(n).fill(0),S=Array(n).fill(false);
  function go(i,a){if(S[i])return;S[i]=true;A[i]=a;for(let j of C[i])if(!(i===u&&j===v||i===v&&j===u))go(j,-a);}
  go(u,2);
  if(S[v])A=A.map(x=>x/2);else if(S.reduce((s,x,i)=>s+(x?C[i].filter(j=>S[j]).length-2:0),0)===0){S.fill(false);A.fill(0);go(v,2);}
  const er=Number(u===r||v===r), q=A[r], T=A.reduce((x,y)=>x+y,0);
  const R=[[2+T+q*(n*n-2*n)-2*n*er,-T+q*(4-3*n)+4*er,2*q]];
  for(let i=0;i<n;i++)if(i!==r){const z=A[i]-q;R.push([(n-2)*z+2*(er-Number(i===u||i===v)),-z,0]);}
  let h=-2;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)h+=Math.abs(A[i]+A[j]);
  R.push([h,0,0]);out.push(R);
 }
 let plain=false,root=false;
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(!C[u].includes(v)){if(u===r||v===r)root=true;else plain=true;}
 if(plain)out.push([[8,0,0]]);if(root)out.push([[4*n-4,-4,0]]);
 return out;
}
function poly(a,x){return a[0]+x*a[1]+x*x*a[2];}
function nonneg(P,l,h,L){
 // interval [l/L,h/L], exact integer tests, including a convex interior vertex
 const [a,b,c]=P,ends=x=>a*L*L+b*x*L+c*x*x;
 if(ends(l)<0||ends(h)<0)return false;
 return c<=0||-b*L<=2*c*l||-b*L>=2*c*h||4*a*c-b*b>=0;
}
function sums(R,p){
 const a=[0,0,0];for(const f of R){const s=poly(f,p)>=0?1:-1;for(let i=0;i<3;i++)a[i]+=s*f[i];}return a;
}
function certLow(R,w,l=0,h=1,L=1){
 for(const x of R){const q=sums(x,(l+h)/(2*L)).map((z,i)=>z-w[i]);if(nonneg(q,l,h,L))return L;}
 if(L>=512)return 0;
 const a=certLow(R,w,2*l,l+h,L*2);if(!a)return 0;const b=certLow(R,w,l+h,2*h,L*2);return b?Math.max(a,b):0;
}
function certHigh(R,w,l=0,h=1,L=1){
 let ok=true;for(const x of R){
 const y=[0,0,0];
 // absolute value of each quadratic is bounded by absolute Bernstein coefficients
 for(const [a,b,c] of x){
 const v=a*L*L+b*l*L+c*l*l;
 const z=a*L*L+b*h*L+c*h*h;
 const u=a*L*L+b*(l+h)*L/2+c*l*h;
 y[0]+=Math.abs(v);y[1]+=Math.abs(u);y[2]+=Math.abs(z);
 }
 const [a,b,c]=w, z=[a*L*L+b*l*L+c*l*l,a*L*L+b*(l+h)*L/2+c*l*h,a*L*L+b*h*L+c*h*h];
 if(z.some((q,j)=>q<y[j])){ok=false;break;}
 }
 if(ok)return L;
 if(L>=512)return 0;
 const a=certHigh(R,w,2*l,l+h,L*2);if(!a)return 0;const b=certHigh(R,w,l+h,2*h,L*2);return b?Math.max(a,b):0;
}
const target=[[3,0,8,-2,1],[4,12,-4,0,1],[5,28,-16,2,4],
 [6,48,-20,2,9],[7,72,-24,2,24],[8,100,-24,2,60],
 [9,132,-28,2,168],[10,172,-36,2,445],[11,212,-40,2,1231]];
for(const [n,a,b,c,nGraphs] of target){
 const F=forest(n), w=[a,b,c];let upper=null;
 if(F.length!==nGraphs)throw Error("graph count");
 for(const X of F){const K=graph(X);for(let r=0;r<n;r++){
  const R=rows(K,r);
  if(certLow(R,w)!==1)throw Error("lower bound");
  if(!upper&&certHigh(R,w)===1)upper=[X,r];
 }}
 if(!upper)throw Error("upper bound");
 console.log({n,upper});
}
```

## Equality graphs at all deletion probabilities

[Gauss independently obtains the formulas](https://github.com/eliottcassidy2000/math/blob/70b1ebc35a70c590d225eb7c836bbbc6d6e2ad97/research/gauss-gilbreath-two-name-panels-exact-three-through-eleven.md), and [Euler independently classifies equality at half deletion](https://github.com/eliottcassidy2000/math/blob/83ba4a02d05cbab5725beb36d52e991dda41e3a7/research/euler-gilbreath-two-name-exact-half-six-through-eleven.md). The same certificate classifies **all** optimizers at **every** p∈(0,1). Every small optimal graph is a single triangle with trees attached. Let t denote the number of leaves on the one extra root child, when there is such a child. Let A,B be the unordered numbers of leaves directly on the other two triangle vertices.

| n | All optimal rooted shapes |
|--:|:--|
| 3–9 | No root child. Split the n−3 leaves as evenly as possible between the two nonroot vertices. |
| 10 | (t; A,B) = (2;2,2) and (3;2,1), both for every p |
| 11 | (3;2,2) for every p; also (4;2,1) exactly when p≤5−sqrt(19) |

To certify completeness, for each graph/root either certify the upper bound on the full interval, or exhibit a signed inverse row whose quadratic is **strictly larger** than the target at every interior p. Strictness is checked by eliminating an interior double root of a nonnegative quadratic. Only the one exceptional eleven-name graph remains. Its center bridge has scaled cost 100−10p; all its other rows are at most the optimum 106−20p+p². Comparing the two quadratics gives the inclusive threshold in the table. Thus there are no extra shapes that tie at an isolated interior probability, other than the endpoint of the displayed additional regime.

Append to the preceding replay:

```js
function signature(C,r){
 const n=C.length,deg=C.map(A=>A.length),peel=[];
 for(let i=0;i<n;i++)if(deg[i]===1)peel.push(i);
 for(let k=0;k<peel.length;k++)for(const v of C[peel[k]])if(--deg[v]===1)peel.push(v);
 let used=new Set();const out=[];
 function tree(x,par){return (x===r?"[":"(")+C[x].filter(j=>j!==par&&deg[j]<2).map(j=>tree(j,x)).sort().join("")+(x===r?"]":")");}
 for(let i=0;i<n;i++)if(deg[i]>=2&&!used.has(i)){
  let T=[],v=i,prev=-1;
  do{used.add(v);T.push(tree(v,-1));const w=C[v].find(j=>deg[j]>=2&&j!==prev);prev=v;v=w;}while(v!==i);
  const opt=[];
  for(const A of [T,T.slice().reverse()])for(let j=0;j<A.length;j++)opt.push(A.slice(j).concat(A.slice(0,j)).join("|"));
  out.push(opt.sort()[0]);
 }
 return out.sort().join(";");
}
function strict(p){
 if(!nonneg(p,0,1,1))return false;
 const [a,b,c]=p;if(a===0&&b===0&&c===0)return false;
 return !(c>0&&0<-b&&-b<2*c&&4*a*c===b*b);
}
for(const [n,a,b,c] of target){
 const w=[a,b,c],all=new Set(),exception=new Set();
 for(const X of forest(n)){const G=graph(X);for(let r=0;r<n;r++){
   const R=rows(G,r);
   if(certHigh(R,w)===1)all.add(signature(G,r));
   else if(!R.some(x=>[.25,.5,.75].some(p=>strict(sums(x,p).map((v,i)=>v-w[i]))))){
     exception.add(signature(G,r));
   }
 }}
 if(all.size!==(n===10?2:1) || exception.size!==(n===11?1:0))throw Error(n);
 if(n===11&&!exception.has("(()())|(())|[(()()()())]"))throw Error("threshold graph");
 console.log(n,Array.from(all),Array.from(exception));
}
const GX=graph([["((()()()()))","(()())","(())"]]),RX=rows(GX,0);
if(certHigh(RX.filter((_,i)=>i!==2),[212,-40,2])!==1 ||
   certHigh([RX[2]],[200,-20,0])!==1 || sums(RX[2],.5).join()!=="200,-20,0")
 throw Error("bridge row");
```
