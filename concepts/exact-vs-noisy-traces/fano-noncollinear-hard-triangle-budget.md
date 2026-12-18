# Exact common budget for a hard triangle in the Fano plane

The [unequal collinear frontier](https://github.com/eliottcassidy2000/math/blob/1261716ad4978d98b54c0da774b6e5842213e383/research/projective-plane-collinear-unequal-pareto-frontier.md) does not apply to a noncollinear triangle. For the Fano plane, the common-degree frontier for a hard triangle has a constant-size test at **every** integer line budget. Lines may repeat, and the other four points each require at least b hits. The result concerns this restricted menu, not prime-edge regeneration.

## The rule

Let N be at least the [uniform b-cover budget](https://github.com/eliottcassidy2000/abstract-structures/blob/4437a9a2123eccfb1455a4488a05c4f5d2ba0a8c/concepts/exact-vs-noisy-traces/marked-projective-plane-multicover-all-orders.md). Set

    z0=max(0,ceil((3b−N)/2)),  W=N−z0,
    H=floor((2W−b)/3),        Δ=2W−b−3H.

The best common hard degree is either H or H−1. To test H, check the at most four nonnegative pairs i,j with 2i+j≤Δ:

    z=z0+i,  X=W−i−b−j,  m=max(0,b−z).
    Write X=3a+r, 0≤r<3, and set g(x)=max(m,x,2x−X+H).
    Reject this pair if X<0; otherwise accept it iff
    (3−r)g(a)+r g(a+1)≤W−i.

One accepting pair certifies H; if none accepts, H−1 is optimal. In particular, b=2 and N=6 give hard degree 3 (compared with 2 for collinear rivals), and b=2 with N=7 still gives only 3, although the incidence bound H is then 4.

## Proof

The seven lines fall into three secants, three tangents and one external line. Write x_i for the secant opposite hard point i, y_i for its tangent, and z for the external line's multiplicity. Let X=sum x_i, Y=sum y_i. The tangent triple meets at the one ordinary point not on the three secants, so Y≥b. The ordinary point on secant i is also on tangent i and the external line, so x_i+y_i+z≥b. Summing those three constraints gives N+2z≥3b, hence z≥z0. The hard point i receives X−x_i+y_i; their total is 2X+Y≤2(N−z)−b. This proves the bound H and that reaching it requires 2i+j≤Δ for i=z−z0 and j=Y−b.

For fixed z,X and target h, the combined count w_i=x_i+y_i must be at least max(m,x_i,2x_i−X+h). This is convex as a function of x_i. Balancing the three nonnegative integer x_i with sum X minimizes the total required w, since moving a unit from a larger argument to a smaller one cannot increase the sum. Once the total required w is at most N−z, distribute the remaining counts as tangents. This proves the exact feasibility check at H.

To attain H−1, use z=z0 and X=W−b=3a+r. Write L=floor((b−r)/3). The two per-pair lower bounds are now max(m,a,a+L−1) and max(m,a+1,a+L+1). If L≤0 these are just max(m,a) and max(m,a+1); their sum with multiplicities is at most W, because X≤W and 3m≤W. If L≥1, put A=a+L−1; the bounds become max(m,A) and max(m,A+2). For m≤A the sum is at most W since 3L≤b−r. For m≥A+2 it is 3m≤W. In the only intermediate case m=A+1 it is 3m+r, and W−3m=b+r−3L≥2r. This proves the one-hit error bound and completes the formula.

## Archive ties

The [concept index](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/README.md) and [mixed-direction card](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction) suggest keeping the secant–tangent pairing instead of three independent pencils. Three archive transfers were considered: [affine last-two Smith laws](https://github.com/eliottcassidy2000/math/blob/b0de9200124847fb7f627648ba12faf4b6d833fc/05-knowledge/results/hilbert12_affine_plane_last_two_smith_20261210.md) identify missing directions but measure torsion rather than nonnegative budgets; the [nonagon exchange dictionary](https://github.com/eliottcassidy2000/math/blob/b0de9200124847fb7f627648ba12faf4b6d833fc/05-knowledge/results/cauchy_gilbreath_nonagon_affine_line_switch_dictionary_20261212.md) prompts balancing paired line directions; the [polynomial branch incidence tree](https://github.com/eliottcassidy2000/math/blob/b82507b10ea79994446275a9051962aa89de3c96/05-knowledge/results/polynomial_critical_injectivity_incidence_tree_20261019.md) motivates preserving the shared incidence mark before summing. None is used as an estimate on primes.

## Exhaustive small replay

```js
function bound(b,N){
 const z=Math.max(0,Math.ceil((3*b-N)/2)),W=N-z;
 const h=Math.floor((2*W-b)/3),delta=2*W-b-3*h;
 for(let i=0;2*i<=delta;i++)for(let j=0;j+2*i<=delta;j++){
  const X=W-i-b-j,m=Math.max(0,b-z-i);if(X<0)continue;
  const a=Math.floor(X/3),r=X%3;
  const g=x=>Math.max(m,x,2*x-X+h);
  if((3-r)*g(a)+r*g(a+1)<=W-i)return h;
 }
 return h-1;
}
const lines=[];
for(let i=1;i<=7;i++)for(let j=i+1;j<=7;j++){const k=i^j;if(j<k)lines.push([i,j,k]);}
function brute(b,N){
 let best=-1,v=Array(8).fill(0);
 function rec(i,k){
  for(let a=i===6?k:0;a<=k;a++){
   for(const x of lines[i])v[x]+=a;
   if(i<6)rec(i+1,k-a);
   else if([3,5,6,7].every(x=>v[x]>=b))
    best=Math.max(best,Math.min(v[1],v[2],v[4]));
   for(const x of lines[i])v[x]-=a;
  }
 }
 rec(0,N);return best;
}
let checked=0;
for(let b=1;b<=6;b++)for(let N=7*Math.floor(b/3)+3*(b%3);N<=18;N++){
 if(bound(b,N)!==brute(b,N))throw Error([b,N,bound(b,N),brute(b,N)]);
 checked++;
}
console.log(checked);
```
