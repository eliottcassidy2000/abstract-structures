# The first locally surviving cheap Collatz gap fails on a cycle

The [successor surcharge](https://github.com/eliottcassidy2000/abstract-structures/blob/a757ef43a5d4ff16d3ff4150f5e7352b83a71a9a/abstract-concepts/collatz-square-mark-1440-false-pass-and-31-move-surcharge.md) left exponent 38 after a 12-move mark-to-mark gap. It [passes every finite modulus on the exact word](https://github.com/eliottcassidy2000/abstract-structures/blob/f8ef857cf822e4a91a018f049bc77ac1c3e3404a/abstract-concepts/collatz-exponent-38-receipt-passes-every-finite-modulus.md), even with both roots divisible by six locally. Nonetheless it cannot occur on a positive cycle. Exponents 40–72 are excluded by the finite tests below. Thus for k odd steps, h halvings, m square marks, and r gaps of cost 12 in a cycle,
```
k+h ≥ 13m + 67r.
```

## Integral test at exponent 38

Both square-mark roots t,u are divisible by six in a cycle: they are even, and a marked source with a predecessor is nonzero mod 3, which in the square-exit formula forces the root to be a multiple of three. Set X=2^22(u/6), Y=9(t/6). Eliminating the source on the exact exponent cylinder gives
```
X² − dY² = N, d=39268272421, N=205067644867=79·2595792973.
```
We will not even need the condition 2^22|X: **no solution has 9|Y**. This argument requires the predecessor for the first mark; it does not settle an initial mark at a multiple of three.

Take X,Y>0 by symmetry (Y=0 would make N a square). Squarefreeness of N gives gcd(X,Y)=1 and gcd(Y,N)=1. Thus r=X/Y mod N is one of precisely four roots of r²=d mod N. Let z=(rY−X)/N. Then gcd(z,Y)=1 and
```
|z/Y − (r−√d)/N| = 1/[Y²(X/Y+√d)] < 1/(2Y²).
```
By the continued-fraction approximation criterion, z/Y is a convergent of α=(r−√d)/N. Start the complete quotient with P=−r,Q=−N in (P+√d)/Q. At step i with convergent hᵢ/kᵢ, the identity
```
(Q₀ hᵢ−P₀ kᵢ)²−d kᵢ² = (−1)^(i+1) Q₀ Q_(i+1)
```
follows from the Euclidean recurrences (or by substituting the complete quotient after the convergent and expanding). Therefore the right norm requires Q_(i+1)=(−1)^i, and we can test Y≡kᵢ mod 9.

Record the full deterministic state (P,Q,index parity; last two numerator and denominator residues mod 9) until it repeats. The four complete runs are:
```
r              states    norm-hit index   Y mod 9
124844911430   352170          285206           3
 51669010734   352166          209702           6
153398634133   352166          142464           3
 80222733437   352169           66968           6
```
The repeating state includes the mod-9 convergent register, so later periods do not change this result. An all-modulus square test on the affine cylinder and this integer Pell-orbit test are different operations.

For the remaining even c=40,…,72, test the co-root equation for (2,1,2,3) from the earlier proof: take A=4,Q=64,P=27,J=23 and C=2^c. Mod 81 leaves only c=44,56. Mod 169 excludes both even with unrestricted root residues there. Consequently the next mark, if in a cycle, has c≥74. The following gap costs at least 4+74+3=81. Pair each 12-move gap with its distinct successor: each two-gap block costs at least 93=2·13+67. Exponent 74 is not asserted to lift.

## Replay of the integral test

```js
const d=39268272421n,N=205067644867n,s=198162n;
function pow(a,n,p){a=mod(a,p);let r=1n;for(;n;n>>=1n,a=a*a%p)if(n&1n)r=r*a%p;return r}
function mod(n,p){return (n%p+p)%p}
function sqrt(a,p){
 a=mod(a,p);if(!a)return 0n;if(pow(a,(p-1n)/2n,p)!==1n)throw Error("nonsquare");
 let q=p-1n,m=0;while(!(q&1n)){q>>=1n;m++}let z=2n;while(pow(z,(p-1n)/2n,p)===1n)z++;
 let c=pow(z,q,p),t=pow(a,q,p),r=pow(a,(q+1n)/2n,p);
 while(t!==1n){let i=1,k=t*t%p;while(k!==1n){k=k*k%p;i++}let b=pow(c,1n<<BigInt(m-i-1),p);r=r*b%p;c=b*b%p;t=t*c%p;m=i}
 return r;
}
function floor(a,b){let q=a/b;if(a%b&&((a<0n)!==(b<0n)))q--;return q}
if(!(s*s<d&&(s+1n)**2n>d))throw Error("s");
const p=79n,q=2595792973n;
const rp=sqrt(d,p),rq=sqrt(d,q);
for(const x of [rp,-rp])for(const y of [rq,-rq]){
 const r=mod(x+p*mod((y-x)*pow(p,q-2n,q),q),N);
 if((r*r-d)%N)throw Error("root");
 let P=-r,Q=-N,i=0, seen=new Set(), hits=[],abs1=0;
 const M=1n<<22n;let h0=0n,h1=1n,k0=1n,k1=0n, hh0=0n,hh1=1n,kk0=1n,kk1=0n;
 for(;;i++){
  let key=[P,Q,i%2,hh0,hh1,kk0,kk1].join(":");if(seen.has(key))break;seen.add(key);
  const a=floor(P+s+(Q<0n?1n:0n),Q);
  let PP=a*Q-P,QQ=(d-PP*PP)/Q;
  if(QQ*Q!==d-PP*PP||!QQ)throw Error("quotient");
  let h2=mod(a*h1+h0,M),k2=mod(a*k1+k0,M);[h0,h1,k0,k1]=[h1,h2,k1,k2];
  let hh2=mod(a*hh1+hh0,9n),kk2=mod(a*kk1+kk0,9n);[hh0,hh1,kk0,kk1]=[hh1,hh2,kk1,kk2];
  if(QQ===1n||QQ===-1n)abs1++;
  if(QQ===(i%2?-1n:1n))hits.push([i,String(mod(r*k1-N*h1,M)),String(kk1)]);
  P=PP;Q=QQ;
  if(i>2000000)throw Error("long");
 }
 console.log({r:String(r),steps:i,abs1,hits:hits.slice(0,20),hitCount:hits.length});
}
```

The live comparison is [the separate signed 1440 Pell-rail audit](https://github.com/eliottcassidy2000/math/blob/ba704865b1e0159222271b20217cf41f37a89e61/research/collatz-1440-twisted-pell-signed-exponents-mod12.md): admissible local characters need not identify the actual marked Pell orbit. [The shared-middle 144 calculation](https://github.com/eliottcassidy2000/math/blob/ceea8cb51071c801c848da62153343cd4f29e65a/research/collatz-144-1440-sharp-two-halving-square-mark-pell-seams.md) similarly separates realizable legs from composable ones.
