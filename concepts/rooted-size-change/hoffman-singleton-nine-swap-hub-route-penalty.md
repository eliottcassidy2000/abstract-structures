# Nine-swap Hoffman–Singleton bank graph: three rounds, with a physical-hub penalty

**Finite exact.** This refines the [rooted size-change shore card](https://github.com/eliottcassidy2000/abstract-structures/blob/85874ff65749381c6d7c01703e052374244e0a1b/concepts/rooted-size-change/hoffman-singleton-optimal-bank-exchange-shore-frame.md). Use the [verified shore census and replay](https://github.com/eliottcassidy2000/math/blob/5e0515344cdf143bc56b9a7777b02d673345d75b/research/hoffman-singleton-optimum-bank-exchange-and-equiangular-shores_20261215.md) and the single-orbit result there as input. A state is a shore S with its omitted physical hub h named, representing the bank S minus h. Join states when one simultaneous replacement of at most nine reads suffices; intermediate states must all be optimal.

For distinct shores S,T the only possible exchange at radius nine has intersection 15. It exists exactly when neither omitted hub belongs to the other shore: otherwise a common physical read is lost and at least ten swaps are needed. Inside a shore every distinct pair is adjacent. Thus for a cross-shore pair of states (S,h),(T,k) that is not adjacent, the exact number of two-step paths is

* an internal change on S, followed by a cross-shore move, if legal;
* a cross-shore move followed by an internal change on T, if legal;
* plus, for each U different from S,T meeting both in 15 and avoiding both h and k, the cardinality of U minus the union of S and T.

The last term counts legal choices of U's omitted hub. In particular, even knowing that S and T can exchange in the compressed shore graph does not give the physical shortest-route count.

From any fixed bank, the distances to all targets break down by shore intersection as follows:

| Intersection | Distance 0 | Distance 1 | Distance 2 | Distance 3 |
|---|---:|---:|---:|---:|
| 25 | 1 | 24 | 0 | 0 |
| 15 | 0 | 500 | 2605 | 20 |
| 10 | 0 | 0 | 3115 | 10 |
| 0 | 0 | 0 | 0 | 25 |
| **Total** | **1** | **524** | **5720** | **55** |

The diameter is exactly three. The 30 targets with a noncomplementary shore at distance three are a hub-dependent delay: for the 20 targets in the intersection-15 row a shore-only route would even take just one round. Each distance-two target has between 3 and 128 distinct shortest routes. The minimum 3 is attained by 80 targets; removing any two intermediary banks cannot break all two-step routes to any remaining former distance-two target. These exact counts follow from the short addition below to the pinned source's orbit replay. That replay enumerates every bank, and transitivity takes any source to the first state; no numerical eigensolver is used.

Append within the source's JavaScript block, after it defines A (shores), bit, V and pop:

```js

const bb=A.flatMap(S=>V.map((_,h)=>h).filter(h=>S&bit[h]).map(h=>[S^bit[h],h,S]));
const D=new Array(bb.length).fill(-1), q=[0], g=bb.map(()=>[]);
for(let i=0;i<bb.length;i++)for(let j=0;j<i;j++){
 const [a,h,S]=bb[i], [b,k,T]=bb[j]; if(S===T|| (S&bit[k])===0n&&(T&bit[h])===0n&&pop(S&T)===15){g[i].push(j);g[j].push(i);}
}
const ways=bb.map(()=>0);ways[0]=1;D[0]=0;
for(let i=0;i<q.length;i++){const v=q[i];for(const w of g[v]){if(D[w]<0){D[w]=D[v]+1;q.push(w);}if(D[w]===D[v]+1)ways[w]+=ways[v];}}
const hist={};bb.forEach(([b,k,T],i)=>{let key=[pop(T&bb[0][2]),D[i],ways[i]].join();hist[key]=(hist[key]??0)+1;});console.log(g[0].length,hist);

```

### Three older tools to carry forward
- [marked chip-firing sink](https://github.com/eliottcassidy2000/math/blob/4b8fe93e55341be90177ea493cb9775e453e230b/07-reflections/three-avenues-even-graph-cycle-sandpile-cut-zeta-spectrum-through-the-observer-opus-20260630.md): the sink is part of the addressed problem. Here the omitted hub likewise belongs in the state before writing any path equation. We do not import the archival direct-sum language about mod-2 cut and cycle spaces.
- [Golay cap secant multiplicities](https://github.com/eliottcassidy2000/math/blob/3a472a4ef8db787803c7fb6d58ff18199ad336e2/05-knowledge/results/fermat_golay_midpoint_caps_paley_secant_rule_20261212.md): a quotient incidence can be measured by counting physical completions with multiplicity. Here the secant analogue is the number of allowed intermediate hubs, not one path per intermediate shore.
- [Pell parameter descent for the target-graph cubic](https://github.com/eliottcassidy2000/math/blob/6d34fcf11349da01304c1f96fc02d286693e1165/01-canon/theorems/THM-3573-polynomial-target-graph-pell-parameter-descent-classification.md): field-level factor data in the archived cubic descend to a polynomial row only under a unit-numerator test. Analogously but not identically, a legal shore route must pass a separate lift test at each prescribed endpoint.

This is about motion among already optimal banks. It changes neither the 24-read optimum nor the conditional degree-57 bounds, and asserts nothing about physical sheets on the sextic.
