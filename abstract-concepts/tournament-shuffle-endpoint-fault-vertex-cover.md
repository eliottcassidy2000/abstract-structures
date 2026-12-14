# Tournament shuffle fibers under endpoint faults: the vertex-cover distance

**Exact fixed-batch theorem.** The [oriented-block cyclic-deck fiber](https://github.com/eliottcassidy2000/math/commit/d1060649fc18cde951d480c5a8f62e1e398fdda3) has a different noise budget when an unreliable vertex can corrupt many raw arcs. The [noisy comparison theorem](https://github.com/eliottcassidy2000/math/commit/09a8528fadd4bde007f727341559dfc9695433fa) charges each wrong *reply*. We charge the physical endpoints, not repeated reads. The [anchored cut atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/4df4a4028ba0832d61b271d404db0d036d2d88d4) is a different, stronger input and is not supplied here.

The deck and induced color blocks are exact. A fixed batch can ask individual labeled arc directions. Up to s hidden vertices may make any incident queried bits wrong, and up to e hidden vertices may make any incident queried bits erase. The pattern need not corrupt or suppress every incident bit; emitted erasures are flagged, but the identities of the unreliable vertices are not announced. We count distinct raw arcs, since consistent replies on rereads are allowed for the adversary. Put L=2s+e+1.

## The general distance is a vertex-cover number

For two candidate tournaments, put an undirected edge on each queried arc where their directions differ. Call this graph D. The candidates are distinguishable in the stated model exactly when its minimum vertex-cover size tau(D) is at least L.

Indeed, a shared transcript has two explanations with wrong-endpoint sets S0,S1. Every nonerased difference touches S0∪S1. The erased differences are covered by the erasure endpoints in the first explanation alone, so tau(D)≤2s+e. Conversely partition any cover of size at most 2s+e into sets of sizes at most s,s,e. Erase the queries incident to the last set. On a remaining difference, output the second candidate's bit if the arc touches the first wrong-endpoint set; otherwise output the first candidate's bit (then it touches the second wrong-endpoint set). On agreements use the common bit. This constructs the same transcript in both worlds. Thus repeats cannot repair an inadequate support.

## Exact optimal batch on the module tree

The oriented-block shuffle factorization says that the elementary ambiguous moves are an adjacent transposition of incomparable children at a linear node, and a free duality at a prime node. Each move can occur alone in some pair of compatible boards; its raw arcs are respectively a complete bipartite rectangle, or all cross arcs of a complete multipartite graph. Every pair of distinct boards differs on at least one entire such coordinate. Different coordinates draw on disjoint sets of raw arcs, because their endpoints have a unique lowest common module ancestor. Therefore optimize each separately and add the resulting costs. Cover constraints cannot be traded between nodes.

For a linear coordinate, let the two child sizes be p,q. It is feasible exactly when min(p,q)≥L; when feasible it costs exactly L distinct queries. The lower bound is tau≤number of edges; a matching of size L attains it.

For a free prime node, let s_i be the child sizes, N their sum, and M their maximum. It is feasible exactly when N−M≥L, which is the cover number of the full multipartite graph. Write a=N−L, N=aq+r with 0≤r<a. The exact number of raw queries is
```
(a-r) binom(q,2) + r binom(q+1,2).
```
Indeed, tau≥L is equivalent to independence number ≤a. By Turán's theorem applied to the complement, even among all N-vertex graphs the least number of edges for this is the union of a balanced cliques. That extremizer is realizable inside the allowed multipartite graph: list each child as a contiguous block, then deal consecutive vertices cyclically into a bins. Every child has size ≤a, so no bin contains two vertices from the same child. Connect the vertices in each bin, giving exactly the balanced cliques. This argument covers e=0, s=0, and mixed budgets.

**Small falsifiers.** For the empty K4 deck with two ordered pairs, every child in the linear shuffle is a singleton. One hidden erasure vertex can make two orientations differing by their one adjacent swap indistinguishable, even after arbitrarily many reads. This does not contradict the per-reply error budget. For the cyclic three-singleton prime, protecting against one hidden erasure vertex takes all three arcs, not two: two arcs have a common endpoint, whereas the triangle has cover number two. A five-singleton prime with one bad vertex and no erasures needs four reads (triangle plus disjoint edge), not three. The query graph is a design with no requirement that its oriented directions form a tournament by themselves.

Adaptivity in a single free bit cannot improve the minimum: before the first unerased bit, an erasures-only transcript fixes the arc sequence, and here the exact equality of the adaptive and fixed costs follows for erasures only. The batch theorem does not claim the adaptive cost for multiple factors or for wrong endpoints.

The [Erdős #151 wedge branch](https://github.com/eliottcassidy2000/math/commit/d2bbd1281966d90aa5500741943bee7bbd6497ce) uses the same reason to preserve the vertex behind a mark, but the requirement points in the other direction: a would-be blocking edge cannot share a representative with the opposite shore mark when the two mate endpoints would close a forbidden triangle. The two arguments are not implications between conjectures.

## Exact finite controls

Enumerate every possible read graph in all complete multipartite shapes through six vertices and every positive cover target less than the order. The formula and impossible cases agree in 91 comparisons.
```js
const C=(n)=>n*(n-1)/2;
function predicted(s,L){
 const N=s.reduce((x,y)=>x+y,0),a=N-L;
 if(a<Math.max(...s))return Infinity;
 const q=Math.floor(N/a),r=N%a;
 return (a-r)*C(q)+r*C(q+1);
}
function parts(n,m=1){
 if(!n)return [[]];
 const P=[];for(let j=m;j<=n;j++)for(const U of parts(n-j,j))P.push([j,...U]);return P;
}
let validated=0;
for(let N=2;N<=6;N++)for(const s of parts(N))if(s.length>=2){
 const col=s.flatMap((m,i)=>Array(m).fill(i)),E=[];
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)if(col[a]!==col[b])E.push([a,b]);
 const COV=Array.from({length:1<<N},(_,S)=>E.reduce((m,[a,b],i)=>m|((S>>a&1||S>>b&1)?1<<i:0),0));
 const pop=(x)=>{let w=0;for(;x;x&=x-1)w++;return w;};
 const best=Array(N).fill(Infinity);
 for(let B=0;B<(1<<E.length);B++){
  let t=N;for(let S=0;S<(1<<N);S++)if((B&~COV[S])===0)t=Math.min(t,pop(S));
  for(let L=1;L<=t;L++)best[L]=Math.min(best[L],pop(B));
 }
 for(let L=1;L<N;L++){
  if(best[L]!==predicted(s,L))throw Error([s,L,best[L],predicted(s,L)]);
  validated++;
 }
}
if(validated!==91)throw Error("gate count "+validated);
```

## Adaptive exact range: delayed star centers

The [online-star proof](https://github.com/eliottcassidy2000/math/blob/71f285c8c564add4be60cb8c866436437ff6ac6e/research/tournament_endpoint_fault_greedy_star_exact_multipartite_20261214.md) establishes worst-case lower bound max(L,3L−N) on every carrier and attains it on a feasible complete multipartite carrier whenever N≥ceil(3L/2). Singleton query groups preserve both potential centers until a new edge meets one. Their disjoint endpoints and the distinct committed centers enforce the lower bound without a fixed-batch assumption. Below that range adaptive gains such as seven versus ten remain possible.
