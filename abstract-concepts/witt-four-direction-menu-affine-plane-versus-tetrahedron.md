# Four named contact directions: the affine plane and tetrahedron differ

The [three-direction theorem](https://github.com/eliottcassidy2000/math/blob/55a742923794cd510abe41ebb5cfa58b3455281b/research/split-witt-three-directions-exact-block-decomposition.md) permits at most two directions per canonical block. For four directions the affine shape matters, even in Q₈. Fix the linear extended Hamming shore, with coordinates labelled by F₂³. Up to affine relabeling the two menus are a plane {0,1,2,3} and an affine tetrahedron {0,1,2,4}. The exact comparison:

| Menu | Constant registers | Two directions | Three | Four |
|---|---:|---:|---:|---:|
| Plane | 4 | 12 | 0 | 8 |
| Tetrahedron | 4 | 12 | 0 | 0 |

Every two-direction register gives 8 contacts in each chosen direction. Every genuine four-direction register gives 4 in each direction. The 8 plane registers using all four have a simple rule: take the XOR of the occupied labels inside the coordinate plane P; apply one of the two order-three rotations of P; add any of its four elements. This is legal because a weight-four conflict containing exactly two labels from P has local XOR equal to their nonzero difference h, and the rotation sends h to a different direction difference. If all four labels are in P, their local XOR is zero. The other cases contain no pair in P. This rule is surjective: the local XOR h is realized by an h-pair in P together with an h-pair in the other coset. The replay exhausts all registers, so there are no additional genuinely four-direction ones at this size.

## Lift through an arbitrary injective-on-the-menu label quotient

Let φ:F₂^m→F₂^k be a linear surjection, injective on the allowed menu D. Compress a parent word by taking its coordinate parity on every fiber of φ. This descends H_m onto H_k: parity and label XOR both descend, and a linear section on coordinate labels lifts any element of H_k. Given a legal register on H_k with menu φ(D), choose for each parent upstairs the unique inverse direction in D of its projected register.

To check legality, a conflict upstairs would require two differing directions i,j and a weight-four parent difference containing both i,j. Its compressed difference lies in H_k, has weight at most four, and cannot have weight zero: zero compression gives equal decisions upstairs. Hence its weight is four (a nonzero word in H_k has minimum weight four), no coordinates of its support collide, and the compressed conflict contradicts the downstairs register. Each load scales by the common size of the compression fibers.

For an affine plane menu, translate it to a linear P, then take k=3 with φ injective on P. By the [independent-block theorem](https://github.com/eliottcassidy2000/math/blob/119844b4a4f31daee327b37f23194b7fb77bb02f/research/heraclitus-witt-saturated-direction-quotient-and-independent-switches.md), one may use different Q₈ patterns on different blocks. The restriction of compression to a block is still onto H₃: choose a linear section containing P. On the corresponding eight-coordinate support, any H₃ codeword is even on both P-cosets, since its projected XOR in the one-dimensional quotient is zero and its whole weight is even. Thus the section lies in the downstairs compression of the block direction space. Every block has 24 distinct lifted options, including 8 balanced four-direction options. With q=2^(n/4+1−m) blocks, this gives at least 24^q registers, at least 8^q of them balanced. For a prescribed plane in Q₁₆ these are lower counts 576 and 64, not exact upper bounds.

## Exhaustive Q₈ replay

Start from any unassigned parent, choose its color, and for each weight-four difference containing that chosen label and any distinct candidate label, remove the candidate at the other parent. Pick the smallest remaining domain first; all possible assignments are traversed. Histogram keys list the four named loads in order.

```js
function replay(){
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function count(n,D){
 const H=Array.from({length:1<<n},(_,x)=>x).filter(x=> !(pop(x)&1) && !Array.from({length:n},(_,i)=>x>>i&1?i:0).reduce((a,b)=>a^b,0));
 const A=H.map((x,i)=>H.flatMap((y,j)=>i!==j&&pop(x^y)===4?[[j,D.reduce((m,d,k)=>m|((x^y)>>d&1?1<<k:0),0)]]:[]).filter(([j,m])=>pop(m)>=2));
 const s=Array(H.length).fill(-1),h={},ex={};let found=0;
 function dfs(M,left){
  if(!left){let k=D.map((_,j)=>s.filter(p=>p===j).length).join(',');h[k]=(h[k]??0)+1;ex[k]??=s.slice();found++;return;}
  let i=-1,best=5;M.forEach((m,j)=>{if(s[j]===-1&&pop(m)<best){i=j;best=pop(m);}});
  for(let k=0;k<D.length;k++)if(M[i]>>k&1){s[i]=k;let L=M.slice(),ok=true;
    for(const [j,a] of A[i])if(s[j]<0&&(a>>k&1)){L[j]&=~(a&~(1<<k));if(!L[j]){ok=false;break;}}
    if(ok)dfs(L,left-1);s[i]=-1;
  }
 }
 dfs(Array(H.length).fill((1<<D.length)-1),H.length);
 return {H,found,h,ex};
}
return {flat:count(8,[0,1,2,3]),skew:count(8,[0,1,2,4])};
}
const out=replay();
if(out.flat.found!==24||out.skew.found!==16||out.flat.h['4,4,4,4']!==8||out.skew.h['4,4,4,4'])throw Error('menu census');
console.log(out.flat.h,out.skew.h);
```

Archive lenses: [odd-prime rotating contractions](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/research/odd_prime_rotating_affine_branches_saturated_transport_span_20261214.md) prompt the nontrivial rotation instead of a static coordinate read; [the tetrahedral two–three flag quotient](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/01-canon/theorems/THM-3067-tetrahedral-modular-two-three-flag-quotient-and-origin-loss.md) distinguishes affine-plane flags from their unordered shape; [Collatz exact first fibers](https://github.com/eliottcassidy2000/math/blob/4c4a0b12a8dc85a46e695035be03c7ae0cf8ed52/research/collatz-no-seam-projection-and-first-complete-fibers.md) separates a projected match from a real matched pair. The construction offers legal finite contact directions, not arithmetic gluing.
