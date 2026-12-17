# Adaptive cubic repair at all 128 phases

Every antiperiodic sign word of length 128, over any field of odd characteristic containing a primitive 128th root, admits a genuine cubic repair at every zero singleton Fourier mode. The same holds for every dyadic length at most 128. The fixed-pattern problem and the continuous Lonely Runner inequality are separate.

This extends the [64-phase adaptive-cubic result](https://github.com/eliottcassidy2000/abstract-structures/blob/83a8e1c64e9b250481f1b4947ca8d8bd1587a6c2/research/lonely-runner-64-adaptive-cubic-all-characteristics.md). The Fourier and sumset steps there need only that at least half the odd frequencies survive: since f²=1, the support contains some opposite pair, and a half-size set missing a triple sum would have to be a single odd class modulo 4. So we only need to prove the stronger support floor at length 128.

## Two divisibility constraints on the same norm

Let M=64, write F(X)=Σ_(i=0)^(M−1) f_i X^i with f_i=±1, and B(X)=Σ_(f_i=−1) X^i. At a complex primitive 2M-th root x,
```
(x−1)F(x) = −2(1+(x−1)B(x)).
```
The norm of x−1 is Φ_(2M)(1)=2. Taking norms shows that 2^(M−1) divides the nonzero integer D=Res(X^M+1,F). Parseval and AM–GM still give |D|≤M^(M/2). If r Fourier modes vanish in characteristic p odd, the multiplication matrix's nullity gives p^r|D. Coprimality now lets us charge them both:
```
p^r 2^(M−1) ≤ M^(M/2).
```
In addition, the vanished modes come in Frobenius orbits of size ord_(2M)(p), so r is a multiple of that size. The integer determinant bound prices the modes, while the orbit constraint prevents spending that budget on a fraction of an orbit.

For p≥17, the displayed inequality excludes r≥33 because 17^33>2^129. For p=5,7,11,13, the orbit sizes are 32,16,32,32. A loss of more than 32 would then cost respectively at least 5^64, 7^48, 11^64, 13^64, all greater than 2^129. In characteristic 3 the orbit size is 32, and the degree-63 sign polynomial is nonzero and cannot vanish at all 64 roots. These cases exhaust odd primes. Characteristic zero has no singleton zeros by cyclotomic irreducibility.

For smaller half-lengths M=4,8,16,32 the same argument works: when the price test does not already suffice, require r≤M−ord_(2M)(p) (at least one whole orbit survives) and r≡0 modulo ord_(2M)(p). The following exact check covers all small odd primes needed; p≥M follows directly from the norm inequality. Lengths 2 and 4 have no zero singleton in odd characteristic, by evaluating the one- and two-term polynomials.

```js
for(const M of [4,8,16,32,64]){
 const U=BigInt(M)**BigInt(M/2), Q=1n<<BigInt(M-1);
 for(let p=3;p<M;p+=2){
  let prime=true;for(let d=3;d*d<=p;d+=2)if(p%d===0)prime=false;
  if(!prime)continue;
  let f=1,x=p%(2*M);while(x!==1){x=x*p%(2*M);f++;}
  let r=0;
  while(r+f<=M-f&&Q*BigInt(p)**BigInt(r+f)<=U)r+=f;
  if(r>M/2)throw Error([M,p,f,r]);
 }
}
```

At a zero singleton, repeated offsets modulo M cannot witness the nonzero cubic because they reduce to a signed translate of the singleton. The support proof thus gives three genuinely distinct offsets. This is an arithmetically adaptive rule: neither the 2-adic norm factor nor the Frobenius orbit argument singles out a mask-independent triple.
