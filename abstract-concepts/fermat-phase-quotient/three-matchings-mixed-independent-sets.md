# Three-matchings Fermat overlay: the mixed-shore independence gap

**Object and retained mark.** Use the [128-site toroidal honeycomb](https://github.com/eliottcassidy2000/math/blob/9021605a9605a44f17ca1d9b275f0a8827ea6aca/research/fermat_phase_three_matchings_toroidal_honeycomb_erdos_20261214.md). Its three colors record window, mixed ceiling, and lag-14 disjointness, with shifts 0,18,21 on Z/64. Forgetting the color is permitted for the independent-set question below. In particular, the graph is **not** the graph of legal bank exchanges, nor does independence encode the original lag capacities.

**Exact gap.** Each shore is an independent 64-set. Any independent set meeting both shores has size at most **62**, and all 128 examples of size 62 are formed by taking a singleton on one shore and all 61 of its nonneighbors on the other. The upper bound is analytic; uniqueness of these extremizers uses the short exhaustive check below.

**Interval reduction.** Reindex by the inverse of 3, then translate the receiving shore by −6. The neighborhood of a subset X of the first shore becomes X∪(X+1)∪(X−6). If X has two cyclic runs or more, the first two sets already give at least |X|+2. If it is one cyclic run, given 1≤|X|≤62 the union is an interval of length |X|+1, and the interval X−6 is not contained: the only allowed starting offsets for an interval of length |X| would be 0,1. A first-shore subset of size 63 has all 64 neighbors by the X∪(X+1) bound and cannot occur in a mixed set. This proves the exact gap, witnessed by a singleton.

**Equality census.** Equality requires at most two runs and a nonempty complement on the receiving shore, so 1≤|X|≤61. A one-run set is indexed by start and length. A two-run set has four distinct boundary sites; the sorted boundary sites determine two complementary masks. The check uses exact integer rotations and finds exactly 64 cases each at |X|=1 and |X|=61, none in between.

```js
const F=(1n<<64n)-1n;
const mask=Array.from({length:65},(_,i)=>(1n<<BigInt(i))-1n);
const rot=(x,n)=>((x<<BigInt(n))|(x>>BigInt(64-n)))&F;
const count=Array(64).fill(0);
function check(x,n){
  if(n>61)return;
  const u=x|rot(x,1),v=rot(x,58),newBits=v&(F^u);
  if(newBits&&(newBits&(newBits-1n)))return;
  let z=u|v,d=0; while(z){z&=z-1n;d++;}
  if(d===n+2)count[n]++;
}
for(let d=1;d<=61;d++)for(let j=0;j<64;j++)check(rot(mask[d],j),d);
for(let a=0;a<64;a++)for(let b=a+1;b<64;b++)
for(let c=b+1;c<64;c++)for(let d=c+1;d<64;d++){
  const x=(mask[b]^mask[a])|(mask[d]^mask[c]),n=b-a+d-c;
  check(x,n);check(F^x,64-n);
}
if(count.some((c,n)=>c!==((n===1||n===61)?64:0)))throw Error("census");
```

**Spectral twin.** In the original registration the Fourier blocks have eigenvalues ±|1+ζ^(18k)+ζ^(21k)|, ζ=exp(2πi/64). There is no zero eigenvalue: three unit complex numbers sum to zero only in an equilateral configuration, which has no realization among 64th roots. The second largest eigenvalue occurs exactly at k=±43. To see this, reindex q=3k mod 64. The squared amplitude is 3+2(cos(6qθ)+cos(7qθ)+cos(qθ)), θ=2π/64. For |q|≤9 and q≠0, only q=±1 puts all three distances to 0 modulo 64 within nine. Outside that window at least one term is at most cos(10θ), so the squared amplitude is ≤7+2cos(10θ)<8.12, strictly below the q=1 value >8.19. For example the numerical inequalities follow with the alternating Taylor bounds to degree 8 and 3.14159<π<3.14160. Thus the uncolored adjacency has a genuine gap; it must not be substituted for the exact capacities of the three marked matchings.
