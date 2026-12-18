# A 326-slot sixth-moment library with exact Frobenius obstructions

The [142-mark construction](https://github.com/eliottcassidy2000/math/blob/2cf3c73f7099eb85245e7375d1e889fd118c723d/research/riemann-prouhet-sharp-sixth-moment-142-mark-library.md) establishes the minimum mark count. The [348-slot shared and 362-slot disjoint layouts](https://github.com/eliottcassidy2000/math/blob/7560860725fb50c5abe98d7bbc69a97fb518bcd9/research/prouhet-degree-six-sharp-142-mark-library.md) improve its placement. Changing the small switch to Chernick's [degree-six example](https://eslpower.org/k123456.htm) lowers the shared width to **326** slots, still at 142 marks. This does not claim width optimality or improve the disjoint record.

The small switch uses A=(0,59,68,142,181,221,267) and B=(1,47,87,126,200,209,268). Its signed polynomial P is divisible by (1−z)^7, so it preserves all positional moments through six. Let Q be the quotient. Use the seven odd steps (1,23,31,37,41,43,149) for the large switch. Its product of (1−z^s) has 128 distinct unit terms by the subset-sum check below. Both supports fit into [0,325]. Divide both jumps by (1−b)^7 before testing their gcd at integer radix b.

| order s | norm of Q at primitive s-th roots | characteristic p | least extension degree detecting a root |
|---:|---:|---:|---:|
| 23,31,37 | 1 | none | none |
| 41 | 3^8 | 3 | 8 |
| 43 | 2^14 | 2 | 14 |
| 149 | 294214778371^2 | 294214778371 | 2 |

In each nonunit column p is prime and differs from s. A common root of Q and the geometric sum [s]_z then has multiplicative order s. Multiplication by Q in the cyclotomic ring is singular modulo p exactly when a common root exists over an algebraic closure. Every such root has field degree ord_s(p), so a root appears in F_(p^e) exactly when this degree divides e. In particular no prime field sees one, which proves the divided integer jumps coprime in every radix. In fact each nonunit column has **one** common Frobenius orbit: the polynomial gcd has degree a positive multiple of ord_s(p), and the nullity modulo p is at most the determinant valuation, which equals ord_s(p).

This describes exactly where integer-radix coprimality fails over extensions of the residue field. No prime indicator or prime-weighted cancellation follows. The [Gilbreath ideal-moment wheel law](gilbreath-ideal-moments-prime-wheel-rigidity-and-span150.md) likewise does not certify consecutive realization.

## Replay

```js
function norm(p,l) {
 const n=l-1, a=Array(l).fill(0n);p.forEach((v,i)=>a[i%l]+=BigInt(v));
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>a[(i-j+l)%l]-a[(n-j+l)%l]));
 let D=1n,sign=1n;
 for(let k=0;k<n-1;k++){let r=k;while(r<n&&!A[r][k])r++;if(r===n)return 0n;if(r!==k){[A[k],A[r]]=[A[r],A[k]];sign=-sign;}
 const f=A[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++)A[i][j]=(A[i][j]*f-A[i][k]*A[k][j])/D;A[i][k]=0n;}D=f;}
 return A[n-1][n-1]*sign;
}

const A=[0,59,68,142,181,221,267], B=[1,47,87,126,200,209,268];
if(new Set([...A,...B]).size!==14)throw Error("small support");
let Q=Array(269).fill(0n);
for(const a of A)Q[a]++;for(const b of B)Q[b]--;
for(let t=0;t<7;t++){let v=0n;Q=Q.map(a=>v+=a);if(Q.pop())throw Error("moment");}
let W=[0];for(const s of [1,23,31,37,41,43,149])W=W.concat(W.map(a=>a+s));
if(new Set(W).size!==128||Math.max(...W)!==325)throw Error("width");
const big=294214778371n;
for(let j=2n;j*j<=big;j++)if(big%j===0n)throw Error("not prime");
for(const [s,n] of [[23,1n],[31,1n],[37,1n],[41,3n**8n],[43,2n**14n],[149,big*big]]) {
 if(norm(Q,s)!==n)throw Error("norm "+s);
}
for(const [s,p,k] of [[41,3,8],[43,2,14],[149,Number(big%149n),2]]) {
 let r=1,i=0;do {r=r*p%s;i++;} while(r!==1);
 if(i!==k)throw Error("Frobenius degree");
}
```
