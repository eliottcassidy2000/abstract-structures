# One prime relays two live Pell digits and breaks the branch ambiguity

Start with the [sharp shared pair of length 32](https://github.com/eliottcassidy2000/math/blob/559fe5ecfbd75fc8280cc6d37c821e002a9dd6df/research/collatz-shared-seed-raw-square-joins-sharp-32.md). In norm-30 coordinates let Z=(6+√6)U^e, U=5+2√6, and B=(92064214136+2·3^18 X²)/14755320499, where X is the first coordinate of Z. Keep the [central 523 address](https://github.com/eliottcassidy2000/math/blob/b9917f1092c181c13581267cfef5e7da1ef21f86/research/heraclitus_collatz_pell_523_29_branch_blind_spot_all_precisions.md), in the critical 41 cell. The even branch then obeys e≡40 mod 168, and the odd branch e≡61 mod 168; both have e≡9 mod 29. The two live digits to be relayed are the first live 523 digit and the first fine 3137 digit. By the [3137](https://github.com/eliottcassidy2000/math/blob/b88a414cf31404ab6503efc4d18482fac82a852a/research/collatz-pell-3137-relays-first-live-523-digit.md) and [37643](https://github.com/eliottcassidy2000/math/blob/5976935f0ee9b1ed3fe33d1c7cf364dfdb581a29/research/collatz-pell-37643-unfolded-relay-for-first-3137-digit.md) results, they are independent coordinates e mod 523 and e mod 3137 once the branch and the coarse 3137 address needed to interpret the latter have been recovered. Recovering e mod 523 supplies that coarse address. All 523·3137 choices occur on each branch on a fixed rung: neither prime divides the original odd Pell-order guard, the rung’s dyadic guard, or the critical moduli 168 and 29.

**The least good-reduction prime whose one raw seed residue recovers both coordinates is 157502497. It also distinguishes the branches.** This means one physical residue replaces two reads and a branch bit, not that its modulus is smaller than the product of the two older relay moduli.

## Order test and the remaining reflection

Let K=523·3137=1640651. The order T of U at a candidate prime must be divisible by K. Otherwise an actual allowed exponent progression has a step preserving the entire local Pell point but moving at least one of the two digits. At all good primes the norm-one torus has order p−1 or p+1: split 6 gives a multiplicative group over the prime field, nonsplit 6 gives the kernel of its quadratic extension’s norm. Thus only p≡±1 mod K need be tested. The scan below checks every candidate up to 157502497, proving that the only earlier prime with both factors in T is **3281303**, with T=K.

For p not dividing the coordinate/normalization constants, matching seed reads means X²=X'² and hence Y²=Y'². The states differ by a common sign, conjugation, or both. A common sign never changes e mod K. For conjugation their exponent sum must give V or −V under powering by U, where V=conj(6+√6)/(6+√6)=(7−2√6)/5. At 3281303, one of V or −V is U^1628380. The fold is e↦1628380−e mod K. Both branches hit every phase of that odd-order subgroup; it has exactly one fixed point 814190. Its branch-conditional image has (K+1)/2=820326 distinct addresses. It loses one coordinate-pair distinction on every nonsingleton orbit.

At 157502497 the order is 16K, so the subgroup with e fixed modulo 8 has order 2K. The squares in the two branches belong to the exponent cosets 0 and 5 mod 8. For same-branch reflection the possible exponent sums are 0 or 2 mod 8, and for cross-branch reflection the sum is 5 mod 8. In each case (V U^(−s))^(2K) is nonidentity for s=0,2,5. Negating V does not alter this test. A common sign shifts by 8K, preserving both the branch and the two digits. The two cosets therefore give disjoint images, each with exactly K addresses and the two coordinates bijective within each image. For example the marked earlier-board addresses B≡11 mod 3137 and B≡14582 mod 37643 are read at the new prime as 124477347 on the even branch and 65189066 on the odd branch. No infinite search over integer seeds or comparison of all point pairs is needed.

Archive transfers: [Hamming replacement with a distinguished pair](https://github.com/eliottcassidy2000/math/blob/2ea0220b4d248e855358a60af07ecea3489bceb8/05-knowledge/results/ten_label_matching_hamming_20261018n.md) suggests keeping the branch bit even when both coordinate digits are known; [two-clock Wieferich carry](https://github.com/eliottcassidy2000/math/blob/2ea0220b4d248e855358a60af07ecea3489bceb8/05-knowledge/results/session107_quasirandom_arithmetic_20261029/orders/ORDERS_CARRIES_AND_CRT.md) suggests testing the order before claiming the read sees a lift; [Salem-factor extraction](https://github.com/eliottcassidy2000/math/blob/5593eaf8d5f76246eb78f2c93e02a8ba526f970a/05-knowledge/results/kaczynski_multicover_hyperbolic_factor_constant_noise_gap_20261214.md) separates the factor that forces an obstruction from an irrelevant part of the whole spectrum. The proof is about the exact Pell witness family, not a new Collatz descent assertion.

## Exact replay
```js
const J=[["2","1","3281303","1640651","1",[true,true]],["4","-1","6562603","6562602","6",[false,false]],["6","1","9843907","9843906","6",[true,true]],["8","1","13125209","13125210","42",[false,false]],["12","1","19687813","9843907","1",[true,true]],["18","-1","29531717","29531716","4",[false,false]],["20","1","32813021","32813020","4",[true,true]],["36","1","59063437","29531719","7",[false,false]],["38","1","62344739","31172370","6",[false,false]],["72","-1","118126871","59063435","1",[true,true]],["82","-1","134533381","67266691","1",[true,true]],["86","1","141095987","70547994","6",[true,true]],["96","1","157502497","26250416","8",[false,false]]];
const normal=x=>JSON.parse(JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v));
const scan=()=>{const K=523n*3137n,base=168n*29n,mod=(x,m)=>(x%m+m)%m, gcd=(a,b)=>b?gcd(b,a%b):a;
const mul=(a,b,p)=>[mod(a[0]*b[0]+6n*a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0],p)];
const pow=(a,e,p)=>{let t=1n;for(;e;e>>=1n,a=a*a%p)if(e&1n)t=t*a%p;return t};
const P=(a,e,p)=>{let t=[1n,0n];for(;e;e>>=1n,a=mul(a,a,p))if(e&1n)t=mul(a,t,p);return t};
const prime=n=>{if(n<2n)return false;for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n)return false;return true};
const fac=n=>{const a=[];for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n){a.push(q);while(n%q===0n)n/=q;}if(n>1n)a.push(n);return a;};
const one=([a,b])=>a===1n&&b===0n,U=[5n,2n],rows=[];
for(let h=2n;h<=100n;h+=2n)for(const s of [-1n,1n]){
 const p=h*K+s;if(!prime(p))continue;
 let T=pow(6n,(p-1n)/2n,p)===1n?p-1n:p+1n;
 for(const q of fac(T))while(T%q===0n&&one(P(U,T/q,p)))T/=q;
 const d=gcd(T,base);let V=[7n*pow(5n,p-2n,p)%p,mod(-2n*pow(5n,p-2n,p),p)];
 const fold=[40n,61n].map(a=>{while(a%29n!==9n)a+=168n;const W=mul(V,P(U,mod(-2n*a,T),p),p);return [W,W.map(x=>mod(-x,p))].some(x=>one(P(x,T/d,p)));});
 rows.push([h,s,p,T,d,fold]);
 if(T%K===0n&&!fold.some(Boolean))return rows;
}return rows;};
if(JSON.stringify(normal(scan()))!==JSON.stringify(J))throw Error("prime scan");
const more=()=>{const K=523n*3137n,base=168n*29n,mod=(x,m)=>(x%m+m)%m, gcd=(a,b)=>b?gcd(b,a%b):a;
const mul=(a,b,p)=>[mod(a[0]*b[0]+6n*a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0],p)];
const pow=(a,e,p)=>{let t=1n;for(;e;e>>=1n,a=a*a%p)if(e&1n)t=t*a%p;return t};
const P=(a,e,p)=>{let t=[1n,0n];for(;e;e>>=1n,a=mul(a,a,p))if(e&1n)t=mul(a,t,p);return t};
const prime=n=>{if(n<2n)return false;for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n)return false;return true};
const fac=n=>{const a=[];for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n){a.push(q);while(n%q===0n)n/=q;}if(n>1n)a.push(n);return a;};

const p=157502497n,T=26250416n,p0=3281303n;const V=(p)=>[7n*pow(5n,p-2n,p)%p,mod(-2n*pow(5n,p-2n,p),p)];const cross=P(mul(V(p),P([5n,2n],T-5n,p),p),T/8n,p);
const size=1282n,m=new Map;let v=[1n,0n];for(let i=0n;i<size;i++){m.set(v.join(),i);v=mul(v,[5n,2n],p0);}
const jump=P([5n,2n],K-size,p0);let t=V(p0),d=null;if(P(t,K,p0)[0]!==1n)t=t.map(x=>mod(-x,p0));for(let i=0n;i<=size;i++){if(m.has(t.join())){d=mod(i*size+m.get(t.join()),K);break;}t=mul(t,jump,p0);}
return {cross,ret:P([5n,2n],T,p*p),d,fixed:mod(d*(K+1n)/2n,K),K};};
const z=normal(more());
if(z.d!=="1628380"||z.fixed!=="814190"||z.cross.join()!=="58849357,21181624")throw Error("reflection");
const addr=()=>{const K=523n*3137n,base=168n*29n,mod=(x,m)=>(x%m+m)%m, gcd=(a,b)=>b?gcd(b,a%b):a;
const mul=(a,b,p)=>[mod(a[0]*b[0]+6n*a[1]*b[1],p),mod(a[0]*b[1]+a[1]*b[0],p)];
const pow=(a,e,p)=>{let t=1n;for(;e;e>>=1n,a=a*a%p)if(e&1n)t=t*a%p;return t};
const P=(a,e,p)=>{let t=[1n,0n];for(;e;e>>=1n,a=mul(a,a,p))if(e&1n)t=mul(a,t,p);return t};
const prime=n=>{if(n<2n)return false;for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n)return false;return true};
const fac=n=>{const a=[];for(let q=2n;q*q<=n;q=q===2n?3n:q+2n)if(n%q===0n){a.push(q);while(n%q===0n)n/=q;}if(n>1n)a.push(n);return a;};

const p0=14755320499n,C=92064214136n,A=2n*3n**18n,U=[5n,2n],Z0=[6n,1n],B=(e,q)=>{const x=mul(Z0,P(U,e,q),q)[0];return mod((C+A*x*x)*pow(p0,q-2n,q),q);};
const q1=3137n,q2=37643n,q3=157502497n;
const out=[];
for(const [a,v] of [[40n,14582n],[61n,14582n]]){
 const j1=[];for(let e=a%6n;e<3138n;e+=6n)if(B(e,q1)===11n)j1.push(e%523n);
 const j2=[];for(let e=a%2n;e<6274n;e+=2n)if(B(e,q2)===v)j2.push(e%3137n);
 if(j1.length!==1||j2.length!==1)throw Error("older anchors");
 let e=j1[0];while(e%3137n!==j2[0])e+=523n;while(e%8n!==a%8n)e+=K;
 out.push([a,j1[0],j2[0],e,B(e,q3)]);
}
return out;};
if(normal(addr()).map(x=>x.at(-1)).join()!=="124477347,65189066")throw Error("relay address");

```
