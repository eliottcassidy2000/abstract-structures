# Mirror rails on the Fermat offset conic: an exact budget for what the table forgets

**Proved for the named Fermat axial chart, not a second-orientation theorem.** Use the [rational-ray height fence](https://github.com/eliottcassidy2000/math/blob/f63143534f1d700c3cc5229a6ea4469cce2d4aea/research/fermat-rational-ray-height-fence.md), the [Bott marked-periodicity comparison](https://github.com/eliottcassidy2000/math/blob/a68f25dff7103f848ff121a44df93837336339bc/05-knowledge/results/chanpak_bott_cayley_periods_20261115/BOTT.md), and the [mod-eight multiplication-table dictionary](https://github.com/eliottcassidy2000/math/blob/b4de8536d7d671c847c591b6193149cbdbf74b7c/05-knowledge/results/chanpak_mod8_synthesis_span3_20261115/SYNTHESIS.md). Write r≥3 for the Fermat index, M=2^(2^(r−1))=S², F_r=M²+1, a=M−h, and a²+b²=F_r with a>b>0. The axial read is b²=F_r−(M−h)².

## The inverse Collatz address has an asymmetric selection rule

The three-neighbor argument keeps the *local* table entries: a prime power dividing h−1 requires a square root of 2, one dividing h+1 requires a square root of −2, and if p^k exactly divides h then v_p(b²−1)=k at every odd p, since p does not divide 2M−h. Exactly one sign b≡±1 modulo p^k is then selected. Products of table-permutation signs are coarser: at h−1 the ×2 line requires every local sign positive, not just their product. Modulo 15, for instance, the permutation ×2 has positive global sign, while 2 has no square root at either 3 or 5. The two sign changes cancel only in the determinant read.

There is a further directional constraint. Modulo 8 the offset is 0 mod 4 if even; if odd, b is divisible by 4 and reduction modulo 16 gives h≡±1 mod 8. Since M≡1 mod 3, b²≡1+2h−h² mod 3 forbids h≡1 mod 3. The surviving residues modulo 24 are **0, 8, 9, 12, 15, 17, 20, 23**. These are necessary sieve entries, not a claim each entry is realized.

On the indicated + rail h≡1 mod 8, the address (h−1)/6 requires h≡1 mod 24, which is forbidden. On the − rail h≡7 mod 8, (h+1)/6 is integral exactly at the allowed class h≡23 mod 24. Writing k=(h+1)/6, the actual odd Collatz predecessor is 4k−1: 3(4k−1)+1=2h and h is odd, so the accelerated plus step sends it to h. On the other rail the formal mirror relation is 3(4k+1)−1=2h, but no axial offset meets its address condition. Neither division by six alone is the accelerated Collatz map.

The sign matters at every precision, not just mod eight. Because a>b, h+1<M. For odd h let σ=±1 with h≡σ mod 8. Then v₂(h²−1)=v₂(h−σ)+1 < v₂(2M), so
```
v₂(h−σ) = 2v₂(b)−1.
```
In particular on the allowed h≡23 mod 24 rail, v₂(k) is **even and at least two**. For even positive h the corresponding identity is v₂(b²−1)=2v₂(h), since h<M. The modulo-eight table is thus the first level of this actual valuation observer. The [signed Collatz archive](https://github.com/eliottcassidy2000/math/blob/f3d8dae2c87da206bcc4dcf4c25fb4abb2f63288/05-knowledge/results/signed_collatz_fermat_farey_transport_20261129/README.md) likewise preserves the signed address rather than assuming a dynamical or primality implication.

At an odd modulus m the pair of abstract rails h=24t+σ and k=4t are exactly equivalent when h is reported modulo 24m (or modulo 3m if σ is known). Reporting h only modulo m loses exactly a factor gcd(3,m) in the address; k still determines t modulo m. Thus loss at the prime 3 is a definite kernel of a finite map, not a Bott return. Real Bott periodicity is the marked Clifford stabilization in the archive: Cl_(0,k+8) ≅ Cl_(0,k)⊗M₁₆(R). For example Cl_(0,1) and Cl_(0,7) are C and M₈(R)⊕M₈(R), respectively, while the ×2 sign reads + on both 1 and 7. The arithmetic read really merges two Clifford types; it is not an eight-period equivalence of either the Collatz trajectory or the conic.

## Full axis sieve and the exact odd-prime cost of reflecting the conic

Compare the axis F−x² with the center x²−F at an odd p not dividing F. Write ν_A(p,j), ν_C(p,j) for the occupied x classes modulo p^j, including zero squares. Then at **every** depth:
```
ν_A(p,j)−ν_C(p,j) = 0            for p≡1 mod 4,
                  = p^(j−1)     for p≡3 mod 4.
```
The split case follows by multiplication of a root by a square root of −1. In the nonsplit case, the two reads exchange unit squares with unit nonsquares. The complete quadratic character sum of x²−F modulo p is −1 (count u²=x²−F by the multiplication table (x−u)(x+u)=F). Thus F−x² gives one more nonzero-square residue at the first level. Every such unit lifts freely. The two reads have the same square occupancy in each simple zero class, because x↦±(x²−F) is a bijection from that class onto multiples of p at every depth. This proves the formula, including the exact factor p^(j−1); in particular more precision never makes the signed chart comparison disappear. This extends the [existing center occupancy calculation](https://github.com/eliottcassidy2000/math/blob/82f6a6b61aeaa3f20b090fb24a7dd376331d8544/05-knowledge/results/weil_fermat_prime_power_larger_sieve_constant_20261211.md) rather than replacing its stronger center-specific dyadic constant estimate.

The full axial sieve gives **O(√H)** offsets in every interval of H consecutive integers, uniformly in r and the interval. This is a direct arithmetic-large-sieve proof for the axis, with the same exponent as the earlier center result. For good odd p, ν_A(p,1)≤(p+3)/2, and the sieve weight (p−ν_A)/ν_A≥exp(−8/p) for p≥5. At 3 the same lower bound holds directly (F≡2, ν_A=2). If p divides F_r, p≥2^(r+2)+1 by the usual Fermat order argument: ord_p(2)=2^(r+1), then p≡1 mod 8 makes 2 a quadratic residue. Thus
```
Σ_(p|F_r) 1/p ≤ (2^r+1)/((r+2)(2^(r+2)+1)) < 1/12.
```
For large Q at least Q/3 integers up to Q are odd squarefree (density 4/π²). Removing those divisible by a bad prime costs less than Q/12. The sum over all d≤Q of Σ_(p|d)1/p is at most Q Σ_p1/p² < Q. In particular only at most Q/10 have this sum above 10. Consequently ≥cQ good squarefree moduli have product sieve weight at least exp(−80). The denominator of the [arithmetic large sieve](https://ford126.web.illinois.edu/sieve_notes_large_sieve.pdf#page=7) is ≫Q with an absolute constant. Take Q≈√H in (H+Q²)/Q. The simpler h±1 sieve is a necessary consequence of these full local tests, not an independent factor to multiply into the bound. No squarefree approximation is used in the prime-power identity itself.

## A real witness for the allowed inverse branch

F_13 has a noncanonical primitive orientation on h≡23 mod 24 with **v₂(h+1)=7, v₂(b)=4 and v₂(k)=6**. The displayed divisor 2710954639361 and its complementary divisor need not be certified prime for this check. Euclidean reduction starting with the known square root M of −1 modulo each divisor supplies two explicit sum-of-two-squares representations; the multiplication formula checks the full norm. In the replay F_7 and F_8 give odd offsets in classes 17 and 9 respectively, so odd offsets do not all carry the user's signed division-by-six address.

### Three older methods to keep using

- [Paley cluster character sums](https://github.com/eliottcassidy2000/math/blob/561f4c0748113fa04182a59ea61ee960e16f4d21/01-canon/theorems/THM-438-paley-cluster-integrals-are-catalan.md): the exact complete sum, rather than only the global average sign, is what measures the one-class mirror imbalance.
- [Newton's exceptional pivot carry](https://github.com/eliottcassidy2000/math/blob/3c7d8e7ef5048418e6a0694354ce619cac16c79b/01-canon/theorems/THM-3231-fraction-free-simple-pivot-wall-second-order-blowup-carry.md): a first-level zero can hide a higher-order obstruction; here simple zero classes can be lifted by a bijection, so their contribution is matched rather than guessed.
- [Latin trades on shared Pythagorean legs](https://github.com/eliottcassidy2000/math/blob/6b115cb032e0cdc87ee62983a18febe38006ddcc/05-knowledge/results/chanpak_square_latin_trades_20261122/PROOF.md): named modular reflections preserve a prescribed interface, yet the subsequent coprimality test sees information the local matching did not retain. Here the gcd kernel at 3 and the deeper dyadic valuation play different roles.

## Replay

```js
const mod=(x,p)=>(x%p+p)%p;
let checks=0;
for(let n=3;n<=16;n++)for(const p of [3,5,7,11,13,17,19,23,29,31,641])for(let j=1,q=p;q<=3000;j++,q*=p){
 let M=1;for(let t=0;t<2**(n-1);t++)M=M*2%q;
 let F=(M*M+1)%q;if(F%p===0)continue;
 const sq=new Uint8Array(q);for(let x=0;x<q;x++)sq[x*x%q]=1;
 let A=0,C=0;for(let t=0;t<q;t++){A+=sq[mod(F-t*t,q)];C+=sq[mod(t*t-F,q)];}
 if(A-C!==(p%4===3?q/p:0))throw [n,p,j,A,C];checks++;
}
console.log({checks});
```

```js
const root=n=>{if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}};
const pow=(x,a,p)=>{let y=1n;while(a){if(a&1n)y=y*x%p;x=x*x%p;a>>=1n;}return y;};
function rep(p){let r;for(let g=2n;g<128n;g++)if(pow(g,(p-1n)/2n,p)===p-1n){r=pow(g,(p-1n)/4n,p);break;} if(!r)throw p;let s=p;while(r*r>p)[s,r]=[r,s%r];const t=root(p-r*r);if(r*r+t*t!==p)throw [p,r,t];return [r,t];}
const abs=x=>x<0n?-x:x;
const all=[
[5,641n,6700417n],
[6,274177n,67280421310721n],
[7,59649589127497217n,5704689200685129054721n],
[8,1238926361552897n,93461639715357977769163558199606896584051237541638188580280321n]];
for(const [n,p,q] of all){const M=1n<<BigInt(2**(n-1));if(p*q!==M*M+1n)throw n;
 const [x,y]=rep(p),[z,w]=rep(q);
 for(const sign of [-1n,1n]){const a=abs(x*z-sign*y*w),b=abs(y*z+sign*x*w),A=a>b?a:b,B=a>b?b:a,h=M-A;if(A*A+B*B!==M*M+1n)throw "norm";console.log([n,...[A,B,h,h%24n].map(String)]);}
}
function byRoot(p,r){let s=p;r%=p;while(r*r>p)[s,r]=[r,s%r];const t=root(p-r*r);if(r*r+t*t!==p)return null;return [r,t];}
for(const [n,p] of [[9,2424833n],[10,45592577n],[11,319489n],[12,114689n],[13,2710954639361n]]){const M=1n<<BigInt(2**(n-1)),F=M*M+1n;if(F%p){console.log([n,"bad factor"]);continue;}const q=F/p,r=byRoot(p,M),s=byRoot(q,M);if(!r||!s){console.log([n,"bad gaussian"]);continue;}let [x,y]=r,[z,w]=s;for(const sign of [-1n,1n]){let a=abs(x*z-sign*y*w),b=abs(y*z+sign*x*w),A=a>b?a:b,B=a>b?b:a,h=M-A;if(A*A+B*B!==F)throw "norm";if(h){let v=x=>{let z=0;while(x%2n===0n){x/=2n;z++}return z};const k=(h+1n)/6n;console.log([n,String(h%24n),v(h%2n?h+(h%8n===7n?1n:-1n):h),v(B),h%24n===23n?v(k):null,String(h%1000000000n),h.toString().length]);}}}
```
