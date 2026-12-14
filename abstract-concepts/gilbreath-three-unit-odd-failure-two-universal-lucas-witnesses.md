# Two universal Lucas shifts exclude three-unit odd first failures for a factor family

**Theorem, all depths.** If the first orange wall cell on the actual prime-3 Gilbreath tape has odd height H≥3, its raw origin cannot be H+3 whenever H+2 has a prime factor q≤8,388,609. This is a condition on a factor, not a bound on H. The case of an origin with first toll 2 is excluded without any factor condition by [Hardy's earlier certificate](https://github.com/eliottcassidy2000/math/blob/2532f54ff6da2f902636be366449bfe7b8e18127/research/hardy_gilbreath_three_unit_odd_failure_prime_factor_certificate_20261214.md). Neither even first failures nor later cells after a hypothetical first failure are addressed.

## One larger shift tests all smaller periods

Use the [three-unit terminal collar](gilbreath-odd-first-failure-three-unit-loss-local-period.md) and [Hardy's single-Lucas veto](https://github.com/eliottcassidy2000/math/blob/8f13c48affb58206fa9324817366eefd76a6fb91/research/hardy_gilbreath_height_six_cannot_supply_odd_first_failure_20261214.md). Let n be the first odd hot depth and s the last earlier black depth. The two early toll units enter the even preterminal height H+1 by row e≤2q−2. Indeed if the first toll is 2 then e=1. Otherwise the intermediate height H+2 pays zero between the two early units; its row-one support is divisible by q, so its raw gaps are all 1 mod q, fixed by the initial unit toll. The corresponding consecutive primes cannot advance by 2 mod q for 2q prime positions, even allowing prime q itself. The zero-toll tail at height H+1 forces the row-e parity on the terminal top support to vanish.

Pick ANY dyadic L≥e, not necessarily the least possible one. The true rightmost top collar (of length s+1) extends as an L-periodic word C. Before n the actual top parity agrees with the Newton/Pascal polynomial B of degree s recovered from the last preceding black wall cell; at n its bit differs by 1. Therefore if s<L, Δ^L B is zero; and if s≥L, B and C differ on the collar by a single endpoint bit, forcing by interpolation
```
Δ^L B(i) = binomial(i−(n−s), s−L) mod 2.
```
A translated Lucas word cannot contain both 11 and 101. For odd degree all its ones are on one parity of indices, forbidding 11. For positive even degree the word is constant on adjacent pairs with a fixed phase, forbidding 101. Degree zero is constant. So a single large shift whose early XOR has both patterns vetoes all terminal periods dividing that shift at once.

## Two prime certificates cover early and late depths

| Universal shift L | first 11 (zero-based) | first 101 (zero-based) | gaps needed | last prime needed |
|---:|---:|---:|---:|---:|
| 2,097,152 | 1 | 4 | 2,097,159 | 34,136,191 |
| 16,777,216 | 9 | 57 | 16,777,276 | 310,249,399 |

The first row covers q≤1,048,577. For an endpoint n before the two patterns are fully visible in the previous prefix, compute the first 2,097,159 actual half-gaps. Their normalized wall is binary through 161 ticks and the *whole* remaining row at tick 161 is binary. All later rows of that finite cone remain binary under adjacent absolute differences. This takes only 161 rows, not a deep triangle.

For 1,048,577<q≤8,388,609, use the second row of the table. Until that witness is fully visible, the largest actual half-gap is **124**, from 191,912,783 to 191,913,031. The requisite raw seed G=H+3 is at least q+1, so it cannot occur anywhere in that earlier prefix. No differencing is needed for the second range. Packed odd and segmented byte sieves agreed on the 60-bit second-shift word and the maximum.

## Replay

```js
function witness(L, J, limit, drain) {
 const root = Math.floor(Math.sqrt(limit)), small = [];
 for (let p = 3; p <= root; p += 2)
   if (!small.some(q => q*q <= p && p % q === 0)) small.push(p);
 const block = 1 << 20, initial = [], word = [], pEnd = [], g = [];
 let last = 3, idx = 0, maximum = 0;
 outer: for (let lo=5; lo<=limit; lo+=2*block) {
   const hi=Math.min(limit,lo+2*block-2), m=Math.floor((hi-lo)/2)+1;
   const s=new Uint8Array(m);
   for (const p of small) {
     if (p*p>hi) break;
     let j=Math.max(p*p,Math.ceil(lo/p)*p);
     if (!(j&1)) j+=p;
     for (let k=(j-lo)/2;k<m;k+=p) s[k]=1;
   }
   for (let i=0;i<m;i++) if (!s[i]) {
     const p=lo+2*i, x=(p-last)/2; maximum=Math.max(maximum,x);
     if (idx<J) initial.push(x&1);
     if (idx>=L) {word.push((x&1)^initial[idx-L]);pEnd.push(p);}
     if (drain) g.push(x);
     last=p;
     if (++idx===L+J) break outer;
   }
 }
 const w=word.join(""), j=w.indexOf("11"), z=w.indexOf("101");
 if (idx!==L+J || j<0 || z<0) throw Error("witness");
 const m=Math.max(j+2,z+3), N=L+m;
 if (drain) {
   let a=Uint16Array.from(g.slice(0,N)), t=0;
   for (;;t++){
     if (a[0]>1) throw Error("unexpected wall");
     let hot=false;for(let i=0;i<N-t;i++) if(a[i]>1){hot=true;break;}
     if(!hot) break;
     for(let i=0;i<N-t-1;i++)a[i]=Math.abs(a[i+1]-a[i]);
   }
   if(t!==161)throw Error(t);
 }
 return [j,z,N,pEnd[m-1],maximum,w.slice(0,m)];
}
const a=witness(2**21,192,34500000,true),b=witness(2**24,60,310260000,false);
if(a.slice(0,4).join()!=="1,4,2097159,34136191" ||
   b.slice(0,5).join()!=="9,57,16777276,310249399,124") throw Error([a,b]);
console.log(a,b);
```

## Three historical draws

- [Low-rank Vitali witness-matrix changes](https://github.com/eliottcassidy2000/math/blob/23eac7fe6f1074d99118f94bae35d4f754838504/05-knowledge/results/witness_matrix_deep.out): keep a restricted form of the change, not just its support. Here a single Lucas column imposes a stricter condition than a nonzero parity mismatch.
- [Farey-14 versus the infinite golden line](https://github.com/eliottcassidy2000/math/blob/f8257af128c90ba11a3256b169332dfe8dcbedbc/07-reflections/the-farey-14-row-is-the-finite-depth-golden-line-opus-S315.md): a finite observation depth can favor a purpose-built scale over the asymptotic extremal. Here one large dyadic shift is a simultaneous observer, not an asymptotic claim about primes.
- [Elliptic contact-step search](https://github.com/eliottcassidy2000/math/blob/43d8a619785ce354543d68fc5a4bd8e8fbd062e0/05-knowledge/results/square_sum_contact_step_bound_20261019.md): finite interval controls must not be sold as a uniform budget. Here the argument covers all depths only because the finite XOR obstruction is permanent once its required prefix exists.
