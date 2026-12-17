# The shortest equal-sum collision gives the exact charged-trade threshold

For a finite allowed set S of integer center marks, with at least three distinct marks, let h(S) be the smallest h for which two *different* h-entry multisets in S have the same sum. Repetitions are allowed, and an actual trade can use a subset of S. Then the least number of switches in an irreducible rectangle trade with a nonzero component transfer is exactly **2h(S)**. It can be realized on **8h(S)+2 physical sites**, with every subbatch connected and the full wheel. The prime lift preserves the affine shape of S, not its absolute values. This generalizes the [three fixed-center result](https://github.com/eliottcassidy2000/math/blob/8c9de0152c19a6c0ae63d5501438f1da1ab964dc/research/weil-gilbreath-fixed-three-center-trade-charge-threshold.md).

For example S={0,1,10,11} gives h=2, so four switches suffice, using **all four** centers. Any three-center subalphabet needs at least twenty switches for a charged trade. For S={0,1,K,K²,…,K^r}, with K≥2 and r≥1, one has h=K: for h<K base-K digits cannot carry, and K copies of 1 equal one K and K−1 zeros. Thus even four centers can impose arbitrarily large charged thresholds.

## Lower bound and realization

On an alternating component of the old/new length pairings, each parity covers the same length labels. Its two center multisets have equal cardinality and equal sums. A component whose counts differ uses at least h(S) pairs from either parity. The global center counts balance because every switch retains its own center. Thus if any component is charged at least two are charged, and at least 2h switches are required. At equality there are exactly two charged components with opposite transfers.

Take shortest colliding multisets (P_i) and (N_i), enumerated in any order for i mod h. They have disjoint support, since otherwise cancellation would shorten the collision. Set x_0=0, x_(i+1)=x_i+P_i−N_i and y_i=x_i+P_i. Then old edges (x_i,y_i) see color P_i and new edges (x_(i+1),y_i) see color N_i, using the difference y−x. If any x repeats before a full turn, the intervening old and new colors give a shorter collision. If any y repeats, the same argument on y_(i+1)−y_i=P_(i+1)−N_i gives a shorter collision. Thus this is a simple alternating label cycle. Encode its two index banks as actual length labels x and T−y for a sufficiently large T, making them disjoint, so pair sums are T minus the colors.

Take a fresh translated copy of the construction, reversing old and new. Translation means adding the same offset to both x and y indices before encoding, so the color stays unchanged. Pair each old edge with a same-color new edge in the *other* copy. This gives 2h switches with four distinct length labels at every switch. A palette-preserving subbatch propagates along each alternating component, since a label used on one parity must be used on the other. It then propagates across the assigned switches between the two copies. Hence only the empty and full batches preserve the palette. Larger batches, if desired, follow by the documented [same-center subdivision](https://github.com/eliottcassidy2000/math/blob/8c9de0152c19a6c0ae63d5501438f1da1ab964dc/research/weil-gilbreath-fixed-three-center-trade-charge-threshold.md).

## Physical lift on the sharp site count

At each switch, old lengths a,b and new lengths c,d obey a+b=c+d. For its two low sites use u and u+a−d, and for its two high indices use u+a and u+c; swapping the highs gives the two prescribed new lengths. For a pair of marked edges we may simultaneously swap the names of its two lows and two highs. This reverses both within-rectangle spacings. Arrange the rectangles in the [nested 4k+2-site word](https://github.com/eliottcassidy2000/abstract-structures/blob/2954b14f0ada01d75adfa27ecd706fd8f469a1f3/research/gilbreath-mixed-center-rectangle-trades-sharp-4m-plus-2-sites.md), k=2h. Orient each next rectangle so its signed low spacing is opposite to the preceding rectangle's signed high spacing. Then the two untouched joins with the same variable part cannot have the same label. Both spacer joins differ by nonzero fixed gaps. All other unwanted coincidences are non-identical affine equations, avoided by choosing translations and the two spacers off their finitely many hyperplanes. The marked switches are nested and individually connected, so every subbatch stays one cycle. The usual [Green–Tao progression lift](https://annals.math.princeton.edu/2008/167-2/p03) yields the prime labels and full wheel. This does not assert an induced cycle or a consecutive-prime occurrence.

## Replay of the shortest-relation realization

```js
function collision(S,max){
 for(let h=2;h<=max;h++){
  const M=new Map(),Q=[];
  function go(start,left,sum){
   if(!left){if(M.has(sum))return [M.get(sum),Q.slice()];M.set(sum,Q.slice());return null;}
   for(let i=start;i<S.length;i++){Q.push(S[i]);const m=go(i,left-1,sum+S[i]);Q.pop();if(m)return m;}
  }
  const f=go(0,h,0);if(f)return f;
 }
}
function replay(S,bound){
 const pair=collision(S,bound);if(!pair)throw Error("no collision");
 const [P,N]=pair,h=P.length,X=[],Y=[];
 let x=0;
 for(let i=0;i<h;i++){X.push(x);Y.push(x+P[i]);x+=P[i]-N[i];}
 if(x||new Set(X).size!==h||new Set(Y).size!==h||P.some(p=>N.includes(p)))throw Error("simple primitive component");
 for(let i=0;i<h;i++)if(Y[i]-X[(i+1)%h]!==N[i])throw Error("colors");
 return {h,P,N,X,Y};
}
for(const S of [[0,1,10,11],[0,1,9,81],[0,1,12,144,1728],[0,2,5],[0,3,9,19,33]])console.log(S,replay(S,15));
```

Archive connections: the [Collatz energy controls](https://github.com/eliottcassidy2000/math/blob/7baf224d332cf64097cdcd9f4f22b4890b08b62e/04-computation/experiments/collatz_blueprint_20260921_energy.py) distinguish a first exact obstruction from arbitrary later repetitions; the [ternary norm graph](https://github.com/eliottcassidy2000/math/blob/7baf224d332cf64097cdcd9f4f22b4890b08b62e/05-knowledge/results/nemenyi_ternary_norm_graph_full_automorphism_and_incidence_20261211.md) emphasizes keeping the named incidence, here the old/new counts on each component; the [Golay/Leech paths](https://github.com/eliottcassidy2000/math/blob/7baf224d332cf64097cdcd9f4f22b4890b08b62e/05-knowledge/results/paley_history_polynomials_20261130/GLUING.md) distinguish globally equal endpoints from independence of individual switches, here ruled out by propagation between two copies.
