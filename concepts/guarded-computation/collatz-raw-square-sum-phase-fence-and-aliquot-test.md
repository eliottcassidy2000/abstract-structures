# Raw square-sum chords see the sign and the phase of a 9/8 ascent

This is a restriction on *actual unshifted labels*, not on the [translated two-rail chords](collatz-two-rail-square-sum-chord-cap-and-88-receipt.md). It also separates two different uses of a divisor sum in the [20-step aliquot-pair compiler](https://github.com/eliottcassidy2000/math/blob/cc9d904745888477b2fda4e643359dbff51e851d/research/collatz-aliquot-pair-exact-twenty-step-compiler-law.md): running a Collatz receipt independently at each endpoint of an aliquot edge is not the same as using that edge as a square-sum chord.

## Three phases and a complete local veto

Write T_s(u)=u/2 for u even and (3u+s)/2 for u odd, with s=+1 or −1. Start at 8^k m−5s with m≡1 mod 8. At block i and phase j=0,1,2 the actual label is
~~~
u_s(i,j)=H(i,j)−s d_j,
H(i,j)=2^(3(k−i)−j) 3^(2i+j) m,     d=(5,7,10).
~~~
This follows by applying the two odd steps to the negative period-three anchor for s=+1 and its sign reflection for s=−1, then taking one even step. It is the translated 9/8 dilation, with the carry retained.

Call a row interior if 1≤i≤k−2. Every H on it is a multiple of 144. Consequently any square-sum edge between two distinct interior labels, even from different parameters and ascent lengths, must have opposite signs and **the same phase**. Indeed the only residues that are squares modulo both 16 and 9 among ±(d_j+d_l) and d_j−d_l are the zero differences. To see this directly, modulo 16 the possible same-sign offset sums are −12,−15,+17,+20, and each fails modulo 9. For opposite signs the nonzero differences ±2,±3,±5 all fail modulo 16. The congruence is a veto, not a positive square test. It applies uniformly for bases divisible by 144; modulus 72 or 48 alone does not implement the veto by these offset residues, so 144 is minimal among its divisors.

Both excluded rows matter. At (k,m)=(3,57), the plus labels at (i,j)=(0,0),(1,2) are 29,179 and 73,862, with sum 321². At (4,2049), the plus labels at (1,1),(3,2) are 14,162,681 and 26,886,968, with sum 6407². Thus keeping just the entry boundary or just the exit boundary outside the lemma would not suffice.

## The table page still distinguishes three same-phase matches

At matched opposite-sign rows with the same k,m, label the signed table by side and magnitude 4u_s+s. The two unsigned orders then are 4H±(4d_j−1), hence their gcd is exactly gcd(H,4d_j−1). The constants at phases 0,1,2 are respectively 19,27,39. The old mod-19 seam is therefore a boundary-phase phenomenon for this opposite-sign alignment: it survives all block boundaries when 19 divides m, but cannot survive either interior phase. This is not the same comparison as the earlier doubled-height same-sign alignment.

If m is an odd square, an aligned opposite-sign pair really has a square sum iff j is 0 or 2 and k−i is odd: its sum is 2H, with exponent of 3 odd exactly at phase 1. In particular take m=19². The three page gcds on *every interior row* are 19,27,3; only two phases, on alternate rows, have real square edges. The phase with the largest gcd never has such an aligned edge. This gives arbitrarily many real square marks, not new Collatz joinders.

## Aliquot as a second independent read, on the common centered height

The exact aliquot edge H→s(H) passes a square-sum test iff σ(H) is square, because H+s(H)=σ(H). For m=19² write H=2^a 3^b 19²; the full divisor sum is
~~~
σ(H)=(2^(a+1)−1) ((3^(b+1)−1)/2) ·381.
~~~
At phase 0 or 2, b is even and a≥1. The three factors are 3,1,1 mod 4, respectively. Thus the very same centered heights that give arbitrarily many real signed square edges have **no** square-sum aliquot edge. There is no claim here that either endpoint lacks its own 20-step receipt. The weighted compiler and the prime-ray join formulas remain valid without this new pairwise square guard. Conversely the guard by itself adds no descent certificates.

The old [signed {-1,5,-7} clock](https://github.com/eliottcassidy2000/math/blob/cc9d904745888477b2fda4e643359dbff51e851d/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md) has three distinct residues in one rotation class mod 9 and loses phase when cubed. Here the three anchor offsets are a *different* ordered triple; mod 9 is used as a second veto, not as a conjugacy. The comparison suggests testing real rival arms against the six offset classes separately, rather than retaining just their square observer. In particular [the genuine first-row join](https://github.com/eliottcassidy2000/math/blob/39d1e537e4da444d0473805b2b877401a1ea2d71/research/collatz-early-fresh-join-ternary-compiler-7-10-16-23.md) uses an incoming path not required to stay in these offset classes. The veto cannot rule out that join.

Three independent archive draws: [Chung–Graham division](https://github.com/eliottcassidy2000/math/blob/cc9d904745888477b2fda4e643359dbff51e851d/05-knowledge/results/session125_origin32_numeration_20261031/numeration/BEATTY_BRIDGE.md) separates the exact remainder from the limiting slope, just as the block phase cannot be recovered from 9/8; [quincunx residuals](https://github.com/eliottcassidy2000/math/blob/cc9d904745888477b2fda4e643359dbff51e851d/05-knowledge/results/quincunx.out) suggest preserving offsets at each folded scale rather than counting overlaps on the collapsed raster; [simplex–cuboid cyclotomic square gaps](https://github.com/eliottcassidy2000/math/blob/cc9d904745888477b2fda4e643359dbff51e851d/05-knowledge/results/simplex_cuboid_cyclotomic.md) give the useful counterpoint to a square-sum test: the same two integer labels need distinct marks when the operation is a difference or a sum. These are design transfers, not additional hypotheses.

## Replay (finite checks of the formulas)
```js
const D=[5n,7n,10n];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,m)=>((a%m)+m)%m;
function root(x){let a=0n,b=x+1n;while(b-a>1n){const c=(a+b)/2n;if(c*c<=x)a=c;else b=c;}return a*a===x?a:null;}
const T=(x,s)=>x%2n?(3n*x+s)/2n:x/2n;
function H(k,i,j,m){return 2n**BigInt(3*(k-i)-j)*3n**BigInt(2*i+j)*m;}
for(const M of [144n,72n,48n]) {
 const squares=new Set(Array.from({length:Number(M)},(_,q)=>BigInt(q*q)%M));
 const kept=[];
 for(const s of [1n,-1n])for(const t of [1n,-1n])
 for(let j=0;j<3;j++)for(let l=0;l<3;l++)if(squares.has(mod(-s*D[j]-t*D[l],M)))kept.push(s!==t&&j===l);
 if(kept.every(Boolean)!==(M===144n))throw Error("guard");
}
for(let k=3;k<=60;k++)for(let i=1;i<=k-2;i++)for(let j=0;j<3;j++){
 const h=H(k,i,j,361n), p=h-D[j],q=h+D[j];
 if(T(p,1n)!==(j===2?H(k,i+1,0,361n)-5n:H(k,i,j+1,361n)-D[j+1]))throw Error("plus");
 if(T(q,-1n)!==(j===2?H(k,i+1,0,361n)+5n:H(k,i,j+1,361n)+D[j+1]))throw Error("minus");
 if(gcd(4n*p+1n,4n*q-1n)!==[19n,27n,3n][j])throw Error("seam");
 if((root(p+q)!==null)!==(j!==1&&(k-i)%2===1))throw Error("square");
 if(j!==1){const a=BigInt(3*(k-i)-j),b=BigInt(2*i+j);
 const sig=(2n**(a+1n)-1n)*(3n**(b+1n)-1n)/2n*381n;
 if(sig%4n!==3n)throw Error("aliquot");
 }
}
for(const [a,b,c] of [[29179n,73862n,321n],[14162681n,26886968n,6407n]])if(a+b!==c*c)throw Error("boundary");
```
