# The invisible cofactor divisor ceiling at residual 263 is exactly 20

The [six-point packing bound](https://github.com/eliottcassidy2000/abstract-structures/commit/e48f66b5db17d43784b5715c252e847cedebb7c1) gave τ(U)≤22 for X=786U on the minus phase with exactly three full triples; the [squarefree result](https://github.com/eliottcassidy2000/math/commit/db15e044c8f5cf2a47b4f078821a0d1533579ead) showed four prime factors can hide. Allow repeated prime powers: the sharp divisor cap is **20**, attained by the pattern (4,1,1).

The only possible ordered exponent patterns with 21 or 22 divisors are (20), (6,2), (21), and (10,1). In G=(Z/263)^×/{±1}, use 5 as generator. A candidate exponent vector E with prime logs l must satisfy Σ E_i l_i = log₅[22]. Each centered vector with entries in [-E_i,E_i], except 0 and ±E, must miss the log support H=log₅{[2^i3^j]: |i|≤2, |j|≤1}. This is necessary and sufficient for equality to the grouped minimum. For each of the four patterns choose every log except the last, then solve the final log uniquely modulo 131. All four fail. For (4,1,1), the unit classes 43,58,122 work.

An actual hard-class prime is **P=1140014249111142721**, with U=43⁴·20719·5119=362599952007361; 20719≡−58 and 5119≡122 modulo 263. The exact frozen valuations, the phase, the primality and the three-count replay are checked below. This is an unconditional maximum, not a conditional existence assertion.

```js
const R=263, norm=x=>(x%131+131)%131, rep=x=>Math.min(x,R-x);
const A=[]; for(let x=1;A.length<131;x=x*5%R) A.push(rep(x));
const log=x=>A.indexOf(rep(x));
const H=new Set(); for(let i=0;i<5;i++)for(let j=0;j<3;j++)
 H.add(log((2**i*3**j*22)%R)); // 22 is inverse of 12
function safe(E,L,Y=[],s=0){
 if(Y.length===E.length) return !H.has(norm(s)) ||
   [0,1,-1].some(t=>Y.every((y,i)=>y===t*E[i]));
 const i=Y.length;
 for(let y=-E[i];y<=E[i];y++) if(!safe(E,L,[...Y,y],s+y*L[i])) return false;
 return true;
}
for(const E of [[20],[6,2],[21],[10,1]]){
 const j=E.length-1;
 for(let x=0;x<(j?131:1);x++)for(let y=0;y<131;y++){
  const L=j?[x,y]:[y];
  if(norm(L.reduce((s,a,i)=>s+a*E[i],0))===log(22)&&safe(E,L))
   throw Error("unexpected larger pattern");
 }
}
if(!safe([4,1,1],[43,58,122].map(log)))throw Error("missing witness");
const P=1140014249111142721n,Q=1108790702917n,U=43n**4n*20719n*5119n;
function smallPrime(n){if(n<2n)return false;for(let i=2n;i*i<=n;i++)if(n%i===0n)return false;return true;}
function pow(a,k){let b=1n;while(k){if(k&1n)b=b*a%P;a=a*a%P;k>>=1n;}return b;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
if(![Q,43n,20719n,5119n,131n].every(smallPrime)||Q*Q<=P||(P-1n)%Q||
 pow(2n,P-1n)!==1n||gcd(pow(2n,(P-1n)/Q)-1n,P)!==1n)throw Error("prime proof");
// Pocklington with the single certified factor Q > sqrt(P).
if(P%840n!==1n||P%131n!==130n||P%263n!==262n||(P+263n)/4n!==786n*U)
 throw Error("phase");
let D=[1n]; const N=P*786n*U;
for(const [p,e] of [[P,1],[2n,1],[3n,1],[131n,1],[43n,4],[20719n,1],[5119n,1]])
 D=D.flatMap(d=>Array.from({length:2*e+1},(_,i)=>d*p**BigInt(i)));
if(D.filter(d=>d<N&&(d+N)%263n===0n).length!==3)throw Error("full count");
```
