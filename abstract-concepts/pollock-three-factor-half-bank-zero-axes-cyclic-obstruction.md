# The three-factor zero axes expose two non-Ferrers half-banks

The [two-factor signed Ferrers theorem](https://github.com/eliottcassidy2000/math/blob/eb9695ce7a61099dfc1a9e7c055d1b3cf7d9d8af/research/pollock-zero-target-half-density-ferrers-crt-classification.md) describes every avoiding half-bank and the single nonzero three-factor sign cube. Add the zero axes and coordinate planes in that three-factor model, retaining **one fixed nonzero magnitude on each factor**, so the labels are `{-1,0,1}³` times those magnitudes. All three characteristics are greater than three. A four-index sum and cube sum of zero is then exactly four sign vectors with sum zero: each coordinate sum is an integer between −4 and 4, so vanishing mod its characteristic forces that integer to vanish, and the cube read introduces no extra condition.

At maximum size the origin is absent and exactly one from each antipodal pair is chosen (13 labels). Any included antipodals yield a four-slot obstruction by using each twice at distinct physical indices of a periodic bank. Fix the three axis signs to be positive by independent reflections.

**There are exactly 14 labeled avoiding choices with these axis signs, or 112 before normalizing signs.** Twelve are weighted comparisons: choose one of the six strict orders of the three positive axis weights, then put its largest weight either above the sum of the other two or below. The other two are genuinely cyclic. They select:
- the positive axis labels;
- the three `++` labels on the coordinate planes;
- one of the two directed 3-cycles of mixed signs on those planes;
- the four full-support labels with at least two plus signs.

The mixed plane labels in either cyclic bank themselves sum to zero. Thus **four-term avoidance allows a three-term zero sum**, and no linear functional can be positive on the whole bank. Taking two copies of the three-term relation also gives a six-slot obstruction at the same signs. This contrasts with the two-factor acyclic orientation and shows precisely where a strict-weight or Ferrers generalization breaks. The distinction uses the zero planes: merely classifying the full-support sign cube cannot see it.

## Exact count and weighted/cyclic separation

Once the axes are pinned, there are 2¹⁰ antipodal choices to check. Each multiset of four vectors can be split into two unordered pairs (allowing repetition). Store the pair sums; failure occurs if zero occurs or two of them are negatives. Thus the test is exhaustive. Six ordered weight comparisons and the two inequalities on the largest weight give twelve distinct strictly weighted banks (weights 4,2,1 and 4,3,2, in all permutations, realize them). The two cyclic configurations are verified without any weight search: the three selected mixed plane vectors sum to zero, so they cannot have strictly positive scores.

```js
const V=[];
for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
 const u=[x,y,z];if(u.find(Boolean)===1)V.push(u);
}
const W=[[4,2,1],[4,3,2]].flatMap(a=>[
 [a[0],a[1],a[2]],[a[0],a[2],a[1]],[a[1],a[0],a[2]],
 [a[1],a[2],a[0]],[a[2],a[0],a[1]],[a[2],a[1],a[0]]
]);
const good=[],cyclic=[];
for(let m=0;m<1<<V.length;m++){
 const A=V.map((v,i)=>v.map(x=>x*(m>>i&1?-1:1)));
 if(A.some(v=>v.filter(Boolean).length===1&&v.includes(-1)))continue;
 const seen=new Set;let legal=true;
 for(let i=0;i<A.length&&legal;i++)for(let j=i;j<A.length;j++){
  const s=A[i].map((x,k)=>x+A[j][k]);
  if(s.every(x=>!x)||seen.has(s.map(x=>-x).join(","))){legal=false;break;}
  seen.add(s.join(","));
 }
 if(!legal)continue;
 good.push(m);
 if(W.some(w=>A.every(v=>v.reduce((s,x,i)=>s+x*w[i],0)>0)))continue;
 const p=A.filter(v=>v.filter(Boolean).length===2&&v.includes(-1));
 const cube=A.filter(v=>v.every(Boolean));
 if(p.length!==3||[0,1,2].some(i=>p.reduce((s,v)=>s+v[i],0)!==0)
    ||cube.some(v=>v.filter(x=>x===1).length<2))throw Error(m);
 cyclic.push(m);
}
if(good.length!==14||cyclic.length!==2)throw Error([good,cyclic]);
console.log({good,cyclic});
```

Like the [Erdős 361 safe-set construction](https://arxiv.org/html/2612.28414v1#S2.SS2), the definition of a forbidden completion is part of the data. Unlike the full subset-sum problem, here a three-term relation does **not** invalidate a chart that only forbids exactly four terms. This is a local 27-label classification, not a classification for all magnitudes, nor a positive Pollock bound.

## Global extension: a directed-four-cycle test with arbitrarily many magnitudes

Return to the full product of three odd fields, or the associated CRT unit and zero strata. For every nonzero magnitude in every factor choose a positive sign. Make a complete tripartite graph on the three sets of nonzero magnitudes and orient its edges arbitrarily. Now fill a half-bank by the following choices:
1. For a label with one, two or three nonzero coordinates, accept it if more of its nonzero coordinates are positive than negative.
2. For a label with exactly two nonzero coordinates of opposite signs, accept it iff the edge points from its positive magnitude to its negative magnitude. Exclude the origin.

This always takes exactly one member of each nonzero global antipodal pair. **It avoids the four-slot zero target if and only if the oriented tripartite graph has no directed 4-cycle.** This classifies the whole majority-with-oriented-ties family, not all arbitrary half-banks.

Proof. At each prime the four local values must split into opposite pairs, by the factorization of the cubic sum under zero ordinary sum. Thus each individual magnitude, including when magnitudes repeat, has as many positive as negative occurrences. In particular the four labels have total signed score zero. Every admitted label has nonnegative score, and only a mixed two-coordinate label has score zero. The four labels must therefore give a balanced multiset of four directed graph edges. Such a multiset decomposes into directed cycles, and no loop or length-two cycle exists in this oriented tripartite graph. Four edges can only be a single directed four-cycle. Conversely, four directed edges on such a cycle give exact sign cancellation at every magnitude, hence opposite pairing locally and an admitted zero target. As before, CRT lifts the pairings to exact opposite values in every higher prime-power cylinder pulled back from the fields.

In particular orient all edges cyclically between the three parts. Every directed cycle then has length divisible by three, so there is no directed four-cycle, even with arbitrarily large parts. Pick any magnitude in each part: their three mixed labels sum to zero in every factor. This gives a family of maximal-density four-slot avoiders that cannot be represented by any consistent ordering of the magnitudes or any strictly positive real separating score. The microscopic two cyclic banks are exactly the one-magnitude case of this construction.
