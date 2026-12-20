# A sharp spectral mask switch for five or six Pascal reads

This answers the eight-slot special case of [the fixed-bank Markov spectral question](https://github.com/eliottcassidy2000/math/blob/97c3264e3b58f9e129d1707c2c74e4acda563d95/research/weil-terminal-gilbreath-markov-bridge-exact-rates.md) and extends [the full-bank trace grouping result](https://github.com/eliottcassidy2000/math/blob/e0d72e9763db830487fba31c79226eb10efb3079/research/cauchy-gilbreath-markov-full-bank-singleton-spectral-rate.md) to proper banks. This is a two-state residue model, not an estimate for consecutive primes or a proof of Gilbreath.

Let r in (0,1) be the second eigenvalue of the positive transition P, and b the stationary mean of the sign (+1 or −1). For k=5,6 terminal reads in the eight-slot period, define d=4,2 respectively. A slowest nonconstant mask is:
- **two slots at cyclic separation d** if b²(1−r^(d−1))(1−r^(7−d)) ≤ r²(1+r)²;
- **four consecutive slots** for the reverse inequality.

Both masks attain equality at the switch. Cyclic shifts and complements act without changing the spectral radius. For instance at r=1/5, b=2/5 the four consecutive slots win for both budgets, despite the existence of weight-two masks. For k=7 a pair of adjacent slots wins for every r,b, and for k=8 a singleton wins by the full-bank result.

## Trace proof

The eight-slot character word w selects between P and DPD, where D=diag(1,−1). Write P=r I+(1−r)Π, with Π the rank-one stationary projection. Expanding the cyclic product amounts to independent refresh marks, each of probability 1−r. If none is placed, its trace contribution conditional on this event is 2. Otherwise the trace is b^c, where c is the number of changes in the cyclic list of the w-symbols at the marked positions. Indeed each selected stationary projection is Π or DΠD, and the inner product between the two normalized stationary vectors in the reversible gauge is b. Thus c is even. The signed transfers have common determinant r^8 and nonnegative trace, so their spectral radius is nondecreasing in trace (constant at √(r^8) while eigenvalues are complex).

For weight a, if the marks meet both symbols, c≥2; if marks meet only one symbol, c=0. That bounds the trace by
```text
T(a) = 1 + r^8 − (1−b²)(1−r^a)(1−r^(8−a)).
```
The bound is attained for a single run of a ones. By convexity in a on 1≤a≤7, the upper bound decreases as the smaller of a and 8−a increases. This is also the grouping argument behind the full-bank answer.

The Pascal word space consists exactly of polynomials of degree below eight divisible by (1+X)^(8−k). This follows by expanding the k highest binomial rows, which have distinct leading degrees. For k=5,6 the code has even weight, and modulo complements the nonconstant possibilities have weight two or four. A weight-two word at separation e has root multiplicity 2^v₂(e) at X=1. The smallest permitted cyclic separation is consequently d=4 or 2. At weight four, 11110000 is allowed (its polynomial is (1+X)^3) and attains T(4). At weight two and e≥2, exactly four changes occur iff both ones and at least one position in each of the two zero runs are marked. Thus its exact trace is
```text
T(2) − b²(1−b²)(1−r)²(1−r^(e−1))(1−r^(7−e)).
```
The product is minimized at the smallest permitted separation by convexity of r^(e−1)+r^(7−e). Compare with T(4): T(2)−T(4)=(1−b²)r²(1−r²)². Cancellation gives the switch stated above. At k=7 the even code admits adjacent ones, attaining T(2); at k=8 the singleton attains T(1).

The grid replay uses exact scaled integer matrices for r=1/10,…,9/10 and b=0,…,9/10 and compares every nonconstant word (42,480 checks). It confirms the analytical maximizers and threshold on the grid; the proof covers all positive r and |b|<1.

## Archive connections
- [Tournament Turán and triangle algebra](https://github.com/eliottcassidy2000/math/blob/c3e4ff1c3e239caa25e5d61e4e2eded5d050abcd/agents/broadcast/MSG-751-from-oracle-2026-05-19-oracle-2026-05-19-s1-tur%C3%A1n-ul.md): an extremal bound is useful only if the equality template survives the structural constraint. In this case ordinary grouping is optimal at a fixed weight, but Pascal divisibility forbids two adjacent slots for k=5,6.
- [Berggren–Gaussian ancestry](https://github.com/eliottcassidy2000/math/blob/0746cfec36b083f117e7ecee546d73f239444723/agents/broadcast/MSG-3015-from-opus-2026-08-12-berggren-gaussian-synthesis-an.md): the synthesis records a fixed-cusp spine and unbounded Boolean fibers, a warning against treating a shared projected register as a unique lift. Here weight two does not fix the run geometry or its trace.
- [Borsuk finite crosswalk](https://github.com/eliottcassidy2000/math/blob/3e7811e83f0329abbeaeb91b3018f2eee4f1f66d/05-knowledge/results/conjectures_io_crosswalk_borsuk10_20261126/README.md): a finite obstruction isolates the admissible configurations without solving all orders. Here the complete eight-slot classification leaves larger proper banks open; it is also only a model for the residue application.

```javascript
console.log((function () {
const W=(k)=>{let L=[0];for(let j=8-k;j<8;j++){let a=0;for(let i=0;i<8;i++)if((i&j)===i)a|=1<<i;L=L.concat(L.map(w=>w^a));}return L.filter(w=>w!==0&&w!==255)};
const weight=w=>w.toString(2).replaceAll("0","").length;
const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
let checked=0, phases=[];
let audit=[];
for(const k of [5,6,7,8]){const words=W(k),phase=[0,0,0],D=k===5?4:2;
 for(let u=1;u<=9;u++)for(let v=0;v<=9;v++){
  const P=[20*u+(10-u)*(10+v),(10-u)*(10-v),(10-u)*(10+v),20*u+(10-u)*(10-v)].map(BigInt);
  const Q=[P[0],-P[1],-P[2],P[3]];
  function t(w){let M=[1n,0n,0n,1n];for(let i=0;i<8;i++)M=mul(M,(w>>i)&1?Q:P);return M[0]+M[3];}
  const full=words.map(t), best=full.reduce((a,b)=>a>b?a:b);
  const test=k<=6? [t(1+(1<<D)),t(15)] : [t(k===7?3:1)];
  if(best!==test.reduce((a,b)=>a>b?a:b))throw Error([k,u,v]);
  if(k<=6) {
   const lhs=BigInt(u*u*(10+u)**2)*1000000n;
   const rhs=BigInt(v*v)*BigInt(10**(D-1)-u**(D-1))*BigInt(10**(7-D)-u**(7-D));
   // r^2(1+r)^2 versus beta^2(1-r^(D-1))(1-r^(7-D)); common denom 10^8.
   const lhsCorrect=lhs/100n;
   const comparison=lhsCorrect>rhs?1:lhsCorrect<rhs?-1:0;
   if(comparison!==(test[0]>test[1]?1:test[0]<test[1]?-1:0))throw Error(["threshold",k,u,v]);
   phase[comparison+1]++;
  }
  checked+=words.length;
  if(u===2&&v===4&&k<=6)audit.push([k,test.map(String)]);
 }
 phases.push([k,phase]);}
return {checked,phases,audit};
})());
```
