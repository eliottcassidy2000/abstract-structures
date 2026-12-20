# A cyclic wheel can be acyclic for the allowed jumps

For bounded positive jumps, normalize every missed prime residue by CRT, then make a directed graph on one period of wheel indices. Keep a vertex exactly when it is allowed and an arc precisely for a named jump to another allowed vertex. A directed cycle lifts to an arbitrarily long admissible word for those wheel primes, since each edge is a positive integer jump and a full circuit advances by a positive multiple of the period. If no cycle survives, an ordinary topological longest-path calculation gives the exact cap for that wheel, without requiring a consecutive blocked interval and without enumerating words.

## The first finite full odd cap-seven wheel

For half-gap jumps {1,3,5,7}, the wheel on primes 3,5,7 has a cycle from index 0 of winding one:

    5,3,7,5,3,7,5,1,5,7,5,7,5,3,7,3,5,7,5,3,7

Its sum is 105; each successive index j corresponds to an odd value 2j+1 coprime to 105. In contrast, adjoining 11 gives an acyclic graph on just 480 allowed residues, with maximum 124 jumps. Thus 11 is the first cutoff in the ascending-prime family that forces a finite bound.

| Final wheel prime | Longest word |
|---:|---:|
| 7 | unbounded in this wheel |
| 11 | 124 |
| 13 | 118 |
| 17 | 87 |
| 19 | 82 |
| 23 | 68 |

For 23 the [exact wheel lift and full prime-admissibility census](https://github.com/eliottcassidy2000/math/blob/35414d9291b568f4ca8dde12603a9a72eb558a69/research/gauss-gilbreath-full-cap-seven-odd-alphabet-ceiling-68.md) uses the seven-cell blocked interval at the 19-wheel to avoid allocating the whole 23-wheel. Combining the methods gives small graphs early and separated windows late. The finite wheel cycles are not prime runs. Similar named local-state constructions occur in the [Gold32 graph registers](https://github.com/eliottcassidy2000/math/blob/a6884d2b0b5cd0805273769d138170e8b6f134da/research/elliptic-gold32-minimal-geodesic-bridge-register.md), but there a cycle concerns routing, not an unbounded arithmetic lift.

## Replay

```js
const out=(()=>{
function test(P){
const M=P.reduce((a,b)=>a*b,1), A=new Uint8Array(M).fill(1),D=new Int8Array(M),V=new Int32Array(M),J=new Int32Array(M),step=[1,3,5,7];let head=0,tail=0,n=0,best=0;
for(const p of P)for(let j=(p-1)/2;j<M;j+=p)A[j]=0;
for(let i=0;i<M;i++)if(A[i]){n++;for(const h of step)D[i]+=A[(i+M-h)%M];if(!D[i])J[tail++]=i;}
while(head<tail){const i=J[head++];for(const h of step){const k=(i+h)%M;if(!A[k])continue;V[k]=Math.max(V[k],V[i]+1);if(--D[k]===0){J[tail++]=k;if(V[k]>best)best=V[k]}}}
return {P,M,n,unpeeled:n-tail,max:n===tail?best:null};
}
return [[3,5,7],[3,5,7,11],[3,5,7,11,13],[3,5,7,11,13,17],[3,5,7,11,13,17,19]].map(test);
})();
if(JSON.stringify(out.map(z=>[z.n,z.unpeeled,z.max]))!=="[[48,47,null],[480,0,124],[5760,0,118],[92160,0,87],[1658880,0,82]]")throw Error("wheel");
const w=[5,3,7,5,3,7,5,1,5,7,5,7,5,3,7,3,5,7,5,3,7];let j=0;
for(const h of w){j+=h;if([3,5,7].some(p=>(2*j+1)%p===0))throw Error("cycle");}
if(j!==105)throw Error("winding");
```
