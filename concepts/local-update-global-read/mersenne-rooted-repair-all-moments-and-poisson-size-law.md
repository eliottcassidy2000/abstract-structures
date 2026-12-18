# All moments and the typical size of a rooted cheap-repair component

Use the [rooted cheap-trade model](https://github.com/eliottcassidy2000/math/blob/baec57f6b0e64273579d4e415bf06741d792d508/research/tournament-mersenne-cheapest-rooted-trade-components.md) on L=m−1 unpinned labels: cheap pairs are a path, and components are the linear-extension sets of fixed expensive comparisons. This extends the [second-moment formula](https://github.com/eliottcassidy2000/math/blob/ecb41e0398650281887e8e990126d1fe2e042be4/research/tournament-mersenne-rooted-cheap-component-second-moment.md).

For positive integer r, put f_r(1)=1, f_r(2)=2^r−2. For b≥3, set f_r(b) to twice the number of sequences of b−1 nonempty proper subsets of {1,…,r} with consecutive subsets disjoint. Then the exact r-th moment sum of component sizes is
```
Σ_C |C|^r = Σ_{compositions b of L} (number of parts)! ∏_parts f_r(b).
```
The subset adjacency test is a transfer matrix. By grouping subsets by cardinality its transition multiplicity from size u to size v is binom(r−u,v), so for fixed r its matrix has only r−1 states.

In an ordered r-tuple of lists agreeing on expensive comparisons, mark every path edge whose order varies. The marked runs are disjoint contiguous blocks, including singleton labels. A label outside a block cannot stand between endpoints of a varying comparison: its comparisons to both endpoints are constant throughout the tuple, which would fix their order. Connectivity gives a common placement of these blocks in the lists, hence the factorial. Within a nontrivial block every path edge remains incomparable in the restricted common expensive poset, since the tuple exhibits both orders. By the Fibonacci component description its lists are permutations of the increasing or decreasing path, each with some disjoint adjacent pairs swapped. For b≥3 these two base directions are distinct on distance-two labels; for b=2 they are not. For each path edge record the subset of lists swapping it relative to that direction. Variation gives a nonempty proper subset; the matching condition is exactly disjointness of neighboring subsets. Independent choices reconstruct the whole tuple uniquely. The first nontrivial cubes at L=4 pay third/fourth sums 360/1576; at L=8 they pay 2,090,724/30,497,572.

## The typical component is a cube, with two different Poisson parameters

For a uniform rooted order, count the cheap pairs that occur adjacent in it. For fixed k, simultaneously requiring k specified cheap pairs adjacent contracts each connected run to one object; the probability is 2^t (L−k)!/L! where t is the number of runs. When summing over ordered k-tuples of distinct edges, the disjoint tuples give factorial-moment limit 2^k and the O_k(L^(k−1)) other tuples contribute o(1). Thus the adjacency count converges to Poisson(2).

With probability 1−O(1/L) the order's component has no incomparability block of size b≥3. Indeed a specified path interval of length b must be contiguous in the order, with at most 2F_(b+1) valid internal orders by the cited Fibonacci classification. Summing over the L−b+1 intervals gives the bound 2F_(b+1)(L−b+1)^2 (L−b)!/L!. For b≤L/2 sum the bounds using F_(b+1)≤2^b and a denominator at least (L/2)^b; for b>L/2 the first floor(L/2) denominator factors alone dominate L^3 2^(L+1). This proves the error bound. On the remaining event the component is a cube whose dimension is exactly the number of adjacent cheap pairs (each such pair can swap, and each two-label incomparability block is adjacent). The size of the component containing a uniformly chosen order therefore converges to 2^Poisson(2). For a uniformly chosen component, reweight by the reciprocal size. This is bounded, so the limit is the same law tilted by 2^(−k). The resulting dimension is Poisson(1), and the chance of a noncube still tends to zero.

For each fixed positive integer r the normalized moment sum tends to exp(2^r−2), not merely in distribution. In the composition formula let n_b be block multiplicities, j the number of blocks, k=j−n_1 and D=L−j. After division by L! the contribution with these multiplicities has prefactor j!²/[L!(j−k)!] times ∏_(b≥2) f_r(b)^n_b/n_b!. For j≥L/2 the prefactor is at most (2/L)^(D−k); exponential growth in f_r(b) then bounds the sum over all terms having any b≥3 by O_r(1/L). For j<L/2 bound the total by (floor(L/2)!/L!) times at most an exponential in L (number of compositions and products of weights). With only dimers and singletons, fixed k has prefactor tending to one and bounded by one, yielding Σ_k (2^r−2)^k/k!.

This is a repair-component law, not a claim about the distribution of actual primes or about unrestricted tournament packings.

## Cross-topic checks

The [tournament independence polynomial](https://github.com/eliottcassidy2000/math/blob/78069e5df131424dc67258885ced4192647b27cb/04-computation/Gn_independence_poly_s170.py) is another instance of counting disjoint moves via a conflict graph. The [cold Gilbreath transfer](https://github.com/eliottcassidy2000/math/blob/1acf2fdf48563df9f5c6b80799603b4f93dc9065/research/gilbreath_cold_sign_word_wheel_transfer_20261214.md) counts compatible neighbor states without treating all state sequences as independent. The [Neményi–Hurwitz census](https://github.com/eliottcassidy2000/math/blob/214221cc68e185ba13b3ad08e4a82f87095124ad/research/nemenyi-hurwitz-signed-permutation-dyadic-nonlifting-census.md) is a reminder to fix the named observation before taking a fiber; here choosing a component and choosing an order produce different laws.

## Replay

```js
function verify(L,r){const fact=n=>n<2?1n:BigInt(n)*fact(n-1),f=[0n,1n,(1n<<BigInt(r))-2n], S=Array.from({length:2**r-2},(_,i)=>i+1);let v=S.map(()=>1n);for(let b=3;b<=L;b++){v=S.map(x=>S.reduce((t,y,j)=>t+((x&y)?0n:v[j]),0n));f[b]=2n*v.reduce((s,x)=>s+x,0n);}
const D=Array.from({length:L+1},()=>Array(L+1).fill(0n));D[0][0]=1n;for(let n=1;n<=L;n++)for(let j=1;j<=n;j++)for(let b=1;b<=n;b++)D[n][j]+=D[n-b][j-1]*f[b];const e=D[L].reduce((s,x,j)=>s+x*fact(j),0n);
const G=new Map();function perm(p,i=0){if(i===L){let K=0;for(let a=0;a<L;a++)for(let b=a+2;b<L;b++)K=2*K+ +(p[a]<p[b]);G.set(K,(G.get(K)??0n)+1n);return}for(let j=i;j<L;j++){[p[i],p[j]]=[p[j],p[i]];perm(p,i+1);[p[i],p[j]]=[p[j],p[i]];}}
perm(Array.from({length:L},(_,i)=>i));const z=[...G.values()].reduce((s,t)=>s+t**BigInt(r),0n);if(e!==z)throw Error([L,r,e,z]);return z.toString()}
for (const r of [2,3,4]) console.log(r,Array.from({length:8},(_,i)=>verify(i+1,r)));
```
