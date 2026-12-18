# In the 0110 Collatz test, read the offset, not the raw 1440 residue

The [old scale-credit audit](https://github.com/eliottcassidy2000/math/blob/e80bae02d406cef5f7f00f7dad8a73a6bc38c769/05-knowledge/results/scale_credit_supply_20261021a/check.py) uses the marked condition N=0 mod 144, and the [native Collatz audit](https://github.com/eliottcassidy2000/math/blob/e80bae02d406cef5f7f00f7dad8a73a6bc38c769/05-knowledge/results/session30_nonregular_loops_20261022/session30-collatz-audit/AUDIT.md) explicitly checks scale N=1440. Separately, the [Chan–Pak two-slot transport](https://github.com/eliottcassidy2000/math/blob/e80bae02d406cef5f7f00f7dad8a73a6bc38c769/05-knowledge/results/chanpak_reservoir_slide_20261115/UNIT_SLIDE.md) has Q=1440: it keeps the named two-slot count rather than just a total. The tournament count is a numerical echo, not a Collatz implication. Here the distinction between raw input and named offset is exact.

At the [least-gap target-adjacency seam](https://github.com/eliottcassidy2000/math/blob/7b88f8442eead3545591de1bbe2d614730cb1bc5/research/collatz-0110-split-target-adjacency-one-residue.md), the minimum and its second probe are

    m=25339+24576t,    p=2m−5461,    t≥0.

The [two-probe compiler](https://github.com/eliottcassidy2000/math/blob/745c2eb2edf52b8416e6ec30f5d2673749813bfc/research/collatz-0110-fifth-split-double-descent-to-depth-30.md) excludes all t except t=0 mod 8 at depth 3. On t=16+32s the second probe's shortcut word 1010110111010101100 gives 281000+531441s, strictly below m=418555+786432s for every s≥0. Thus the depth-5 survivors project to exactly t=0,8,24 mod 32; they remain all three classes through the independent depth-32 replay below (5,270,069 unresolved cylinders). [Weil's parallel deeper run](https://github.com/eliottcassidy2000/math/blob/b8d1820be671bb7559add82073e37d346e3a3c9a/research/weil-collatz-144-1440-two-clock-shadow-and-depth-34.md) reaches depth 34 and separately demonstrates the changed fastest probe between the two individual values 144 and 1440.

## The exact 144/1440 projection test

- If the read is the **offset t**, modulus 144 keeps four dyadic digits. The survivors occupy 18 of its 144 residues. Passing to t mod 1440 keeps one more dyadic digit and adds the prime 5; exactly 135 of the 180 refined residues survive. The whole extra exclusion comes from that fifth binary digit (t=16 mod 32). The added odd digit cannot eliminate a dyadic cylinder, by CRT.
- If the read is the **raw minimum m**, modulus 144 sees only t mod 3; modulus 1440 sees only t mod 15. Neither distinguishes *any* of the three unresolved t phases. In general raw m mod D recovers exactly t mod D/gcd(D,24576). Since v₂(24576)=13, the smallest raw dyadic modulus that sees the needed fifth digit is 2^18=262144. Any modulus with lower dyadic precision aliases a killed t=16 mod 32 with t=0 mod 32, even if it is allowed arbitrarily fine odd precision. To recover the complete t mod 1440 rather than just the descent bit, the least raw modulus is 24576·1440.

The last claims use only cancellation of the fixed common factor and CRT: if D/gcd(D,24576) has dyadic depth at most four, choose two offsets congruent modulo that quotient, and with residues 0 and 16 modulo 32. This is a limitation on *reusing a raw residue test*, not a claim that the unresolved classes can sustain Collatz cycles.

## Independent exact replay

```js

function go(D){
 const C=Array(D+1).fill(0),lo=Array(D+1).fill(Infinity),rem=Array(D+1).fill(0);
 function adv(b,a,B,M){
 while(true){if(b<B&&a<=M)return null;
 if(a&1n)return [b,a];
 if(b&1n){b=(3n*b+1n)/2n;a=3n*a/2n;}else{b/=2n;a/=2n;}
 }}
 function dfs(d,u,B,M,p,a,q,b){
 let P=adv(p,a,B,M);if(!P)return;let Q=adv(q,b,B,M);if(!Q)return;
 C[d]++;lo[d]=Math.min(lo[d],u);rem[d]|=1<<(u%32);
 if(d===D)return;
 dfs(d+1,u,B,2n*M,P[0],2n*P[1],Q[0],2n*Q[1]);
 dfs(d+1,u+2**d,B+M,2n*M,P[0]+P[1],2n*P[1],Q[0]+Q[1],2n*Q[1]);
 }
 dfs(0,0,25339n,24576n,25339n,24576n,45217n,49152n);
 return {C,lo,rem};}
const r=go(32); if(r.C[30]!==1576791||r.C[32]!==5270069||r.rem[32]!==16777473)throw Error(JSON.stringify(r));
console.log(r);
```
