# Tournament refinement: one reflected seam versus a rotating orbit

## Setup

Replace each vertex v of a finite tournament by a nonempty tournament B_v, with all cross-block arcs following the coarse arrow. Work with binary edge chains of the *underlying complete graph*: a cycle is an even-degree edge set, not necessarily a directed walk. Collapse P sends cross edges to their coarse edge and internal edges to zero. It commutes with boundary. The unrestricted shortest lift of any cycle z has |z| edges: choose one representative per block, and note that each supported coarse edge needs at least one fine edge.

## A converse costs exactly one edge at most

Suppose g is a compatible arrow-reversing involution. It fixes at most one coarse vertex, because it cannot fix both endpoints of an arc. In exchanged blocks choose representatives as a g-pair. At a fixed coarse vertex v choose a fixed child if one exists. These choices already make the representative lift equivariant unless v exists without a fixed child.

In the remaining case choose an exchanged pair w, g(w) in B_v. For each g-pair of edges incident to v choose w as the endpoint of one and g(w) as the endpoint of the other. Lift every coarse edge to its assigned fine edge. For an input cycle the parity of the lifted incidences at w and g(w) is equal: their sum is the degree of v mod 2. Add the internal edge between the two exactly when that parity is odd. This gives one fixed binary linear rule, commutes with g on cycles, and has P composed with it equal to the identity. Its matrix consists of an edge embedding and one parity row.

For an invariant input z the cost is exactly |z| + (deg_z(v)/2 mod 2). For the lower bound when the extra bit is 1, a putative |z|-edge lift must use exactly one edge over each supported coarse edge and no internal edges. Choose one child from each transposed pair in B_v as a shore. Each pair of coarse incidences at v then contributes one endpoint to this shore. Odd total contradicts even degree at all its children. The constructed section attains the bound. The invariant triangle on v,u,g(u) thus forces 4/3 worst stretch for n≥3. A simple invariant pentagon through v costs 6/5. When v does not exist or has a fixed child the optimum is 1.

The same rule composes through any tower of compatible involutions. Once a fixed coarse vertex has no fixed child, there is no fixed fine vertex anywhere, and no fixed vertex can reappear at a later stage. Consequently these coherent sections spend at most one extra edge over the entire tower, not one per level. If an invariant transitive triangle has the split vertex as its middle, all fine 2-faces over that triangle are transposed in pairs. Every invariant fine 2-chain projects with coefficient zero there. Cycle-level splitting therefore does not imply a section on filled face chains.

For the full compatible signed symmetry group an equivariant cycle section still exists. The orientation-preserving subgroup N has odd order: a nontrivial involution would reverse the arc of a transposed pair. If N has index two, Cauchy's theorem gives an involution outside N. Sum the N-conjugates of the preceding involution-equivariant section in F₂. The odd sum remains a section and commutes with the chosen involution because it normalizes N. This argument does **not** preserve its support bound.

## Odd rotation: exact support in every dimension

Now let an odd cyclic group act trivially on the coarse tournament and on each fibre by tournament automorphisms. Assume that in each B_v there is a shortest orbit of length q_v and that q_v divides the length of every orbit in B_v. This holds for cyclic odd prime-power groups. On a coarse face σ set Q_σ = lcm{q_v:v in σ}. In particular Q_σ is the maximum for the prime-power case.

Choose and label one shortest orbit in each block by residues mod q_v, with the same group generator adding one. For σ, take the **diagonal orbit** of fine faces having child label j mod q_v at every v in σ, with j ranging mod Q_σ. These faces are distinct. The projection coefficient is Q_σ mod 2 = 1. Deleting the child in one block leaves each diagonal face over the remaining coarse face Q_σ/Q_(σ minus v) times, an odd multiplicity. Thus this simultaneous choice is a linear chain section. This applies either to the full simplex or to the complex of transitive subsets: a transitive coarse face stays transitive when one child is taken from each block.

For the lower bound, any fine face over σ with the same dimension has exactly one child in each participating block. Its orbit length is the lcm of those individual orbit lengths, hence a multiple of Q_σ. An invariant lifting of a chain must include an odd number of these fine faces over each supported σ, so at least Q_σ. Distinct coarse faces have disjoint preimages in the same dimension. The exact invariant minimum for every input chain (and cycle) is therefore Σ_(σ in its support) Q_σ, attained by one linear section.

In particular, three blocks each with a free orbit of length q and no smaller orbit yield optimum graph-cycle stretch q, even though there is no reflection. This is realized by taking a q-vertex circulant tournament in each block, with an arc from i to j when j−i mod q lies between 1 and (q−1)/2. Full rotation symmetry is not subject to a universal 4/3 support bound.

## Composite groups: local minima need not fit together

