# Nine whole one-sided coverage erasures preserve Moore packet LP uniqueness

**Conditional on the 90-site mod-five equality layout in a hypothetical Moore-57 graph.** This extends [the full two-margin nonnegative-real decoder](https://github.com/eliottcassidy2000/math/blob/381cdd5113d9e5b2263ea058cc75dfc84a0fdaef/research/moore57-support90-grid-margins-linear-program-unique.md) and uses [the same-sign two-step charge](https://github.com/eliottcassidy2000/math/blob/8523bdbf97f1bd6517e1c60c36e009e4d196213c/research/moore57-support90-cross-packet-hidden-trade-44.md) and [the 49-edge bound](https://github.com/eliottcassidy2000/abstract-structures/blob/fc7f36aeb5b34aaed383805ba6c02d6abcced111/abstract-concepts/moore57-mod-five-packet-edge-boundary-negative-source-pair-veto.md). Keep the two named five-anchor incidence matrices. Keep *every* column-side coverage vector. On the row side erase the entire coverage vector for any nine packets. The true cross-packet adjacency is still the unique nonnegative real feasible matrix. No row sum is needed for the erased rows, and the decoder does not observe the zero-packets.

## Proof

Let X be the true adjacency and Y another nonnegative real feasible matrix. Draw the decrease graph on entries X>Y, all actual edges of X. In an observed row or column that changes, there are both increases and decreases (sum the 45 coverage entries; each incidence block has size five). A decreased block's five anchors must be covered by increasing blocks. Distinct blocks intersect at most once, so at least five blocks increase. Conversely choosing an increasing block shows at least five decrease.

Write k for the number of rows with a decrease, l for the number of columns with a decrease, and x for the number of these rows whose vector was erased. If k=x, increases can only lie in erased rows too: an observed row with increases needs a decrease. Changing any column would then require ten different erased rows, five increasing and five decreasing. Hence k>x.

Every decreased column has degree at least five in the decrease graph. Among the k decreased rows, the k−x observed ones have degree at least five and the x erased ones at least one. A packet with decrease degree at least five has at least two old same-sign neighbors (old cross degree = same-sign degree + 3). Summing within the 49-edge bank gives k−x≤49 and l≤49. A decreased observed row and its at least five neighboring columns force k≥21 and l≥5: the other four neighbors in each of those columns must be disjoint. In the other direction, a decreased column has at least max(0,5−x) observed decreased rows; their other column neighbors are disjoint, giving l≥1+4 max(0,5−x).

On the shore with k decreased packets and x erased vectors, let F(k,x) be an upper bound on pairs still available for the opposite decrease centers. Exclude these four disjoint categories in the **old** graph:
- Shared support anchor. Among 5k incidences over 45 anchors this costs at least 45 binom(q,2)+rq, where 5k=45q+r and 0≤r<45.
- An internal same-sign edge. There are at least e=max(0,2(k−x)−49) of these, by the observed decreased packets' degrees.
- A two-step path through a same-sign packet in that shore. The induced degrees sum to at least 2e, so the cost is at least max(0,2e−k).
- A common zero-packet neighbor. The pointwise zero-packet degree law is 19+3a when a is same-sign degree. Each observed decreased packet contributes at least 25 contacts; the x erased ones contribute at least 19. They use 955 zero-packet sites, so the charge is at least max(0,25k−6x−955).

A repeated pair within or across common-neighbor categories would be a four-cycle; a pair with a direct edge and a common neighbor would be a triangle. Thus F is binom(k,2) minus all four charges. On the other shore use F(l,0).

The total decrease edge count is at least m=max(5l,5(k−x)+x). Therefore each available pair bound must support the minimum of the sum of binom(degree,2) on the opposite shore, given those lower degree bounds and total m. This convex minimum is found by adding one at a time to a currently smallest degree. The exact bounded replay below finds no allowed triple (k,l,x). Using the shared total on both shores matters: merely charging ten pairs per observed center leaves a false candidate when four vectors are erased. No claim that nine is sharp.

## What the Gilbreath half-time read loses one bit higher

The [dyadic triangle test](https://github.com/eliottcassidy2000/abstract-structures/blob/ca0a31cc15a3e33885d05b1a70cf090527b16419/abstract-concepts/moore57-support90-cross-packet-hidden-trade-41-and-gilbreath-carry.md) cancels the entire first half of the comparison flags modulo four. Modulo eight exactly one early syndrome remains. Indeed let Δ=E−1 and let e_t(i)=max(0,x_t(i)−x_t(i+1)), so x_(t+1)=Δx_t+2e_t. The early contribution to x_h(i)+x_h(i+h)−x_(2h)(i) is the evaluation at i of
```
2(1+E^h−Δ^h) Σ_(t<h) Δ^(h−1−t)e_t
 ≡ 4 E^(h/2) Σ_(t<h) (1+E)^(h−1−t)(e_t mod 2)    (mod 8)
```
for dyadic h≥2. Thus the one shifted syndrome `(x_h−Δ^h x₀)(i+h/2)/2 mod 2` exactly accounts for the early contribution at this precision. A real absolute-difference countercheck at h=4 is the pair of starting tapes
```
14,18,3,22,23,15,0,2,11
14,10,3,22,23,15,8,10,11.
```
They agree modulo eight at every source and have the same aggregated late contribution 4 mod 8. Their three reads are respectively (7,0,1) and (3,0,1): the triangle is 6 versus 2. Those are synthetic integer tapes, not consecutive-prime observations.

## Archive contrasts

- [Polygon runner winding clocks](https://github.com/eliottcassidy2000/math/blob/df7a33e5f03a97788c3a8882dde911e39fe8c3fe/05-knowledge/results/runner_area_clock_20261020j/check.py): period endpoints are marked rather than guessed from a rounded trajectory; here a one-sided named read survives erasure of part of the other side.
- [Farey ceiling packing measure](https://github.com/eliottcassidy2000/math/blob/df7a33e5f03a97788c3a8882dde911e39fe8c3fe/05-knowledge/results/affine_smith_farey_ceiling_exact_logarithmic_packing_measure_20261210.md): the usable capacity comes from disjoint addressed contributions, akin to counting each excluded pair only once.
- [Hermite slice audit](https://github.com/eliottcassidy2000/math/blob/df7a33e5f03a97788c3a8882dde911e39fe8c3fe/05-knowledge/results/kps_s24_stein_modules_keller_20261111/audit/a8_slice_hermite.py): integer rescaling retains the derivative read without sacrificing the underlying coefficient identity; here passing from mod four to mod eight makes the single previously hidden syndrome visible.

## Exact pair-budget replay
```js
const C2=n=>n*(n-1)/2;
function available(k,x){
 const q=Math.floor(k/9),r=5*k%45, e=Math.max(0,2*(k-x)-49);
 return C2(k)-45*C2(q)-rq(q,r)-e-Math.max(0,2*e-k)-Math.max(0,25*k-6*x-955);
}
function rq(q,r){return r*q;}
function cost(n,x,total){
 const d=Array.from({length:n},(_,i)=>i<x?1:5);
 for(let w=5*(n-x)+x;w<total;w++)d[d.indexOf(Math.min(...d))]++;
 return d.reduce((s,t)=>s+C2(t),0);
}
for(let x=0;x<=9;x++)for(let k=Math.max(21,x+1);k<=49+x;k++)
 for(let l=Math.max(5,1+4*Math.max(0,5-x));l<=49;l++){
  const m=Math.max(5*l,5*(k-x)+x);
  if(available(k,x)>=cost(l,0,m)&&available(l,0)>=cost(k,x,m))
   throw Error(JSON.stringify({k,l,x}));
 }
```
