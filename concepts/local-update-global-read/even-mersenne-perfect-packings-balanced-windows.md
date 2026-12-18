# Even Mersenne clocks: perfect packings are dyadically balanced words

For even m≥4 and N=2^m−1, on the unit doubling clock with step layers 2^i, the maximum progression packing covers every edge. One example is to take the midpoint class zero modulo three in every layer: a pair midpoint is then supplied exactly once by its own class or one of its shifts by ±2^(i−1). But this simple periodic construction does not classify the perfect packings.

## An exact single-word criterion

Use pair-midpoint coordinates from the [odd interval inverse](https://github.com/eliottcassidy2000/math/blob/32d8bea04339cecf7fcd090ca56c4b4c18313ae1/research/tournament-mersenne-all-rainbow-leaves-closed-midpoint-formula.md). Set (TF)(s)=F(s+1) on the cyclic group. With exponents interpreted using the inverse of two modulo N, full coverage requires
```
F_(i−1) = 1 − (T^(2^(i−1)) + T^(−2^(i−1))) F_i.
```
A binary F_0 extends uniquely if and only if it has N/3 ones and for every j=1,…,m−1 every length-2^j window of stride 2^(1−j) has either floor(2^j/3) or ceil(2^j/3) ones. These are cyclic windows, at every start.

In fact after j backward steps the update is (1−(−2)^j)/3 plus (−1)^j times the product of the j shifts-with-reflections. Its shifts have the form ±1/2 ±1/4 … ±1/2^j, so they give 2^j equally spaced points at stride 2^(1−j) with no multiplicity for j<m. For j even binarity is the window sum minus its floor; for j odd binarity is its ceiling minus the window sum. At j=m the window has N+1 terms and takes every site once and the current site a second time: the first shift is −(1−2^(-m))=0 and the stride is a unit. Thus the wrap sends F_0 to F_0+sum(F_0)−N/3, exactly what supplies the final condition. Starting from a word passing the criterion, all layers are binary and all equation rows then count exactly one, proving sufficiency.

## Exact census and periodicity

| m | N | Perfect packings | Least translation period : count | Translation orbits |
|---|---:|---:|---|---:|
| 4 | 15 | 48 | 3:3, 15:45 | 4 |
| 6 | 63 | 22965 | 3:3, 9:9, 21:21, 63:22932 | 367 |

The row recurrence makes the complete packing and its first layer have the same translation stabilizer. Counts concern a fixed unit clock with named vertices and no quotient by dilation. This is a finite census, not a formula at arbitrary even m. Unlike the odd theorem, the empty leave does not determine the packing.

## Three archive cross-checks

[Faithful chord necklaces](https://github.com/eliottcassidy2000/math/blob/109d8615a4791e8c6d23baf650754de7f11e7e57/05-knowledge/results/session103_words_necklaces_20261029/necklaces/FAITHFUL_CHORD_NECKLACES.md) supply the rotation-versus-named-state distinction. The [ternary cluster chart](https://github.com/eliottcassidy2000/math/blob/8b4f56704a936bd73bcd2e4dd000bf2362605438/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/CLUSTER_CHART.md) is a prior example of changing coordinates to expose the exact addressed constraint. The [frieze pivot census](https://github.com/eliottcassidy2000/math/blob/869f2eb84f7be4291644a0b4a6bf7bbdbdd78978/research/frieze-nonunit-pivot-exact-precision-loss.md) separates the readout from the size of its fiber; the new fiber here is the family of periodic balanced words above an empty leave.

## Standalone exact replay

This uses pair starts, translating back to the midpoint of the preceding progression. Each constraint is a three-variable exact-one equation. Unit propagation forces zero on all other sites of a satisfied row or one on its last unfilled site. The branches put the unique one at each feasible site of the chosen row, so solutions are neither skipped nor repeated.

```js
function census(m){const N=2**m-1,V=m*N,C=[],L=Array.from({length:V},()=>[]);
for(let i=0;i<m;i++)for(let s=0;s<N;s++){const p=(i+m-1)%m,e=[i*N+s,i*N+(s+2**i)%N,p*N+(s+2**p)%N];for(const v of e)L[v].push(C.length);C.push(e);}
const A=new Int8Array(V).fill(-1),trail=[],hist={};let nodes=0;
function set(v,z){if(A[v]>=0)return A[v]===z;A[v]=z;trail.push(v);
for(const c of L[v]){let one=0,u=[];for(const x of C[c]){if(A[x]===1)one++;if(A[x]<0)u.push(x);}
if(one>1||(!one&&!u.length))return false;
if(one){for(const x of u)if(!set(x,0))return false;}else if(u.length===1&&!set(u[0],1))return false;}return true;}
function rec(){nodes++;let U=null;for(const e of C){const u=e.filter(v=>A[v]<0);if(u.length&&(!U||u.length<U.length)){U=u;if(u.length===2)break;}}
if(U){for(const v of U){const h=trail.length;if(set(v,1))rec();while(trail.length>h)A[trail.pop()]=-1;}return;}
for(let p=1;p<=N;p++)if(N%p===0&&A.subarray(0,N).every((x,j)=>x===A[(j+p)%N])){hist[p]=(hist[p]??0)+1;break;}}
rec();return {hist,nodes};}
for (const m of [4,6]) console.log(census(m));
```
