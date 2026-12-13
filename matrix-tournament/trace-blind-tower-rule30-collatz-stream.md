# A trace-blind tournament tower for arbitrary Rule 30 parity streams

The [first Hamilton digit of a transitive lift](https://github.com/eliottcassidy2000/abstract-structures/blob/d0cd0da4dde7561316e539a7526ea808a07b5df6/matrix-tournament/dyadic-transitive-lift-hamilton-collatz-digit.md) can be cascaded. For every fixed trace precision 2^r and every binary stream, there is a growing marked induced tournament tower whose Hamiltonian-path counts eventually reproduce every prefix of that stream, after a fixed short prefix, as shortcut Collatz parities. Every finite board has all positive power traces zero mod 2^r. The switch record can nevertheless be recovered from its determinant mod 2.

One possible stream is the full Rule 30 cone in chronological order, left to right within a row. For the usual binary rule the update is left XOR (center OR right). The encoding works for every stream, so it does not imply anything about Rule 30 randomness or the long-term behavior of ordinary positive-integer Collatz orbits.

## A five-vertex switch with three different readouts

Use transitive T_5 as OFF. For ON, take the five-vertex tournament with increasing-index arcs 1→2, 1→5, 2→4, and all other pairs pointing backwards. Its forward-edge mask is 41 in lexicographic edge order. Its determinant is
```
D(z)=1−4z³−3z⁴−2z⁵.
```
All its traces are even by the logarithmic derivative, its fifth trace is 10, and its determinant mod two is 1+z⁴. The ON seed has six walks in the exceptional Hamilton excursion statistic, or three after swapping the excursions, so its Hamilton lift by transitive blocks of size 2^a satisfies
```
H_ON ≡ 1+2^(a+3) mod 2^(a+4),      H_OFF = 1,
```
for a≥3. A module has the same 5·2^a vertices whichever switch position is used. The [determinant substitution](https://github.com/eliottcassidy2000/abstract-structures/blob/6b257eca567e49bd54ab93bfedd242633ca3f788/matrix-tournament/dyadic-hidden-unit-six-vertex-seed-and-strong-lift.md) shows that ON has trace depth exactly a+1, and determinant 1+z^(2^(a+2)) mod two. OFF determinant is 1.

## Causal tower

Pick a_0=max(3,r−1), put d=a_0+3, and at stage i append a module with exponent a_0+i. Every older module dominates every newer one. This makes a nested sequence of induced subtournaments on a fixed countable vertex order. The sizes after m modules are exactly 5·2^a0·(2^m−1), so this is an existence construction of exponential size in the number of encoded bits, not a minimal codec or a claim about unmarked reconstruction.

The characteristic determinant multiplies over the modules, traces add, and Hamiltonian-path counts multiply (a Hamilton path must finish each module before entering the next). Thus all finite prefixes have traces zero mod 2^r. When choosing module i, multiplying the existing odd count by OFF or ON preserves every bit below d+i and flips exactly bit d+i between the two choices. Equivalently the two shortcut Collatz parity words agree through times below d+i and differ at time d+i, by the standard dyadic parity-prefix bijection. This allows the prescribed stream to be installed one bit at a time, with no future information. The fixed prefix of d readings is that of the start 1. Later modules cannot change an installed reading. The resulting 2-adic Hamilton limit realizes the full prescribed parity tail.

The determinant has mod-two product ∏_(i ON)(1+z^(2^(a_0+i+2))). Its coefficient at z^(2^(a_0+j+2)) is exactly switch j: a sum of distinct lower powers cannot reach that power, while higher powers exceed it. Thus the determinant reports the raw switch tape even though the rounded traces report nothing; the Hamilton/Collatz tape is a causally invertible recoding using the known module counts. This is a literal countable tournament, but the limit quoted is the sequence of *finite* Hamilton counts in the 2-adics, not an infinite Hamiltonian-path count. Any finite nontransitive prefix with H>1 still has shortcut first descent at step two.

## Replay for the marked seed

```js
const A=[[1,4],[3],[0,1],[0,2],[1,2,3]],n=A.length;
const got=[];
function walk(W){
 if(W.length===7){const c=Array(n).fill(0);for(const x of W)c[x]++;
  if(c.filter(x=>x===1).length===4&&c.includes(3))got.push(W.map(x=>x+1).join(""));
  return;
 }
 for(const j of A[W.at(-1)])walk([...W,j]);
}
for(let v=0;v<n;v++)walk([v]);
if(got.sort().join()!=="1241531,1531241,3153243,3243153,4154324,4324154")throw Error("excursion parity");
let P=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j))),F=[0];
for(let t=1;t<=n;t++){
 const Q=P.map(()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(const k of A[j])Q[i][k]+=P[i][j];
 P=Q;F.push(P.reduce((s,row,i)=>s+row[i],0));
}
const D=[1];
for(let t=1;t<=n;t++){
 let x=0;for(let j=1;j<=t;j++)x-=F[j]*D[t-j];
 if(x%t)throw Error("Newton");D[t]=x/t;
}
if(D.join()!=="1,0,0,-4,-3,-2"||F[5]!==10)throw Error("bad seed");
console.log(got,D);
```
