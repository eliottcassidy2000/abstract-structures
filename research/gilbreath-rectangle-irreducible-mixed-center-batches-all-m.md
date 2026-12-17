# Irreducible rectangle trades at every number of centers

For **every m≥3** there is a full-wheel rainbow guard cycle on 6m sites with m edge-disjoint rectangle switches at distinct centers. The full batch keeps exactly the same prime lengths and remains a single cycle. **No proper nonempty subset** keeps the palette. An arithmetic progression of primes of length 400m+1 suffices. This extends the [three-center witness](https://github.com/eliottcassidy2000/math/blob/0c4545ead29a5ef0317ab9564125a9091f5d774e/research/gilbreath-rectangle-palette-three-centers-first-connected-mixing.md), and is not an induced-cycle or consecutive-prime assertion.

## Two cyclic offsets, one palette obstruction

Take indices mod m. Define A_i=i for i<m−1, A_{m−1}=2m, and B_i=6m−A_i−A_{i+1}. The successive sums on A are distinct: the internal low sums are 1,3,…,2m−5, and the last two are 3m−2 and 2m. Thus B is distinct and strictly above every A. At rectangle i let the old pair be (A_i,B_i), and the new pair be (A_{i+2},B_{i+1}). Their sums agree, equal to 6m−A_{i+1}; the centers are distinct. All switches together permute both A and B. If a subset retains the palette, B_j is removed iff switch j is taken and inserted iff j−1 is taken. Hence all switch bits agree. The union of old and new pairings is also a single alternating cycle on the 2m labels: moving across old then new is a one-step shift (up to sign) on A. This is why using shifts 2 and 1 works for even m as well as odd m.

## Physical realization and connectedness

For each i choose translation u_i and spacers v_i,w_i. Set delta_i=A_i−B_{i+1}, and write the six successive sites, with L and R indicating different shores, as

    L(u_i), R(u_i+A_i), L(v_i), R(u_i+A_{i+2}),
    L(u_i+delta_i), R(w_i).

Join the last site to the first site of the next block, cyclically. The two marked edges of this block are first–second and fourth–fifth. Swapping their R endpoints simply reverses the internal three-site segment R,L,R; **every subset** of switches therefore stays one cycle. The old marked differences are A_i,B_i and the new ones A_{i+2},B_{i+1} by construction. The four untouched differences are u_i+A_i−v_i, u_i+A_{i+2}−v_i, w_i−u_i−delta_i, and w_i−u_{i+1}.

Require distinct coordinates within each shore and all untouched differences distinct from one another and from the marked palette. Every pairwise equality to avoid is either a nonzero constant or a genuine affine hyperplane: the only repeated variable parts among the untouched differences are the two same-v_i differences, whose constants differ. In the coordinate comparisons, the two coordinates sharing u_i on either shore also have distinct constants. Choose all 3m variables in any fixed order. Assign each hyperplane to its last variable with nonzero coefficient. Each variable occurs in at most eight of the coordinate and length expressions, and each expression is compared against fewer than 6m others. Thus fewer than 48m forbidden values are imposed at any assignment step, and the interval [0,50m] suffices. All shore coordinates are in [−6m,52m], so every difference index lies in [−58m,58m].

Take a [Green–Tao prime progression](https://annals.math.princeton.edu/2008/167-2/p03) of length 400m+1 with step d>0 and middle prime P. Realize L(x) as dx and R(y) as P+dy. Every selected difference is prime and exceeds half the entire span: the smallest possible is P−58md, the span is at most P+58md, and P>200md. For any odd prime p≤6m, p divides d, since otherwise a block of p consecutive terms in the upper half contains a multiple of p strictly larger than p. The physical sites then occupy at most two residues modulo p. Larger primes miss a residue by the 6m site count.

## Exact replay of the construction before the prime lift

```js
function board(m) {
 const A=Array.from({length:m},(_,i)=>i===m-1?2*m:i), B=A.map((a,i)=>6*m-a-A[(i+1)%m]);
 const L=[],R=[], fixed=A.concat(B).map(c=>[0,0,c]), expr=[];
 for(let i=0;i<m;i++){
  const u=1+i, v=1+m+i,w=1+2*m+i,uj=1+(i+1)%m,c=A[(i+2)%m],delta=A[i]-B[(i+1)%m];
  L.push([u,0,0],[u,0,delta],[v,0,0]);R.push([u,0,A[i]],[u,0,c],[w,0,0]);
  expr.push([u,v,A[i]],[u,v,c],[w,u,-delta],[w,uj,0]);
 }
 const G=Array.from({length:1+3*m},()=>[]),X=Array(1+3*m).fill(0);
 const diff=(a,b)=>{const D={};for(const [i,s] of [[a[0],1],[a[1],-1],[b[0],-1],[b[1],1]])if(i)D[i]=(D[i]||0)+s;return Object.entries(D).filter(([i,s])=>s).map(([i,s])=>[+i,s]);};
 for(const E of [L,R,expr.concat(fixed)])for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){
   const a=E[i],b=E[j],D=diff(a,b),c=a[2]-b[2];
   if(!D.length){if(!c)throw Error("identical forms");continue;}
   G[D.at(-1)[0]].push([D,c]);
 }
 for(let i=1;i<X.length;i++){const bad=new Set();for(const [D,c] of G[i]){let v=c;for(const [j,s] of D)if(j!==i)v+=s*X[j];bad.add(-v/D.at(-1)[1]);}while(bad.has(X[i]))X[i]++;if(X[i]>50*m)throw Error("range");}
 const value=([u,v,c])=>X[u]-X[v]+c;
 const l=L.map(value),r=R.map(value),old=[],fresh=[];
 for(let i=0;i<m;i++){const j=3*i;old.push(l[j],r[j],l[j+2],r[j+1],l[j+1],r[j+2]);fresh.push(l[j],r[j+1],l[j+2],r[j],l[j+1],r[j+2]);}
 const lens=W=>W.map((v,i)=>i%2?v-W[(i+1)%W.length]:W[i+1]-v).sort((a,b)=>a-b);
 if(new Set(l).size!==3*m||new Set(r).size!==3*m||new Set(lens(old)).size!==6*m||lens(old).join()!==lens(fresh).join())throw Error("verification");
 return {l,r,old,fresh,indices:lens(old)};
}
for (let m=3;m<=50;m++) board(m);
console.log(board(4));
```

The archive led to three separate checks: the [Mathieu pairing geometry](https://github.com/eliottcassidy2000/math/blob/fb6a21adc76eb761afe498c24cb8305a01435e44/05-knowledge/results/monster_11_mathieu_four_labels_20261208/README.md) suggests gluing on named labels rather than just comparing counts; the [Golay marked readings](https://github.com/eliottcassidy2000/math/blob/fb6a21adc76eb761afe498c24cb8305a01435e44/05-knowledge/results/hardy_golay_all_34_readings_robust_product_and_binary_ranks_20261212.md) motivate making the missing-label witness survive any proper deletion; the [Berggren norm collision](https://github.com/eliottcassidy2000/math/blob/fb6a21adc76eb761afe498c24cb8305a01435e44/01-canon/theorems/THM-3370-berggren-two-cube-biquadratic-norm-collision.md) separates a shared arithmetic invariant from the geometric realization. In the same terms, the palette proof, connectedness proof, and prime lift here are independent steps.
