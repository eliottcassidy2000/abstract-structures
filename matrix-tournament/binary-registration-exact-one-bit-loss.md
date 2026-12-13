# Exactly which binary address registrations lose at most one bit

This sharpens [the affine zero-loss criterion](https://github.com/eliottcassidy2000/math/commit/4ebff99f402cd648f6ae03c15f5a4f5a57b4bb4b) for normalized contraction in the full binary character bank. The question is about the middle address registration, not the number of named path layers.

Let F be a permutation of V=F₂^n. In character coordinates the registered contraction has matrix
```
C(a,b) = 2^(-n) sum_x (-1)^(a·x + b·F(x)).
```
The worst extra precision cost is the least L for which 2^L C is integral: characters individually test the entries, and paired integral character packets cannot do worse. This is a denominator bound for the contraction itself, separate from loss incurred when recovering its input coefficients.

**Theorem.** The cost is at most one bit exactly for the following two families (with affine registrations included in the first):
1. **One control bit:** there is a nonzero input linear form u such that F is affine on each of u=0 and u=1. The two image hyperplanes are necessarily parallel.
2. **Three controlling forms:** there is a three-dimensional space D of input linear forms such that, after removing an affine map, every coordinate of F is a linear combination of the three pair-products of a basis of D.

An overlap of the two descriptions is allowed. The genuinely second-only case has three independent quadratic polar forms and has no possible control hyperplane. Every nonaffine registration on the list loses *exactly* one bit.

## Proof

For a given b, Parseval says that the squared entries in its character column sum to 1. If their denominators divide two, either it has one entry ±1 (the sign function is a character) or it has four entries ±1/2. In the latter case write the corresponding four character labels as a set S. The sign function squares to 1. In its squared Fourier expansion every nonzero difference in S must occur as an even number of unordered pairs: otherwise the sum of their ±1 products is nonzero. It follows that S is an affine 2-flat, and the four signs have odd parity of minus signs. Conversely the four sign patterns up to global sign are exactly the Walsh transforms of a rank-two quadratic character, after modulation by an affine character. Thus b·F is a Boolean quadratic whose polar form has rank at most two. The converse follows by choosing coordinates for a rank-two alternating form; the only nontrivial Walsh factor is that of (-1)^(xy), with four entries ±1/2.

Take the linear space W of quadratic polar forms of all output combinations. Nonzero elements have the form u∧v, determined by their two-dimensional support in V*. Two such supports cannot be disjoint: the sum of forms on disjoint planes has rank four. If all support planes have a common line, take its generator u. Then W⊂u∧V*, and each output has the form affine plus u times a linear form. This is equivalent to the one-control-bit description, by comparing the affine linear parts on the two hyperplanes.

Otherwise choose two distinct supports P,Q, sharing a line ℓ, and let D=P+Q. There is a third support R not containing ℓ, and its intersections with P and Q are distinct lines, so R⊂D. Any other support not containing ℓ is in D by the same argument. A support containing ℓ but not lying in D would meet D only in ℓ, hence would be disjoint from R, impossible. Thus W⊂∧²D. Conversely every alternating form on a three-dimensional space has rank at most two. This proves the classification. If W has no common line it equals ∧²D (any two-dimensional space of decomposables has a common line), giving the genuine second-only case. Removing the quadratic polar forms leaves only Boolean affine functions, so the coefficient claim follows, not just a restriction on polarizations.

For an explicit genuinely three-form example, register a three-bit address by
```
F(a,b,c) = (a+b+c+bc, b+c+ac, c+ab).
```
In least-significant-bit order its images are 0,1,3,6,7,4,5,2. Its polar forms span all three pair-products, so no split into two affine halves is possible. Append identity coordinates in all larger dimensions. In dimension three every permutation has at most one-bit loss: nontrivial characters are balanced, and the correlation of two balanced eight-entry signs is a multiple of four before normalization. A census is included to check both families; among the 40,320 permutations, the polar-space dimension distribution for dimensions 0,1,2,3 is 1,344 / 9,408 / 18,816 / 10,752.

## The old 64-row A203069 chart has maximal loss

For every permutation of 2^n addresses, n≥2, the unnormalized correlations between nontrivial characters are divisible by four. The two sign vectors each have half plus signs; their Hamming distance is therefore even, and the correlation is 2^n minus twice this distance. Hence the universal worst precision loss is at most n−2.

The [64-row greedy prime chart](https://github.com/eliottcassidy2000/translations/blob/16937f10/additive-seam/a203069-bandwidth-barrier.md) actually attains it. Relabel 0,…,63 in clipped A203069 order. Reading the second least significant bit on each side gives signed correlation 20 before normalization, i.e. 5/16, so the exact loss is **four bits**. Small displacement controls locality of addresses, not the precision of normalized registered contraction. This is independent of the already-settled 224 bad comparisons.

```js
function composite(s){
  if(s<9||!(s&1))return false;
  for(let p=3;p*p<=s;p+=2)if(s%p===0)return true;
  return false;
}
const used=new Set([1]), P=[0];let previous=1;
while(P.length<64){
  let x=1;
  while(used.has(x)||!composite(x+previous))x++;
  used.add(x); previous=x;
  if(x<=64)P.push(x-1);
}
const read=P.reduce((s,x,i)=>s+((x^i)&2?-1:1),0);
if(read!==20)throw Error("A203069 witness");
```

## Census replay (Node.js)

```js
const count=[0,0,0,0], parity=x=>(x^(x>>1)^(x>>2))&1;
function walk(a,m){
  if(a.length<8){
    for(let i=0;i<8;i++)if(!(m>>i&1))walk([...a,i],m|(1<<i));
    return;
  }
  const polar=new Set();
  for(let v=0;v<8;v++){
    const f=x=>parity(v&a[x]); let d=0;
    for(const [i,j,k] of [[1,2,0],[1,4,1],[2,4,2]])
      d|=(f(i^j)^f(i)^f(j)^f(0))<<k;
    polar.add(d);
  }
  count[Math.log2(polar.size)]++;
}
walk([],0);
if(count.join()!=="1344,9408,18816,10752")throw Error("polar census");
console.log(count);
```
