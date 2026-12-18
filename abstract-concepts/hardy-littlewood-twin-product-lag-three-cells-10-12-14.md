# Lag-three twin-product cells at 10, 12 and 14 blocks

In the [short-block signless product observer](https://github.com/eliottcassidy2000/math/blob/b2b63c74dfa37620c4ab455b87314761354b3713/research/heraclitus-hardy-littlewood-product-tests-unflagged-lies.md), one wrong product and bounded log-errors ε on the others lead to exact minimax error coefficient D/2. Here D is the largest shortest odd closed-walk length in the graph after at most two edge deletions, over all vertices. The [optimal ten-block cell](https://github.com/eliottcassidy2000/math/blob/1fd96034f4dd0eabfb194fde2d36c496bc62be8e/research/heraclitus-hardy-littlewood-product-tests-unflagged-lies.md#addendum-the-best-lag-three-ten-block-cell-has-amplification-92) attains 9/2. The same minimum holds at 12 and 14 blocks at budget 3N/2 with lag at most three.

| N | All cubic banks at lag ≤3 | Survive one lie | counts by D=9,11,13,15 |
|---:|---:|---:|---|
| 6 | 2 | 0 | — |
| 8 | 12 | 0 | — |
| 10 | 83 | 27 | 6,21,0,0 |
| 12 | 466 | 211 | 5,92,114,0 |
| 14 | 2901 | 1385 | 7,458,626,294 |

The 12-block witness (indices start at zero) is

    0-1 0-2 0-3 1-2 1-4 2-4 3-5 3-6 4-7 5-6 5-8 6-8 7-9 7-10 8-11 9-10 9-11 10-11

The 14-block witness is

    0-1 0-2 0-3 1-2 1-3 2-4 3-6 4-5 4-7 5-7 5-8 6-8 6-9 7-10 8-9 9-11 10-12 10-13 11-12 11-13 12-13

Taking disjoint consecutive cells preserves the required deletion property, largest separation three, and D≤9 even with two deletions distributed arbitrarily across the entire bank. Every even N≥20 is a sum of 10, 12, 14: this holds for 20,22,24,26,28 and extends by 10. Thus the bounded amplification is available for **every even length from 20 onward**, not just multiples of ten. It is an upper bound for general N, not a sharp constant at every N. The underlying concentration estimates for actual twin-prime products remain open.

A universal lower bound at the minimum cubic read budget is D≥7 even without a lag limit. If D≤5, delete two edges at a cubic vertex v to leave only neighbor u. Any odd closed walk from v of length ≤5 must go from u around a triangle and return to v. The triangle cannot use v, so the other two neighbors of u must be adjacent. Vary v over the three neighbors of u. Its neighborhood is then complete, forcing the component to be K4 by cubicity. Deleting a matching of two edges leaves a bipartite 4-cycle, contradiction.

## Exact replay

The degree lower bound forces every optimum-budget even-order graph to be cubic. At each leftmost vertex, enumerate exactly the required number of remaining forward neighbors within lag three. Check each two-edge deletion in the bipartite double cover.

~~~js
function solve(n){
 const D=Array(n).fill(0),E=[],hist={};let total=0;
 function check(){
  total++;let max=0;
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
   const G=Array.from({length:2*n},()=>[]);
   E.forEach(([u,v],h)=>{if(h!==i&&h!==j)for(let s=0;s<2;s++){
    G[2*u+s].push(2*v+1-s);G[2*v+1-s].push(2*u+s);
   }});
   for(let v=0;v<n;v++){
    const Q=[2*v],a=Array(2*n).fill(-1);a[2*v]=0;
    for(let z=0;z<Q.length&&a[2*v+1]<0;z++)for(const u of G[Q[z]])if(a[u]<0){
     a[u]=a[Q[z]]+1;Q.push(u);
    }
    if(a[2*v+1]<0)return;
    max=Math.max(max,a[2*v+1]);
   }
  }
  hist[max]=(hist[max]||0)+1;
 }
 function visit(i){
  if(i===n){check();return;}
  const L=[];for(let j=i+1;j<n&&j<=i+3;j++)if(D[j]<3)L.push(j);
  function choose(k,r){
   if(r===0){visit(i+1);return;}
   for(let j=k;j<=L.length-r;j++){
    const v=L[j];D[v]++;E.push([i,v]);
    choose(j+1,r-1);E.pop();D[v]--;
   }
  }
  choose(0,3-D[i]);
 }
 visit(0);return [total,hist];
}
for(const [n,want] of [[6,[2,{}]],[8,[12,{}]],[10,[83,{9:6,11:21}]],
 [12,[466,{9:5,11:92,13:114}]],[14,[2901,{9:7,11:458,13:626,15:294}]]]){
 if(JSON.stringify(solve(n))!==JSON.stringify(want))throw Error(n);
}
~~~

Three archive analogies: [Gilbreath pair-read components](https://github.com/eliottcassidy2000/abstract-structures/blob/9c81a8fd5200444d3917e92aea05753be0f484f3/abstract-concepts/gilbreath-moment-adaptive-fault-and-pair-read-budgets.md) use the unsigned difference kernel instead of the alternating signless kernel; [the Heawood–Petersen perimeter code](https://github.com/eliottcassidy2000/math/blob/main/research/gauss-heawood-petersen-perimeter-distance.md) uses distance after reporting rather than simply increasing the number of views; and the [aliquot–Collatz phase seam](https://github.com/eliottcassidy2000/math/blob/1c57c70210b839d62119fe159971ed117902d7a7/research/aliquot-collatz-shadow-prime-rays-and-phase-seams.md) suggests looking for stable small modules that can be juxtaposed without tying their error budgets together.
