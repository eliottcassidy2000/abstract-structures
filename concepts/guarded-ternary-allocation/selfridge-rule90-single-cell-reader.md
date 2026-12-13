# The smallest Rule 90 ring whose one cell reads a Selfridge XOR word

Start from the [252-cell autonomous clock](https://github.com/eliottcassidy2000/math/commit/0d7d7718078b0f9dd50a3f50e0ef64c700236609) and [valid-cover parity decoder](selfridge-parity-address-decoder.md). The former need not output the latter at any individual cell. In fact the minimum for the single-cell read is 1260, for every valid address.

There is a general statement. For any n-cell Rule 90, identify the state with A=F₂[X]/(X^n−1) and f=X+X⁻¹. Observe the coefficient of X⁰ at each update. A temporal word w is attainable from a periodic state iff its temporal minimal polynomial divides the minimal polynomial of multiplication by f on the periodic summand of A.

To justify sufficiency, the bilinear pairing ⟨a,b⟩=[X⁰](ab) on A is nondegenerate (each monomial pairs with its inverse). The restriction to the periodic summand is nondegenerate by decomposition into orthogonal ring ideals. The powers of f in that summand span the cyclic subalgebra B, isomorphic to F₂[Y]/m(Y) for the indicated minimal polynomial m. A word satisfying m defines a linear functional on B by f^t↦w_t. Extend to the periodic summand and use the pairing to obtain a seed a. This works for any one chosen cell by spatial translation, but not necessarily several chosen cells at once.

For n=252, at every odd-period spatial root z≠1 the linear coefficient of f−f(z) is 1+z⁻²≠0. Therefore all associated temporal roots occur with full multiplicity four in m. The relevant eigenvalues for temporal order dividing nine occur physically as follows:
- order 1: spatial order 3, since f=1;
- primitive order 3: solve X²+λX+1 for λ of order 3 in F₄. Its roots lie in F₁₆; for λ∈F₄, either z lies in F₄ or z⁴=z⁻¹. The first case would give order at most 3 and f=1 or 0, not λ. Hence order 5. This means primitive temporal order-three roots are **not** present on the 252 ring.
- order 9: spatial order 63 by the minimal-carrier calculation.

Thus the exact criterion for a 36-word on the minimal ring is that its temporal minimal polynomial divide (Y+1)^4 Φ₉(Y)^4, **not** the apparent full 36-word space. Put the observed cyclic bits in a polynomial W(Y) modulo Y^36−1. The word is visible iff Φ₃(Y)^4 divides W. For all 144 valid Selfridge addresses this divisibility fails. For 78557 the remainder is 23 with coefficients encoded as binary digits. Multiplying the spatial ring size by five supplies the missing roots and makes all 36-words observable. Since exact period 36 already forces divisibility of n by 252, the presence of a primitive temporal order-three factor then also forces divisibility by five, so 1260 is the least ring for every such word.

Finite replay (iterate the seven marked residue classes, not multipliers):
```js
const M=[2,4,3,12,18,36,9],R=M.map(m=>Array.from({length:m},(_,r)=>{
 let a=0n;for(let t=r;t<36;t+=m)a|=1n<<BigInt(t);return a;
})),F=(1n<<36n)-1n,P=273n;let count=0;
function visit(i,o,x){if(i<R.length){for(const a of R[i])visit(i+1,o|a,x^a);return;}
 if(o!==F)return;
 ++count;
 while(x>=256n)x^=P<<BigInt(x.toString(2).length-9);
 if(x===0n)throw Error('visible at 252');
}
visit(0,0n,0n);if(count!==144)throw Error('census');
```
