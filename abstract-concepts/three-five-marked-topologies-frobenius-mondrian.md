# The 3→5 bridge: phase topology, Frobenius signs, and actual Mondrian junctions

## A topology that misses the precise Riesel repair

Give the exponent clock Z/24 the partition topology induced by the six guard predicates 1[n=r (mod d)] for (p,d,r)=(3,2,0),(5,4,1),(17,8,3),(7,3,1),(13,12,3),(241,24,23). Starting from the indiscrete topology, the numbers of blocks after successive guards are **1,2,3,4,8,10,10**. The first five guards leave just exponent 23 uncovered. Its all-zero signature is already unique. Adding 241 covers that exponent but **does not change a single open set**. The final block sizes are 8,4,4,2,1,1,1,1,1,1, before and after the repair. The resulting topological automorphism groups are identical, hence so are their abstract automorphism towers. Coverage is extra structure, not an invariant of this topology or its tower.

Separately, closing a guard bank under all phase translations yields equivalence modulo the lcm of its named orders. This topology is discrete as soon as there is one marked order-24 guard and does not imply coverage. On the 40 clock an order-40 guard similarly gives the discrete topology after translation, but a single fixed phase per guard still cannot cover all 40 exponents.

Here is the T(3,8)→T(5,8) arithmetic check in this notation. The [torus-knot Alexander formula](https://web.math.princeton.edu/~petero/GridHomologyBook.pdf#page=31) gives
```
(2^q-1)(2^8-1) Δ_{T(q,8)}(2) = 2^(8q)-1.
q=3: Δ(2)=3·13·241
q=5: Δ(2)=11·5·41·61681
```
The factor 5 is already a dyadic guard of order 4, not a new order-20 guard. The four non-dyadic prime labels at q=5 are 31, 11, 41, 61681, of orders 5,10,20,40. The order-2,4,8 guards leave at least one residue modulo 8. Each remaining prime covers at most one of its five lifts; four cannot cover five. The sharp 39/40 phase assignment is (p,d,r)=(3,2,0),(5,4,1),(17,8,3),(31,5,2),(11,10,5),(41,20,3),(61681,40,31), missing 39. This is a limitation of that full 40-period prime bank, not a claim that an uncovered term is prime.

## What a marked tournament can see of elliptic Frobenius

For p≡3 mod 4, put the Paley orientation on F_p, with the sign from a to x given by the Legendre symbol χ(x−a). Mark three distinct vertices A. Multiply the three signs read at x and sum over x; root terms are zero. The negative sum is precisely the Frobenius trace of y²=∏_(a∈A)(x−a), by counting the 1+χ(f(x)) affine points over each x and adding the point at infinity.

A first- and second-order readout loses information: the complete one-label sums are 0 and the complete two-label sums for distinct roots are −1. For the latter, the fractional linear map (x−a)/(x−b) bijects F_p minus b to F_p minus 1; multiplication by (x−b)² does not change χ. Even preserving the labelled triangle does not fix the trace. In F_19, A=(0,1,2) and A'=(0,1,8) both give the identical cycle 0→1→last→0, but the curves have respectively 20 and 28 points, hence traces 0 and −8. Same internal tournament, order-3 rotation group and reachability topology; different ambient triple interaction. With five roots the same formula reads the trace of a genus-two hyperelliptic curve, not another elliptic curve. The complex singularities y²=x³ and y²=x⁵ have local links T(2,3) and T(2,5), a different use of knot data from the T(q,8) covering identity. None of these finite identities supplies a global height inequality or central-vanishing result.

## Geometric control: distinguish a junction from curvature

The archived [regular-map dictionary](https://github.com/eliottcassidy2000/math/blob/4e324540738c34b98da4cb8cdfda88e27bd847ce/01-canon/theorems/THM-4839-bridges-into-the-triangle-group-world-complete-unit-cayley-graphs-k4-k5-k7-toroidal-kuratowski-maps-hemi-dodecahedral-petersen-klein-four-belyi-map-and-4-torsion-frey-curves.md) realizes triangular, square and hexagonal Euclidean maps (respectively {3,6},{4,4},{6,3}), with 1/p+1/q=1/2. A trivalent pentagonal map {5,3} has positive defect 2π/10 at each vertex, unlike the trivalent hexagonal one. The dodecahedral sphere has 20 vertices; its antipodal quotient is the six-faced Petersen map on RP², giving ten vertices and the other total defect, 2π. The odd cycles C3 and C5 are still degree two; traversing a pentagon is not itself a degree-three construction.

I split every supplied tile side wherever an input vertex lies on it. In the [42-piece square coordinate certificate](https://github.com/FreemanSlaughter/perfect-mondrian/blob/474bbbab78bb62546f3905c483e91a5e4a085661/four-way-junction/cross42.csv), the resulting cellulation has (V,E,F)=(85,126,42), with 68 internal degree-three vertices and one internal degree-four vertex. In the [126-piece lattice hexagon](https://github.com/FreemanSlaughter/perfect-mondrian/blob/5b97482fcf2e4a459c54e8644ec2fdb6881e7cc8/hexagon/side-1996131020083200/hexagon-126.csv) it has (253,378,126), with 224 internal degree-three vertices and no internal degree-four vertex. Both have Euler characteristic 1. The four-way square junction has valence four but no planar angular defect, just as the hexagon's trivalent interior junctions have no angular defect. This controls for the extra junction condition separately from the upstream [24-tile square](https://github.com/platers/mondrian-problem/blob/9d2c7c69972b861fa1f1e8fc67d01ccae348d052/README.md); neither result asserts minimality for these new figures.

For independent replay, parse the square CSV rows as BigInt rectangles (id,x,y,w,h), convert each to its four corners in cyclic order, and parse the hexagon CSV rows as (id,x0,y0,...,x3,y3). Run the following on each polygon list:
```js
function audit(P){const k=p=>p.join(","), verts=[...new Map(P.flat().map(p=>[k(p),p])).values()]; const E=new Map();const F=[];const edges=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])===(b[1]-a[1])*(p[0]-a[0])&&(p[0]-a[0])*(p[0]-b[0])<=0&&(p[1]-a[1])*(p[1]-b[1])<=0;
for(const Q of P){let len=0;for(let j=0;j<Q.length;j++){const a=Q[j],b=Q[(j+1)%Q.length], ix=a[0]===b[0]?1:0,V=verts.filter(p=>edges(a,b,p)).sort((p,q)=>p[ix]<q[ix]?-1:p[ix]>q[ix]?1:0);for(let t=1;t<V.length;t++){const x=k(V[t-1]),y=k(V[t]),e=x+";"+y;if(!E.has(e))E.set(e,{x,y,n:0});E.get(e).n++;len++;}}F.push(len);}
const N=new Map(verts.map(v=>[k(v),{deg:0,boundary:false}]));for(const {x,y,n} of E.values()){if(n>2)throw Error("overlap");for(const p of [x,y]){const u=N.get(p);u.deg++;u.boundary||=n===1;}}
let hist={},cases={};for(const [p,{deg,boundary}] of N){const key=(boundary?"bd":"in")+deg;hist[key]=(hist[key]??0)+1;(cases[key]??=[]).push(p);}return {V:N.size,E:E.size,F:F.length,euler:N.size-E.size+F.length,hist,special:Object.fromEntries(Object.entries(cases).filter(([k])=>!["in3","bd3"].includes(k))),extra:F.reduce((n,a)=>n+a-4,0)}}
```
The square degree counts (boundary2,boundary3,interior3,interior4) are (4,12,68,1); the hexagon has (3,26,224,0).

## Archive crosswalks

- [Square-sum blocks from marked windings](https://github.com/eliottcassidy2000/math/blob/b15d679b47550c6615f58a782a6d85c8bdaed412/05-knowledge/results/torus_winding_positive_blocks_20261209/README.md): a deck-return residue cannot stand in for the absolute marked winding. Here a clock's lcm topology likewise cannot stand in for designated divisor phases.
- [Hexagonal frieze heights](https://github.com/eliottcassidy2000/math/blob/169bf04c236bbc9ef203acdff19aba50e11039c4/research/integer-optimal-hexagon-primitive-height-census.md): the six-ray shape fixes an optimal real profile but leaves a genuine arithmetic scale choice. The hexagonal tiling cellulation similarly retains incidences without certifying its equal-area metric by itself.
- [Clique–colorability separators](https://github.com/eliottcassidy2000/math/blob/997d4c063eb5b802de7fa630ace27670a4fe3e75/research/euler-clique-colorability-depth-two-exact-dual.md): two canonical interfaces separate membership from mere partition data. Here two indistinguishability partitions can coincide while the union of accepting guard fibers changes.
