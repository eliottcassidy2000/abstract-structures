# When the dyadic repair runs out of unused cells

Work in the [Gilbreath literal comparison model](https://github.com/eliottcassidy2000/abstract-structures/blob/c1d4b28dced31cea8a51be07c700bb7bda6905e2/abstract-concepts/gilbreath-balanced-theta-dyadic-parallel-repair.md). The old lie is spent and a nontrivial series class is identified. The final fixed bank requires Hamming distance D=2e+u+1 for e new errors and u marked erasures. This time a **globally fresh** comparison must be absent from the first panel and used at most once in the final batch. The [renewed-noise stacking result](https://github.com/eliottcassidy2000/math/blob/f0828a3fd5027bd6107bbb876894483bc8ada8a1/research/gilbreath-dyadic-theta-cubic-exact-renewed-noise-repair_20261215.md) permits repetitions; the constraint here is different.

## An all-size lower bound on the first-panel surplus

On N=2^m sites, let G be the full graph of literal nonwrapping strides 1,2,…,2^(m−1), and let P be any connected bridgeless first graph with N+s distinct edges. Then the number of vertices of P-degree at least three is at most 2s, since the degree excess over two sums to 2s.

At a P-degree-two vertex v, its two incident edges form a two-edge cut, so they belong to the same suspect class and toggling the sign of v exchanges precisely those two hypotheses. Consequently only a comparison incident to v can separate these two fault locations. A globally fresh distance-D bank requires at least D available incident comparisons, but at most deg_G(v)−2 remain. Every vertex with deg_G(v)≤D+1 must therefore be a branching vertex of the first panel.

At the endpoints the physical degree is m. For 1≤i<N/2 it is m+1+floor(log₂ i), with reflected degrees on the other side: all m forward strides are available and the backward count depends on the distance to the boundary. Thus for D=m+q, where −1≤q≤m−2, there are exactly 2^(q+2) compulsory branching vertices, giving **s≥2^(q+1)**. In particular an N+1 first panel can never attain fresh distance m, irrespective of how its three paths or two cycles are drawn. For any fixed panel, a degree-two site additionally certifies at least max(0,D+2−deg_G(v)) nonfresh reads on its branch if distance D is required there. These are necessary conditions, not sufficiency of a surplus allowance.

## Exact eight-site frontier with N+1 first reads

At N=8 the legal graph has 17 comparisons. Among connected bridgeless nine-read first panels:
- distance 1 needs exactly 2 fresh repair reads in the worst branch;
- distance 2 needs exactly 4;
- distance 3 or more is impossible with all reads fresh.

For attainment, use the [balanced theta on paths](https://github.com/eliottcassidy2000/math/blob/e9a944ea3fc8e620fee2459ec74edc1eaa6b5234/research/gilbreath-dyadic-theta-small-endpoints-freshness-cutoff.md) 0–1–3–7, 0–2–6–7, 0–4–5–7. When one branch is flagged, each of its two interior vertices has at least two unused physical comparisons to a different branch. A query to the other branch acts on the quotient as a reference-to-interior chord. Read each once for D=1 and twice on *different named physical edges* for D=2. For the lower bound at D=2, a series class of at least four already costs at least four by the degree bound. Otherwise the first panel must have three classes of exactly three. It is then a balanced theta, and in its three-site quotient the two internal sites are joined only by the **spent** first-panel edge. The fresh quotient is a star, so each leaf needs degree two and four reads are compulsory. Fresh D=3 is ruled out by s≥2 above. Exhaustive census gives 566 connected bridgeless panels, 79 with optimal fresh distance-one cost two, and **only three** with finite fresh distance-two cost; all three cost four.

## Minimum necessary repetitions at the unrestricted eight-site budget

Keep the displayed balanced theta, now permit repeated cells and demand the unrestricted budget ceil(3D/2). On a branch let f,g be the numbers of available fresh reference chords at its two interior sites. The quotient has three chord types: between its two leaves, or from either leaf to the reference. At even D=2k, the optimal total forces weight k on all three types. At odd D=2k+1, two types have weight k+1 and one has weight k. The leaf-to-leaf edge is an old cell, so put the smaller odd weight there; that maximizes the number of usable fresh chords. The exact minimum nonfresh count is
```
even D: k + (k−f)_+ + (k−g)_+;
odd D:  k + (k+1−f)_+ + (k+1−g)_+.
```
In the displayed theta the worst pair (f,g), up to order, is (2,3). For D=3 this gives exactly one nonfresh read at total five final reads, versus no entirely fresh solution even with a larger batch. This separates the cardinality budget from the availability of physical cells.

### Three older lenses
- [Square-sum degree laws at 8 and 9](https://github.com/eliottcassidy2000/math/blob/cdd1d59640afc802a0ba9ae0ab3351b04564ea4f/01-canon/theorems/THM-4505-small-graphs-encoding-arithmetic-square-sum-zigzag-fences-collatz-alphabet.md): a few named endpoints determine an exact obstruction even when a total edge bound misses it.
- [Keller shadows and pinned contacts](https://github.com/eliottcassidy2000/math/blob/20fbebe1a27d30538d88191351dfacbd18dfae74/05-knowledge/results/chanpak_jacobian_unit_hinges_20261128/README.md): an abstract comparison present after projection can still be absent in the physical menu; signs alone cannot synthesize it.
- [Eight-port Hall redraws](https://github.com/eliottcassidy2000/math/blob/5309da0566211434a24df354d64f7118db792f1a/05-knowledge/results/weil_hajos_block_redraw_parity_gaussian_20261211.md): keeping track of the actual fresh slots, rather than just a count before conditioning, changes which repairs are available. Here there is no probability approximation.

## Exact eight-site replay

The feasible parity tapes are normalized at the last site. Enumerate all nine-edge first panels, discard those with a cut of size at most one, then test every possible first syndrome up to translating the true tape to zero. For each branch enumerate all subsets of unused cells and compute the pairwise signature distance.

```js
const N=8,E=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let d=j-i;if((d&(d-1))===0)E.push([i,j]);}
const M=E.length, full=(1<<M)-1;
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const code=Array.from({length:1<<(N-1)},(_,s)=>E.reduce((w,[x,y],k)=>w|((((s>>x)^(s>>y))&1)<<k),0));
const bridgefree=new Map(), stats={};
for(let p=0;p<=full;p++)if(pop(p)===9){
 if(code.slice(1).some(x=>pop(x&p)<2))continue;
 const free=full^p, masks=new Set(), goal=[0,0,0,0];
 for(let e=p;e;e&=e-1){
  const q=e&-e, A=code.filter(x=>pop((x&p)^q)===1);
  if(A.length<2)continue;const C=[];
  for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)C.push((A[i]^A[j])&free);
  C.sort((x,y)=>x-y);if(masks.has(C.join()))continue;masks.add(C.join());
  const poss=Array(4).fill(Infinity);
  for(let w=free;w;w=(w-1)&free){const d=Math.min(...C.map(q=>pop(w&q)));for(let j=1;j<=Math.min(3,d);j++)poss[j]=Math.min(poss[j],pop(w));}
  for(let j=1;j<=3;j++)goal[j]=Math.max(goal[j],poss[j]);
 }
 const k=goal.slice(1).join(",");stats[k]=(stats[k]??0)+1;
}
console.log(E.length,stats);
```
