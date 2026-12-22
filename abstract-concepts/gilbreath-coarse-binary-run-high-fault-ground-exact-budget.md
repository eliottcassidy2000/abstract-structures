# Complete fixed binary single-high fault frontier, including the physical ground

**Proved for the complete latent single-high register with trusted span, not prime realization.** Extends the [run-sensitive binary frontier](https://github.com/eliottcassidy2000/math/blob/54c4224c2df019fd19c5a0ca881dd59b397b7589/research/hadamard-gilbreath-coarse-binary-single-high-run-frontier.md) and its explicit open range d>=2r.

There are K ordered ambiguous slots, one being high. The target is a nonconstant known binary word on these K possible positions. On the boundary cycle let T=2r be its number of color transitions, and G the ground boundary identifying the two physical endpoint sites. Each physical non-span interval is an unordered boundary pair, with two copies exactly when the pair uses G. All other pairs have capacity one. Assume interval reports distinguish high from low. Required minimum Hamming distance d is between opposite-color slots only.

## Formula

For 1<=d<T the exact price is Td/2 (the earlier theorem). For T<=d<=K it is
- if G is not a transition: Td - binom(T,2);
- if G is a transition: t d - binom(t,2) + max(0,d-2t), t=T-1.

For d>K recovery is impossible. A constant target costs zero regardless of d. These formulas optimize physical fixed count, not interval width or adaptive protocols.

## Why the ground gives two different capacities

Each adjacent opposite-color pair requires degree at least d at its transition boundary. There is at least one nonground transition, whose total possible physical degree is K, proving the upper distance limit. Any two opposite-color slots define a cut through a proper nonempty subset of the T transition boundaries. A bank which protects *every* such cut suffices; the following constructions do so.

Case 1: G is not a transition. Summing degrees of T transitions counts at most binom(T,2) internal edges twice, giving the lower bound Td-binom(T,2). Buy the entire transition clique. Then add d-T+1 common hub copies, each joined to every transition. The K-T nontransition vertices provide K-T+1 hub copies because G can use both physical endpoint lifts. Every cut splitting a>=1 transitions on one side and T-a>=1 on the other has a(T-a)>=T-1 clique edges and at least min(a,T-a)>=1 per hub copy. The price and distance are exact.

Case 2: G is a transition. Let t=T-1 be the number of nonground transitions. Their degree sum costs at least td-binom(t,2) since only the ordinary clique among them counts twice. Ground can have at most 2t contacts to these vertices, so needs at least max(0,d-2t) other edges, none contributing to the preceding degree sum. This yields the lower bound. Buy the complete clique among t nonground transitions, and both G contacts to each. Each nonground transition has degree t+1=T. Buy rho=d-T common nontransition hubs joined once to all t nonground transitions (rho<=K-T). Finally join G once to each of e=max(0,d-2t) distinct purchased hubs (e<=rho, including t=1).

To check cuts, place G on the outside and let a of the t nonground transitions be inside. If 1<=a<t, clique plus doubled G contacts give a(t+2-a)>=T and each of the rho hubs contributes at least one crossing, so distance >=T+rho=d. If a=t, the original doubled G contacts contribute 2t; every one of the e added G-to-hub edges yields at least one crossing on its two-edge path to a nonground transition, independent of hub placement. Thus distance >=2t+e>=d. If a=0 both shores cannot have a transition and the cut doesn't separate opposite colors. The argument covers T=2 as well.

Example K=8,T=4 at d=8: price 26 if G is nontransition but 23 if G is transition. The second bank contains the three nonground transition clique edges, six physical ground contacts, four common hubs with three contacts each and two extra G-to-hub contacts. This demonstrates precisely why the compressed target word alone (up to rotation) no longer determines the high-fault price; the physical marked cut matters.

## Exhaustive independent replay

Checked every nonconstant word at K=2,...,5 and every subset of physical intervals, including both ground lifts. 498,888 banks, 228 target/distance parameter checks.
```js
const price=(K,T,g,d)=>d<T?T*d/2:!g?T*d-T*(T-1)/2:(T-1)*d-(T-1)*(T-2)/2+Math.max(0,d-2*(T-1));
const pop=x=>{let q=0;while(x){x&=x-1;q++}return q};
let checks=0,banks=0;
for(let K=2;K<=5;K++){let E=[];for(let a=0;a<=K;a++)for(let b=a+1;b<=K;b++)if(a||b!==K)E.push([a,b]);
for(let m=1;m<(1<<K)-1;m++){let C=i=>(m>>i)&1,T=0;for(let i=0;i<K;i++)T+=C(i)!==C((i+K-1)%K);let g=C(0)!==C(K-1),D=[];
for(let i=0;i<K;i++)for(let j=i+1;j<K;j++)if(C(i)!==C(j)){let s=0;E.forEach(([a,b],k)=>{if((a<=i&&i<b)!==(a<=j&&j<b))s|=1<<k});D.push(s)}
let opt=Array(K+1).fill(Infinity);for(let B=0;B<(1<<E.length);B++){banks++;let d=Math.min(...D.map(x=>pop(x&B)));for(let j=1;j<=Math.min(K,d);j++)opt[j]=Math.min(opt[j],pop(B))}
for(let d=1;d<=K;d++){checks++;if(opt[d]!==price(K,T,g,d))throw Error("price")}}}
if(checks!==228||banks!==498888)throw Error("count");
```

## Historical transfers
- [E7 directed pentagon versus quotient hole](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/e7-c5-h7-obstruction-layer-and-euler-totient-atoms-codex-s100.md): the cycle-space support and quotient metagraph have distinct incidence. Similarly the cyclic transition word and its two physical ground lifts are not interchangeable; the latter changes the budget.
- [June Farey perfect products and the first reduced K3,3 seam](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/farey-perfect-product-obstruction-codex-s143.md): graph edge count alone does not decide a forbidden minor. Here the capacity lower bound is not sufficient until explicit common hubs protect every relevant cut.
- [Corrected Szegő finite-alphabet fair-extractor endpoint](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/amm12592-C-eq-1-szego-rigidity-kills-all-periods-not-divisible-by-6-opus-S4.md): endpoint nonattainment must not imply an infimum gap; the corrected historical claim is explicitly stated in that note. Analogously our d=T seam changes the construction; extrapolating a low-distance formula beyond its proven range is invalid. The high-distance bound has its own matching attaining bank.

No prime adjacency or infinite Gilbreath wall is assumed.
