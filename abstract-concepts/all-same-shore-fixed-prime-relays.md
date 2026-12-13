# All same-shore frozen prime pairs have a conditional four-edge relay

**Read first:** [exit versus return](first-exit-first-return-shared-contact-register.md) and the [43–67 fixed-port family](https://github.com/eliottcassidy2000/abstract-structures/commit/ea589ea711bdf7d7dd11eaf1bcec032922440e41). The equal-increment family already handles endpoint differences divisible by eight. Here a second increment handles the other mod-eight class without moving either prime.

**Theorem conditional on Schinzel H.** Given any finite frozen bank of positive integers and distinct odd prime ports a<b in it with a≡b mod 4, there are infinitely many four-edge prime-only relays a–x–y–z–b. Their interior has no other contacts in the frozen bank, and all three new labels can be made arbitrarily large. This does not assert a shortest length when a common prime neighbor exists.

For b−a divisible by eight let r=1; otherwise let r=2. Put d=(4(r²−1)+a−b)/4. It is an even integer in both cases. For even k, let t=rk+d and take
```
x=k²−a,    y=4rk+4r²+a,    z=t²−b.
(a+x, x+y, y+z, z+b) = (k²,(k+2r)²,(t+2)²,t²).
```
The equation for y is also y=4t+4+b. All new labels are odd, x and z are on the same mod-four shore, and distinctness/positivity hold at large k. The quadratic polynomials are irreducible over Q since a and b are prime nonsquares, and the third polynomial is linear. No prime is a fixed divisor: 2 does not divide any value at even k, any prime ≥7 excludes at most five roots, and the entire small-prime check is below. In the histograms the key is the number of available residues of k, and the value is the count of ordered residue pairs (a,b).
```js
for (const p of [3,5]) for (const r of [1,2]) {
  let hist={};
  for(let a=0;a<p;a++) for(let b=0;b<p;b++) {
    let d=0; while((4*d-4*(r*r-1)-a+b)%p) d++;
    let n=0;
    for(let k=0;k<p;k++)
      if(((k*k-a)*(4*r*k+4*r*r+a)*((r*k+d)**2-b))%p) n++;
    if(!n) throw Error("fixed prime");
    hist[n]=(hist[n]??0)+1;
  }
  // Both r have p=3: {1:8,2:1}; p=5: {2:11,3:10,4:4}.
  console.log(p,r,hist);
}
```
The two outer labels x,z have only finitely many unwanted contacts with any frozen label, by factoring the difference of two squares. For each frozen label v forbid a contact with y by choosing a fresh prime p≥13 and a residue of k with y+v nonsquare mod p and with all three polynomials nonzero mod p. Since y is linear with invertible slope, at least six nonsquare residues are available before the at most five root exclusions. CRT, also imposing k even, preserves admissibility: at primes dividing the modulus the values are nonzero, and at every other prime the parametrization is a bijection. Schinzel H now gives the simultaneous prime values; discard the finite outer collisions. No nonconsecutive interior contact x–z exists since x+z≡2 mod 4.

**Unconditional finite result.** All 133 same-shore pairs among the first 25 primes admit such an induced prime-only relay without any extraneous bank contact. The simple replay below finds the first k in this particular parametrization for every pair, not necessarily the global smallest height. Its largest first k is 2324, for (23,31); 61 cases use r=1 and 72 use r=2. The witness at (43,67) agrees with the preceding calculation. There is no positive two-edge relay for that pair: the equal-parity factorizations of 24 give only negative common labels.
```js
const sq=n=>n>=0&&Math.floor(Math.sqrt(n))**2===n;
function prime(n){if(n<2||n%2===0)return n===2;
  for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true;}
const bank=Array.from({length:98},(_,i)=>i).filter(prime);
let N=0,K=0,C=[0,0,0];
for(const a of bank)for(const b of bank)if(a>2&&a<b&&(b-a)%4===0){
  const r=(b-a)%8?2:1,d=(4*(r*r-1)+a-b)/4;
  let ok=false;
  for(let k=2;k<=2324;k+=2){
    const t=r*k+d,x=k*k-a,y=4*r*k+4*r*r+a,z=t*t-b;
    if(t<=0||Math.min(x,y,z)<=97||x===z||!prime(x)||!prime(y)||!prime(z))continue;
    if(bank.some(v=>(v!==a&&sq(x+v))||sq(y+v)||(v!==b&&sq(z+v))))continue;
    if(sq(x+z)||![a+x,x+y,y+z,z+b].every(sq))throw Error("not induced");
    N++;C[r]++;K=Math.max(K,k);ok=true;break;
  }
  if(!ok)throw Error("missing pair");
}
if(N!==133||K!==2324||C[1]!==61||C[2]!==72)throw Error("counts");
```