For simultaneous rotation by C15, take a coarse triangle A,B,C with orbit lengths {3,5}, {3}, {5}, respectively. These are actual oriented blocks: use circulant subblocks and direct all edges from A's 3-orbit to A's 5-orbit. The smallest fine orbit costs for AB, AC and BC are 3, 5 and 15, summing to 23. But the first two low-cost choices meet different orbits of A.

An invariant lift of weight below 33 must avoid AB-orbits landing in A's 5-orbit and AC-orbits landing in its 3-orbit, since either such orbit costs 15 before the two other required edges. It also cannot include an internal edge orbit joining the two A-orbits: that costs 15 on top of at least 23. Thus all incidence into A's 3-orbit from outside that orbit comes via AB, and its parity is odd because AB is supported. This is impossible for a cycle. Choosing A's 3-orbit and using diagonal lifts gives weight 3+15+15 = 33. In the rank-two calculation inside A, the smallest cost is not the sum of three independent interface readings: one must also match the named orbit. This is the precise limit of the prime-power formula without its divisibility hypothesis.

## Archive and comparison

- [Gauss's tournament refinement example](https://github.com/eliottcassidy2000/math/blob/bbd1f740f3e7ae1df01318afaa00055343e28a32/research/gauss-tournament-refinement-cycle-ports-and-hypergraph-archive.md) already exhibits the reflected four-edge lift. Here the optimal linear rule, exact invariant cost and tower bound generalize it. Its named links also explain why full face information is separate from the binary cycle register.
- [The general chain-split and hypergraph recursion](https://github.com/eliottcassidy2000/math/blob/bbd1f740f3e7ae1df01318afaa00055343e28a32/research/tournament-refinement-equivariant-splits-and-hypergraph-recursion.md) gives a product of augmentation-one vectors. The diagonal-orbit section here replaces the product when the orbit labels share a clock: lengths 3 and 9 cost 9 rather than 27.
- [The sharp Petersen all-depth stretch](https://github.com/eliottcassidy2000/math/blob/a6fc5ffa20070a183f808d0415a5d180eeb03f79/research/golden-geodesic-petersen-linear-stretch-all-depths.md) also gives 4/3, but from incompatible shortest choices at a cubic junction relative to an expanding baseline. Here the baseline is unchanged and one fixed vertex pays the extra parity check at most once. Neither argument establishes anything about the existence of a degree-57 Moore graph.
- [The spherical cycle register](https://github.com/eliottcassidy2000/math/blob/fbc2a25b2b21715f02ddfa2ff7f6294ebc596db5/research/golden-geodesic-full-equivariance-on-cycle-registers.md) distinguishes fivefold and full symmetry. The tournament version distinguishes preserving the projection from preserving the minimum support of a lift.

### Replay

This orbit-subset dynamic program independently verifies the exact triangle minima in six cases. An invariant chain selects whole edge orbits. The state stores fine odd-degree vertices plus coarse projection bits, and the transition cost is the orbit length.

```js
function exact(A) {
  const V=A.flatMap((L,v)=>L.flatMap((q,o)=>Array.from({length:q},(_,j)=>[v,o,j,q])));
  const key=([v,o,j])=>[v,o,j].join(",");
  const ix=new Map(V.map((x,i)=>[key(x),i]));
  const g=V.map(([v,o,j,q])=>ix.get(key([v,o,(j+1)%q])));
  const keyE=(a,b)=>Math.min(a,b)*V.length+Math.max(a,b);
  const eq=(a,b)=>a===b?0:1<<({"01":0,"02":1,"12":2}[[a,b].sort().join("")]);
  const used=new Set(); let D=new Map([[0n,0]]);
  for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
    if(used.has(keyE(i,j)))continue;
    let a=i,b=j,k=0,mask=0n;
    while(!used.has(keyE(a,b))){
      used.add(keyE(a,b)); k++;
      mask^=(1n<<BigInt(a))^(1n<<BigInt(b));
      a=g[a];b=g[b];
    }
    if(k%2)mask^=BigInt(eq(V[i][0],V[j][0]))<<BigInt(V.length);
    const next=new Map(D);
    for(const [z,cost] of D)if(cost+k<(next.get(z^mask)??Infinity))next.set(z^mask,cost+k);
    D=next;
  }
  return D.get(7n<<BigInt(V.length));
}
const tests=[
  [[[1],[1],[3]],7], [[[1],[3],[3]],9], [[[3],[3],[3]],9],
  [[[1],[3],[9]],21], [[[3],[9],[9]],27], [[[3,5],[3],[5]],33]
];
for(const [a,b] of tests)if(exact(a)!==b)throw Error(JSON.stringify(a));
console.log(tests.map(([a,b])=>[a,b]));
```
