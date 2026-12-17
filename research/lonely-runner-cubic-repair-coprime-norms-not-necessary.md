# A one-cubic repair that the norm gcd rejects

Keep the 64-clock half-word from the [worked integral receipt](https://github.com/eliottcassidy2000/math/blob/e65c138ecabad9e009441a7bfcf1dff8b74fcb3d/research/lonely-runner-integral-cubic-frame-kleene-replay.md), but use offsets (1,5) rather than (1,2). This is also an optimal one-cubic bank for the word, although its two normalized norms have gcd **193**.

In R=Z[X]/(X³²+1), let A be the singleton, C the named cubic, S=1+X+⋯+X³¹, and B=A/S, D=C/S. The quotients are integral by the [common-factor argument](https://github.com/eliottcassidy2000/abstract-structures/blob/db13195f8844b10779ef7e6cf242f77050486f1b/research/lonely-runner-marked-cubic-tensor-exact-integral-certificate.md). Their determinants are 403862227393 and 188294246401. Only an odd prime dividing both determinants could obstruct generation of R, so it suffices to check 193. At its 32 primitive roots, A vanishes exactly at 11 and C exactly at 173. They repair one another there: C(11)=170 and A(173)=90. Since S is invertible at odd characteristic, the normalized zeros are disjoint as well. At 2 both normalized entries are units. Therefore (B,D)=R, and zero cubics cannot suffice.

The same argument gives a two-stage integral receipt. First use scalar Bézout on the norms, and their multiplication adjugates, to write 193 in (B,D). Next compute a polynomial Bézout relation modulo 193 for B,D,X³²+1. Lift it to UB+VD=1+193W in R, then subtract W times the first receipt. This produces a normalized identity with right-hand side 1. The named roots matter only at shared rational primes, not where the scalar norm test already suffices.

## Replay (Node.js)
```js
const word="+---+++---+-+++--+-+---+-++-++--";
function norms(word){
const f=[...word].map(c=>c==='+'?1n:-1n),F=f.concat(f.map(x=>-x));
function norm(a){
const n=a.length,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i>=j?a[i-j]:-a[i-j+n]));
let prev=1n,sign=1n;
for(let k=0;k<n-1;k++){let r=k;while(r<n&&A[r][k]===0n)r++;if(r===n)return 0n;
if(r!==k){[A[k],A[r]]=[A[r],A[k]];sign=-sign;}
const p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(A[i][j]*p-A[i][k]*A[k][j])/prev;
for(let i=k+1;i<n;i++)A[i][k]=0n;
prev=p;}
return sign*A[n-1][n-1]/(1n<<31n);
}
return [norm(f),norm(f.map((x,i)=>x*F[i+1]*F[i+5]))].map(String);}
const [a,b]=norms(word).map(BigInt);
if(a!==403862227393n||b!==188294246401n)throw Error("norm");
let g=a,h=b;while(h)[g,h]=[h,g%h];if(g!==193n)throw Error("gcd");
const f=[...word].map(c=>c==='+'?1:-1), F=f.concat(f.map(x=>-x));
const C=f.map((x,i)=>x*F[i+1]*F[i+5]);
const mod=x=>(x%193+193)%193, val=(P,x)=>P.reduceRight((t,a)=>mod(t*x+a),0);
let x=11,y=1;const root=[];
for(let i=0;i<32;i++){root.push(x);x=mod(x*121);y=mod(y*11);}
if(new Set(root).size!==32||x!==11||y!==192)throw Error("roots");
const z=P=>root.filter(x=>val(P,x)===0).join();
if(z(f)!=="11"||z(C)!=="173"||val(C,11)!==170||val(f,173)!==90)throw Error("local test");
console.log("one cubic passes despite norm gcd 193");
```

This is a mask-dependent result, not a fixed bank for all words or a continuous Lonely Runner claim.
