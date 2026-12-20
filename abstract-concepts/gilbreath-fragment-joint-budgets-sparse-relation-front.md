# Few relations also bound simultaneous Gilbreath fragment budgets

[Cauchy's scalar shared-sign credit](https://github.com/eliottcassidy2000/math/blob/664985427c76e91f0aeba598f193a260baa3e300/research/cauchy-gilbreath-fragment-credit-few-relations.md) fixes one syndrome, then minimizes a weighted loss. Buying the same affine phase across several separate deadlines requires keeping a vector, not replacing it by one sum.

Encode legal choices by Hx=b over F₂. Consider q prescribed linear costs (or the sign-reversed credits), all minimized simultaneously. For a fragment whose vector of changes is one-signed, orient its bit so that the cost of deviating from its preferred sign is nonnegative in all q coordinates. Call the other columns conflicts. Fix any admissible assignment of the conflicting fragments first. The residual parity condition is now a fixed syndrome for the aligned columns, and all residual correction vectors are nonnegative. Among any witness choose a support-minimal witness with the same or smaller costs coordinatewise. Its selected columns are independent: if a nonempty subset XORs to zero, deleting it maintains the syndrome and cannot hurt any of the budgets. Thus each surviving Pareto cost has a witness with at most c aligned deviations, where c is the rank of the aligned columns. This is exact for any number of costs. No such bound holds on the conflicting bits: with no relations and n copies of (1,−1), each cardinality is Pareto optimal.

Two exact algorithms follow. Enumerate conflicting bits and independent aligned supports of size at most c; or keep the Pareto frontier per syndrome, discarding dominated partial vectors after each fragment. The latter works even for conflicts (each continuation adds the same vector to both compared partial states in a given syndrome). The frontiers may be large, so there is no runtime promise polynomial in rank or number of budgets. For a single aligned syndrome-column type keep only nondominated vectors, not just one preferred scalar representative. This is a local simultaneous-threshold check; it does not by itself solve adaptive stopping times with changing endpoints.

## A prime-anchored example that requires a vector

Use Cauchy's six facing sites from the verified binary plateau anchored at 21,701, with base bits (0,1,0,0,0,0). The syndrome for the surviving-one word is (1,1); column types are (11,11,10,10,01,01), using the two parallelogram checks. Assign artificial pairs of weights:
```
(9,1), (1,9), (3,3), (8,8), (3,3), (8,8).
```
The entire lower Pareto frontier is (9,1), (1,9), (6,6). One type-11 deviation earns one of the first two; choosing the cheap type-10 and type-01 deviations earns the third. The separate budgets ≤(6,6) are feasible only at the third point. No nonzero nonnegative scalar weighting exposes it: the average of the first two points is (5,5), strictly smaller in each coordinate, so at least one endpoint beats (6,6) under every such weighting. Thus even all scalar extrema, plus the true prime anchor for the uncorrected strip, do not replace the separate deadline check. The weights and corrections are synthetic, not measured on a second prime strip.

Three new archive analogies: [tropical tournament objectives](https://github.com/eliottcassidy2000/math/blob/5db47ac04e3f40b427d3629f8c74073552e7f87e/04-computation/tropical_info_23.py) retain path costs, but one scalar min-plus evaluation keeps only a supported optimum; [Erdős #151 bead gluing](https://github.com/eliottcassidy2000/math/blob/477dbd910782a00cd911a5e641def9f0f809d22f/05-knowledge/results/riemann_erdos151_bead_phase_double_bipartite_criterion_20261212.md) separates a local boundary obstruction from a global exterior obstruction; [Berggren ray incomparability](https://github.com/eliottcassidy2000/math/blob/477dbd910782a00cd911a5e641def9f0f809d22f/05-knowledge/results/ternary_berggren_20260925.md) distinguishes incomparable legal cases from choosing one numerical clock.

## Replay

```js
const pareto=v=>{const u=[...new Map(v.map(x=>[x.join(),x])).values()];return u.filter((x,i)=>!u.some((y,j)=>j!==i&&y.every((a,k)=>a<=x[k]))).map(x=>x.join()).sort().join(";")};
function front(H,W,s,c,sparse){const n=H.length,J=W.map(w=>w.some(x=>x<0)&&w.some(x=>x>0));const V=[];for(let m=0;m<2**n;m++){let h=0,k=0,w=W[0].map(()=>0);for(let i=0;i<n;i++)if(m>>i&1){h^=H[i];k+=!J[i];w=w.map((x,j)=>x+W[i][j]);}if(h===s&&(!sparse||k<=c))V.push(w);}return pareto(V);}
const H=[3,3,1,1,2,2], W=[[9,1],[1,9],[3,3],[8,8],[3,3],[8,8]];
if(front(H,W,3,2,false)!=="1,9;6,6;9,1")throw Error("witness");
let seed=13;const draw=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>7)%n;
for(let t=0;t<500;t++){let n=2+draw(7),c=1+draw(3),q=2+draw(2);const h=Array.from({length:n},()=>draw(2**c)),w=h.map(()=>Array.from({length:q},()=>draw(11)-5)).map(v=>v.every(x=>x<=0)?v.map(x=>-x):v);let s=draw(2**c);if(front(h,w,s,c,true)!==front(h,w,s,c,false))throw Error("front mismatch");}

console.log(front(H,W,3,2,true));
```
The 500 synthetic cases check equality of the complete frontiers after the support reduction.
