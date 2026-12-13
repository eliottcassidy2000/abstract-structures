# Orbit-concatenation bound for tournament automorphisms

Let a tournament be partitioned into orbits B_i of an arbitrary subgroup of its automorphism group. Write h_i for the number of Hamiltonian paths in B_i and q_ij for the fraction of edges from B_i to B_j. Then

    H(T) >= (product_i h_i) E H(Q) >= product_i h_i,

where Q is the random quotient tournament with its pairs independently oriented using q_ij. The first expression counts *exactly* the paths of T that visit each orbit in one uninterrupted run.

Proof: fix a permutation i_1,...,i_r of the orbits and select one independent uniform Hamiltonian path in each. Within each orbit the starting and ending labels each have uniform marginal, by transitivity. Given any realized final label in B_i, the next random starting label in B_j beats the joint constraint with probability q_ij, independently of the particular final label, because every row in the cross-block matrix has the same sum. To multiply the probabilities without assuming within-path endpoint independence, integrate from the last orbit backward: conditional on any previous end, the probability of all later joins is a product of q's independent of that end. Sum over all orders. Rédei's theorem gives H(Q)≥1 pointwise, so this is an unconditional lower bound.

## Application to sevenfold prime heights

Every moved orbit of an order-seven automorphism induces a cyclic seven-vertex tournament. The eight possible choices of one step from each of ±1, ±2, ±3 have path counts 175 (six choices) or 189 (two choices). This is an eight-case endpoint subset computation, replay below. Hence two moved orbits force H >= 175² = 30625.

If H=7p with p<4375 and a genuine order-seven automorphism, it follows that the automorphism has exactly one seven-orbit. The rest are fixed, so the seven-orbit is a **module**: each outside vertex has a constant comparison on it. In particular any search up to that height for sevenfold-prime rotational witnesses can be restricted to a single substituted seven-vertex module. With two orbits, even fully nonuniform seams cannot evade the lower bound. This is a restriction on the rotational search only, not on rigid 7p boards and not a proof of Chan–Pak. The [24-state threshold](https://github.com/eliottcassidy2000/math/commit/488829aec2a6abf773867651e4c7e9ae16af8fd7) is the relabeling cost; this theorem controls how many disjoint seven-orbits that carrier can move below a specified arithmetic height.

```js
const H=[];
for(let m=0;m<8;m++){
 const s=[1,2,3].map((x,i)=>m>>i&1?x:7-x);
 const D=Array.from({length:128},()=>Array(7).fill(0));
 for(let i=0;i<7;i++)D[1<<i][i]=1;
 for(let M=1;M<128;M++)for(let i=0;i<7;i++)for(let j=0;j<7;j++)
  if(!(M>>j&1)&&s.includes((j-i+7)%7))D[M|1<<j][j]+=D[M][i];
 H.push(D[127].reduce((a,b)=>a+b,0));
}
if(H.join()!=[175,175,175,189,189,175,175,175].join())throw Error(H);
```
