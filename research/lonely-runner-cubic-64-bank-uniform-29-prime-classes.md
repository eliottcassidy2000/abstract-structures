# The three-cubic 64-clock bank works uniformly in 29 odd residue classes

The bank (1,2),(1,4),(3,22) from [Cauchy’s three-field calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/130a19da8d62e98012a9c126c9c5176136f69350/research/lonely-runner-64-phase-three-cubics-f193-all-roots.md) works for **all primes p not congruent to 1, 31, or 63 modulo 64** and all primitive 64th roots in the algebraic closure of F_p. This uses an exact finite norm reduction, not testing a growing prime list. In characteristic zero the singleton already cannot vanish (a nonzero degree-31 polynomial cannot be divisible by X^32+1). The finite-field statement is only about the auxiliary bank, not the continuous lonely-runner inequality.

## Split into short independent phase blocks

Let z be primitive of order 64, and write F(X)=sum_{i<32} f_i X^i with f_i=±1. For an odd p≡1 mod 4 with s=v₂(p−1) in {2,3,4,5}, put m=2^(s−1) and d=32/m. Then y=z^d is primitive of order 2m and in F_p. The order of p mod 64 is d, so X^d−y is irreducible over F_p. Decompose F(z) by the exponents mod d: it is zero iff each of d signed polynomials of length m vanishes at y.

For p≡3 mod 4 with s=v₂(p+1) in {2,3,4}, put m=2^s and d=32/m. Then y=z^d is primitive of order 2m and lies in F_{p²}. Now ord₆₄(p²)=d, by the elementary lifting law for 2-adic valuations, so the same block condition holds over F_{p²}. These negative classes cover p≡3 mod 8, p≡7 mod 16, and p≡15 mod 32. The only uncovered odd classes after both reductions are 1,31,63 mod 64.

If any signed block A(y) vanishes, p divides its cyclotomic norm (reduce its resultant with Y^m+1). At lengths 2 and 4 the norms only have the factor 2. At length 8 the only odd norm-prime is 17. For length 16, all odd norm-primes modulo 32 are 1,17,31, so none has the required negative class 15. On the positive side the only surviving exception at length 8 is p=17; at length 16 there are 29 in class 33 mod 64. All other primes in the 29 classes are solved by the singleton alone.

## Repair the finite exceptions

For each exceptional p and each y in F_p with y^m=−1, enumerate the length-m signed block masks whose value at y is zero, and interleave d such blocks. Each resulting mask is a necessary and sufficient singleton zero at every root z of X^d−y. Apply the same residue-block evaluation to each of the three cubic sign masks. There are 8,749,056 tests when counted as (y, full mask); none loses all three. The third cubic is used after the first two both fail at p=17,97,353,673,1249,2081,2657. The eighteen-order and two-torsion analogies are limited: here only the literal cyclotomic block decomposition and marked offsets determine the arithmetic repair.

