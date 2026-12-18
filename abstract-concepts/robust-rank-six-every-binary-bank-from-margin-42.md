# Rank six: every binary-optimal Boolean bank lifts from margin 42

**Theorem.** For every m≥42, every optimal rank-six *literal 0/1* binary bank of margin m has margin at least m over every prime. This is stronger than existence of a suitable bank, known throughout this range by [coordinate puncturing](https://github.com/eliottcassidy2000/math/blob/17391d9c56070f528f56742396d90cc9570d4be7/research/all-prime-griesmer-coordinate-punctures-convolution.md). It improves the earlier [sharp coefficient test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fe85ad04774ca854be1312cfdd2c4c118124718f/sources/fermat-robust-lattice-sharp-negative-walsh-slack-automatic-lift.md) and an intermediate finite slack argument through 162. Margin 41 is not settled here.

## Integer slack is a divisible code

Write u=32 ceil(m/32)−m and B=32 popcount(u)−u, the slack sum at the binary Griesmer length. For the nonnegative individual slacks s_t, the [binary inverse formula](https://github.com/eliottcassidy2000/abstract-structures/blob/29114c31f5b5dd55a0ac9a88c2c26760466c6095/abstract-concepts/robust-integral-lattice-all-rank-griesmer-via-simplex-gap.md#a-much-earlier-automatic-lift-cutoff-from-binary-slack) gives
```
32 x_v = m−B+2 Σ_(t·v=1) s_t.
```
For any v, the sum on the right is divisible by 16 before the factor 2, since B≡m mod32. So the multiset with s_t copies of each nonzero t is a full-length 16-divisible binary code. Restricting to the coordinates in the zero set of its codeword indexed by v gives an 8-divisible full-length code: for any codeword w, twice its restricted weight is wt(w)+wt(w+v)−wt(v), divisible by 16. Consequently
```
R(v)=Σ_(t·v=0)s_t belongs to the semigroup <8,12,14,15>,
R(v) ≡ m mod16.
```
The length classification is [Kiermaier–Kurz, On the lengths of divisible codes, Theorem 1](https://arxiv.org/abs/1707.00650), specialized to binary 8- and 16-divisibility. Let L be the smallest allowed residual length for m.

## Turning the length restriction into an odd-prime margin bound

For an odd-prime form let Z be its Boolean zero trace, including 0, D=32−|Z|, and W its unnormalized Walsh coefficients. Its margin numerator above target is Dm+Σ W(t)s_t. The D=0 traces are binary-visible. If w=min_(t≠0) W(t), the trivial check is Dm+wB≥0. If g=max_(v≠0) min_(t≠0,t·v=0) W(t), the residual bound improves this to Dm+wB+(g−w)L.

There is a second test for at most two minimizing directions. With one minimizing direction t, on the affine slice t·v=1 the mean of R is E/2, where E is the slack outside {t}. All R≥L, hence E≥2L. With two minimizing directions t₁,t₂, condition both tests to equal 1. The mean is E/2+s_(t₁+t₂), with E the slack outside their two-dimensional span. Thus the spectral penalty above wB is at least 2L times the smaller of (i) the spectral gap off that span and (ii) half the gap at t₁+t₂. This disposes of the remaining nonexceptional traces at all margins in the checked range.

## The two exceptional traces

The only traces violating W≥−D are sums of five or six bits modulo 3, up to permuting and scaling coefficients. They have D=10, unique W(t)=−18, and all other W≥−2. With E=B−s_t, a failure needs 10m−18B+16E<0. Project the outside slack multiset to the binary quotient by ⟨t⟩: this has no zero entries and remains 16-divisible (use functionals vanishing on t). Thus E belongs to <16,24,28,30,31>. On t·v=1 the values R(v) are in the allowable length list between 0 and E, and average E/2.

Let l be the smallest such allowed length. Write R=l+16j on the 32-element affine slice, with j nonnegative and total k=E−2l. Group the outside directions in pairs {w,w+t}. The difference of their two multiplicities, up to a sign, is the unnormalized Fourier coefficient of j at the corresponding nontrivial quotient direction, by inversion on the slice. In each exceptional trace all pair-averages of W are nonnegative, exactly 15 pairs can have a negative entry, and the largest magnitude of a negative entry in these pairs is 2. Hence their total contribution is ≥−30k. If the allowed R list has only two terms, j is an indicator. For k=3, at most 8 of the 32 characters have absolute coefficient 3, and the remaining coefficients have absolute value 1. For k=4, an affine plane gives 8 coefficients of size 4 and all others zero; an affinely independent set gives 4 of size 4 with all remaining coefficients ≤2. The sum of the 15 relevant absolute coefficients is therefore ≤31 or ≤38, respectively. These small improvements cover the low end of the range.

## Replay

For p>14, all nonzero minors of a Boolean matrix in rank at most six are p-units: border into a sign matrix and use the bound (r+1)^((r+1)/2)/2^r<15 for r≤6. A proper Boolean zero trace over such a prime is contained in some proper Boolean zero trace over F₁₇ by rank invariance. Checking that larger trace suffices. Thus only 3,5,7,11,13,17 are needed for the following proof, plus binary. B≤129 in all residues, so m≥233 follows from the finite worst Walsh ratio 9/5. No search over banks is needed.
```js
const traces=new Map();
for(const p of [3,5,7,11,13,17])for(let k=1;k<=6;k++){
 const a=[1];
 function go(lo){
  if(a.length<k){for(let j=lo;j<p;j++){a.push(j);go(j);a.pop();}return;}
  let mask=0n;
  for(let v=0;v<64;v++)if(a.reduce((t,x,i)=>t+x*(v>>i&1),0)%p===0)mask|=1n<<BigInt(v);
  if(!traces.has(mask))traces.set(mask,[p,a.slice()]);
 }
 go(1);
}
function sem(g){const a=Array(140).fill(false);a[0]=true;
 for(let i=1;i<a.length;i++)a[i]=g.some(j=>i>=j&&a[i-j]);return a;}
const eok=sem([16,24,28,30,31]),rok=sem([8,12,14,15]);
let ex=0;
for(const [Z,key] of traces){
 const W=Array.from({length:64},(_,i)=>Number(Z>>BigInt(i)&1n));
 for(let j=1;j<64;j*=2)for(let v=0;v<64;v+=2*j)for(let i=0;i<j;i++){
  const x=W[v+i],y=W[v+i+j];W[v+i]=x+y;W[v+i+j]=x-y;
 }
 const D=32-W[0],w=Math.min(...W.slice(1));
 if(!D){if(w<0)throw Error("binary-visible");continue;}
 if(5*w < -9*D)throw Error("large margin envelope");
 let g=-64;
 for(let v=1;v<64;v++){
  let z=64;for(let t=1;t<64;t++){let x=v&t,p=0;for(;x;x&=x-1)p^=1;if(!p)z=Math.min(z,W[t]);}
  g=Math.max(g,z);
 }
 const T=W.flatMap((x,i)=>i&&x===w?[i]:[]);
 const sum=T.length===2?T[0]^T[1]:0;
 const gap=Math.min(...W.filter((x,i)=>i&&!T.includes(i)&&i!==sum).map(x=>x-w));
 const factor=Math.min(gap,T.length===2?(W[sum]-w)/2:Infinity);
 if(w< -D){
  ex++;if(D!==10||w!==-18||T.length!==1||Math.min(...W.filter((x,i)=>i&&i!==T[0]))< -2)throw Error("exception");
  let bad=0;
  for(let a=1;a<64;a++){let b=a^T[0];if(b<=a)continue;if(W[a]+W[b]<0)throw Error("pair");if(Math.min(W[a],W[b])<0)bad++;}
  if(bad!==15)throw Error("negative pairs");
 }
 for(let m=42;m<=232;m++){
  const u=32*Math.ceil(m/32)-m,B=32*u.toString(2).replaceAll("0","").length-u;
  if(D*m+w*B>=0)continue;
  const L=rok.findIndex((x,j)=>x&&(j-m)%16===0);
  if(w>=-D){
   if(D*m+w*B+(g-w)*L>=0)continue;
   if(T.length<=2&&D*m+w*B+2*factor*L>=0)continue;
   throw Error("ordinary "+[m,key]);
  }
  for(let E=0;E<=B;E++){
   if(!eok[E]||10*m-18*B+16*E>=0)continue;
   const Q=Array.from({length:E+1},(_,j)=>j).filter(j=>rok[j]&&(j-m)%16===0);
   if(!Q.length||2*Q[0]>E||2*Q.at(-1)<E)continue;
   const k=E-2*Q[0];let C=15*k;
   if(Q.length<=2){if(k===3)C=Math.min(C,31);if(k===4)C=Math.min(C,38);}
   if(10*m-18*(B-E)-2*C<0)throw Error("exceptional "+[m,E,key]);
  }
 }
}
if(traces.size!==4576||ex!==2)throw Error("trace census");
console.log({rank:6,firstCertifiedMargin:42,distinctCanonicalTraces:traces.size,exceptionalTraceShapes:ex});
```
Neither this literal-lift statement nor the divisible-code screen provides a global section height or cross-prime Frobenius transport.
