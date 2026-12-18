# Two Fano shores require a shared collision quotient beyond the eight-dimensional bound

This applies the [selected-product criterion](https://github.com/eliottcassidy2000/math/blob/eea58f4b2148b1a7dff973cdb74ca9f0b8d260ae/research/witt-symmetric-pair-marks-finite-field-clique-budget.md) to the [first-42 Paley torus](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/research/first-42-three-flat-tiling-quotients-and-Paley-flags.md). Over F2, preserve the cubic product of three square-zero generators for each directed triangle in Paley(7). The smallest dimension of a shared quotient is exactly **12**. In contrast, the seven marks on either Fano shore alone need only **8**, which is optimal.

The tournament has arc differences 1,2,4 mod 7. Its 14 cyclic triples are the translates of {0,1,3} and {0,2,3}, each a Fano plane. The dimension-eight criterion is a binary rank-three vector for each vertex, such that each marked triple is a basis: a surviving cubic injects its own eight-dimensional square-zero box, which must then be the entire quotient. Each vertex pair is marked together, so the vectors must be the seven different nonzero vectors of F2³. Their dependent triples are another Fano plane. The exact seam census is:
    
| Number of its lines that are directed triangles | Distinct dependent systems |
| --- | ---: |
| 1 | 14 |
| 4 | 14 |
| 7 | 2 |

Thus no assignment works on both shores. To meet a single shore, choose the other shore as the dependence plane; the two planes share no triples. A Fano plane on seven points admits binary coordinates (or the two cases can be read directly from the last row of the replay). This shows how two individually minimal charts lose compatibility upon gluing, rather than simply requiring more ranks in every chart.

For the upper bound use
```
B = F2[x,y,z,w]/(x²,y²,z²,w²,zw).
```
It has dimension 12 and is the fiber product of the two cubic boxes over their shared square-zero x,y box. Give the vertices 0,…,6 the linear forms with binary masks 1,2,3,4,5,10,7 in variable order x,y,z,w. Each cyclic triple is a basis in at least one of the two projections, so its product is nonzero. This is genuinely a quotient of the source: the named forms generate x,y,z,w.

## Why dimensions 9, 10 and 11 cannot work

Write J for the radical of a putative quotient of dimension <12, and let V=J/J², E=J²/J³, W=J³. Then J⁴=0: if any product of four radical elements survived it would inject a square-zero box of dimension 16. The graded cubic map is an alternating map Λ³V→W. Every scalar 3-form obtained by applying a functional on W has all its contractions in the subspace E*⊂Λ²V* (dual to the surjective product Λ²V→E). Thus e=dim E is at least the dimension of the span of these contractions.

Every nonzero scalar 3-form has contraction rank at least three. Rank three means it is the volume form pulled back from a three-dimensional quotient of V. The assertion follows by quotienting by the kernel of its contraction map. Rank four is impossible: every 3-form in dimension four is decomposable, since fixing a nonzero volume 4-form identifies 3-forms with contractions by vectors. For a volume form of rank three, its contraction space is Λ²U for a three-dimensional U⊂V*. This space determines U (take the span of the linear factors of its nonzero two-forms). Two distinct such U have Λ²U spaces intersecting in dimension at most one: a common nonzero two-form is decomposable and its factor plane belongs to U∩U'. Over F2 there is only one volume form for each U.

All pairs of vertex labels lie in some marked triple. Hence they have distinct nonzero images in V. If every surviving mark were read by a single rank-three volume form, its three-dimensional quotient would give the already excluded labelling. Now consider f=dim W:
* If f=1, its nonzero 3-form must have rank at least five. Both dim V and e are at least five, giving 1+5+5+1=12.
* If f≥2 and dim V≥5, then e≥4. Otherwise every nonzero 3-form would have rank three and the same contraction space, hence all forms would be identical. This gives at least 1+5+4+2=12.
* If f≥2 and dim V=4, take two independent forms. The sum of their contraction spaces has dimension at least five, giving at least 1+4+5+2=12. In dimension at most three there cannot be two independent forms at all.

This lower bound works for filtered as well as graded quotients; J⁴=0 ensures that the cubic products depend only on their linear classes in V. The twelve-dimensional fiber product above is therefore optimal.

## Exact replay of the seam census and witness

```js
const T=[];
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++){
  const f=(i,j)=>[1,2,4].includes((j-i+7)%7);
  if(f(a,b)===f(b,c)&&f(b,c)===f(c,a))T.push([a,b,c]);
}
const H={};function walk(P,U){
 if(P.length===7){
  const k=T.filter(([a,b,c])=>(P[a]^P[b]^P[c])===0).length;
  H[k]=(H[k]||0)+1;return;
 }
 for(let z=1;z<=7;z++)if(!(U>>z&1))walk([...P,z],U|1<<z);
}
walk([],0);
if(T.length!==14||JSON.stringify(H)!=='{"1":2352,"4":2352,"7":336}')throw Error('census');
const P=[1,2,3,4,5,10,7], D=([a,b,c])=>a&&b&&c&&a!==b&&a!==c&&b!==c&&(a^b^c)!==0;
const proj=n=>(n&3)|((n>>1)&4);
if(!T.every(t=>D(t.map(i=>P[i]&7))||D(t.map(i=>proj(P[i])))))throw Error('upper bound');
```

Divide labelled counts by |GL(3,2)|=7·6·4=168: a line system determines binary addition (the third point on the line through two different nonzero vectors is their sum), so exactly 168 labellings give each system. This is a case where a low-cost shared register works by preserving two different projections, not by declaring the two charts equivalent. This calculation does not address prime-gap heights, the arithmetic comparison, or unrestricted tournament path counts.