The [aliquot fiber compression](https://github.com/eliottcassidy2000/abstract-structures/blob/130a19da8d62e98012a9c126c9c5176136f69350/research/lonely-runner-64-phase-three-cubics-f193-all-roots.md#archive-draws) suggests counting at the actual block level; the [Petersen pentagon code](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/research/petersen-pentagon-xor-noisy-boolean-code.md) suggests keeping the independent cubic tests; and the [rational tangent denominator gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89e7033278cf3740c598e4d13868b11621c1f9cb/sources/project03-rational-tangent-progression-denominator-gate.md) suggests narrowing the arithmetic exceptions before searching.

## Replay

The signed polynomial norm is computed recursively as the norm of B(Y)^2−Y C(Y)^2 modulo Y^(m/2)+1, where A(X)=B(X²)+XC(X²). The largest intermediate bound at length 16 is 2^49 (use at most 2n summands of product size at each descending step). Thus all integer operations in the norm loop are exact in JavaScript. Trial division through 65,536 suffices by the norm bound m^(m/2) from Parseval and AM–GM.

```javascript

const mod=(a,n)=>(a%n+n)%n;
function norm(a){
 if(a.length===1)return Math.abs(a[0]);
 const n=a.length>>1,B=new Float64Array(n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let k=i+j;B[k%n]+=(k<n?1:-1)*a[2*i]*a[2*j];
  k++;B[k%n]-=(k<n?1:-1)*a[2*i+1]*a[2*j+1];
 }
 return norm(B);
}
const primes=[];const comp=new Uint8Array(65537);for(let p=2;p<comp.length;p++)if(!comp[p]){primes.push(p);for(let i=p*p;i<comp.length;i+=p)comp[i]=1}
function factors(n){const a=[];for(const p of primes){if(p*p>n)break;if(n%p===0){a.push(p);do n/=p;while(n%p===0)}}if(n>1)a.push(n);return a}
function census(m){
const Z=new Map();let max=0;for(let s=0;s<(1<<(m-1));s++){
const a=Array.from({length:m},(_,i)=>(s>>i)&1?1:-1),t=norm(a);
if(!Number.isSafeInteger(t)||t<=0)throw [s,a,t];if(!Z.has(t))Z.set(t,s);max=Math.max(max,t);
}
const U=new Map();for(const [x,s]of Z)for(const p of factors(x))if(!U.has(p))U.set(p,s);
return {m,max,norms:Z.size,all:[...U].sort((a,b)=>a[0]-b[0]),pos:[...U].filter(([p])=>p%(4*m)===2*m+1).sort((a,b)=>a[0]-b[0]),neg:[...U].filter(([p])=>p%(2*m)===m-1).sort((a,b)=>a[0]-b[0])}
}


const pow=(a,n,p)=>{let v=1;for(;n;n>>=1,a=a*a%p)if(n&1)v=v*a%p;return v};
const twist=(m,a)=>(m>>>a)|(~m<<(32-a));
function test(p,m,bank=[[1,2],[1,4],[3,22]]){
 const d=32/m,l=m/2, B=1<<l, MASK=B-1;
 const D=Array.from({length:d},()=>new Uint32Array(B*B));
 const E=Array.from({length:d},()=>new Uint32Array(65536));
 for(let j=0;j<d;j++){
 for(let b=1;b<D[j].length;b++){const u=b&-b;D[j][b]=D[j][b^u]|1<<((31-Math.clz32(u))*d+j)}
 for(let b=1;b<65536;b++){const u=b&-b,k=31-Math.clz32(u);E[j][b]=E[j][b^u]|(k%d===j?1<<Math.floor(k/d):0)}
 }
 const roots=[];let maskCount=0,maxBank=0;
 for(let y=2;y<p;y++)if(pow(y,m,p)===p-1){
  const w=[1];for(let j=1;j<m;j++)w.push(w.at(-1)*y%p);
  const target=w.reduce((s,x)=>s+x,0)*((p+1)>>1)%p;
  const L=new Uint32Array(B),R=new Uint32Array(B);
  for(let b=1;b<B;b++){const u=b&-b,k=31-Math.clz32(u);L[b]=(L[b^u]+w[k])%p;R[b]=(R[b^u]+w[k+l])%p;}
  const Z=Array.from({length:p},()=>[]);for(let b=0;b<B;b++)Z[R[b]].push(b);
  const f=[];for(let b=0;b<B;b++)for(const c of Z[(target+p-L[b])%p])f.push(b|(c<<l));
  roots.push([y,f.length]);maskCount+=f.length**d;
  function isZero(v){for(let j=0;j<d;j++){
      const b=E[j][v&65535],c=E[j][v>>>16];if((L[b]+R[c])%p!==target)return false;
  }return true;}
  function walk(v,j){if(j<d){for(const b of f){const z=walk(v|D[j][b],j+1);if(z!==null)return z}return null;}
    for(let i=0;i<bank.length;i++){const [a,b]=bank[i];if(!isZero(v^twist(v,a)^twist(v,b))){maxBank=Math.max(maxBank,i+1);return null}}
    return v>>>0;
  }
  const bad=walk(0,0);if(bad!==null)return {p,m,roots,maskCount,bad:[y,bad],maxBank};
 }
 return {p,m,roots,maskCount,bad:null,maxBank};
}

const data=[2,4,8,16].map(census);
if(data.map(x=>x.norms).join()!=="1,1,2,74"||data.some(x=>x.neg.length))throw Error("norm class");
const tests=data.flatMap(({m,pos})=>pos.map(([p])=>test(p,m)));
if(tests.length!==30||tests.some(x=>x.bad)||tests.reduce((s,x)=>s+x.maskCount,0)!==8749056)throw Error("repair count");
console.log(tests.map(x=>[x.p,x.maskCount,x.maxBank]));
```
