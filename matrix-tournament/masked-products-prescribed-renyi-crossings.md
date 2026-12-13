# Prescribing all Rényi crossings of integer block masks

The [consecutive-moment construction](https://github.com/eliottcassidy2000/math/commit/2c87e2b38434ec9c0b7ebf31a90f0a5046028cee) gives one family with exact Rényi crossings. For integer widths one can prescribe arbitrary positive rational orders and multiplicities, while making the two masks agree on any specified finite set of integer width moments. The construction is optimal in the number of distinct width values for the prescribed power-sum zeros.

Let A and B be two multisets of positive integer block widths. Their block probabilities are x²/S, where S is their common sum of width squares. Equal first width moments mean equal total matrix dimension; equal second width moments mean equal retained cell count. Define the unnormalized moment difference
```
D(s) = sum_(x in A) x^s − sum_(x in B) x^s.
```

**Theorem.** Choose any finite multiset T of nonnegative rational exponents containing 0, 1, and 2, with repetitions allowed. There are integer-width block masks A and B for which D has precisely the real zeros in T, with exactly their prescribed multiplicities. The masks together use exactly |T|+1 distinct widths, as few as possible even for real positive widths. In particular:
- At q>0 other than 1, the Rényi entropy gap has a zero of multiplicity mult_T(2q).
- At Shannon order q=1 the multiplicity is mult_T(2)−1. A simple forced width-square match is not a Shannon match; a double one makes Shannon an actual crossing.
- Extra crossings, tangencies, or additional integer moment matches can be placed independently (with the stated exceptions and forced matches). Odd multiplicity changes the sign and even multiplicity does not.

## Construction and optimality

Take an integer b>1, let L clear the denominators in T, and put B0=b^L. Form the integer polynomial
```
P(z)=prod_(t in T) (z−B0^t) = sum_i c_i z^i.
```
At width B0^i, give A multiplicity c_i if positive and B multiplicity −c_i if negative. All coefficients are nonzero since the roots of P are positive; the signs alternate. The identity D(s)=P(B0^s) proves the exact real zero claim, including multiplicities. The roots at 0, 1, 2 give equal block counts, dimensions, and cell counts. For q≠1,
```
H_q(A)−H_q(B) = [log sum_A x^(2q) − log sum_B x^(2q)]/(1−q)
```
in natural units. The numerator has exactly the zeros and multiplicities of D(2q), by the strict positivity and smoothness of the sums. The division at 1 removes exactly one zero, proving the Shannon statement by continuation.

For optimality, cancel coincident widths with equal multiplicity. A nonzero sum of J exponentials with distinct real rates has at most J−1 real zeros counted with multiplicity. Indeed divide by the smallest exponential, differentiate to remove its constant, and induct using Rolle's theorem with multiplicities. Thus even allowing noninteger widths cannot use fewer than |T|+1 distinct sites. A shared width with zero net multiplicity cannot help.

## Six-width check

Take T={0,1,2,2,5} and B0=2. At widths 1,2,4,8,16,32 the signed multiplicities are
```
−1024, +2080, −1408, +394, −43, +1.
```
The masks have the same number of blocks, the same dimension and cell count, and *exactly* the same Shannon entropy, but their Rényi order crosses at q=1/2, 1, and 5/2, with no other positive crossings or equalities. They use the minimum six distinct widths. The example is about the block law; it does not identify a new complex spectral norm certificate for general tournament products.

```js
let C=[1n];
for(const q of [1n,2n,4n,4n,32n]){
  const D=Array(C.length+1).fill(0n);
  C.forEach((c,i)=>{D[i]-=q*c;D[i+1]+=c;});
  C=D;
}
if(C.join()!=="-1024,2080,-1408,394,-43,1")throw Error("coefficients");
const evalP=x=>C.reduce((s,c,i)=>s+c*x**BigInt(i),0n);
const dP=x=>C.slice(1).reduce((s,c,i)=>s+BigInt(i+1)*c*x**BigInt(i),0n);
if([1n,2n,4n,32n].some(x=>evalP(x)!==0n)||dP(4n)!==0n)throw Error("roots");
const w=i=>2n**BigInt(i);
for(const e of [0n,1n,2n]){
 const a=C.reduce((s,c,i)=>s+(c>0n?c*w(i)**e:0n),0n);
 const b=C.reduce((s,c,i)=>s+(c<0n?-c*w(i)**e:0n),0n);
 if(a!==b)throw Error("mask moments");
 console.log(a.toString());
}
```
