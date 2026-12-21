# Whole-site erasures: the complete physical-location budget of the 100-panel wheel

Extend [Weil's one-erasure comparison](https://github.com/eliottcassidy2000/math/blob/0354be047fd1660b81d7229950d938bd9e826e7b/research/weil-gilbreath-hundred-panels-one-erased-physical-anchor.md) and the [composite anchor factor-set construction](https://github.com/eliottcassidy2000/abstract-structures/blob/a83f33736060f0adc3d3ebfb2c5736741715c8be/abstract-concepts/gilbreath-nine-sites-composite-residue-optimum.md). Keep the full unanchored wheel and the panelwise planted-apex test. One erasure loses the entire composite reading at a physical site, and no site is read twice.

With e erasures and t=e+1, the exact minimum number of sites is
```
10t − min(t,21)       for 1≤t≤25.
```
It is impossible for t>25. This is a finite certificate; the lower bound concerns the panelwise model and does not claim a lower bound against a different joint inference from raw consecutive-prime data.

## Proof
The eight isolated panels have pairwise disjoint supports, and each needs at least t sites because a wrong tape survives when every observation in its panel is erased. The pair ending 435817 and 435859 has supports of size 25 apiece and common support of size 21. Its union needs at least 2t−min(t,21). An isolated panel has only 25 sites, so t>25 cannot work even with unlimited precision.

For the matching construction, in each isolated panel any single tagged site can distinguish all opposite-apex tapes if given a suitable composite modulus. The same holds on each exclusive site of the paired panels for its own panel, and on each of the 21 common sites for **both**. This additional fact is verified by factoring the candidate absolute sites exactly. At a proposed anchor i, a prime q is a veto for a tape if q divides S_i−A_i+A_j for some candidate site j. At a fixed location pack enough such primes into one modulus. One shared site counts for both panels; fill the remaining demand from each exclusive shore. Each panel retains at least one individually sufficient read after any e losses.

## Sharp modulus ceilings at minimum site count
At the optimal site count each panel has exactly t reads. Each selected site must therefore work by itself for that panel, since one can erase all its other reads. A shared site must work by itself for both panels. Among the 21 common sites the sorted least composite moduli are:

| Ranks | Least modulus on that tier |
|--:|--:|
| 1 | 24769 |
| 2 | 244001 |
| 3 | 674591 |
| 4 | 1109811 |
| 5–15 | 11468047 |
| 16–20 | 12817229 |
| 21 | 34404141 |

The first four shared locations in order are 435679, 435733, 435731, 435763. Every exclusive site can be certified with modulus 11468047, and every isolated-panel site with modulus at most 177. The sharp ceiling is therefore the tier for rank min(t,21). For example two erasures need 27 sites and smallest largest modulus 674591; 20 erasures need 189 sites, whereas 21 need 199 because all 21 shared sites have already been used. At 24 erasures the count is 229, with no further erasure possible.

These modulus minima use prime factors below 435559 on the overlapping pair, with unit tests valid at every actual site of that pair; the matching modulus actually uses only small factors. For isolated panels the upper-bound certificates use factors at most 177. No minimum over probes invalid on the actual prime tape is implied. The product minimizer branches on a tape not yet rejected and considers every available prime that vetoes it. Taking prime powers cannot help.

## Three older mechanisms
- [Erdős #23 terminal flow](https://github.com/eliottcassidy2000/math/blob/14ab1806f9a8ad62e9bddb70fab6b3e6b6d520e8/05-knowledge/results/slack_seminar_erdos23_terminal_flow_all_outside_orders_20261210.md): count shared capacity across a cut before paying for an exclusive supply. Here the common support is a saturating capacity of 21.
- [Lonely-runner fine pinch](https://github.com/eliottcassidy2000/math/blob/14ab1806f9a8ad62e9bddb70fab6b3e6b6d520e8/07-reflections/the-fine-pinch-is-a-local-LP-clearance-and-the-first-spreading-window-s556o.md): the maximal admissible perturbation is controlled by the first exhausted margin. Here the isolated size-25 panel imposes the first absolute failure, rather than the precision of the overlap.
- [24-cell rooted width transfer](https://github.com/eliottcassidy2000/math/blob/14ab1806f9a8ad62e9bddb70fab6b3e6b6d520e8/research/mondrian-24-cell-rooted-tree-width-transfer-62.md): a shared address can route demand while preserving independent local coordinates. Here CRT lets one physical address carry multiple prime constraints; it does not mean they cost one scalar digit.

## Replay
Begin with both pieces of the previous [composite-anchor replay](https://github.com/eliottcassidy2000/abstract-structures/blob/a83f33736060f0adc3d3ebfb2c5736741715c8be/abstract-concepts/gilbreath-nine-sites-composite-residue-optimum.md), but omit its final section beginning const A=rows.find and change the factor cap in the remaining code from 185543 to 435559. Then append:

```js

const A=rows.find(x=>x[0]===435817),B2=rows.find(x=>x[0]===435859),N2=A[1]+B2[1],mask=(1n<<BigInt(N2))-1n;
function opt(L,n,M,upper=null){
 const eps=Array.from({length:n},(_,j)=>1n<<BigInt(j)).map(b=>L.filter(([q,m])=>b&m));
 let loc=upper;
 function go(z,prod,chosen){
  if(loc!==null&&prod>=loc)return;
  if(z===M){loc=prod;return;}
  let opts=null;for(let j=0;j<n;j++)if(!(z&(1n<<BigInt(j)))){const C=eps[j].filter(([q,m])=>loc===null||q*prod<loc);if(!C.length)return;if(opts===null||C.length<opts.length)opts=C;}
  for(const [q,m] of opts)go(z|m,prod*q,chosen);
 }
 go(0n,1n,[]);return loc;
}
const z=[];for(const i of A[2])if(B2[3].has(i)){
 const U=A[3].get(i),V=B2[3].get(i),L=[...new Set([...U.keys(),...V.keys()])].sort((a,b)=>a-b).map(q=>[BigInt(q),(U.get(q)??0n)|((V.get(q)??0n)<<BigInt(A[1]))]);
 z.push([i,String(opt(L,N2,mask))]);
}
z.sort((a,b)=>Number(BigInt(a[1])-BigInt(b[1])));
const list=["24769","244001","674591","1109811",...Array(11).fill("11468047"),...Array(5).fill("12817229"),"34404141"];
if(z.map(x=>x[1]).join()!==list.join())throw Error("shared cost table");
for(const [p,n,S,m] of rows){
 const full=(1n<<BigInt(n))-1n;
 for(const [i,v] of m){
  if((p===435817||p===435859)&&A[3].has(i)&&B2[3].has(i))continue;
  const mode=(p===435817||p===435859)?11468047n:177n;
  const K=opt([...v].sort((x,y)=>x[0]-y[0]).map(([q,m])=>[BigInt(q),m]),n,full);
  if(K===null||K>mode)throw Error("single-panel certificate missing");
 }
}
console.log(z);
```
